"""Puts today into field/data.json, beside 2026-12-20 (keys btc20, nq20): positions from live/now.jsonl (live.py), candles and waiting orders from Hyperliquid's public interface.
  python now.py      accounts under $10,000 were asked one in w: each stands for w accounts. The exchange's open interest counts both sides (twice the archive's longs on 177 coins), so half of it is one side"""
import json,sys,time
from pathlib import Path
import numpy as np,pandas as pd,requests
U='https://api.hyperliquid.xyz/info';F='field/data.json';TIERS=[0,1e4,1e5,1e6,1e7,1e12];NAMES=48
def ask(**k):
    for i in range(6):
        r=requests.post(U,json=k,timeout=15)
        if r.status_code==200:return r.json()
        time.sleep(5*(i+1))
    raise SystemExit(f'no answer: {k}')
def book(coin,price):
    d={'long':{},'short':{}}
    for sig in(3,2):
        for side,rows in zip(('long','short'),ask(type='l2Book',coin=coin,nSigFigs=sig)['levels']):
            for x in rows:
                p,n=float(x['px']),float(x['px'])*float(x['sz']);d[side].setdefault(sig,[]).append((abs(p/price-1),n))
    out={}
    for side,b in d.items():
        reach=max(r for r,_ in b[3]);c=[0]
        for e in(.01,.02,.03,.05):c.append(sum(n for r,n in b[3] if r<=e) if e<=reach else max(c[-1],sum(n for r,n in b[2] if r<=e)))
        out[side]=[round(float(v)/1e6,2) for v in np.diff(c)]
    return out
def call(coin,x,names):
    """stage names for the accounts on the board: a number for each, the same as long as it stays (three days after it was last seen the number is free again).
    names: {coin side: {account: [number, last seen]}}, kept by the job and never published. The page turns numbers into generals of the two armies"""
    t=int(time.time());out={}
    for s,g in x.groupby('s_'):
        k=f"{coin} {'long' if s>0 else 'short'}";n=names.setdefault(k,{});n={u:v for u,v in n.items() if t-v[1]<259200 or u in set(g.u)};names[k]=n;used={v[0] for v in n.values()};free=[i for i in range(NAMES) if i not in used]
        for u in g.sort_values('n',ascending=False).u:
            if u not in n:
                if not free:                                            # all taken: whoever has been away longest gives the name up
                    away=min((q for q in n if q not in set(g.u)),key=lambda q:n[q][1],default=None)
                    if away is None:continue
                    free.append(n.pop(away)[0])
                n[u]=[free.pop(0),t]
            n[u][1]=t;out[u]=n[u][0]
    return out
def board(coin,x,price,digits,names):
    """who wins most, who loses most, who is biggest, who falls next: enough of each that the page can sort them again at the live price"""
    x=x[x.w==1].copy();x['won']=x.s*(price-x.e);x=x[x.n>=1e4]
    pick=set(x.nlargest(14,'won').index)|set(x.nsmallest(14,'won').index)|set(x.nlargest(14,'n').index)
    for s in(1,-1):pick|=set(x[(x.s_==s)&(x.n>=1e6)].nsmallest(10,'d').index)
    x=x.loc[sorted(pick)];name=call(coin,x,names)
    return [[int(r.s_>0),int(r.tier),round(r.n/1e6,3),int(r.v),round(r.e,digits),round(r.l,digits) if r.l>0 else 0,name.get(r.u,-1),r.u] for r in x.sort_values('n',ascending=False).itertuples()]
def graves(coin,past,digits,names):
    """the big ones the exchange closed by force in the last two days, newest first: when, long 1 or short 0, arm, million dollars, million lost, leverage, entry, price, number of the name, account"""
    out=[]
    for r in sorted((r for r in past if r['m']==coin),key=lambda r:-r['t'])[:40]:
        same=next((o for o in out if o[9]==(r.get('u'),r['up']) and o[0]-r['t']<21600 and r.get('u')),None)           # one account cut down in several blows
        if same:same[3]=round(same[3]+r['n']/1e6,3);same[4]=round(same[4]+r['loss']/1e6,3);continue
        n=names.get(f"{coin} {'long' if r['up'] else 'short'}",{}).get(r.get('u'),[-1])[0];out.append([r['t'],r['up'],0,round(r['n']/1e6,3),round(r['loss']/1e6,3),int(r['v']),round(r['e'],digits),round(r['px'],digits),n,(r.get('u'),r['up'])])
    for o in out:o[2]=int(np.searchsorted(TIERS,o[3]*1e6,'right'))-1
    big=sorted(out,key=lambda o:-o[3])[:14];return [o[:9]+[o[9][0] or ''] for o in out if o in big]
