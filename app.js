const $=s=>document.querySelector(s);
const dialog=$('dialog'),form=$('form'),sent=$('#sent'),menu=$('#menu'),nav=$('nav');
function request(value){
 sent.hidden=true;form.hidden=false;
 form.elements.service.value=value||'General electrical service';
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;form.elements.customer.focus();
}
document.querySelectorAll('[data-request]').forEach(b=>b.onclick=()=>request(b.dataset.request));
$('.close').onclick=()=>dialog.close();
let draft='';
form.onsubmit=e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 const to='allianceelectric@aol.com',subject=d.service+' request';
 const body='Name: '+d.customer+'\nPhone: '+d.phone+'\nService: '+d.service+'\n\n'+d.description;
 const query='subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'));
 draft='To: '+to+'\nSubject: '+subject+'\n\n'+body;
 $('#gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 $('#copied').textContent='';
 form.hidden=true;sent.hidden=false;dialog.scrollTop=0;sent.focus();
 location.href='mailto:'+to+'?'+query;
};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft);$('#copied').textContent='Copied. Paste it into an email to allianceelectric@aol.com.'}
 catch{$('#copied').textContent='Copying is blocked in this browser. Please call us instead.'}
};
$('#back').onclick=()=>{sent.hidden=true;form.hidden=false;form.elements.customer.focus()};
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...nav.querySelectorAll('a')];
function active(){
 let current=links[0];
 links.slice(1).forEach(a=>{if($(a.hash).getBoundingClientRect().top<=140)current=a});
 if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-2)current=links[links.length-1];
 links.forEach(a=>a.classList.toggle('active',a===current));
}
addEventListener('scroll',active,{passive:true});active();

const belt=$('.belt'), motion=$('#motion');
const duplicate=belt.firstElementChild.cloneNode(true);
duplicate.setAttribute('aria-hidden','true');
belt.append(duplicate);
motion.onclick=()=>{
 const paused=$('.rail').classList.toggle('paused');
 motion.textContent=paused?'Resume logos':'Pause logos';
 motion.setAttribute('aria-pressed',String(paused));
};
document.querySelectorAll('.hotels article').forEach(article=>{
 const scene=article.querySelector('.scene');
 const options=article.querySelectorAll('button');
 options.forEach(option=>option.onclick=()=>{
  const photo=option.querySelector('img');
  scene.src=photo.src;
  scene.alt=article.querySelector('h3').textContent+' — '+photo.alt;
  options.forEach(item=>item.setAttribute('aria-pressed',String(item===option)));
 });
});
