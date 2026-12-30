// The heroes of the battle report: dark shapes drawn from joints. A limb is a chain of circles [x, y, radius], smoothed; 100 units are about the length of a horse. y goes down, the ground is 0.
const spline=(p,n=14)=>{const o=[],g=i=>p[Math.max(0,Math.min(p.length-1,i))];for(let i=0;i<p.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];o.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}o.push(p.at(-1));return o};
function limb(g,...p){const s=spline(p);g.beginPath();for(const[x,y,r]of s){g.moveTo(x+Math.max(.2,r),y);g.arc(x,y,Math.max(.2,r),0,7)}g.fill();for(let i=1;i<s.length;i++){const[a,b,r]=s[i-1],[c,d,q]=s[i],l=Math.hypot(c-a,d-b)||1,nx=(b-d)/l,ny=(c-a)/l;g.beginPath();g.moveTo(a+nx*r,b+ny*r);g.lineTo(c+nx*q,d+ny*q);g.lineTo(c-nx*q,d-ny*q);g.lineTo(a-nx*r,b-ny*r);g.fill()}}
const shape=(g,p,c)=>{g.beginPath();g.moveTo(...p);for(const q of c)q.length==2?g.lineTo(...q):q.length==4?g.quadraticCurveTo(...q):g.bezierCurveTo(...q);g.closePath();g.fill()};
const on=(a,b,k,o=0)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])*k+(a[1]-b[1])/l*o,a[1]+(b[1]-a[1])*k+(b[0]-a[0])/l*o]};
// what they fight with: the shaft runs from a to b, the head sits at b
function weapon(g,who,a,b,red){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),P=(d,o=0)=>on(a,b,1+d/L,o);if(who!='sun'&&who!='zhuge')limb(g,[...a,1.25],[...b,1.15]);
  if(who=='zhao'){shape(g,P(0,2.2),[P(9,4),P(27),P(9,-4),P(0,-2.2)]);red(()=>shape(g,P(-1,2),[[...P(-9,9),...P(-21,7)],P(-13,2),[...P(-14,0),...P(-24,-3)],P(-12,-3),[...P(-8,-7),...P(-1,-2)]]))}
  if(who=='guan'){shape(g,P(-6,2.4),[[...P(2,13),...P(20,15),...P(42,3)],[...P(28,4),...P(18,1),...P(12,-3)],P(8,-9),P(3,-3),P(-6,-2.4)]);red(()=>shape(g,P(-6,2),[[...P(-12,8),...P(-22,5)],P(-12,0),P(-6,-2)]))}
  if(who=='zhang'){const s=[];for(let i=0;i<=8;i++)s.push([...P(i*4.2,Math.sin(i*1.35)*3.4),2.9-i*.12]);limb(g,...s);shape(g,P(31,3),[P(44,7),P(37,0),P(44,-7),P(31,-3)])}
  if(who=='lv'){shape(g,P(0,2.2),[P(9,4),P(28),P(9,-4),P(0,-2.2)]);shape(g,P(1,1),[P(1,8),[...P(-9,13),...P(-12,21)],[...P(4,24),...P(19,17)],[...P(12,12),...P(9,7)],P(9,1)]);shape(g,P(1,-1),[P(1,-6),[...P(-5,-9),...P(-7,-15)],[...P(4,-17),...P(14,-12)],[...P(9,-9),...P(7,-5)],P(7,-1)]);red(()=>shape(g,P(-3,2),[[...P(-12,9),...P(-23,6)],P(-14,1),[...P(-14,-3),...P(-22,-6)],P(-3,-2)]))}}
