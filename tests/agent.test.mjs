import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
const source=fs.readFileSync('backend/Code.gs','utf8')
const sender='student@example.org'
const batch=(names,limit=10)=>({approved:true,sender,limit,items:names.map(n=>({to:n+'@example.org',subject:'EE internship',body:'Hello '+n}))})
function runner(){
 const data={},sent=[],files=new Map(),triggers=new Set()
 const state={quota:100,day:'2027-01-01',fail:false,active:sender}
 const user={getEmail:()=>sender}
 const sandbox={
  Session:{getEffectiveUser:()=>user,getActiveUser:()=>({getEmail:()=>state.active})},
  PropertiesService:{getUserProperties:()=>({getProperty:k=>data[k],setProperty:(k,v)=>data[k]=v,setProperties:d=>Object.assign(data,d),deleteProperty:k=>delete data[k]})},
  LockService:{getUserLock:()=>({tryLock:()=>true,releaseLock(){}})},
  MailApp:{getRemainingDailyQuota:()=>state.quota,sendEmail:m=>{if(state.fail)throw Error('Unknown');sent.push(m)}},
  Utilities:{formatDate:()=>state.day,newBlob:s=>({getBytes:()=>Buffer.from(s)}),DigestAlgorithm:{},computeDigest:(_,s)=>createHash('sha256').update(s).digest(),base64EncodeWebSafe:b=>b.toString('base64url'),base64Decode:s=>Buffer.from(s,'base64')},
  ScriptApp:{getProjectTriggers:()=>[...triggers],deleteTrigger:t=>triggers.delete(t),newTrigger:name=>({timeBased(){return this},everyMinutes(n){assert.equal(n,15);return this},create(){triggers.add({getHandlerFunction:()=>name})}}), getOAuthToken:()=>''},
  UrlFetchApp:{fetch:(url,o)=>{
    assert.match(url,/^https:\/\/www.googleapis.com\//)
    if(o.method==='post')files.set('test',o.payload)
    if(o.method==='delete')files.delete('test')
    return {getResponseCode:()=>200,getContentText:()=>'{"id":"test"}',getBlob:()=>({setName:()=>files.get('test')})}
  }}
 }
 vm.createContext(sandbox)
 vm.runInContext(source,sandbox)
 return {...sandbox,sent,files,triggers,state}
}
test('rejects duplicate, malformed, unauthorized and oversized requests',()=>{
 const a=runner()
 for(const b of [batch(['a','A']),batch(['a,b']),batch(['b'],31),{...batch(['b']),approved:false},batch(Array(76).fill('a'))])assert.throws(()=>a.launchAgent(b))
 a.state.active='another@example.org'
 assert.throws(()=>a.launchAgent(batch(['a'])))
 assert.throws(()=>a.agentStatus())
 assert.equal(a.triggers.size,0)
})
test('daily pacing, PDF, pause, resume, opt-out, completion and permanent suppression',()=>{
 const a=runner()
 a.launchAgent({...batch(['a','b','c'],1),pdf:Buffer.from('%PDF-1.4').toString('base64')})
 assert.equal(a.triggers.size,1)
 assert.equal(a.sent.length,0)
 assert.throws(()=>a.deliver(batch(['b'])))
 a.relayTick_();a.relayTick_()
 assert.equal(a.sent.length,1)
 assert.equal(a.sent[0].attachments[0].toString(),'%PDF-1.4')
 a.controlAgent('pause');a.state.day='2027-01-02';a.relayTick_()
 assert.equal(a.sent.length,1)
 a.excludeAddress('b@example.org')
 a.controlAgent('resume');a.relayTick_()
 assert.deepEqual(a.sent.map(m=>m.to),['a@example.org','c@example.org'])
 assert.equal(a.agentStatus().status,'Finished')
 assert.equal(a.files.size,0);assert.equal(a.triggers.size,0)
 a.controlAgent('clear')
 assert.throws(()=>a.launchAgent(batch(['a'])))
 assert.throws(()=>a.deliver(batch(['b'])))
})
test('quota and uncertain delivery do not duplicate',()=>{
 const a=runner();a.launchAgent(batch(['a','b']))
 a.state.quota=0;a.relayTick_();assert.equal(a.sent.length,0)
 a.state.quota=2;a.state.fail=true;a.relayTick_()
 assert.equal(a.agentStatus().status,'Paused')
 assert.equal(a.agentStatus().items[0].status,'Check Gmail')
 a.state.fail=false;a.controlAgent('resume');a.relayTick_()
 assert.deepEqual(a.sent.map(x=>x.to),['b@example.org'])
})
test('manual send and automated delivery share a suppression list',()=>{
 const a=runner()
 assert.equal(a.deliver(batch(['one']))[0].ok,true)
 assert.throws(()=>a.launchAgent(batch(['one'])))
 a.launchAgent(batch(['two']));a.controlAgent('clear');a.relayTick_()
 assert.equal(a.sent.length,1)
})
test('standalone script and static app stay in sync',()=>{
 const bundle=fs.readFileSync('docs/Relay.gs','utf8')
 const html=vm.runInNewContext(bundle+';relayPage_()')
 const loader=html.split('<script>')[1].split('</script>')[0]
 let js
 const document={createElement:()=>({style:{}}),body:{appendChild:e=>{if(e.textContent)js=e.textContent}}}
 vm.runInNewContext(loader,{document,window:{addEventListener(){}},atob,TextDecoder})
 assert.equal(html.replace(loader,()=>js),fs.readFileSync('docs/index.html','utf8'))
 new vm.Script(js)
 new vm.Script(html.split('<script>')[1].split('</script>')[0])
})
