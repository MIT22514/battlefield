// The five arms and what stands around them. Everybody looks towards +z, the right hand is at -x.
import * as T from 'three';
import {Kit,loft,lathe,grid,rod,ball,ring,spike,block,cut,front,elbow} from './forge.js?v=9b37b69e';
export {Kit};
const {PI,sin,cos,max,min,abs}=Math;
const both=f=>{for(const s of[-1,1])f(s)};

// a man: feet apart, a pleated coat, arms that really hold something -----------------------------------------
export function man({r=[-.62,1.5,.55],l=[.62,1.5,.5],rh=[-.6,-.7,-.3],lh=[.6,-.7,-.3],foot=[[-.27,.3],[.29,-.26]],armour=true,seat=false,sleeve='cloth',pants='deep',plate='scale',cuff='hide',helm='iron',face='face',skin='skin',hat=null,look=0,wide=1}={}){
  const k=new Kit();
  if(seat)both(s=>k.add('cloth',loft([[s*.16,1.12,0,.24],[s*.5,1.0,.36,.21],[s*.62,.82,.5,.17]],8),pants).add('body',loft([[s*.62,.86,.5,.16],[s*.66,.45,.34,.145],[s*.66,.12,.3,.14],[s*.66,.03,.5,.12,.09],[s*.67,.03,.66,.05]],8),'boot'));
  else [-1,1].forEach((s,i)=>{const[x,z]=foot[i];k.add('cloth',loft([[s*.17,1.12,0,.23],[(s*.17+x)/2+s*.02,.72,z*.5+.12,.2],[x,.38,z*.95,.17]],8),pants).add('body',loft([[x,.5,z*.95,.17],[x,.24,z,.135],[x,.1,z+.02,.14],[x*1.02,.08,z+.2,.12,.09],[x*1.03,.07,z+.33,.05]],8),'boot')});
  k.add('cloth',lathe([[.3,1.42],[.42*wide,1.22],[.5*wide,.98],[.6*wide,seat?.82:.66],[.57*wide,seat?.84:.68],[.3,1]],16,{pleat:.09,folds:8,sz:.86}),'cloth');
  k.add(armour?'body':'cloth',lathe([[.34,1.2],[.41*wide,1.34],[.47*wide,1.62],[.45*wide,1.86],[.3,2.03],[.12,2.08]],14,{sz:.78}),armour?plate:'cloth',0,0,0,0,0,0,1,.42);
  if(armour){for(let i=-1;i<=1;i++)k.add('body',block(.3*wide,.5,.06),plate,i*.3*wide,1.0,.46*wide-abs(i)*.12,-.18,i*.45,0,.32,.4);k.add('body',block(.62*wide,.5,.06),plate,0,1.0,-.42*wide,.18,0,0,.6,.4);
    both(s=>k.add('body',lathe([[.02,.17],[.16,.13],[.25,-.02],[.27,-.2],[.24,-.2]],9,{sz:1}),plate,s*.5*wide,1.9,0,0,0,s*.42,.5,.3).add('cloth',ring(.262,.028,2*PI,12,4),'cloth',s*.58*wide,1.72,0,PI/2,-s*.42))}
  k.add('body',lathe([[.4*wide,1.33],[.455*wide,1.31],[.455*wide,1.2],[.4*wide,1.18]],14,{sz:.84}),'hide').add('body',rod(.1,.1,.06,8),'gold',0,1.255,.385*wide,PI/2);
  k.add('cloth',ring(.2,.095,2*PI,12,6),'cloth',0,2.06,.01,PI/2-.1);
  const arm=(s,h,hint)=>{const a=[s*.47*wide,1.86,0],e=elbow(a,h,.5,hint),m=(t)=>e.map((v,i)=>v+(h[i]-v)*t);k.add('cloth',loft([[...a,.17],[...a.map((v,i)=>(v+e[i])/2),.17],[...e,.145],[...m(.35),.13]],8),sleeve).add('body',loft([[...m(.3),.125],[...m(.62),.12],[...m(.86),.1]],8),cuff).add('body',ball(.115,8),skin,...h)};arm(-1,r,rh);arm(1,l,lh);
  const h=new Kit(),R=.37;h.add('body',front(ball(R,14),R),face);both(s=>h.add('body',ball(.075,6),skin,s*.355,-.03,-.02));
  if(helm)h.add('body',lathe([[.4,.05],[.415,.1],[.4,.2],[.33,.34],[.17,.46],[.07,.5],[.05,.6],[.001,.64]],14),helm).add('body',lathe([[.395,.05],[.47,.02],[.47,.06],[.41,.12]],14),'gold').add('body',lathe([[.4,.1],[.44,-.1],[.55,-.3],[.52,-.31],[.4,-.1]],12,{from:PI*.42,to:PI*1.58}),plate,0,0,0,0,0,0,1,.24)
    .add('cloth',loft([[0,.6,0,.045],[0,.74,-.03,.12],[0,.72,-.22,.13],[0,.5,-.36,.08],[0,.36,-.4,.015]],7),'cloth');
  hat?.(h);return k.join(h,0,2.44,.02,look)}
