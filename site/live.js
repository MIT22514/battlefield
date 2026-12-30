// The live price, straight from Hyperliquid's public interface to the visitor's browser. Inside claude.ai a page may not connect to anything, so there it stays a snapshot.
export const LIVE=!/claude/.test(location.hostname)&&!/[?&]still/.test(location.search);
// the address on the report picture and in links to a friend
export const HOME=/claude/.test(location.hostname)?'https://mit22514.github.io/battlefield/':location.origin+location.pathname.replace(/index\.html$/,'');
const REST='https://api.hyperliquid.xyz/info',WS='wss://api.hyperliquid.xyz/ws';
const ask=async q=>{const r=await fetch(REST,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(q)});if(!r.ok)throw new Error(r.status);return r.json()};
// middle of the best bid and offer, a few times a second, and every trade (coin, bought or sold, dollars); joins again by itself after a break
export function connect(coins,onPrice,onTrade){let wait=1e3,beat=0;const key=Object.fromEntries(Object.entries(coins).map(([k,c])=>[c,k]));
  const open=()=>{const s=new WebSocket(WS);let ping=0;s.onopen=()=>{wait=1e3;for(const coin of Object.values(coins))for(const type of['bbo','trades'])s.send(JSON.stringify({method:'subscribe',subscription:{type,coin}}));ping=setInterval(()=>s.readyState==1&&s.send('{"method":"ping"}'),4e4)};
    s.onmessage=e=>{const d=JSON.parse(e.data);if(d.channel=='trades'){const sum={};for(const t of d.data){if(Date.now()-t.time>8e3)continue;const q=t.coin+(t.side=='B'?'+':'-');sum[q]=(sum[q]||0)+t.px*t.sz}for(const q in sum)onTrade(key[q.slice(0,-1)],q.endsWith('+'),sum[q]);return}if(d.channel!='bbo')return;const[b,a]=d.data.bbo,k=key[d.data.coin];if(k&&b&&a){beat=Date.now();onPrice(k,(+b.px+ +a.px)/2)}};
    s.onclose=()=>{clearInterval(ping);setTimeout(open,wait=Math.min(6e4,wait*2))};s.onerror=()=>s.close()};
  open();return()=>beat}
// highs and lows since t (seconds): minutes for the last three days, hours before that
export async function candles(coin,t){const now=Date.now(),fine=now-t*1e3<2592e5,interval=fine?'1m':'1h';try{return(await ask({type:'candleSnapshot',req:{coin,interval,startTime:Math.floor(t*1e3),endTime:now}})).map(b=>({t:b.t/1e3,l:+b.l,h:+b.h}))}catch{return[]}}
// one account as the exchange has it at this moment: what is in it and every position (of the shares' exchange only the contract shown here)
export async function person(user,coin){const xyz=coin.includes(':'),[a,b]=await Promise.all([ask({type:'clearinghouseState',user}),xyz?ask({type:'clearinghouseState',user,dex:'xyz'}):null]),list=[...a.assetPositions,...(b?.assetPositions||[]).filter(p=>p.position.coin==coin)].map(({position:p})=>({coin:p.coin,s:Math.sign(p.szi),q:Math.abs(p.szi),n:+p.positionValue,won:+p.unrealizedPnl,e:+p.entryPx,l:+p.liquidationPx||0,v:p.leverage.value})).sort((x,y)=>(y.coin==coin)-(x.coin==coin)||y.n-x.n);
  return{worth:+a.marginSummary.accountValue+(b?+b.marginSummary.accountValue:0),list}}
