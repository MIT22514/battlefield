// The battle report: one upright picture, 1080 by 1440. Three moods: win (sunset), fall (blood moon), stand (cold dawn). Everything is drawn here, no picture is loaded.
import {ride,fallen} from './figure.js?v=d2468939';
export const W0=1080,H0=1440;
const MOOD={
  win:{sky:['#0d0504','#2c0a06','#7a1f0c','#d9641d','#f6a43a'],disc:['#fffbe6','#ffe39a','#ffb948'],glow:'255,170,60',far:['#7d2a10','#4a1509','#220a06'],ink:'#0b0504',lit:'#ff9a3c',flag:'#c22a17',num:['#fffdf0','#ffe48c','#e09a22','#8f4d0c','#ffd766'],edge:'#3a1504',bits:'255,196,92'},
  fall:{sky:['#040405','#0d0a0d','#220a0d','#4b0d10','#7d1714'],disc:['#c8372a','#97201b','#5e1012'],glow:'190,30,24',far:['#3a0d10','#220a0d','#110709'],ink:'#050304',lit:'#c23226',flag:'#7f1512',num:['#ffd9cf','#f2573f','#c4170f','#5f0605','#e23a26'],edge:'#1a0303',bits:'190,176,170'},
  stand:{sky:['#05080f','#0b1626','#1c3450','#4d6f8d','#a9c0c9'],disc:['#ffffff','#e6f1f4','#b9d2db'],glow:'170,205,225',far:['#34526b','#1e3448','#0f1c2a'],ink:'#04070c',lit:'#a8d0e6',flag:'#b0261b',num:['#ffffff','#e3eff6','#93b0c4','#48637a','#d3e6f0'],edge:'#07101a',bits:'225,238,245'}};
const seeded=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sheet=(w=W0,h=H0)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const SUN=[540,486,318],GROUND=884;
function ridge(g,r,y,h,color,rough){g.fillStyle=color;g.beginPath();g.moveTo(0,GROUND+60);const a=r()*9,b=r()*9;for(let x=0;x<=W0;x+=6)g.lineTo(x,y-h*(.5+.32*Math.sin(x/170+a)+.18*Math.sin(x/61+b)+rough*Math.sin(x/17+a*b)));g.lineTo(W0,GROUND+60);g.fill()}
function army(g,r,y,size,n,color,flag){for(let i=0;i<n;i++){const x=(i+r()*.8)*W0/n,s=size*(.85+r()*.3),b=y+r()*size*.25;g.fillStyle=g.strokeStyle=color;g.beginPath();g.arc(x,b-s,s*.2,0,7);g.fill();g.beginPath();g.moveTo(x-s*.3,b-s*1.1);g.lineTo(x,b-s*1.45);g.lineTo(x+s*.3,b-s*1.1);g.fill();g.beginPath();g.moveTo(x-s*.34,b-s*.78);g.lineTo(x+s*.34,b-s*.78);g.lineTo(x+s*.46,b+s);g.lineTo(x-s*.46,b+s);g.fill();
  const lean=(r()-.5)*.24,L=s*(1.7+r()*.7),X=x+s*.38;g.lineWidth=Math.max(1,s*.055);g.beginPath();g.moveTo(X,b);g.lineTo(X+lean*L,b-L);g.stroke();if(i%9==4){const F=L*1.55,tx=X+lean*F,ty=b-F;g.beginPath();g.moveTo(X,b);g.lineTo(tx,ty);g.stroke();g.fillStyle=flag;g.beginPath();g.moveTo(tx,ty);g.bezierCurveTo(tx+s*.5,ty-s*.18,tx+s*.8,ty+s*.24,tx+s*1.35,ty);g.lineTo(tx+s*1.2,ty+s*.72);g.bezierCurveTo(tx+s*.8,ty+s*.95,tx+s*.5,ty+s*.5,tx-lean*s,ty+s*.76);g.fill()}
  else{g.beginPath();g.moveTo(X+lean*L-s*.07,b-L);g.lineTo(X+lean*L,b-L-s*.28);g.lineTo(X+lean*L+s*.07,b-L);g.fill()}}}
