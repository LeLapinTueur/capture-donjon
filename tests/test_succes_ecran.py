# Écran « Succès débloqué » : pause, médaille illustrée, récompense, file d'attente
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);pg.evaluate('window.ACHV_OFF=false')
    pg.evaluate("T.newGame(4);G.mode='play';G.test=false;for(const k of ['petaix','nohit','orbe'])delete Store.ach[k]");pg.wait_for_timeout(300)
    pg.evaluate("ACH_Q.length=0;ach('petaix');ach('nohit')");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode")=='achv','un succès met le jeu en pause sur son écran')
    pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/ach1.png')
    x=pg.evaluate("P.x");pg.keyboard.down('d');pg.wait_for_timeout(300);pg.keyboard.up('d');check(pg.evaluate("P.x")==x,'le jeu est bien en pause')
    pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode==='achv'&&G.achv.a.id==='nohit'"),'Entrée : succès suivant')
    pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/ach2.png')
    pg.keyboard.press('Enter');pg.wait_for_timeout(300);check(pg.evaluate("G.mode")=='play','Entrée : retour au jeu')
    # toutes les illustrations se dessinent sans erreur
    bad=pg.evaluate("(()=>{const out=[];for(const a of ACH){try{ctx.save();(ACHV_ART[a.id]||(()=>{throw 'manque'}))(100,100,1);ctx.restore()}catch(e){ctx.restore();out.push(a.id+':'+e)}}return out})()")
    check(not bad,f'chaque succès a son illustration {bad}')
    pg.evaluate("ACH_Q.length=0;delete Store.ach.orbe;ach('orbe')");pg.wait_for_timeout(1000);pg.locator('#game').screenshot(path='/tmp/ach3.png')
    pg.mouse.click(500,400);pg.wait_for_timeout(300);check(pg.evaluate("G.mode")=='play','clic : retour au jeu')
    # écran des succès du menu
    pg.evaluate("G={mode:'ach',achSel:0}");pg.wait_for_timeout(200)
    pg.keyboard.press('ArrowRight');pg.keyboard.press('ArrowDown');pg.wait_for_timeout(200)
    check(pg.evaluate("G.achSel")==5,'écran des succès : les flèches déplacent la sélection')
    last=pg.evaluate("Math.max(...[0,1,2].map(k=>{G.achTab=k;const v=Math.max(...achTabList().map(i=>{const r=ACR2(i);return r.y+r.h}));G.achTab=0;return v}))")
    check(last<pg.evaluate("H-90"),f'les {pg.evaluate("ACH.length")} succès tiennent au-dessus du panneau de détail')
    pg.locator('#game').screenshot(path='/tmp/ach_menu.png')
    pg.evaluate("achClick((()=>{const r=ACR2(2);return{x:r.x+20,y:r.y+20}})())");pg.wait_for_timeout(400)
    check(pg.evaluate("G.achZoom")==2,'clic sur un succès : il s\'agrandit')
    pg.locator('#game').screenshot(path='/tmp/ach_zoom.png')
    check(all(pg.evaluate(f"!!ACH_TIP[ACH[{i}].id]") for i in range(pg.evaluate("ACH.length"))),'chaque succès explique comment l\'obtenir')
    check(all(pg.evaluate(f"achRewardInfo(ACH[{i}].u).d.length>10") for i in range(pg.evaluate("ACH.length"))),'chaque récompense est décrite')
    pg.keyboard.press('ArrowRight');pg.wait_for_timeout(200);check(pg.evaluate("G.achZoom")==3,'→ : succès voisin')
    pg.keyboard.press('Escape');pg.wait_for_timeout(200);check(pg.evaluate("G.mode==='ach'&&G.achZoom==null"),'Échap : ferme la vue agrandie')
    pg.keyboard.press('Enter');pg.wait_for_timeout(200);check(pg.evaluate("G.achZoom")==3,'Entrée : agrandit le succès choisi')
    pg.evaluate("achClick({x:5,y:5})");pg.wait_for_timeout(200);check(pg.evaluate("G.achZoom==null"),'clic à côté : ferme')
    pg.keyboard.press('Escape');pg.wait_for_timeout(200);check(pg.evaluate("G.mode")=='slotmenu','Échap : retour')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
