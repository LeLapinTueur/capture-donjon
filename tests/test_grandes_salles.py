"""Grandes salles : géométrie, caméra, sortie par les portes, menus bien centrés, sauvegarde."""
from playwright.sync_api import sync_playwright
import sys
ok=True
def check(c,m):
    global ok
    print(('ok    ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':1200})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4);G.mode='play'");pg.wait_for_timeout(200)
    for sz,dims in (('wide',[25,9]),('tall',[15,15]),('big',[25,15])):
        res=pg.evaluate(f"""()=>{{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat'&&!G.rooms[k].init)||Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');const r=G.rooms[k];r.init=false;r.grid=null;r.sz='{sz}';enter(k,[1,0]);return [k,COLS,ROWS,r.grid.length,r.enemies.length]}}""")
        check(res[1:3]==dims and res[3]==dims[0]*dims[1],f'{sz} : géométrie {res}')
        pg.wait_for_timeout(200)
        for _ in range(12):
            pg.evaluate("R().wild=null;for(const e of R().enemies.slice()){e.hp=0;killEnemy(e)}G.lvlQ=[];G.evo=null;G.mode='play'");pg.wait_for_timeout(250)
            if pg.evaluate("R().cleared"):break
        cl=pg.evaluate("R().cleared");check(cl,f'{sz} : salle nettoyée '+('' if cl else pg.evaluate("JSON.stringify([G.mode,R().enemies.length,R().enemies.map(e=>e.kind+':'+e.hp),!!R().wild])")))
        pg.evaluate("G.mode='play';P.x=IX1-30;P.y=CY;P.inv=99");pg.wait_for_timeout(300)
        cam=pg.evaluate("[Math.round(CAM.x),Math.round(CAM.y),worldW()]")
        check(sz=='tall' or cam[0]>0,f'{sz} : la caméra suit ({cam})')
    pg.evaluate("G.mode='pause';G.msel=0");pg.wait_for_timeout(300)
    lx=pg.evaluate("LI(0,'pause').x+LI(0,'pause').w/2");check(abs(lx-480)<2,f'menu pause centré à l\'écran ({lx})')
    pg.evaluate("G.mode='menu';G.menuTab='stats'");pg.wait_for_timeout(250)
    tb=pg.evaluate("[TBR(0).x,TBR(3).x+TBR(3).w,CS(0).x,CS(1).x+CS(1).w]")
    check(tb[0]>=0 and tb[1]<=960 and tb[2]>=0 and tb[3]<=960,f'fiche (menu F) dans l\'écran ({tb})')
    pg.screenshot(path='/tmp/fiche_grande.png')
    pg.evaluate("G.mode='play'")
    pg.evaluate("const k=G.cur;const n=Object.keys(G.rooms).find(x=>!G.rooms[x].sz&&G.rooms[x].type==='start');enter(n,null)");pg.wait_for_timeout(200)
    check(pg.evaluate("COLS===15&&ROWS===9&&CAM.x===0&&CAM.y===0"),'retour à une salle normale : géométrie et caméra remises')
    check(not errs,'aucune erreur '+str(errs[:2]))
sys.exit(0 if ok else 1)
