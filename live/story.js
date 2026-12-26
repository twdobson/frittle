// The marriage story timed to the Heart voice (story-heart.mp3). Load after scenes.js.
// frittle lab: marriage story sketches. Each scene draws a 1080x1350 frame for time t (seconds).
(()=>{const W=1080,H=1350,TAU=Math.PI*2,INK='#1D1D1F',PAPER='#F7F4F0',CREAM='#FFF9F1',PINK='#FF6B8A',BLUE='#5BA8FF',INDIGO='#7B7FEE',NIGHT='#26264F',GOLD='#FFB340',SUN='#FFD95C';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},out=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)},seg=(t,a,b)=>cl((t-a)/(b-a));
const RNG=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const YEARS=[2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],RATE=[26,24,23,23,15,18,19,17,16,16]; // P0307 (2025) Fig 1, crude rate x10
const shuffle=(n,s)=>{const r=RNG(s),a=[...Array(n).keys()];for(let i=n-1;i;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const RANK=shuffle(26,11); // item i is still "on" while RANK[i] < rate
const font=(s,w)=>`${w} ${s}px Manrope, sans-serif`;
const bg=(c,f)=>{c.fillStyle=f;c.fillRect(0,0,W,H)};
function txt(c,s,x,y,o={}){c.save();c.font=font(o.size||24,o.w||600);c.textAlign=o.a||'left';c.globalAlpha*=o.al==null?1:o.al;c.letterSpacing=(o.ls||0)+'px';c.fillStyle=o.fill||INK;c.fillText(s,x,y);c.restore()}
function head(c,year,n,ink=INK,al=1,note='marriages per 10,000 people'){txt(c,String(year),68,150,{size:92,w:800,fill:ink,al,ls:-3});c.save();c.globalAlpha*=al;c.font=font(92,800);const w=c.measureText(String(n)).width;c.restore();txt(c,String(n),1012,150,{size:92,w:800,a:'right',fill:ink,al,ls:-3});txt(c,note,1008,196,{size:26,w:700,a:'right',fill:ink,al})}
const yearAt=(t,a,step)=>{const i=cl(Math.floor((t-a)/step),0,9);return{i,k:cl((t-a)/step-i)}};
// how solid item i is (1 = happening, 0 = outline) while the years roll
const solid=(rank,t,a,step)=>{const{i,k}=yearAt(t,a,step),on=j=>rank<RATE[j]?1:0;return i===0?1:mix(on(i-1),on(i),ez(k/.8))};

/* ---------- people ---------- */
const MAN_D="M-15,24 H15 Q23,24 23,32 V62 A3,3 0 0 1 17,62 V34 H15 V94 A6.75,6.75 0 0 1 1.5,94 V60 H-1.5 V94 A6.75,6.75 0 0 1 -15,94 V34 H-17 V62 A3,3 0 0 1 -23,62 V32 Q-23,24 -15,24 Z",MAN=new Path2D(MAN_D);
const WOMAN_D="M-10,24 H10 Q17,24 19,30 L27,60 A3,3 0 0 1 21.5,62 L15,38 H12.5 L22,74 H8.5 V94 A3.25,3.25 0 0 1 2,94 V74 H-2 V94 A3.25,3.25 0 0 1 -8.5,94 V74 H-22 L-12.5,38 H-15 L-21.5,62 A3,3 0 0 1 -27,60 L-19,30 Q-17,24 -10,24 Z",WOMAN=new Path2D(WOMAN_D);
const DRESS=new Path2D("M-9,24 H9 Q15,24 14.5,30 L12.5,40 L22,74 H8.5 V94 A3.25,3.25 0 0 1 2,94 V74 H-2 V94 A3.25,3.25 0 0 1 -8.5,94 V74 H-22 L-12.5,40 L-14.5,30 Q-15,24 -9,24 Z");
const HEAD=new Path2D();HEAD.arc(0,10.5,10,0,TAU);
function person(c,w,x,foot,s,fill=1,al=1,rot=0,col){col=col||(w?PINK:BLUE);c.save();c.globalAlpha*=al;c.translate(x,foot);c.rotate(rot);c.scale(s,s);c.translate(0,-98);const p=w?WOMAN:MAN;
 if(fill<1){c.strokeStyle=col;c.lineWidth=(person.lw||2)/s;c.lineJoin='round';const a=c.globalAlpha;c.globalAlpha=a*(1-fill);c.stroke(HEAD);c.stroke(p);c.globalAlpha=a}
 if(fill>0){c.globalAlpha*=fill;c.fillStyle=col;c.fill(HEAD);c.fill(p)}c.restore()}
const limb=(c,pts,w)=>{c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.stroke()};
function kneeler(c,x,foot,s,k,arm){ // k 0 standing -> 1 kneeling, facing right
 c.save();c.translate(x,foot);c.scale(s,s);c.translate(0,-98);c.fillStyle=c.strokeStyle=BLUE;const d=18*k,hip=60+d;
 limb(c,[[-8,hip],[mix(-8,-6,k),mix(78,92,k)],[mix(-8,-27,k),92]],12.5);limb(c,[[8,hip],[mix(8,24,k),mix(78,75,k)],[mix(8,24,k),92]],12.5);
 c.beginPath();c.arc(0,10.5+d,10,0,TAU);c.fill();c.beginPath();c.roundRect(-15,24+d,30,42,[8,8,5,5]);c.fill();
 limb(c,[[-18,29+d],[-20,46+d],[mix(-20,-13,k),60+d]],6);
 const hx=mix(20,43,arm),hy=mix(60,37,arm)+d;limb(c,[[17,29+d],[mix(20,29,arm),mix(46,43,arm)+d],[hx,hy]],6);c.restore();return[x+hx*s,foot+(hy-98)*s]}
function bride(c,x,foot,s,reach,hop=0){c.save();c.translate(x,foot-hop);c.scale(s,s);c.translate(0,-98);c.fillStyle=c.strokeStyle=PINK;c.fill(HEAD);c.fill(DRESS);
 limb(c,[[-13,28],[mix(-19,-24,reach),mix(44,42,reach)],[mix(-24,-37,reach),mix(60,49,reach)]],6);limb(c,[[13,28],[mix(19,24,reach),mix(44,37,reach)],[mix(24,13,reach),mix(60,22,reach)]],6);c.restore()}
function sparkle(c,x,y,r,al=1,col='#fff'){if(r<=0||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8,q=i%2?r*.13:(i%4?r*.62:r);c.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}c.closePath();c.fill();c.restore()}
function gem(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);const P=(f,p)=>{c.fillStyle=f;c.beginPath();p.forEach(q=>c.lineTo(...q));c.closePath();c.fill()};
 P('#DFF6FF',[[-20,-10],[-11,-22],[11,-22],[20,-10],[0,14]]);P('#fff',[[-20,-10],[-11,-22],[-6,-10]]);P('#A9E2FA',[[-6,-10],[6,-10],[0,14]]);P('#fff',[[-6,-10],[0,-22],[6,-10]]);P('#7CCBF0',[[6,-10],[20,-10],[0,14]]);c.restore()}

/* ---------- bunting ---------- */
const FL=[PINK,SUN,'#7FD8FF',CREAM,'#A9ACFF','#FFB9C7'];
function bunting(c,o,t){const{x0,y0,x1,y1,sag,n,w,h,drop=1}=o;const P=u=>[mix(x0,x1,u),mix(y0,y1,u)+4*sag*u*(1-u)-(1-drop)*520];
 c.strokeStyle=o.string||CREAM;c.lineWidth=3;c.beginPath();for(let i=0;i<=60;i++)c.lineTo(...P(i/60));c.stroke();
 for(let i=0;i<n;i++){const pd=o.pad||0,u=pd+(1-2*pd)*(i+.5)/n,[x,y]=P(u),a=P(u-.01),b=P(u+.01),on=o.on?o.on(i):1,col=o.col?o.col(i):FL[i%FL.length];c.save();c.translate(x,y);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+Math.sin(t*2.1+i*.8)*.07);
  c.beginPath();c.moveTo(-w/2,0);c.lineTo(w/2,0);c.lineTo(Math.sin(t*2.6+i)*w*.06,h);c.closePath();
  if(on<1){c.strokeStyle=o.string||CREAM;c.lineWidth=2;c.lineJoin='round';c.globalAlpha=1-on;c.stroke();c.globalAlpha=on}
  c.fillStyle=col;c.fill();if(o.text&&o.text[i]&&o.text[i]!==' '){txt(c,o.text[i],0,h*.47,{size:w*.5,w:800,a:'center',fill:INK})}c.restore()}}
