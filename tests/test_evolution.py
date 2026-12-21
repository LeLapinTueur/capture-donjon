# Évolutions qui se sentent (+20 % de Force, +2 PV de base au moins) et point bonus tous les 3 niveaux sans évolution
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("window.ACHV_OFF=true")
    r=pg.evaluate("(()=>{const l=DEX.filter(d=>evoPrev(d.id)).map(d=>{const a=sp(evoPrev(d.id)).st,s=d.st;return[d.name,s.dmg/a.dmg,(s.dmg/s.rate)/(a.dmg/a.rate),s.hp-a.hp]});return{n:l.length,bad:l.filter(x=>x[1]<1.1999||x[2]<1.1999||x[3]<2),max:Math.max(...l.map(x=>x[1]))}})()")
    check(r['n']>60 and not r['bad'],f"les {r['n']} évolutions : au moins +20 % de Force et +2 PV (maximum ×{r['max']:.2f})")
    check(pg.evaluate("DEX.filter(d=>!evoPrev(d.id)).every(d=>JSON.stringify(d.st)===JSON.stringify(statsOf(d)))"),'les premiers stades et les espèces sans évolution gardent leurs stats de base')
    check(pg.evaluate("(()=>{const a=JSON.stringify(DEX.map(d=>d.st));rebuild();return a===JSON.stringify(DEX.map(d=>d.st))})()"),'le calcul est stable (pas de cumul)')
    # une vraie évolution
    pg.evaluate("T.newGame(4);G.mode='play';while(act().lvl<7)levelUp(act());act().up.dmg=3;window.tstB=[act().max,mst(act()).dmg,act().pts];evoQueue()")
    check(pg.evaluate("G.mode")=='evolve','Braisou évolue au niveau 7')
    pg.evaluate("finishEvo(false)");a=pg.evaluate("[act().id,act().max-tstB[0],mst(act()).dmg/tstB[1],act().up.dmg,act().pts===tstB[2],G.evo.gain.map(g=>g[0])]")
    check(a[0]==5 and a[1]>=2 and a[2]>=1.199 and a[3]==3 and a[4],f'gains réels, points déjà dépensés gardés {a}')
    check('Force' in a[5] and 'PV max' in a[5],'l’écran d’évolution montre les gains')
    pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/evo1.png');pg.evaluate("endEvo()")
    # sans évolution
    solo=pg.evaluate("DEX.find(d=>isSolo(d.id)&&!isMythe(d)).id")
    pts=pg.evaluate(f"(()=>{{const m=makeMon({solo},1);m.pts=0;const out=[];const rnd0=makeOffer;for(let k=0;k<6;k++){{const b=m.pts,L=learnLevels(sp(m.id)).includes(m.lvl+1);levelUp(m);out.push([m.lvl,m.pts-b,L])}}return out}})()")
    check(all((d==(2 if l%3==0 else 1)) or L for l,d,L in pts) and any(l%3==0 and d>=2 for l,d,L in pts),f'sans évolution : +2 points aux niveaux 3, 6… {pts}')
    check(pg.evaluate(f"[makeMon({solo},9).pts,makeMon(4,9).pts]")==[11,8],'capturée au niveau 9 : 3 points bonus déjà comptés')
    n=pg.evaluate("(()=>{const m=makeMon(4,2);m.pts=0;levelUp(m);return m.pts-(learnLevels(sp(4)).includes(3)&&!m.offers.length?1:0)})()");check(n==1,'une créature qui évolue garde 1 point par niveau')
    pg.evaluate(f"T.newGame({solo});G.mode='play';openMenu();G.menuTab='evo'")
    tips=pg.evaluate("caracTips(act()).map(t=>t.join(' ')).join(' | ')");check('Sans évolution' in tips and 'niveau 3' in tips,'la fiche l’explique')
    tb=pg.evaluate("MTABS.map(t=>t[0])");print(tb)
    pg.evaluate("G.menuTab='stats'");pg.wait_for_timeout(300);pg.locator('#game').screenshot(path='/tmp/evo2.png')
    pg.evaluate("G.menuTab='fiche'");pg.wait_for_timeout(300);pg.locator('#game').screenshot(path='/tmp/evo3.png')
    pg.evaluate("G.menuTab='up'");pg.wait_for_timeout(300);pg.locator('#game').screenshot(path='/tmp/evo4.png')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
