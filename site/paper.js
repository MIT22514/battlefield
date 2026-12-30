// The battle report: one upright picture, 1080 by 1440, with the hero on the field and the numbers below.
export const W0=1080,H0=1440,SCENE=930;
const INK='#2a1d13',SOFT='#6a5543',PAPER='#fbf1dc',RED='#b3261c',BLUE='#1f4a78';
export function draw(scene,o){const c=document.createElement('canvas');c.width=W0;c.height=H0;const g=c.getContext('2d'),sans=(w,s)=>`${w} ${s}px "${o.sans}","PingFang SC","Hiragino Sans",sans-serif`,brush=s=>`${s}px ${o.brush}`,M=64,main=o.side=='long'?RED:BLUE;
  const fit=(t,font,s,max)=>{g.font=font(s);while(s>20&&g.measureText(t).width>max)g.font=font(s-=2);return s};
  g.fillStyle='#f0c98d';g.fillRect(0,0,W0,H0);const sky=g.createLinearGradient(0,0,0,SCENE);sky.addColorStop(0,'#f0b56a');sky.addColorStop(.3,'#f6d3a0');sky.addColorStop(1,'#d9c79d');g.fillStyle=sky;g.fillRect(0,0,W0,SCENE);g.drawImage(scene,0,0,W0,SCENE);
  let f=g.createLinearGradient(0,0,0,300);f.addColorStop(0,'#fbf1dcee');f.addColorStop(1,'#fbf1dc00');g.fillStyle=f;g.fillRect(0,0,W0,300);f=g.createLinearGradient(0,SCENE-190,0,SCENE);f.addColorStop(0,'#fbf1dc00');f.addColorStop(1,PAPER);g.fillStyle=f;g.fillRect(0,SCENE-190,W0,191);g.fillStyle=PAPER;g.fillRect(0,SCENE,W0,H0-SCENE);
  g.textBaseline='alphabetic';g.fillStyle=INK;g.textAlign='left';const n=fit(o.name,brush,176,560);g.fillText(o.name,M,56+n*.86);const wide=g.measureText(o.name).width;
  // side, leverage and market as a banner beside the name
  g.font=sans(900,44);const bw=Math.min(W0-M-(M+wide+34),g.measureText(o.bet).width+52);fit(o.bet,s=>sans(900,s),44,bw-52);g.fillStyle=main;g.fillRect(M+wide+34,56+n*.86-74,bw,80);g.fillStyle='#fff3cf';g.fillText(o.bet,M+wide+60,56+n*.86-19);
  // the one big sentence
  const y=SCENE+118;if(o.big.length==3){const[a,b,z]=o.big;let s=190;const w=()=>{g.font=sans(700,s*.36);const p=g.measureText(a).width+g.measureText(z).width;g.font=sans(900,s);return p+g.measureText(b).width+40};while(w()>W0-2*M)s-=4;let x=M;g.font=sans(700,s*.36);g.fillStyle=INK;g.fillText(a,x,y);x+=g.measureText(a).width+20;g.font=sans(900,s);g.fillStyle=RED;g.fillText(b,x,y);x+=g.measureText(b).width+20;g.font=sans(700,s*.36);g.fillStyle=INK;g.fillText(z,x,y)}
  else{g.fillStyle=o.dead?RED:INK;fit(o.big[0],s=>sans(900,s),150,W0-2*M);g.fillText(o.big[0],M,y)}
  // how much of the way is left: the bar of the field
  const by=SCENE+158;g.fillStyle='#e6d3ab';g.fillRect(M,by,W0-2*M,22);g.fillStyle=o.dead?'#8a8178':o.hp>.5?'#4fb35a':o.hp>.22?'#f0b63c':'#ff4a2a';g.fillRect(M,by,(W0-2*M)*Math.max(.012,Math.min(1,o.hp)),22);
  g.fillStyle=INK;o.lines.forEach((t,i)=>{fit(t,s=>sans(i?500:700,s),36,W0-2*M);g.fillText(t,M,SCENE+238+i*54)});
  // both sides
  const py=SCENE+(o.lines.length>1?342:300),P=o.long[1],Q=o.short[1];g.font=sans(700,30);g.fillStyle=RED;g.fillText(o.long[0],M,py+30);const a=g.measureText(o.long[0]).width;g.fillStyle=BLUE;g.textAlign='right';g.fillText(o.short[0],W0-M,py+30);const b=g.measureText(o.short[0]).width,x0=M+a+22,x1=W0-M-b-22;g.fillStyle=BLUE;g.fillRect(x0,py+9,x1-x0,20);g.fillStyle=RED;g.fillRect(x0,py+9,(x1-x0)*P/(P+Q),20);
  g.textAlign='left';g.fillStyle=INK;fit(o.title,brush,48,390);g.fillText(o.title,M,H0-44);const t=g.measureText(o.title).width;g.fillStyle=SOFT;const rest=W0-2*M-t-30;[o.when+(o.site?'　'+o.site:''),o.foot].forEach((q,i)=>{fit(q,s=>sans(500,s),25,rest);g.textAlign='right';g.fillText(q,W0-M,H0-76+i*34)});
  return c}
