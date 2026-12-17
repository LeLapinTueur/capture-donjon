# Panneaux de bois suspendus, cartes de sauvegarde, plongée dans la grotte
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.keyboard.press('ArrowDown');pg.wait_for_timeout(250)
    sw=pg.evaluate("WSW.home&&WSW.home.sw[1]");check(sw and (abs(sw['a'])>.003 or abs(sw['v'])>.01),f'le panneau choisi se balance {sw}')
    pg.wait_for_timeout(400);check(pg.evaluate("WSW.home.sw[1].L>.6&&WSW.home.sw[0].L<.4"),'la torche du choix est allumée, les autres éteintes')
    pg.evaluate("Store.runs[2]={floor:3,act:0,time:4380,team:[{id:4,lvl:12},{id:16,lvl:9}]};G={mode:'slots',msel:1}");pg.wait_for_timeout(400)
    check(pg.evaluate("fmtTime(4380)")=='1 h 13','temps de jeu affiché')
    pg.evaluate("Store.runs[2]=null;switchSlot(1);G={mode:'slotmenu',msel:1}");pg.wait_for_timeout(300)
    pg.keyboard.press('Enter');pg.wait_for_timeout(200);check(pg.evaluate("G.mode")=='dive','Nouvelle partie : plongée dans la grotte')
    pg.wait_for_timeout(1300);check(pg.evaluate("G.mode")=='title','puis choix de la créature de départ')
    pg.evaluate("G={mode:'pause',msel:0}");pg.wait_for_timeout(200)
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
