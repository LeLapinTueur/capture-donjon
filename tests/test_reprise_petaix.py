# Quitter et revenir dans la salle de Pétaix : combat repris depuis la salle de soin, capture ratée, trou dans les nuages rouvert
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SETUP="""T.newGame(4);G.mode='play';act().hp=act().max=60;act().evoHold=true;G.god=true;G.leg={k:'petaix',st:'ciel',inSky:true};act().orb='orage';G.floor=5;nextFloor();G.mode='play';G.balls.super=5;G.sel='super';
const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');enter(k,[1,0]);G.mode='play'"""
CLOSE="""(()=>{if(G.mode==='encounter'){G.enc.r.encSeen=true;G.enc=null;resumePlay()}G.mode='play'})()"""
RELOAD="""(()=>{saveRun();const snap=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(null,snap);G.mode='play';return !!snap})()"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    # 1) en plein combat
    pg.evaluate(SETUP);pg.wait_for_timeout(8700);pg.evaluate(CLOSE);pg.wait_for_timeout(300)
    check(pg.evaluate("!!R().wild&&R().wild.leg"),'combat en cours')
    check(pg.evaluate(RELOAD),'partie rechargée')
    pg.wait_for_timeout(300)
    st=pg.evaluate("[R().type,G.rooms[Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende')].cleared,G.leg.st]")
    check(st[0]=='soin' and st[1]==False and st[2]=='ciel',f'reprise dans la salle d\'avant, combat à refaire {st}')
    pg.evaluate("(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');enter(k,[1,0]);G.mode='play'})()");pg.wait_for_timeout(300)
    check(pg.evaluate("G.legF&&G.legF.ph==='intro'"),'en y retournant : le combat recommence depuis le début')
    # 2) pendant la capture
    pg.wait_for_timeout(8500);pg.evaluate(CLOSE);pg.evaluate("G.legF.posts.forEach(p=>p.hp=0)");pg.wait_for_timeout(200)
    pg.evaluate("hit(R().wild,{dmg:9999,type:'feu',vx:0,vy:0},true)");pg.wait_for_timeout(200)
    check(pg.evaluate("!!R().wild.daze"),'assommé')
    kid=pg.evaluate("G.bossOrder[5]")
    pg.evaluate(RELOAD);pg.wait_for_timeout(600)
    lk="G.rooms[Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende')]"
    check(pg.evaluate(f"{lk}.cleared&&G.leg.how==='fuite'"),'quitté pendant la capture : capture ratée, il s\'est échappé')
    check(pg.evaluate(f"G.keys.includes('{kid}')"),'la Clé d\'orage est donnée')
    check(pg.evaluate(f"{lk}.pick.filter(p=>p.k==='candy').length")==3,'et les 3 Super Bonbons')
    check(pg.evaluate("!!(G.trap&&G.trap.cloud)"),'le trou dans les nuages est là')
    # 3) salle vaincue avec le trou : quitter et revenir
    pg.evaluate(RELOAD);pg.wait_for_timeout(300)
    check(pg.evaluate("!!(G.trap&&G.trap.cloud)"),'après un second rechargement : le trou est toujours là')
    check(pg.evaluate(f"G.keys.filter(k=>k==='{kid}').length")==1,'la clé n\'est pas donnée deux fois')
    pg.evaluate("(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');enter(k,[1,0]);G.mode='play'})()");pg.wait_for_timeout(1200)
    pg.locator('#game').screenshot(path='/tmp/rp_trou.png')
    pg.evaluate("G.trap.arm=0;G.trap.off=1;P.x=G.trap.x;P.y=G.trap.y");pg.wait_for_timeout(2500)
    check(pg.evaluate("G.mode==='descend'&&G.desc&&G.desc.fall"),'on peut plonger dans le trou')
    # 4) boss normal quitté en plein combat
    pg.evaluate("T.newGame(4);G.mode='play';G.floor=2;nextFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');enter(k,[0,1]);G.talk=null;G.mode='play'");pg.wait_for_timeout(1000)
    pg.evaluate(RELOAD);pg.wait_for_timeout(300)
    check(pg.evaluate("R().type")!='boss','boss normal : reprise dans la salle d\'avant')
    pg.evaluate("(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');enter(k,[0,1]);G.talk=null;G.mode='play'})()");pg.wait_for_timeout(600)
    check(pg.evaluate("R().enemies.some(e=>e.kind==='trainer')"),'en y retournant : le boss est là')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
