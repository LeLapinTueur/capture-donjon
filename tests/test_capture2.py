# Capture : épuisement, étourdissement (3 essais, sans limite de temps, sortie possible), caractères des créatures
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
    check(pg.evaluate("R().wild.daze.t===Infinity"),'étourdie : sans limite de temps')
    for k in range(3):
        pg.evaluate("const r=R(),w=r.wild;if(w&&!r.cap){startCap(r,w,'basic');r.cap.p=0}");pg.wait_for_timeout(500)
        pg.wait_for_timeout(900)
    check(not pg.evaluate("!!R().wild"),'3 essais ratés : elle s\'évanouit')
    DZ="hit(R().wild,{dmg:999,type:'feu'},true);update(.016)"
    pg.evaluate(SETUP%'calme');pg.evaluate("R().enemies=[]");check(not pg.evaluate("!!dazeOut(R())"),'pas encore étourdie : portes fermées')
    pg.evaluate(DZ);check(pg.evaluate("!!dazeOut(R())"),'étourdie, plus d\'ennemi : on peut sortir')
    r=pg.evaluate("(()=>{const o=R(),k=o.gx+','+o.gy,h=Object.keys(G.rooms).find(q=>q!==k&&G.rooms[q].cleared);enter(h,null);return[o.wild,o.cleared,G.team.length]})()");check(r==[None,True,1],f'quitter la salle : capture perdue, salle nettoyée {r}')
    pg.evaluate(SETUP%'calme');pg.evaluate("for(const k in G.balls)G.balls[k]=0");pg.evaluate(DZ);r=pg.evaluate("(()=>{const o=R();o.pick=[];for(let i=0;i<200;i++)update(.016);return[o.wild,o.cleared]})()");check(r==[None,True],f'plus de Cupule : elle s\'évanouit {r}')
    pg.evaluate(SETUP%'gregaire');pg.wait_for_timeout(500)
    check(pg.evaluate("R().enemies.filter(e=>e.ally).length")==2,'grégaire : 2 alliés')
    r=pg.evaluate("""()=>{const r=R(),L=r.enemies.filter(e=>e.ally),o=[];r.timer=20;const k=e=>{e.hp=0;killEnemy(e);o.push(Math.round(r.timer))};k(L[0]);killEnemy(L[0]);o.push(Math.round(r.timer));const w=r.wild;w.daze={t:9,tries:0};const d=mkMonEnemy(16,CX,CY,1);r.enemies.push(d);k(d);w.daze=null;r.timer=1e9;const g=mkMonEnemy(16,CX,CY,1);r.enemies.push(g);killEnemy(g);o.push(r.timer===1e9);r.timer=20;k(L[1]);return o}""");check(r==[35,35,35,True,35],f'accompagnant vaincu : +15 s, une fois chacun ; rien si étourdie ou légendaire {r}')
    if len(sys.argv)>1:pg.evaluate("G.enc=null");pg.wait_for_timeout(350);pg.locator('#game').screenshot(path='/tmp/c15.png')
    pg.evaluate("()=>{const r=R();r.wild=null;const e=mkMonEnemy(16,CX,CY,1);r.enemies.push(e);r.timer=20;killEnemy(e)}");check(pg.evaluate("R().timer")<=20,'sans capture en cours : rien')
    pg.evaluate(SETUP%'agressive');pg.wait_for_timeout(200);pg.evaluate("const w=R().wild;w.x=P.x+150;w.y=P.y;w.pt=0");pg.wait_for_timeout(900)
    check(pg.evaluate("R().wild.tired>0||R().wild.chg===0"),'agressive : charge puis s\'essouffle')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
