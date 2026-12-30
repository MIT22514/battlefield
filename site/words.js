// Every word the page says, in Chinese and in Japanese. b() makes a part bold. Add a language: copy one block, translate it, and give it a button in LANGS.
const two=n=>String(n).padStart(2,'0'),clock=(t,h)=>new Date((t+h*3600)*1e3);
export const LANGS=[['zh','中文'],['ja','日本語']];
export const WORDS={
zh:{lang:'zh-CN',hours:8,title:'多空战场',brush:'"Ma Shan Zheng","Kaiti SC",serif',
  money:m=>m>=100?(m/100).toFixed(m>=1000?1:2)+' 亿':m>=1?Math.round(m*100).toLocaleString('en')+' 万':(m*100).toFixed(m<.1?1:0)+' 万',dollar:'美元',dollars:m=>m>=100?[(m/100).toFixed(m>=1000?1:2),' 亿刀']:[Math.round(m*100).toLocaleString('en'),' 万刀'],
  clan:{long:['汉军','多头','汉'],short:['曹军','空头','曹']},chief:'帅',
  arms:[['步卒','1 万美元以下'],['弓弩手','1 万到 10 万美元'],['骑兵','10 万到 100 万美元'],['投石车','100 万到 1000 万美元'],['主帅','1000 万美元以上']],
  hero:{zhao:['赵云','赵'],guan:['关羽','关'],zhang:['张飞','张'],zhuge:['诸葛亮','诸葛'],lv:['吕布','吕'],sun:['孙尚香','孙']},
  coin:{btc:'比特币',nq:'纳斯达克 100'},short:{btc:'比特币',nq:'纳指'},
  when:t=>{const d=clock(t,8);return `${d.getUTCMonth()+1} 月 ${d.getUTCDate()} 日 ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`},hm:t=>clock(t,8).toISOString().slice(11,16),
  buy:'买单 ',sell:'卖单 ',days:'前三天',biggest:(p,v)=>`最大的${p} ${v}`,price:'现价 ',
  odds:v=>v>=99.5?'几乎必定':v>=10?Math.round(v)+'%':v>=.95?v.toFixed(0)+'%':v>0?'不到 1%':'没发生过',
  people:(p,n)=>`${p} ${n} 户`,times:L=>L+' 倍',side:{long:'做多',short:'做空'},
  head:(down,far)=>[down?'跌 ':'涨 ',far,' 就倒下'],gone:b=>['这个价进场，',b('现在已经爆了')],safe:b=>['1 倍做多，',b('爆不了')],never:'价格归零才会倒下。',lost:b=>['已经',b('倒下了')],
  line:(L,s,liq,p)=>`${L} 倍${s}，爆仓价 ${liq}，现价 ${p}`,liq:(v,slim)=>`爆仓价 ${v}${slim?'，':'。今年随便挑个时刻进场，'}`,week:(p,b)=>['一周内倒下的'+(/没/.test(p)?'事 ':'机会 '),b(p)],
  day:(p,b)=>['一天内倒下的机会 ',b(p)],before:(n,s,b)=>['退到那里之前，',b(n),` 个${s}先倒`],than:(p,s,b)=>['你比 ',b(p),` 的${s}都容易倒`],
  death:(h,v)=>`${h}的爆仓线 ${v}`,fell:h=>`${h}倒下了`,pnl:(h,w)=>`${h} ${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%`,
  old:(t,b)=>[`这是 ${t} 的战场。`],still:(t,slim)=>slim?`${t} 的真账户，推价格看谁倒`:`场上是 ${t} 的真账户。推一推价格，或者重播 12 月 20 日，看你活不活得下来。`,
  live:(t,slim)=>slim?`价格实时跳，小兵是 ${t} 的真账户`:`价格实时在跳，场上是 ${t} 的真账户。推一推价格，或者重播 12 月 20 日，看你活不活得下来。`,
  pushed:(down,x,p,n,s,b)=>[`${down?'跌':'涨'} ${x}% 到 ${p}，`,b(`${n} 个${s}倒下`)],forced:v=>`，${v}美元被强平`,too:h=>`，${h}也倒了。`,stands:h=>`，${h}还站着。`,
  toward:(down,p)=>`价格${down?'跌':'涨'}向 ${p}…`,show:(down,p,h)=>`先演示一遍：价格${down?'跌':'涨'}到 ${p}，${h}会怎样…`,shown:(p,h)=>`到了 ${p}，${h}就倒在这条红线上。`,turn:'轮到你了：换个人，换个倍数，拖一拖下面的价格。',
  film:t=>`12 月 20 日，从 ${t} 开始（北京时间）`,count:(t,x,y,b)=>[`${t}，对面倒了 `,b(x),' 人，自己这边倒了 ',b(y),' 人'],fellat:(h,t)=>`，${h} ${t} 倒下`,
  day1:(d,l,s)=>`这一天最多跌 ${d}%，真有 ${l} 个多头、${s} 个空头被强平。`,end0:h=>`${h}进场就爆了。`,end1:(h,t)=>`${h} ${t} 倒下。`,end2:(h,x)=>`${h}活下来了，最险的时候离爆仓 ${x}%。`,
  away:(ago,lo,hi,h,w)=>`你走了${ago}，价格最低 ${lo}，最高 ${hi}。${h}还站着，${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(1)}%。`,awaydead:(ago,p,h,t)=>`你走了${ago}，${t} 价格到了 ${p}，${h}倒下了。已经让他按现价重新上阵。`,ago:s=>s>=172800?` ${Math.round(s/86400)} 天`:s>=5400?` ${Math.round(s/3600)} 小时`:` ${Math.max(1,Math.round(s/60))} 分钟`,
  ui:{slider:'把价格推到',replay:'▶ 重播 12 月 20 日',replay0:'▶ 重播',how:'怎么看',down:'跌',up:'涨',reset:'复位',today:'回到今天',today0:'今天',me:'跟着我',all:'全景',card:'战报图',card0:'战报',other:'日本語',go:'出阵',swap:'换人',alarm:'快倒时叫我',alarmed:'快倒时会叫你',send:'发给朋友看',soon:'谁快倒了',money:'（美元）'},
  went:(h,p,live)=>live?`${h}出阵，${p} 进场。关掉网页也算数，下次来看${h}还站不站得住。`:`${h}出阵。推一推下面的价格，看${h}撑不撑得住。`,entered:p=>`进场 ${p}`,flow:['近 1 分钟买 ','卖 '],hit:(buy,v)=>`${buy?'买':'卖'} ${v}`,
  soon:(down,x)=>`${down?'跌':'涨'} ${x} 倒`,out:'倒了',alarm:(h,x)=>`${h}离爆仓只剩 ${x}`,copied:'链接复制好了，朋友打开看到的就是你这一仗。',guest:(h,bet,p,w)=>`朋友的${h}：${bet}，${p} 进场，现在${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%。想自己上阵，点“换人”。`,guestdead:(h,t)=>`朋友的${h} ${t} 倒下了。想自己上阵，点“换人”。`,tab:(h,x)=>`离爆仓 ${x}｜${h}`,
  snap:(t,live)=>`小兵的仓位是 ${t}（北京时间）的快照，${live?'网站会定时换新的一批，价格是实时的。':'不会自己更新。'}`,oldsnap:t=>`现在看的是 ${t}（北京时间）的快照。`,note:(l,s,few)=>`账户是一个个问出来的，押的钱合起来占全场多头的 ${l}%、空头的 ${s}%。`+(few?'押不到 1 万美元的小户十个里问一个，再按比例放大。':''),far:(l,s)=>`价格要动一半以上才打得到的没画出来：多头里占 ${l}%，空头里占 ${s}%。`,stands4:n=>`，一个顶 ${n} 户`,
  tip:{never:'爆不了',at:(down,p)=>`${down?'跌':'涨'}到 ${p} 爆`,win:'正在赚',lose:'正在亏',big:(s,a,v,L,e,o,w)=>`${s}${a}，押 ${v}美元，${L} 倍，${e} 进场，${o}，${w}`,small:(s,a,n,r,o,w)=>`${s}${a}，${n>1?n+' 户，':''}每户${r}，${o}，${w}`},
  comma:'，',broken:'没画出来，刷新一下试试',
  card:{line:{zhao:['一身是胆','折戟长坂','子龙在此'],guan:['过关斩将','败走麦城','单刀赴会'],zhang:['万夫莫敌','醉失徐州','横矛立马'],zhuge:['神机妙算','星落秋风','稳坐空城'],lv:['天下无双','命丧白门楼','虎牢关前'],sun:['枭姬出阵','赔了夫人','枕戈待旦']},
    great:'封神',big:'大捷',won:'告捷',saved:'丝血翻盘',dead:'阵亡',bleeding:'血战',ahead:'小胜',held:'死守',even:'对峙',vow:'还能扛',bet:(s,L)=>`${s} ${L} 倍`,
    vowsub:(down,p,h)=>`${down?'跌':'涨'}到 ${p}，${h}就倒下`,safe:'价格归零才会倒下',turn:x=>`100 块变 ${x} 块`,prices:(e,p)=>`进场 ${e}　现价 ${p}`,end:(e,p)=>`进场 ${e}　收在 ${p}`,if:(e,p)=>`进场 ${e}　到了 ${p}`,fell:(e,p)=>`进场 ${e}　倒在 ${p}`,
    film:'12 月 20 日实战重演',push:'沙盘推演，不是真的',
    top:s=>`收益率超过全场${s}`,near:'最险时离爆仓',gap:'离爆仓还有',days:'守了',lasted:'撑了',week:'一周内倒下的机会',foes:s=>`斩落${s}`,mates:s=>`一起倒下的${s}`,lost:'一起被强平',back:down=>`倒下之后又${down?'涨回':'跌回'}`,moved:down=>`价格只${down?'跌':'涨'}了`,first:s=>`比我先倒的${s}`,facing:s=>`对面的${s}`,own:s=>`身边的${s}`,
    span:s=>s<5400?[Math.max(1,Math.round(s/60)),' 分钟']:s<172800?[Math.floor(s/3600),' 小时',...(s<86400&&s%3600>=120?[Math.floor(s%3600/60),' 分']:[])]:[Math.floor(s/86400),' 天'],
    foot:'小兵全是 Hyperliquid 上的真账户，不是买卖建议',save:'存图',share:'分享',hold:'手机长按图片存下来，电脑点右键另存。',close:'关上',offer:'看战报'},
  html:{wait:'两军列阵中',h2:'选一个人上阵',lev:'倍数',risky:'倍数下面的数：一周内倒下的机会，按今年算',entry:'进场价',same:'用现价',how:`<p><b>你守在现价这条前线上。</b>价格往你这边走，你就往前冲杀；反着走，你就被打退。身后那条红线是你的爆仓价，退到那里就倒下。倍数越高，红线离你越近。血条是离红线还有多远。</p>
<p><b>两边成片的小兵全是真账户。</b>他们站在自己的爆仓价上，前线推过去就倒，衣服褪色的正在亏。兵种看押了多少钱：</p><ul id="arms"></ul>
<p><b>机会怎么算的。</b>拿今年每个小时当一次进场，看之后一天、一周有没有碰到这么远。只说过去，不是预测。</p>
<p><b>别拿这张图猜涨跌。</b>我们测过，哪边快爆仓的人多，价格并不会专门往那边走。</p>
<p><b>城墙是挂着没成交的单，</b>每边只画最厚的一道。价格要过去，得先把它吃光。</p>
<p id="far"></p><p>你的爆仓价按逐仓估算，只算进场价、倍数和维持保证金（比特币 0.4%，纳斯达克 1%），没算手续费和资金费，以交易所显示的为准。</p>
<p>左右站哪里没有意思，只看前后。紧跟着你打的那一小队、箭、石头、军旗、树和山是画上去的。</p>
<p>今天的仓位、K 线和挂单直接来自 Hyperliquid 的公开接口。12 月 20 日的来自 <a href="https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir">Hydromancer Reservoir</a>（CC BY 4.0），那天的挂单和倒下的机会用的是币安合约。不显示钱包地址，也不是买卖建议。</p><p id="when"></p>`}},
ja:{lang:'ja',hours:9,title:'ロング・ショート合戦',brush:'"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif',
  money:m=>m>=100?(m/100).toFixed(m>=1000?1:2)+' 億':m>=1?Math.round(m*100).toLocaleString('en')+' 万':(m*100).toFixed(m<.1?1:0)+' 万',dollar:'ドル',dollars:m=>m>=100?[(m/100).toFixed(m>=1000?1:2),' 億ドル']:[Math.round(m*100).toLocaleString('en'),' 万ドル'],
  clan:{long:['漢軍','ロング','漢'],short:['曹軍','ショート','曹']},chief:'帥',
  arms:[['歩兵','1 万ドル未満'],['弓兵','1 万〜10 万ドル'],['騎兵','10 万〜100 万ドル'],['投石車','100 万〜1000 万ドル'],['総大将','1000 万ドル以上']],
  hero:{zhao:['趙雲','趙'],guan:['関羽','関'],zhang:['張飛','張'],zhuge:['諸葛亮','諸葛'],lv:['呂布','呂'],sun:['孫尚香','孫']},
  coin:{btc:'ビットコイン',nq:'ナスダック 100'},short:{btc:'BTC',nq:'NQ100'},
  when:t=>{const d=clock(t,9);return `${d.getUTCMonth()+1}月${d.getUTCDate()}日 ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`},hm:t=>clock(t,9).toISOString().slice(11,16),
  buy:'買い板 ',sell:'売り板 ',days:'直近3日',biggest:(p,v)=>`最大の${p} ${v}`,price:'現在値 ',
  odds:v=>v>=99.5?'ほぼ確実':v>=10?Math.round(v)+'%':v>=.95?v.toFixed(0)+'%':v>0?'1% 未満':'今年は一度もなし',
  people:(p,n)=>`${p} ${n} 口座`,times:L=>L+' 倍',side:{long:'ロング',short:'ショート'},
  head:(down,far,slim)=>slim?['あと ',far,' で討死']:['あと ',far,down?' 下がると討死':' 上がると討死'],gone:b=>['その値段では ',b('もう討死')],safe:b=>['1 倍ロングは ',b('討死しない')],never:'価格がゼロになるまで倒れません。',lost:b=>['は',b('討死')],
  line:(L,s,liq,p)=>`${L} 倍${s}、ロスカット価格 ${liq}、現在値 ${p}`,liq:(v,slim)=>slim?`清算 ${v}、`:`ロスカット価格 ${v}。今年のどの時刻に入っても、`,week:(p,b,slim)=>[slim?'1週間の討死率 ':'1週間以内に討死する確率 ',b(p)],
  day:(p,b)=>['1日以内に討死する確率 ',b(p)],before:(n,s,b)=>[`先に倒れる${s}：`,b(n),' 人'],than:(p,s,b)=>[`${s}全体の `,b(p),' より倒れやすい'],
  death:(h,v)=>`${h}のロスカット線 ${v}`,fell:h=>`${h}、討死`,pnl:(h,w)=>`${h} ${w>=0?'+':'−'}${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%`,
  old:t=>[`${t}の戦場です。`],still:(t,slim)=>slim?`${t}の実在の口座。価格を動かそう`:`立っているのは ${t}の実在の口座。価格を動かすか、12月20日を再生して、生き残れるか試してください。`,
  live:(t,slim)=>slim?`価格はリアルタイム、兵は ${t}の実在の口座`:`価格はリアルタイム、兵は ${t}の実在の口座。価格を動かすか、12月20日を再生して、生き残れるか試してください。`,
  pushed:(down,x,p,n,s,b)=>[`${x}% ${down?'下げて':'上げて'} ${p}、`,b(`${s} ${n} 人が討死`)],forced:v=>`、${v}ドルが強制ロスカット`,too:h=>`、${h}も倒れた。`,stands:h=>`、${h}はまだ立っている。`,
  toward:(down,p)=>`価格が ${p} へ${down?'下落中':'上昇中'}…`,show:(down,p,h)=>`まずはお手本：価格が ${p} まで${down?'下がる':'上がる'}と、${h}は…`,shown:(p,h)=>`${p}。${h}はこの赤い線で倒れます。`,turn:'次はあなたの番。武将や倍率を変えて、下の価格を動かしてみてください。',
  film:t=>`12月20日 ${t} から（日本時間）`,count:(t,x,y,b)=>[`${t}　敵の討死 `,b(x),' 人、味方の討死 ',b(y),' 人'],fellat:(h,t)=>`、${h}は ${t} に討死`,
  day1:(d,l,s)=>`この日は最大 ${d}% 下落。実際にロング ${l} 口座、ショート ${s} 口座が強制ロスカット。`,end0:h=>`${h}は入った瞬間に討死。`,end1:(h,t)=>`${h}は ${t} に討死。`,end2:(h,x)=>`${h}は生き残った。一番危ない時でロスカットまで ${x}%。`,
  away:(ago,lo,hi,h,w)=>`${ago}ぶりです。安値 ${lo}、高値 ${hi}。${h}はまだ立っています（${w>=0?'+':'−'}${Math.abs(w).toFixed(1)}%）。`,awaydead:(ago,p,h,t)=>`${ago}ぶりです。${t} に価格が ${p} に届き、${h}は討死しました。現在値で再出陣しています。`,ago:s=>s>=172800?`${Math.round(s/86400)}日`:s>=5400?`${Math.round(s/3600)}時間`:`${Math.max(1,Math.round(s/60))}分`,
  ui:{slider:'価格を動かす',replay:'▶ 12月20日を再生',replay0:'▶ 再生',how:'見かた',down:'下げ',up:'上げ',reset:'戻す',today:'今日に戻る',today0:'今日',me:'武将を追う',all:'全景',card:'戦報を作る',card0:'戦報',other:'中文',go:'出陣',swap:'武将を変える',alarm:'危ない時に知らせる',alarmed:'危ない時に知らせます',send:'友達に送る',soon:'次に倒れるのは',money:'（ドル）'},
  went:(h,p,live)=>live?`${h}、${p} で出陣。ページを閉じても戦いは続きます。次に来た時、まだ立っているでしょうか。`:`${h}、出陣。下の価格を動かして、耐えられるか試してください。`,entered:p=>`参戦 ${p}`,flow:['直近1分 買い ','売り '],hit:(buy,v)=>`${buy?'買い':'売り'} ${v}`,
  soon:(down,x)=>`${down?'−':'+'}${x}`,out:'討死',alarm:(h,x)=>`${h}、ロスカットまで残り ${x}`,copied:'リンクをコピーしました。開いた人には、あなたのこの一戦が見えます。',guest:(h,bet,p,w)=>`友達の${h}：${bet}、${p} で参戦、いま ${w>=0?'+':'−'}${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%。自分でも戦うなら「武将を変える」を。`,guestdead:(h,t)=>`友達の${h}は ${t} に討死しました。自分でも戦うなら「武将を変える」を。`,tab:(h,x)=>`残り ${x}｜${h}`,
  snap:(t,live)=>`兵の位置は ${t}（日本時間）の時点です。${live?'兵は定期的に入れ替わり、価格はリアルタイムです。':'自動では更新されません。'}`,oldsnap:t=>`いま見ているのは ${t}（日本時間）の時点です。`,note:(l,s,few)=>`口座は一つずつ調べたもので、金額では全体のロングの ${l}%、ショートの ${s}% にあたります。`+(few?'1 万ドル未満の口座は 10 口座に 1 つを調べ、その分を拡大しています。':''),far:(l,s)=>`価格が半分以上動かないと届かない口座は描いていません：ロングの ${l}%、ショートの ${s}%。`,stands4:n=>`、1 体で ${n} 口座`,
  tip:{never:'ロスカットなし',at:(down,p)=>`${p} まで${down?'下がる':'上がる'}と討死`,win:'含み益',lose:'含み損',big:(s,a,v,L,e,o,w)=>`${s}の${a}、${v}ドル、${L} 倍、${e} で参戦、${o}、${w}`,small:(s,a,n,r,o,w)=>`${s}の${a}、${n>1?n+' 口座、':''}各${r}、${o}、${w}`},
  comma:'、',broken:'描けませんでした。再読み込みしてください',
  card:{line:{zhao:['一身是胆','長坂に散る','子龍見参'],guan:['千里独行','麦城に散る','単刀赴会'],zhang:['万夫不当','酒に敗れる','仁王立ち'],zhuge:['神算鬼謀','星落秋風','空城の計'],lv:['天下無双','白門楼に散る','虎牢関'],sun:['弓腰姫見参','弓折れ矢尽く','臨戦態勢']},
    great:'軍神',big:'大勝利',won:'勝利',saved:'起死回生',dead:'討死',bleeding:'血戦',ahead:'優勢',held:'死守',even:'対峙',vow:'あと',bet:(s,L)=>`${s} ${L} 倍`,
    vowsub:(down,p)=>`${p} まで${down?'下がる':'上がる'}と討死`,safe:'ゼロになるまで倒れない',turn:x=>`元手 100 が ${x} に`,prices:(e,p)=>`参戦 ${e}　現在値 ${p}`,end:(e,p)=>`参戦 ${e}　終値 ${p}`,if:(e,p)=>`参戦 ${e}　到達 ${p}`,fell:(e,p)=>`参戦 ${e}　討死 ${p}`,
    film:'12月20日の相場で再現',push:'もしもの話です',
    top:s=>`利益率で上回った${s}`,near:'最も危ない時の残り',gap:'討死までの残り',days:'持ちこたえた時間',lasted:'生存時間',week:'1週間以内の討死率',foes:s=>`討ち取った${s}`,mates:s=>`共に散った${s}`,lost:'強制ロスカット総額',back:down=>`討死後の${down?'反発':'反落'}`,moved:down=>`値動きはたった${down?'の下げ':'の上げ'}`,first:s=>`先に倒れる${s}`,facing:s=>`向かい合う${s}`,own:s=>`味方の${s}`,
    span:s=>s<5400?[Math.max(1,Math.round(s/60)),'分']:s<172800?[Math.floor(s/3600),'時間',...(s<86400&&s%3600>=120?[Math.floor(s%3600/60),'分']:[])]:[Math.floor(s/86400),'日'],
    foot:'兵は Hyperliquid の実在の口座、投資助言ではありません',save:'画像を保存',share:'シェア',hold:'スマホは画像を長押し、パソコンは右クリックで保存できます。',close:'閉じる',offer:'戦報を見る'},
  html:{wait:'両軍、布陣中',h2:'武将を選ぶ',lev:'倍率',risky:'倍率の下の数字：1週間以内に討死する確率',entry:'参戦値',same:'現在値',how:`<p><b>あなたの武将は、現在値という前線に立っています。</b>価格が味方の側に動けば前へ攻め込み、逆に動けば押し戻されます。後ろの赤い線がロスカット価格で、そこまで下がると討死。倍率が高いほど赤い線は近くなります。体力ゲージは赤い線までの残りです。</p>
<p><b>両側の兵はすべて実在の口座です。</b>それぞれ自分のロスカット価格に立ち、前線が届くと倒れます。色あせた兵は含み損。兵の種類は金額で決まります：</p><ul id="arms"></ul>
<p><b>確率の出し方。</b>今年の毎時を一回ずつの参戦とみなし、その後の1日、1週間でそこまで動いたかを数えました。過去の話で、予測ではありません。</p>
<p><b>この図で値動きは当てられません。</b>検証したところ、ロスカットが近い人が多い側へ価格が動くわけではありませんでした。</p>
<p><b>城壁は、まだ約定していない注文です。</b>両側とも一番厚いところだけを描いています。</p>
<p id="far"></p><p>あなたのロスカット価格は分離マージンの概算です。参戦価格、倍率、維持証拠金（ビットコイン 0.4%、ナスダック 1%）だけで計算し、手数料と資金調達料は含みません。正確な値は取引所の表示をご覧ください。</p>
<p>左右の位置に意味はなく、見るのは前後だけです。武将のそばで戦う小隊、矢、石、旗、木、山は演出です。</p>
<p>今日の建玉、ローソク足、注文板は Hyperliquid の公開データ。12月20日は <a href="https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir">Hydromancer Reservoir</a>（CC BY 4.0）、その日の注文板と確率はバイナンスの先物を使っています。ウォレットのアドレスは表示しません。売買をすすめるものでもありません。</p><p id="when"></p>`}}};
// the reader's language: what they chose last time, else the browser's
export const first=()=>{try{const v=localStorage.getItem('battle-lang');if(WORDS[v])return v}catch{}return /^ja/i.test(navigator.language||'')?'ja':'zh'};
