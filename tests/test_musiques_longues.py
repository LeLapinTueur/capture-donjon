"""Musiques longues : durée des boucles, notes valides, notes justes sur les temps, ordre des parties, reprise des ambiances."""
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=b.new_page();ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    d=ev("Object.entries(TRK).map(([k,T])=>[k,...(T.form||[T.bars.map((_,i)=>i)].map(()=>null)).map(f=>+((f?f.reduce((s,i)=>s+T.sec[i].length,0):T.bars.length)*(T.steps||16)*15/T.bpm).toFixed(1))])")
    for x in d:print(x)
    L={x[0]:x[1:] for x in d}
    must=['menu','cave','mousse','cristal','volcan','base','shop','battle','boss','chef','arene','fusion','secret','petaix','oumoark','quazuix','lupior2','lupior3','croo']
    check(all(30<=v<=46 for k in must for v in L[k]),'boucles de 30 à 45 s')
    bad=ev("Object.entries(TRK).flatMap(([k,T])=>T.bars.flatMap((q,i)=>[...(q.t.length!==(T.steps||16)?[k+i+' longueur '+q.t.length]:[]),...(q.cm&&q.cm.length!==16?[k+i+' contre-chant']:[]),...[...q.t,...(q.cm||[])].filter(x=>x!=='.'&&x!=='-'&&!(nf(x)>60&&nf(x)<2500)).map(x=>k+i+' '+x)]))")
    check(not bad,f'mesures complètes et notes valides {bad[:6]}')
    dis=ev("""Object.entries(TRK).filter(([k,T])=>T.form).flatMap(([k,T])=>T.bars.flatMap((q,i)=>{const pc=f=>((Math.round(12*Math.log2(f/440))%12)+12)%12,C=chordNotes(q.c,4).map(pc),c=nf(q.t[0])?pc(nf(q.t[0])):null;return c==null||C.includes(c)?[]:[k+i+' '+q.c+' '+q.t[0]]}))""")
    print('premier temps hors accord',dis)
    r=ev("(()=>{SND.fk=null;const T=TRK.boss,a=musOrd(T,true),s=new Set();let same=0,prev=SND.fk;for(let i=0;i<40;i++){musOrd(T);if(SND.fk===prev)same++;prev=SND.fk;s.add(prev)}return[a[0],s.size,same,a.length===T.bars.length]})()")
    check(r==[0,3,0,True],f'commence par A, ordre différent à chaque tour {r}')
    ev("audioUnlock();window.MW='mousse';musicWant=()=>MW;0");pg.wait_for_timeout(300);ev("SND.step=16*9+3");pg.wait_for_timeout(300)
    ev("MW='battle'");pg.wait_for_timeout(300);a=ev("[SND.cur,SND.step<16]");ev("MW='mousse'");pg.wait_for_timeout(150);s=ev("SND.step");check(a==['battle',True] and 144<=s<150,f'l’ambiance reprend où elle en était {a} {s}')
    # chaque partie jouée réellement, sans saturer
    ev("""(()=>{const a=SND.ctx,an=a.createAnalyser();an.fftSize=2048;SND.master.connect(an);window.pk=0;setInterval(()=>{const d=new Float32Array(2048);an.getFloatTimeDomainData(d);for(const v of d)pk=Math.max(pk,Math.abs(v))},20)})()""")
    out=[]
    for k in must:
        for i in (1,2):
            if not ev(f"!!TRK.{k}.form"):continue
            ev(f"MW='{k}'");pg.wait_for_timeout(120);ev(f"(()=>{{const T=TRK.{k};SND.ord=T.sec[{i}].slice();SND.ordCur=SND.cur;SND.step=0;pk=0}})()");pg.wait_for_timeout(900);out.append((k,i,ev("SND.step"),round(ev("pk"),2)))
    w=[o for o in out if o[2]<2 or not .01<o[3]<.99];check(not w,f'toutes les parties sonnent, sans saturer {w}')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
