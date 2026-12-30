// Six heroes of the Three Kingdoms to stand on the field in your place. Everybody looks towards +z, the right hand is at -x.
import * as T from 'three';
import {Kit} from './models.js?v=56eecdbb';
const box=(a,b,c)=>new T.BoxGeometry(a,b,c),cyl=(a,b,h,n=9)=>new T.CylinderGeometry(a,b,h,n),ball=(r,d=2)=>new T.IcosahedronGeometry(r,d),cone=(r,h,n=9)=>new T.ConeGeometry(r,h,n),arc=(r,t,a,n=14)=>new T.TorusGeometry(r,t,6,n,a),pill=(r,l,n=9)=>new T.CapsuleGeometry(r,l,3,n);
const cut=(pts,deep=.1)=>{const s=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));return new T.ExtrudeGeometry(s,{depth:deep,bevelEnabled:false,curveSegments:4}).translate(0,0,-deep/2)};
const GOLD='#e9b43a',STEEL='#e6edf1',HAIR='#17120f',BOOT='#2a211c',PI=Math.PI;
const put=(k,g,c,...at)=>k.add('body',g,c,...at);
function horse(k,{coat,mane,cloth,trim=GOLD}){                                     // back at 2.35
  put(k,pill(.66,1.55),coat,0,1.95,0,PI/2);put(k,cyl(.36,.6,1.5),coat,0,2.75,1.35,.62);put(k,pill(.3,.62),coat,0,3.35,2,1.05);put(k,box(.44,.36,.4),mane,0,3.02,2.42,.5);
  for(const x of[-.17,.17]){put(k,cone(.11,.36,5),coat,x,3.82,1.62);put(k,ball(.07,1),HAIR,x*1.75,3.45,1.98)}
  for(let i=0;i<5;i++)put(k,box(.16,.62,.36),mane,0,3.72-i*.27,1.48-i*.25,.6);
  put(k,cyl(.08,.26,1.7,7),mane,0,1.75,-1.75,.5);
  for(const [x,z,r] of[[-.34,.95,-.35],[.34,1.05,-.95],[-.34,-.85,.35],[.34,-.8,.7]]){put(k,cyl(.17,.13,1.5,7),coat,x,.98,z+Math.sin(-r)*.5,r);put(k,cyl(.17,.2,.26,7),BOOT,x,.2+Math.abs(Math.sin(r))*.12,z+Math.sin(-r)*1.15,r)}
  put(k,cyl(.72,.74,1.5,12),cloth,0,1.95,-.05,PI/2);put(k,cyl(.75,.76,.12,12),trim,0,1.95,.72,PI/2);put(k,cyl(.75,.76,.12,12),trim,0,1.95,-.82,PI/2);put(k,box(1.56,.55,1.4),cloth,0,1.55,-.05);put(k,box(1.6,.1,1.44),trim,0,1.27,-.05);
  put(k,arc(.4,.05,PI*2),trim,0,3.28,2.28,1.05);put(k,ball(.16,1),trim,0,2.2,1.98)}
function body(k,y,{robe,plate,trim=GOLD,cape,skin='#efc096',brow=HAIR,wide=1}){      // seated at y, head at y+2.05
  put(k,cyl(.42*wide,.62*wide,.95),robe,0,y+.42,0);put(k,cyl(.52*wide,.44*wide,.75),plate,0,y+1.05,0);put(k,cyl(.47*wide,.47*wide,.14),trim,0,y+.68,0);put(k,ball(.17,1),trim,0,y+1.08,.48*wide);put(k,cyl(.3,.42,.2),trim,0,y+1.48,0);
  for(const s of[-1,1]){put(k,ball(.33*wide,1),plate,s*.62*wide,y+1.28,0);put(k,arc(.3*wide,.05,PI*2,10),trim,s*.66*wide,y+1.16,0,PI/2);put(k,cyl(.17,.2,.75),robe,s*.78*wide,y+.95,.22,-.75,0,s*.12);put(k,ball(.16,1),skin,s*.82*wide,y+.68,.55);put(k,cyl(.2,.24,1.15),robe,s*.72,y-.12,.3,-.5,0,s*.3);put(k,cyl(.2,.2,.42),BOOT,s*.86,y-.75,.55)}
  put(k,ball(.5),skin,0,y+2.02,.02);for(const s of[-1,1]){put(k,ball(.075,1),HAIR,s*.18,y+2.05,.47);put(k,box(.24,.07,.08),brow,s*.19,y+2.21,.45,0,0,s*.22)}
  if(cape){put(k,box(1.35*wide,1.2,.1),cape,0,y+.95,-.56,.28);put(k,box(1.65*wide,1.1,.1),cape,0,y+.02,-1.05,.62)}}
const pole=(k,len,c,x=-.95,y=3.3,z=.75,rx=.16,rz=.12)=>{put(k,cyl(.065,.065,len,7),c,x,y,z,rx,0,rz);const up=len/2;return[x-Math.sin(rz)*Math.cos(rx)*up,y+Math.cos(rz)*Math.cos(rx)*up,z+Math.sin(rx)*up,rx,0,rz]};
const tuft=(k,[x,y,z],c)=>{put(k,cone(.26,.62,8),c,x,y-.12,z);put(k,ball(.13,1),GOLD,x,y+.1,z)};