export const shaft=(k,a,b,r,stuff)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),q=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));k.add('body',rod(r,r,L,6),stuff,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,q.x,q.y,q.z);return[b[0],b[1],b[2],q.x,q.y,q.z]};
const blade=(k,at,n=.62,w=.13)=>{const q=new T.Quaternion().setFromEuler(new T.Euler(...at.slice(3))),u=new T.Vector3(0,1,0).applyQuaternion(q),p=t=>[at[0]+u.x*t,at[1]+u.y*t,at[2]+u.z*t];k.add('body',lathe([[.001,n],[w*.55,n*.62],[w,n*.26],[w*.5,.06],[.055,0],[.055,-.12]],6,{sz:.42}),'steel',...at).add('cloth',lathe([[.05,-.06],[.13,-.16],[.17,-.36],[.12,-.44],[.01,-.4]],8,{pleat:.12,folds:5}),'cloth',...at)};
const arrow=(k,a,b)=>{const at=shaft(k,a,b,.028,'plank');k.add('body',spike(.075,.26,4),'steel',...at)};

export function bolt(){const k=new Kit();k.add('body',rod(.035,.035,1.7,5),'plank',0,0,0,PI/2).add('body',spike(.09,.32,4),'steel',0,0,.98,PI/2);for(let i=0;i<3;i++)k.add('body',block(.02,.26,.4,.004),i?'pale':'#c8412e',sin(i*2.1)*.11,cos(i*2.1)*.11,-.66,0,0,-i*2.1);return k}

export function soldier(){                                                       // a great round shield and a long spear
  const k=man({r:[-.64,1.42,.32],l:[.34,1.5,.62],rh:[-.8,-.4,-.4],lh:[.9,-.5,-.1],foot:[[-.3,-.24],[.27,.3]]});
  blade(k,shaft(k,[-.68,.12,.2],[-.6,3.55,.5],.045,'wood'),.7,.15);
  const s=new Kit();s.add('cloth',lathe([[.001,.17],[.3,.15],[.62,.06],[.78,-.02],[.78,-.06],[.001,.04]],28),'shield');const u=s.parts.cloth[0];for(let i=0;i<u.s.length;i++){const f=v=>.02+.96*(.5+v/1.62);u.u[i*2]=(3+f(u.p[i*3]))/4;u.u[i*2+1]=.5+f(u.p[i*3+2])/4}
  s.add('body',ring(.77,.05,2*PI,28,5),'gold',0,-.03,0,PI/2).add('body',lathe([[.001,.3],[.1,.28],[.19,.2],[.23,.13],[.24,.11]],10),'gold');for(let i=0;i<8;i++)s.add('body',ball(.035,5),'gold',sin(i*PI/4)*.62,.085,cos(i*PI/4)*.62);
  return k.join(s,.3,1.36,.72,.12,1,PI/2-.1)}

