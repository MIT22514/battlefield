// The five arms and what stands around them, built from simple solids. Everybody looks towards +z.
import * as T from 'three';
const Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),S=new T.Vector3(1,1,1),M=new T.Matrix4();
export class Kit{
  constructor(){this.parts={cloth:[],body:[],coat:[]}}
  add(to,geo,color,x=0,y=0,z=0,rx=0,ry=0,rz=0){const g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(M.compose(P.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),S));g.computeVertexNormals();
    const n=g.attributes.position.count,c=new T.Color(color),a=new Float32Array(n*3);for(let i=0;i<n;i++)c.toArray(a,i*3);this.parts[to].push([g.attributes.position.array,g.attributes.normal.array,a]);return this}
  join(other,x=0,y=0,z=0,ry=0,k=1){for(const to in other.parts)for(const [p,n,c] of other.parts[to]){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p.slice(),3));g.setAttribute('normal',new T.BufferAttribute(n.slice(),3));g.applyMatrix4(M.compose(P.set(x,y,z),Q.setFromEuler(E.set(0,ry,0)),S.set(k,k,k)));S.set(1,1,1);this.parts[to].push([g.attributes.position.array,g.attributes.normal.array,c])}return this}
  build(){const out={};for(const to in this.parts){const l=this.parts[to];if(!l.length)continue;const g=new T.BufferGeometry();['position','normal','color'].forEach((name,k)=>{const a=new Float32Array(l.reduce((s,q)=>s+q[k].length,0));let o=0;for(const q of l){a.set(q[k],o);o+=q[k].length}g.setAttribute(name,new T.BufferAttribute(a,3))});g.computeBoundingSphere();out[to]=g}return out}}
const box=(a,b,c)=>new T.BoxGeometry(a,b,c),cyl=(a,b,h,n=7)=>new T.CylinderGeometry(a,b,h,n),ball=(r,d=1)=>new T.IcosahedronGeometry(r,d),cone=(r,h,n=7)=>new T.ConeGeometry(r,h,n),ring=(r,t,a=6.283,n=12)=>new T.TorusGeometry(r,t,5,n,a);
const SKIN='#e2ac80',IRON='#7d8489',STEEL='#dfe5e8',WOOD='#a8713c',DARK='#5a3b22',BOOT='#2b2420',GOLD='#e9b53c',STRAW='#ecd08a',HIDE='#cf9c58',BEIGE='#ead9b4',W='#ffffff';

export function soldier(){const k=new Kit();                                     // a big round shield and a long spear
  k.add('body',box(.26,.7,.3),BOOT,-.2,.35).add('body',box(.26,.7,.3),BOOT,.2,.35)
   .add('cloth',cyl(.36,.6,1.15),W,0,1.2).add('body',cyl(.42,.44,.16),DARK,0,1.12).add('body',cyl(.4,.42,.42,7),IRON,0,1.62)
   .add('body',ball(.36),SKIN,0,2.12).add('body',cone(.45,.5,7),IRON,0,2.52).add('cloth',cone(.13,.6,5),W,0,2.95)
   .add('cloth',cyl(.72,.72,.12,12),W,-.42,1.35,.5,Math.PI/2).add('body',cyl(.2,.2,.2,8),GOLD,-.42,1.35,.56,Math.PI/2)
   .add('body',cyl(.05,.05,3.7,5),WOOD,.58,1.95,.2).add('body',cone(.14,.55,4),STEEL,.58,4.05,.2);
  return k}
export function archer(){const k=new Kit();                                      // a wide straw hat and a drawn bow
  k.add('body',box(.26,.6,.3),BOOT,-.24,.3,.12).add('body',box(.26,.6,.3),BOOT,.24,.3,-.16)
   .add('cloth',cyl(.36,.66,1.25),W,0,1.15).add('body',cyl(.42,.42,.16),HIDE,0,1.08)
   .add('body',ball(.36),SKIN,0,2.02).add('body',cone(1.05,.55,10),STRAW,0,2.42).add('body',cyl(.18,.24,1,6),HIDE,.3,1.6,-.46,.3)
   .add('body',cyl(.09,.09,1.1,5),SKIN,-.22,1.62,.56,Math.PI/2).add('body',ring(1.25,.085,2.5,12),DARK,-.22,1.65,.02,0,-Math.PI/2,-1.25)
   .add('body',cyl(.02,.02,2.35,3),STEEL,-.22,1.65,.42).add('body',cyl(.035,.035,1.7,4),WOOD,-.22,1.65,.75,Math.PI/2).add('body',cone(.1,.3,4),STEEL,-.22,1.65,1.72,Math.PI/2);
  return k}