function confetti(c,t,n=90,cols=[PINK,BLUE,SUN,CREAM,INDIGO]){if(t<=0)return;const r=RNG(5);for(let i=0;i<n;i++){const x=r()*W,sp=190+r()*230,d=r()*2.2,ph=r()*9,y=-60+(t-d)*sp,s=8+r()*10;if(t<d||y>H+20)continue;c.save();c.translate(x+Math.sin(t*2+ph)*30,y);c.rotate(t*2+ph);c.scale(1,Math.cos(t*4+ph));c.fillStyle=cols[i%cols.length];c.fillRect(-s/2,-s/3,s,s*.66);c.restore()}}

/* ---------- veil ---------- */
function veil(c,lift,t,al=.72,mid){ // lift 0 = covers the frame, 1 = gone
 if(lift>=1)return;const hem=x=>{const u=x/W;return H+70-lift*(H+330)-Math.sin(u*Math.PI)*lift*190+Math.sin(u*9+t*1.3)*9+Math.sin(u*31+t)*3};
 c.save();c.beginPath();c.moveTo(0,-10);for(let x=0;x<=W;x+=12)c.lineTo(x,hem(x));c.lineTo(W,-10);c.closePath();c.save();c.clip();c.fillStyle=`rgba(255,250,246,${al})`;c.fillRect(0,-10,W,H+20);if(mid)mid();
 const f=8+lift*9;for(let x=0;x<W;x+=5){const u=x/W,v=Math.sin(u*f*TAU*.5+Math.sin(u*7+t*.5)*1.4+t*.25)*.6+Math.sin(u*f*2.3+2+t*.3)*.4;c.fillStyle=v>0?`rgba(255,255,255,${v*.42})`:`rgba(110,108,190,${-v*.26})`;c.fillRect(x,-10,5,H+20)}
 c.restore();
 for(let x=9,i=0;x<W+20;x+=36,i++){const y=hem(x);c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,19,0,TAU);c.fill();c.fillStyle='rgba(123,127,238,.5)';c.beginPath();c.arc(x,y+3,5,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';for(let q=-1;q<=1;q++){c.beginPath();c.arc(x+q*11,y-34-Math.abs(q)*-7,3.6,0,TAU);c.fill()}}
 c.restore()}

const S=[],add=(id,dur,poster,draw)=>S.push({id,dur,poster,draw});

/* 1 proposal */
function proposal(c,t){bg(c,NIGHT);const r=RNG(3);for(let i=0;i<70;i++){const x=r()*W,y=r()*900,q=.8+r()*1.8;c.globalAlpha=.35+.35*Math.sin(t*2+i);c.fillStyle='#fff';c.beginPath();c.arc(x,y,q,0,TAU);c.fill()}c.globalAlpha=1;
 const cx=540,cy=760,R=395,foot=1085;const g=ez(seg(t,.3,2.2));
 c.fillStyle='#33336A';c.beginPath();c.arc(cx,cy,R*g,0,TAU);c.fill();
 c.lineCap='butt';for(const[w,col,o]of[[30,'#D98A1E',0],[22,GOLD,0],[6,'#FFE9B8',-5]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(cx,cy,R+o,Math.PI/2-Math.PI*g,Math.PI/2+Math.PI*g);c.stroke()}
 c.save();c.beginPath();c.arc(cx,cy,R-14,0,TAU);c.clip();c.fillStyle='#1C1C40';c.fillRect(0,foot-3,W,300);c.restore();
 const gm=back(seg(t,2,2.5));if(gm>0)gem(c,cx,cy-R-30,3.3*gm);
 const kn=ez(seg(t,1.5,2.4)),arm=ez(seg(t,2,2.7)),yes=ez(seg(t,3.2,3.8)),hop=Math.abs(Math.sin(seg(t,3.8,4.8)*TAU))*22;
 const s=3.55,[hx,hy]=kneeler(c,cx-150,foot,s,kn,arm);bride(c,cx+142,foot,s,yes,hop);
 if(arm>.3){c.strokeStyle=GOLD;c.lineWidth=5;c.beginPath();c.arc(hx+7,hy-24,14,0,TAU);c.stroke();gem(c,hx+7,hy-42,.62);sparkle(c,hx+9,hy-52,(46+12*Math.sin(t*5))*arm,arm)}
 sparkle(c,cx+42,cy-R-78,50*gm*(.75+.25*Math.sin(t*3.3)),gm);
 const d=back(seg(t,3.6,4.5));if(t>3.6)bunting(c,{x0:-30,y0:40,x1:1110,y1:40,sag:95,n:8,pad:.055,w:112,h:138,drop:d,text:'MR & MRS'},t);confetti(c,t-3.9)}
add('proposal',8,5.3,proposal);

/* 2 register */
const SIG=Array.from({length:104},(_,i)=>{const r=RNG(i*7+2),pts=[],n=4+(r()*5|0),sl=-(r()*.09);let x=0;const cap=r();
 if(cap<.33)pts.push([4,-4],[10,-23],[16,-6],[7,2],[2,-9],[20,-15]);else if(cap<.66)pts.push([0,-20],[14,-25],[9,-4],[-2,1],[4,-9],[22,-10]);else pts.push([2,1],[8,-25],[13,1],[19,-25],[24,-3]);x=26;
 for(let k=0;k<n;k++){const q=r(),w=9+r()*9;if(q<.42)pts.push([x+w*.5,-8-r()*3],[x+w*.6,-1],[x+w,-4]);else if(q<.62)pts.push([x+w*.9,-22],[x+w*.55,-24],[x+w*.5,0],[x+w*1.1,-4]);else if(q<.78)pts.push([x+w*.7,-8],[x+w*.6,13],[x+w*.1,10],[x+w*1.1,-4]);else if(q<.9)pts.push([x+w,-9],[x+w*.3,-9],[x+w*.4,1],[x+w*1.2,-3]);else pts.push([x+w*2,-5+r()*3]);x=pts[pts.length-1][0]}
 const e=r();if(e<.35)pts.push([x+38,-9],[x+60,-3]);else if(e<.6)pts.push([x+22,-10],[x+10,7],[x*.3,8],[x*.9,5]);else pts.push([x+16,2]);
 const sc=.95+r()*.45,o=[];for(let a=0;a<pts.length-1;a++){const A=pts[Math.max(a-1,0)],B=pts[a],D=pts[a+1],E=pts[Math.min(a+2,pts.length-1)];for(let k=0;k<7;k++){const t=k/7,f=j=>.5*(2*B[j]+(D[j]-A[j])*t+(2*A[j]-5*B[j]+4*D[j]-E[j])*t*t+(3*B[j]-A[j]-3*D[j]+E[j])*t*t*t),X=f(0)*sc*1.25;o.push([X,f(1)*.95+X*sl*.5])}}return o});
function sign(c,i,x,y,k,col){const p=SIG[i],m=k*(p.length-1);if(k<=0)return[x,y];c.strokeStyle=col;c.lineWidth=2.6;c.lineCap=c.lineJoin='round';c.beginPath();let e=p[0];for(let j=0;j<=m;j++){e=p[j];c.lineTo(x+e[0],y+e[1])}c.stroke();return[x+e[0],y+e[1]]}
function pen(c,x,y,rot=0){c.save();c.translate(x,y);c.save();c.translate(16,14);c.rotate(.62+rot);c.fillStyle='rgba(29,29,31,.16)';c.beginPath();c.roundRect(-20,-470,40,400,18);c.fill();c.restore();c.rotate(.72+rot);
 c.fillStyle=GOLD;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-17,-38,-13,-74);c.lineTo(13,-74);c.quadraticCurveTo(17,-38,0,0);c.fill();c.strokeStyle='#8A5310';c.lineWidth=2;c.beginPath();c.moveTo(0,-4);c.lineTo(0,-46);c.stroke();c.fillStyle='#8A5310';c.beginPath();c.arc(0,-48,4,0,TAU);c.fill();
 c.fillStyle='#17172F';c.beginPath();c.moveTo(-14,-72);c.lineTo(14,-72);c.lineTo(21,-170);c.lineTo(21,-440);c.quadraticCurveTo(21,-470,0,-472);c.quadraticCurveTo(-21,-470,-21,-440);c.lineTo(-21,-170);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.roundRect(-14,-430,7,250,4);c.fill();c.fillStyle=GOLD;c.fillRect(-21,-196,42,12);c.fillRect(-21,-180,42,4);c.restore()}
const ROW=y=>326+y*34.5;
function page(c,year,n,prog,done){ // prog(i) -> 0..2 (bride then groom)
 c.fillStyle=CREAM;c.fillRect(96,60,912,1230);txt(c,'Marriage register',150,150,{size:50,w:800,ls:-1.5});txt(c,String(year),954,150,{size:50,w:800,a:'right',ls:-1.5});
 txt(c,'Per 10,000 people',150,192,{size:24,w:600});txt(c,`${n} marriages`,954,192,{size:24,w:800,a:'right'});
 txt(c,'Bride',220,272,{size:22,w:800});txt(c,'Groom',600,272,{size:22,w:800});c.fillStyle=INK;c.fillRect(150,286,804,2);
 c.strokeStyle='rgba(123,127,238,.55)';c.lineWidth=1.5;c.beginPath();for(let i=0;i<26;i++){c.moveTo(150,ROW(i)+6);c.lineTo(954,ROW(i)+6)}c.moveTo(200,286);c.lineTo(200,ROW(25)+6);c.moveTo(580,286);c.lineTo(580,ROW(25)+6);c.stroke();
 let tip=null;for(let i=0;i<26;i++){txt(c,String(i+1),188,ROW(i),{size:18,w:700,a:'right'});const k=prog(i),o=year===2016?0:52;if(k>0){const a=sign(c,i*2+o,224,ROW(i),cl(k),'#D93F63');if(k<1)tip=a}if(k>1){const a=sign(c,i*2+1+o,604,ROW(i),cl(k-1),'#2C79D4');if(k<2)tip=a}}return tip}
const pr16=t=>i=>i<2?cl((t-.5-i*1.3)/1.2)*2:cl((t-3.1-(i-2)*.062)/.35)*2,pr25=t=>i=>i<16?cl((t-6.7-i*.075)/.35)*2:0;
const rawTip=t=>{const at=(i,x,y,k)=>{const p=SIG[i],e=p[Math.round(cl(k)*(p.length-1))];return[x+e[0],y+e[1]]};
 if(t<3.05){const m=t<1.75?0:1,u=cl((t-.5-m*1.3)/1.2)*2;return u<1?at(m*2,224,ROW(m),u):at(m*2+1,604,ROW(m),u-1)}
 if(t<4.95){const q=(t-3.1)/.062,row=cl(2+q,2,25),z=(q/3)%1;return[mix(300,830,z<0?0:z<.75?z/.75:(1-z)/.25),ROW(row)]}return[1010,ROW(25)]};
const tip16=t=>{let x=0,y=0;for(let i=0;i<8;i++){const p=rawTip(t-.07+i*.02);x+=p[0]/8;y+=p[1]/8}return[x,y]};
function register(c,t,o={}){bg(c,INDIGO);c.save();c.translate(540,675);c.rotate(-.018);c.translate(-540,-675);
 c.fillStyle='rgba(29,29,60,.22)';c.fillRect(112,82,916,1232);c.fillStyle='#E9DFD2';c.fillRect(100,66,916,1232);c.fillStyle='#F3EADF';c.fillRect(98,63,914,1231);
 const turn=o.only?0:ez(seg(t,5.2,6.4));let tip;
 if(turn>0){tip=page(c,2025,16,pr25(t));const k=ez(seg(t,8.3,8.9));if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(123,127,238,.14)';c.fillRect(201,ROW(15)+7,753,345);c.restore();txt(c,'10 lines left blank',577,ROW(20)+18,{size:62,w:800,a:'center',al:k,ls:-2});}}
 if(turn<1){const a=turn*Math.PI/2*1.0;c.save();c.transform(Math.cos(a),-Math.sin(a)*.16,0,1,96-96*Math.cos(a),Math.sin(a)*.16*96);const q=page(c,2016,26,o.blank?()=>0:pr16(t));if(turn>0){c.fillStyle=`rgba(29,29,60,${.35*turn})`;c.fillRect(96,60,912,1230)}else tip=q;c.restore()}
 const g=c.createLinearGradient(96,0,170,0);g.addColorStop(0,'rgba(29,29,60,.25)');g.addColorStop(1,'rgba(29,29,60,0)');c.fillStyle=g;c.fillRect(96,60,74,1230);
 const rest=ez(seg(t,7.9,8.6));if(turn===0&&tip)register.p=tip;let p=tip;if(t<5.2)p=tip16(t);else if(!p)p=t<.5?[224,ROW(0)]:t<5.2?[mix(880,1010,out(seg(t,4.9,5.2))),ROW(25)]:t<6.7?[mix(1010,240,ez(seg(t,6.2,6.7))),mix(ROW(25),ROW(0),ez(seg(t,6.2,6.7)))]:[840,ROW(15)];
 if(t>7.9&&!o.only)p=[mix(840,700,rest),mix(ROW(15),1210,rest)];c.globalAlpha=o.fade==null?1:o.fade;pen(c,p[0],p[1],(t>7.9&&!o.only?rest*.5:Math.sin(t*21)*.02));c.restore()}
add('register',11.5,10.4,register);

/* 3 couples */
const grid=(rows,cw,y0,rh)=>{const o=[];rows.forEach((n,r)=>{for(let i=0;i<n;i++)o.push([540+(i-(n-1)/2)*cw,y0+r*rh])});return o};
const G26=grid([6,7,6,7],136,440,215),G16=grid([5,6,5],150,398,168);
const keep=[...Array(26).keys()].filter(i=>RANK[i]<16),gone=[...Array(26).keys()].filter(i=>RANK[i]>=16);
function couples(c,t){bg(c,PAPER);const Y0=3.1,ST=.52,{i:yi}=yearAt(t,Y0,ST),sp=ez(seg(t,8.7,10.4)),s=1.25,sc=s;head(c,YEARS[yi],RATE[yi]);
 for(let i=0;i<26;i++){const[gx,gy]=G26[i],d=(i/7|0)*.13+(i%3)*.05,k=ez(seg(t,.1+d,1.9+d)),f=solid(RANK[i],t,Y0,ST),walk=(1-k)*Math.sin(t*13+i)*.09,bob=(k>0&&k<1?Math.abs(Math.sin(t*13+i))*7:0);
  let wx=mix(gx-1060,gx-29,k),mx=mix(gx+1060,gx+29,k),wy=gy,my=gy;const jump=Math.sin(seg(t,1.9+d,2.3+d)*Math.PI)*16;
  if(sp>0){const ki=keep.indexOf(i);if(ki>=0){const[a,b]=G16[ki];wx=mix(wx,a-29,sp);mx=mix(mx,a+29,sp);wy=my=mix(gy,b,sp)}else{const q=gone.indexOf(i),X=q%5,Y=q/5|0;wx=mix(wx,112+X*82,sp);mx=mix(mx,640+X*82,sp);wy=my=mix(gy,1040+Y*160,sp)}}
  person(c,1,wx,wy-bob-jump,sc,f,1,walk);person(c,0,mx,my-bob-jump,sc,f,1,-walk)}
 const l=ez(seg(t,10,10.7));if(l>0){c.globalAlpha=l;c.fillStyle=INK;c.fillRect(72,800,936,2);c.globalAlpha=1;txt(c,'Outlines: the 10 marriages no longer happening',72,852,{size:32,w:700,al:l});
  txt(c,'Women',72,1262,{size:28,w:800,al:l});txt(c,'Men',600,1262,{size:28,w:800,al:l})}}
add('couples',13.5,11.8,couples);

/* 4 rings */
const GR=grid([5,5,6,5,5],174,345,196);
function ringPair(c,x,y,d,r,on){const A=[x-d,y],B=[x+d,y];if(on<1){c.globalAlpha=1-on;c.strokeStyle=CREAM;c.lineWidth=2.5;for(const p of[A,B]){c.beginPath();c.arc(...p,r+6,0,TAU);c.moveTo(p[0]+r-6,p[1]);c.arc(...p,r-6,0,TAU);c.stroke()}c.globalAlpha=1}
 if(on>0){c.globalAlpha=on;const arc=(p,a,b,q)=>{for(const[w,col,o]of[[16,q?'#C77A12':'#D98A1E',0],[11,q?GOLD:SUN,0],[3,'#FFF3CF',-2]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(...p,r+o,a,b);c.stroke()}};c.lineCap='butt';arc(A,0,TAU,1);arc(B,0,TAU,0);if(d<r){const a=Math.acos(d/r);arc(A,-a-.42,-a+.42,1)}c.globalAlpha=1}}
function rings(c,t){bg(c,INDIGO);const sec=t>5,u=sec?t-5:t,o=out(seg(t,4.3,5));head(c,sec?2025:2016,sec?16:26,'#fff');
 GR.forEach(([x,y],i)=>{const d=i*.055,k=ez(seg(u,.1+d,1.1+d)),off=RANK[i]>=16&&sec,r=36,far=mix(620,off?42:22,k),a=sec?1:1-o;c.save();c.globalAlpha=1;if(!sec&&o>0){c.translate(0,-o*1300*(.8+.02*i))}ringPair(c,x,y,far,r,off?1-ez(seg(u,1.6,2.4)):1);if(!off){const f=seg(u,1.05+d,1.5+d);sparkle(c,x,y-30,44*Math.sin(f*Math.PI),1)}c.restore()});
 if(sec)txt(c,'10 pairs never link up',540,1290,{size:40,w:800,a:'center',fill:'#fff',al:ez(seg(u,2,2.6))})}
add('rings',10.5,9,rings);

/* 5 knot: each rope is 26 strands, one per marriage */
const crom=(p,n)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(i-1,0)],b=p[i],d=p[i+1],e=p[Math.min(i+2,p.length-1)];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o};
const half=[[-760,-104],[-520,-104],[-330,-104],[-180,-112],[0,-172],[130,-238],[262,-215],[338,-115],[356,0]];
const LOOP=crom([...half,...half.slice(0,-1).reverse().map(([x,y])=>[x,-y])],14);
const NOR=LOOP.map((p,i)=>{const a=LOOP[Math.max(i-1,0)],b=LOOP[Math.min(i+1,LOOP.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[-dy/l,dx/l]});
const OV=LOOP.map((p,i)=>i).filter(i=>LOOP[i][0]<165&&LOOP[i][0]>-240);
function rope(c,m,col,cols,prog,vis,wid,a,b,g){const N=LOOP.length-1,e=Math.min(b,N*prog);if(e<=a)return;const pt=(i,d)=>[540+m*(LOOP[i][0]*g+NOR[i][0]*d),730+LOOP[i][1]*g+NOR[i][1]*d];
 c.lineCap='butt';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=wid*3.5+13;c.beginPath();const tr=a?7:0;for(let i=a+tr;i<=e-tr;i++)c.lineTo(...pt(i,0));c.stroke();
 let q=0;const tot=vis.reduce((x,y)=>x+y,0);for(let j=0;j<26;j++){const v=vis[j];if(v<=0)continue;const d=(q+v/2-tot/2)*3.5;q+=v;c.strokeStyle=cols[j%cols.length];c.lineWidth=2.5;c.beginPath();const end=v<1?a+(e-a):e;c.globalAlpha=v;for(let i=a;i<=end;i++)c.lineTo(...pt(i,d));c.stroke();c.globalAlpha=1}}
function knot(c,t){bg(c,PAPER);const Y0=4,ST=.55,{i:yi}=yearAt(t,Y0,ST);head(c,YEARS[yi],RATE[yi]);const p=ez(seg(t,.2,2.1)),q=ez(seg(t,1.3,3.2)),g=mix(1.12,.98,back(seg(t,3.2,3.8)));
 const vis=RANK.map(r=>solid(r,t,Y0,ST)),tot=vis.reduce((a,b)=>a+b,0),N=LOOP.length-1;const PK=['#FF6B8A','#FF8FA6','#F04E72'],BL=['#5BA8FF','#86C0FF','#3B8DEB'];
 rope(c,-1,PAPER,BL,q,vis,tot,0,N,g);rope(c,1,PAPER,PK,p,vis,tot,0,N,g);
 const mid=OV.filter(i=>i<N/2),mi2=OV.filter(i=>i>N/2);rope(c,-1,PAPER,BL,q,vis,tot,mid[0],mid[mid.length-1],g);rope(c,-1,PAPER,BL,q,vis,tot,mi2[0],mi2[mi2.length-1],g);
 const l=ez(seg(t,2.6,3.3));txt(c,'One strand per marriage, on each side of the knot',540,1165,{size:32,w:700,a:'center',al:l});txt(c,'The knot holds, with 10 fewer strands',540,1212,{size:32,w:700,a:'center',al:ez(seg(t,9.2,9.9))})}
add('knot',12.5,11,knot);

/* 6 bouquet */
const ROSE=[['#FF6B8A','#F2557A','#DE3F66','#FF8FA6'],['#FF8FA6','#FF7A95','#EE5B7D','#FFB3C2'],['#FFC2CD','#FFA9B9','#F78CA2','#FFDDE3'],['#F2557A','#DE3F66','#C22F55','#FF7A95']];
function rose(c,x,y,r,pal,on,seed){c.save();c.translate(x,y);c.rotate(seed*1.7);
 const petals=(n,R,s,off,f)=>{for(let i=0;i<n;i++){const a=off+i*TAU/n;c.beginPath();c.ellipse(Math.cos(a)*R,Math.sin(a)*R,s*.86,s,a,0,TAU);f(i)}};
 if(on<1){c.save();c.globalAlpha=1-on;c.strokeStyle='#E04A6C';c.lineWidth=2;c.beginPath();for(let a=0;a<=TAU+.02;a+=.05){const q=r*(.93+.07*Math.cos(a*5));c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.stroke();c.beginPath();for(let a=0;a<TAU*2.6;a+=.12){const q=r*.72*a/(TAU*2.6);c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.stroke();c.restore()}
 if(on>0){c.globalAlpha=on;c.scale(.6+.4*on,.6+.4*on);const edge=c.lineWidth=1.8;c.strokeStyle=pal[3];petals(5,r*.5,r*.52,0,i=>{c.fillStyle=pal[i%2];c.fill();c.stroke()});petals(5,r*.34,r*.4,.6,i=>{c.fillStyle=i%2?pal[1]:pal[0];c.fill();c.stroke()});petals(4,r*.18,r*.29,.2,i=>{c.fillStyle=i%2?pal[2]:pal[1];c.fill();c.stroke()});c.fillStyle=pal[2];c.beginPath();c.arc(0,0,r*.2,0,TAU);c.fill();c.lineWidth=2.4;c.beginPath();for(let a=0;a<TAU*1.6;a+=.2){const q=r*.17*a/(TAU*1.6);c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.stroke()}c.restore()}
const GA=2.39996,BQ=Array.from({length:26},(_,i)=>{const R=66*Math.sqrt(i+.35),a=i*GA+.4;return[540+R*Math.cos(a)*1.08,585+R*Math.sin(a)*.92]});
function bouquet(c,t){bg(c,'#FFE9E4');const fall=i=>4.6+(gone.indexOf(i))*.24;let left=26;gone.forEach(i=>{if(t>fall(i))left--});head(c,left===26?2016:left===16?2025:'2016 → 2025',left);
 const sw=Math.sin(t*1.1)*.012;c.save();c.translate(540,1240);c.rotate(sw);c.translate(-540,-1240);const b=k=>back(seg(t,.2+k*.05,.9+k*.05));
 const lv=out(seg(t,0,1));for(let i=0;i<17;i++){const a=i/17*TAU+.1,R=(330+(i%3)*24)*lv;c.save();c.translate(540+Math.cos(a)*R*1.04,585+Math.sin(a)*R*.94);c.rotate(a);c.fillStyle=['#4C8A5E','#6BA877','#3B7450'][i%3];c.beginPath();c.moveTo(-95,0);c.quadraticCurveTo(-25,-44,55,0);c.quadraticCurveTo(-25,44,-95,0);c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.moveTo(-60,0);c.lineTo(40,0);c.stroke();c.restore()}
 c.strokeStyle='#3B7450';c.lineWidth=9;c.lineCap='round';for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(540+i*22,900);c.quadraticCurveTo(540+i*3,1080,540-i*15,1225);c.stroke()}
 const P=(f,p)=>{c.fillStyle=f;c.beginPath();c.moveTo(...p[0]);p.slice(1).forEach(q=>q.length>2?c.quadraticCurveTo(...q):c.lineTo(...q));c.closePath();c.fill()};
 P('#5D61D0',[[225,700],[540,960,855,700],[590,1090],[490,1090]]);
 BQ.map((p,i)=>i).sort((a,q)=>BQ[q][1]*0+q-a).forEach(i=>{const[x,y]=BQ[i],g=b(i);if(g>0)rose(c,x,y,74*g,ROSE[i%4],RANK[i]>=16?1-ez(seg(t,fall(i),fall(i)+.5)):1,i)});
 P(INDIGO,[[205,735],[330,940,590,1010],[596,1096],[484,1096]]);P('#9A9DF6',[[875,735],[750,940,520,1000],[484,1096],[596,1096]]);
 c.fillStyle=CREAM;c.beginPath();c.roundRect(474,1068,132,40,8);c.fill();for(const m of[-1,1]){c.save();c.translate(540,1088);c.scale(m,1);c.fillStyle=CREAM;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(50,-80,150,-60,110,0);c.bezierCurveTo(90,30,40,20,0,0);c.fill();c.beginPath();c.moveTo(4,6);c.lineTo(92,150);c.lineTo(66,146);c.lineTo(50,166);c.closePath();c.fill();c.strokeStyle='#E8D9CB';c.lineWidth=3;c.beginPath();c.moveTo(12,-6);c.quadraticCurveTo(60,-34,92,-18);c.stroke();c.restore()}
 c.fillStyle='#E8D9CB';c.beginPath();c.roundRect(518,1062,44,52,12);c.fill();c.restore();
 gone.forEach((i,q)=>{const r=RNG(i+40);for(let k=0;k<6;k++){const d=fall(i)+k*.09,u=t-d;if(u<0)continue;const[x,y]=BQ[i],v=150+r()*90,land=1262+r()*46,yy=Math.min(land,y+v*u+60*u*u),st=yy>=land?1:0,xx=x+(r()-.5)*260*Math.min(u,2.4)/2.4+(st?0:Math.sin(u*3+k)*16);c.save();c.translate(xx,yy);c.rotate(st?k:u*1.6+k);c.scale(1,st?.55:.6+.4*Math.cos(u*4+k));c.fillStyle=ROSE[i%4][k%3];c.beginPath();c.moveTo(0,-20);c.quadraticCurveTo(24,-8,8,18);c.quadraticCurveTo(-16,20,-18,0);c.quadraticCurveTo(-14,-16,0,-20);c.fill();c.restore()}})}
add('bouquet',11.5,9.2,bouquet);

/* 7 veil */
function veilScene(c,t){bg(c,NIGHT);const l=ez(seg(t,2.2,5.6));const G=G26;head(c,2025,16,'#fff');G.forEach(([x,y],i)=>{const f=RANK[i]<16?1:0;person(c,1,x-29,y,1.25,f);person(c,0,x+29,y,1.25,f)});
 txt(c,'For every 26 in 2016, now there are 16',540,1262,{size:40,w:800,a:'center',fill:'#fff'});
 veil(c,l,t,1,()=>{head(c,2016,26,NIGHT);G.forEach(([x,y])=>{person(c,1,x-29,y,1.25,1,.5);person(c,0,x+29,y,1.25,1,.5)})})}
add('veil',9,4.1,veilScene);

/* 8 bells */
const GB=grid([6,7,6,7],140,420,232);
function bell(c,x,top,y,a,on,ring,i){c.save();c.translate(x,top);const L=y-top;c.rotate(a);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,L-50);c.stroke();c.translate(0,L-50);c.rotate(a*(top-y)/-60);c.translate(0,50);
 const B=new Path2D('M0,-50 C26,-50 30,-26 32,0 C34,18 42,26 50,34 L-50,34 C-42,26 -34,18 -32,0 C-30,-26 -26,-50 0,-50Z');
 if(on){c.fillStyle='#B96A08';c.beginPath();c.arc(-a*(L/8),40,11,0,TAU);c.fill();c.fillStyle=SUN;c.fill(B);c.save();c.clip(B);c.fillStyle=GOLD;c.fillRect(8,-60,60,110);c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-15,-14,5,20,.15,0,TAU);c.fill();c.restore();c.fillStyle='#D98A1E';c.beginPath();c.roundRect(-53,29,106,9,5);c.fill();
  c.fillStyle='#fff';for(const m of[-1,1]){c.beginPath();c.moveTo(0,-52);c.quadraticCurveTo(m*30,-82,m*34,-54);c.quadraticCurveTo(m*30,-34,0,-52);c.fill()}c.beginPath();c.arc(0,-53,6,0,TAU);c.fill()}
 else{c.strokeStyle='#fff';c.lineWidth=2.2;c.stroke(B);c.beginPath();c.arc(0,43,9,0,Math.PI);c.stroke()}c.restore();
 if(on&&ring>0)for(const m of[-1,1])for(let k=0;k<2;k++){c.strokeStyle='#fff';c.globalAlpha=ring*(.9-k*.35);c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(x,y+6,58+k*14,m>0?-.45:Math.PI-.45,m>0?.45:Math.PI+.45);c.stroke()}c.globalAlpha=1}
function bells(c,t){bg(c,PINK);const s=t>4.5;GB.forEach(([x,y],i)=>{const off=s&&RANK[i]>=16,amp=off?.12*Math.exp(-(t-4.5)*1.6):.13,w=Math.sin(t*5.2+i*1.3);bell(c,x,-60,y,w*amp*(110/(y+60)),!off,off?0:Math.max(0,Math.abs(w)-.35)*1.4,i)});
 c.fillStyle=PINK;c.globalAlpha=.94;c.fillRect(0,0,W,226);c.globalAlpha=1;head(c,s?2025:2016,s?16:26,'#fff');if(s)txt(c,'16 still ring, 10 have gone quiet',540,1290,{size:40,w:800,a:'center',fill:'#fff',al:ez(seg(t,5,5.6))})}
add('bells',9,7.1,bells);

/* 9 bunting */
function flags(c,t){bg(c,BLUE);const s=t>4,u=t-4;head(c,s?2025:2016,s?16:26,'#fff');let o=0;const rows=[[8,300,120],[9,560,130],[9,1000,120]];rows.forEach(([n,y,sag],r)=>{const b=o;bunting(c,{x0:-20,y0:y-r%2*30,x1:1100,y1:y-(1-r%2)*30,sag,n,pad:.05,w:98,h:128,drop:back(seg(t,.1+r*.2,1+r*.2)),col:i=>[PINK,SUN,CREAM,INDIGO][(i+b)%4],on:i=>s&&RANK[i+b]>=16?1-ez(seg(u,.2+(RANK[i+b]-16)*.13,.7+(RANK[i+b]-16)*.13)):1},t);o+=n});
 txt(c,'Mr & Mrs',540,935,{size:150,w:800,a:'center',fill:'#fff',ls:-6,al:ez(seg(t,.8,1.4))})}
add('bunting',9,7.4,flags);

/* end card = Tim's base post */
function endcard(c,t){bg(c,PAPER);const f=(a,b)=>ez(seg(t,a,b));c.font=font(24,800);const tw=c.measureText('Marriages & divorces').width;c.fillStyle=INDIGO;c.beginPath();c.roundRect(72,64,tw+40,52,4);c.fill();txt(c,'Marriages & divorces',92,99,{w:800,fill:'#fff'});txt(c,'South Africa · 2025',1008,98,{size:22,w:700,a:'right'});
 c.font=font(60,500);c.letterSpacing='-1.8px';const a1='Marriage is getting rarer: ',w1=c.measureText(a1).width;c.font=font(60,800);const w2=c.measureText('fewer ').width;c.letterSpacing='0px';txt(c,a1,72,205,{size:60,w:500,ls:-1.8});txt(c,'38%',72+w1,205,{size:60,w:800,ls:-1.8});txt(c,'fewer',72,270,{size:60,w:800,ls:-1.8});txt(c,'per person than in 2016',72+w2,270,{size:60,w:500,ls:-1.8});
 txt(c,'Marriages registered per 10,000 people (crude marriage rate)',72,330,{size:26,w:500});
 const blk=(y,yr,n,note,d)=>{txt(c,yr,72,y,{size:48,w:800,ls:-1});txt(c,String(n),208,y,{size:40,w:800});txt(c,note,264,y,{size:28,w:600});for(let i=0;i<26;i++){const x=106+(i%13)*71,fy=y+94+(i/13|0)*86,k=out(seg(t,d+i*.02,d+.4+i*.02)),on=i<n?1:0;person(c,1,x-15,fy,.6*k,on);person(c,0,x+15,fy,.6*k,on)}};
 blk(420,'2016',26,'marriages',.1);blk(690,'2025',16,'marriages (outlines: the 10 no longer happening)',.7);
 c.fillStyle=INK;c.fillRect(72,915,936,2);[['−30%','fewer marriages'],['+12%','more people'],['−38%','marriages per person']].forEach(([v,l],i)=>{const al=f(1.4+i*.2,1.9+i*.2);txt(c,v,72+i*312,1000,{size:60,w:800,al,ls:-1});txt(c,l,72+i*312,1042,{size:26,w:700,al})});
 txt(c,'Counting only adults (18+) gives a similar drop: −40%',72,1120,{size:26,w:600,al:f(2.1,2.6)});
 c.fillStyle=INDIGO;c.fillRect(72,1226,936,3);txt(c,'Source: Stats SA, Marriages and Divorces 2025 (P0307), Fig 1.',72,1262,{size:20});txt(c,'Crude rate 2.6 (2016) and 1.6 (2025) per 1,000 people.',72,1290,{size:20});
 const lx=964,ly=1242;c.strokeStyle=c.fillStyle='#000';c.lineWidth=1;c.beginPath();c.roundRect(lx,ly,42,42,2);c.moveTo(lx+21,ly);c.lineTo(lx+21,ly+42);c.moveTo(lx,ly+21);c.lineTo(lx+42,ly+21);c.stroke();c.beginPath();c.roundRect(lx+21,ly,21,21,[0,2,0,0]);c.fill();txt(c,'frittle',lx+21,ly+62,{size:18,w:700,a:'center'})}
// rough cut: veil lifts on the proposal, the register slides up, its page becomes the floor, the years roll, the post lands
function cut(c,t){if(t<7.4){proposal(c,Math.max(0,t-1));if(t<2.8)veil(c,ez(seg(t,.5,2.8)),t,.96);if(t>6.6){c.save();c.translate(0,H*(1-ez(seg(t,6.6,7.4))));register(c,0,{only:1});c.restore()}}
 else if(t<13){const k=ez(seg(t,12,13));bg(c,CREAM);c.save();c.translate(540,675);c.scale(1+k*.5,1+k*.5);c.translate(-540,-675);register(c,t-7.4,{only:1});c.restore();if(k>0){c.save();c.globalAlpha=k;c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.restore();head(c,2016,26,INK,k)}}
 else if(t<25.4){couples(c,t-13);const k=ez(seg(t,24.7,25.4));if(k>0){c.save();c.beginPath();c.rect(0,H*(1-k),W,H);c.clip();endcard(c,0);c.restore()}}
 else endcard(c,t-25.4)}
S.unshift({id:'cut',dur:31,poster:5.9,draw:cut});

/* ---------- version 2: veil > register > signatures become people > ten fade and separate ---------- */
const NP=170,NHEAD=44;
const lens=p=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return L};
const resample=(p,n)=>{const L=lens(p),T=L[L.length-1],o=[];let j=0;for(let i=0;i<n;i++){const d=T*i/(n-1);while(j<p.length-2&&L[j+1]<d)j++;const k=(d-L[j])/((L[j+1]-L[j])||1);o.push([mix(p[j][0],p[j+1][0],k),mix(p[j][1],p[j+1][1],k)])}return o};
const bodyPts=d=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const T=e.getTotalLength(),o=[];for(let i=0;i<NP-NHEAD;i++){const q=e.getPointAtLength(T*i/(NP-NHEAD-1));o.push([q.x,q.y])}return o};
let FIGP=null;const figPts=()=>FIGP||(FIGP=[MAN_D,WOMAN_D].map(d=>[...Array.from({length:NHEAD},(_,i)=>{const a=Math.PI/2+i/(NHEAD-1)*TAU;return[Math.cos(a)*10,10.5+Math.sin(a)*10]}),...bodyPts(d)]));
let SR=null;const sigPts=()=>SR||(SR=SIG.slice(0,52).map(p=>resample(p,NP)));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,k)=>{const A=hex(a),B=hex(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],k))).join()})`};
const FS=1.24,FO=25*FS,CX=i=>540+(i%13-6)*67.6,FY=i=>444+((i/13|0)*2+i%13%2)*228; // rows of 7 and 6 that zip into the post's rows of 13
// signature i (0..51) turning into its person; k 0..1
function morph(c,i,k){const w=i%2===0,m=i>>1,sg=sigPts()[i],fp=figPts()[w?1:0],r=-.018,sx=w?224:604,sy=ROW(m),tx=CX(m)+(w?-FO:FO),ty=FY(m)-98*FS;
 const scr=(x,y)=>{const X=x-540,Y=y-675;return[540+X*Math.cos(r)-Y*Math.sin(r),675+X*Math.sin(r)+Y*Math.cos(r)]};
 const mv=ez(k),sh=ez(seg(k,.12,.95)),lift=-Math.sin(mv*Math.PI)*60;c.strokeStyle=mixc(w?'#D93F63':'#2C79D4',w?PINK:BLUE,mv);c.lineWidth=2.6;c.lineCap=c.lineJoin='round';
 // the word travels as a whole, then its line bends into the figure
 const w0=sg.reduce((a,p)=>Math.max(a,p[0]),0)/2,A=scr(sx+w0,sy-6),B=[tx,ty+49*FS],C=[mix(A[0],B[0],mv),mix(A[1],B[1],mv)+lift];
 c.beginPath();for(let j=0;j<NP;j++){const a=[sg[j][0]-w0,sg[j][1]+6],b=[fp[j][0]*FS,(fp[j][1]-49)*FS],x=C[0]+mix(a[0],b[0],sh),y=C[1]+mix(a[1],b[1],sh);c[j===0||(j===NHEAD&&sh>.55)?'moveTo':'lineTo'](x,y)}c.stroke();
 const f=ez(seg(k,.8,1));if(f>0)person(c,w?1:0,tx,FY(m)+0,FS,1,f)}
function runs(c,x,y,size,parts,al=1,ls=-1.8){for(const[s,w]of parts){c.font=font(size,w);c.letterSpacing=ls+'px';const m=c.measureText(s).width;c.letterSpacing='0px';txt(c,s,x,y,{size,w,ls,al});x+=m}return x}
// the finished post (series-final/01-marriage-rarer.png), measured from the original
const P={x:i=>106+(i%13)*71,o:15,s:.6,y16:i=>523.9+(i/13|0)*86,y25:i=>801.9+(i/13|0)*86};
function shell(c,al){if(al<=0)return;c.save();c.globalAlpha*=al;c.font=font(24,800);c.fillStyle=INDIGO;c.beginPath();c.roundRect(72,73,285.4,52,4);c.fill();txt(c,'Marriages & divorces',92,108,{w:800,fill:'#fff'});txt(c,'South Africa · 2025',1008,107,{size:22,w:700,a:'right'});
 c.fillStyle=INDIGO;c.fillRect(72,1207,936,3);txt(c,'Sources: Stats SA, Marriages and Divorces 2025 (P0307), Fig 1; population: P0302 (2025).',72,1259,{size:20});txt(c,'Crude rate 2.6 (2016) and 1.6 (2025) per 1,000 people.',72,1287,{size:20});
 const lx=959.755,ly=1226.755,q=43.49;c.strokeStyle=c.fillStyle='#000';c.lineWidth=1;c.beginPath();c.roundRect(lx,ly,q,q,2);c.moveTo(lx+q/2,ly);c.lineTo(lx+q/2,ly+q);c.moveTo(lx,ly+q/2);c.lineTo(lx+q,ly+q/2);c.stroke();c.beginPath();c.roundRect(lx+q/2,ly,q/2,q/2,[0,2,0,0]);c.fill();txt(c,'frittle',981.5,1292,{size:18,w:700,a:'center',ls:.36});c.restore()}
const T={sign:3.0,zoom:8.3,morph:8.7,out:13.4,down:15.8,shade:18.4,end:21.2,stat:[22.4,23.4,24.6],adult:25.4};
function story(c,t){
 const z=ez(seg(t,T.zoom,T.zoom+1.3));
 if(z<1){c.save();c.translate(540,675);c.scale(1+z*.75,1+z*.75);c.translate(-540,-675);register(c,Math.min(t-T.sign,5.15),{only:1,blank:t>=T.morph-.4,fade:1-ez(seg(t,T.zoom,T.zoom+.8))});c.restore();c.save();c.globalAlpha=ez(seg(t,T.zoom+.35,T.zoom+1.3));bg(c,PAPER);c.restore()}else bg(c,PAPER);
 if(t<4){const l=ez(seg(t,.9,3.1));veil(c,l,t,.97);c.save();c.translate(0,-l*1150);txt(c,'Marriage in',540,640,{size:112,w:500,a:'center',ls:-4});txt(c,'South Africa',540,760,{size:112,w:800,a:'center',ls:-4});txt(c,'2016 to 2025',540,840,{size:40,w:700,a:'center'});c.restore()}
 if(t<T.morph-.4)return;
 // o: camera pulls back from the 2016 couples to the whole post
 const o=ez(seg(t,T.out,T.out+1.9)),a=ez(seg(t,10.3,11.2)),h2=ez(seg(t,T.end+.45,T.end+1)),h1=ez(seg(t,T.out+1.2,T.out+1.9))*(1-ez(seg(t,T.end,T.end+.45)));
 c.save();const zz=mix(1.55,1,o);c.translate(540,600);c.scale(zz,zz);c.translate(-540,-600);shell(c,ez(seg(o,.6,1)));
 if(h1>0){runs(c,72,220,60,[['For every ',500],['10,000 people',800],[',',500]],h1);runs(c,72,284.8,60,[['how many marriages a year?',500]],h1)}
 txt(c,'Marriages registered per 10,000 people (crude marriage rate), South Africa',72,345,{size:26,w:500,al:ez(seg(o,.8,1))});c.restore();
 if(h2>0){runs(c,72,220,60,[['Marriage is getting rarer: ',500],['38%',800]],h2);runs(c,72,284.8,60,[['fewer',800],[' per person than in 2016',500]],h2)}
 const row=(y,yr,n,rest,al,al2)=>{txt(c,yr,0,y,{size:48,w:800,al});runs(c,130,y,40,[[n,800]],al2,0);c.font=font(40,800);const w=c.measureText(n).width;c.font=font(28,600);const sp=c.measureText(' ').width;txt(c,rest,130+w+sp,y,{size:28,w:600,al:al2})};
 if(a>0){const k=mix(2.3,1,o);c.save();c.translate(72,mix(158,433.1,o));c.scale(k,k);row(0,'2016','26','marriages',a,a);c.restore();txt(c,'for every 10,000 people',74,214,{size:32,w:600,al:a*(1-ez(seg(t,T.out-.35,T.out)))})}
 const st=i=>T.morph+(i>>1)*.045+(i%2)*.06,D=1.75;
 for(let i=0;i<52;i++){const k=t<T.morph?0:seg(t,st(i),st(i)+D),w=i%2===0,m=i>>1,q=w?-1:1;if(k<1){morph(c,i,k);continue}
  const pop=Math.sin(seg(t,st(i)+D,st(i)+D+.3)*Math.PI)*8;person(c,w?1:0,mix(CX(m),P.x(m),o)+q*mix(FO,P.o,o),mix(FY(m)-pop,P.y16(m),o),mix(FS,P.s,o),1)}
 // the same 26 couples step down into 2025, then the last ten shade out
 if(t>T.down){person.lw=1.2;for(let i=0;i<52;i++){const w=i%2===0,m=i>>1,q=w?-1:1,d=(1-(m/13|0))*.35+(m%13)*.045,k=ez(seg(t,T.down+d,T.down+d+1.25));if(k<=0)continue;
   const j=25-m,f=m<16?1:1-ez(seg(t,T.shade+j*.17,T.shade+j*.17+.9)),hop=Math.sin(k*Math.PI)*.06;person(c,w?1:0,P.x(m)+q*P.o,mix(P.y16(m),P.y25(m),k),P.s*(1+hop),f)}person.lw=0;
  c.save();c.translate(72,711.1);const b=ez(seg(t,T.end-.45,T.end-.05));row(0,'2025','16','marriages (outlines: the 10 no longer happening)',ez(seg(t,T.down+1.6,T.down+2.1)),b);c.restore()}
 const d=ez(seg(t,T.end+.6,T.end+1.2));if(d>0){c.fillStyle=INK;c.fillRect(72,944.1,936*d,2);[['−30%','fewer marriages'],['+12%','more people'],['−38%','marriages per person']].forEach(([v,s],i)=>{const al=ez(seg(t,T.stat[i],T.stat[i]+.5));txt(c,v,72+i*312,1015.1,{size:56,w:800,al});txt(c,s,72+i*312,1053.1,{size:26,w:700,al})});
  runs(c,72,1120.1,26,[['Counting only adults (18+) gives a similar drop: ',600],['−40%',800],['.',600]],ez(seg(t,T.adult,T.adult+.5)),0)}}
S.unshift({id:'story',dur:28,poster:27.5,draw:story});
// voice-over cuts: [video second, story second] pairs, so each moment lands on the words that describe it
const warp=(w,t)=>{let i=1;while(i<w.length-1&&t>w[i][0])i++;const a=w[i-1],b=w[i];return mix(a[1],b[1],cl((t-a[0])/(b[0]-a[0])))};
const VO=/*VO*/{"heart": {"dur": 38.45, "w": [[0, 0], [3.86, 3.45], [10.09, 8.3], [10.79, 8.75], [14.81, 12.0], [15.21, 13.35], [16.81, 15.6], [19.01, 18.3], [23.32, 20.65], [23.67, 20.7], [24.17, 21.15], [25.25, 21.2], [26.25, 22.2], [27.77, 22.35], [28.37, 22.95], [30.63, 23.35], [31.23, 23.95], [32.77, 24.55], [33.27, 25.1], [33.92, 25.35], [34.52, 25.95], [38.45, 28]]}, "emma": {"dur": 37.76, "w": [[0, 0], [3.89, 3.45], [9.69, 8.3], [10.39, 8.75], [14.1, 12.0], [14.5, 13.35], [16.1, 15.6], [18.31, 18.3], [22.53, 20.65], [22.88, 20.7], [23.38, 21.15], [24.44, 21.2], [25.44, 22.2], [26.81, 22.35], [27.41, 22.95], [29.85, 23.35], [30.45, 23.95], [32.01, 24.55], [32.51, 25.1], [33.16, 25.35], [33.76, 25.95], [37.76, 28]]}}/*VO*/;for(const v in VO)S.unshift({id:'vo-'+v,dur:VO[v].dur,poster:VO[v].dur-.5,draw:(c,t)=>story(c,warp(VO[v].w,t))});
const rest=window.scene;window.scene=id=>id==='story'?S.find(s=>s.id==='vo-heart'):rest(id)})();
