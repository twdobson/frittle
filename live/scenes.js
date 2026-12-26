// frittle lab scenes. Every scene draws a whole 1080x1350 post for time t (seconds), so the page and the video export share one source.
(()=>{const D=window.LAB,W=1080,H=1350,TAU=Math.PI*2,INK='#1D1D1F',PAPER='#F7F4F0',NIGHT='#0C0A08',CREAM='#F5F0EA';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},out=x=>1-Math.pow(1-cl(x),3),seg=(t,a,b)=>cl((t-a)/(b-a));
const RNG=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sum=a=>a.reduce((x,y)=>x+y,0);
const COL=['#FFD95C','#7B7FEE','#FFB340','#4DD97A','#C97AE8','#FF6B8A','#C4A07A','#3ADAD4','#5BA8FF']; // by province, D.P order
const SHARE=[7090788,3039834,16104933,12232247,6366192,5076133,1379183,4183947,7627688].map(v=>Math.round(v/631009.45)); // share of people by province, D.P order (P0302 Table 10), from the exact counts and not the dots
const font=(s,w)=>`${w} ${s}px Manrope, sans-serif`;
function txt(c,s,x,y,o={}){c.font=font(o.size||24,o.w||600);c.textAlign=o.a||'left';c.globalAlpha=o.al==null?1:o.al;if(o.halo){c.strokeStyle=o.halo;c.lineWidth=o.hw||8;c.lineJoin='round';c.strokeText(s,x,y);}c.fillStyle=o.fill||c.ink;c.fillText(s,x,y);c.globalAlpha=1;}
// wrapped text with **bold** runs; returns the baseline after the last line
function rich(c,s,x,y,size,w,maxw,lh,ls=0,al=1){const words=[];let b=false;s.split('**').forEach((p,i,ps)=>{b=i%2===1;p.split(/(\n| )/).forEach((q,j)=>{if(q&&q!==' ')words.push([q,b,j===0&&i>0&&ps[i-1]!==''&&!/\s$/.test(ps[i-1])])})});
 c.letterSpacing=ls+'px';c.textAlign='left';c.fillStyle=c.ink;c.globalAlpha=al;let cx=x;for(const[q,bb,glue]of words){if(glue)cx-=size*.26;if(q==='\n'){cx=x;y+=lh;continue}c.font=font(size,bb?800:w);const m=c.measureText(q).width;if(!glue&&cx>x&&cx+m>x+maxw){cx=x;y+=lh}c.fillText(q,cx,y);cx+=m+size*.26}
 c.letterSpacing='0px';c.globalAlpha=1;return y+lh}
function frame(c,s){c.ink=s.dark?CREAM:INK;
 c.font=font(24,800);const tw=c.measureText(s.tag).width;c.fillStyle=s.color;c.beginPath();c.roundRect(72,64,tw+40,52,4);c.fill();txt(c,s.tag,92,99,{size:24,w:800,fill:'#fff'});
 txt(c,s.where,1008,98,{size:22,w:700,a:'right'});
 const y=rich(c,s.h1,72,196,58,500,936,63,-1.7);rich(c,s.sub,72,y-10,26,500,936,34);
 c.fillStyle=s.color;c.fillRect(72,1226,936,3);s.src.forEach((l,i)=>txt(c,l,72,1262+i*28,{size:20}));
 const lx=964,ly=1242,q=c.ink===INK?'#000':'#fff';c.strokeStyle=q;c.fillStyle=q;c.lineWidth=1;c.beginPath();c.roundRect(lx,ly,42,42,2);c.moveTo(lx+21,ly);c.lineTo(lx+21,ly+42);c.moveTo(lx,ly+21);c.lineTo(lx+42,ly+21);c.stroke();c.beginPath();c.roundRect(lx+21,ly,21,21,[0,2,0,0]);c.fill();txt(c,'frittle',lx+21,ly+62,{size:18,w:700,a:'center'})}
const cache=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));return k};
const inPoly=(x,y,rs)=>{let r=false;for(const p of rs)for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;return r};
const main=p=>D.map[p].reduce((a,b)=>b[0].length>a[0].length?b:a);
const cen=D.P.map((_,p)=>{const r=main(p)[0];let a=0,x=0,y=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const k=r[j][0]*r[i][1]-r[i][0]*r[j][1];a+=k;x+=(r[j][0]+r[i][0])*k;y+=(r[j][1]+r[i][1])*k}return[x/3/a,y/3/a]});
const S=[];

// ---------- 1 the crowd: 6 310 dots, 10k people each ----------
S.push(()=>{const dots=[];D.crowd.forEach((ss,p)=>ss.forEach((as,s)=>as.forEach((n,a)=>{for(let i=0;i<n;i++)dots.push({p,s,a})})));const N=dots.length,R=RNG(4);
 // crowd: one round gathering, everyone mixed
 const ord=[...dots.keys()];for(let i=N-1;i>0;i--){const j=R()*(i+1)|0;[ord[i],ord[j]]=[ord[j],ord[i]]}
 ord.forEach((k,i)=>{const r=4.75*Math.sqrt(i+.5),a=i*2.399963;dots[k].v0=[540+r*Math.cos(a),815+r*Math.sin(a)];dots[k].d=R()});
 // map: even scatter inside each province
 const sc=.83,ox=112,oy=400;const by=D.P.map((_,p)=>dots.filter(d=>d.p===p));
 by.forEach((ds,p)=>{const polys=D.map[p],all=polys.flatMap(q=>q[0]);const x0=Math.min(...all.map(q=>q[0])),x1=Math.max(...all.map(q=>q[0])),y0=Math.min(...all.map(q=>q[1])),y1=Math.max(...all.map(q=>q[1]));
  const pts=[];const hal=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=i/b|0}return r};for(let i=1;pts.length<ds.length;i++){const x=x0+hal(i,2)*(x1-x0),y=y0+hal(i,3)*(y1-y0);if(polys.some(q=>inPoly(x,y,q)))pts.push([ox+x*sc,oy+y*sc])}
  ds.forEach((d,i)=>d.v1=pts[i])});
 // bubbles: one per province, area = people
 const bub=[[815,1010],[560,800],[262,590],[800,690],[545,560],[748,462],[150,1080],[500,1040],[285,925]];
 by.forEach((ds,p)=>{const o=[...ds].sort((a,b)=>a.d-b.d);o.forEach((d,i)=>{const r=4.2*Math.sqrt(i+.5),a=i*2.399963;d.v2=[bub[p][0]+r*Math.cos(a),bub[p][1]+r*Math.sin(a)]})});
 // pyramid: rows of 6, men left, women right
 const g=6.3;for(let s=0;s<2;s++)for(let a=0;a<17;a++)dots.filter(d=>d.s===s&&d.a===a).sort((x,y)=>x.p-y.p).forEach((d,i)=>{const x=(i/6|0)*g+46;d.v3=[540+(s?x:-x),1168-a*44.5-(i%6)*g]});
 const outline=new Path2D();D.map.forEach(ps=>ps.forEach(q=>q.forEach(r=>{r.forEach((v,i)=>outline[i?'lineTo':'moveTo'](ox+v[0]*sc,oy+v[1]*sc));outline.closePath()})));
 const cap=['Each dot is 10k people, coloured by province.','Where they live. **Gauteng** is the smallest province and the fullest.','**Gauteng 16.1m**. Eastern and Western Cape together: 14.7m.','Youngest at the bottom. From 60 up there are **3 women for every 2 men**.'];
 const T=[0,3.2,6.6,10,14];
 const pn=dots.map(d=>d.p);
 return{id:'crowd',name:'The crowd',dur:14.8,poster:8.6,tag:'Population',color:'#FFB340',dark:1,where:'South Africa · 2025',h1:'**63.1m people**, one crowd',sub:'',views:[['One crowd',1.4],['Map',5],['Provinces',8.6],['Ages',12.2]],
 src:['Source: Stats SA, Mid-year population estimates 2025 (P0302), Table 10.','Each dot is 10k people, placed at random inside the province.'],
 draw(c,t,o){c.ink=CREAM;c.fillStyle=NIGHT;c.fillRect(0,0,W,H);const u=t%this.dur;let i=0;while(i<3&&u>=T[i+1])i++;let k=i<3?seg(u,T[i+1]-1.4,T[i+1]):seg(u,13.4,14.8),j=(i+1)%4;
  const V=['v0','v1','v2','v3'],A=V[i],B=V[j];const ma=i===1?1-k:j===1?k:0;if(ma>0){c.globalAlpha=ma*.8;c.strokeStyle='#6d6257';c.lineWidth=1.5;c.stroke(outline);c.globalAlpha=1}
  for(let p=0;p<9;p++){c.fillStyle=COL[p];c.beginPath();for(const d of by[p]){const q=k?ez(cl(k*1.6-d.d*.6)):0,a=d[A],b=d[B];const sw=Math.sin(q*Math.PI)*26*(d.d-.5);const x=mix(a[0],b[0],q)+sw,y=mix(a[1],b[1],q)-Math.abs(sw)*1.5;c.rect(x-2,y-2,4,4)}c.fill()}
  const la=(n)=>i===n?1-seg(k,0,.35):j===n?seg(k,.75,1):0;
  let q=la(2);if(q)bub.forEach(([x,y],p)=>{const n=by[p].length,r=4.2*Math.sqrt(n);const inb=r>88;txt(c,D.full[p],x,inb?y-2:y+r+26,{size:inb?26:23,w:800,a:'center',al:q,halo:NIGHT});txt(c,(n/100).toFixed(1)+'m | '+SHARE[p]+'%',x,inb?y+28:y+r+53,{size:22,w:700,a:'center',al:q,halo:NIGHT})});
  q=la(1);if(q)D.P.forEach((_,p)=>{const [x,y]=cen[p],off=[[20,40],[-20,0],[0,8],[40,20],[0,-10],[66,-26],[0,0],[-80,0],[0,30]][p];txt(c,D.full[p],ox+x*sc+off[0],oy+y*sc+off[1],{size:23,w:800,a:'center',al:q,halo:NIGHT,hw:9})});
  q=la(3);if(q){for(let a=0;a<17;a++)txt(c,a===16?'80+':a*5+'–'+(a*5+4),540,1168-a*44.5-8,{size:20,w:700,a:'center',al:q});txt(c,'Men 30.9m',150,470,{size:28,w:800,a:'center',al:q});txt(c,'Women 32.2m',915,470,{size:28,w:800,a:'center',al:q});
   D.P.forEach((_,p)=>{const x=p<5?82:842,y=520+(p<5?p:p-5)*34;c.globalAlpha=q;c.fillStyle=COL[p];c.beginPath();c.arc(x,y-7,7,0,TAU);c.fill();txt(c,D.full[p],x+18,y,{size:21,al:q})});}
  this.sub=cap[k>.5?j:i];frame(c,this);
 }}});

