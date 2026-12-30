// Every word the page says, in Chinese and in Japanese. b() makes a part bold. Add a language: copy one block, translate it, and give it a button in LANGS.
const two=n=>String(n).padStart(2,'0'),clock=(t,h)=>new Date((t+h*3600)*1e3);
export const LANGS=[['zh','中文'],['ja','日本語']];
export const WORDS={
zh:{lang:'zh-CN',hours:8,title:'多空战场',brush:'"Ma Shan Zheng","Kaiti SC",serif',
  money:m=>m>=100?(m/100).toFixed(m>=1000?1:2)+' 亿':m>=1?Math.round(m*100).toLocaleString('en')+' 万':(m*100).toFixed(m<.1?1:0)+' 万',dollar:'美元',dollars:m=>m>=100?[(m/100).toFixed(m>=1000?1:2),' 亿刀']:[Math.round(m*100).toLocaleString('en'),' 万刀'],
  clan:{long:['汉军','多头','汉'],short:['曹军','空头','曹']},chief:'帅',
  arms:[['步卒','1 万美元以下'],['弓弩手','1 万到 10 万美元'],['骑兵','10 万到 100 万美元'],['投石车','100 万到 1000 万美元'],['主帅','1000 万美元以上']],
  hero:{zhao:['赵云','赵'],guan:['关羽','关'],zhang:['张飞','张'],zhuge:['诸葛亮','诸葛'],lv:['吕布','吕'],sun:['孙尚香','孙']},
  stars:{long:'刘备 黄忠 马超 魏延 姜维 庞统 徐庶 法正 严颜 关平 周仓 关兴 张苞 廖化 马岱 王平 刘封 陈到 糜竺 糜芳 简雍 孙乾 马谡 马良 蒋琬 费祎 李严 张翼 张嶷 吴懿 霍峻 向宠 邓芝 黄权 李恢 夏侯霸 赵统 赵广 诸葛瞻 诸葛尚 傅佥 罗宪 句扶 吴班 冯习 张南 雷铜 吴兰'.split(' '),short:'曹操 张辽 夏侯惇 许褚 典韦 徐晃 张郃 司马懿 夏侯渊 曹仁 庞德 于禁 乐进 李典 郭嘉 荀彧 贾诩 程昱 荀攸 曹洪 曹丕 曹植 曹真 曹休 曹彰 曹纯 文聘 臧霸 满宠 郝昭 郭淮 邓艾 钟会 司马师 司马昭 王双 孙礼 张虎 乐綝 朱灵 曹爽 陈泰 王基 毌丘俭 文鸯 诸葛诞 刘晔 蒋济'.split(' ')},colon:'：',tabs:{soon:'快倒了',fell:'刚倒下',win:'赚最多',lose:'亏最惨',big:'最大仓'},look:'看看是谁',who:{terms:(L,e,o)=>`${L} 倍，${e} 进场，${o}`,closed:'这个仓位他刚刚平掉了。',worth:v=>`合约账户里有 ${v}美元`,more:n=>`还有 ${n} 个仓位`,empty:'现在空仓',wait:'正在问交易所…',fresh:'刚从交易所查来的，每 6 秒更新',fail:'没连上交易所，点下面去核对。',copy:'复制地址',copied:'复制好了',check:'去 Coinglass 核对',shut:'关上'},before_:t=>t.trim()+'前',
  news:(n,sum,a,p,v)=>`过去一天至少 ${n} 个大户被强平，一共 ${sum}美元。最大的是${a}，${p} ${v}。`,obit:(p,L,e,t,q,n,w)=>`${p}${L?`，${L} 倍`:''}，${e} 进场，${t} 在 ${q} 被强平 ${n}美元，${w}`,earned:v=>`${v<0?'亏':'赚'} ${WORDS.zh.money(Math.abs(v))}`,
  place:(s,h,r,b)=>[...(h>=100?['谁都没你能扛']:h<1?[`场上的${s}里你几乎最先倒`]:['比 ',b(Math.round(h)+'%'),` 的${s}能扛`]),...(r==null?[]:r<1?['，收益率垫底']:['，收益率超过 ',b(r.toFixed(r%1?1:0)+'%')])],
  coin:{btc:'比特币',nq:'纳斯达克 100'},short:{btc:'比特币',nq:'纳指'},
  when:t=>{const d=clock(t,8);return `${d.getUTCMonth()+1} 月 ${d.getUTCDate()} 日 ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`},hm:t=>clock(t,8).toISOString().slice(11,16),
  buy:'买单 ',sell:'卖单 ',days:'前三天',biggest:(p,v,n)=>`最大的${p}${n?' '+n:''} ${v}`,price:'现价 ',
  odds:v=>v>=99.5?'几乎必定':v>=10?Math.round(v)+'%':v>=.95?v.toFixed(0)+'%':v>0?'不到 1%':'没发生过',
  people:(p,n)=>`${p} ${n} 户`,times:L=>L+' 倍',side:{long:'做多',short:'做空'},
  head:(down,far)=>[down?'跌 ':'涨 ',far,' 就倒下'],gone:b=>['这个价进场，',b('现在已经爆了')],safe:b=>['1 倍做多，',b('爆不了')],never:'价格归零才会倒下。',lost:b=>['已经',b('倒下了')],
  line:(L,s,liq,p)=>`${L} 倍${s}，爆仓价 ${liq}，现价 ${p}`,liq:v=>`爆仓价 ${v}　`,week:(p,b)=>['一周内倒下的'+(/没/.test(p)?'事 ':'机会 '),b(p)],
  day:(p,b)=>['一天内倒下的机会 ',b(p)],before:(n,s,b)=>['退到那里之前，',b(n),` 个${s}先倒`],than:(p,s,b)=>['你比 ',b(p),` 的${s}都容易倒`],
  death:(h,v)=>`${h}的爆仓线 ${v}`,fell:h=>`${h}倒下了`,pnl:(h,w)=>`${h} ${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%`,
  old:(t,b)=>[`这是 ${t} 的战场。`],still:()=>'小兵全是真账户，站的位置就是他的爆仓价。',
  live:()=>'小兵全是真账户，站的位置就是他的爆仓价。不信点一个主帅看看。',
  pushed:(down,x,p,n,s,b)=>[`${down?'跌':'涨'} ${x}% 到 ${p}，`,b(`${n} 个${s}倒下`)],forced:v=>`，${v}美元被强平`,too:h=>`，${h}也倒了。`,stands:h=>`，${h}还站着。`,
  toward:(down,p)=>`价格${down?'跌':'涨'}向 ${p}…`,show:(down,p,h)=>`要是${down?'跌':'涨'}到 ${p}…`,shown:(p,h)=>`到了 ${p}，${h}就倒在这条红线上。`,turn:'轮到你了，选个人，点出阵。',
  film:t=>`12 月 20 日，从 ${t} 开始（北京时间）`,count:(t,x,y,b)=>[`${t}，对面倒了 `,b(x),' 人，自己这边倒了 ',b(y),' 人'],fellat:(h,t)=>`，${h} ${t} 倒下`,
  day1:(d,l,s)=>`这一天最多跌 ${d}%，真有 ${l} 个多头、${s} 个空头被强平。`,end0:h=>`${h}进场就爆了。`,end1:(h,t)=>`${h} ${t} 倒下。`,end2:(h,x)=>`${h}活下来了，最险的时候离爆仓 ${x}%。`,
  away:(ago,h,w)=>`你走了${ago}，${h}还站着，${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(1)}%。`,awaydead:(ago,p,h,t)=>`你走了${ago}，${h} ${t} 倒在 ${p}，已经按现价重新上阵。`,ago:s=>s>=172800?` ${Math.round(s/86400)} 天`:s>=5400?` ${Math.round(s/3600)} 小时`:` ${Math.max(1,Math.round(s/60))} 分钟`,
  ui:{slider:'把价格推到',replay:'▶ 重播 12 月 20 日',replay0:'▶ 重播',how:'怎么看',down:'跌',up:'涨',reset:'复位',today:'回到今天',today0:'今天',me:'跟着我',all:'全景',card:'战报图',card0:'战报',other:'日本語',go:'出阵',swap:'自己上阵',change:'换人',back:'收兵',again:'再战',past:'战绩',alarm:'快倒时叫我',alarmed:'快倒时会叫你',send:'发给朋友看',soon:'真账户榜',money:''},
  rank:['新兵','伍长','都尉','校尉','偏将','将军','大将军'],next:(t,r)=>`再守${t}升${r}`,promoted:(h,r)=>`${h}升${r}了。`,gone0:'倒下了',
  past:{sum:(n,k)=>`出阵 ${n} 次，倒下 ${k} 次`,best:v=>`最好一仗 ${v}`,long:t=>`最长守了${t}`,held:t=>`守了${t}`,dead:'阵亡'},
  went:(h,p)=>`${h}出阵。关掉网页也算数，守得越久，军衔越高。`,entered:p=>`进场 ${p}`,flow:['近 1 分钟买 ','卖 '],hit:(buy,v)=>`${buy?'买':'卖'} ${v}`,
  soon:(down,x)=>`${down?'跌':'涨'} ${x} 倒`,out:'倒了',alarm:(h,x)=>`${h}离爆仓只剩 ${x}`,copied:'链接复制好了，朋友打开看到的就是你这一仗。',guest:(h,bet,p,w)=>`朋友的${h}：${bet}，${p} 进场，现在${w>=0?'赚':'亏'} ${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%。`,guestdead:(h,t)=>`朋友的${h} ${t} 倒下了。`,tab:(h,x)=>`离爆仓 ${x}｜${h}`,
  snap:(t,live)=>`小兵的仓位是 ${t}（北京时间）的，${live?'每小时换一批，价格是实时的。':'不会自己更新。'}`,oldsnap:t=>`现在看的是 ${t}（北京时间）的快照。`,note:(l,s,few)=>`画出来的占全场多头的 ${l}%、空头的 ${s}%。`+(few?'1 万美元以下的小户是十个里问一个，按比例放大。':''),far:(l,s)=>`价格要动一半以上才打得到的没画：多头 ${l}%，空头 ${s}%。`,stands4:n=>`，一个顶 ${n} 户`,
  tip:{press:'。点一下看真账户',unseen:'，离得太远没画出来',never:'爆不了',at:(down,p)=>`${down?'跌':'涨'}到 ${p} 爆`,win:'正在赚',lose:'正在亏',big:(s,a,v,L,e,o,w)=>`${s}${a}，押 ${v}美元，${L} 倍，${e} 进场，${o}，${w}`,small:(s,a,n,r,o,w)=>`${s}${a}，${n>1?n+' 户，':''}每户${r}，${o}，${w}`},
  comma:'，',broken:'没画出来，刷新一下试试',
  card:{line:{zhao:['一身是胆','折戟长坂','子龙在此'],guan:['过关斩将','败走麦城','单刀赴会'],zhang:['万夫莫敌','醉失徐州','横矛立马'],zhuge:['神机妙算','星落秋风','稳坐空城'],lv:['天下无双','命丧白门楼','虎牢关前'],sun:['枭姬出阵','赔了夫人','枕戈待旦']},
    great:'封神',big:'大捷',won:'告捷',saved:'丝血翻盘',dead:'阵亡',bleeding:'血战',ahead:'小胜',held:'死守',even:'对峙',vow:'还能扛',bet:(s,L)=>`${s} ${L} 倍`,
    vowsub:(down,p,h)=>`${down?'跌':'涨'}到 ${p}，${h}就倒下`,safe:'价格归零才会倒下',turn:x=>`100 块变 ${x} 块`,prices:(e,p)=>`进场 ${e}　现价 ${p}`,end:(e,p)=>`进场 ${e}　收在 ${p}`,if:(e,p)=>`进场 ${e}　到了 ${p}`,fell:(e,p)=>`进场 ${e}　倒在 ${p}`,
    film:'12 月 20 日实战重演',push:'沙盘推演，不是真的',
    top:s=>`收益率超过全场${s}`,near:'最险时离爆仓',gap:'离爆仓还有',days:'守了',lasted:'撑了',week:'一周内倒下的机会',foes:s=>`斩落${s}`,mates:s=>`一起倒下的${s}`,lost:'一起被强平',back:down=>`倒下之后又${down?'涨回':'跌回'}`,moved:down=>`价格只${down?'跌':'涨'}了`,first:s=>`比我先倒的${s}`,tough:s=>`能扛超过全场${s}`,facing:s=>`对面的${s}`,own:s=>`身边的${s}`,
    span:s=>s<5400?[Math.max(1,Math.round(s/60)),' 分钟']:s<172800?[Math.floor(s/3600),' 小时',...(s<86400&&s%3600>=120?[Math.floor(s%3600/60),' 分']:[])]:[Math.floor(s/86400),' 天'],
    foot:'小兵全是 Hyperliquid 上的真账户，不是买卖建议',save:'存图',share:'分享',hold:'手机长按图片存下来，电脑点右键另存。',close:'关上',offer:'看战报'},
  html:{wait:'两军列阵中',h2:'选一个人上阵',lev:'倍数',risky:'百分数是一周内倒下的机会',entry:'进场价',same:'用现价',how:`<p><b>你守在现价上。</b>价格往你这边走就往前杀，反着走就后退，退到红线就爆仓。</p>
<p><b>小兵全是真账户，</b>站的位置就是他的爆仓价，颜色淡的正在亏。押得越多，兵种越大：</p><ul id="arms"></ul>
<p><b>城墙</b>是最厚的一道挂单。<b>机会</b>是拿今年每个小时进场一次数出来的，说的是过去。哪边快爆仓的人多，价格也不会专门往那边走，<b>别拿这张图猜涨跌。</b></p>
<p>守得越久军衔越高：1 小时伍长，6 小时都尉，1 天校尉，3 天偏将，7 天将军，30 天大将军。</p>
<p><b>榜上的名字</b>是发给大户的花名，同一个账户一直用同一个。赚亏只算这一仓，他在别处可能有对冲。<b>刚倒下</b>是交易所记录里被强平 10 万美元以上的，每小时核对一次，可能有漏。</p>
<p id="far"></p><p>你的爆仓价按逐仓估算（维持保证金比特币 0.4%，纳斯达克 1%），没算手续费和资金费，以交易所为准。你身边那一小队、箭、石头、旗和树是画的。</p>
<p>仓位、K 线、挂单来自 Hyperliquid 公开接口。12 月 20 日的来自 <a href="https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir">Hydromancer Reservoir</a>（CC BY 4.0），那天的挂单和机会用的是币安合约。不是买卖建议。</p><p id="when"></p>`}},
ja:{lang:'ja',hours:9,title:'ロング・ショート合戦',brush:'"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho",serif',
  money:m=>m>=100?(m/100).toFixed(m>=1000?1:2)+' 億':m>=1?Math.round(m*100).toLocaleString('en')+' 万':(m*100).toFixed(m<.1?1:0)+' 万',dollar:'ドル',dollars:m=>m>=100?[(m/100).toFixed(m>=1000?1:2),' 億ドル']:[Math.round(m*100).toLocaleString('en'),' 万ドル'],
  clan:{long:['漢軍','ロング','漢'],short:['曹軍','ショート','曹']},chief:'帥',
  arms:[['歩兵','1 万ドル未満'],['弓兵','1 万〜10 万ドル'],['騎兵','10 万〜100 万ドル'],['投石車','100 万〜1000 万ドル'],['総大将','1000 万ドル以上']],
  hero:{zhao:['趙雲','趙'],guan:['関羽','関'],zhang:['張飛','張'],zhuge:['諸葛亮','諸葛'],lv:['呂布','呂'],sun:['孫尚香','孫']},
  stars:{long:'劉備 黄忠 馬超 魏延 姜維 龐統 徐庶 法正 厳顔 関平 周倉 関興 張苞 廖化 馬岱 王平 劉封 陳到 糜竺 糜芳 簡雍 孫乾 馬謖 馬良 蔣琬 費禕 李厳 張翼 張嶷 呉懿 霍峻 向寵 鄧芝 黄権 李恢 夏侯覇 趙統 趙広 諸葛瞻 諸葛尚 傅僉 羅憲 句扶 呉班 馮習 張南 雷銅 呉蘭'.split(' '),short:'曹操 張遼 夏侯惇 許褚 典韋 徐晃 張郃 司馬懿 夏侯淵 曹仁 龐徳 于禁 楽進 李典 郭嘉 荀彧 賈詡 程昱 荀攸 曹洪 曹丕 曹植 曹真 曹休 曹彰 曹純 文聘 臧覇 満寵 郝昭 郭淮 鄧艾 鍾会 司馬師 司馬昭 王双 孫礼 張虎 楽綝 朱霊 曹爽 陳泰 王基 毌丘倹 文鴦 諸葛誕 劉曄 蔣済'.split(' ')},colon:'：',tabs:{soon:'討死寸前',fell:'討死',win:'大勝ち',lose:'大負け',big:'大口'},look:'見に行く',who:{terms:(L,e,o)=>`${L} 倍、${e} で参戦、${o}`,closed:'この建玉はついさっき決済されました。',worth:v=>`先物口座の残高 ${v}ドル`,more:n=>`ほか ${n} 建玉`,empty:'いまは建玉なし',wait:'取引所に問い合わせ中…',fresh:'取引所から取得、6秒ごとに更新',fail:'取引所につながりません。下のリンクで確認できます。',copy:'アドレスをコピー',copied:'コピーしました',check:'Coinglass で確認',shut:'閉じる'},before_:t=>t.trim()+'前',
  news:(n,sum,a,p,v)=>`この1日で少なくとも ${n} 口座の大口が強制ロスカット、合計 ${sum}ドル。最大は${a}、${p} ${v}。`,obit:(p,L,e,t,q,n,w)=>`${p}${L?`、${L} 倍`:''}、${e} で参戦、${t} に ${q} で ${n}ドルが強制ロスカット、${w}`,earned:v=>`${v<0?'−':'+'}${WORDS.ja.money(Math.abs(v))}`,
  place:(s,h,r,b)=>[...(h>=100?['誰よりも粘れる']:h<1?[`${s}の中でほぼ最初に倒れる`]:[`${s}の `,b(Math.round(h)+'%'),' より粘れる']),...(r==null?[]:r<1?['、利益率は最下位']:['、利益率は ',b(r.toFixed(r%1?1:0)+'%'),' より上'])],
  coin:{btc:'ビットコイン',nq:'ナスダック 100'},short:{btc:'BTC',nq:'NQ100'},
  when:t=>{const d=clock(t,9);return `${d.getUTCMonth()+1}月${d.getUTCDate()}日 ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`},hm:t=>clock(t,9).toISOString().slice(11,16),
  buy:'買い板 ',sell:'売り板 ',days:'直近3日',biggest:(p,v,n)=>`最大の${p}${n?' '+n:''} ${v}`,price:'現在値 ',
  odds:v=>v>=99.5?'ほぼ確実':v>=10?Math.round(v)+'%':v>=.95?v.toFixed(0)+'%':v>0?'1% 未満':'今年は一度もなし',
  people:(p,n)=>`${p} ${n} 口座`,times:L=>L+' 倍',side:{long:'ロング',short:'ショート'},
  head:(down,far,slim)=>slim?['あと ',far,' で討死']:['あと ',far,down?' 下がると討死':' 上がると討死'],gone:b=>['その値段では ',b('もう討死')],safe:b=>['1 倍ロングは ',b('討死しない')],never:'価格がゼロになるまで倒れません。',lost:b=>['は',b('討死')],
  line:(L,s,liq,p)=>`${L} 倍${s}、ロスカット価格 ${liq}、現在値 ${p}`,liq:(v,slim)=>slim?`清算 ${v}　`:`ロスカット価格 ${v}　`,week:(p,b,slim)=>[slim?'1週間の討死率 ':'1週間以内に討死する確率 ',b(p)],
  day:(p,b)=>['1日以内に討死する確率 ',b(p)],before:(n,s,b)=>[`先に倒れる${s}：`,b(n),' 人'],than:(p,s,b)=>[`${s}全体の `,b(p),' より倒れやすい'],
  death:(h,v)=>`${h}のロスカット線 ${v}`,fell:h=>`${h}、討死`,pnl:(h,w)=>`${h} ${w>=0?'+':'−'}${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%`,
  old:t=>[`${t}の戦場です。`],still:()=>'兵はすべて実在の口座。立つ位置がロスカット価格です。',
  live:()=>'兵はすべて実在の口座。立つ位置がロスカット価格です。総大将を押すと本人が見られます。',
  pushed:(down,x,p,n,s,b)=>[`${x}% ${down?'下げて':'上げて'} ${p}、`,b(`${s} ${n} 人が討死`)],forced:v=>`、${v}ドルが強制ロスカット`,too:h=>`、${h}も倒れた。`,stands:h=>`、${h}はまだ立っている。`,
  toward:(down,p)=>`価格が ${p} へ${down?'下落中':'上昇中'}…`,show:(down,p,h)=>`もし ${p} まで${down?'下がる':'上がる'}と…`,shown:(p,h)=>`${p}。${h}はこの赤い線で倒れます。`,turn:'次はあなたの番。武将を選んで出陣。',
  film:t=>`12月20日 ${t} から（日本時間）`,count:(t,x,y,b)=>[`${t}　敵の討死 `,b(x),' 人、味方の討死 ',b(y),' 人'],fellat:(h,t)=>`、${h}は ${t} に討死`,
  day1:(d,l,s)=>`この日は最大 ${d}% 下落。実際にロング ${l} 口座、ショート ${s} 口座が強制ロスカット。`,end0:h=>`${h}は入った瞬間に討死。`,end1:(h,t)=>`${h}は ${t} に討死。`,end2:(h,x)=>`${h}は生き残った。一番危ない時でロスカットまで ${x}%。`,
  away:(ago,h,w)=>`${ago}ぶりです。${h}はまだ立っています（${w>=0?'+':'−'}${Math.abs(w).toFixed(1)}%）。`,awaydead:(ago,p,h,t)=>`${ago}ぶりです。${h}は ${t}、${p} で討死。現在値で再出陣しています。`,ago:s=>s>=172800?`${Math.round(s/86400)}日`:s>=5400?`${Math.round(s/3600)}時間`:`${Math.max(1,Math.round(s/60))}分`,
  ui:{slider:'価格を動かす',replay:'▶ 12月20日を再生',replay0:'▶ 再生',how:'見かた',down:'下げ',up:'上げ',reset:'戻す',today:'今日に戻る',today0:'今日',me:'武将を追う',all:'全景',card:'戦報を作る',card0:'戦報',other:'中文',go:'出陣',swap:'自分も戦う',change:'武将を変える',back:'撤退',again:'再出陣',past:'戦績',alarm:'危ない時に知らせる',alarmed:'危ない時に知らせます',send:'友達に送る',soon:'実口座番付',money:''},
  rank:['新兵','伍長','都尉','校尉','偏将','将軍','大将軍'],next:(t,r)=>`あと${t}で${r}`,promoted:(h,r)=>`${h}、${r}に昇進。`,gone0:'討死',
  past:{sum:(n,k)=>`出陣 ${n} 回、討死 ${k} 回`,best:v=>`最高の一戦 ${v}`,long:t=>`最長 ${t}`,held:t=>`${t}`,dead:'討死'},
  went:(h,p)=>`${h}、出陣。ページを閉じても続きます。長く守るほど昇進。`,entered:p=>`参戦 ${p}`,flow:['直近1分 買い ','売り '],hit:(buy,v)=>`${buy?'買い':'売り'} ${v}`,
  soon:(down,x)=>`${down?'−':'+'}${x}`,out:'討死',alarm:(h,x)=>`${h}、ロスカットまで残り ${x}`,copied:'リンクをコピーしました。開いた人には、あなたのこの一戦が見えます。',guest:(h,bet,p,w)=>`友達の${h}：${bet}、${p} で参戦、いま ${w>=0?'+':'−'}${Math.abs(w).toFixed(Math.abs(w)<10?1:0)}%。`,guestdead:(h,t)=>`友達の${h}は ${t} に討死しました。`,tab:(h,x)=>`残り ${x}｜${h}`,
  snap:(t,live)=>`兵の位置は ${t}（日本時間）の時点。${live?'1時間ごとに入れ替わり、価格はリアルタイムです。':'自動では更新されません。'}`,oldsnap:t=>`いま見ているのは ${t}（日本時間）の時点です。`,note:(l,s,few)=>`金額で全体のロングの ${l}%、ショートの ${s}%。`+(few?'1 万ドル未満は 10 口座に 1 つを調べ、拡大しています。':''),far:(l,s)=>`半分以上動かないと届かない口座は省略：ロング ${l}%、ショート ${s}%。`,stands4:n=>`、1 体で ${n} 口座`,
  tip:{press:'。クリックで実口座',unseen:'（遠すぎて描いていません）',never:'ロスカットなし',at:(down,p)=>`${p} まで${down?'下がる':'上がる'}と討死`,win:'含み益',lose:'含み損',big:(s,a,v,L,e,o,w)=>`${s}の${a}、${v}ドル、${L} 倍、${e} で参戦、${o}、${w}`,small:(s,a,n,r,o,w)=>`${s}の${a}、${n>1?n+' 口座、':''}各${r}、${o}、${w}`},
  comma:'、',broken:'描けませんでした。再読み込みしてください',
  card:{line:{zhao:['一身是胆','長坂に散る','子龍見参'],guan:['千里独行','麦城に散る','単刀赴会'],zhang:['万夫不当','酒に敗れる','仁王立ち'],zhuge:['神算鬼謀','星落秋風','空城の計'],lv:['天下無双','白門楼に散る','虎牢関'],sun:['弓腰姫見参','弓折れ矢尽く','臨戦態勢']},
    great:'軍神',big:'大勝利',won:'勝利',saved:'起死回生',dead:'討死',bleeding:'血戦',ahead:'優勢',held:'死守',even:'対峙',vow:'あと',bet:(s,L)=>`${s} ${L} 倍`,
    vowsub:(down,p)=>`${p} まで${down?'下がる':'上がる'}と討死`,safe:'ゼロになるまで倒れない',turn:x=>`元手 100 が ${x} に`,prices:(e,p)=>`参戦 ${e}　現在値 ${p}`,end:(e,p)=>`参戦 ${e}　終値 ${p}`,if:(e,p)=>`参戦 ${e}　到達 ${p}`,fell:(e,p)=>`参戦 ${e}　討死 ${p}`,
    film:'12月20日の相場で再現',push:'もしもの話です',
    top:s=>`利益率で上回った${s}`,near:'最も危ない時の残り',gap:'討死までの残り',days:'持ちこたえた時間',lasted:'生存時間',week:'1週間以内の討死率',foes:s=>`討ち取った${s}`,mates:s=>`共に散った${s}`,lost:'強制ロスカット総額',back:down=>`討死後の${down?'反発':'反落'}`,moved:down=>`値動きはたった${down?'の下げ':'の上げ'}`,first:s=>`先に倒れる${s}`,tough:s=>`粘りで上回った${s}`,facing:s=>`向かい合う${s}`,own:s=>`味方の${s}`,
    span:s=>s<5400?[Math.max(1,Math.round(s/60)),'分']:s<172800?[Math.floor(s/3600),'時間',...(s<86400&&s%3600>=120?[Math.floor(s%3600/60),'分']:[])]:[Math.floor(s/86400),'日'],
    foot:'兵は Hyperliquid の実在の口座、投資助言ではありません',save:'画像を保存',share:'シェア',hold:'スマホは画像を長押し、パソコンは右クリックで保存できます。',close:'閉じる',offer:'戦報を見る'},
  html:{wait:'両軍、布陣中',h2:'武将を選ぶ',lev:'倍率',risky:'％は1週間以内に討死する確率',entry:'参戦値',same:'現在値',how:`<p><b>武将は現在値の上に立っています。</b>味方の側に動けば攻め込み、逆なら後退。赤い線まで下がるとロスカット。</p>
<p><b>兵はすべて実在の口座。</b>立つ位置がロスカット価格、色の薄い兵は含み損。金額が大きいほど大きな兵に：</p><ul id="arms"></ul>
<p><b>城壁</b>は一番厚い注文。<b>確率</b>は今年の毎時に参戦したとして数えたもので、過去の話です。ロスカットが近い人が多い側へ価格が動くわけでもないので、<b>値動きの予想には使えません。</b></p>
<p>長く守るほど昇進：1時間で伍長、6時間で都尉、1日で校尉、3日で偏将、7日で将軍、30日で大将軍。</p>
<p><b>番付の名前</b>は大口につけたあだ名で、同じ口座はずっと同じ名前です。損益はこの建玉だけの計算で、ほかでヘッジしているかもしれません。<b>討死</b>は取引所の記録で 10 万ドル以上が強制ロスカットされた口座。1時間ごとに確認し、漏れもあります。</p>
<p id="far"></p><p>ロスカット価格は分離マージンの概算（維持証拠金 ビットコイン 0.4%、ナスダック 1%）。手数料と資金調達料は含まず、正確な値は取引所でご確認を。武将のそばの小隊、矢、石、旗、木は演出です。</p>
<p>建玉、ローソク足、注文板は Hyperliquid の公開データ。12月20日は <a href="https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir">Hydromancer Reservoir</a>（CC BY 4.0）、その日の注文板と確率はバイナンスの先物。投資助言ではありません。</p><p id="when"></p>`}}};
// the reader's language: what they chose last time, else the browser's
export const first=()=>{try{const v=localStorage.getItem('battle-lang');if(WORDS[v])return v}catch{}return /^ja/i.test(navigator.language||'')?'ja':'zh'};