def market(coin,per,digits,x,old,names,past):
    price=float(ask(type='l2Book',coin=coin)['levels'][0][0]['px']);x=x[x.m==coin].copy();x['s_']=np.sign(x.s);x['n']=x.s.abs()*price
    x['d']=(x.s_*(1-x.l/price)).where(x.l>0,9).fillna(9);gone=(x.d<=0).sum();x=x[x.d>0];x['d']=x.d.clip(.0003,9);x['tier']=pd.cut(x.n,TIERS,labels=False);x['win']=(x.s_*(price/x.e-1)>0).astype(int);sides={}
    for side,s in(('long',1),('short',-1)):
        p=x[x.s_==s].sort_values('d');units=[]
        for t in range(5):
            q=p[p.tier==t]
            if t>2:
                for r in q.itertuples():
                    if r.d<=.5:units.append([t,round(r.d,4),int(r.win),round(r.n/1e6,2),int(r.v),round(r.e,digits),round(r.l,digits),r.u])
                continue
            k=(q.w.cumsum()-1)//per                     # so many accounts to a figure, each asked one counting for w
            for _,g in q.groupby(k):
                if g.w.sum()<per/2 and len(units):continue
                if g.d.median()<=.5:units.append([t,round(float(g.d.median()),4),int(np.average(g.win,weights=g.w)>=.5)])
        edge=np.arange(0,.2001,.001);c=np.concatenate([[0],p.w.cumsum().values]);u=np.concatenate([[0],(p.n*p.w).cumsum().values]);i=np.searchsorted(p.d.values,edge,'right');people=int(p.w.sum());drawn=sum((per if a[0]<3 else 1) for a in units)
        sides[side]=dict(people=people,money=round(float((p.n*p.w).sum())/1e6,1),middle=round(float(p.n.repeat(p.w).median())),tiers=[[int(p.w[p.tier==t].sum()),round(float((p.n*p.w)[p.tier==t].sum())/1e6,2)] for t in range(5)],winning=round(100*float(np.average(p.win,weights=p.w))),dead=c[i].astype(int).tolist(),usd=[round(float(v)/1e6,2) for v in u[i]],units=units)
        o=(p.s_*(price/p.e-1)*p.v*100).fillna(0).to_numpy();i=np.argsort(o);w=np.cumsum(p.w.to_numpy()[i]);sides[side]['roi']=[round(float(o[i][min(len(o)-1,np.searchsorted(w,q/100*w[-1]))])) for q in [*range(50,100),*(99+k/10 for k in range(1,10))]];sides[side]['low']=[round(float(o[i][min(len(o)-1,np.searchsorted(w,q/100*w[-1]))])) for q in range(50)]      # what it takes to be ahead of 50% .. 99.9% of that side (low: 0% .. 49%)
        sides[side]['far']=round(100*float(p.w[p.d>.5].sum())/people)
    now=int(time.time());bars=[[b['t']//1000,*(float(b[k]) for k in 'ohlc')] for b in ask(type='candleSnapshot',req=dict(coin=coin,interval='1h',startTime=(now//3600-72)*3600000,endTime=now*1000))][-72:]
    dex=ask(type='metaAndAssetCtxs',**({'dex':'xyz'} if ':' in coin else {}));oi=next(float(c['openInterest']) for a,c in zip(dex[0]['universe'],dex[1]) if a['name']==coin)*price/2e6;got=(sides['long']['money'],sides['short']['money'])
    print(coin,price,'open interest',round(oi,1),'found long, short',got,'people',sides['long']['people'],sides['short']['people'],'past their price',gone,'units',[len(sides[k]['units']) for k in sides],[sides[k]['tiers'] for k in sides])
    z=dict(at=now,price=round(price,digits),per=per,digits=digits,bars=[[t,*(round(v,digits) for v in r)] for t,*r in bars],hits=[],walls=book(coin,price),odds=old['odds'],share=[round(100*g/oi) for g in got],stars=board(coin,x,price,digits,names),fallen=graves(coin,past,digits,names),day24=[len({(r.get('u') or r['t']) for r in past if r['m']==coin and now-r['t']<86400}),round(sum(r['n'] for r in past if r['m']==coin and now-r['t']<86400)/1e6,2)],far={k:sides[k].pop('far') for k in sides},**sides);print(z['walls'],z['share']);return z
def build(rows,D,names,past=()):
    """rows: one account in one market each (live.py); D: the file as it is, for the past day and the chances; names: the stage names given so far, changed in place; past: who was closed by force lately"""
    a=pd.DataFrame(rows);x=a[a.s.notna()].copy();print(len(a),'asked',a.x.value_counts().to_dict() if 'x' in a else '',len(x),'hold something');out={}
    for k,coin,per in(('btc','BTC',10),('nq','xyz:XYZ100',1)):
        old={**(D.get(k+'20') or D[k]),'of':k};old['at']=old['day'][0][0];[old.pop(q,None) for q in('stamp','name','note')]
        out[k]={**market(coin,per,0,x,old,names,past),'past':k+'20'};out[k+'20']=old
    return out
if __name__=='__main__':
    f=Path('live/names.json');names=json.loads(f.read_text()) if f.exists() else {};out=build([json.loads(r) for r in open('live/now.jsonl')],json.load(open(F)),names,json.loads(Path('live/fallen.json').read_text()) if Path('live/fallen.json').exists() else []);f.write_text(json.dumps(names));json.dump(out,open(F,'w'),ensure_ascii=False,separators=(',',':'));print(len(open(F).read()))