function horse(k,y=0){k.add('coat',box(.95,1.05,2.5),W,0,y+1.75).add('coat',box(.8,.95,.7),W,0,y+1.85,-1.25).add('coat',box(.5,1.35,.6),W,0,y+2.6,1.4,.55).add('coat',box(.44,.5,1.05),W,0,y+3.15,1.95,.35)
   .add('body',box(.16,1.2,.3),BOOT,0,y+2.85,1.08,.55).add('body',cyl(.1,.2,1.3,5),BOOT,0,y+1.6,-1.8,.45);
  for(const [x,z,r] of[[-.3,.95,-.55],[.3,1.1,-.9],[-.3,-1,.5],[.3,-.9,.75]])k.add('coat',box(.24,1.45,.26),W,x,y+.8,z+Math.sin(-r)*.45,r);return k}
export function rider(){const k=horse(new Kit());                                // horse, cloak, lance
  k.add('cloth',box(1.12,.9,1.5),W,0,1.85,-.1).add('body',box(1.16,.14,1.54),GOLD,0,1.44,-.1)
   .add('cloth',cyl(.36,.5,1.15),W,0,2.85,-.1).add('body',cyl(.42,.42,.5),IRON,0,3.1,-.1).add('body',ball(.36),SKIN,0,3.7,-.1).add('body',cone(.46,.55,7),IRON,0,4.1,-.1).add('cloth',cone(.15,.9,5),W,0,4.6,-.18,-.3)
   .add('cloth',box(.95,1.5,.1),W,0,2.75,-.75,.45).add('body',cyl(.06,.06,5.2,5),WOOD,.62,3,1.1,1.15).add('body',cone(.17,.75,4),STEEL,.62,4.18,3.72,1.15);
  return k}
function wheel(k,x,y,z,r=.95){k.add('body',ring(r,.15,6.283,12),DARK,x,y,z,0,Math.PI/2);for(let i=0;i<3;i++)k.add('body',box(.12,r*1.9,.14),WOOD,x,y,z,i*Math.PI/3)}
export function catapult(){const k=new Kit();                                    // a wooden frame with its arm in the air
  k.add('body',box(.42,.42,5.4),WOOD,-1.35,1.05).add('body',box(.42,.42,5.4),WOOD,1.35,1.05);for(const z of[-2.3,0,2.3])k.add('body',box(3,.36,.36),HIDE,0,1.05,z);
  for(const x of[-1.35,1.35])k.add('body',box(.34,4.1,.36),HIDE,x,2.8,-.75,.42).add('body',box(.34,4.1,.36),HIDE,x,2.8,.95,-.42);
  k.add('body',cyl(.2,.2,3.3,7),DARK,0,4.55,.1,0,0,Math.PI/2).add('body',box(.34,.34,7.4),WOOD,0,5.05,-.75,.52).add('body',box(1.5,1.35,1.2),DARK,0,3,2.1).add('body',ball(.78),'#9a958c',0,7.15,-4.1).add('body',cyl(.95,.5,.5,8),DARK,0,6.6,-3.95,-.4);
  for(const x of[-1.75,1.75])for(const z of[-1.8,1.8])wheel(k,x,.98,z);
  k.add('cloth',box(3.1,1.15,.12),W,0,1.75,2.78).add('body',box(3.2,.14,.16),GOLD,0,2.36,2.8);
  const man=soldier();k.join(man,-2.9,0,-1.4,.5,.95).join(man,2.9,0,-2.2,-.5,.95);return k}