// ---------- 2 migration currents ----------
S.push(()=>{const R=RNG(5),s=.90,ox=88,oy=520,ty=.70,pt=(x,y)=>[ox+x*s,oy+y*s*ty];const C2=cen.map(q=>[...q]);
 const inn=D.P.map((_,j)=>sum(D.mig.map(r=>r[j]))),tot=sum(inn);const g=sd=>{const a=R()*TAU,r=sd*Math.sqrt(-2*Math.log(1-R()*.95));return[r*Math.cos(a),r*Math.sin(a)]};
 const th=[];D.mig.forEach((r,i)=>r.forEach((v,j)=>{for(let k=Math.round(v/1000);k>0;k--){const o=g(24),e=g(34*Math.sqrt(inn[j]/tot)+4),a=pt(C2[i][0]+o[0],C2[i][1]+o[1]),b=pt(C2[j][0]+e[0],C2[j][1]+e[1]);const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=b[0]-a[0],dy=b[1]-a[1],bn=.10+R()*.12,up=L*(.42+R()*.34);
  th.push({i,j,a,b,m:[(a[0]+b[0])/2-dy*bn,(a[1]+b[1])/2+dx*bn-up],f:R(),n:2+(R()*2|0)})}}));
 const grp4=[...Array(36)].map(()=>[]);th.forEach((q,i)=>grp4[(i%4)*9+q.j].push(q));
 const path=new Path2D(),pp=D.map.map(ps=>{const q=new Path2D();ps.forEach(z=>z.forEach(r=>{r.forEach((v,i)=>{const w=pt(v[0],v[1]);q[i?'lineTo':'moveTo'](...w);});q.closePath()}));path.addPath(q);return q});
 const ground=cache(W,H,c=>{c.fillStyle=NIGHT;c.fillRect(0,0,W,H);for(let k=20;k>0;k--){c.save();c.translate(0,k);c.fillStyle=k>18?'#4a4037':'#241f1b';c.fill(path);c.restore()}c.fillStyle='#1c1815';c.fill(path);c.strokeStyle='#574c42';c.lineWidth=1.5;c.stroke(path)});
 const threads=D.P.map((_,j)=>cache(W,H,c=>{c.strokeStyle=COL[j];c.lineWidth=1;c.globalAlpha=.17;th.filter(q=>q.j===j).forEach(q=>{c.beginPath();c.moveTo(...q.a);c.quadraticCurveTo(...q.m,...q.b);c.stroke()})}));
 const at=(q,u)=>{const v=1-u;return[v*v*q.a[0]+2*v*u*q.m[0]+u*u*q.b[0],v*v*q.a[1]+2*v*u*q.m[1]+u*u*q.b[1]]};
 const lab=[[90,62],[-38,58],[0,52],[62,72],[10,-46],[96,-2],[-90,-6],[-120,14],[60,66]];
 return{id:'currents',name:'Migration currents',dur:12,poster:9.4,tag:'Population',color:'#FFB340',dark:1,where:'South Africa · 2021–2026',h1:'**More than 1 in 3** moves between provinces ends in Gauteng',sub:'Each spark is 1k people, coloured by where they are going',pick:-1,
 views:[['All moves',3]].concat([2,8,3].map(p=>['Into '+D.full[p],null,p])),
 near(x,y){let b=-1,bd=1e9;C2.forEach((q,p)=>{const w=pt(...q),d=Math.min(Math.hypot(w[0]-x,w[1]-y),Math.hypot(w[0]+lab[p][0]-x,w[1]+lab[p][1]+8-y));if(d<bd){bd=d;b=p}});return bd<130?b:-1},
 src:['Source: Stats SA, Mid-year population estimates 2025 (P0302), Table 8. Modelled','five-year streams, 2.7m moves. Excludes arrivals from outside South Africa.'],
 draw(c,t,o){const u=t%this.dur;const gp=this.pick>=0?1:seg(u,6,6.8)-seg(u,11.2,12),foc=this.pick>=0?this.pick:2;c.drawImage(ground,0,0,W,H);
  if(gp>0){c.globalAlpha=gp*.35;c.fillStyle=COL[foc];c.fill(pp[foc]);c.globalAlpha=1}
  for(let j=0;j<9;j++){const vis=j===foc?1:1-gp;if(vis>.01){c.globalAlpha=vis;c.drawImage(threads[j],0,0,W,H)}}
  for(let pass=0;pass<4;pass++)for(let j=0;j<9;j++){const vis=j===foc?1:1-gp;if(vis<=.01)continue;
   c.strokeStyle=COL[j];c.lineCap='round';for(const[w,len,al]of[[1.5,.10,.4],[2.8,.028,1]]){c.lineWidth=w;c.globalAlpha=al*vis;c.beginPath();for(const q of grp4[pass*9+j]){const v=(q.f+u*q.n/12*1.0)%1*1.1;const a=cl(v-len),b=cl(v);if(b<=a)continue;const A=at(q,a),B=at(q,b),M=at(q,(a+b)/2);c.moveTo(...A);c.lineTo(...M);c.lineTo(...B)}c.stroke()}}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.ink=CREAM;
  D.P.forEach((_,p)=>{const w=pt(...C2[p]),x=w[0]+lab[p][0],y=w[1]+lab[p][1],n=gp>.5&&p!==foc?D.mig[p][foc]:inn[p];const al=1;txt(c,D.full[p],x,y,{size:23,w:800,a:'center',al,halo:NIGHT});const v=n>=999500?(n/1e6).toFixed(1)+'m':Math.round(n/1000)+'k';
   const s2=v+(gp>.5&&p!==foc?' sent':' in');c.font=font(22,700);const m=c.measureText(s2).width;c.fillStyle=COL[gp>.5?foc:p];c.beginPath();c.arc(x-m/2-10,y+20,6,0,TAU);c.fill();txt(c,s2,x+4,y+28,{size:22,w:700,a:'center',halo:NIGHT})});
  if(gp>0){txt(c,`${Math.round(inn[foc]/tot*100)}% of moves`,1008,1152,{size:44,w:800,al:gp,a:'right'});txt(c,`end in ${D.full[foc]}, home to ${SHARE[foc]}% of people`,1008,1192,{size:25,al:gp,a:'right'})}
  frame(c,this)}}});

