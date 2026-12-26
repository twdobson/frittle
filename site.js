{
// The site works without this file. It adds: data files open on the page, moving views play, posts open large, and inside a preview frame the publication links swap the page in place.
// Cards on the About page: pick what to compare by, and they move into that order.
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click',e=>{const b=e.target.closest('.pack button');if(!b)return;const p=b.closest('.pack'),l=p.querySelector('.cards'),k=b.dataset.k,c=[...l.children],was=c.map(x=>x.getBoundingClientRect());
 p.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));l.dataset.k=k;const rank=x=>+x.dataset.r.split(' ')[k];[...c].sort((x,y)=>rank(x)-rank(y)).forEach(x=>l.append(x));
 if(!reduce.matches)c.forEach((x,i)=>{const r=x.getBoundingClientRect();x.animate([{transform:`translate(${was[i].x-r.x}px,${was[i].y-r.y}px)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,.8,.3,1)'})})});
// One sound at a time: a video stops the talking picture, and the other way round.
// Some hosts can't send a video in pieces, which iPhones need. If it fails, load it whole and offer it again.
document.addEventListener('error',e=>{const v=e.target;if(v.tagName!=='VIDEO'||v.dataset.whole)return;v.dataset.whole=1;fetch(v.getAttribute('src')).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.src=URL.createObjectURL(b)}).catch(()=>{})},true);
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')views.forEach(v=>{if(v.snd)v.ctl.querySelector('.sound').click()})},true);
const label=()=>document.querySelectorAll('.stack').forEach(t=>{const h=[...t.rows[0].cells];t.querySelectorAll('tbody tr').forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i].textContent))});
const tabInView=()=>{const c=document.querySelector('.rail [aria-current]'),r=c&&c.parentElement;if(r&&r.scrollHeight>r.clientHeight)r.scrollTop=c.offsetTop-r.clientHeight/2;if(r&&r.scrollWidth>r.clientWidth)r.scrollLeft=c.offsetLeft-(r.clientWidth-c.offsetWidth)/2};
// Phones: the row of tabs slides away while reading down, and comes back on the way up.
let lastY=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-lastY)<8)return;document.documentElement.classList.toggle('down',y>lastY&&y>120);lastY=y},{passive:true});
document.body.insertAdjacentHTML('beforeend','<dialog id="file"><header><b id="fname"></b><button id="copy">Copy</button><button id="close">Close</button></header><pre id="ftext"></pre></dialog>');
const $=i=>document.getElementById(i),d=$('file'),framed=window.self!==window.top;
const openFile=async a=>{$('fname').textContent=a.getAttribute('href');$('ftext').textContent='Loading…';$('copy').textContent='Copy';if(!d.open)d.showModal();
 try{const r=await fetch(a.href);if(!r.ok)throw 0;$('ftext').textContent=await r.text()}catch{$('ftext').textContent='This file could not be opened here.'}};
// Moving views. Only the one nearest the middle of the screen runs, so phones stay cool.
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let views=[],scripts,last=0,ticking;
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
const draw=v=>{const w=Math.min(1620,Math.round(v.cv.clientWidth*Math.min(2,devicePixelRatio||1)));if(!w)return;if(v.cv.width!==w){v.cv.width=w;v.cv.height=Math.round(w*1.25)}const c=v.cv.getContext('2d'),k=w/1080;c.setTransform(k,0,0,k,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';scene(v.id).draw(c,v.t);v.cv.style.opacity=1};
const middle=()=>{let b=null,bd=1e9;for(const v of views){const r=v.cv.getBoundingClientRect();if(r.bottom<60||r.top>innerHeight-60)continue;const d=Math.abs((r.top+r.bottom)/2-innerHeight/2);if(d<bd){bd=d;b=v}}return b};
const hear=v=>v.au.play().catch(()=>{}),hush=v=>views.forEach(u=>{if(u!==v&&u.au&&!u.au.paused)u.au.pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
const tick=n=>{requestAnimationFrame(tick);if(n-last<30)return;const dt=Math.min(.1,(n-last)/1000);last=n;if(document.hidden)return;const v=middle();hush(v);if(v&&v.on){if(v.snd){if(v.au.paused&&!v.au.ended)hear(v);v.t=Math.min(v.au.currentTime,scene(v.id).dur-.01)}else v.t=(v.t+dt)%scene(v.id).dur;draw(v)}};
const moving=async()=>{hush();views=[...document.querySelectorAll('.live')].map(el=>({id:el.dataset.id,cv:el.querySelector('canvas'),ctl:document.querySelector(`.ctl[data-for="${el.dataset.id}"]`),t:null,on:!still}));if(!views.length)return;
 try{await (scripts??=script('live/data.js').then(()=>script('live/scenes.js')).then(()=>script('live/story.js')));await Promise.all([500,600,700,800].map(w=>document.fonts.load(w+' 20px Manrope'))).catch(()=>{})}catch{return}
 for(const v of views){v.t=v.id==='story'?0:scene(v.id).poster;const b=v.ctl.querySelector('.play'),q=v.ctl.querySelector('.sound');
  // With sound on, the picture follows the voice, so the two can't drift apart. Sound only starts on a tap, from the beginning.
  const say=()=>{b.textContent=v.on?'Pause':'Play';if(q)q.textContent=v.snd?'Sound off':'Play with sound'},flip=()=>{v.on=!v.on;if(v.snd)v.on?hear(v):v.au.pause();say()};say();b.onclick=flip;v.cv.onclick=flip;
  v.ctl.querySelectorAll('[data-t]').forEach(k=>k.onclick=()=>{v.t=+k.dataset.t;v.on=false;if(v.snd){v.au.pause();v.au.currentTime=v.t}say();draw(v)});
  // Loaded whole beforehand: that makes it possible to jump inside the sound on any server.
  const voice=u=>{v.au=new Audio(u);v.au.onended=()=>{v.on=false;v.t=scene(v.id).dur-.01;say();draw(v)}};
  if(q)fetch(q.dataset.src).then(r=>r.ok?r.blob():Promise.reject()).then(f=>{if(!v.au)voice(URL.createObjectURL(f))}).catch(()=>{});
  if(q)q.onclick=()=>{if(v.snd){v.snd=false;v.au.pause()}else{if(!v.au)voice(q.dataset.src);v.snd=v.on=true;document.querySelectorAll('video').forEach(x=>x.pause());v.t=v.au.currentTime=0;hear(v)}say()};
  v.ctl.classList.add('ready')}
 if(!ticking){ticking=1;requestAnimationFrame(tick)}};
// Tap a post to see it large.
document.body.insertAdjacentHTML('beforeend','<dialog id="big"><button id="shut">Close</button><img alt=""></dialog>');
const big=$('big');big.onclick=()=>big.close();
const enlarge=a=>{const i=big.querySelector('img');i.src=a.href;i.alt=a.querySelector('img').alt;big.showModal();big.scrollTo(0,0)};
let here='';
const go=async(page,id)=>{try{const r=await fetch(page+'.html');if(!r.ok)throw 0;const doc=new DOMParser().parseFromString(await r.text(),'text/html'),n=doc.getElementById('book');if(!n)throw 0;
 $('book').replaceWith(document.adoptNode(n));document.title=doc.title;here=page;label();tabInView();moving();const t=id&&$(id);t?t.scrollIntoView():scrollTo(0,0)}catch{location.href=page+'.html'+(id?'#'+id:'')}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const h=a.getAttribute('href');
 if(a.classList.contains('post')){e.preventDefault();enlarge(a);return}
 if(/^[^:]+\.(csv|json|txt)$/.test(h)){e.preventDefault();openFile(a);return}
 const m=framed&&h.match(/^([a-z-]+)\.html(?:#(.+))?$/);if(m){e.preventDefault();const p=m[1];go(p,m[2]).then(()=>{if(!m[2])location.hash=p==='index'?'contents':p})}});
const byHash=()=>{const s=location.hash.slice(1),p=s==='contents'?'index':s;if(framed&&p!==here&&!$(s)&&(p==='index'||/^(population|census|births|marriages|deaths|households|poverty|jobs|informal-business|justice|travel|about|use)$/.test(p)))go(p)};
addEventListener('hashchange',byHash);
$('copy').onclick=()=>navigator.clipboard.writeText($('ftext').textContent).then(()=>$('copy').textContent='Copied',()=>$('copy').textContent='Copy failed');
$('close').onclick=()=>d.close();
label();tabInView();moving();byHash();
}