export const HEROES=[
 {id:'zhao',name:'赵云',sign:'赵',tint:'#2f6cb3',make(){const k=new Kit();horse(k,{coat:'#f6f3ec',mane:'#c9d0d8',cloth:'#2f6cb3',trim:'#dfe7ee'});body(k,2.35,{robe:'#f3f6f9',plate:'#c3ced8',trim:'#7fa9d6',cape:'#3f86cf'});          // white horse, silver spear
   put(k,ball(.54),'#cfd8e0',0,4.5,-.05);put(k,cyl(.56,.58,.2),'#7fa9d6',0,4.5,0);put(k,cone(.24,.5),'#dfe7ee',0,5.12,-.05);put(k,arc(.75,.12,PI*.75),'#ffffff',0,4.9,-.75,0,PI/2,.35);for(const s of[-1,1])put(k,box(.1,.55,.4),'#cfd8e0',s*.5,4.15,-.1);
   const t=pole(k,6.6,'#e2e8ed');tuft(k,t,'#d8261c');put(k,cone(.17,.95,4),STEEL,t[0]-.06,t[1]+.55,t[2]+.09,...t.slice(3));return k}},
 {id:'guan',name:'关羽',sign:'关',tint:'#23713a',make(){const k=new Kit();horse(k,{coat:'#a5281c',mane:'#3b1310',cloth:'#2c7a40'});body(k,2.35,{robe:'#2c7a40',plate:'#3f9150',cape:'#1f5b30',skin:'#c4543c',wide:1.12});                // red hare, green robe, long beard, the great blade
   put(k,cyl(.53,.55,.42),'#23713a',0,4.62,-.02);put(k,box(.8,.62,.72),'#2f8a49',0,4.98,-.12,-.18);put(k,box(.62,1,.1),'#23713a',0,4.35,-.62,.2);put(k,ball(.12,1),GOLD,0,4.68,.54);
   put(k,cone(.36,1.75,8),HAIR,0,3.35,.62,PI-.18);for(const s of[-1,1])put(k,cone(.11,.95,5),HAIR,s*.34,3.75,.46,PI-.1);
   const t=pole(k,6,'#7d2a1c',-1.05);put(k,ball(.2,1),GOLD,...t.slice(0,3));put(k,cut([[-.12,0],[.2,0],[.42,.5],[.52,1.15],[.3,1.85],[-.18,2.2],[.02,1.5],[-.08,1.15],[-.34,1.02],[-.1,.8]],.12).scale(1.15,1.05,1),STEEL,...t.slice(0,3),t[3],.5,t[5]);tuft(k,[t[0],t[1]-.25,t[2]],'#c4281b');return k}},
 {id:'zhang',name:'张飞',sign:'张',tint:'#3a3430',make(){const k=new Kit();horse(k,{coat:'#2b2624',mane:'#0f0d0c',cloth:'#7c1f1a'});body(k,2.35,{robe:'#2a2b30',plate:'#565b64',cape:'#8c211b',skin:'#a06a48',wide:1.25});                // black horse, a beard like needles, the snake spear
   put(k,ball(.53,1),HAIR,0,4.58,-.14);put(k,cyl(.55,.57,.17),'#8c211b',0,4.62,0);put(k,ball(.24,1),HAIR,0,5.12,-.15);
   for(let i=0;i<11;i++){const a=-1.35+i*.27;put(k,cone(.13,.62,4),HAIR,Math.sin(a)*.52,4.02-Math.cos(a)*.2,Math.cos(a)*.4+.08,2.5,0,-a*1.1)}for(const s of[-1,1])put(k,ball(.12,1),'#fff',s*.19,4.42,.44);for(const s of[-1,1])put(k,ball(.065,1),HAIR,s*.19,4.42,.55);
   const t=pole(k,6.4,'#3a2a20',-1.15);put(k,cut([[-.13,0],[.13,0],[.3,.35],[.08,.72],[.3,1.1],[.08,1.5],[0,2],[-.2,1.5],[.02,1.1],[-.2,.72],[.02,.35]],.12),STEEL,...t.slice(0,3),t[3],.4,t[5]);tuft(k,[t[0],t[1]-.1,t[2]],'#c4281b');return k}},
 {id:'zhuge',name:'诸葛亮',sign:'诸葛',tint:'#40606b',make(){const k=new Kit();                                                                                                       // a four-wheeled chair and a feather fan
   put(k,box(2.3,.26,2.5),'#7a4a28',0,1.35,0);put(k,box(1.9,.5,1.5),'#a8713c',0,1.72,-.15);put(k,box(2,1.9,.2),'#7a4a28',0,2.6,-.95,-.1);put(k,box(2.2,.16,.3),GOLD,0,3.58,-1.04);for(const s of[-1,1]){put(k,box(.18,.16,1.5),GOLD,s*1.02,2.5,-.15);put(k,box(.14,.75,.14),'#7a4a28',s*1.02,2.15,.5);for(const z of[-.95,.95]){put(k,arc(.72,.12,PI*2,16),'#4b2d18',s*1.32,.8,z,0,PI/2);for(let i=0;i<4;i++)put(k,box(.09,1.4,.1),'#a8713c',s*1.32,.8,z,i*PI/4)}}
   body(k,2.3,{robe:'#f6f2e6',plate:'#f1ecdd',trim:'#26323a',skin:'#f3cda6'});put(k,cyl(.5,.95,1.35),'#f6f2e6',0,1.95,.75,-.35);put(k,box(.2,1.9,.1),'#26323a',0,2.9,.56,-.1);
   put(k,ball(.52,1),HAIR,0,4.42,-.12);put(k,box(.86,.82,.7),'#33505b',0,4.95,-.08,-.1);put(k,box(.92,.16,.76),'#26323a',0,4.62,-.04,-.1);for(const s of[-1,1])put(k,box(.13,1.1,.07),'#33505b',s*.3,4.05,-.6,.12);put(k,cone(.13,.72,6),HAIR,0,3.7,.5,PI-.1);
   for(let i=0;i<9;i++){const a=-1.15+i*.29;put(k,box(.3,1.35,.05).translate(0,.85,0),i%2?'#ffffff':'#e8edf0',-1,3.05,.95,0,0,-a+.35)}put(k,cyl(.06,.06,.8,6),'#7a4a28',-1.1,2.75,.95,0,0,-.35);put(k,ball(.2,1),'#33505b',-1,3.08,1.02);return k}},
 {id:'lv',name:'吕布',sign:'吕',tint:'#8e1d2c',make(){const k=new Kit();horse(k,{coat:'#b52d1e',mane:'#f0b63c',cloth:'#5b1a4a'});body(k,2.35,{robe:'#8e1d2c',plate:'#e0a62f',trim:'#fff0c0',cape:'#c9152a',wide:1.15});                   // golden crown, two long feathers, the halberd
   put(k,ball(.53,1),HAIR,0,4.52,-.12);put(k,cyl(.56,.54,.24),'#e0a62f',0,4.62,0);for(let i=0;i<5;i++)put(k,cone(.13,.55,4),'#ffd873',Math.sin(-.9+i*.45)*.5,4.95,Math.cos(-.9+i*.45)*.42);put(k,ball(.14,1),'#d8261c',0,4.7,.56);
   for(const s of[-1,1]){put(k,arc(1.75,.055,PI*.72,20),'#c9152a',s*.3,4.75,-1.75,0,-PI/2+s*.22,0);put(k,arc(1.75,.09,PI*.22,8),'#f0d9a0',s*.3,4.75,-1.75,0,-PI/2+s*.22,PI*.5)}
   const t=pole(k,6.3,'#5b1a4a',-1.1);put(k,cone(.17,1.2,4),STEEL,t[0],t[1]+.55,t[2]+.08,...t.slice(3));for(const s of[-1,1])put(k,cut([[.1,-.45],[.34,-.28],[.62,-.62],[.78,0],[.62,.62],[.34,.28],[.1,.45],[.3,0]],.1).scale(s,1,1),STEEL,t[0],t[1]+.05,t[2],t[3],.5,t[5]);tuft(k,[t[0],t[1]-.45,t[2]],'#f0b63c');return k}},
 {id:'sun',name:'孙尚香',sign:'孙',tint:'#c22b4b',make(){const k=new Kit();horse(k,{coat:'#c48a55',mane:'#6b3f22',cloth:'#c22b4b'});body(k,2.35,{robe:'#d9365a',plate:'#f0c04a',trim:'#fff1cf',cape:'#f08aa0',skin:'#f8d3b2',wide:.88});      // two buns, a red dress, the great bow
   put(k,ball(.55),HAIR,0,4.5,-.13);put(k,ball(.5,1),'#f8d3b2',0,4.36,.06);for(const s of[-1,1]){put(k,ball(.3,1),HAIR,s*.48,4.98,-.15);put(k,arc(.24,.06,PI*2,10),'#f0c04a',s*.42,4.82,-.12,PI/2,0,s*.5);put(k,box(.13,1.25,.09),'#d9365a',s*.62,4.25,-.42,.15,0,s*.12);put(k,ball(.08,1),HAIR,s*.18,4.4,.53)}put(k,box(.9,.16,.2),HAIR,0,4.68,.44);put(k,box(.13,.05,.05),'#c22b4b',0,4.17,.55);
   put(k,arc(1.75,.09,PI*.86,20),'#8c4a22',-1.05,3.35,.95,0,.25,PI*.57);put(k,cyl(.02,.02,3.4,4),'#fff',-1.42,3.35,1.04,0,0,0);put(k,cyl(.24,.2,1.3),'#8c4a22',.55,3.6,-.75,.25,0,-.35);for(let i=0;i<4;i++)put(k,cone(.08,.3,4),i%2?'#fff':'#d9365a',.72+i*.09,4.35,-.95+i*.05,.25,0,-.35);return k}}
];