export function archer(){                                                        // a wide straw hat, the great bow drawn to the ear
  const body=man({armour:false,helm:null,r:[-.34,1.98,-.12],l:[.02,1.94,1.02],rh:[-1,.12,-.5],lh:[.7,-.6,0],foot:[[-.24,-.42],[.26,.46]],hat:h=>h.add('body',lathe([[.001,.52],[.1,.47],[.38,.26],[.94,.02],[.95,-.03],[.4,.17],[.001,.3]],26),'straw',0,.12,-.02,-.1).add('body',ring(.9,.03,2*PI,18,4),'rope',0,.13,-.02,PI/2-.1).add('cloth',lathe([[.44,.3],[.5,.24],[.46,.2]],16),'cloth',0,.12,-.02,-.1)});
  const k=body;k.add('body',lathe([[.462,.07],[.47,0],[.462,-.07]],14,{sz:.8}),'hide',0,1.66,.0,0,0,.62);
  const B=t=>{const s=Math.sign(t),a=abs(t);return[.02,1.94+s*(.12+a*1.18),1.06-(a<.72?.55*a*a:.285+(a-.72)*.1-(a>.86?(a-.86)*1.2:0)),.055-.028*a,.075-.045*a]},pts=[];for(let i=-6;i<=6;i++)pts.push(i?B(i/6):[.02,1.94,1.08,.06,.08]);k.add('body',loft(pts,6,{step:1}),'dark');k.add('body',loft([[.02,1.76,1.08,.075],[.02,2.12,1.08,.075]],7,{step:1}),'hide');
  const top=B(1),low=B(-1),hand=[-.34,1.98,-.12];both(s=>shaft(k,(s>0?top:low).slice(0,3),hand,.012,'pale'));arrow(k,hand,[.06,1.98,1.42]);both(s=>k.add('body',block(.02,.13,.24,.005),'pale',-.3,1.98+s*.05,.02,0,.2));
  const q=new Kit();q.add('body',lathe([[.001,-.5],[.15,-.5],[.19,.4],[.2,.44],[.15,.42],[.001,.36]],9),'hide').add('body',ring(.195,.03,2*PI,10,4),'gold',0,.4,0,PI/2).add('cloth',ring(.17,.03,2*PI,10,4),'cloth',0,-.2,0,PI/2);for(let i=0;i<5;i++){const x=sin(i*2.4)*.09,z=cos(i*2.4)*.09;q.add('body',rod(.016,.016,.5,4),'plank',x,.6,z);both(s=>q.add('body',block(s>0?.13:.02,.2,s>0?.02:.13,.004),i%2?'pale':'#c8412e',x,.76,z))}
  return k.join(q,-.16,1.62,-.5,0,1,-.12,-.42)}

