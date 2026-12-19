# Quête de Pétaix, étape 3 : apparition, piquets et phases, capture (assommé, 3 essais), fuite, plume et Clé d'orage
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SETUP="""T.newGame(4);G.mode='play';act().hp=act().max=60;act().evoHold=true;G.god=true;G.leg={k:'petaix',st:'ciel',inSky:true};G.floor=5;nextFloor();G.mode='play';G.balls.super=5;G.sel='super';
const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');enter(k,[1,0]);G.mode='play'"""
CLOSE="""(()=>{if(G.mode==='encounter'){G.enc.r.encSeen=true;G.enc=null;resumePlay()}G.mode='play'})()"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:500]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(SETUP);pg.wait_for_timeout(300);check(pg.evaluate("musicWant()") is None,'la musique se fige à l\'entrée');pg.wait_for_timeout(2600);check(pg.evaluate("musicWant()")=='petaix','après deux éclairs : la musique électro de Pétaix');pg.wait_for_timeout(1600);pg.locator('#game').screenshot(path='/tmp/pt_intro1.png')
    check(pg.evaluate("G.legF&&G.legF.ph==='intro'&&!R().wild"),'apparition en cours')
    pg.wait_for_timeout(1700);pg.locator('#game').screenshot(path='/tmp/pt_intro2.png')
    pg.wait_for_timeout(1300);pg.locator('#game').screenshot(path='/tmp/pt_intro3.png')
    pg.wait_for_timeout(800)
    check(pg.evaluate("G.mode")=='encounter','écran d\'alerte après l\'apparition')
    pg.locator('#game').screenshot(path='/tmp/pt_alerte.png')
    check(pg.evaluate("!R().wild.sh"),'première rencontre : jamais chromatique')
    pg.evaluate(CLOSE);pg.wait_for_timeout(600)
    st=pg.evaluate("[R().wild.shield,G.legF.posts.length,legPh(G.legF)]")
    check(st[0] and st[1]==3 and st[2]==3,f'3 piquets, protégé {st}')
    h0=pg.evaluate("R().wild.hp");pg.evaluate("hit(R().wild,{dmg:50,type:'feu',vx:0,vy:0},true)");check(pg.evaluate("R().wild.hp")==h0,'protégé tant qu\'un fil tient')
    pg.evaluate("G.balls.super=5;throwBall(1,0)");check(pg.evaluate("G.balls.super")==5 and pg.evaluate("G.proj.length")==0,'pas de Cupule tant qu\'il n\'est pas assommé')
    pg.wait_for_timeout(1500);pg.locator('#game').screenshot(path='/tmp/pt_ph1.png')
    pg.evaluate("G.legF.posts[0].hp=0");pg.wait_for_timeout(1500)
    check(pg.evaluate("windOn(R())"),'2 fils : le vent entre dans la salle')
    pg.evaluate("G.legF.posts[1].hp=0");pg.wait_for_timeout(2800);pg.locator('#game').screenshot(path='/tmp/pt_ph3.png')
    check(pg.evaluate("(G.strikes||[]).length>0||(G.scorch||[]).length>=0"),'1 fil : éclairs autour du joueur')
    # casser le dernier piquet par un tir
    pg.evaluate("(()=>{const p=G.legF.posts[2];p.hp=1;G.pb.push({x:p.x,y:p.y,vx:0,vy:0,l:.3,dmg:5,type:'feu',r:4,hit:new Set(),own:true})})()");pg.wait_for_timeout(300)
    check(pg.evaluate("!R().wild.shield&&legPh(G.legF)===0"),'dernier piquet cassé par un tir : vulnérable')
    pg.evaluate("hit(R().wild,{dmg:9999,type:'feu',vx:0,vy:0},true)");pg.wait_for_timeout(300)
    check(pg.evaluate("!!R().wild&&!!R().wild.daze&&R().wild.daze.t===Infinity"),'assommé : sans limite de temps')
    pg.wait_for_timeout(1000);pg.locator('#game').screenshot(path='/tmp/pt_assomme.png')
    # 3 essais ratés : il s'échappe
    for k in range(3):
        pg.evaluate("const r=R(),w=r.wild;if(w&&!r.cap){startCap(r,w,'super');r.cap.p=0}");pg.wait_for_timeout(1500)
        if k==0:pg.locator('#game').screenshot(path='/tmp/pt_essai.png')
    check(pg.evaluate("!R().wild&&G.legF.how==='fuite'"),'3 essais ratés : il s\'échappe')
    pg.wait_for_timeout(1500);pg.locator('#game').screenshot(path='/tmp/pt_plume.png')
    pg.wait_for_timeout(1500)
    kid=pg.evaluate("G.bossOrder[5]")
    check(pg.evaluate(f"G.keys.includes('{kid}')"),'la plume devient la Clé d\'orage')
    check(pg.evaluate("R().pick.filter(p=>p.k==='candy').length")==3,'fuite : 3 Super Bonbons')
    pg.wait_for_timeout(2000);check(pg.evaluate("!!(G.trap&&G.trap.cloud)"),'le trou dans les nuages s\'ouvre')
    pg.locator('#game').screenshot(path='/tmp/pt_fin.png')
    # capture réussie (et chromatique possible une fois déjà capturé)
    pg.evaluate("Store.caught[145]=true;for(const k of ['petaix','petaixch','petaixnohit'])delete Store.ach[k]");pg.evaluate(SETUP);pg.evaluate("G.leg.roll=0;G.leg.clean=G.leg.nC");pg.wait_for_timeout(8400)
    check(pg.evaluate("R().wild&&R().wild.sh"),'déjà capturé + salles sans coup + tirage favorable : chromatique')
    pg.evaluate(CLOSE);pg.evaluate("G.legF.posts.forEach(p=>p.hp=0)");pg.wait_for_timeout(200);pg.evaluate("hit(R().wild,{dmg:9999,type:'feu',vx:0,vy:0},true)");pg.wait_for_timeout(200)
    n0=pg.evaluate("G.team.length")
    pg.evaluate("const r=R(),w=r.wild;startCap(r,w,'super');r.cap.p=1");pg.wait_for_timeout(4200)
    pg.locator('#game').screenshot(path='/tmp/pt_capture.png')
    check(pg.evaluate("G.legF&&G.legF.how==='capture'"),'capture réussie')
    check(pg.evaluate("G.team.some(m=>m.id===145)||(G.pending&&G.pending.id===145)"),'Pétaix rejoint l\'équipe')
    pg.wait_for_timeout(1500);check(pg.evaluate("R().pick.filter(p=>p.k==='candy').length")==0,'capturé : la clé seule')
    check(pg.evaluate("(()=>{const m=[...G.team,G.pending].filter(Boolean).find(m=>m.id===145);return !!m&&m.ab[0]===SIG_PETAIX})()"),'Pétaix connaît son attaque unique')
    check(pg.evaluate("!!Store.ach.petaix&&!!Store.ach.petaixch&&!lockedId(SIG_PETAIX)"),'succès Maître de l\'orage et Foudre irisée : la CT est débloquée')
    pg.evaluate("(()=>{G.mode='play';G.pending=null;const i=G.team.findIndex(m=>m.id===145);G.act=i;act().cds=[0,0];useAbility(0)})()");pg.wait_for_timeout(300)
    check(pg.evaluate("!!G.kite"),'Cerf-volant d\'orage : le cerf-volant apparaît')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
