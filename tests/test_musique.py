"""Joue chaque morceau quelques secondes et vérifie qu'il avance sans erreur ni saturation."""
from playwright.sync_api import sync_playwright
tracks=['menu','cave','mousse','cristal','volcan','base','shop','battle','pension','secret','arene','porte','chef','victoire','defaite']+['boss:'+k for k in ['brute','pyra','toxi','volt','givra','spectra','bombix','croc']]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("""(()=>{audioUnlock();const a=SND.ctx;const an=a.createAnalyser();an.fftSize=2048;SND.master.connect(an);window.__an=an;window.__pk=0;setInterval(()=>{const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);for(const v of d)window.__pk=Math.max(window.__pk,Math.abs(v))},20)})()""")
    res=[]
    for t in tracks:
        pg.evaluate(f"(()=>{{window.__pk=0;musicWant=()=>{{SND.intense=true;return '{t}'}}}})()")
        pg.wait_for_timeout(1600)
        st,pk=pg.evaluate("[SND.step,window.__pk]")
        res.append((t,st,round(pk,2)))
    for r in res:print(r)
    bad=[r for r in res if r[1]<4 or r[2]>0.99 or r[2]<0.01]
    print('problèmes',bad)
    print(errs[:3]);b.close()