// a horse: one body from croup to muzzle, bent at the joints, running ---------------------------------------
export function horse({coat='coat',mane='hair',to='coat',legs=null,gear='hide',trim='gold',cloth='cloth',clothTo='cloth',face=true}={}){
  const k=new Kit(),w=[1,0,0],o={side:w};
  k.add(to,loft([[0,2.02,-1.5,.22,.26],[0,2.04,-1.22,.47,.5],[0,1.97,-.72,.52,.55],[0,1.92,0,.49,.55],[0,1.98,.62,.49,.58],[0,2.16,1.02,.4,.54],[0,2.52,1.36,.27,.43],[0,2.98,1.66,.2,.33],[0,3.36,1.86,.17,.25],[0,3.52,1.96,.1,.14]],14,o),coat);
  k.add(to,loft([[0,3.5,1.78,.13,.12],[0,3.42,1.98,.205,.235],[0,3.24,2.24,.19,.23],[0,3.02,2.5,.135,.165],[0,2.84,2.7,.14,.145],[0,2.76,2.79,.08,.08]],10,o),coat);
  both(s=>{k.add(to,loft([[s*.12,3.56,1.84,.075,.05],[s*.15,3.74,1.84,.07,.035],[s*.14,3.92,1.9,.012]],6),coat).add('body',ball(.055,7),'#15100d',s*.188,3.32,2.16).add('body',ball(.032,5),'#2a1c16',s*.09,2.84,2.8)});
  const L=legs||[[-.27,1.02,[1.0,1.36],[.9,1.72],[.52,1.9],[.38,1.98]],[.27,.9,[1.08,1.24],[.62,1.02],[.36,.66],[.28,.5]],[-.28,-1.12,[1.12,-1.22],[.72,-1.72],[.34,-1.62],[.2,-1.74]],[.28,-1.08,[1.1,-.86],[.66,-1.0],[.32,-.62],[.17,-.5]]];
  L.forEach(([x,z,a,b,c,d],i)=>{const back=i>1;k.add(to,loft([[x*.8,1.72,z,back?.24:.2,back?.36:.27],[x,a[0]+.12,(z+a[1])/2+(back?0:.08),.17,back?.23:.18],[x,b[0],b[1],.105,.115],[x,(b[0]+c[0])/2,(b[1]+c[1])/2,.08,.085],[x,c[0],c[1],.095,.1],[x,d[0]+.08,d[1],.085,.09]],8,o),coat).add('body',lathe([[.09,.1],[.13,-.08],[.12,-.1],[.001,-.1]],8),'boot',x,d[0],d[1]+.03,back?.35:-.25)});
  for(let i=0;i<8;i++){const t=i/7,y=3.62-t*1.12,z=1.7-t*.76-t*t*.1;k.add('body',loft([[0,y,z,.06,.1],[(i%2?.07:-.07),y-.02,z-.18,.075,.13],[(i%2?.15:-.15),y-.2,z-.36-.1*sin(i),.05,.1],[(i%2?.17:-.17),y-.42,z-.44,.012]],6),mane)}
  k.add('body',loft([[0,3.66,1.8,.07],[.03,3.6,2.06,.08,.05],[.02,3.36,2.2,.02]],6),mane);
  k.add('body',loft([[0,2.2,-1.5,.09],[0,2.3,-1.82,.14],[0,2.02,-2.28,.19],[.05,1.5,-2.6,.16],[.1,1.02,-2.86,.02]],8),mane);
  if(cloth){const hem=(v,z)=>{const s=Math.sign(v)||1,R=.585-.06*Math.pow(abs(z+.25)/1.1,2),L=abs(v)*1.72,a=min(1.45,L/.6),d=max(0,L-.87);return[s*(sin(a)*R+d*.16+.03*sin(z*7)*d),1.95+.04*(z+.25)**2+cos(a)*R*1.03-d*.98,z*(1+.02*d)]};
    k.add(clothTo,grid(16,8,(u,v)=>hem(u*2-1,-1.3+v*2.02),{two:true}),cloth);both(s=>k.add('body',grid(8,1,(u,v)=>{const p=hem(s*(.88+v*.13),-1.3+u*2.02);return[p[0]+s*.016,p[1],p[2]]},{two:true}),trim=='gold'?'trim':trim,0,0,0,0,0,0,1,.24));
    for(const z of[-1.29,.71])k.add('body',grid(14,1,(u,v)=>{const p=hem((u*2-1)*.98,z+(v-.5)*.1);return[p[0]*1.022,p[1]+.012,p[2]]},{two:true}),trim=='gold'?'trim':trim,0,0,0,0,0,0,1,.2)}
  k.add('body',loft([[0,2.62,-.62,.42,.07],[0,2.5,-.42,.4,.09],[0,2.45,-.05,.36,.09],[0,2.52,.22,.3,.1],[0,2.68,.3,.12,.05]],8,o),gear);
  if(face)k.add('body',loft([[0,3.68,2.0,.1,.03],[0,3.47,2.24,.14,.035],[0,3.2,2.5,.09,.035],[0,3.04,2.66,.05,.03]],7,o),trim);
  k.add('body',ring(.18,.028,2*PI,10,4),gear,0,2.98,2.53,.9);
  both(s=>{const p=[[s*.19,2.96,2.5],[s*.3,2.7,1.7],[s*.2,2.86,.7],[s*.06,3.0,.42]];k.add('body',loft(p.map(q=>[...q,.02]),4),gear)});
  k.add('body',ball(.1,7),trim,0,1.88,1.5);both(s=>k.add('cloth',lathe([[.02,.02],[.07,-.05],[.09,-.26],[.01,-.24]],6),'cloth',s*.3,1.98,1.42));
  return k}
export const cape=(k,to,stuff,{y=2.0,z=-.32,w=.95,len=1.7,out=1.1,lift=.25,flare=1.5}={})=>k.add(to,grid(10,8,(u,v)=>{const a=u*2-1,W=w/2*(1+(flare-1)*v),f=sin(a*7+v*2)*.07*v;return[a*W,y-len*v*(1-lift*v)+abs(a)*-.06*(1-v),z-out*v*(.55+.45*v)-(1-a*a)*(.12+.2*Math.sin(v*PI))+f]},{two:true}),stuff);
export function rider(){                                                         // a lance at full gallop
  const k=horse(),m=man({seat:true,r:[-.6,1.3,.42],l:[.26,1.32,.72],rh:[-.9,-.1,-.7],lh:[.9,-.4,-.3]});cape(m,'cloth','cloth',{len:1.45,out:1.35,lift:.55});k.join(m,0,1.5,-.12,0,1.02,.1);
  blade(k,shaft(k,[-.66,2.5,-1.5],[-.5,3.25,4.1],.05,'wood'),.95,.17);k.add('cloth',grid(8,4,(u,v)=>{const w=1-.55*u,t=3.45-u*1.5;return[-.53+sin(u*6)*.09*u,2.5+(t+1.5)*.134-.06-v*.5*w-u*u*.12*(v<.5?1:.4)-u*.05,t]},{two:true}),'cloth');
  return k}

