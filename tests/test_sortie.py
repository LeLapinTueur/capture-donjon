# Sortie d'étage au centre, il faut quitter la case avant de descendre ; plus d'ennemis en grande salle
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(800)
    pg.evaluate("T.newGame(4);G.mode='play'");pg.wait_for_timeout(200)
    pg.evaluate("const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');G.rooms[k].cleared=true;enter(k,[0,1]);R().enemies=[];P.x=CX-24;P.y=CY;openStairs(R(),k);G.talk=null;G.mode='play'");pg.wait_for_timeout(300)
    t=pg.evaluate("[G.trap.x,G.trap.y,CX,CY]")
    check(t[0]==t[2] and t[1]==t[3],f'escalier au centre {t}')
    pg.evaluate("P.x=G.trap.x;P.y=G.trap.y;G.trap.arm=0");pg.wait_for_timeout(400)
    m=pg.evaluate("G.mode");check(m=='play',f'('+m+') debout dessus à l\'ouverture : pas de descente immédiate')
    pg.locator('#game').screenshot(path='/tmp/sortie.png')
    pg.evaluate("P.x=G.trap.x+150");pg.wait_for_timeout(200);pg.evaluate("P.x=G.trap.x");pg.wait_for_timeout(400)
    check(pg.evaluate("G.mode")=='descend','sortie puis retour : descente')
    pg.evaluate("T.newGame(4);G.mode='play'");pg.wait_for_timeout(200)
    n=pg.evaluate("()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');const r=G.rooms[k];G.floor=2;r.init=false;r.grid=null;r.sz='big';enter(k,[1,0]);return R().enemies.length}")
    check(n>=9,f'grande salle 25×15 : {n} ennemis (couche 2)')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