function scene(g,o,M){const r=seeded(o.seed||7),[X,Y,R]=SUN,own=(o.side=='long')!=(o.mood=='fall'),flag=own?(o.mood=='fall'?'#7f1512':'#c22a17'):o.mood=='fall'?'#2b4a6b':'#2a639c';let f=g.createLinearGradient(0,0,0,GROUND);[0,.24,.5,.8,1].forEach((p,i)=>f.addColorStop(p,M.sky[i]));g.fillStyle=f;g.fillRect(0,0,W0,H0);
  f=g.createRadialGradient(X,Y,R*.6,X,Y,R*2.5);f.addColorStop(0,`rgba(${M.glow},.75)`);f.addColorStop(.35,`rgba(${M.glow},.25)`);f.addColorStop(1,`rgba(${M.glow},0)`);g.fillStyle=f;g.fillRect(0,0,W0,H0);
  f=g.createRadialGradient(X-R*.25,Y-R*.3,R*.1,X,Y,R);M.disc.forEach((c,i)=>f.addColorStop(i/2,c));g.fillStyle=f;g.beginPath();g.arc(X,Y,R,0,7);g.fill();
  // smoke drifting across the disc
  for(let i=0;i<46;i++){const x=r()*W0*1.2-W0*.1,y=300+r()*640,w=120+r()*300,h=w*(.1+r()*.12);g.save();g.translate(x,y);g.scale(1,h/w);const q=g.createRadialGradient(0,0,0,0,0,w),c=i%3?'0,0,0':M.glow,a=(i%3?.2:.11)*(.4+r()*.6);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(-w,-w,2*w,2*w);g.restore()}
  ridge(g,r,GROUND-70,150,M.far[0],.012);army(g,r,GROUND-52,20,74,M.far[0],M.far[0]);ridge(g,r,GROUND-36,70,M.far[1],.02);army(g,r,GROUND-22,34,40,M.far[1],flag);
  f=g.createLinearGradient(0,GROUND-240,0,GROUND+20);f.addColorStop(0,`rgba(${M.glow},0)`);f.addColorStop(1,`rgba(${M.glow},.2)`);g.fillStyle=f;g.fillRect(0,GROUND-240,W0,260);
  army(g,r,GROUND+16,60,19,M.far[2],flag);
  // the rise on which the hero stands
  g.fillStyle=M.ink;g.beginPath();g.moveTo(0,GROUND+40);for(let x=0;x<=W0;x+=8)g.lineTo(x,GROUND+34-58*Math.exp(-(((x-X)/300)**2))+3*Math.sin(x/9)+4*Math.sin(x/31));g.lineTo(W0,H0);g.lineTo(0,H0);g.fill();
  // the hero, with a thin edge of light from the disc behind
  const [c,q]=sheet(),k=o.mood=='fall'?2.35:1.86,at=o.mood=='fall'?[X-10,GROUND-19]:[X-22,GROUND-20],red=(g,c)=>f=>{const z=g.fillStyle;g.fillStyle=c;f();g.fillStyle=z};q.translate(...at);q.scale(k,k);q.fillStyle=M.ink;
  const lit=(g,part)=>{const [d,p]=sheet();p.setTransform(g.getTransform());p.fillStyle=M.ink;part(p,red(p,M.flag));g.save();g.setTransform(1,0,0,1,0,0);g.shadowColor=M.lit;g.shadowBlur=5;g.drawImage(d,0,0);g.shadowBlur=2;g.drawImage(d,0,0);g.restore()};
  (o.mood=='fall'?fallen:ride)(q,o.who,red(q,M.flag),lit);g.save();g.shadowColor=M.lit;g.shadowBlur=9;g.drawImage(c,0,0);g.restore();
  // sparks, or ash
  for(let i=0;i<(o.mood=='fall'?150:120);i++){const x=r()*W0,y=r()*(GROUND+120),z=r()**3*4.4+.7;g.fillStyle=`rgba(${M.bits},${.2+r()*.7})`;g.beginPath();o.mood=='win'?g.ellipse(x,y,z*1.9,z*.6,-.7+r()*.5,0,7):g.ellipse(x,y,z,z*.75,r()*3,0,7);g.fill()}
  // darker towards the edges and under the words
  f=g.createRadialGradient(X,Y+60,420,X,Y+60,1050);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=f;g.fillRect(0,0,W0,H0);
  f=g.createLinearGradient(0,GROUND-30,0,GROUND+110);f.addColorStop(0,'rgba(4,3,4,0)');f.addColorStop(1,'rgba(4,3,4,.93)');g.fillStyle=f;g.fillRect(0,GROUND-30,W0,H0)}