// wood and wheels -------------------------------------------------------------------------------------------
function wheel(k,x,y,z,r=.95,s=1){k.add('body',ring(r,.12,2*PI,20,6),'dark',x,y,z,0,PI/2).add('body',ring(r+.09,.05,2*PI,20,4),'iron',x,y,z,0,PI/2).add('body',rod(.24,.24,.42,10),'dark',x,y,z,0,0,PI/2).add('body',lathe([[.17,0],[.15,.12],[.001,.16]],8),'gold',x+s*.2,y,z,0,0,-s*PI/2);for(let i=0;i<4;i++)k.add('body',block(.1,r*1.95,.13),'wood',x,y,z,i*PI/4)}
const lash=(k,x,y,z,r,rx=0,ry=0,rz=0)=>{for(const d of[-.07,0,.07])k.add('body',ring(r,.045,2*PI,10,4),'rope',x,y+d,z,PI/2+rx,ry,rz)};
export function catapult(){const k=new Kit(),beam=(a,b,c,x,y,z,rx=0,ry=0,rz=0,s='wood')=>k.add('body',block(a,b,c,.05),s,x,y,z,rx,ry,rz);   // a stone in the sling, two men at the ropes
  both(s=>{beam(.4,.42,5.6,s*1.35,1.1,0);for(const[z,r]of[[-.86,.42],[1.06,-.42]])beam(.32,4.2,.34,s*1.35,2.85,z,r,0,0,'plank');beam(.2,.24,2.5,s*1.35,2.4,.1,0,0,0,'dark');lash(k,s*1.35,4.55,.1,.27);k.add('body',ball(.2,8),'gold',s*1.72,4.6,.1)});
  for(const z of[-2.45,0,2.45])beam(3.05,.32,.34,0,1.12,z,0,0,0,'dark');for(let i=0;i<5;i++)beam(.46,.1,4.6,-.96+i*.48,1.35,0,0,0,0,i%2?'plank':'wood');
  k.add('body',rod(.17,.17,3.5,10),'dark',0,4.6,.1,0,0,PI/2);
  const a=.55,A=t=>[0,4.75+t*sin(a),.1-t*cos(a)],up=[PI/2+a-PI,0,0];k.add('body',loft([[...A(-2.3),.25],[...A(0),.21],[...A(4.9),.12]],8,{step:3}),'wood');for(const t of[-1.8,-.9,.7,1.7,2.7,3.7])for(const d of[-.08,0,.08])k.add('body',ring(.225-.014*t,.04,2*PI,10,4),'rope',...A(t+d),a);
  const c=A(5.25);k.add('body',lathe([[.001,-.42],[.45,-.36],[.8,-.06],[.86,.16],[.78,.16],[.45,-.18],[.001,-.24]],12),'hide',c[0],c[1]+.1,c[2],-.35).add('body',ring(.83,.05,2*PI,14,4),'rope',c[0],c[1]+.24,c[2]-.05,PI/2-.35);
  const stone=ball(.7,9),p=stone.attributes.position;for(let i=0;i<p.count;i++){const q=1+.09*sin(p.getX(i)*7+p.getY(i)*5)+.07*cos(p.getZ(i)*8);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q*.94,p.getZ(i)*q)}stone.computeVertexNormals();k.add('body',stone,'#8f8a82',c[0],c[1]+.45,c[2]-.06);
  const e=A(-2.35);k.add('body',block(1.5,1.3,1.2,.08),'dark',0,e[1]-.95,e[2]);for(const y of[-1.4,-.5])k.add('body',block(1.56,.13,1.26,.02),'iron',0,e[1]+y,e[2]);both(s=>k.add('body',rod(.04,.04,.7,5),'iron',s*.45,e[1]-.15,e[2],0,0,s*.55));
  both(s=>{for(const z of[-1.85,1.85])wheel(k,s*1.78,1.0,z,.9,s)});
  k.add('cloth',block(3.3,1.5,.14,.05),'cloth',0,2.05,2.95,-.16);k.add('body',block(3.42,.16,.2,.04),'trim',0,2.8,2.83,-.16).add('body',block(3.42,.16,.2,.04),'trim',0,1.32,3.08,-.16);both(s=>k.add('body',block(.18,1.7,.2,.04),'dark',s*1.66,2.05,2.97,-.16));
  k.add('body',lathe([[.001,.2],[.18,.17],[.36,.07],[.42,0]],14),'gold',0,2.06,3.02,PI/2-.16);for(let i=0;i<5;i++)k.add('body',spike(.1,.7,5),'steel',-1.3+i*.65,1.62,3.38,PI/2-.1);
  for(const[x,z,r]of[[-2.75,-1.6,.75],[2.75,-2.1,-.85]]){const m=man({armour:false,helm:null,r:[-.2,2.28,.5],l:[.2,1.95,.62],rh:[-1,-.3,0],lh:[1,-.3,0],foot:[[-.3,-.36],[.3,.36]],hat:h=>h.add('cloth',lathe([[.385,.06],[.4,.16],[.33,.32],[.12,.4],[.001,.41]],12),'cloth').add('cloth',ring(.375,.06,2*PI,12,5),'cloth',0,.1,0,PI/2-.12).add('body',ball(.11,6),'hair',0,.46,-.06)});k.join(m,x,0,z,r,1);const h=[x+cos(r)*0+sin(r)*.55,2.12,z+cos(r)*.55];shaft(k,h,[x*.28,e[1]+.05,e[2]],.03,'rope');shaft(k,h,[h[0],.3,h[2]],.03,'rope')}
  for(const[x,y,z,r]of[[2.7,.32,.6,.4],[2.95,.3,1.35,.36],[2.35,.28,1.2,.33],[2.7,.78,1.0,.34]])k.add('body',ball(r,7),'#8f8a82',x,y,z);
  return k}

