import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8')
const html='<!doctype html>\n<html lang="en"><head><title>Relay | Internship outreach</title><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><style>body{margin:0;background:#f7f8f6}'+read('src/app.css')+'</style></head><body>'+read('src/shell.html')+'<script>\n(function(){\n'+read('src/app.js')+'\n})()\n</script></body></html>'
// Keep app HTML templates inside the JS intact across HtmlService parsing.
const appSource=html.split('<script>')[1].split('</script>')[0]
const payload=Buffer.from(appSource,'utf8').toString('base64')
const bootstrap=`
(function(){
  var report=document.createElement('div');
  report.style.cssText='margin:24px;font:16px system-ui';
  document.body.appendChild(report);
  function failed(message){report.textContent='Relay could not load. '+message}
  window.addEventListener('error',function(e){failed(e.message+' (line '+e.lineno+')')});
  try{
    var script=document.createElement('script');
    var binary=atob('${payload}');
    var bytes=Uint8Array.from(binary,function(c){return c.charCodeAt(0)});
    script.textContent=new TextDecoder().decode(bytes);
    document.body.appendChild(script);
  }catch(e){failed(e.message)}
})();
`
const hosted=html.replace(appSource,()=>bootstrap)
const code=read('backend/Code.gs').replace("createHtmlOutputFromFile('Index')","createHtmlOutput(relayPage_())")+'\nfunction relayPage_(){\n  return '+JSON.stringify(hosted)+'\n}\n'
if(new Function(code+';return relayPage_()')()!==hosted)throw Error("Invalid Google bundle")
mkdirSync('docs',{recursive:true})
writeFileSync('docs/index.html',html)
writeFileSync('docs/Relay.gs',code)
copyFileSync('backend/appsscript.json','docs/appsscript.json')
copyFileSync('src/setup.html','docs/setup.html')
writeFileSync('docs/.nojekyll','')
