let tryEdit='clips/try-edit.mp4';fetch(tryEdit).then(r=>r.blob()).then(b=>tryEdit=URL.createObjectURL(b)).catch(()=>{});   // iPhones need the whole file
// Practice mode for the edit page: same page customers use, but nothing uploads, sends or charges.
{
const wait=ms=>new Promise(r=>setTimeout(r,ms)), T=[
 ['talk','The one habit that changed my mornings','Sample channel A',1840000,23],['lake','Dawn patrol, first cast','Sample channel B',912000,14],['couch','I tried it so you don\'t have to','Sample channel C',2300000,11],['reel','I cleaned a $600 combo I found','Sample channel D',640000,8.4]];
const mine={left:{reel:5,long:2},sent:[],ready:[{name:'Couch_talk',approved:'',changes:'',revisable:true,updated:'',thumb:'',videos:[{name:'couch_talk.mp4',path:'x',mb:1}]}]}, drafts={};
const find=n=>mine.ready.find(r=>r.name===n);
window.DEMO_API={
 state:async()=>{const now=Date.now();
  mine.sent.filter(u=>!u.out&&now-u.at>16000).forEach(u=>{u.out=true;mine.ready=[{name:'Sample_edit_'+(mine.ready.length+1),approved:'',changes:'',revisable:true,updated:'',thumb:'',videos:[{name:'sample_edit.mp4',path:'x',mb:1}]},...mine.ready]});
  return{ai:{left:{...mine.left},buy:{reel:'index.html#ai',long:'index.html#ai',starter:'index.html#ai',creator:'index.html#ai'}},ready:mine.ready.map(r=>({...r})),email:'you@example.com',uploads:mine.sent.filter(u=>!u.out).map(u=>({name:u.name,status:now-u.at>6000?'Editing now':'In line to edit'}))}},
 draft:async()=>({}),
 add:async(o,slot,u,off)=>{await wait(130);const n=Math.min(u.file.size,off+Math.ceil(u.file.size/8));(drafts[o]??={name:u.file.name});return{ok:true,received:n,done:n===u.file.size?u.file.name:''}},
 remove:async()=>({ok:true}),
 submit:async b=>{await wait(500);mine.left[b.kind]--;mine.left.reel-=b.reels||0;mine.sent.push({name:(drafts[b.order]||{}).name||'your clip',at:Date.now()});return{submitted:true}},
 find:async(q,k)=>{await wait(900);return{note:`Samples for the practice page. The real one searches YouTube for "${q}" and shows what's working right now.`,videos:T.map(([id,title,channel,views,times])=>({id,title,channel,views,times}))}},
 approve:async n=>{find(n).approved='now';return{approved_at:'now'}}, changes:async n=>{find(n).changes='now';return{changes_requested_at:'now'}},
 logout:async()=>({ok:true,to:'index.html'}), password:async()=>({ok:true}),
 file:p=>p?tryEdit:'', thumb:id=>`clips/try-${id}.jpg`, watch:()=>''};
addEventListener('DOMContentLoaded',()=>{
 const h=document.getElementById('hello');h.hidden=false;h.innerHTML='<p><b>Practice version.</b> Nothing is sent or charged.</p><a class="btn" href="index.html#ai">Get a real edit</a>';
 const g=document.getElementById('logo');g.outerHTML='<a class="logo" href="index.html" style="color:inherit;text-decoration:none">Editoryx</a>';
 const b=document.createElement('button');b.type='button';b.className='';b.style.cssText='align-self:center;min-height:34px;padding:0 14px 6px;font-weight:600;text-decoration:underline;text-underline-offset:4px';b.textContent='No clip handy? Use ours';
 b.onclick=async()=>{const blob=await(await fetch('clips/raw_demo.mp4')).blob(),d=new DataTransfer(),i=document.getElementById('inFootage');d.items.add(new File([blob],'couch-talk-raw.mp4',{type:'video/mp4'}));i.files=d.files;i.dispatchEvent(new Event('change'));b.remove()};
 document.getElementById('dropFootage').after(b);
 document.getElementById('foot').textContent='Practice version. Questions? Email hello@editoryx.co'});
}