export function marshal(){const k=new Kit(),beam=(a,b,c,x,y,z,rx=0,ry=0,rz=0,s='wood')=>k.add('body',block(a,b,c,.05),s,x,y,z,rx,ry,rz);  // the command tower: a general in gold under a canopy, a war drum, the great flag
  beam(4.9,.42,4.9,0,1.5,0,0,0,0,'dark');both(s=>{for(const z of[-1.7,1.7])wheel(k,s*2.62,1.08,z,1.0,s)});
  for(const x of[-1.85,1.85])for(const z of[-1.85,1.85]){beam(.38,5.4,.38,x,4.2,z,0,0,0,'dark');for(const y of[2.3,5.9])lash(k,x,y,z,.3)}
  both(s=>{for(const r of[-1,1]){beam(.17,4.7,.17,s*1.85,4,0,r*.76,0,0,'plank');beam(.17,4.7,.17,0,4,s*1.85,0,0,r*.76,'plank')}});
  beam(5.1,.34,5.1,0,6.72,0,0,0,0,'dark');for(let i=0;i<7;i++)beam(.66,.1,5,-2.04+i*.68,6.92,0,0,0,0,i%2?'plank':'wood');
  for(let i=0;i<4;i++){const c=new Kit();c.add('cloth',grid(14,3,(u,v)=>[(u-.5)*5,-v*1.25+(v>.9?-.12*abs(sin(u*PI*5)):0),.03+.07*sin(u*22)*v],{two:true}),'cloth').add('body',block(5.36,.2,.2,.03),'trim',0,.02,.05,0,0,0,1,.24);for(let j=0;j<6;j++)c.add('body',lathe([[.02,0],[.08,-.06],[.1,-.34],[.01,-.32]],6),'trim',-2.5+j,-1.22,.1);k.join(c,sin(i*PI/2)*2.62,7.0,cos(i*PI/2)*2.62,i*PI/2)}
  for(const x of[-2.35,2.35])for(const z of[-2.35,2.35]){beam(.2,1.1,.2,x,7.5,z,0,0,0,'dark');k.add('body',lathe([[.12,0],[.17,.1],[.1,.2],[.001,.36]],8),'gold',x,8.05,z)}for(let i=0;i<4;i++){const q=i*PI/2;k.add('body',block(4.6,.13,.13,.03),'dark',sin(q)*2.35,7.85,cos(q)*2.35,0,q)}
  const g=man({r:[-.72,2.35,.72],l:[.52,1.34,.36],rh:[-.8,-.4,0],lh:[1,-.2,-.6],plate:'scaleGold',helm:'gold',cuff:'gold',wide:1.12,foot:[[-.32,.1],[.32,.05]]});cape(g,'cloth','cloth',{len:1.75,out:.55,lift:.02,flare:1.7,w:1.1});shaft(g,[-.7,2.25,.62],[-.82,2.45,1.0],.05,'dark');g.add('body',cut([[-.07,0],[.07,0],[.06,1.35],[0,1.6],[-.06,1.35]],.05,.02),'steel',-.82,2.45,1.0,.75,0,.1).add('body',block(.32,.07,.12),'gold',-.82,2.44,.98,.75);k.join(g,.15,6.95,1.05,0,1.42);
  k.add('body',rod(.075,.09,5.4,7),'dark',.15,9.6,-.75);const u=new Kit();u.add('cloth',lathe([[.001,.95],[.5,.78],[1.4,.36],[2.05,0],[2.02,-.05],[1.3,.25],[.001,.7]],20,{pleat:.0}),'cloth').add('body',ring(2.03,.06,2*PI,24,5),'trim',0,-.02,0,PI/2).add('body',lathe([[.16,.86],[.24,1.0],[.12,1.12],[.2,1.24],[.001,1.5]],9),'gold').add('cloth',lathe([[2.02,0],[2.04,-.5],[2.0,-.5]],20),'cloth');for(let i=0;i<10;i++)u.add('body',lathe([[.02,0],[.07,-.06],[.09,-.32],[.01,-.3]],6),'trim',sin(i*PI/5)*2.03,-.48,cos(i*PI/5)*2.03);k.join(u,.15,11.9,-.2,0,1,.06);
  const d=new Kit();d.add('cloth',lathe([[.62,-.5],[.76,-.28],[.8,0],[.76,.28],[.62,.5]],16),'cloth').add('body',ring(.63,.06,2*PI,16,5),'gold',0,.5,0,PI/2).add('body',ring(.63,.06,2*PI,16,5),'gold',0,-.5,0,PI/2);const skin=new T.CircleGeometry(.62,16);d.add('body',skin,'drum',0,.51,0,-PI/2).add('body',new T.CircleGeometry(.62,16),'drum',0,-.51,0,PI/2);k.join(d,1.45,8.0,-1.2,.4,1,PI/2);both(s=>beam(.12,1.5,.12,1.45+s*.55,7.5,-1.2,0,0,s*.3,'dark'));
  k.add('body',loft([[-2,1.9,-1.9,.17],[-2,10,-1.9,.14],[-2,18.8,-1.9,.1]],8,{step:2}),'dark');for(const y of[5,9.4,13])lash(k,-2,y,-1.9,.19);k.add('body',ball(.36,10),'gold',-2,19,-1.9).add('body',lathe([[.001,1.15],[.12,.7],[.2,.35],[.08,.1],[.06,0]],7,{sz:.45}),'steel',-2,19.3,-1.9).add('cloth',lathe([[.06,0],[.22,-.14],[.27,-.7],[.02,-.62]],9,{pleat:.12,folds:6}),'cloth',-2,18.75,-1.9);
  return k}

