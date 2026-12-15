const icons={
plane:'M22 2 9 15m13-13-7 20-6-7-7-6Z',
home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
people:'M3 21v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M9.5 3a4 4 0 1 0 .01 8 4 4 0 1 0-.01-8M16 3q6 4 0 8m2 4q4 1 3 6',
book:'M4 3h16v18H5a2 2 0 0 1-2-2V5q0-2 1-2ZM3 19q0-2 2-2h15M8 8h7',
check:'m4 12 5 5L20 6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5 5 19',
mail:'M3 4h18q1 0 1 2v12q0 2-1 2H3q-1 0-1-2V6q0-2 1-2Zm-1 2 10 7 10-7',
chat:'M21 11q0 9-9 9-3 0-5-1L2 21l2-5q-1-2-1-5a9 8.5 0 0 1 18 0Z',
user:'M12 3a4 4 0 1 0 .01 8 4 4 0 1 0-.01-8ZM4 21v-1q0-6 8-6t8 6v1',
paper:'M5 2h10l5 5v15H5ZM14 2v6h6M9 12h7M9 16h5',
bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',edit:'M3 21l5-1L21 7l-4-4L4 16ZM14 6l4 4',
work:'M3 7h18v13H3ZM8 7V4h8v3M3 12q9 4 18 0M12 12v3',
psu:'M2 8l10-5 10 5ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
uni:'m2 9 10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v7',
next:'m9 6 6 6-6 6',copy:'M8 8h13v13H8ZM4 16H3V3h13v1',
help:'M12 2a10 10 0 1 0 .01 20A10 10 0 1 0 12 2ZM9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1'
}
function icon(k,n=18){
 if(k==='in')return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="white" d="M4 9h3v11H4zm1.5-5a1.7 1.7 0 1 1-.01 3.4A1.7 1.7 0 1 1 5.5 4ZM10 9h3v1.5q1-1.8 3.5-1.8 4.1 0 4.1 5V20h-3.2v-6q0-2.4-2-2.4-2.2 0-2.2 2.7V20H10Z"/></svg>'
 if(k==='gmail')return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke-width="4"><path d="M3 20V5" stroke="#4285f4"/><path d="M21 20V5" stroke="#34a853"/><path d="m2 5 10 8 10-8" stroke="#ea4335"/><path d="m2 5 4 3" stroke="#c5221f"/><path d="m22 5-4 3" stroke="#fbbc04"/></svg>'
 return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
}
const art='<svg class="scene" aria-hidden="true" viewBox="0 0 680 220" preserveAspectRatio="xMaxYMax meet"><defs><g id="mill" stroke="#39372d" stroke-width="1.7" fill="#fff8d3" stroke-linejoin="round"><path d="M-1 2-4 115H4L1 2Z"/><g id="wing"><path d="M0 0 -4-23 0-61 2-22Z"/></g><use href="#wing" transform="rotate(120)"/><use href="#wing" transform="rotate(240)"/><circle r="4"/></g><g id="pylon" fill="none" stroke="#302f27" stroke-width="1.8" stroke-linejoin="round"><path d="M-35 200-11 105-7 25 0 0 7 25 11 105 35 200M-25 164H25L-16 126H16L-10 99H10L-9 71H9L-8 43H8L-6 23H6L-8 43M-35 200 25 164M35 200-25 164 16 126M-16 126 10 99-9 71 8 43M-8 43 9 71M0 142v21M-12 200l12-34 12 34"/><path d="M-8 24-37 36H37L8 24M-9 53-44 65H44L9 53M-10 83-50 95H50L10 83M-36 36v9m72-9v9m-79 20v10m86-10v10m-92 20v10m98-10v10"/></g><pattern id="cells" width="21" height="13" patternUnits="userSpaceOnUse"><rect width="21" height="13" fill="#39392f" stroke="#fff1ac" stroke-width=".9"/></pattern></defs><circle cx="422" cy="116" r="94" fill="#ffbd32"/><g fill="#fff8d7"><path d="M125 94q8-13 30-13 3-20 26-17 16-37 50-17 12 6 13 22 19-4 26 13 33 0 43 12Z"/><path d="M430 72q5-10 25-10 4-14 19-13 22-37 48-6 25-6 30 16 19 0 31 13Z"/><path d="M285 134q9-10 26-11 6-19 25-15 11-20 32-10 12 6 12 18 16-3 22 9 30 0 33 9Z"/></g><path fill="#efb746" d="M0 220Q124 171 251 178T441 163Q574 128 680 147V220Z"/><path fill="#cb9538" d="M33 220Q133 186 245 195T411 184Q585 140 680 174V220Z"/><g stroke="#37362c" stroke-width="1.5" fill="none"><path d="M290 48q7-3 12 4 3-8 11-8m-49 15q5-2 9 3 3-5 8-5m37-24q5-1 8 4 2-6 8-6"/><path d="M68 156Q171 206 352 128T513 45Q598 75 705 19M70 172Q180 226 370 146T506 75Q620 99 710 52M109 191Q309 240 500 105Q609 149 700 98M585 45Q645 62 705 34M592 75Q667 92 710 69M598 105Q639 119 700 91"/></g><use href="#mill" transform="translate(160 146) scale(.52)"/><use href="#mill" transform="translate(239 104) scale(.94)"/><use href="#mill" transform="translate(308 150) scale(.47)"/><use href="#pylon" transform="translate(549 6)"/><use href="#pylon" transform="translate(397 103) scale(.5)"/><path d="M0 220Q229 192 380 205L680 170V220Z" fill="#514b31"/><g stroke="#262923" stroke-width="2.5"><path d="M137 220l41-35h121l-29 35ZM282 220l32-35h120l-21 35Z" fill="#fff6bc"/><path d="M179 185h120v40H179z" transform="skewX(-40) translate(155 0)" fill="url(#cells)"/><path d="M314 185h120v40H314z" transform="skewX(-31) translate(111 0)" fill="url(#cells)"/><path d="M453 221l33-41h223v41Z" fill="#fff0ad"/><path d="M482 221l28-58h210v58z" fill="url(#cells)"/></g></svg>'


