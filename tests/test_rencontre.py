# Apparition : alerte pour rare/légendaire/chromatique, bandeau sinon ; passer l'intro ; entrée en combat douce
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(800)
    pg.evaluate("T.newGame(4);G.mode='play'");pg.wait_for_timeout(200)
    def go(tier,sh):
        return pg.evaluate(f"""()=>{{const k=Object.keys(G.rooms).find(k=>['combat','capture'].includes(G.rooms[k].type)&&!G.rooms[k].sz&&k!=='0,0');const r=G.rooms[k];r.type='capture';r.init=false;r.cleared=false;
          const id=DEX.find(d=>d.tier==='{tier}'&&d.stage>=1).id;enter(k,[1,0]);R().wild=null;spawnWild(R(),id);R().wild.sh={str(sh).lower()};R().encSeen=false;G.enc=null;G.mode='play';openEncounter(R(),'wild');return [G.enc.ak,G.enc.intro]}}""")
    for tier,sh,exp in [('commun',False,None),('rare',False,'rare'),('legend',False,'legend'),('commun',True,'chroma')]:
        a=go(tier,sh);check(a[0]==exp,f'{tier}{" chroma" if sh else ""} : intro {a}')
        pg.wait_for_timeout(150)
    pg.evaluate("closeEncounter()");check(pg.evaluate("G.mode")=='encounter' and pg.evaluate("performance.now()-G.enc.t0>=G.enc.intro*1000-5"),'Espace pendant l\'intro : passe à la carte sans fermer')
    pg.wait_for_timeout(800);pg.evaluate("closeEncounter()")
    check(pg.evaluate("G.mode")=='play' and pg.evaluate("!!G.encOut"),'fermeture : combat et animation d\'entrée')
    check(pg.evaluate("R().wild.cd>=1")," la créature attend un peu avant d'attaquer")
    pg.wait_for_timeout(1100);check(pg.evaluate("!G.encOut"),'animation d\'entrée terminée')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