export function tent(){const k=new Kit();k.add('cloth',lathe([[.001,5],[.2,4.75],[1.2,3.9],[2.4,3.0],[3.5,2.45],[3.45,2.35],[2.3,2.75]],20,{pleat:.04,folds:10}),'cloth').add('body',lathe([[3.02,2.65],[3.05,1.6],[3.2,0]],20,{pleat:.02,folds:10}),'pale').add('body',ring(3.42,.08,2*PI,24,5),'trim',0,2.42,0,PI/2);both(s=>k.add('cloth',loft([[s*.12,2.4,3.1,.22,.08],[s*.62,1.4,3.12,.17,.08],[s*.92,.1,3.3,.24,.08]],6),'cloth'));k.add('body',cut([[-.62,0],[.62,0],[.12,2.3],[-.12,2.3]],.05,0),'#3a2618',0,.02,3.12,-.06).add('body',lathe([[.14,0],[.3,.2],[.12,.4],[.2,.55],[.001,.9]],9),'gold',0,4.9,0);return k}
export function pine(){const k=new Kit();k.add('body',rod(.2,.42,2.2,6),'dark',0,1);[[2.2,3.1,1.5],[1.75,2.8,3.0],[1.25,2.5,4.4],[.75,1.9,5.8]].forEach(([r,h,y])=>k.add('coat',lathe([[.001,h],[r*.42,h*.5],[r,.12],[r*.9,0],[r*.3,.3]],11,{pleat:.1,folds:5}),'leaf',0,y,0,0,y));return k}
export function maple(){const k=new Kit();k.add('body',loft([[0,0,0,.42],[.1,1.4,0,.28],[-.05,3,0,.2]],7),'dark');[[1.75,0,4.3,0],[1.3,1.35,3.6,.5],[1.25,-1.2,3.7,-.4],[1.15,.2,3.5,1.25],[1.1,-.3,5.3,.2],[1.05,.4,3.7,-1.2]].forEach(([r,x,y,z],j)=>{const b=ball(r,10),p=b.attributes.position;for(let i=0;i<p.count;i++){const q=1+.1*sin(p.getX(i)*5+j)+.1*cos(p.getY(i)*6+p.getZ(i)*4);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q*.85,p.getZ(i)*q)}b.computeVertexNormals();k.add('coat',b,'leaf',x,y,z)});return k}
export function wall(width,h){const k=new Kit(),n=Math.round(width/6.8),w=width/n;                 // courses of stone with battlements, a tower at each end
  for(let i=0;i<n;i++){const x=(i+.5)*w-width/2;k.add('body',block(w*.998,h,1.5,.05),'brick',x,h/2,0,0,0,0,1,min(1,h/3)).add('body',block(w,.2,1.85,.05),'stone',x,h+.06,0,0,0,0,1,.16);for(const s of[-.375,-.125,.125,.375])k.add('body',block(w*.155,.74,.62,.07),i%2?'brick':'stone',x+s*w,h+.5,.55,0,0,0,.6,.33)}
  both(s=>{const x=s*(width/2+1.6);k.add('body',block(3.8,h+2.2,3.8,.12),'brick',x,(h+2.2)/2).add('body',block(4.5,.36,4.5,.08),'dark',x,h+2.3);for(const a of[-1.35,1.35])for(const z of[-1.35,1.35])k.add('body',block(.26,1.7,.26,.04),'dark',x+a,h+3.2,z);k.add('body',block(2.4,1.4,2.4,.08),'wood',x,h+3.1);
    k.add('cloth',grid(16,6,(u,v)=>{const a=u*2*PI+PI/4,c=max(abs(cos(a)),abs(sin(a))),r=(.15+2.95*Math.pow(v,1.15))/c*.74,q=Math.pow(1-abs(abs(cos(a))-abs(sin(a))),3);return[sin(a)*r,1.75*Math.pow(1-v,1.5)+.55*q*v*v,cos(a)*r]},{two:true}),'cloth',x,h+3.95).add('body',lathe([[.16,0],[.26,.18],[.1,.34],[.001,.7]],8),'gold',x,h+5.6)});return k}
export function pole(h=7){const k=new Kit();k.add('body',rod(.075,.1,h,6),'dark',0,h/2).add('body',lathe([[.001,.75],[.13,.35],[.06,.05],[.1,0],[.05,-.1]],7,{sz:.5}),'steel',0,h).add('cloth',lathe([[.06,0],[.15,-.1],[.18,-.42],[.02,-.38]],8,{pleat:.12,folds:5}),'cloth',0,h-.02);return k}
export function cloth(w,h){const n=12,g=new T.BufferGeometry(),p=[],uv=[],idx=[];for(const back of[0,1]){const o=p.length/3;for(let i=0;i<=n;i++)for(let j=0;j<2;j++){p.push(w*i/n,-h*j,0);uv.push(back?1-i/n:i/n,1-j)}for(let i=0;i<n;i++){const a=o+i*2,b=a+1,c=a+2,d=a+3;back?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