export const art=o=>{const [c,g]=sheet();scene(g,o,MOOD[o.mood]);return c};
export function draw(o){const [c,g]=sheet(),M=MOOD[o.mood],P=60,sans=(w,s)=>`${w} ${s}px "${o.sans}","PingFang SC","Hiragino Sans",sans-serif`,num=s=>`${s}px Anton,"Arial Narrow",Impact,"${o.sans}",sans-serif`,brush=s=>`${s}px ${o.brush}`;
  const fit=(t,font,s,max)=>{g.font=font(s);while(s>16&&g.measureText(t).width>max)g.font=font(s-=1);return s};
  scene(g,o,M);g.textBaseline='alphabetic';
  // the hero's line, written downwards, and the seal with the name
  const t=[...o.line],s=Math.min(150,620/t.length);g.save();g.textAlign='center';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=22;g.fillStyle='#fff6e6';t.forEach((q,i)=>{g.font=brush(s);g.fillText(q,W0-P-s*.5,P+s*(.92+i*.98))});g.restore();
  const n=[...o.name],z=n.length>2?31:40,sy=P+s*(t.length*.98)+26,sw=z+20,sh=n.length*(z+3)+16,sx=W0-P-s*.5-sw/2;g.fillStyle='#b3201a';g.fillRect(sx,sy,sw,sh);g.strokeStyle='#ffe9cf';g.lineWidth=2;g.strokeRect(sx+4,sy+4,sw-8,sh-8);g.fillStyle='#fff1da';g.textAlign='center';n.forEach((q,i)=>{g.font=brush(z);g.fillText(q,sx+sw/2,sy+8+(i+.86)*(z+3))});
  // what was bet
  g.textAlign='left';g.save();g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=14;g.fillStyle='#fff6e6';fit(o.coin,q=>sans(900,q),58,520);g.fillText(o.coin,P,P+50);g.font=sans(900,38);const w=g.measureText(o.bet).width+34;g.restore();g.fillStyle=o.side=='long'?'#c22a17':'#235a94';g.beginPath();g.moveTo(P+12,P+76);g.lineTo(P+w+12,P+76);g.lineTo(P+w,P+132);g.lineTo(P,P+132);g.fill();g.fillStyle='#fff';g.font=sans(900,38);g.fillText(o.bet,P+22,P+118);
  if(o.tag){g.font=sans(700,26);const k=g.measureText(o.tag).width+26;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(P,P+150,k,42);g.fillStyle='#ffe9b8';g.fillText(o.tag,P+13,P+180)}
  // the verdict, and the number
  const y=1160;g.textAlign='center';let size=250;g.font=num(size);const max=W0-2*P-20;while(g.measureText(o.big).width>max)g.font=num(size-=4);const B=g.measureText(o.big),wide=B.width;
  if(o.verdict){g.font=brush(74);const v=g.measureText(o.verdict).width,yy=y-size*.84-34;g.save();g.shadowColor=`rgba(${M.glow},.9)`;g.shadowBlur=26;g.fillStyle='#fff3da';g.fillText(o.verdict,W0/2,yy);g.restore();for(const d of[-1,1]){const a=W0/2+d*(v/2+30),q=g.createLinearGradient(a,0,a+d*230,0);q.addColorStop(0,`rgba(${M.glow},.95)`);q.addColorStop(1,`rgba(${M.glow},0)`);g.fillStyle=q;g.fillRect(Math.min(a,a+d*230),yy-28,230,4)}}
  g.font=num(size);const f=g.createLinearGradient(0,y-size*.86,0,y+6);[0,.32,.56,.6,1].forEach((p,i)=>f.addColorStop(p,M.num[i]));g.lineJoin='round';g.save();g.shadowColor=`rgba(${M.glow},.8)`;g.shadowBlur=46;g.strokeStyle=M.edge;g.lineWidth=14;g.strokeText(o.big,W0/2,y);g.restore();g.fillStyle=f;g.fillText(o.big,W0/2,y);
  g.fillStyle='#f3e7d6';fit(o.sub,q=>sans(700,q),36,W0-2*P);g.fillText(o.sub,W0/2,y+58);
  // three facts
  const Y=1262,R=o.qr?W0-P-164:W0-P,k=(R-P)/o.stats.length;g.fillStyle=`rgba(${M.glow},.35)`;g.fillRect(P,Y-14,W0-2*P,2);o.stats.forEach(([a,b],i)=>{const x=P+k*(i+.5),parts=[b].flat().map((t,j)=>[String(t),j%2]);let z=54;const face=j=>j?sans(900,z*.56):num(z),long=()=>parts.reduce((n,[t,j])=>{g.font=face(j);return n+g.measureText(t).width},0);while(z>24&&long()>k-26)z-=2;let q=x-long()/2;g.textAlign='left';g.fillStyle='#fff';for(const[t,j]of parts){g.font=face(j);g.fillText(t,q,Y+54);q+=g.measureText(t).width}
    g.textAlign='center';g.fillStyle='#bfae9c';fit(a,q=>sans(500,q),25,k-18);g.fillText(a,x,Y+92);if(i){g.fillStyle=`rgba(${M.glow},.35)`;g.fillRect(P+k*i,Y+8,2,82)}});
  if(o.qr){const n=o.qr.length,u=Math.floor(114/n*2)/2,z=n*u,x=W0-P-z-8,y=Y+3;g.fillStyle='#fff6e6';g.fillRect(x-8,y-8,z+16,z+16);g.fillStyle='#120806';o.qr.forEach((r,j)=>r.forEach((v,i)=>v&&g.fillRect(x+i*u,y+j*u,u,u)))}
  g.fillStyle='#94867a';g.textAlign='left';fit(o.foot,q=>sans(500,q),22,620);g.fillText(o.foot,P,H0-34);g.textAlign='right';g.fillStyle='#e9dcc8';fit(o.site||o.title,q=>o.site?sans(700,q):brush(q),o.site?24:34,320);g.fillText(o.site||o.title,W0-P,H0-34);return c}
