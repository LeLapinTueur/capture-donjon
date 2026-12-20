# Guide dans le jeu (onglets, défilement, retour) et effacement d'une sauvegarde avec confirmation
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    check(pg.evaluate("['.wrap>header','.wrap>.keys','.wrap>.notes'].every(s=>getComputedStyle(document.querySelector(s)).display==='none')"),'plus rien autour du jeu')
    check(pg.evaluate("MENUS.home().some(i=>i.t==='Guide')"),'menu de départ : Guide')
    pg.evaluate("MENUS.home().find(i=>i.t==='Guide').a()");pg.wait_for_timeout(200)
    check(pg.evaluate("G.mode==='rules'&&G.gtab===0"),'le Guide s’ouvre sur les commandes')
    for k,want in [('ArrowRight',1),('ArrowRight',2),('ArrowRight',3),('ArrowRight',0),('ArrowLeft',3)]:
        pg.keyboard.press(k);pg.wait_for_timeout(120)
    check(pg.evaluate("G.gtab")==3,'← → changent d’onglet')
    pg.wait_for_timeout(200);pg.keyboard.press('ArrowDown');pg.wait_for_timeout(150)
    check(pg.evaluate("G.gscroll>0"),'↓ fait défiler un onglet long')
    pg.keyboard.press('Escape');pg.wait_for_timeout(150);check(pg.evaluate("G.mode")=='home','Échap : retour au menu')
    pg.evaluate("T.newGame(4);G.mode='pause';G.msel=0");pg.wait_for_timeout(200)
    check(pg.evaluate("MENUS.pause().some(i=>i.t==='Guide')"),'pause : Guide')
    pg.evaluate("MENUS.pause().find(i=>i.t==='Guide').a()");pg.wait_for_timeout(200);pg.keyboard.press('Escape');pg.wait_for_timeout(150)
    check(pg.evaluate("G.mode")=='pause','depuis la pause, Échap ramène à la pause')
    # effacement
    pg.evaluate("G={mode:'home',msel:0};switchSlot(3);Store.caught[1]=true;Store.ach.couche2=true;G={mode:'slotmenu',msel:0}");pg.wait_for_timeout(200)
    it=pg.evaluate("MENUS.slotmenu().map(i=>i.t)");check('Effacer la sauvegarde' in it,f'menu de la sauvegarde : Effacer {it}')
    pg.evaluate("MENUS.slotmenu().find(i=>i.t==='Effacer la sauvegarde').a()");pg.wait_for_timeout(200)
    check(pg.evaluate("G.mode==='erase'&&G.msel===1"),'confirmation, « Annuler » choisi par défaut')
    pg.keyboard.press('Enter');pg.wait_for_timeout(200);check(pg.evaluate("G.mode==='slotmenu'&&!!Store.caught[1]"),'Annuler : rien n’est effacé')
    pg.evaluate("G={mode:'erase',msel:1,slot:3}");pg.keyboard.press('ArrowLeft');pg.keyboard.press('Enter');pg.wait_for_timeout(500)
    check(pg.evaluate("G.mode==='slots'&&!Store.caught[1]&&!Store.ach.couche2"),'Effacer : l’emplacement repart de zéro')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
