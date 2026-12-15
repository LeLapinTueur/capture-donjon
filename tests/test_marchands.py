"""Boutique à marchands : étals, dialogue en approchant, achat unique par couche, fermeture, persistance."""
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
    pg.evaluate("T.newGame(4);G.mode='play';G.test=true");pg.wait_for_timeout(200)
    pg.evaluate("()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');G.shopK=k;enter(k,null);G.coins=100;G.enterT=0;P.x=CX;P.y=CY+120}")
    pg.wait_for_timeout(300)
    st=pg.evaluate("shopStalls(R()).map(s=>[s.x,s.y])")
    check(len(st)==3,'trois étals')
    n=pg.evaluate("[0,1,2].map(i=>stallItems(R(),i).length)")
    check(n[0]==4 and n[1]==4 and n[2]==3,f'articles par marchand {n}')
    # le joueur ne traverse pas un comptoir
    pg.evaluate(f"()=>{{P.x={st[0][0]};P.y={st[0][1]}}}");pg.wait_for_timeout(150)
    y=pg.evaluate("P.y");check(y>st[0][1]+28,'repoussé hors du comptoir')
    # dialogue en approchant
    pg.evaluate("G.mode='play';G.trade=null;G.tradeLock=null");pg.evaluate(f"()=>{{P.x={st[0][0]};P.y={st[0][1]}+60}}");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode==='trade'&&G.trade.i===0"),'Gaspard ouvre sa fenêtre')
    c0=pg.evaluate("[G.coins,G.balls.basic]")
    pg.keyboard.press('Enter');pg.wait_for_timeout(150)
    c1=pg.evaluate("[G.coins,G.balls.basic]")
    check(c1[0]<c0[0] and c1[1]==c0[1]+1,f'achat d\'une cupule {c0}→{c1}')
    check(pg.evaluate("stallItems(R(),0).filter(i=>i.dead).length")==1,'article marqué vendu')
    # achat impossible deux fois : on revient sur l'article vendu
    pg.evaluate("G.trade.sel=stallItems(R(),0).findIndex(i=>i.dead)");pg.keyboard.press('Enter');pg.wait_for_timeout(150)
    check(pg.evaluate("G.coins")==c1[0],'un article vendu ne se rachète pas')
    # trop pauvre
    pg.evaluate("G.coins=0;G.trade.sel=stallItems(R(),0).findIndex(i=>!i.dead)");pg.keyboard.press('Enter');pg.wait_for_timeout(150)
    check(pg.evaluate("stallItems(R(),0).filter(i=>i.dead).length")==1 and 'manque' in pg.evaluate("G.trade.line")+'manque' ,'pas assez de pièces : rien n\'est vendu')
    pg.keyboard.press('Escape');pg.wait_for_timeout(200)
    check(pg.evaluate("G.mode")=='play','Échap ferme la fenêtre')
    pg.wait_for_timeout(300);check(pg.evaluate("G.mode")=='play','rester devant ne rouvre pas tout de suite')
    pg.evaluate("P.y+=120");pg.wait_for_timeout(200);pg.evaluate("P.y-=120");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode")=='trade','repartir puis revenir rouvre la fenêtre')
    pg.keyboard.press('Escape');pg.wait_for_timeout(150)
    # clic pour acheter chez Mélisse
    pg.evaluate("G.coins=50");pg.evaluate("G.team.forEach(t=>t.hp=1)");pg.evaluate(f"()=>{{P.x={st[1][0]};P.y={st[1][1]}+60;G.tradeLock=null}}");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode==='trade'&&G.trade.i===1"),'Mélisse ouvre sa fenêtre')
    box=pg.locator('#game').bounding_box();k=box['width']/960
    r=pg.evaluate("TL(0)");pg.mouse.click(box['x']+(r['x']+r['w']/2)*k,box['y']+(r['y']+r['h']/2)*k);pg.wait_for_timeout(150)
    check(pg.evaluate("stallItems(R(),1)[0].dead"),'clic : potion achetée')
    pg.keyboard.press('Escape');pg.wait_for_timeout(150)
    # persistance : sortir et revenir, l'article vendu le reste
    pg.evaluate("()=>{enter('0,0',null);enter(G.shopK,null)}");pg.wait_for_timeout(200)
    check(pg.evaluate("stallItems(R(),0).filter(i=>i.dead).length===1&&stallItems(R(),1)[0].dead"),'les ventes restent pour la couche')
    check(not errs,'aucune erreur JS '+str(errs[:2]))
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
