"""Renews site/data.json: who holds Bitcoin and the Nasdaq 100 contract on Hyperliquid, from its public interface.
  python job/renew.py STATE MINUTES      STATE is a folder the job keeps between runs (never published: it holds wallet addresses)
The first run takes the list of accounts from the newest public snapshot (Hydromancer Reservoir on Hugging Face, CC BY 4.0). Each run asks the big accounts and those close to
their liquidation price first, then whoever was asked longest ago, and listens to the trade stream for accounts it doesn't know. The interface allows 1,200 points a minute, 2 an account."""
import json,os,random,sys,threading,time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import pandas as pd,requests
sys.path.insert(0,str(Path(__file__).parent));import now
S=Path(sys.argv[1]);S.mkdir(exist_ok=True,parents=True);END=time.time()+60*float(sys.argv[2]);U='https://api.hyperliquid.xyz/info';HF='https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir';OUT=Path('site/data.json');COINS={'BTC':'','xyz:XYZ100':'xyz'};FEW=10
net=requests.Session();net.mount('https://',requests.adapters.HTTPAdapter(pool_maxsize=12));lock=threading.Lock();tick=[time.time()]
def pace(points=2,rate=1080/60):
    with lock:t=max(tick[0],time.time());tick[0]=t+points/rate
    time.sleep(max(0,t-time.time()))
def ask(k):
    u,m=k
    if time.time()>END:return
    for i in range(3):
        pace()
        try:
            r=net.post(U,json={'type':'clearinghouseState','user':u,**({'dex':COINS[m]} if COINS[m] else {})},timeout=12)
            if r.status_code==200:break
        except requests.RequestException:pass
        time.sleep(2*(i+1))
    else:return
    p=next((a['position'] for a in r.json()['assetPositions'] if a['position']['coin']==m),None);t=int(time.time())
    return dict(t=t,x='flat') if p is None else dict(t=t,s=float(p['szi']),e=float(p['entryPx']),l=float(p['liquidationPx'] or 0),v=p['leverage']['value'],n=float(p['positionValue']))
def newest(book,skip):
    """accounts of the newest snapshot that the job doesn't know yet; small ones one in ten, each standing for ten"""
    d=max(x['path'] for x in net.get(HF.replace('/datasets/','/api/datasets/')+'/tree/main/snapshots?recursive=true',timeout=30).json() if '/positions_' in x['path']);mark=S/'snapshot.txt'
    if mark.exists() and mark.read_text()==d:return
    f=S/'snapshot.parquet';f.write_bytes(net.get(f'{HF}/resolve/main/{d}',timeout=120).content);p=pd.read_parquet(f,columns=['user','market','notional'],filters=[('market','in',list(COINS))]);f.unlink();rnd=random.Random(3);n0=len(book)
    for u,m,n in p.itertuples(index=False):
        few=FEW if m=='BTC' and abs(n)<1e4 else 1
        if few==1 or rnd.random()<1/few:book.setdefault((u,m),dict(w=few,t=0,n=abs(n)));skip.discard((u,m))
        elif (u,m) not in book:skip.add((u,m))
    mark.write_text(d);print(d,'adds',len(book)-n0)
def listen(new):
    import websocket
    while time.time()<END:
        try:
            w=websocket.create_connection('wss://api.hyperliquid.xyz/ws',timeout=20)
            for c in COINS:w.send(json.dumps({'method':'subscribe','subscription':{'type':'trades','coin':c}}))
            while time.time()<END:
                m=json.loads(w.recv())
                if m.get('channel')=='trades':new.update((u,t['coin']) for t in m['data'] for u in t['users'])
        except Exception as e:print('trades:',type(e).__name__);time.sleep(5)
def rank(r,t):
    """smaller comes first: hours since the last look, times how much the account matters"""
    age=(t-r['t'])/3600
    if r.get('x'):return -age*.4                                       # flat last time
    big=3 if r.get('n',0)>=1e6 else 2 if r.get('n',0)>=1e5 else 1
    near=1
    if r.get('l') and r.get('s') and r.get('n'):
        price=r['n']/abs(r['s']);d=abs(1-r['l']/price);near=6 if d<.05 else 3 if d<.1 else 1
    return -age*big*near
if __name__=='__main__':
    f=S/'accounts.jsonl';book={}
    if f.exists():
        for r in map(json.loads,f.open()):book[(r.pop('u'),r.pop('m'))]=r
    g=S/'skipped.txt';skip={tuple(x.split()) for x in g.read_text().splitlines()} if g.exists() else set()      # small accounts that a sampled one stands for
    try:newest(book,skip)
    except Exception as e:print('snapshot:',type(e).__name__,e)
    new=set();threading.Thread(target=listen,args=(new,),daemon=True).start();t=time.time();todo=sorted(book,key=lambda k:rank(book[k],t));done=0
    def take(keys):
        global done
        with ThreadPoolExecutor(10) as p:
            for k,r in zip(keys,p.map(ask,keys)):
                if r:done+=1;w=book.get(k,{}).get('w',1);book[k]={**r,'w':1 if r.get('n',0)>=1e4 else w}
    for i in range(0,len(todo),500):
        if time.time()>END-20:break
        take(todo[i:i+500]);fresh=[k for k in list(new) if k not in book and k not in skip]
        if fresh:take(fresh[:200])
    # an account that was flat three times as long as a day is forgotten; the trade stream brings it back
    book={k:r for k,r in book.items() if not(r.get('x') and time.time()-r['t']>259200)}
    g.write_text('\n'.join(' '.join(k) for k in sorted(skip)))
    with f.open('w') as q:
        for (u,m),r in book.items():q.write(json.dumps(dict(u=u,m=m,**r))+'\n')
    rows=[dict(m=m,u=u,**r) for (u,m),r in book.items() if r['t']];ages=[(time.time()-r['t'])/3600 for r in rows if 's' in r];print(done,'asked',len(book),'known, oldest',round(max(ages or [0]),1),'hours')
    if sum('s' in r for r in rows)<3000:print('too few yet: the site keeps its old file');sys.exit()
    h=S/'names.json';names=json.loads(h.read_text()) if h.exists() else {};out=now.build(rows,json.loads(OUT.read_text()),names);h.write_text(json.dumps(names));OUT.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')));print(OUT.stat().st_size,'bytes')
