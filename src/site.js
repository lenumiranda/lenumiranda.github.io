'use strict';
const $=s=>document.querySelector(s);
function get(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,val){try{localStorage.setItem(key,val)}catch{}}
const lang=Object.hasOwn(COPY,document.documentElement.dataset.lang)?document.documentElement.dataset.lang:'es';
let active=0;
const reel=$('#reel'), index=$('#reel-index'), cards=$('#cards'), dialog=$('#case-dialog');
function picture(project,where,i=0){
 const d=project[lang], path=i?project.extra[i-1]:project.src;
 if(project.art) return art(project.art,d[5],where);
 return `<img src="/${path}" alt="${d[5+i]}" decoding="async" ${where==='scene'?'fetchpriority="high"':'loading="lazy"'}>`;
}
function selectProject(i,animate=false){
 active=(i+featured.length)%featured.length; const project=featured[active], d=project[lang];
 reel.dataset.project=project.id;
 $('#folio').textContent=String(active+1).padStart(2,'0')+' / '+String(featured.length).padStart(2,'0');
 $('#reel-kind').textContent=d[1];$('#reel-name').textContent=d[0];$('#reel-desc').textContent=d[2];
 $('#scene').innerHTML=`<figure class="artwork">${picture(project,'scene')}</figure><div class="echo" aria-hidden="true">${project.mark}</div>`;
 if(animate){reel.classList.remove('swap');requestAnimationFrame(()=>requestAnimationFrame(()=>reel.classList.add('swap')));$('#announce').textContent=d[0]+'. '+d[1];}
 [...index.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(active===k)));
}
const casesById=new Map([...SUITE,...MORE_CASES].map(project=>[project.id,project]));
const featured=CARD_ORDER.map(id=>casesById.get(id));
function addCard(id,container){
 const project=casesById.get(id), d=project[lang], card=document.createElement('button');
 card.type='button';card.className='card';card.setAttribute('aria-haspopup','dialog');
 card.innerHTML=`<span class="thumb" style="background:${project.color}">${picture(project,'card-'+id)}</span><span class="stamp">${d[1]}</span><span class="name">${d[0]}</span>`;
 card.addEventListener('click',()=>showCase(id));container.append(card);
}
function renderCards(){
 const more=$('#more-cards');
 index.replaceChildren();cards.replaceChildren();more.replaceChildren();
 featured.forEach((project,i)=>{
  const d=project[lang], b=document.createElement('button');
  b.type='button';b.textContent=d[0];b.setAttribute('aria-pressed',String(active===i));b.addEventListener('click',()=>selectProject(i,true));index.append(b);
 });
 CARD_ORDER.forEach(id=>addCard(id,cards));MORE_ORDER.forEach(id=>addCard(id,more));
}
function showCase(id){
 const project=casesById.get(id), d=project[lang], t=COPY[lang], media=[0,...(project.extra||[]).map((x,j)=>j+1)];
 const caption=project.art?(project.id==='chatbot'?t.concept:t.demoArt):null;
 $('#dialog-content').innerHTML=`<div class="modal-top"><span class="eyebrow">${d[1]}</span><button id="dismiss" type="button" autofocus>${t.close}</button></div><div class="modal-body"><h2 id="dialog-title">${d[0]}</h2><p>${d[2]}</p><div class="modal-story"><div><h3>${t.role}</h3><p>${d[3]}</p></div><div><h3>${t.outcome}</h3><p>${d[4]}</p></div></div><div class="modal-images${id==='mobomo'?' archive-gallery':''}">${media.map(k=>`<figure>${picture(project,'modal-'+id+'-'+k,k)}<figcaption>${caption||d[5+k]}</figcaption></figure>`).join('')}</div>${project.id==='apacheta'||project.link?`<a class="pill" href="${project.id==='apacheta'?ROUTES[lang].apacheta:project.link}">${project.id==='apacheta'?t.openApacheta:project.id==='tablero'?t.demo:t.source}</a>`:''}${project.repo?`<a class="pill secondary-project-link" href="${project.repo}">${t.repo}</a>`:''}</div>`;
 if(!dialog.open)dialog.showModal(); dialog.scrollTop=0;
 $('#dismiss').addEventListener('click',()=>dialog.close());
}
function setTheme(theme){
 document.documentElement.dataset.theme=theme;$('#theme').setAttribute('aria-pressed',String(theme==='dark'));
}
setTheme(document.documentElement.dataset.theme);
$('#theme').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);save('em-theme-v3',next);});
$('#prev').addEventListener('click',()=>selectProject(active-1,true));$('#next').addEventListener('click',()=>selectProject(active+1,true));
reel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();selectProject(active+(e.key==='ArrowLeft'?-1:1),true);}});
$('#reel-case').addEventListener('click',()=>showCase(featured[active].id));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)reel.addEventListener('pointermove',e=>{const r=reel.getBoundingClientRect();reel.style.setProperty('--pointer',Math.min(95,Math.max(5,(e.clientX-r.left)/r.width*100))+'%');});
renderCards();selectProject(0);
const serviceTabs=[...document.querySelectorAll('#service-tabs [role=tab]')];
function selectService(n,focus=false){
 serviceTabs.forEach((button,i)=>{
  const selected=i===n;
  button.setAttribute('aria-selected',String(selected));
  button.tabIndex=selected?0:-1;
  document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;
 });
 if(focus)serviceTabs[n].focus();
}
serviceTabs.forEach((button,i)=>{
 button.addEventListener('click',()=>selectService(i));
 button.addEventListener('keydown',e=>{
  let next;
  if(e.key==='ArrowLeft')next=(i+serviceTabs.length-1)%serviceTabs.length;
  if(e.key==='ArrowRight')next=(i+1)%serviceTabs.length;
  if(e.key==='Home')next=0;
  if(e.key==='End')next=serviceTabs.length-1;
  if(next!==undefined){e.preventDefault();selectService(next,true);}
 });
});