// head and what is on it; (x, y) is the middle of the head, d = 1 looks right
function head(g,who,x,y,red){limb(g,[x-1,y+1,8],[x+1.5,y-1,8]);shape(g,[x+6,y-4],[[x+10.5,y+1.5],[x+7,y+3],[x+7,y+7],[x,y+9]]);
  if(who=='zhao'){shape(g,[x-10,y+5],[[x-11,y-6,x-7,y-15,x+1,y-18],[x+3,y-24],[x+4,y-17],[x+9,y-14,x+11,y-6,x+11,y-3],[x+2,y-4],[x-2,y+8]]);red(()=>shape(g,[x+2,y-22],[[x-8,y-40,x-34,y-40,x-56,y-26],[x-40,y-29,x-32,y-26,x-27,y-20],[x-20,y-26,x-8,y-22,x+3,y-18]]))}
  if(who=='guan'){shape(g,[x-10,y+4],[[x-13,y-8,x-9,y-15,x-1,y-15],[x+5,y-16,x+10,y-11,x+10,y-4],[x,y-4]]);shape(g,[x-6,y-12],[[x-14,y-20,x-22,y-16,x-34,y-2],[x-24,y-7,x-16,y-6,x-9,y-3]]);shape(g,[x+3,y+5],[[x+16,y+12,x+22,y+26,x+18,y+48],[x+12,y+36,x+4,y+30,x-2,y+12]])}
  if(who=='zhang'){shape(g,[x-10,y+4],[[x-12,y-10,x-6,y-15,x+1,y-15],[x+7,y-15,x+11,y-9,x+10,y-3],[x,y-4]]);const s=[];for(let i=0;i<11;i++){const a=-.5+i*.33;s.push([x+Math.cos(a)*(i%2?10:19)+1,y+2+Math.sin(a)*(i%2?10:19)])}shape(g,[x+8,y],[...s,[x-7,y+2]]);shape(g,[x-8,y-10],[[x-18,y-14],[x-13,y-7],[x-20,y-3],[x-9,y-2]])}
  if(who=='zhuge'){shape(g,[x-9,y+3],[[x-11,y-8],[x-10,y-26],[x+7,y-28],[x+10,y-8],[x+10,y-4],[x,y-4]]);shape(g,[x-9,y-10],[[x-20,y-4,x-24,y+8,x-30,y+22],[x-20,y+14,x-14,y+8,x-9,y+2]]);shape(g,[x+3,y+7],[[x+9,y+14,x+9,y+22,x+6,y+30],[x+2,y+22,x,y+14,x-1,y+9]])}
  if(who=='lv'){shape(g,[x-10,y+5],[[x-12,y-7],[x-9,y-14],[x-8,y-22],[x-3,y-16],[x+1,y-26],[x+5,y-16],[x+11,y-21],[x+10,y-10],[x+11,y-3],[x+2,y-4],[x-2,y+8]]);red(()=>{for(const[k,h]of[[1,0],[.86,14]]){const p=[];for(let i=0;i<=9;i++){const t=i/9;p.push([x+1-t*78*k-Math.sin(t*3.1)*3,y-15-Math.sin(t*2.5)*(62-h)*k+t*t*12,1.9*(1-t*.75)])}limb(g,...p)}})}
  if(who=='sun'){limb(g,[x-4,y-6,6.5],[x+1,y-8,6]);limb(g,[x-8,y-15,5.2],[x-6,y-13,5]);limb(g,[x+3,y-17,5],[x+3,y-14,5]);red(()=>{limb(g,[x-8,y-14,2.2],[x-26,y-22,2.4],[x-46,y-8,2],[x-66,y-14,.5]);limb(g,[x-8,y-12,2],[x-24,y-10,2.2],[x-40,y+6,1.8],[x-58,y+6,.5])})}}
const cape=(g,x,y,k=1)=>shape(g,[x,y-6],[[x-34*k,y-18,x-58*k,y+14,x-104*k,y-6],[x-94*k,y+4],[x-116*k,y+10],[x-96*k,y+17],[x-106*k,y+30],[x-70*k,y+34,x-40*k,y+52,x-10,y+46]]);
function horse(g){                                                                // on its hind legs, looking right
  limb(g,[-27,-88,21],[-15,-60,13.5],[-41,-35,6.2],[-39,-10,3.7],[-33,-3,4.6]);shape(g,[-41,-6],[[-31,-6],[-25,0],[-41,0]]);
  limb(g,[46,-132,14],[60,-114,9],[85,-112,5.6],[86,-87,3.6],[82,-77,4.2]);shape(g,[80,-81],[[87,-78],[83,-69],[75,-74]]);
  limb(g,[-20,-96,27],[10,-119,25.5],[41,-149,25]);limb(g,[-21,-90,24],[0,-66,14.5],[-24,-38,6.8],[-15,-12,4],[-9,-4,4.8]);shape(g,[-17,-7],[[-7,-7],[0,0],[-17,0]]);
  limb(g,[50,-140,14],[69,-129,9.4],[96,-140,5.8],[107,-117,3.7],[111,-107,4.3]);shape(g,[108,-111],[[116,-109],[115,-98],[106,-102]]);
  limb(g,[43,-156,23],[61,-184,15.5],[69,-207,11],[75,-217,9]);limb(g,[74,-215,9.6],[86,-208,9.4],[99,-194,6.6],[107,-184,5.6]);shape(g,[68,-220],[[70,-237],[77,-223]]);shape(g,[76,-222],[[81,-236],[83,-219]]);
  shape(g,[70,-228],[[58,-226,40,-222,20,-232],[34,-216],[14,-214],[34,-204],[12,-196],[32,-190],[14,-178],[34,-176],[50,-190]]);
  shape(g,[-40,-112],[[-62,-126,-84,-112,-122,-124],[-104,-108],[-134,-98],[-106,-92],[-124,-72],[-92,-76,-66,-84,-42,-94]])}
