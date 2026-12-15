// Standalone, owner-only Google Apps Script. Run through the deployed web app.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .addMetaTag('viewport','width=device-width, initial-scale=1')
    .setTitle('Relay • Internship outreach')
}

function account_() {
  const email = Session.getEffectiveUser().getEmail()
  if (!email || email !== Session.getActiveUser().getEmail())
    throw Error('Open the private deployment using the account that owns it.')
  return email
}
function accountInfo() {
  return {email:account_(),quota:MailApp.getRemainingDailyQuota()}
}
function locked_(fn) {
  const lock=LockService.getUserLock()
  if(!lock.tryLock(10000)) throw Error('A delivery is in progress. Refresh in a moment.')
  try {return fn(PropertiesService.getUserProperties())} finally {lock.releaseLock()}
}
function emailKey_(email) {
  return 'receipt.'+Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,email.toLowerCase()))
}
function validate_(batch,limit){
  if(!batch || !batch.approved || batch.sender!==account_() ||
     !Array.isArray(batch.items)||!batch.items.length||batch.items.length>limit)
    throw Error('Check the sender and number of contacts.')
  if(batch.pdf && (typeof batch.pdf!=='string'||batch.pdf.length>7000000||!batch.pdf.startsWith('JVBERi0')))
    throw Error('Select a PDF up to 5 MB.')
  const seen=new Set()
  return batch.items.map(m=>{
    const to=String(m.to).trim().toLowerCase()
    if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(to)||seen.has(to)||
        typeof m.subject!=='string'||!m.subject.trim()||/[\r\n]/.test(m.subject)||m.subject.length>150||
        typeof m.body!=='string'||!m.body.trim()||m.body.length>5000)
      throw Error('Check email addresses, subjects and messages. Remove duplicate recipients.')
    seen.add(to)
    return {to,subject:m.subject,body:m.body}
  })
}
function read_(store){return JSON.parse(store.getProperty('queue')||'{"status":"Idle","size":0,"index":0,"count":0}')}
function write_(store,q){store.setProperty('queue',JSON.stringify(q))}
function getJob_(store,i){return JSON.parse(store.getProperty('mail.'+i))}
function status_(store){
  const q=read_(store),items=[]
  for(let i=0;i<q.size;i++){
    const m=getJob_(store,i)
    const receipt=store.getProperty(emailKey_(m.to))
    items.push({to:m.to,status:receipt||'Queued'})
  }
  return {status:q.status,size:q.size,index:q.index,limit:q.limit||10,updated:q.updated||0,
    note:q.note||'',sent:items.filter(x=>x.status==='Sent').length,items}
}
function agentStatus(){account_();return locked_(status_)}
function file_(id,method,data){
  const url=id?'https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+(method==='get'?'?alt=media':''):
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=media&fields=id'
  const opts={headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken()},method, muteHttpExceptions:true}
  if(data){opts.contentType='application/pdf';opts.payload=Utilities.base64Decode(data)}
  const result=UrlFetchApp.fetch(url,opts)
  const code=result.getResponseCode()
  if(method==='delete'&&code===404)return
  if(code<200||code>299)throw Error('Could not access the temporary résumé in Google Drive.')
  if(method==='post')return JSON.parse(result.getContentText()).id
  if(method==='get')return result.getBlob().setName('Resume.pdf')
}
function stopTimer_(){
  for(const t of ScriptApp.getProjectTriggers())
    if(t.getHandlerFunction()==='relayTick_')ScriptApp.deleteTrigger(t)
}
function startTimer_(){
  stopTimer_()
  ScriptApp.newTrigger('relayTick_').timeBased().everyMinutes(15).create()
}
function clean_(store,q){
  stopTimer_()
  if(q.pdf)file_(q.pdf,'delete')
  store.deleteProperty('queue')
  for(let i=0;i<q.size;i++)store.deleteProperty('mail.'+i)
}
function launchAgent(batch){
  const jobs=validate_(batch,75)
  if(!Number.isInteger(batch.limit)||batch.limit<1||batch.limit>30)throw Error('Set a daily limit between 1 and 30.')
  return locked_(store=>{
    const old=read_(store)
    if(old.size&&old.status!=='Finished')throw Error('Stop and clear the current queue first.')
    const values={}
    let total=0
    jobs.forEach((job,i)=>{
      const value=JSON.stringify(job),bytes=Utilities.newBlob(value).getBytes().length
      if(bytes>8000)throw Error('Shorten the message for '+job.to)
      total+=bytes
      if(store.getProperty(emailKey_(job.to)))throw Error('Already contacted or excluded: '+job.to+'. Refresh status first.')
      values['mail.'+i]=value
    })
    if(total>300000)throw Error('Split the queue into smaller groups.')
    clean_(store,old)
    const q={size:jobs.length,index:0,status:'Running',limit:batch.limit,updated:Date.now(),note:'Waiting for the first timer run.'}
    try{
      store.setProperties(values)
      if(batch.pdf)q.pdf=file_(null,'post',batch.pdf)
      write_(store,q)
      startTimer_()
    }catch(e){clean_(store,q);throw e}
    return status_(store)
  })
}
function controlAgent(action){
  account_()
  return locked_(store=>{
    const q=read_(store)
    if(action==='clear'){clean_(store,q);return status_(store)}
    if(action==='pause'&&q.status==='Running'){
      q.status='Paused';q.note='Paused by you.';write_(store,q);stopTimer_()
    }else if(action==='resume'&&q.status==='Paused'){
      startTimer_();q.status='Running';q.note='Waiting for next run.';write_(store,q)
    }
    return status_(store)
  })
}
function excludeAddress(to){
  account_()
  return locked_(store=>{
    const key=emailKey_(String(to).trim())
    if(!store.getProperty(key))store.setProperty(key,'Excluded')
    return status_(store)
  })
}
function send_(store,m,blob){
  const key=emailKey_(m.to)
  if(store.getProperty(key))return false
  const mail={to:m.to,subject:m.subject,body:m.body}
  if(blob)mail.attachments=[blob]
  // Record first. A crash or ambiguous response must never cause an automatic resend.
  store.setProperty(key,'Check Gmail')
  MailApp.sendEmail(mail)
  store.setProperty(key,'Sent')
  return true
}
function relayTick_(){
  return locked_(store=>{
    const q=read_(store)
    if(q.status!=='Running')return
    q.updated=Date.now()
    try{
      const day=Utilities.formatDate(new Date(),'Asia/Kolkata','yyyy-MM-dd')
      const n=Number(store.getProperty('day')===day?store.getProperty('count'):0)
      if(n>=q.limit||MailApp.getRemainingDailyQuota()<1){
        q.note='Daily limit reached. The timer will check again automatically.'
        write_(store,q);return
      }
      while(q.index<q.size){
        const job=getJob_(store,q.index)
        if(store.getProperty(emailKey_(job.to))){q.index++;continue}
        const blob=q.pdf?file_(q.pdf,'get'):null
        store.setProperties({day,count:String(n+1)})
        send_(store,job,blob);q.index++
        q.note='Last email accepted by Google.'
        break
      }
      if(q.index>=q.size){
        if(q.pdf){file_(q.pdf,'delete');delete q.pdf}
        q.status='Finished';q.note='Queue complete.';stopTimer_()
      }
      write_(store,q)
    }catch(e){
      q.status='Paused';q.note='Delivery or file access failed. Check Gmail and the queue before resuming. Uncertain attempts are skipped.'
      write_(store,q);stopTimer_()
    }
  })
}
function deliver(batch){
  const jobs=validate_(batch,10)
  return locked_(store=>{
    if(['Paused','Running'].includes(read_(store).status))throw Error('Finish or clear the agent queue before sending manually.')
    if(MailApp.getRemainingDailyQuota()<jobs.length)throw Error('Google quota is too low.')
    for(const m of jobs)if(store.getProperty(emailKey_(m.to)))throw Error('Already contacted or excluded: '+m.to)
    const blob=batch.pdf?Utilities.newBlob(Utilities.base64Decode(batch.pdf),'application/pdf','Resume.pdf'):null
    const result=[]
    for(const m of jobs){
      try{result.push({to:m.to,ok:send_(store,m,blob)})}
      catch(e){result.push({to:m.to,ok:false});break}
    }
    return result
  })
}