export function marshal(){const k=new Kit();                                     // a command tower with a roof, a general in gold and a great flag
  k.add('body',box(4.8,.5,4.8),WOOD,0,1.5);for(const x of[-2.4,2.4])for(const z of[-1.7,1.7])wheel(k,x,1.05,z,1.05);
  for(const x of[-1.8,1.8])for(const z of[-1.8,1.8])k.add('body',box(.36,5.6,.36),DARK,x,4.5,z);
  for(const s of[-1,1])k.add('body',box(.2,4.9,.2),WOOD,s*1.8,4,0,.72).add('body',box(4.9,.2,.2),WOOD,0,4,s*1.8,0,0,.72);
  k.add('body',box(4.8,.4,4.8),HIDE,0,6.6).add('cloth',box(4.9,1,.16),W,0,7.2,2.36).add('cloth',box(4.9,1,.16),W,0,7.2,-2.36).add('cloth',box(.16,1,4.9),W,2.36,7.2).add('cloth',box(.16,1,4.9),W,-2.36,7.2).add('body',box(5,.16,.24),GOLD,0,7.72,2.4);
  k.add('body',cyl(.5,.75,1.5),GOLD,0,8,.8).add('body',ball(.52),SKIN,0,9.2,.8).add('body',cone(.62,.7,7),GOLD,0,9.75,.8).add('cloth',cone(.2,1.2,5),W,0,10.5,.8).add('cloth',box(1.5,2,.14),W,0,7.9,.15,.2);
  k.add('body',cyl(.14,.16,17,6),DARK,-2,10.4,-1.9).add('body',ball(.42),GOLD,-2,19,-1.9).add('body',cone(.2,1.1,5),STEEL,-2,19.7,-1.9);
  return k}
export function tent(){const k=new Kit();k.add('cloth',cone(3.2,2.4,8),W,0,3.6).add('body',cyl(3,3.1,2.4,8),BEIGE,0,1.2).add('body',box(1.3,1.9,.3),DARK,0,.95,2.95).add('body',ball(.35),GOLD,0,4.95);return k}
export function pine(){const k=new Kit();k.add('body',cyl(.3,.45,1.8,5),'#5a4030',0,.9).add('coat',cone(2.1,3,7),W,0,3).add('coat',cone(1.65,2.6,7),W,0,4.6).add('coat',cone(1.1,2.2,7),W,0,6.1);return k}
export function maple(){const k=new Kit();k.add('body',cyl(.28,.42,2.6,5),'#5a4030',0,1.3).add('coat',ball(2,1),W,0,4).add('coat',ball(1.4,1),W,1.2,3.3,.6).add('coat',ball(1.3,1),W,-1.1,3.5,-.5);return k}
export function wall(width,h){const k=new Kit(),n=Math.round(width/3.4),w=width/n,tone=['#b7a98f','#ab9d84','#c2b59c'];                 // stones with battlements, a tower at each end
  for(let i=0;i<n;i++){const x=(i+.5)*w-width/2;k.add('body',box(w*.985,h,1.5),tone[i*7%3],x,h/2).add('body',box(w*.985,.22,1.8),'#8d8068',x,h+.05);for(const s of[-.27,.27])k.add('body',box(w*.3,.72,.6),tone[(i+1)*5%3],x+s*w,h+.5,.5)}
  for(const s of[-1,1]){const x=s*(width/2+1.6);k.add('body',box(3.8,h+2.2,3.8),'#a3957b',x,(h+2.2)/2).add('body',box(4.5,.4,4.5),DARK,x,h+2.3).add('body',box(3,1.4,3),WOOD,x,h+3.1).add('cloth',cone(3.7,1.8,4),W,x,h+4.6,0,0,Math.PI/4)}return k}
export function pole(h=7){const k=new Kit();k.add('body',cyl(.07,.1,h,5),DARK,0,h/2).add('body',cone(.18,.6,4),STEEL,0,h+.2);return k}
export function cloth(w,h){const n=9,g=new T.BufferGeometry(),p=[],uv=[],idx=[];for(const back of[0,1]){const o=p.length/3;for(let i=0;i<=n;i++)for(let j=0;j<2;j++){p.push(w*i/n,-h*j,0);uv.push(back?1-i/n:i/n,1-j)}for(let i=0;i<n;i++){const a=o+i*2,b=a+1,c=a+2,d=a+3;back?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
