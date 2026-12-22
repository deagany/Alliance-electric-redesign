const $=s=>document.querySelector(s);
const dialog=$('dialog'),form=$('form'),detail=$('#detail'),menu=$('#menu'),nav=$('nav');
const services=[
['Residential','Panel upgrades and whole-home rewiring','Outlets, GFCI circuits and surge protection','Ceiling fans, landscape lighting and wireless controls','Dedicated circuits for dryers, hot tubs and spas','Standby generators and home automation','Troubleshooting, inspections and code corrections'],
['Commercial','Three-phase wiring and transformer connections','Panels, subpanels and equipment circuits','Office, retail and parking lot lighting','Lighting retrofits and preventive maintenance','Data cabling, fiber optics and phone lines','Inspections, repairs and code corrections'],
['Fire & Life Safety','Commercial fire alarm systems','Residential smoke and carbon monoxide detectors','Security and alarm systems','Perimeter security and lighting','Surveillance systems']
];
function request(value){
 detail.hidden=true;form.hidden=false;
 form.elements.service.value=value||'General electrical service';
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;form.elements.customer.focus();
}
services.forEach(([name,...items],index)=>{
 const card=document.createElement('button');
 card.className='card';
 card.innerHTML='<img src="service'+index+'.webp" alt=""><div>'+name+'<span aria-hidden="true">+</span></div>';
 if(index===2){
  const image=card.querySelector('img');
  image.alt="Honeywell Silent Knight 6820 fire alarm control panel";
  image.classList.add('panel-photo');
 }
 card.onclick=()=>{
 form.hidden=true;detail.hidden=false;
 detail.innerHTML='<h2>'+name+'</h2><ul>'+items.map(i=>'<li>'+i+'</li>').join('')+'</ul><button class="btn">Request Service</button>';
 if(index===2){
  const picture=document.createElement('img');
  picture.src='silent-knight-6820.webp';
  picture.alt='Silent Knight 6820 fire alarm panel in its red enclosure';
  picture.className='panel-full';
  detail.querySelector('h2').after(picture);
 }
 detail.querySelector('button').onclick=()=>request(form.elements.service.options[index+2].value);
 dialog.showModal();
 };
 $('#cards').append(card);
});
document.querySelectorAll('[data-request]').forEach(b=>b.onclick=()=>request(b.dataset.request));
$('.close').onclick=()=>dialog.close();
form.onsubmit=e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 location.href='mailto:allianceelectric@aol.com?subject='+encodeURIComponent(d.service+' request')+'&body='+encodeURIComponent('Name: '+d.customer+'\nPhone: '+d.phone+'\nService: '+d.service+'\n\n'+d.description);
};
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function active(){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')))}
window.onhashchange=active;active();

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
