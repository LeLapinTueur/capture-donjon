# Capture : épuisement, étourdissement (5 s, 3 essais, chrono en pause), caractères des créatures
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SETUP="""T.newGame(4);G.mode='play';G.msgs=[];const s=R();const dd=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>nb(s,a,b));const n=nb(s,dd[0],dd[1]);n.type='capture';n.wid=16;n.wpers='%s';n.init=false;n.cleared=false;n.encSeen=true;window._pk=n.gx+','+n.gy;s.enemies=[];s.cleared=true;enter(window._pk,[1,0]);G.enc=null;G.mode='play'"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(SETUP%'calme');pg.wait_for_timeout(300)
    check(pg.evaluate("R().wild.pers")=='calme','caractère fixé par la couche')
    c0=pg.evaluate("chance(R().wild,'basic')");pg.evaluate("const w=R().wild;w.hp=w.max*.2");c1=pg.evaluate("chance(R().wild,'basic')")
    check(c1>c0,f'épuisée : chance plus haute ({c0:.2f} → {c1:.2f})')
    pg.evaluate("hit(R().wild,{dmg:999,type:'feu'},true)");pg.wait_for_timeout(200)
    check(pg.evaluate("!!R().wild&&!!R().wild.daze&&R().wild.hp===1"),'coup fatal : étourdie à 1 PV')
    t1=pg.evaluate("R().timer");pg.wait_for_timeout(600);check(abs(pg.evaluate("R().timer")-t1)<.01,'chrono de fuite en pause')
    pg.evaluate("hit(R().wild,{dmg:999,type:'feu'},true)");check(pg.evaluate("R().wild.hp===1"),'étourdie : les tirs ne la blessent plus')
    check(pg.evaluate("chance(R().wild,'basic')")>c1,'étourdie : chance encore plus haute')
    for k in range(3):
        pg.evaluate("const r=R(),w=r.wild;if(w&&!r.cap){startCap(r,w,'basic');r.cap.p=0}");dt=pg.evaluate("R().wild?R().wild.daze.t:0");pg.wait_for_timeout(500)
        if k==0:check(abs(pg.evaluate("R().wild?R().wild.daze.t:0")-dt)<.01,'pendant un essai, les 5 s sont en pause')
        pg.wait_for_timeout(900)
    check(not pg.evaluate("!!R().wild"),'3 essais ratés : elle s\'évanouit')
    pg.evaluate(SETUP%'gregaire');pg.wait_for_timeout(500)
    check(pg.evaluate("R().enemies.filter(e=>e.ally).length")==2,'grégaire : 2 alliés')
    pg.evaluate(SETUP%'agressive');pg.wait_for_timeout(200);pg.evaluate("const w=R().wild;w.x=P.x+150;w.y=P.y;w.pt=0");pg.wait_for_timeout(900)
    check(pg.evaluate("R().wild.tired>0||R().wild.chg===0"),'agressive : charge puis s\'essouffle')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