// ---------- 3 name galaxies: one star per baby ----------
S.push(()=>{const R=RNG(9),ns=D.names.map(([n,b,g])=>({n,b,g,t:b+g,r:Math.sqrt(b+g)*1.86}));
 // relax into a tall field without overlaps
 ns.forEach((q,i)=>{q.x=540+(R()-.5)*700;q.y=800+(R()-.5)*600});ns[0].x=300;ns[0].y=640;ns[6].x=560;ns[6].y=810;ns[8].x=790;ns[8].y=980;
 for(let k=0;k<2500;k++){for(let i=0;i<ns.length;i++){const a=ns[i];for(let j=i+1;j<ns.length;j++){const b=ns[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy*.93)||1,m=(a.r+b.r)*.98+16-d;if(m>0){dx/=d;dy/=d;a.x-=dx*m*.25;a.y-=dy*m*.25;b.x+=dx*m*.25;b.y+=dy*m*.25}}a.x+=(540-a.x)*.0006;a.y+=(800-a.y)*.0006;a.x=cl(a.x,a.r+34,W-a.r-34);a.y=cl(a.y,a.r+375,1190-a.r)}}
 const X=[],Y=[],Z=[],K=[],G=[];ns.forEach((q,i)=>{q.inc=.35+R()*.5;q.rot=R()*TAU;q.sp=(R()<.5?-1:1);q.z=(R()-.5)*260;
  for(let k=0;k<q.t;k++){const arm=(R()*3|0)/3*TAU,rr=Math.pow(R(),.62),a=arm+rr*4.2*q.sp+(R()+R()+R()-1.5)*(.95-.35*rr),r=rr*q.r*(.96+R()*.1);X.push(r*Math.cos(a));Y.push(r*Math.sin(a));Z.push((R()-.5)*14*(1-rr));K.push(k<q.b?0:1);G.push(i)}});
 const N=X.length,bg=[...Array(260)].map(()=>[R()*W,R()*H,R()]);const starC=['#7DBBFF','#FF8FA6'];
 return{id:'galaxies',name:'Name galaxies',dur:14,poster:.01,tag:'Births',color:'#4DD97A',dark:1,where:'South Africa · 2025',h1:'Every star is a baby. **1 in 20** shares one of these 17 names.',sub:'Babies born in 2025, by first name: blue stars are boys, pink stars are girls',focus:-1,yaw:0,pitch:0,
 views:[['All names',0,-1],['Lethabo',null,0],['Nkanyezi',null,6],['Omphile',null,8],['Owenkosi',null,1],['Onalerona',null,10]],
 src:['Source: Stats SA, Recorded Live Births 2025 (P0305), Table 12: top 10 first names','for boys and for girls. 36.7k of 748k births. Galaxy shapes are drawn for effect.'],
 live:false,zoom:0,zf:6,tick(dt){if(!this.live)return;const want=this.focus>=0&&this.focus===this.zf;if(this.focus>=0&&this.zoom<.02)this.zf=this.focus;this.z0=cl((this.z0||0)+(want?dt:-dt)/1.4);this.zoom=ez(this.z0)},
 hit(x,y){let b=-1,bd=1e9;ns.forEach((q,i)=>{const d=Math.hypot(q.sx-x,q.sy-y);if(d<Math.max(q.sr,40)&&d<bd){bd=d;b=i}});return b},
 draw(c,t,o){const u=t%this.dur;c.fillStyle='#07060c';c.fillRect(0,0,W,H);
  let f=this.focus,z;if(this.live){z=this.zoom;f=this.zf}else{f=6;z=ez(seg(u,3.2,5.6))-ez(seg(u,10.6,13))}
  const q0=ns[f<0?0:f],zoom=mix(1,235/q0.r,z),fx=mix(540,q0.x,z),fy=mix(800,q0.y,z),zz=q0.z*z;
  for(const b of bg){c.fillStyle='#fff';c.globalAlpha=.12+.3*b[2];const s=b[2]>.9?2:1.3;c.fillRect((b[0]-(fx-540)*.12+W)%W,(b[1]-(fy-800)*.12+H)%H,s,s)}
  const sw=Math.sin(u/this.dur*TAU),yaw=.10*sw+this.yaw,pit=.05*Math.sin(u/this.dur*TAU*2)+this.pitch;const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  const sh=ns.map(q=>{const dx=q.x-fx,dy=q.y-fy,dz=q.z-zz,x=dx*cy+dz*sy,z1=dz*cy-dx*sy,y=dy*cp-z1*sp,z2=z1*cp+dy*sp,p=zoom*1500/(1500+z2);q.sx=540+x*p;q.sy=800+y*p;q.sr=q.r*p;const a=q.rot+u/this.dur*TAU*q.sp*.5*(1)*-1,ca=Math.cos(a),sa=Math.sin(a),ci=Math.cos(q.inc),si=Math.sin(q.inc);return[q.sx,q.sy,p,ca,sa,ci,si]});
  c.globalCompositeOperation='lighter';
  ns.forEach((q,i)=>{if(q.sx<-q.sr||q.sx>W+q.sr||q.sy<-q.sr||q.sy>H+q.sr)return;const g=c.createRadialGradient(q.sx,q.sy,0,q.sx,q.sy,q.sr*.8);const m=q.g/q.t,rgb=`${Math.round(mix(91,255,m))},${Math.round(mix(168,107,m))},${Math.round(mix(255,138,m))}`;g.addColorStop(0,`rgba(${rgb},.38)`);g.addColorStop(.35,`rgba(${rgb},.12)`);g.addColorStop(1,`rgba(${rgb},0)`);c.globalAlpha=i===f?1:1-.75*z;c.fillStyle=g;c.fillRect(q.sx-q.sr,q.sy-q.sr,2*q.sr,2*q.sr)});
  const s=mix(1.6,3.2,z);for(let k=0;k<4;k++){const mine=k>1;c.globalAlpha=mine?.92:.92-.72*z;c.fillStyle=starC[k%2];c.beginPath();for(let i=0;i<N;i++){if(K[i]!==k%2||(G[i]===f)!==mine)continue;const h=sh[G[i]],x=X[i]*h[3]-Y[i]*h[4],y=X[i]*h[4]+Y[i]*h[3],px=h[0]+x*h[2],py=h[1]+(y*h[5]-Z[i]*h[6])*h[2];if(px<0||px>W||py<250||py>1226)continue;c.rect(px,py,s,s)}c.fill()}
  c.globalAlpha=1;c.globalCompositeOperation='source-over';c.ink='#fff';
  ns.forEach((q,i)=>{const big=z>.5&&i===f;const al=i===f?1:1-seg(z,.1,.6);if(al<=0)return;const S1=i===f?mix(Math.max(22,q.r/3.6),52,z):Math.max(22,q.r/3.6);const y=q.sy+(i===f?z*(q.sr*.72+34):0);txt(c,q.n,q.sx,y+S1*.1,{size:S1,w:800,a:'center',al,halo:'rgba(7,6,12,.72)',hw:7});txt(c,(q.t/1000).toFixed(1)+'k',q.sx,y+S1*.1+26+z*14*(i===f),{size:mix(21,32,i===f?z:0),w:700,a:'center',al,halo:'rgba(7,6,12,.72)',hw:7})});
  const a2=seg(z,.75,1);if(a2&&f>=0){const q=ns[f],k=v=>(v/1000).toFixed(1)+'k';const line=q.b&&q.g?`${k(q.b)} boys, ${k(q.g)} girls${f===6?'. In isiZulu it means “star”.':''}`:`Top 10 for ${q.b?'boys':'girls'} only`;txt(c,line,540,Math.min(q.sy+q.sr*.72+130,1200),{size:28,w:700,a:'center',al:a2,halo:'#07060c'})}
  for(const[y0,y1,a,b]of[[0,470,.72,1],[1140,1350,.4,0]]){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(7,6,12,${b})`);g.addColorStop(a,'rgba(7,6,12,'+(b?.95:1)+')');g.addColorStop(1,`rgba(7,6,12,${b?0:1})`);c.globalAlpha=z;c.fillStyle=g;c.fillRect(0,y0,W,y1-y0)}c.globalAlpha=1;frame(c,this)}}});

// ---------- 4 dandelion hour ----------
S.push(()=>{const R=RNG(11),B=92,X=54,cx=372,cy=790,G='#2FB65D',P='#C97AE8',ST='#7E9A6A';
 const b=[...Array(B)].map((_,i)=>({a:i*2.399963,l:66+Math.sqrt((i+.5)/B)*172}));const o=b.map((_,i)=>i).sort(()=>R()-.5);o.forEach((k,i)=>b[k].t=(i+.5)/B);
 const d=[...Array(X)].map((_,i)=>({a:i*2.399963+1,l:80+Math.sqrt((i+.5)/X)*158,w:R()*TAU,s:R()}));
 const slots=[];while(slots.length<X){let best,bd=-1;for(let k=0;k<80;k++){const x=640+R()*345,y=455+R()*700;if(Math.hypot(x-cx,y-cy)<322||(y>985))continue;const m=slots.length?Math.min(...slots.map(p=>Math.hypot(p[0]-x,p[1]-y))):99;if(m>bd){bd=m;best=[x,y]}}slots.push(best)}
 // leave in order of angle: the windward right side goes first
 const od=d.map((_,i)=>i).sort((i,j)=>Math.cos(d[j].a)-Math.cos(d[i].a)+(R()-.5)*1.2);od.forEach((k,i)=>{d[k].t=(i+.5)/X});slots.sort((p,q)=>q[0]-p[0]);od.forEach((k,i)=>d[k].e=slots[i]);
 const seed=(c,x,y,a,len,col,sc,open=1)=>{const tx=x+Math.cos(a)*len,ty=y+Math.sin(a)*len;c.strokeStyle=c.fillStyle=col;c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);for(let k=-5;k<=5;k++){const g=a+k*.21*open,l=(30-Math.abs(k)*1.2)*sc;c.moveTo(tx,ty);c.lineTo(tx+Math.cos(g)*l,ty+Math.sin(g)*l)}c.stroke();c.beginPath();for(let k=-5;k<=5;k++){const g=a+k*.21*open,l=(30-Math.abs(k)*1.2)*sc,qx=tx+Math.cos(g)*l,qy=ty+Math.sin(g)*l;c.moveTo(qx+2.2,qy);c.arc(qx,qy,2.2,0,TAU)}c.fill();c.beginPath();c.ellipse(x,y,7*sc,3*sc,a,0,TAU);c.fill()};
 return{id:'dandelion',name:'Dandelion hour',dur:14,poster:12.5,tag:'Births & deaths',color:'#4DD97A',where:'South Africa · 2024',h1:'**One hour** in South Africa, told by a dandelion clock',sub:'Each seed is one person, in an average hour of 2024',
 src:['Sources: Stats SA P0305 (2025), Table 11; P0309.3 (2024), Table 3.1. Registered births','(806k) and deaths (474k) ÷ 8,784 hours. Spaced evenly; births are under-registered.'],
 draw(c,t){const u=t%this.dur,m=seg(u,.8,10.8),mu=(u-.8)/10,fade=1-seg(u,13.4,14);c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.ink=INK;const wind=Math.sin(u/14*TAU*4)*.018+Math.sin(u/14*TAU*7)*.01;
  c.save();c.translate(355,1226);c.rotate(wind*.5);c.translate(-355,-1226);
  c.strokeStyle=ST;c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.bezierCurveTo(cx+10,cy+140,cx-50,cy+260,355,1222);c.stroke();c.lineCap='butt';
  d.forEach(q=>{if(m<q.t){const a=q.a+wind*1.5;c.globalAlpha=1;seed(c,cx+Math.cos(a)*30,cy+Math.sin(a)*30,a,q.l-30,P,1)}});
  b.forEach(q=>{const g=out((mu-q.t)*9);if(g>0){c.globalAlpha=fade;const a=q.a+wind*1.5;seed(c,cx+Math.cos(a)*30,cy+Math.sin(a)*30,a,(q.l-30)*g,G,.3+.7*g,g)}});
  c.globalAlpha=1;c.fillStyle=ST;c.beginPath();c.arc(cx,cy,34,0,TAU);c.fill();c.restore();
  const nb=b.filter(q=>m>=q.t).length,nd=d.filter(q=>m>=q.t).length;
  d.forEach(q=>{if(m>=q.t){const g=out((mu-q.t)*6),x0=cx+Math.cos(q.a)*q.l*.9,y0=cy+Math.sin(q.a)*q.l*.9;const x=mix(x0,q.e[0],g)+Math.sin(u*TAU/14*3+q.w)*6*g,y=mix(y0,q.e[1],g)-Math.sin(g*Math.PI)*70*(q.s-.2)+Math.cos(u*TAU/14*4+q.w)*7*g;c.globalAlpha=fade;const a=mix(q.a,-.55+(q.s-.5)*.7,g);seed(c,x,y,a+Math.sin(u*2+q.w)*.05*g,mix(q.l*.5,24,g),P,mix(1,.72,g))}});c.globalAlpha=1;
  
  // clock hand round the centre
  c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.sin(m*TAU)*23,cy-Math.cos(m*TAU)*23);c.stroke();c.lineCap='butt';
  txt(c,nb+(nb===1?' birth':' births'),72,1112,{size:40,w:800});txt(c,`after ${Math.round(m*60)} minutes`,72,1146,{size:24});
  txt(c,nd+(nd===1?' death':' deaths'),650,1068,{size:40,w:800});txt(c,'drifting away',650,1102,{size:24});const e=seg(m,.97,1)*fade;if(e){txt(c,'About 6 deaths for every',650,1150,{size:24,al:e});txt(c,'10 births registered',650,1180,{size:24,al:e})}
  frame(c,this)}}});

// ---------- 5 fraying rope ----------
S.push(()=>{const R=RNG(21),raw=D.divorce,tt=sum(raw),n=[16,27,22,16,9,5,3,2],x0=0,X=y=>72+y*22.9,cy=835;const st=[];let c0=0;
 n.forEach((k,b)=>{for(let i=0;i<k;i++)st.push({y:b*5+5*(i+.5)/k*(b===7?.9:1)})});
 const ph=[...Array(100)].map((_,i)=>i);for(let i=99;i>0;i--){const j=R()*(i+1)|0;[ph[i],ph[j]]=[ph[j],ph[i]]}
 st.forEach((s,i)=>{const k=ph[i],ply=k%3,m=(k/3|0);s.pl=ply/3*TAU;s.r=Math.sqrt((m+.5)/34);s.a=m*2.399963;s.sh=i%4;s.c=R();s.len=95+R()*85;s.h=(.35+R()*.65)*(i%2?1:-1)});
 const left=y=>{let k=0;for(const s of st)if(s.y>y)k++;return k};const sm=[];for(let y=-4;y<=42;y+=.25){let a=0;for(let d=-1.5;d<=1.5;d+=.5)a+=left(y+d);sm.push(a/7)}const thick=y=>sm[Math.round((cl(y,-4,42)+4)*4)]*1.75+7;
 const hue=(z,b)=>{const L=cl(.5+z*.5);const A=[52,54,140],M=[123,127,238],Z=[198,201,255];const q=L<.55?A.map((v,i)=>mix(v,M[i],L/.55)):M.map((v,i)=>mix(v,Z[i],(L-.55)/.45));return`rgb(${q.map(Math.round)})`};
 return{id:'rope',name:'Fraying rope',dur:13,poster:11.6,scrub:[.6,9.6],tag:'Divorces',color:'#7B7FEE',where:'South Africa · 2025',h1:'Of 2025’s divorces, **about half came undone within 12 years**',sub:'Each strand is 1% of divorces. It snaps when the marriage ended.',
 src:['Source: Stats SA, Marriages and Divorces 2025 (P0307), Table 14. 25.6k divorces with','known length, spread evenly inside each 5-year band. Not the chance of divorce.'],
 draw(c,t){const u=t%this.dur,yr=seg(u,.6,9.6)*40,back=ez(seg(u,12,13)),Y=mix(yr,0,back);c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.ink=INK;const spin=u/13*TAU;
  for(let b=0;b<8;b++){const x=X(b*5),on=Y>=b*5+.2;if(b%2===0){c.fillStyle='rgba(92,78,64,.05)';c.fillRect(x,470,114.5,655)}txt(c,b===7?'35+':b*5+'–'+(b*5+4),x+58,1156,{size:23,w:700,a:'center'});if(on){const k=st.filter(s=>s.y<=Y&&s.y>=b*5&&s.y<(b+1)*5).length;txt(c,k+'%',x+58,512,{size:b===1?40:30,w:800,a:'center'})}}
  txt(c,'Years married',540,1192,{size:23,w:700,a:'center'});
  // full rope ahead of the front stays whole; behind it, thinned by the strands that snapped
  const NZ=14,segs=[...Array(NZ*4)].map(()=>[]),step=.2,k1=.95,k2=1.5;
  for(const s of st){const snapped=s.y<=Y,end=snapped?s.y:44.5;let px,py;for(let y=-4;y<=end;y+=step){const q=thick(Math.min(y,Y));const A=s.pl+y*k1+spin,B2=s.a+y*k2;const yy=(Math.sin(A)*.5+Math.sin(B2)*s.r*.5)*q/2,z=Math.cos(A)*.5+Math.cos(B2)*s.r*.5;const x=X(y),w=cy+yy;if(px!=null)segs[Math.min(NZ-1,Math.max(0,Math.floor((z+1)/2*NZ)))*4+s.sh].push(px,py,x+.6,w);px=x;py=w}
   if(snapped){s.ex=px;s.ey=py}}
  c.lineCap='round';segs.forEach((L,i)=>{const z=(i/4|0)/(NZ-1)*2-1;c.strokeStyle=hue(z*.95+((i%4)-1.5)*.17);c.lineWidth=3.5;c.beginPath();for(let k=0;k<L.length;k+=4){c.moveTo(L[k],L[k+1]);c.lineTo(L[k+2],L[k+3])}c.stroke()});
  // the loose ends, curling away
  for(const s of st){if(s.y>Y)continue;const g=out((Y-s.y)/3),wv=Math.sin(u/13*TAU*3+s.c*9)*5,H1=s.h*250*g,l=s.len*g;c.strokeStyle='#FF6B8A';c.lineWidth=3;c.beginPath();c.moveTo(s.ex-8,s.ey);c.bezierCurveTo(s.ex+l*.45,s.ey,s.ex+l*.55,s.ey+H1*.55,s.ex+l*.42+wv,s.ey+H1*.8);c.bezierCurveTo(s.ex+l*.34+wv,s.ey+H1*1.0,s.ex+l*.75+wv,s.ey+H1*1.12,s.ex+l*.82+wv,s.ey+H1*.92);c.stroke();c.fillStyle='#FF6B8A';c.beginPath();c.arc(s.ex+l*.82+wv,s.ey+H1*.92,3.6,0,TAU);c.fill()}
  if(Y>0&&Y<40){c.fillStyle=INK;c.fillRect(X(Y)-1,540,2,580);}
  const nL=st.filter(s=>s.y>Y).length;txt(c,`Year ${Y>=35?'35+':Math.floor(Y)}: ${nL} of 100 still tied`,1008,1112-0,{size:28,w:800,a:'right',halo:PAPER,hw:10});
  frame(c,this)}}});

// ---------- 6 growing tree ----------
S.push(()=>{const R=RNG(3),age=D.age,tot=sum(age),R0=358,cx=412,cy=805;const ph=[1,2,3,4,5,7,11].map(k=>[k,R()*TAU,.03/Math.sqrt(k)*(k>5?.5:1)]);const wob=a=>1+ph.reduce((q,[k,p,m])=>q+m*Math.sin(k*a+p),0);let ms=0;for(let i=0;i<720;i++)ms+=wob(i/720*TAU)**2;ms=Math.sqrt(ms/720);
 const ring=fr=>{const r=R0*Math.sqrt(fr),sh=1-Math.sqrt(fr),p=new Path2D();for(let i=0;i<=240;i++){const a=i/240*TAU,w=wob(a)/ms;p[i?'lineTo':'moveTo'](cx-26*sh+Math.cos(a)*r*w,cy+20*sh+Math.sin(a)*r*w)}return p};
 const cols=['#6B4A2E','#7A5636','#89633F','#B5834F','#C0905C','#CB9D6A','#DDB887','#E2C094','#E7C9A1','#EBD1AE','#EFD9BB','#F2E0C8','#D98A5B','#D07E4F','#C67243','#BC6638','#B25B2E'];
 const grp=[['Under 15',0,3,525],['15 to 29',3,6,668],['30 to 59',6,12,825],['60 and over',12,17,1000]],cum=[0];age.forEach(v=>cum.push(cum[cum.length-1]+v/tot));
 const cr=[...Array(6)].map((_,i)=>[.7+i*1.06+R()*.4,R0*(.3+R()*.45)]);
 return{id:'tree',name:'Growing tree',dur:13,poster:11.6,scrub:[.5,9],tag:'Population',color:'#FFB340',where:'South Africa · 2025',h1:'Cut through South Africa and **half the wood is under 30**',sub:'Each ring is a 5-year age group: newborns at the bark, 80+ at the core.\nThe area of a ring is its number of people.',
 src:['Source: Stats SA, Mid-year population estimates 2025 (P0302), Table 5.','63.1m people. Ring shapes and cracks are drawn for effect; areas are to scale.'],
 draw(c,t){const u=t%this.dur,g=ez(seg(u,.5,9))*17,fade=1-seg(u,12.4,13);c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.ink=INK;c.globalAlpha=fade;
  for(let i=0;i<17;i++){const born=16-i;const k=cl(g-born);if(k<=0)continue;const inner=1-cum[i+1],outer=1-cum[i],fr=mix(inner,outer,k);const p=ring(fr);c.fillStyle=cols[i];c.fill(p);
   c.save();c.clip(p);c.strokeStyle='#4a2f1a';for(let q=1;q<5;q++){const f=inner+(outer-inner)*q/5;if(f>fr)break;c.globalAlpha=.10*fade;c.lineWidth=1;c.stroke(ring(f))}c.restore();c.globalAlpha=.6*fade;c.strokeStyle='#5a3d25';c.lineWidth=1.8;c.stroke(p);c.globalAlpha=fade}
  if(g>=.05){c.strokeStyle='#4a3120';c.lineWidth=9;const oi=Math.max(0,16-Math.floor(g)),k=g>=17?1:g%1;c.stroke(ring(mix(1-cum[Math.min(17,oi+1)],1-cum[oi],k)))}
  cr.forEach(([a,l])=>{const m=Math.min(l,R0*Math.sqrt(g/17)*.8),x=cx-24,y=cy+18;c.globalAlpha=.32*fade;c.fillStyle='#4a2f1a';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a-.03)*m*.4,y+Math.sin(a-.03)*m*.4);c.lineTo(x+Math.cos(a)*m,y+Math.sin(a)*m);c.lineTo(x+Math.cos(a+.03)*m*.4,y+Math.sin(a+.03)*m*.4);c.fill()});
  const w=seg(u,9.2,10)*fade;if(w){c.globalAlpha=w;c.strokeStyle='#fff';c.lineWidth=6;c.stroke(ring(.5));}
  c.globalAlpha=1;grp.forEach(([n,a,b,ly],k)=>{const al=cl((g-(17-a))*2+1.0+.0)*fade;if(al<=0)return;const v=sum(age.slice(a,b)),r=R0*Math.sqrt(1-(cum[a]+cum[b])/2),an=[-.62,-.33,.06,.3][k],w=wob((an+TAU)%TAU)/ms,sh=1-Math.sqrt(1-(cum[a]+cum[b])/2),px=cx-26*sh+Math.cos(an)*r*w,py=cy+20*sh+Math.sin(an)*r*w;c.globalAlpha=al;c.strokeStyle=c.fillStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(796,ly-10);c.lineTo(810,ly-10);c.stroke();c.beginPath();c.arc(px,py,6,0,TAU);c.fill();txt(c,n,820,ly,{size:27,w:800,al});txt(c,`${(v/1e6).toFixed(1)}m | ${Math.round(v/tot*100)}%`,820,ly+32,{size:25,al})});
  if(w){txt(c,'White ring:',820,1112,{size:23,w:800,al:w});txt(c,'half are younger',820,1142,{size:23,al:w});txt(c,'than about 30',820,1172,{size:23,al:w})}
  frame(c,this)}}});
const C={teal:'#40D4F5',mint:'#3ADAD4',green:'#4DD97A',orange:'#FFB340',purple:'#C97AE8',pink:'#FF6B8A',red:'#FF6961',brown:'#C4A07A',indigo:'#7B7FEE',blue:'#5BA8FF',yellow:'#FFD95C'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lerpC=(a,b,k)=>{const A=rgb(a),B=rgb(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],k)))})`};
const shuffle=(a,R)=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dotLabel=(c,x,y,col,bold,rest,al=1)=>{c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.arc(x+8,y-8,9,0,TAU);c.fill();txt(c,bold,x+28,y,{size:24,w:800,al});c.font=font(24,800);const m=c.measureText(bold+' ').width;txt(c,rest,x+28+m,y,{size:24,al})};

// ---------- travel: long exposure of a year of trips out of Gauteng ----------
S.push(()=>{const R=RNG(8),G=2,s=.92,ty=.80,ox=82,oy=392,pt=(x,y)=>[ox+x*s,oy+y*s*ty];
 // thousands of most recent overnight trips by people from Gauteng, by destination (Table 4.2), D.P order
 const v=[293,280,661,961,1237,727,77,356,250],TOT=4843,g0=pt(...cen[G]);
 const bend=[.10,-.13,0,.16,.20,.24,-.16,-.22,.13],cars=[];
 D.P.forEach((_,j)=>{const n=Math.round(v[j]/10);if(j===G){for(let k=0;k<n;k++){const a=R()*TAU,r=9+R()*20,q=[];for(let i=0;i<=30;i++){const f=i/30*TAU*.8;q.push(g0[0]+Math.cos(a)*r*.5+Math.cos(a+f)*r*.75,g0[1]+Math.sin(a)*r*.4+Math.sin(a+f)*r*.5)}cars.push({j,p:q,d:R(),w:R()})}return}
  const ps=main(j),b=[1e9,1e9,-1e9,-1e9];ps[0].forEach(([x,y])=>{b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)});
  const ce=pt(...cen[j]);for(let k=0;k<n;){const x=mix(b[0],b[2],R()),y=mix(b[1],b[3],R());if(!inPoly(x,y,ps))continue;k++;const e=pt(x,y);
   const m=[ce[0]*.72+e[0]*.28,ce[1]*.72+e[1]*.28],dx=m[0]-g0[0],dy=m[1]-g0[1],o=(R()-.5)*7,B=bend[j];
   const A=[g0[0]+(R()-.5)*14,g0[1]+(R()-.5)*12],p1=[g0[0]+dx*.35-dy*B+o,g0[1]+dy*.35+dx*B+o],p2=[g0[0]+dx*.78+dy*B*.5+o,g0[1]+dy*.78-dx*B*.5+o],q=[];
   for(let i=0;i<=26;i++){const u=i/26,w=1-u;for(let z=0;z<2;z++)q.push(w*w*w*A[z]+3*w*w*u*p1[z]+3*w*u*u*p2[z]+u*u*u*e[z])}cars.push({j,p:q,d:R(),w:R()})}});
 const path=new Path2D();D.map.forEach(ps=>ps.forEach(z=>z.forEach(r=>{r.forEach((a,i)=>path[i?'lineTo':'moveTo'](...pt(...a)));path.closePath()})));
 const ground=cache(W,H,c=>{c.fillStyle=NIGHT;c.fillRect(0,0,W,H);for(let k=22;k>0;k--){c.save();c.translate(0,k);c.fillStyle=k>20?'#3a3542':'#1b1920';c.fill(path);c.restore()}c.fillStyle='#15141a';c.fill(path);c.strokeStyle='#464052';c.lineWidth=1.4;c.stroke(path)});
 const line=(c,p,a,b,o)=>{const n=p.length/2-1,A=a*n,B=b*n;if(B<=A)return;const at=f=>{const i=Math.min(n-1,f|0),k=f-i;return[mix(p[i*2],p[i*2+2],k)+o,mix(p[i*2+1],p[i*2+3],k)+o]};let q=at(A);c.moveTo(q[0],q[1]);for(let i=Math.ceil(A+1e-6);i<B;i++)c.lineTo(p[i*2]+o,p[i*2+1]+o);q=at(B);c.lineTo(q[0],q[1]);return q};
 const lab=[[-6,58],[-86,0],[0,0],[52,52],[-128,-34],[96,-14],[-30,10],[-112,-26],[44,66]];
 return{id:'exposure',name:'Long exposure',dur:14,poster:8.6,tag:'Travel',color:'#9DB23A',dark:1,where:'Gauteng · 2024',h1:'**6 in 7** overnight trips by people from Gauteng leave the province',sub:'Each light is 10k trips. White going out, red coming home.',
 src:['Source: Stats SA, Domestic Tourism Survey 2024 (P0352.1), Table 4.2. Each person’s most','recent trip. Routes are drawn for effect, not real roads.'],
 draw(c,t){const u=t%this.dur;c.drawImage(ground,0,0,W,H);c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
  const go=q=>ez((u-.4-q.d*2.4)/2.4),bk=q=>ez((u-6.9-q.d*2.4)/2.6),fade=1-seg(u,12.9,14);
  const gl=c.createRadialGradient(...g0,0,...g0,130);gl.addColorStop(0,'rgba(255,190,110,.42)');gl.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=gl;c.globalAlpha=.6+.4*fade;c.fillRect(g0[0]-130,g0[1]-130,260,260);
  for(const[w,al]of[[7,.045],[1.6,.42]]){c.lineWidth=w;c.strokeStyle='#FFC98A';c.globalAlpha=al*fade;c.beginPath();for(const q of cars){const a=go(q);if(a>0)line(c,q.p,0,1-(1-a)-(bk(q)>0?bk(q)*a:0),0)}c.stroke();
   c.strokeStyle='#FF3B30';c.globalAlpha=al*1.35*fade;c.beginPath();for(const q of cars){const b=bk(q);if(b>0)line(c,q.p,1-b,1,2.5)}c.stroke()}
  for(const home of[0,1])for(const[len,w,al]of[[.07,3.2,.7],[.012,5,1]]){c.lineWidth=w;c.strokeStyle=home?(len<.05?'#FFB0A8':'#FF4A3D'):(len<.05?'#FFFFFF':'#FFE9C4');c.globalAlpha=al*fade;c.beginPath();for(const q of cars){const a=home?bk(q):go(q);if(a<=0||a>=1)continue;home?line(c,q.p,1-a,Math.min(1,1-a+len),2.5):line(c,q.p,Math.max(0,a-len),a,0)}c.stroke()}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.ink=CREAM;c.lineCap='butt';
  const L=seg(u,2.6,4.2)*fade;D.P.forEach((n,j)=>{if(j===G)return;const w=pt(...cen[j]),x=w[0]+lab[j][0],y=w[1]+lab[j][1];txt(c,D.full[j],x,y,{size:23,w:800,a:'center',al:L,halo:NIGHT});txt(c,(v[j]>=1000?(v[j]/1000).toFixed(1)+'m':v[j]+'k')+' | '+Math.round(v[j]/TOT*100)+'%',x,y+28,{size:22,w:700,a:'center',al:L,halo:NIGHT})});
  const F=u<6.9?L:fade;txt(c,'4.2m trips out',72,1150,{size:40,w:800,al:F});txt(c,'against 661k that stayed inside Gauteng',72,1188,{size:24,al:F});
  frame(c,this)}}});

// ---------- census: a thousand windows ----------
S.push(()=>{const R=RNG(31),N=1000,base=1176,px=24,py=26,wins=[],bl=[];
 // floors per building, tallest right of centre so the sky is open for the count
 const plan=[[3,13],[4,18],[3,15],[4,21],[2,17],[4,24],[4,29],[3,22],[4,27],[2,20],[3,16],[4,12]];let x=0;const tot=plan.reduce((a,b)=>a+b[0],0),gap=(W-tot*px-plan.length*16)/(plan.length-1);
 plan.forEach(([k,f],i)=>{const w=k*px+16;bl.push({x,w,f,k,i,top:base-14-f*py});x+=w+gap});
 const all=[];bl.forEach(b=>{for(let r=0;r<b.f;r++)for(let k=0;k<b.k;k++)all.push({x:b.x+8+k*px+5,y:base-14-(r+1)*py+7,b})});
 // use exactly 1,000 windows: any spare ones are left out from the tops of the tallest blocks
 all.sort((a,b)=>b.y-a.y||a.x-b.x);const use=all.slice(0,N);bl.forEach(b=>{const y=Math.min(...use.filter(q=>q.b===b).map(q=>q.y));b.top=y-20});
 const ord=shuffle([...use.keys()],R);ord.forEach((k,i)=>{use[k].o=i;use[k].c=['#FFD98A','#FFE7B8','#FFC765','#FFF0D2','#FFD27A'][R()*5|0];use[k].d=R();use[k].tv=R()<.05});
 const stars=[...Array(120)].map(()=>[R()*W,330+R()*560,R()]);
 const scene=cache(W,H,c=>{const g=c.createLinearGradient(0,300,0,base);g.addColorStop(0,'#0C0A08');g.addColorStop(.45,'#161428');g.addColorStop(.8,'#43294a');g.addColorStop(1,'#8a4a4e');c.fillStyle=NIGHT;c.fillRect(0,0,W,H);c.fillStyle=g;c.fillRect(0,300,W,base-300);
  for(const q of stars){c.globalAlpha=.15+.5*q[2]*(1-(q[1]-330)/700);c.fillStyle='#fff';c.fillRect(q[0],q[1],q[2]>.8?2.4:1.5,q[2]>.8?2.4:1.5)}c.globalAlpha=1;
  // far skyline, with a broadcast tower
  c.fillStyle='#2b2036';let a=0;while(a<W){const w=26+R()*50,h=120+R()*250+(a>520?110:0);c.fillRect(a,base-h,w,h);a+=w+R()*8}
  bl.forEach(b=>{const g=c.createLinearGradient(b.x,0,b.x+b.w,0);const d=b.i%2;g.addColorStop(0,d?'#1a1722':'#15131c');g.addColorStop(1,d?'#12101a':'#0f0d15');c.fillStyle=g;c.fillRect(b.x,b.top,b.w,base-b.top);c.fillRect(b.x-3,b.top,b.w+6,7);
   const m=b.x+b.w/2;if(b.i%4===1){c.fillRect(m-12,b.top-22,24,22)}else if(b.i%4===3){c.fillRect(m-1.5,b.top-54,3,54);c.fillRect(m-10,b.top-14,20,14)}else if(b.i%4===2){c.fillRect(b.x+10,b.top-12,18,12);c.fillRect(b.x+b.w-30,b.top-18,16,18)}});
  c.fillStyle='#0C0A08';c.fillRect(0,base,W,H-base)});
 return{id:'windows',name:'A thousand windows',dur:14,poster:10.8,tag:'Census 2022',color:C.mint,dark:1,where:'South Africa · 2011–2022',h1:'The 2022 census **missed 3 in 10 people**. In 2011 it missed 1 in 7.',sub:'Each window is 1 in 1,000 people. It goes dark if they weren’t counted.',
 src:['Source: Stats SA, Census 2022 results presentation (2023). Net undercount: 14.6%, then','31.1%. Published totals are raised to make up for it. Dark windows are placed at random.'],
 draw(c,t){const u=t%this.dur;c.drawImage(scene,0,0,W,H);c.ink=CREAM;
  const off=mix(0,146,seg(u,1.4,3.4))+mix(0,165,ez(seg(u,5.6,8.8)))-311*ez(seg(u,12.6,13.8));
  const glow=[];for(const q of use){const k=cl(off-q.o,0,1),fl=k>0&&off-q.o<9?(Math.sin(u*70+q.d*20)>0?.75:.1):0,on=k<=0?1:fl;
   c.fillStyle='#211d2b';c.fillRect(q.x,q.y,14,16);if(on>0){c.globalAlpha=on*(q.tv?.78+.22*Math.sin(u*TAU/14*22+q.d*9):1);c.fillStyle=q.tv?'#A9CFFF':q.c;c.fillRect(q.x,q.y,14,16);c.globalAlpha=on*.10;c.fillRect(q.x-5,q.y-5,24,26);c.globalAlpha=on*.22;c.fillStyle='#7a4a1c';c.fillRect(q.x,q.y+10,14,6);c.globalAlpha=1}}
  const yr=u<5.6?'2011':'2022',al=u<5.6?seg(u,1.2,1.8)*(1-seg(u,5.1,5.6)):seg(u,5.7,6.3)*(1-seg(u,12.4,13)),n=Math.max(0,off);
  txt(c,yr,72,428,{size:30,w:700,al});txt(c,(n/10).toFixed(0)+'% missed',72,482,{size:52,w:800,al});txt(c,u<5.6?'about 1 in 7':'about 3 in 10, twice the 2011 share',72,520,{size:24,al:al*(u<5.6?seg(u,3.2,3.8):seg(u,8.6,9.2))});
  frame(c,this)}}});

// ---------- jobs: one queue ----------
S.push(()=>{const N=848,LONG=660,cx=540,cy=752,TY=.78,R0=62,PT=41,k=PT/TAU;
 // equal steps along a spiral, front of the queue at the centre
 const pos=[];{let a=0,L=0;const RR=th=>R0+k*th;let want=0;while(pos.length<N+2){const r=RR(a);if(L>=want){pos.push([Math.cos(a+1.9)*r,Math.sin(a+1.9)*r*TY]);want+=17.6}const d=.6/r;a+=d;L+=.6*Math.hypot(1,k/r)}}
 const RD=RNG(5),who=[...Array(N+1)].map(()=>[RD(),RD(),RD()]);
 const sprite=(a,b,d)=>cache(120,220,c=>{c.scale(5,5);const g=c.createLinearGradient(5,0,19,0);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle='rgba(60,45,80,.20)';c.beginPath();c.ellipse(15,40,9,3,0,0,TAU);c.fill();c.fillStyle=g;c.beginPath();c.moveTo(6,40);c.lineTo(5.6,23);c.quadraticCurveTo(5.6,16.5,12,16.5);c.quadraticCurveTo(18.4,16.5,18.4,23);c.lineTo(18,40);c.quadraticCurveTo(12,42.4,6,40);c.fill();c.fillStyle=d;c.beginPath();c.arc(12,9.6,5.9,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(10,7.6,2,0,TAU);c.fill()});
 const sp=[sprite('#8E91F5','#5A5ECC','#7B7FEE'),sprite('#FFC566','#EE9A22','#FFB340')];
 return{id:'queue',name:'One long queue',dur:14,poster:10.5,tag:'Jobs',color:C.teal,where:'South Africa · Q2 2026',h1:'**Nearly 8 in 10** people queuing for work have waited a year or more',sub:'Each figure is 10k people. 8.5m are unemployed, against 16.7m with jobs.',
 src:['Source: Stats SA, Quarterly Labour Force Survey Q2 2026 (P0211), Table 4.','Unemployed: aged 15–64, without work, looking for it and able to start.'],
 draw(c,t){const u=t%this.dur;c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.ink=INK;const z=Math.exp(mix(Math.log(5.2),0,ez(seg(u,1.3,6.6)))*(1-ez(seg(u,12.7,14)))+Math.log(5.2)*ez(seg(u,12.7,14)));
  c.save();c.beginPath();c.rect(0,330,W,890);c.clip();c.translate(cx,mix(cy,cy+30,(z-1)/4.2));c.scale(z,z);
  const gl=c.createRadialGradient(0,8,4,0,8,64);gl.addColorStop(0,'rgba(255,214,120,.95)');gl.addColorStop(1,'rgba(255,214,120,0)');c.save();c.scale(1,.7);c.fillStyle=gl;c.beginPath();c.arc(0,8,64,0,TAU);c.fill();c.restore();
  const it=[];for(let i=0;i<=N;i++){const w=who[i],f=((u*.5+i*.013)%1+1)%1,s=ez(seg(f,0,.42)),A=pos[Math.min(N,i+1)],B=pos[i];let x=mix(A[0],B[0],s),y=mix(A[1],B[1],s),al=1;if(i===0){x=mix(pos[1][0],0,s);y=mix(pos[1][1],2,s);al=1-seg(s,.6,1)}if(i===N)al=s;it.push([x+(w[0]-.5)*3,y+(w[1]-.5)*2.4-Math.sin(s*Math.PI)*1.6,i>LONG?1:0,al,.92+w[2]*.16])}
  it.push([0,0,9,1,1]);it.sort((a,b)=>a[1]-b[1]);
  for(const q of it){if(q[2]===9){c.globalAlpha=1;c.fillStyle='#3b3550';c.beginPath();c.roundRect(-21,-66,42,68,3);c.fill();const g=c.createLinearGradient(0,-60,0,2);g.addColorStop(0,'#FFF3CF');g.addColorStop(1,'#FFD36B');c.fillStyle=g;c.fillRect(-15.5,-60,31,62);c.fillStyle='#4d4668';c.beginPath();c.moveTo(-15.5,-60);c.lineTo(-27,-54);c.lineTo(-27,9);c.lineTo(-15.5,2);c.fill();c.fillStyle='#FFD36B';c.beginPath();c.arc(-24.5,-22,1.4,0,TAU);c.fill();c.fillStyle='#3b3550';c.beginPath();c.roundRect(-15,-79,30,11,2);c.fill();txt(c,'JOBS',0,-70.6,{size:8.5,w:800,a:'center',fill:'#fff'});continue}
   c.globalAlpha=q[3];const h=33*q[4],w=18*q[4];c.drawImage(sp[q[2]],q[0]-w/2,q[1]-h*.92,w,h)}
  c.restore();c.globalAlpha=1;
  const a=seg(u,5.6,6.8)*(1-seg(u,12.4,12.9));c.globalAlpha=a;c.fillStyle=PAPER;c.fillRect(0,1130,W,90);dotLabel(c,72,1172,C.indigo,'6.6m | 78%','a year or more',a);dotLabel(c,72,1206,C.orange,'1.9m | 22%','less than a year',a);
  frame(c,this)}}});

// ---------- households: a village of 100 homes ----------
S.push(()=>{const R=RNG(12),TW=46,TH=29,P=(x,y,z=0)=>[540+(x-y)*TW,456+(x+y)*TH-z];
 const homes=[];for(let x=0;x<10;x++)for(let y=0;y<10;y++)homes.push({x:x+.5+(R()-.5)*.1,y:y+.5+(R()-.5)*.1,h:20+R()*7,r:R()<.5,w:.27+R()*.05,k:R(),t:R()});homes.sort((a,b)=>a.x+a.y-b.x-b.y);
 // [homes now, words, earlier, colour]
 const V=[[91,'have mains electricity','77 did in 2002',C.yellow],[45,'have a tap inside the home','40 did in 2004',C.blue],[21,'have fixed internet','10 did in 2021',C.purple],[8,'mainly cook with wood','20 did in 2002',C.red]];
 V.forEach((v,i)=>{shuffle([...Array(100).keys()],RNG(40+i)).forEach((h,o)=>{(homes[h].o=homes[h].o||[])[i]=o})});
 const trees=[];for(let i=0;i<46;i++){const e=R()<.5,a=R()*10.6-.3,b=(R()*11|0);trees.push(e?[a,b]:[b,a])}
 const items=[...homes.map(h=>({d:h.x+h.y,h})),...trees.map(q=>({d:q[0]+q[1],q,s:.7+R()*.5}))].sort((a,b)=>a.d-b.d);
 const poly=(c,ps,f)=>{c.fillStyle=f;c.beginPath();ps.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()};
 return{id:'village',name:'A village of 100 homes',dur:16,poster:2.8,tag:'Households',color:C.brown,where:'South Africa · 2025',h1:'South Africa as **100 homes**',sub:'Each home stands for about 200k. Which ones light up is random.',
 views:[['Electricity',2.8],['Tap inside',6.8],['Fixed internet',10.8],['Wood fires',14.6]],
 src:['Source: Stats SA, General Household Survey 2025 (P0318), Figs 11.1, 11.4, Tables 9.1, 14.1.','Each view is separate: it doesn’t show which homes have several of these.'],
 draw(c,t){const u=t%this.dur,i=Math.min(3,u/4|0),l=u-i*4,on=seg(l,.35,1.9),ex=1-seg(l,3.55,4),v=V[i],n=v[0]*on;
  const nt=i===0?seg(l,0,.5)*(1-seg(l,3.5,4)):0;const D2=(a,b)=>nt?lerpC(a,b,nt):a;
  c.fillStyle=D2(PAPER,'#1A1B33');c.fillRect(0,0,W,H);c.ink=nt>.5?CREAM:INK;this.dark=nt>.5;
  // ground
  for(let k=16;k>=0;k-=16)poly(c,[P(-.5,-.5,-k),P(10.5,-.5,-k),P(10.5,10.5,-k),P(-.5,10.5,-k)],k?D2('#B99B74','#12132a'):D2('#DDE8C4','#262A4A'));
  for(const g of[2,4,6,8])for(const s of[0,1]){const a=g-.13,b=g+.13;poly(c,s?[P(a,-.5),P(b,-.5),P(b,10.5),P(a,10.5)]:[P(-.5,a),P(-.5,b),P(10.5,b),P(10.5,a)],D2('#EFE3CF','#343858'))}
  for(const q of items){if(q.q){const p=P(q.q[0],q.q[1]);const s=q.s;c.fillStyle=D2('#8a6b4a','#23253f');c.fillRect(p[0]-1.5,p[1]-12*s,3,12*s);c.fillStyle=D2('#7FB069','#2F4A55');c.beginPath();c.arc(p[0],p[1]-19*s,10*s,0,TAU);c.fill();c.fillStyle=D2('#95C27F','#3a5a63');c.beginPath();c.arc(p[0]-3*s,p[1]-22*s,5.5*s,0,TAU);c.fill();continue}
   const h=q.h,o=h.o[i],a=cl(n-o,0,1)*ex,w=h.w,x0=h.x-w,x1=h.x+w,y0=h.y-w,y1=h.y+w,z=h.h,pop=1+.25*Math.sin(cl(n-o,0,3)/3*Math.PI)*(a>0?1:0),zz=z*pop,rf=zz+17;
   const roof=i===0?lerpC('#C98F6B','#4a4566',nt):lerpC('#E2D3C2',v[3],a),rd=i===0?lerpC('#AD7450','#39365a',nt):lerpC('#CDBBA7',lerpC(v[3],'#1D1D1F',.18),a);
   const wl=D2('#FFFDF8','#4b4d74'),wr=D2('#EADFD0','#3a3c60');
   if(i===0&&a>0){const p=P(h.x,h.y,0);c.globalAlpha=a*.30*nt;c.fillStyle='#FFD36B';c.beginPath();c.ellipse(p[0],p[1]+6,42,24,0,0,TAU);c.fill();c.globalAlpha=1}
   else if(i!==0){c.fillStyle='rgba(70,60,40,.13)';const p=P(h.x+.12,h.y+.02);c.beginPath();c.ellipse(p[0]+8,p[1]+4,30,14,0,0,TAU);c.fill()}
   poly(c,[P(x0,y1),P(x1,y1),P(x1,y1,zz),P(x0,y1,zz)],wl);poly(c,[P(x1,y0),P(x1,y1),P(x1,y1,zz),P(x1,y0,zz)],wr);
   const lit=i===0?(a>0?lerpC('#2a2c4c','#FFD95C',a):D2('#9FB6C6','#23253f')):'#9FB6C6';
   const win=(s,f,g,b,tp)=>{const m=s?q=>P(x1,mix(y0,y1,q),0):q=>P(mix(x0,x1,q),y1,0);const A=m(f),B=m(g);poly(c,[[A[0],A[1]-b],[B[0],B[1]-b],[B[0],B[1]-tp],[A[0],A[1]-tp]],lit)};win(0,.14,.42,9,17);win(1,.35,.7,9,17);{const A=P(mix(x0,x1,.6),y1),B=P(mix(x0,x1,.84),y1);poly(c,[A,B,[B[0],B[1]-15],[A[0],A[1]-15]],D2('#A67C52','#2a2c4c'))}
   const e=.05;if(h.r){const m=(y0+y1)/2;poly(c,[P(x1,y0,zz),P(x1,y1,zz),P(x1,m,rf)],wr);poly(c,[P(x0-e,y0-e,zz-2),P(x1+e,y0-e,zz-2),P(x1+e,m,rf),P(x0-e,m,rf)],rd);poly(c,[P(x0-e,y1+e,zz-2),P(x1+e,y1+e,zz-2),P(x1+e,m,rf),P(x0-e,m,rf)],roof)}
   else{const m=(x0+x1)/2;poly(c,[P(x0,y1,zz),P(x1,y1,zz),P(m,y1,rf)],wl);poly(c,[P(x0-e,y0-e,zz-2),P(x0-e,y1+e,zz-2),P(m,y1+e,rf),P(m,y0-e,rf)],roof);poly(c,[P(x1+e,y0-e,zz-2),P(x1+e,y1+e,zz-2),P(m,y1+e,rf),P(m,y0-e,rf)],rd)}
   if(a>0&&i){const p=P(h.x,h.y,rf+6);c.globalAlpha=a;if(i===1){const b=Math.sin(u*3+h.k*6)*2.5,x=p[0],y=p[1]-9+b;c.fillStyle='#fff';c.beginPath();c.arc(x,y,12,0,TAU);c.fill();c.fillStyle='#2F8BEF';c.beginPath();c.moveTo(x,y-9);c.bezierCurveTo(x+9,y+1,x+6,y+8,x,y+8);c.bezierCurveTo(x-6,y+8,x-9,y+1,x,y-9);c.fill()}
    if(i===2){c.strokeStyle='#8E3FC0';c.lineCap='round';for(let k=0;k<3;k++){const ph=(u*1.1+h.k)%1;c.globalAlpha=a*(ph*3.6>k?1:.22);c.lineWidth=3.4;c.beginPath();c.arc(p[0],p[1],6+k*7,-Math.PI*.78,-Math.PI*.22);c.stroke()}c.globalAlpha=a;c.fillStyle='#8E3FC0';c.beginPath();c.arc(p[0],p[1],3,0,TAU);c.fill();c.lineCap='butt'}
    if(i===3)for(let k=0;k<22;k++){const f=(u*.25+k/22+h.k)%1;c.globalAlpha=a*(1-f)*Math.min(1,f*8)*.26;c.fillStyle='#6d655e';c.beginPath();c.arc(p[0]+Math.sin(f*6-u*1.5+h.k*6)*13*f+f*40+((k*7)%5-2)*f*5,p[1]+2-f*135,4+f*20,0,TAU);c.fill()}c.globalAlpha=1}}
  const al=seg(l,.2,.7)*ex;txt(c,String(Math.round(n)),72,1160,{size:92,w:800,al});c.font=font(92,800);const m=c.measureText(String(v[0])).width;txt(c,v[1],92+m,1122,{size:32,w:800,al});txt(c,v[2],92+m,1160,{size:28,al:al*seg(l,1.6,2.1)});
  frame(c,this)}}});

// ---------- poverty: 100 balloons ----------
S.push(()=>{const R=RNG(17),Y=[['2006',[27,31,21,21],[27,30,21,21]],['2009',[32,24,20,24]],['2011',[21,25,25,29]],['2015',[22,25,24,29],[22,24,24,29]],['2023',[18,20,29,33]]] /* balloons (always 100), then the printed shares where rounding differs */,LN=[978,776,574],B0=[[1012,1166],[812,944],[610,742],[384,540]],CO=[C.red,C.orange,C.purple,C.indigo];
 // rank 0 is the poorest. Each balloon keeps its rank and x; its height follows the band that rank falls in.
 const n=100,b=[...Array(n)].map((_,i)=>({i,ph:R()*TAU,sz:.92+R()*.16,p:[]})),xs=shuffle([...Array(n).keys()],R);b.forEach((q,i)=>q.x0=mix(262,966,(xs[i]+.5)/n));
 const K=[];Y.forEach(([,cnt],y)=>{let r=0;cnt.forEach((m,k)=>{const g=b.slice(r,r+m),[t,bo]=B0[k];r+=m;g.forEach(q=>{q.p[y]=[q.x0,mix(t,bo,R()),k]});for(let it=0;it<900;it++){for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const A=g[i].p[y],E=g[j].p[y];let dx=E[0]-A[0],dy=(E[1]-A[1])*.82,d=Math.hypot(dx,dy)||.1;const o=57-d;if(o>0){dx=dx/d*o*.24;dy=dy/d*o*.24;A[0]-=dx;E[0]+=dx;A[1]-=dy;E[1]+=dy}}g.forEach(q=>{q.p[y][0]=cl(q.p[y][0],k===3?276:250+q.ph*4,972-q.ph*3);q.p[y][1]=cl(q.p[y][1],t,bo)})}})});
 const puff=(sd,y)=>cache(W+200,110,c=>{const r=RNG(sd);for(const[f,o]of[['rgba(170,190,215,.55)',9],['#FFFFFF',0]]){const q=RNG(sd);c.fillStyle=f;c.beginPath();for(let x=-20;x<W+220;x+=24){const a=q()*13+13;c.moveTo(x+a,56+o);c.arc(x,56+o+(q()-.5)*8,a,0,TAU)}c.fill()}});const cl3=[puff(3),puff(4),puff(5)];
 const bal=CO.map(k=>cache(140,200,c=>{c.scale(2.5,2.5);const g=c.createRadialGradient(21,18,3,28,26,27);g.addColorStop(0,lerpC(k,'#FFFFFF',.55));g.addColorStop(.5,k);g.addColorStop(1,lerpC(k,'#1D1D1F',.2));const env=()=>{c.beginPath();c.moveTo(24,55);c.bezierCurveTo(18,46,5,38,5,25);c.bezierCurveTo(5,-5,51,-5,51,25);c.bezierCurveTo(51,38,38,46,32,55);c.closePath()};c.fillStyle=g;env();c.fill();c.save();env();c.clip();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;for(const w of[7,15]){c.beginPath();c.ellipse(28,26,w,31,0,0,TAU);c.stroke()}c.restore();c.strokeStyle='#6b4f36';c.lineWidth=1;c.beginPath();c.moveTo(24,55);c.lineTo(24.5,64);c.moveTo(32,55);c.lineTo(31.5,64);c.stroke();c.fillStyle='#8a6340';c.beginPath();c.roundRect(23,63,10,8,1.5);c.fill()}));
 const T=[1.2,3.6,6,8.4,10.8];
 return{id:'balloons',name:'Above the clouds',dur:15,poster:12.4,tag:'Poverty',color:C.red,where:'South Africa · 2006–2023',h1:'**1 in 3** people now live above every poverty line. In 2006, 1 in 5 did.',sub:'Each balloon is 1 in 100 people. Each layer of cloud is a poverty line.',
 src:['Source: Stats SA, Poverty Trends 2006–2023 (Report 03-10-06), Table 2.1.1. Household','spending per person per month, 2023 prices. Balloons aren’t the same people over time.'],
 draw(c,t){const u=t%this.dur;c.ink=INK;c.fillStyle=PAPER;c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,330,0,1226);g.addColorStop(0,'#F7F4F0');g.addColorStop(.12,'#D9ECFF');g.addColorStop(.6,'#BFDDFB');g.addColorStop(1,'#DCC9CF');c.fillStyle=g;c.fillRect(0,330,W,896);
  let y=0,j=0,f=0;if(u<13.6){for(let i=1;i<5;i++)if(u>=T[i]-1.3)y=i;if(y>0){f=seg(u,T[y]-1.3,T[y]);j=y;y=y-1}}else{y=4;j=0;f=seg(u,13.6,15)}
  const cur=f>.5?j:y,cn=Y[cur][2]||Y[cur][1];
  const P=b.map(q=>{const k=ez(cl(f*1.5-(q.i%17)/17*.5)),A=q.p[y],E=q.p[j];return[mix(A[0],E[0],k)+Math.sin(u/15*TAU*2+q.ph)*4,mix(A[1],E[1],k)+Math.sin(u/15*TAU*3+q.ph*2)*5,k>.5?E[2]:A[2],q.sz]}).sort((a,b)=>a[1]-b[1]);
  LN.forEach((l,i)=>{c.globalAlpha=.95;c.drawImage(cl3[i],-100+Math.sin(u/15*TAU+i*2)*50,l-58)});c.globalAlpha=1;
  for(const p of P){const w=46*p[3],h=66*p[3];c.drawImage(bal[p[2]],p[0]-w/2,p[1]-h*.42,w,h)}
  const pill=(s,x,yy,col)=>{c.font=font(22,800);const w=c.measureText(s).width+24;c.fillStyle='#fff';c.beginPath();c.roundRect(x,yy-25,w,35,17);c.fill();txt(c,s,x+12,yy,{size:22,w:800})};
  [['Food line: R777',978],['Lower line: R1,300',776],['Upper line: R2,635',574]].forEach(([s,l])=>pill(s,72,l+4));
  const lb=['below food line','below lower line','below upper line','above all three'];[1112,900,690,0].forEach((yy,k)=>{if(k===3)return;txt(c,cn[k]+'%',72,yy,{size:42,w:800});});
  c.font=font(30,800);const yr=Y[cur][0];c.fillStyle='#fff';c.beginPath();c.roundRect(72,344,170,92,8);c.fill();txt(c,yr,88,380,{size:30,w:800});txt(c,cn[3]+'% on top',88,418,{size:26,w:800});
  frame(c,this)}}});

// ---------- justice: the scales ----------
S.push(()=>{const Y=[['2018/19',[7,42,37,14]],['2023/24',[5,49,38,8]],['2024/25',[4,41,36,19]]],CO=[C.green,C.indigo,C.orange,C.purple],r=17,RW=205,DP=92;
 // pour marbles one at a time into a bowl: each settles at the lowest free spot
 const bowl=x=>DP*(1-Math.pow(Math.abs(x)/RW,2.4)),slots=[];{const inside=(x,y)=>{for(let a=0;a<TAU;a+=.26){const X=x+Math.cos(a)*r,Yy=y+Math.sin(a)*r;if(Yy>0&&(Math.abs(X)>RW||Yy>bowl(X)+.6))return false;if(Math.abs(X)>RW-4&&Yy<=0&&Yy>-r)return false}return true};
  const free=(x,y)=>slots.every(s=>(s[0]-x)**2+(s[1]-y)**2>=(2*r-.6)**2);while(slots.length<58){let best=null;const tr=(x,y)=>{if(Math.abs(x)>RW-r-2)return;if(!inside(x,y)||!free(x,y))return;const sc=y-Math.abs(x)*.16;if(!best||sc>best[2])best=[x,y,sc]};
   for(let x=-RW+r+2;x<=RW-r-2;x+=3){let y=DP-r;while(y>-20&&!inside(x,y))y-=1.5;tr(x,y)}
   for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){const a=slots[i],b=slots[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d>4*r||d<1)continue;const h=Math.sqrt(4*r*r-d*d/4),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;for(const s of[1,-1]){const x=mx-dy/d*h*s,y=my+dx/d*h*s;if(y<my)tr(x,y)}}
   if(!best)break;slots.push(best)}}
 // marble i in year y: side, slot, colour. Very (dis)satisfied sit at the bottom of the pan.
 const m=[...Array(100)].map((_,i)=>({i,p:[]}));Y.forEach(([,[a,b,d,e]],y)=>{const L=a+b;const want=[...Array(100)].map((_,i)=>i<L?[0,i,i<a?0:1]:[1,i-L,i-L<e?3:2]);
  if(!y)m.forEach((q,i)=>q.p[0]=want[i]);else{const lf=m.filter(q=>q.p[y-1][0]===0).sort((p,q)=>p.p[y-1][1]-q.p[y-1][1]),rt=m.filter(q=>q.p[y-1][0]===1).sort((p,q)=>p.p[y-1][1]-q.p[y-1][1]);while(lf.length>L)rt.push(lf.pop());while(lf.length<L)lf.push(rt.pop());[...lf,...rt].forEach((q,i)=>q.p[y]=want[i])}});
 const mb=CO.map(k=>cache(80,80,c=>{const g=c.createRadialGradient(29,26,3,40,40,39);g.addColorStop(0,'#FFFFFF');g.addColorStop(.22,lerpC(k,'#FFFFFF',.35));g.addColorStop(.7,k);g.addColorStop(1,lerpC(k,'#1D1D1F',.28));c.fillStyle=g;c.beginPath();c.arc(40,40,39,0,TAU);c.fill()}));
 const PX=540,PY=486,ARM=262,HANG=330,brass=(c,x0,x1)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#8D6A32');g.addColorStop(.35,'#E9CB87');g.addColorStop(.6,'#C49A4E');g.addColorStop(1,'#80602C');return g};
 const T=[0,5,9.4],deg=y=>(Y[y][1][0]+Y[y][1][1]-50)*2*.95*Math.PI/180;
 return{id:'scales',name:'The scales',dur:14.5,poster:12.4,tag:'Justice',color:'#3F5F9F',where:'South Africa · 2018–2025',h1:'In a year, views of the courts **tipped from 54% satisfied to 45%**',sub:'How courts deal with criminals: each marble is 1 in 100 households',
 src:['Source: Stats SA, Governance and Justice Survey 2024/25 (P0340), Fig 12. Heads of','households; leaves out “don’t know”. The report has no figures for the years between.'],
 draw(c,t){const u=t%this.dur;c.ink=INK;c.fillStyle=PAPER;c.fillRect(0,0,W,H);const y=u<T[1]?0:u<T[2]?1:2,l=u-T[y];
  const drop=i=>u<T[1]?cl((u-.3-i*.022)/.62):1,mv=y?q=>cl((l-.1-(q.i%23)*.05)/1.0):()=>1;
  // beam angle follows the marbles actually in each pan, with a damped wobble
  const spring=(k)=>1-Math.exp(-2.1*k)*Math.cos(4.2*k);const out2=seg(u,13.7,14.5);
  let A;if(!y){A=-deg(0)*0+(-deg(0))*spring(Math.max(0,l-2.4))}else A=mix(-deg(y-1),-deg(y),l<1?0:spring(l-1));A*=1-out2;A+=Math.sin(u*2.1)*.004;
  const E=s=>[PX+(s?1:-1)*ARM*Math.cos(A),PY+(s?1:-1)*ARM*Math.sin(A)],pan=s=>{const e=E(s);return[e[0],e[1]+HANG]};
  // stand
  c.fillStyle='rgba(92,78,64,.12)';c.beginPath();c.ellipse(PX,1194,170,14,0,0,TAU);c.fill();
  c.fillStyle=brass(c,PX-130,PX+130);c.beginPath();c.moveTo(PX-130,1192);c.quadraticCurveTo(PX-120,1160,PX-26,1150);c.lineTo(PX+26,1150);c.quadraticCurveTo(PX+120,1160,PX+130,1192);c.fill();
  c.fillStyle=brass(c,PX-10,PX+10);c.fillRect(PX-9,PY-30,18,1184-PY);for(const q of[1120,820,540]){c.beginPath();c.ellipse(PX,q,17,9,0,0,TAU);c.fill()}
  for(const s of[0,1]){const e=E(s),p=pan(s);c.strokeStyle='#A98243';c.lineWidth=2.5;c.beginPath();for(const o of[-1,0,1]){c.moveTo(e[0],e[1]+8);c.lineTo(p[0]+o*(RW-4),p[1]+(o?0:-0))}c.globalAlpha=.9;c.stroke();c.globalAlpha=1}
  c.save();c.translate(PX,PY);c.rotate(A);c.fillStyle='#C49A4E';const bg=c.createLinearGradient(0,-14,0,14);bg.addColorStop(0,'#F0D595');bg.addColorStop(.5,'#C49A4E');bg.addColorStop(1,'#80602C');c.fillStyle=bg;c.beginPath();c.moveTo(-ARM-8,-5);c.quadraticCurveTo(-ARM/2,-12,0,-15);c.quadraticCurveTo(ARM/2,-12,ARM+8,-5);c.lineTo(ARM+8,5);c.quadraticCurveTo(ARM/2,8,0,15);c.quadraticCurveTo(-ARM/2,8,-ARM-8,5);c.fill();for(const s of[-1,1]){c.beginPath();c.arc(s*ARM,0,11,0,TAU);c.fill()}c.restore();c.fillStyle=brass(c,PX-22,PX+22);c.beginPath();c.arc(PX,PY,20,0,TAU);c.fill();c.beginPath();c.arc(PX,PY-42,13,0,TAU);c.fill();
  // marbles, then the pan in front
  const at=(s,k)=>{const p=pan(s),q=slots[k];return[p[0]+q[0],p[1]+q[1]]};
  const fly=[];for(const q of m){const d=drop(q.p[0][1]*1.0),h=ez(mv(q)),now=q.p[y],pr=y?q.p[y-1]:now;let P=at(now[0],now[1]);if(!y){if(d<=0)continue;P=[P[0],P[1]-(1-Math.pow(d,2))*(P[1]-410)];}else if(h<1){const O=at(pr[0],pr[1]);const far=pr[0]!==now[0];P=[mix(O[0],P[0],h),mix(O[1],P[1],h)-(far?Math.sin(h*Math.PI)*230:0)];if(far){fly.push([P,now,q]);continue}}
   c.globalAlpha=(1-out2)*(y?1:seg(d,0,.12));c.drawImage(mb[h>.5||!y?now[2]:pr[2]],P[0]-r,P[1]-r,2*r,2*r)}
  c.globalAlpha=1;for(const s of[0,1]){const p=pan(s);c.fillStyle=brass(c,p[0]-RW,p[0]+RW);c.globalAlpha=.2;c.beginPath();for(let x=-RW;x<=RW;x+=5)c.lineTo(p[0]+x,p[1]+bowl(x)+3);c.closePath();c.fill();c.globalAlpha=1;c.lineWidth=7;c.strokeStyle=brass(c,p[0]-RW,p[0]+RW);c.lineCap='round';c.beginPath();for(let x=-RW;x<=RW;x+=5)c.lineTo(p[0]+x,p[1]+bowl(x)+3);c.stroke();c.lineCap='butt'}
  for(const[P,now]of fly)c.drawImage(mb[now[2]],P[0]-r,P[1]-r,2*r,2*r);
  const q=Y[y][1],al=(y?seg(l,.9,1.5):seg(l,2.2,2.8))*(1-(y<2?seg(u,T[y+1]-.3,T[y+1]):out2));txt(c,Y[y][0],72,376,{size:34,w:800,al:y?seg(l,0,.4)*(1-out2):1-seg(u,4.7,5)});
  for(const s of[0,1]){const p=pan(s),yy=p[1]+DP+52;txt(c,(s?q[2]+q[3]:q[0]+q[1])+'%',p[0],yy,{size:44,w:800,a:'center',al});txt(c,s?'dissatisfied':'satisfied',p[0],yy+34,{size:25,w:700,a:'center',al})}
  const lg=[['Very satisfied',0],['Satisfied',1],['Dissatisfied',2],['Very dissatisfied',3]];let X=1008;c.font=font(21,600);lg.slice().reverse().forEach(([s,k])=>{const w=c.measureText(s).width;txt(c,s,X,374,{size:21,a:'right'});c.fillStyle=CO[k];c.beginPath();c.arc(X-w-14,367,8,0,TAU);c.fill();X-=w+42;c.font=font(21,600)});
  frame(c,this)}}});

// ---------- informal business: a market from above ----------
S.push(()=>{const R=RNG(23),G=[['Trade',90,C.orange,.51],['Services',28,C.purple,.556],['Finance, business',24,C.mint,.392],['Construction',18,C.yellow,.028],['Manufacturing',15,C.red,.401],['Transport',10,C.green,.09],['Farming',2,C.brown,.385]],SH=['48%','15%','13%','10%','8%','5%','1%'],CE=[[318,700],[790,520],[842,768],[748,992],[478,1070],[205,1062],[970,1122]];
 const u0=[];G.forEach(([,n,,f],g)=>{const w=Math.round(n*f);for(let i=0;i<n;i++){const a=i*2.399963+g,r=32*Math.sqrt(i+.35);u0.push({g,i,x:CE[g][0]+Math.cos(a)*r,y:CE[g][1]+Math.sin(a)*r*.98,s:0,o:R(),r:22+R()*5,rot:R()*TAU})}
  shuffle(u0.filter(q=>q.g===g),R).forEach((q,i)=>q.w=i<w?1:0)});
 // spread out so canopies never overlap, staying near the group
 for(let k=0;k<900;k++){for(let i=0;i<u0.length;i++)for(let j=i+1;j<u0.length;j++){const a=u0[i],b=u0[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;const m=a.r+b.r+(a.g===b.g?5:20)-d;if(m>0){dx*=m*.3/d;dy*=m*.3/d;a.x-=dx;a.y-=dy;b.x+=dx;b.y+=dy}}u0.forEach(q=>{q.x+=(CE[q.g][0]-q.x)*.003;q.y+=(CE[q.g][1]-q.y)*.003;q.x=cl(q.x,60,1020);q.y=cl(q.y,408,1172)})}
 const um=(k,k2)=>cache(130,130,c=>{c.translate(65,65);for(let i=0;i<8;i++){const a=i/8*TAU,b=(i+1)/8*TAU;c.fillStyle=i%2?'#FFFDF8':k;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*62,Math.sin(a)*62);c.quadraticCurveTo(Math.cos((a+b)/2)*53,Math.sin((a+b)/2)*53,Math.cos(b)*62,Math.sin(b)*62);c.fill();const s=(Math.cos((a+b)/2-.8)+1)/2;c.fillStyle=`rgba(40,25,10,${.20*s})`;c.fill()}c.fillStyle=k;c.beginPath();c.arc(0,0,8,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,3.5,0,TAU);c.fill()});
 const sA=G.map(g=>um(g[2])),sW=um(C.pink),sM=um(C.blue);
 const sh=[...Array(170)].map(()=>{const v=R()<.5;return{v,l:v?R()*W:350+R()*830,s:(.5+R()*.5)*(R()<.5?-1:1)*(v?890:1180),f:R(),w:R()*TAU,c:['#1D1D1F','#6b4a2e','#b0452f','#2f5d8a','#e8e0d4'][R()*5|0]}});
 return{id:'market',name:'The market from above',dur:15,poster:5.6,tag:'Informal business',color:'#B83E7D',where:'South Africa · 2023',h1:'Seen from above, **half the informal market** is buying and selling',sub:'',views:[['What they do',5.6],['Women and men',11.4]],
 src:['Source: Stats SA, Employers and the Self-employed 2023 (P0276), App. Table 7. 1.9m owners','aged 15–64 not registered for VAT. Men-women split is less sure in the smaller groups.'],
 draw(c,t){const u=t%this.dur;c.ink=INK;c.fillStyle='#EBDDC6';c.fillRect(0,0,W,H);
  // paving
  c.strokeStyle='rgba(120,90,50,.10)';c.lineWidth=1.5;c.beginPath();for(let y=340;y<1226;y+=44){c.moveTo(0,y);c.lineTo(W,y);for(let x=(y/44|0)%2*44;x<W;x+=88){c.moveTo(x,y);c.lineTo(x,y+44)}}c.stroke();
  for(const q of sh){const L=q.v?890:1180,f=((q.f*L+u/15*q.s*1)%L+L)%L,x=q.v?q.l+Math.sin(f/60+q.w)*16:f-50,y=q.v?340+f:q.l+Math.sin(f/60+q.w)*16;c.fillStyle='rgba(60,40,20,.22)';c.beginPath();c.ellipse(x+5,y+6,7,4,.7,0,TAU);c.fill();c.fillStyle=q.c;c.beginPath();c.ellipse(x,y,7,4.5,q.v?0:1.57,0,TAU);c.fill();c.fillStyle='#4a3020';c.beginPath();c.arc(x,y,3.2,0,TAU);c.fill()}
  const cls=seg(u,14,15),open=q=>{const k=cl((u-.3-q.o*2.2)/.7);return (k<=0?0:1+Math.pow(2,-9*k)*Math.sin((k*9-.75)*TAU/3)*-1*(1-k)*-1-(k<1?(1-k)*(1-k):0))*(1-ez(cls))};
  const sx=q=>cl((u-7.2-q.o*1.6)/.8);
  const D3=u0.map(q=>[q,Math.max(0,open(q)),sx(q)]);for(const[q,o]of D3){if(o<=0)continue;c.fillStyle='rgba(70,45,15,.24)';c.beginPath();c.arc(q.x+11,q.y+14,q.r*o,0,TAU);c.fill()}
  for(const[q,o,k]of D3){if(o<=0)continue;const fl=Math.abs(Math.cos(k*Math.PI)),r=q.r*o*1.05*(k>0&&k<1?.35+.65*fl:1);c.save();c.translate(q.x,q.y);c.rotate(q.rot+Math.sin(u/15*TAU*2+q.o*9)*.12+k*3);c.drawImage(k>.5?(q.w?sW:sM):sA[q.g],-r,-r,2*r,2*r);c.restore()}
  const la=seg(u,2.4,3.2)*(1-seg(u,13.6,14)),md=u>=8.2;G.forEach(([n],g)=>{const s=md?Math.round(G[g][3]*100)+'% women':SH[g],al=la*(md?seg(u,8.8,9.3):1-seg(u,7,7.5));if(g===6&&md)return;c.font=font(23,800);const w1=c.measureText(n).width,w=Math.max(w1,c.measureText(s).width)+30,ys=u0.filter(q=>q.g===g).reduce((a,q)=>a+q.y/G[g][1],0)-(g===6?72:0),x0=cl(u0.filter(q=>q.g===g).reduce((a,q)=>a+q.x/G[g][1],0),w/2+30,W-30-w/2);c.globalAlpha=al*.94;c.fillStyle=INK;c.beginPath();c.roundRect(x0-w/2,ys-34,w,66,8);c.fill();txt(c,n,x0,ys-7,{size:23,w:800,a:'center',fill:'#fff',al});txt(c,s,x0,ys+21,{size:22,w:700,a:'center',fill:'#fff',al})});
  c.globalAlpha=1;c.fillStyle=PAPER;c.fillRect(0,0,W,340);c.fillRect(0,1226,W,124);
  this.sub=u>7.4&&u<14.2?'**Pink** for women, **blue** for men: men run 58%, and nearly all of construction':'Each umbrella is 10k businesses, coloured by what they do';frame(c,this)}}});
window.SCENES=['crowd', 'currents', 'galaxies', 'dandelion', 'rope', 'tree', 'exposure', 'windows', 'queue', 'village', 'balloons', 'scales', 'market'];window.scene=id=>{const i=window.SCENES.indexOf(id);return typeof S[i]==='function'?(S[i]=S[i]()):S[i]};})();