const root=document.getElementById('relay'), $=s=>root.querySelector(s), main=$('#content'), modal=$('dialog'), inside=$('#inside')
const topics=['VLSI','Power systems','Renewable energy','Electronics','Control and automation']
const kinds=['Company','PSU','University']
const leads=[
 ['Tata Power',0,2,'TP','#1256a3'],['NTPC',1,1,'NT','#316ab0'],['IIT Bombay',2,0,'IIT','#194d76'],['Siemens',0,4,'S','#009999'],['BHEL',1,3,'B','#215d9d'],
 ['Texas Instruments',0,0,'TI','#bf1736'],['IISc Bengaluru',2,3,'IISc','#754326'],['POWERGRID',1,1,'PG','#b93244'],['IIT Madras',2,4,'IIT','#983734'],['Bharat Electronics',1,3,'BEL','#134799'],['IIT Delhi',2,2,'IIT','#ad3143'],['Qualcomm',0,0,'Q','#365aca'],['Schneider Electric',0,4,'SE','#178747'],['NHPC',1,2,'NH','#2477bd'],['IIT Kanpur',2,1,'IIT','#246888']
]
const pages=['Overview','Contacts','Outreach','Explore']
const links=['Not connected','Pending','Connected']
const esc=(s='')=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const li=x=>{let m=String(x||'').trim().match(/^(?:(?:https?:\/\/)?(?:[\w-]+\.)?linkedin\.com\/in\/)?([\w%.-]+)\/?(?:[?#].*)?$/i);return m?'https://www.linkedin.com/in/'+m[1]:''}
const valid=x=>/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(x)
const options=(ar,v)=>ar.map((s,i)=>`<option value="${i}" ${i==v?'selected':''}>${esc(s)}</option>`).join('')
const btn=(act,label,cl='',k='',extra='')=>`<button type="button" data-a="${act}" class="${cl}" ${extra}>${k?icon(k):''}${label}</button>`
const anchor=(url,t,cl='')=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}" class="${cl}">${t}</a>`
const input=(label,key,v='',ph='',attr='')=>`<label>${label}<input name="${key}" value="${esc(v)}" placeholder="${esc(ph)}" ${attr}></label>`
const pick=(label,key,ar,v)=>`<label>${label}<select name="${key}">${options(ar,v)}</select></label>`
const preview=!(window.google&&window.google.script&&window.google.script.run)
let db,state={profile:{},people:[],resume:null},account=null,page=0,filter=-1,field=-1,search='',stage=0,selected=new Set(),notice='',timer,busy=false
let submitAction,batch=[],attachment=false,imports=[]
const person=id=>state.people.find(x=>x.id===id)
const code=()=>crypto.randomUUID()
function flash(msg){
 clearTimeout(timer)
 if(modal.open){$('#error').textContent=msg;return}
 $('#flash').textContent=msg
 timer=setTimeout(()=>$('#flash').textContent='',4300)
}
function show(title,html,callback){
 if(!modal.open)modal.showModal()
 submitAction=callback
 inside.innerHTML=`<form class="stack pad"><div class="bar"><h2 id="title">${esc(title)}</h2>${btn('close',icon('close',22),'plain','','aria-label="Close"')}</div>${html}<div id="error" role="alert" class="danger"></div></form>`
 modal.scrollTop=0
 inside.querySelector('form').onsubmit=e=>{e.preventDefault();if(!busy&&submitAction)submitAction(Object.fromEntries(new FormData(e.target)))}
}
const submit=t=>`<button class="primary" type="submit">${t}</button>`
function save(msg='',close=true){
 if(db){
  try{
   const tx=db.transaction('local','readwrite')
   tx.objectStore('local').put(state,'data')
   tx.onabort=()=>{notice='Could not save to this device. Keep this tab open.';render()}
  }catch(e){notice='Storage unavailable. Changes stay in this tab.'}
 }
 if(close&&modal.open)modal.close()
 render();if(msg)flash(msg)
}
function connect(){
 if(preview)return setupAgent()
 show('Gmail','<p>Checking your Google account…</p>')
 google.script.run.withSuccessHandler(info=>{
  account=info;render()
  show('Gmail',`<div class="row">${icon('gmail',30)}<div class="grow"><b>${esc(info.email)}</b><small>${info.quota} recipients remaining in your Google quota</small></div></div><p>Relay uses your Google account to send individual emails after review. It does not read your inbox.</p>${btn('close','Done','primary')}`)
 }).withFailureHandler(e=>flash(e.message)).accountInfo()
}

let queue={status:'Idle',items:[]}
function updateAgent(q) {
 queue=q
 let changed=false
 for(const r of q.items){
  const x=state.people.find(p=>p.email===r.to)
  if(x&&r.status==='Sent'&&!x.sent){x.sent={at:Date.now(),body:'Sent by the email agent',to:x.email};changed=true}
  if(x&&r.status==='Excluded'&&!x.excluded){x.excluded=true;changed=true}
 }
 if(changed)save('',false);else render()
}
function runAgent(method,arg,callback=displayAgent){
 if(busy)return
 busy=true
 show('Email agent','<p>Checking your private queue…</p>')
 google.script.run.withSuccessHandler(q=>{
  busy=false;updateAgent(q)
  if(modal.open)callback()
 }).withFailureHandler(e=>{
  busy=false;show('Email agent',`<div class="note warn">${esc(e.message)}</div>${btn('agent','Refresh status')}`)
 })[method](arg)
}
function setupAgent(){
 let url=''
 try{url=localStorage.getItem('relay-workspace')||''}catch{}
 const good=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/
 show('Private email agent',`<p>The public dashboard stores contacts in this browser. Your private Google workspace runs the email timer while this page is closed.</p>
 ${good.test(url)?anchor(url,'Open private workspace','primary'):anchor('./setup.html','Set up Google hosting','primary')}
 ${input('Private web app URL','url',url,'https://script.google.com/macros/s/…/exec','required type="url"')}
 <small>Save this link only on your own device. Open the private workspace to add your profile and PDF. You can move contacts using Export CSV and Import CSV.</small>
 <div class="bar">${state.people.length?btn('export','Export CSV'):''}${submit('Save link')}</div>`,d=>{
 if(!good.test(d.url.trim()))return flash('Use a deployed Google Apps Script URL ending in /exec.')
 try{localStorage.setItem('relay-workspace',d.url.trim());setupAgent()}catch{flash('Allow site storage in this browser to save the link.')}
 })
}
function emailAgent(){
 if(preview)return setupAgent()
 if(!account)return connect()
 runAgent('agentStatus',null)
}
function displayAgent(){
 const q=queue
 let details=q.size?`<div class="note"><div class="bar"><b>${q.status}</b><span>${q.sent} sent · ${q.size} total</span></div>
 <div class="track"><div style="width:${100*q.index/q.size}%"></div></div></div>
 <p>${esc(q.note)}</p><small>Up to ${q.limit} a day · Updated ${new Date(q.updated).toLocaleString()}</small>
 <div class="actions">${q.status==='Running'?btn('pause','Pause','primary'):q.status==='Paused'?btn('continue','Resume','primary'):''}${btn('agent','Refresh')}${btn('clearqueue','Clear queue','danger')}</div>
 ${q.items.map((r,i)=>`<div class="row"><div class="grow">${esc(r.to)}<small>${esc(r.status)}</small></div>${r.status==='Queued'?btn('exclude:'+i,'Exclude'):''}</div>`).join('')}`:''
 const start=(!q.size||q.status==='Finished')?`<p>Send a personalized introduction to each eligible contact. The timer checks every 15 minutes, day and night. It stops when the queue is empty.</p>${btn('prepare','Set up campaign','primary','plane')}`:''
 show('Email agent',`<small>${esc(account.email)} · Google quota remaining ${account.quota}</small>${start}${details}<div class="note">Relay skips previously attempted and excluded addresses. Use Exclude for opt-outs. Replies are recorded manually. LinkedIn invitations and messages stay in your manual queue.</div>`)
}
function prepareCampaign(){
 if(!state.profile.name)return profile()
 const eligible=state.people.filter(x=>x.email&&!x.reply&&!x.sent&&!x.excluded&&x.org!=='Organization to confirm')
 if(!eligible.length)return show('Add recipients',`<p>Add at least one unsent email contact with an organization. Mark replies in Edit.</p>${btn('page:1','Open contacts','primary')}`)
 const chosen=selected.size?eligible.filter(x=>selected.has(x.id)):eligible
 if(!chosen.length||chosen.length>75)return show('Choose recipients',`<p>Choose 1 to 75 email contacts under Outreach.</p>${btn('page:2','Open outreach','primary')}`)
 const sample=chosen[0]
 const example=message(sample,'mail',!!state.resume)
 show('Start a campaign',`<p>Relay will send one separate email per person using your profile, the recipient’s organization and their field.</p>
 <details open><summary>${chosen.length} recipients · ${selected.size?'Selected contacts':'All eligible contacts'}</summary><div class="stack">${chosen.map(x=>`<small>${esc(x.name)} · ${esc(x.email)} · ${topics[x.field]}</small>`).join('')}</div></details>
 ${input('Daily limit · resets at midnight in India','limit',10,'','type="number" min="1" max="30" required')}
 ${state.resume?`<label class="check"><input type="checkbox" name="pdf" checked>Attach ${esc(state.resume.name)}</label><small>A temporary copy is stored in your Drive until completion or clearing the queue.</small>`:'<small>No PDF attached.</small>'}
 <details><summary>Example for ${esc(sample.name)}</summary><div style="white-space:pre-wrap" class="note" id="example">${esc(example.body)}</div></details>
 <div class="note">From ${esc(account.email)}. Scheduled messages use a snapshot. Manage opt-outs in Email agent. Changing the local contact later won’t rewrite a queued message.</div>${submit('Start automatic sending')}`,d=>{
 const attach=!!d.pdf
 runAgent('launchAgent',{sender:account.email,limit:+d.limit,approved:true,pdf:attach?state.resume.data:null,items:chosen.map(x=>message(x,'mail',attach))})
 })
 const box=$('input[name=pdf]')
 if(box)box.onchange=()=>{$('#example').textContent=message(sample,'mail',box.checked).body}
}

function init(){
 render()

 try{
  const req=indexedDB.open('relay-1',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('local')
  req.onerror=()=>{notice='Local storage unavailable. Keep this tab open.';render()}
  req.onsuccess=()=>{
   db=req.result;const read=db.transaction('local').objectStore('local').get('data')
   read.onsuccess=()=>{if(read.result)state=read.result;render()}
  }
 }catch{notice='Changes stay in this tab only.';render()}
 if(!preview)google.script.run.withSuccessHandler(info=>{account=info;render();google.script.run.withSuccessHandler(updateAgent).agentStatus()}).withFailureHandler(()=>{account=null;render()}).accountInfo()
}
function profile(){
 const p=state.profile
 show('Your profile',`${input('Full name','name',p.name,'Your name','required maxlength="70"')}${input('College or university','college',p.college,'Your institution','maxlength="120"')}${input('LinkedIn ID or profile URL','url',p.url,'linkedin.com/in/your-id')}${input('Availability','dates',p.dates,'e.g. May to July, 8 weeks','maxlength="100"')}<label>One project or skill to mention<textarea name="bio" rows="3" maxlength="420" placeholder="Write a sentence about a project you actually worked on.">${esc(p.bio)}</textarea></label><div class="note">Your introductions say you’re a third-year Electrical Engineering student entering fourth year this summer. Each contact has a separate field of interest.</div>${submit('Save profile')}`,d=>{
 if(!d.name.trim())return flash('Add your name.')
 if(d.url&&!li(d.url))return flash('Enter your LinkedIn ID or a linkedin.com/in/ profile.')
 state.profile={...d,name:d.name.trim(),url:li(d.url)};save('Profile saved')
 })
}
function resume(){
 const r=state.resume
 show('Your résumé',`${r?`<div class="note">${esc(r.name)} · ${Math.ceil(r.size/1024)} KB</div><div class="actions">${btn('download','Download PDF')}${btn('deletepdf','Remove','danger')}</div>`:''}<label>${r?'Replace PDF':'Select PDF'}<input name="pdf" type="file" accept="application/pdf,.pdf" required></label><small>Up to 5 MB. Stored in this browser. Sent to Google only for approved emails or campaigns with the PDF attached.</small>${submit('Save résumé')}`,async()=>{
 const file=$('[name=pdf]').files[0]
 if(!file||file.size>5242880||await file.slice(0,5).text()!=='%PDF-')return flash('Select a valid PDF up to 5 MB.')
 const reader=new FileReader()
 reader.onload=()=>{state.resume={name:file.name,size:file.size,data:reader.result.split(',')[1]};save('Résumé saved')}
 reader.onerror=()=>flash('Could not read that PDF.')
 reader.readAsDataURL(file)
 })
}
function contact(id='',lead=-1){
 const l=leads[lead],c=person(id)||{org:l?.[0],kind:l?.[1]||0,field:l?.[2]||0,link:0}
 show(id?'Edit contact':'Add contact',`${input('Name or team','name',c.name,'e.g. Training office','required maxlength="90"')}<div class="cols">${input('Organization','org',c.org,'Employer or university','required maxlength="100"')}${pick('Organization type','kind',kinds,c.kind)}</div>${input('Email address','email',c.email,'name@organization.in','type="email"')}${input('LinkedIn profile or ID','url',c.url,'linkedin.com/in/contact')}<div class="cols">${pick('Connection','link',links,c.link)}${pick('Area of interest','field',topics,c.field)}</div>${input('Personal note for the message','note',c.note,'e.g. I read your paper on grid stability.','maxlength="350"')}<label class="check"><input name="reply" type="checkbox" ${c.reply?'checked':''}>Received a reply</label><div class="bar">${id?btn('remove:'+id,'Delete contact','plain danger'):'<small>Enter an email or LinkedIn profile.</small>'}${submit('Save contact')}</div>`,d=>{
  const item={...c,...d,name:d.name.trim(),org:d.org.trim(),id:id||code(),kind:+d.kind,field:+d.field,link:+d.link,email:d.email.toLowerCase().trim(),url:li(d.url),reply:!!d.reply}
  if(!item.name||!item.org||item.org==='Organization to confirm'||(!item.email&&!item.url)||d.url&&!item.url||item.email&&!valid(item.email))return flash('Check the name, organization and contact details.')
  if(state.people.some(x=>x.id!==id&&matches(x,item)))return flash('That email or profile already exists.')
  if(id)Object.assign(c,item);else state.people.unshift(item)
  selected.clear();page=1;search='';stage=0;save('Contact saved'); if(account&&item.reply&&item.email){runAgent('excludeAddress',item.email);return}
  if(item.link===2&&item.url&&item.link!==previous&&!item.dm)linkedin(item.id)
 })
 const previous=c.link
}
function matches(a,b){return (a.email&&a.email===b.email)||(a.url&&a.url.toLowerCase()===b.url.toLowerCase())}


function step(action,k,title,info,done){
 return `<button data-a="${action}" class="step"><span class="symbol">${icon(k,21)}</span><span class="grow">${title}<small>${esc(info)}</small></span>${done?'<span class="done">'+icon('check',20)+'</span>':icon('next',17)}</button>`
}
function render(){
 const p=state.profile,people=state.people
 $('#head').innerHTML=btn('page:0',`<span>${icon('plane',22)}</span>Relay`,'brand plain')+`<nav>${pages.map((t,i)=>btn('page:'+i,t,page===i?'on':'',['home','people','plane','book'][i])).join('')}</nav><div class="row">${btn('help',icon('help',21),'plain','','aria-label="Help"')}${btn('profile',esc(p.name?p.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase():'EE'),'avatar','','aria-label="Your profile"')}</div>`
 const stats=[['people','Contacts',people.length,'#fff1bf','#8f6403'],['mail','Emails sent',people.filter(x=>x.sent).length,'#e4efff','#255cbd'],['in','LinkedIn DMs',people.filter(x=>x.dm).length,'#e6f5fc','#1769a4'],['chat','Replies',people.filter(x=>x.reply).length,'#def5e9','#13845c']]
 const count=[p.name,state.resume,account,p.url].filter(Boolean).length
 let html=notice?`<div class="note warn">${esc(notice)}</div>`:''
 const add=btn('add','Add contact','primary','plus')
 if(page===0)html+=`<div class="bar"><h2>Dashboard</h2><div class="actions">${btn("agent",queue.status==="Running"?"Agent running":"Email agent","","bolt")}${add}</div></div><section class="hero">${art}<div class="eyebrow">${icon('bolt',16)} INTERNSHIP GOAL</div><h1>Summer internship</h1><p>Electrical Engineering &nbsp;·&nbsp; Entering 4th year</p><div class="actions">${['Companies','PSUs','Universities'].map((s,i)=>btn('category:'+i,s,'pill',['work','psu','uni'][i])).join('')}</div></section><div class="stats">${stats.map(([k,l,v,bg,fg],i)=>btn('stat:'+i,`<span class="symbol" style="background:${bg};color:${fg}">${icon(k,22)}</span><span><small>${l}</small><strong>${v}</strong></span>`,'stat')).join('')}</div><div class="split"><section class="panel"><div class="bar pad"><h2>Suggested targets</h2>${btn('page:3','View all','plain quiet')}</div>${targets(true)}</section><aside class="stack"><div class="panel"><div class="pad"><div class="bar"><h2>Get set up</h2><small>${count} of 4</small></div><div class="track"><div style="width:${count*25}%"></div></div></div>${step('profile','user','Your profile',p.name||'Add your name and college',p.name)}${step('resume','paper','Résumé',state.resume?.name||'Upload a PDF',state.resume)}${step('gmail','gmail','Gmail',account?.email||'Check Google authorization',account)}${step('profile','in','LinkedIn',p.url?.split('/').pop()||'Add your profile ID',p.url)}</div>${btn('import','Import contacts from CSV','','people')}</aside></div>`
 if(page===3)html+=`<div class="bar"><h1>Explore</h1>${add}</div><p class="sub">Research ideas for your EE internship. Check current eligibility and openings on each organization’s official website.</p><div class="actions"><select aria-label="Type" id="filter"><option value="-1">All organizations</option>${options(kinds,filter)}</select><select aria-label="Field" id="field"><option value="-1">All fields</option>${options(topics,field)}</select></div><section class="panel">${targets(false)}</section>`
 if(page===1||page===2){
  html+=`<div class="bar"><h1>${pages[page]}</h1><div class="actions">${state.people.length&&page===1?btn('export','Export CSV'):''}${btn('import','Import CSV')}${add}</div></div>${page===2?`<p class="sub">Select up to 75 recipients for the email agent or up to 10 for immediate sending. Open LinkedIn for invitations and direct messages.</p>`:''}<div class="actions"><div class="grow"><input id="search" aria-label="Search contacts" placeholder="Search contacts" value="${esc(search)}"></div><select id="stage" aria-label="Status">${options(['All contacts','Email sent','DM sent','Replied','Ready to email','Pending invites','Ready for DM'],stage)}</select></div><section class="panel" id="list"></section>`
 }
 main.innerHTML=html+`<div class="bottom">Relay &nbsp;·&nbsp; ${preview?'Local dashboard · Email automation runs in your private Google workspace':'Private workspace · The email queue is stored in your Google account'}</div>`
 if($('#list'))list()
}
function targets(short){
 let s=leads.map(([org,k,f,initial,bg],i)=>{
 if(short?i>=5:(filter>=0&&k!==filter||field>=0&&field!==f))return ''
 return `<div class="item"><span class="logo" style="background:${bg}">${initial}</span><div class="grow"><h3>${esc(org)}</h3><small>${topics[f]}</small></div><span class="tag t${k}">${kinds[k]}</span>${btn('target:'+i,'Explore','listbtn')}</div>`
 }).join('')
 return s||'<p class="pad">No suggestions for this combination. Try another field or add a contact.</p>'
}
function target(i){
 const [org,k,f]=leads[i],role=['talent acquisition','HR training','professor electrical engineering'][k]
 const query=org+' '+role+' '+topics[f], q=encodeURIComponent
 show(org,`<div class="actions"><span class="tag t${k}">${kinds[k]}</span>${topics[f]}</div><p>Look for ${['an early careers recruiter or hiring manager','the official industrial training office','a faculty member working in this field'][k]}. Check for a required application form before reaching out.</p>${anchor('https://www.google.com/search?q='+q(org+' '+topics[f]+' summer internship official application'),'Find official programs')}${anchor('https://www.linkedin.com/search/results/people/?keywords='+q(query),icon('in')+' Find people on LinkedIn')}<small>Suggested research lead. No vacancy or recruiter has been verified.</small>${btn('add:'+i,'Add contact','primary','plus')}`)
}
function list(){
 const shown=state.people.filter(x=>[true,x.sent,x.dm,x.reply,x.email&&!x.sent&&!x.reply&&!x.excluded,x.url&&x.link===1,x.url&&x.link===2&&!x.dm&&!x.reply][stage]&&[x.name,x.org,x.email,topics[x.field]].join(' ').toLowerCase().includes(search.toLowerCase().trim()))
 $('#list').innerHTML=(page===2?`<div class="pad bar"><span>${selected.size} selected</span>${btn("agent","Email agent","","bolt")}${btn('review','Review emails','primary','mail',selected.size?'':'disabled')}</div>`:'')+(shown.map(x=>{
 const flags=[x.sent?'Email sent':'',x.dm?'DM sent':x.url?links[x.link]:'',x.reply?'Replied':'',x.excluded?'Excluded':''].filter(Boolean)
 return `<div class="item contact">${page===2&&x.email&&!x.sent&&!x.reply&&!x.excluded?`<input type="checkbox" aria-label="Select ${esc(x.name)}" data-select="${x.id}" ${selected.has(x.id)?'checked':''}>`:`<span class="symbol">${icon('user')}</span>`}<div class="grow"><h3>${esc(x.name)}</h3><small>${esc(x.org)} · ${topics[x.field]}</small>${flags.length?`<small class="done">${flags.join(' · ')}</small>`:''}</div><div class="actions">${x.email&&!x.sent&&!x.reply&&!x.excluded?btn('mail:'+x.id,'Email','listbtn','mail'):''}${x.url&&!x.reply&&!x.dm?btn('li:'+x.id,x.link===0?'Invite':x.link===1?'Pending':'Message','listbtn','in'):''}${btn('edit:'+x.id,'Edit','listbtn')}${x.sent||x.dm||x.invite?btn('log:'+x.id,'History','listbtn'):''}</div></div>`
 }).join('')||`<div class="stack pad"><h3>${state.people.length?'No matching contacts':'Start with one recruiter or professor'}</h3><p class="sub">${state.people.length?'Try another search or status.':'Add someone you know, import your connections or explore suggested organizations.'}</p>${btn(state.people.length?'page:1':'page:3',state.people.length?'Show all contacts':'Explore organizations')}</div>`)
}


function message(x,ch,attach=false){
 const p=state.profile,org=x.org,area=topics[x.field],first=x.name.trim().split(/\s+/)[0]
 const greeting=x.kind===2?`Dear ${/^(prof|dr|dean|admissions|training|research|internship|department)/i.test(first)?x.name:'Professor '+x.name},`:`Hello ${x.name},`
 const intro=`I’m ${p.name}, a third-year Electrical Engineering student${p.college?' at '+p.college:''}. I’ll enter my fourth year this summer.`
 const line=`I’m looking for ${x.kind===2?'a summer research internship':'a summer internship'} in ${area} at ${org}${p.dates?' ('+p.dates+')':''}.`
 const ask=[`Is your team considering electrical engineering interns? I’d appreciate a link to apply or an introduction to the right person.`,`Could you point me to the industrial training application process, including any college nomination requirements and deadlines?`,`Are you taking undergraduate interns in your group this summer? I’d be glad to discuss a project or send my coursework for your review.`][x.kind]
 if(ch==='invite'){
  const note=`Hello ${x.name}, I’m a third-year EE student interested in ${area} at ${org}. Could we connect? I’d appreciate your advice on summer internships.`
  return note.length<=200?note:`Hello, I’m a third-year Electrical Engineering student exploring summer internships in ${area}. Could we connect? I’d appreciate your advice.`
 }
 if(ch==='dm')return [greeting,'Thanks for connecting! '+intro+' '+line,x.note,ask,'Best,\n'+p.name].filter(Boolean).join('\n\n')
 return {id:x.id,to:x.email,subject:`Summer ${x.kind===2?'research ':''}internship inquiry | ${area}`,body:[greeting,intro+' '+line,x.note,p.bio,ask,attach?'I’ve attached my résumé for your reference.':'',`Thank you for your time,\n${p.name}${p.url?'\n'+p.url:''}`].filter(Boolean).join('\n\n')}
}
function review(ids){
 if(!state.profile.name)return profile()
 let recipients=ids.map(person).filter(x=>x&&x.email&&!x.reply&&!x.sent&&!x.excluded)
 const missing=recipients.find(x=>x.org==='Organization to confirm');if(missing)return contact(missing.id)
 if(recipients.length<1||recipients.length>10)return flash('Choose 1 to 10 contacts with email addresses.')
 attachment=!!state.resume&&!preview
 batch=recipients.map(x=>message(x,'mail',attachment))
 show('Review emails',`<div class="note">From <b>${esc(account?.email||'Google account required')}</b> · ${batch.length} individual ${batch.length>1?'emails':'email'}</div>${attachment?`<label class="check"><input type="checkbox" id="attach" checked>Attach ${esc(state.resume.name)} to each email</label>`:'<small>Attach your PDF manually when composing in Gmail.</small>'}${batch.map((m,i)=>`<section class="stack"><b>${esc(person(m.id).name)} &lt;${esc(m.to)}&gt;</b>${input('Subject','s'+i,m.subject,'','required maxlength="150"')}<label>Message<textarea name="b${i}" rows="10" required maxlength="5000">${esc(m.body)}</textarea></label>${btn('copy:'+i,'Copy message','','copy')}${preview?btn('composegmail:'+i,'Compose in Gmail','','gmail'):''}</section>`).join('')}<label class="check"><input type="checkbox" required>I’ve reviewed every recipient, message and attachment.</label>${account?submit('Send '+batch.length+(batch.length===1?' email':' emails')):'<div class="note warn">For unattended delivery, set up the email agent on Overview.</div>'}`,d=>{
 if(!account||busy)return
 for(const [i,m] of batch.entries()){
   m.subject=d['s'+i].trim();m.body=d['b'+i].trim()
   if(!m.subject||!m.body)return flash('Each email needs a subject and message.')
 }
 busy=true
 inside.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true)
 flash('Sending… Keep this window open.')
 google.script.run.withSuccessHandler(results=>{
   busy=false;let n=0
   for(const r of results){
    const m=batch.find(x=>x.to===r.to)
    if(m&&r.ok){person(m.id).sent={at:Date.now(),...m,attachment:attachment?state.resume.name:''};n++}
   }
   selected.clear();account.quota-=n;stage=0;save()
   show('Email results',`<p>${n} of ${batch.length} accepted by Google for sending.</p>${results.map(r=>`<small>${esc(r.to)} · ${r.ok?'Sent':'Check Gmail before retrying'}</small>`).join('')}${results.length<batch.length?'<p>Remaining messages were skipped.</p>':''}${btn('close','Done','primary')}`)
 }).withFailureHandler(e=>{
  busy=false;inside.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false)
  flash(e.message+' Check Gmail before retrying.')
 }).deliver({sender:account.email,items:batch,pdf:attachment?state.resume.data:null,approved:true})
 })
}
function linkedin(id){
 const x=person(id)
 if(x.org==='Organization to confirm')return contact(id)
 if(x.link===1)return show('Invitation pending',`<p>Check whether ${esc(x.name)} accepted your invitation. You can also import an updated LinkedIn connections CSV.</p>${anchor(x.url,icon('in')+' Open profile')}${btn('accepted:'+id,'Mark connected and draft message','primary')}`)
 if(x.dm||x.reply)return historyOf(id)
 if(!state.profile.name)return profile()
 const invite=x.link===0
 const body=message(x,invite?'invite':'dm')
 show(invite?'Connection request':'LinkedIn message',`<p>${esc(x.name)} · ${esc(x.org)}</p><label>${invite?'Invitation note · up to 200 characters':'Message'}<textarea rows="${invite?6:11}" name="body" maxlength="${invite?200:4000}" required>${esc(body)}</textarea></label><small>Copy the text, open their profile and send it on LinkedIn. Return here to record the action.</small><div class="actions">${btn('copy:li','Copy text','','copy')}${anchor(x.url,icon('in')+' Open LinkedIn')}</div>${submit(invite?'I sent the invitation':'I sent the message')}`,d=>{
 if(!d.body.trim())return flash('Add the text you sent.')
 x[invite?'invite':'dm']={at:Date.now(),body:d.body}
 if(invite)x.link=1
 save(invite?'Invitation marked pending':'Message recorded')
 })
}
function historyOf(id){
 const x=person(id)
 show(x.name,[['Email',x.sent],['LinkedIn invitation',x.invite],['LinkedIn message',x.dm]].filter(a=>a[1]).map(([t,m])=>`<b>${t} · ${m.body==='Imported status only'?'Imported':new Date(m.at).toLocaleDateString()}</b><div class="note" style="white-space:pre-wrap">${esc([m.to,m.subject,m.body,m.attachment].filter(Boolean).join('\n'))}</div>`).join('')+`<small>${x.reply?'Replied':'No reply logged'}</small>`+btn('edit:'+id,'Edit contact'))
}
async function copyText(el){
 try{await navigator.clipboard.writeText(el.value);flash('Copied')}
 catch{el.focus();el.select();flash('Text selected. Use Copy on your device.')}
}


function parseCSV(input){
 let rows=[],row=[],s='',quoted=false
 const text=input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n'
 for(let i=0;i<text.length;i++){
  const c=text[i]
  if(c==='"'){
   if(quoted&&text[i+1]==='"'){s+='"';i++}
   else quoted=!quoted
  }else if(!quoted&&(c===','||c==='\n')){
    row.push(s.trim());s=''
    if(c==='\n'){if(row.some(Boolean))rows.push(row);row=[]}
  }else s+=c
 }
 if(quoted)throw Error('Unclosed quote in CSV.')
 let h=rows.findIndex(r=>r.some(v=>/^(first name|full name|name)$/i.test(v)))
 if(h<0)throw Error('Include a Name or First Name column.')
 const headers=rows[h].map(v=>v.toLowerCase())
 return rows.slice(h+1).map(row=>{
  const get=(...keys)=>keys.map(k=>row[headers.indexOf(k)]).find(Boolean)||''
  const name=get('name','full name')||[get('first name'),get('last name')].filter(Boolean).join(' ')
  const email=get('email address','email','e-mail 1 - value','e-mail 1 - value (work)').toLowerCase()
  const org=get('company','organization','organization name','organization 1 - name')
  const url=li(get('url','linkedin','profile url'))
  const role=get('position','title','organization title','organization 1 - title')
  const kind=kinds.findIndex(k=>k.toLowerCase()===get('type').toLowerCase())
  const field=topics.findIndex(k=>k.toLowerCase()===get('field').toLowerCase())
  const existing=state.people.find(x=>matches(x,{email,url}))
  const lead=leads.find(l=>l[0].toLowerCase()===org.toLowerCase())
  const logged=k=>get(k).toLowerCase()==='yes'?{at:Date.now(),body:'Imported status only'}:null
  return {sent:logged('emailed'),dm:logged('dm sent'),reply:!!logged('replied'),name,org,email:valid(email)?email:'',url,role,link:url&&(headers.includes('connected on')||get('connected').toLowerCase()==='yes')?2:get('invitation pending')==='Yes'?1:0,kind:kind>=0?kind:lead?.[1]??(/university|institute|IIT /i.test(org)?2:0),field:field>=0?field:lead?.[2]??1,old:existing?.id}
 }).filter(x=>x.name&&(x.email||x.url))
}
function importCSV(){
 show('Import contacts',`<p>Use LinkedIn Connections.csv, Google Contacts CSV or a spreadsheet saved as CSV.</p><div class="note">Supported columns include Name, Company, Email, LinkedIn, Position, Type, Field and Connected. Use “Yes” for existing connections.</div><label>Select a CSV up to 4 MB<input type="file" name="csv" accept=".csv,text/csv" required></label><small>You’ll choose which contacts to keep. No messages will be sent.</small>${submit('Review contacts')}`,async()=>{
  try{
   const file=$('[name=csv]').files[0]
   if(file.size>4194304)return flash('Use a CSV smaller than 4 MB.')
   imports=parseCSV(await file.text())
   if(!imports.length)return flash('No rows with a name and a valid email or LinkedIn profile.')
   show('Choose contacts',`<small>${imports.length} matches with contact details. Review the organization and field after import. Existing contacts keep their information and can be marked connected.</small><label class="check"><input id="hr" type="checkbox">Show recruiters, HR and faculty only</label><input id="lookup" placeholder="Search names, roles or companies" aria-label="Search CSV"><div id="choices"></div>${submit('Import selected')}`,()=>{
    let count=0,updated=0
    for(const x of imports.filter(m=>m.take)){
     const old=state.people.find(p=>matches(p,x))
     if(old){
      if(x.link===2&&old.link!==2&&old.url&&x.url&&old.url.toLowerCase()===x.url.toLowerCase()){old.link=2;updated++}
      continue
     }
     const {take,old:prior,...record}=x
     state.people.unshift({...record,id:code(),org:x.org||'Organization to confirm'})
     count++
    }
    if(!imports.some(x=>x.take))return flash('Choose at least one person.')
    imports=[];page=updated?2:1;stage=updated?6:0;search='';selected.clear()
    save(count+' added · '+updated+' newly connected · duplicates skipped')
   })
   choices()
  }catch(e){flash(e.message)}
 })
}
function choices(){
 const q=$('#lookup').value.toLowerCase(),hr=$('#hr').checked
 const matches=imports.map((x,i)=>[x,i]).filter(([x])=>(!hr||/\bhr\b|recruit|talent|human resources|professor|faculty|training/i.test(x.role))&&[x.name,x.org,x.role].join(' ').toLowerCase().includes(q))
 $('#choices').innerHTML=`<small>${imports.filter(x=>x.take).length} selected · Showing ${Math.min(100,matches.length)} of ${matches.length}. Narrow your search to see more.</small>`+matches.slice(0,100).map(([x,i])=>`<label class="check note"><input type="checkbox" data-import="${i}" ${x.take?'checked':''}><span>${esc(x.name)}${x.old?' · existing':''}<small>${esc([x.role,x.org,topics[x.field],x.link===2?'Connected':''].filter(Boolean).join(' · '))}</small></span></label>`).join('')
}

function exportCSV(){
 const wrap=v=>'"'+String(v||'').replace(/^\s*(?=[=+\-@\t\r])/,"'").replace(/"/g,'""')+'"'
 const data=[['Name','Company','Email','LinkedIn','Position','Type','Field','Connected','Invitation pending','Emailed','DM sent','Replied'],...state.people.map(x=>[x.name,x.org,x.email,x.url,x.role,kinds[x.kind],topics[x.field],x.link===2?'Yes':'',x.link===1?'Yes':'',x.sent?'Yes':'',x.dm?'Yes':'',x.reply?'Yes':''])]
 const file=URL.createObjectURL(new Blob([data.map(row=>row.map(wrap).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 let a=document.createElement('a');a.href=file;a.download='relay-contacts.csv';a.click();setTimeout(()=>URL.revokeObjectURL(file),3000)
}


function go(n,s=0,k=-1){
 page=n;search='';stage=s;filter=k;field=-1;selected.clear()
 if(modal.open)modal.close()
 render()
 window.scrollTo(0,0)
}
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]')
 if(!b||busy)return
 const [act,v]=b.dataset.a.split(':')
 switch(act){
 case 'page':return go(+v)
 case 'category':return go(3,0,+v)
 case 'stat':return go(+v?2:1,+v)
 case 'add':return contact('',v??-1)
 case 'target':return target(+v)
 case 'profile':return profile()
 case 'resume':return resume()

 case 'gmail':return connect()
 case 'agent':return emailAgent()
 case 'prepare':return prepareCampaign()
 case 'pause':return runAgent('controlAgent','pause')
 case 'continue':return runAgent('controlAgent','resume')
 case 'clearqueue':return show('Clear this campaign?',btn('clearnow','Stop and clear pending messages','danger')+btn('agent','Cancel'))
 case 'clearnow':return runAgent('controlAgent','clear')
 case 'exclude':return runAgent('excludeAddress',queue.items[+v].to)
 case 'composegmail':{
  const m=batch[Number(v)]
  const query=new URLSearchParams({view:'cm',fs:'1',to:m.to,su:$('[name=s'+v+']').value,body:$('[name=b'+v+']').value})
  window.open('https://mail.google.com/mail/?'+query,'_blank','noopener,noreferrer');return
 }
 case 'export':return exportCSV()
 case 'import':return importCSV()
 case 'edit':return contact(v)
 case 'remove':return show('Delete this contact?',`<p>This also removes the saved outreach history for ${esc(person(v).name)} on this device.</p>${btn('delete:'+v,'Delete contact','danger')}${btn('close','Cancel')}`)
 case 'delete':state.people=state.people.filter(x=>x.id!==v);selected.delete(v);return save('Contact deleted')
 case 'download':{
  let a=document.createElement('a');a.href='data:application/pdf;base64,'+state.resume.data;a.download=state.resume.name;a.click();return
 }
 case 'deletepdf':state.resume=null;return save('Résumé removed')
 case 'accepted':person(v).link=2;save();return linkedin(v)
 case 'mail':return review([v])
 case 'review':return review([...selected])
 case 'li':return linkedin(v)
 case 'log':return historyOf(v)
 case 'copy':return copyText(v==='li'?$('[name=body]'):$('[name=b'+v+']'))
 case 'close':return modal.close()
 case 'help':return show('Using Relay',`<div class="stack"><p>Complete your profile and add a PDF. Use one browser and one tab to keep your records together.</p><p>Explore organizations, add contacts or import a CSV. Check each contact’s field, name and organization before drafting.</p><p>Use Email agent for unattended introductions, or Outreach to review separate emails. Update replies under Edit. Relay does not read your inbox.</p><p>Send invitations on LinkedIn, then mark them accepted or refresh your connections CSV. Select Message to prepare a personal note.</p><small>Clear site data to erase local records. Your Google account keeps hashed recipient identifiers and receipt states for duplicate prevention.</small></div>${btn('profile','Edit profile','primary')}`)
 }
})
modal.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
root.addEventListener('input',e=>{
 if(e.target.id==='search'){search=e.target.value;list()}
 if(e.target.id==='lookup')choices()
})
root.addEventListener('change',e=>{
 const t=e.target,v=+t.value
 if(t.id==='stage'){stage=v;selected.clear();list()}
 if(t.id==='filter'){filter=v;render()}
 if(t.id==='field'){field=v;render()}
 if(t.dataset.select){
  if(t.checked&&selected.size>=75){t.checked=false;return flash('Choose up to 75 contacts.')}
  if(t.checked)selected.add(t.dataset.select);else selected.delete(t.dataset.select)
  list()
 }
 if(t.id==='hr')choices()
 if(t.dataset.import!=null){imports[+t.dataset.import].take=t.checked;choices()}
 if(t.id==='attach'){
  attachment=t.checked
  batch.forEach((m,i)=>{
   const box=$('[name=b'+i+']'),line='I’ve attached my résumé for your reference.'
   if(!attachment)box.value=box.value.replace(line+'\n\n','').replace(line,'')
   else if(!box.value.includes(line))box.value+='\n\n'+line
  })
 }
})
init()
