import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const app=fs.readFileSync('src/app.js','utf8').replace(/\ninit\(\)\s*$/,'')
function fixture(){
 const context={crypto,window:{},document:{getElementById:()=>({querySelector:()=>({addEventListener(){}}),addEventListener(){}})}}
 vm.createContext(context)
 vm.runInContext(app+";this.li=li;this.esc=esc",context)
 return context
}
test('Google Contacts and LinkedIn CSV import, including quoted fields',()=>{
 const ctx=fixture()
 const first=ctx.parseCSV('First Name,Last Name,E-mail 1 - Value,Organization Name\nExample,Recruiter,someone@example.org,NTPC')[0]
 assert.equal(first.kind,1)
 assert.equal(first.field,1)
 const second=ctx.parseCSV('Notes:\nExported contacts\nFirst Name,Last Name,URL,Company,Position,Connected On\nExample,Contact,https://in.linkedin.com/in/example/,IIT Bombay,"Professor, EE",8 Jan 2027')[0]
 assert.equal(second.link,2)
 assert.equal(second.kind,2)
 assert.equal(second.role,'Professor, EE')
 assert.equal(second.url,'https://www.linkedin.com/in/example')
 assert.equal(ctx.li('https://unrelated.example.org/in/abc'),'')
 assert.equal(ctx.parseCSV('Name,Email\nInvalid,someone@example.org;other@example.org').length,0)
})
test('templates include the correct field and identity without invented experience',()=>{
 const ctx=fixture()
 vm.runInContext("state.profile={name:'Test Student',college:'Test College'}",ctx)
 const contact={kind:2,field:0,org:'IIT Bombay',name:'Example',email:'example@example.org'}
 const m=ctx.message(contact,'mail',true)
 assert.match(m.body,/research internship in VLSI/)
 assert.match(m.body,/Test College/)
 assert.match(m.body,/attached/)
 assert.doesNotMatch(ctx.message({...contact,kind:1},'mail',false).body,/attached/)
 assert.match(ctx.message({...contact,kind:1},'dm'),/industrial training/)
 assert.ok(ctx.message({...contact,name:'Long name '.repeat(32)},'invite').length<=200)
 assert.equal(ctx.esc('<b>'),'&lt;b&gt;')
})
