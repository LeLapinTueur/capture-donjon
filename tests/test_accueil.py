# Écran d'accueil vivant : décor, logo, créatures et petites scènes sans erreur ni lenteur
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    check(pg.evaluate("G.mode")=='home' and pg.evaluate("!!HL&&!!HLOGO&&HS.actors.length>=3"),'accueil : décor, logo et au moins 3 créatures')
    for k in ['grunt','catch','shiny']:
        pg.evaluate(f"HS.nextEv=99;HS.evN=0;HS.ev=null;let n=0;while(n++<20){{hsStartEvent();if(HS.ev.k==='{k}')break}}");pg.wait_for_timeout(200)
        check(pg.evaluate("!!HS.ev"),f'scène « {k} » en cours')
        pg.evaluate("if(HS.ev)HS.ev.t+=30;if(HS.ev&&HS.ev.x!=null)HS.ev.x=HS.ev.k==='grunt'?W+100:-100");pg.wait_for_timeout(300)
        check(pg.evaluate("!HS.ev"),f'scène « {k} » terminée')
    ms=pg.evaluate("(()=>{const t0=performance.now();for(let i=0;i<30;i++)draw();return (performance.now()-t0)/30})()")
    check(ms<25,f'image de l\'accueil en {ms:.1f} ms')
    pg.keyboard.press('Space');pg.wait_for_timeout(300);check(pg.evaluate("G.mode")=='slots','Jouer ouvre les sauvegardes')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
