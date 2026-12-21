# Barnabé (boutique) : échange (3 par partie, 1 par boutique, même rareté, espèces capturées) et relâche (récompense, interdits)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SHOP="(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');enter(k,null);G.mode='play';const B=barnSpot(R());P.x=B.x;P.y=B.y+30})()"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("for(const k in Store.caught)delete Store.caught[k];for(const i of [4,37,58,77,1,7,10,13,16,25])Store.caught[i]=true;T.newGame(1);G.mode='play';G.coins=30;G.team.push(makeMon(10,6),makeMon(25,9));G.team[2].shiny=true")
    pg.evaluate(SHOP);pg.wait_for_timeout(800)
    check(pg.evaluate("G.mode")=='barna','s’approcher de Barnabé ouvre sa fenêtre')
    of=pg.evaluate("barnOffers(G.team[1])")
    check(len(of)==3 and all(pg.evaluate(f"!!Store.caught[{o['id']}]&&sp({o['id']}).tier===sp(10).tier&&{o['id']}!==10") for o in of),f'3 propositions, même rareté, espèces capturées {[o["id"] for o in of]}')
    check(all(not o['sh'] for o in of),'pas de chromatique sans l’avoir déjà capturé')
    pg.evaluate("Store.shiny[4]=true");sh=pg.evaluate("(()=>{let n=0;for(let k=0;k<200;k++)n+=barnOffers(G.team[1]).filter(o=>o.sh&&o.id===4).length;return n})()")
    check(sh>0,'chromatique possible si l’espèce a déjà été capturée en chromatique')
    pg.evaluate("delete Store.shiny[4]")
    pg.evaluate("G.barnT.t0=-1e9;G.barnT.sel=0;barnAct();G.barnT.sel=1;barnAct();G.barnT.sel=0;barnAct()")
    check(pg.evaluate("G.trades")==1 and pg.evaluate("G.team[1].id")!=10,'échange fait')
    pg.evaluate("G.barnT.step='menu';G.barnT.sel=0;barnAct()")
    check('Un échange par boutique' in pg.evaluate("G.barnT.line"),'un seul échange par boutique')
    pg.evaluate("G.barnF=0;G.trades=3;G.barnT.step='menu';G.barnT.sel=0;barnAct()")
    check('trois échanges' in pg.evaluate("G.barnT.line"),'trois échanges au plus par partie')
    # relâche
    c0=pg.evaluate("G.coins");r=pg.evaluate("barnReward(G.team[2])")
    check(r['coins']==2*(3+3),f'chromatique : récompense doublée {r}')
    pg.evaluate("G.barnT.step='menu';G.barnT.sel=1;barnAct();G.barnT.sel=2;barnAct()")
    check(pg.evaluate("G.barnT.step")=='conf','confirmation de la relâche')
    pg.evaluate("G.barnT.sel=0;barnAct()");check(pg.evaluate("G.barnT.step")=='conf2','chromatique : seconde confirmation')
    pg.evaluate("G.barnT.sel=0;barnAct()");check(pg.evaluate("G.team.length")==2 and pg.evaluate("G.coins")==c0+r['coins'],'relâche : créature partie, pièces gagnées')
    pg.evaluate("G.team[0]=makeMon(145,30)");pg.evaluate("G.barnT.step='pickR';G.barnT.sel=0;barnAct()")
    check('choisi' in pg.evaluate("G.barnT.line"),'un légendaire ne peut pas être relâché')
    pg.evaluate("G.team=[G.team[1]];G.act=0;G.barnT.step='pickR';G.barnT.sel=0;barnAct()")
    check('seul' in pg.evaluate("G.barnT.line"),'la dernière créature ne peut pas être relâchée')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return[s.trades,s.barnF]})()")
    check(s[0]==3,f'les échanges faits sont gardés dans la sauvegarde {s}')
    pg.evaluate("barnKey({code:'Escape'});barnKey({code:'Escape'})");check(pg.evaluate("G.mode")=='play','Échap : on quitte Barnabé')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