export function ride(g,who,red,lit){
  if(who=='zhuge')return stand(g,red);
  cape(g,-6,-206,1);horse(g);lit(g,(g,red)=>{const h=[4,-236],spear=[[-66,-140],[50,-336]];
  limb(g,[0,-142,12.5],[-3,-164,11],[-1,-190,14.5],[0,-212,12],[2,-224,6]);limb(g,[2,-142,11.5],[30,-134,9],[25,-107,6.2],[35,-101,3.8]);shape(g,[-14,-152],[[16,-160,30,-150,38,-126],[20,-118],[-6,-122]]);limb(g,[-11,-213,9],[-15,-207,8]);limb(g,[11,-211,8.5],[14,-205,7.5]);
  if(who=='sun'){limb(g,[8,-212,6.4],[30,-220,5.2],[56,-226,4]);limb(g,[-10,-212,7],[-34,-218,5.6],[-10,-225,4.2]);g.lineWidth=3;g.strokeStyle=g.fillStyle;g.beginPath();g.arc(30,-228,42,-1.25,1.05);g.stroke();g.lineWidth=.9;g.beginPath();g.moveTo(43.2,-268);g.lineTo(-10,-225);g.lineTo(50.9,-191.6);g.stroke();limb(g,[-14,-225,.9],[86,-228,.9]);shape(g,[85,-232.5],[[98,-228],[85,-223.5]])}
  else{const m=on(...spear,.5);weapon(g,who,...spear,red);limb(g,[-11,-211,8],[-30,-222,6.8],[m[0]-4,m[1]+4,5.2]);limb(g,[11,-210,7.6],[31,-192,6],[50,-196,4.8])}
  head(g,who,...h,red)});g.lineWidth=1;g.strokeStyle=g.fillStyle;if(who!='sun'){g.beginPath();g.moveTo(50,-196);g.quadraticCurveTo(74,-184,100,-190);g.stroke()}}
function stand(g,red){                                                             // 诸葛亮: a robe in the wind, the feather fan held out
  shape(g,[8,-196],[[-26,-200,-30,-150,-70,-120],[-58,-112],[-92,-84],[-66,-84],[-94,-50],[-62,-58],[-74,-14],[-46,-26],[-40,0],[34,0],[44,-40,30,-90,34,-140],[34,-170,32,-190,20,-198]]);limb(g,[10,-188,14],[14,-160,16],[12,-110,20],[4,-50,24]);
  shape(g,[20,-194],[[44,-186,60,-178,78,-182],[84,-174],[80,-150],[66,-128],[52,-152,40,-160,20,-160]]);limb(g,[74,-178,5.5],[86,-186,4.6]);limb(g,[84,-184,1.6],[98,-206,1.6]);for(let i=-4;i<=4;i++){const a=-1.02+i*.2,l=46-Math.abs(i)*2.4;limb(g,[97,-205,2],[97+Math.cos(a)*l*.6,-205+Math.sin(a)*l*.6,5.2],[97+Math.cos(a)*l,-205+Math.sin(a)*l,1.6])}
  head(g,'zhuge',16,-214,red)}
export function fallen(g,who,red){                                                 // on one knee behind the planted weapon, arrows in the back
  const a=[50,4],b=[42,-176];
  shape(g,[-6,-104],[[-40,-100,-52,-54,-96,-34],[-84,-26],[-112,-10],[-84,-8],[-92,2],[20,2],[20,-40]]);
  limb(g,[-14,-34,17],[-36,-12,11],[-62,-5,7],[-78,-4,4]);limb(g,[-12,-38,16],[18,-50,12],[24,-22,8],[24,-4,6],[36,-2,4]);limb(g,[-14,-40,17],[-4,-64,14.5],[10,-88,16],[22,-100,7]);limb(g,[2,-94,10],[8,-88,9]);
  if(who=='sun'||who=='zhuge'){limb(g,[...a,1.8],[...b,1.4]);red(()=>shape(g,[42,-174],[[70,-184,84,-160,112,-170],[104,-158],[118,-146],[98,-140],[108,-122],[82,-128,66,-112,44.5,-120]]))}else weapon(g,who,a,b,red);
  limb(g,[14,-92,8.5],[34,-78,6.4],[47,-92,5]);limb(g,[6,-92,8],[26,-68,6.4],[48,-76,5]);
  g.save();g.translate(33,-108);g.rotate(.62);head(g,who,0,0,red);g.restore();
  for(const[x,y,q]of[[-10,-84,-2.5],[-20,-66,-2.72],[2,-102,-2.2],[-30,-40,-2.85]]){const c=Math.cos(q),s=Math.sin(q);limb(g,[x,y,.9],[x+c*42,y+s*42,.9]);shape(g,[x+c*42,y+s*42],[[x+c*52-s*4,y+s*52+c*4],[x+c*46,y+s*46],[x+c*52+s*4,y+s*52-c*4]])}
  for(const[x,h,t]of[[-128,46,.3],[-150,34,-.2],[92,40,-.35],[120,52,.18],[138,30,.4],[78,28,.15]]){limb(g,[x,3,.9],[x+t*h,-h,.9]);shape(g,[x+t*h,-h],[[x+t*h-4,-h-9],[x+t*h,-h-5],[x+t*h+4,-h-9]])}}
