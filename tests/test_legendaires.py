# Quête de Pétaix, étape 1 : orbe d'orage (couche 3), faiblesse Sol, orbe brisé, sauvegarde, tornade (couche 5)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
BOSS="""(f=>{G.floor=f-1;G.mode='play';nextFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');const r=G.rooms[k];r.init=false;r.boss=null;enter(k,[0,1]);G.talk=null;G.mode='play';G.msgs=[];return k})(%d)"""
KILL="""(ty=>{const r=R(),tr=r.enemies.find(e=>e.kind==='trainer');r.capRand=.99;r.enemies.forEach(e=>{if(e!==tr)e.hp=0});tr.shield=false;tr.hp=1;hit(tr,{dmg:999,type:ty,own:true,vx:0,vy:0},false);G.talk=null;G.mode='play'})('%s')"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4);G.mode='play';act().hp=act().max=40");pg.wait_for_timeout(200)
    # couche 3, boss achevé par une attaque Feu : rien
    pg.evaluate(BOSS%3);pg.wait_for_timeout(200);pg.evaluate(KILL%'feu');pg.wait_for_timeout(300)
    check(pg.evaluate("!G.leg"),'couche 3, coup final Feu : pas d\'orbe')
    # couche 3, boss achevé par une attaque Électrik : orbe
    pg.evaluate(BOSS%3);pg.wait_for_timeout(200);pg.evaluate(KILL%'elec');pg.wait_for_timeout(700)
    pg.locator('#game').screenshot(path='/tmp/leg_pose.png')
    check(pg.evaluate("G.leg&&G.leg.k==='petaix'&&G.leg.st==='orbe'"),'couche 3, coup final Électrik : quête de Pétaix')
    check(pg.evaluate("act().orb==='orage'"),'l\'orbe est fixé sur la créature qui a porté le coup')
    pg.wait_for_timeout(1600);pg.locator('#game').screenshot(path='/tmp/leg_orbe.png')
    # faiblesse Sol ×1,5
    d=pg.evaluate("(()=>{const m=act();G.god=false;m.hp=30;P.inv=0;G.shieldCd=9;hurt('normal',1);const a=30-m.hp;m.hp=30;P.inv=0;hurt('sol',1);const b=30-m.hp;m.hp=30;P.inv=0;return[a,b,sp(m.id).type]})()")
    check(d[1]>d[0],f'le porteur de l\'orbe subit plus de dégâts Sol ({d[0]} → {d[1]}, type {d[2]})')
    # sauvegarde
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return[s.leg&&s.leg.st,s.orbI]})()")
    check(s[0]=='orbe' and s[1]>=0,f'sauvegarde : quête et porteur gardés {s}')
    # l'orbe se brise à la mort de sa créature
    pg.evaluate("act().ko=true");pg.wait_for_timeout(200)
    pg.evaluate("act().ko=false;act().hp=30")
    check(pg.evaluate("G.leg.st")=='brise' and pg.evaluate("!G.team.some(m=>m.orb)"),'mort du porteur : l\'orbe se brise')
    # couche 5 avec l'orbe : tornade
    pg.evaluate("G.leg={k:'petaix',st:'orbe'};act().orb='orage'")
    pg.evaluate(BOSS%5);pg.wait_for_timeout(200)
    check(pg.evaluate("G.leg.st")=='orbe','arrivée en couche 5 avec l\'orbe')
    pg.evaluate(KILL%'feu');pg.wait_for_timeout(300)
    check(pg.evaluate("G.leg.st")=='tornade','boss de la couche 5 vaincu (peu importe comment) : la tornade arrive')
    pg.wait_for_timeout(1500);pg.locator('#game').screenshot(path='/tmp/leg_eclair.png')
    pg.wait_for_timeout(1200);pg.locator('#game').screenshot(path='/tmp/leg_plafond.png')
    pg.wait_for_timeout(2400);pg.evaluate("P.x=G.leg.tx+90;P.y=G.leg.ty");pg.wait_for_timeout(200);pg.locator('#game').screenshot(path='/tmp/leg_tornade.png')
    check(pg.evaluate("!!G.trap"),'l\'escalier normal est aussi là')
    print('   mode avant la tornade :',pg.evaluate("G.mode"));pg.evaluate("G.mode='play';G.lvlQ=[];P.x=G.leg.tx;P.y=G.leg.ty");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode==='descend'&&G.desc&&G.desc.storm"),'entrer dans la tornade : envol')
    pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/leg_envol.png')
    pg.wait_for_timeout(2000);pg.locator('#game').screenshot(path='/tmp/leg_ciel.png')
    check(pg.evaluate("G.floor")==6 and pg.evaluate("G.leg.st")=='ciel','arrivée en couche 6 : couche de l\'orage')
    pg.wait_for_timeout(2600)
    check(pg.evaluate("G.mode")=='play','fin de l\'envol : on joue')
    # prendre l'escalier au lieu de la tornade : l'orage passe
    pg.evaluate("G.leg={k:'petaix',st:'tornade',tk:G.cur,tx:300,ty:300,t0:performance.now()};act().orb='orage';G.floor=5;nextFloor()")
    check(pg.evaluate("G.leg.st")=='passe' and pg.evaluate("!G.team.some(m=>m.orb)"),'escalier normal : l\'orage passe, l\'orbe disparaît')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
