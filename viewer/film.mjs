// films an episode frame by frame: node film.mjs <episode> <out dir> <from s> <to s> [every nth worker i/n] [fps] [w] [h]
// the page's own clock, animations and sound cues run on a counted clock, so the film is smooth on any machine; sound cues go to cues.json
import{chromium}from'playwright-core';import http from'http';import fs from'fs';
const[,,ep,out,A='0',B='999',part='0/1',fps='30',w='1920',h='1080']=process.argv,[pi,pn]=part.split('/').map(Number),F=+fps;fs.mkdirSync(out,{recursive:true});
const srv=http.createServer((q,a)=>{const f='site/'+decodeURIComponent(q.url.split('?')[0]);fs.readFile(f,(e,b)=>{a.writeHead(e?404:200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});a.end(b)})}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{
  let T=0,q=[],id=0;performance.now=()=>T;window.requestAnimationFrame=f=>(q.push([++id,f]),id);window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};
  const cues=window.__cues=[],names=new WeakMap(),ft=window.fetch.bind(window);window.fetch=async(u,...r)=>{const s=await ft(u,...r),ab=s.arrayBuffer.bind(s);s.arrayBuffer=async()=>{const x=await ab();names.set(x,String(u).split('/').pop());return x};return s};
  const RealAC=window.AudioContext,prm=()=>({value:1,setValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(v){cues.push({t:T/1000,gain:v})}});
  window.AudioContext=class{constructor(){this.r=new OfflineAudioContext(1,1,44100);this.destination={}}get currentTime(){return T/1000}resume(){}
    async decodeAudioData(x){const n=names.get(x),d=await this.r.decodeAudioData(x);return{n,duration:d.duration}}
    createGain(){return{gain:prm(),connect(x){return x}}}createDynamicsCompressor(){return{threshold:{},ratio:{},connect(x){return x}}}
    createBufferSource(){let c;return{connect(x){return x},start(at,from=0){c={t:at,n:this.buffer.n,from,loop:this.loop?this.loopEnd:0};cues.push(c)},stop(at){if(c)c.stop??=at??T/1000}}}};
  for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','clear','clearBufferfv','blitFramebuffer','generateMipmap']){const P=WebGL2RenderingContext.prototype,o=P[k];P[k]=function(...a){if(!window.__skip)return o.apply(this,a)}} // frames nobody will see are not drawn
  window.__step=ms=>{T+=ms;const r=q;q=[];for(const[,f]of r)f(T);for(const a of document.getAnimations()){if(a.__t===undefined){a.pause();a.__t=0}else a.__t+=ms;a.currentTime=a.__t}};
});
await p.goto(`http://localhost:${srv.address().port}/index.html?ep=${ep}`);await p.waitForSelector('#begin:not([hidden])',{timeout:150000});
await p.addStyleTag({content:'#ctl,#mute{visibility:hidden!important}'});
await p.waitForTimeout(1500);await p.evaluate(()=>{for(let i=0;i<20;i++)__step(33);window.__c0=performance.now()/1000;__cues.length=0;document.querySelector('#begin').click()});
let n=0,done=false,t0=Date.now();const lines=[];let last='';
for(;!done&&n/F<+B;n++){const see=n/F>=+A&&n%pn===pi,s=await p.evaluate(([ms,see])=>{window.__skip=!see;__step(ms);return[document.querySelector('#pos').textContent,!document.querySelector('#start').hidden]},[1000/F,see]);if(s[1]){done=true;break}if(s[0]!==last){last=s[0];lines.push([n/F,s[0]])}
  if(see)await p.screenshot({path:`${out}/${String(n).padStart(5,'0')}.jpg`,type:'jpeg',quality:93})}
const cues=await p.evaluate(()=>__cues.map(c=>({...c,t:c.t-__c0,...(c.stop!==undefined?{stop:c.stop-__c0}:{})})));if(pi===0)fs.writeFileSync(`${out}/cues.json`,JSON.stringify({seconds:n/F,lines,cues},null,0));
console.log(part,'frames to',n,'sec',n/F,'took',(Date.now()-t0)/1000,lines.length,'lines');await b.close();srv.close();
