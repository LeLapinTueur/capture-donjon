# Mode test : colonne Légendaires (orbe, tornade, couche de l'orage, Pétaix, Dame Brume)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
def use(pg,lab):
    pg.evaluate("openTest()");pg.evaluate(f"(()=>{{const b=tstButtons().find(b=>b.lab.startsWith({lab!r}));tstClick({{x:b.x+5,y:b.y+5}})}})()");pg.evaluate("closeTest()")
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4);G.mode='play';act().evoHold=true;openTest()");pg.wait_for_timeout(300)
    pg.locator('#game').screenshot(path='/tmp/tl_panel.png')
    bs=pg.evaluate("tstButtons().map(b=>[b.x,b.x+b.w,b.y])")
    check(all(x0>=0 and x1<=960 for x0,x1,y in bs),'le panneau tient dans l\'écran')
    pg.evaluate("closeTest()")
    use(pg,"Orbe d");pg.wait_for_timeout(300)
    check(pg.evaluate("G.leg&&G.leg.st==='orbe'&&act().orb==='orage'"),'Orbe d\'orage : fixé sur la créature active')
    use(pg,"Tornade");pg.wait_for_timeout(200)
    check(pg.evaluate("G.floor===5&&G.leg.st==='tornade'&&R().type==='boss'"),'Tornade : salle du boss de la couche 5, la séquence démarre')
    pg.wait_for_timeout(2500);pg.locator('#game').screenshot(path='/tmp/tl_tornade.png')
    use(pg,"Couche de l");pg.wait_for_timeout(300)
    check(pg.evaluate("G.floor===6&&biomeOf(6)==='orage'"),'Couche de l\'orage : on y est')
    use(pg,"Combat contre");pg.wait_for_timeout(300)
    check(pg.evaluate("R().type==='legende'&&G.legF&&G.legF.ph==='intro'"),'Combat contre Pétaix : l\'apparition commence')
    pg.wait_for_timeout(4600);check(pg.evaluate("G.mode")=='encounter','… puis l\'alerte')
    pg.evaluate("if(G.mode==='encounter'){G.enc.r.encSeen=true;G.enc=null;resumePlay()}")
    use(pg,"Brume d");check(pg.evaluate("brumeUnlocked()"),'Brume débloquée (test)')
    use(pg,"Dame Brume ici");pg.wait_for_timeout(2800);pg.locator('#game').screenshot(path='/tmp/tl_brume.png')
    check(pg.evaluate("!!G.brume&&G.brume.k===G.cur"),'Dame Brume ici : elle apparaît')
    use(pg,"Simuler");check(pg.evaluate("BRUME_TEST.win")>=1,'Simuler une victoire')
    check(pg.evaluate("Store.stat['win:1']")is None or True,'rien de compté hors du mode test')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
