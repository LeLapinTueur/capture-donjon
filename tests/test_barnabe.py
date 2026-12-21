# Barnabé (boutique) : son stand à 3 paniers (Commun, Peu commun, Rare) tirés à la création de la couche,
# échange contre une créature de même rareté (3 par partie, 1 par boutique), relâche (récompense, interdits)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SHOP="(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');enter(k,null);G.mode='play';G.enterT=0;G.barnZ=null;const B=barnSpot(R());P.x=B.bx;P.y=B.by-20})()"
AT="(i=>{G.mode='play';G.barnT=null;G.barnZ=null;G.barnSay=null;const B=barnSpot(R());P.x=basketX(B,i);P.y=B.y-32;update(.016)})"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("for(const k in Store.caught)delete Store.caught[k];for(const k in Store.shiny)delete Store.shiny[k];for(const i of [4,37,58,77,1,7,10,13,16,25,147])Store.caught[i]=true;T.newGame(1);G.mode='play';G.coins=30;G.team.push(makeMon(10,6),makeMon(25,9));G.team[2].shiny=true")
    O=pg.evaluate("Object.values(G.rooms).find(r=>r.type==='shop').barnO")
    check(isinstance(O,list) and len(O)==3,'les 3 paniers sont tirés à la création de la couche')
    check(all(o is None or (o['tier']==t and pg.evaluate(f"!!Store.caught[{o['id']}]&&sp({o['id']}).tier==='{t}'&&!isMythe(sp({o['id']}))")) for o,t in zip(O,['commun','peu','rare'])),f'un Commun, un Peu commun, un Rare, déjà capturés {O}')
    check(O[2] is None,'panier vide si aucune espèce de cette rareté n’a été capturée')
    check(all(not o['sh'] for o in O if o),'pas de chromatique sans l’avoir déjà capturé')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));const f=s.fl;return f&&Object.values(f.rooms).find(r=>r.type==='shop').barnO})()")
    norm=lambda L:[(o['id'],o['sh']) if o else None for o in L]
    check(norm(s)==norm(O),'les paniers sont gardés dans la sauvegarde (pas de nouveau tirage en rechargeant)')
    pg.evaluate(SHOP);pg.evaluate("update(.016)")
    check(pg.evaluate("G.mode")=='barna' and pg.evaluate("G.barnT.step")=='menu','s’approcher de Barnabé ouvre sa fenêtre complète')
    # devant un panier : proposition directe, ou bulle si impossible
    pg.evaluate(AT+"(1)");check(pg.evaluate("G.mode")=='play' and 'Peu commun' in pg.evaluate("(G.barnSay||{}).s||''"),'panier sans créature de même rareté : Barnabé le dit dans une bulle')
    pg.evaluate(AT+"(2)");check(pg.evaluate("G.mode")=='play' and 'vide' in pg.evaluate("(G.barnSay||{}).s||''"),'panier vide : bulle')
    pg.evaluate(AT+"(0)");check(pg.evaluate("[G.mode,G.barnT&&G.barnT.step,G.barnT&&G.barnT.bi]")==['barna','pickT',0],'devant un panier : l’échange de cette créature est proposé tout de suite')
    pg.evaluate("barnKey({code:'Escape'})");check(pg.evaluate("G.mode")=='play','Échap : la proposition se ferme')
    pg.evaluate("update(.016)");check(pg.evaluate("G.mode")=='play','elle ne se rouvre pas tant qu’on reste devant le panier')
    pg.evaluate(SHOP);pg.evaluate("update(.016)")
    # échange : panier commun contre une créature commune
    pg.evaluate("G.barnT.t0=-1e9;G.barnT.sel=0;barnAct()")
    check(pg.evaluate("G.barnT.step")=='pickB','choisir un panier')
    rows=pg.evaluate("barnRows().map(r=>r.dis)");check(rows==[False,True,True],f'paniers possibles selon les raretés de l’équipe {rows}')
    pg.evaluate("G.barnT.sel=1;barnAct()");check('même rareté' in pg.evaluate("G.barnT.line"),'pas d’échange sans créature de même rareté')
    pg.evaluate("G.barnT.sel=0;barnAct()");check(pg.evaluate("G.barnT.step")=='pickT','puis la créature à donner')
    want=O[0]['id'];give=pg.evaluate("G.team[1].id");lv=pg.evaluate("G.team[1].lvl")
    pg.evaluate("G.barnT.sel=1;barnAct()")
    check(pg.evaluate("[G.team[1].id,G.team[1].lvl,G.trades]")==[want,lv,1],'échange : la créature du panier arrive au niveau de celle donnée')
    check(pg.evaluate("[R().barnO[0].id,R().barnO[0].got]")==[give,True],'la créature donnée prend sa place dans le panier')
    pg.evaluate("G.barnT.step='menu';G.barnT.sel=0;barnAct()");check('Un échange par boutique' in pg.evaluate("G.barnT.line"),'un seul échange par boutique')
    pg.evaluate("barnKey({code:'Escape'})");pg.evaluate(AT+"(1)");check(pg.evaluate("G.mode")=='play' and 'boutique' in pg.evaluate("(G.barnSay||{}).s||''"),'déjà échangé ici : la bulle le dit')
    pg.evaluate(SHOP);pg.evaluate("update(.016)")
    pg.evaluate("G.barnF=0;G.trades=3;G.barnT.step='menu';G.barnT.sel=0;barnAct()");check('trois échanges' in pg.evaluate("G.barnT.line"),'trois échanges au plus par partie')
    # chromatique possible si déjà capturé chromatique
    sh=pg.evaluate("(()=>{Store.shiny[4]=true;Store.shiny[1]=true;Store.shiny[7]=true;Store.shiny[10]=true;Store.shiny[13]=true;Store.shiny[16]=true;Store.shiny[37]=true;Store.shiny[58]=true;let n=0;for(let k=0;k<200;k++){const o=barnRoll();if(o[0]&&o[0].sh)n++}return n})()")
    check(sh>0,'chromatique possible si l’espèce a déjà été capturée en chromatique')
    # relâche
    c0=pg.evaluate("G.coins");r=pg.evaluate("barnReward(G.team[2])");check(r['coins']==2*(3+3),f'chromatique : récompense doublée {r}')
    pg.evaluate("G.barnT.step='menu';G.barnT.sel=1;barnAct();G.barnT.sel=2;barnAct()");check(pg.evaluate("G.barnT.step")=='conf','confirmation de la relâche')
    pg.evaluate("G.barnT.sel=0;barnAct()");check(pg.evaluate("G.barnT.step")=='conf2','chromatique : seconde confirmation')
    pg.evaluate("G.barnT.sel=0;barnAct()");check(pg.evaluate("G.team.length")==2 and pg.evaluate("G.coins")==c0+r['coins'],'relâche : créature partie, pièces gagnées')
    pg.evaluate("G.team[0]=makeMon(145,30);G.barnT.step='pickR';G.barnT.sel=0;barnAct()");check('choisi' in pg.evaluate("G.barnT.line"),'un légendaire ne peut pas être relâché')
    pg.evaluate("G.team=[G.team[1]];G.act=0;G.barnT.step='pickR';G.barnT.sel=0;barnAct()");check('seul' in pg.evaluate("G.barnT.line"),'la dernière créature ne peut pas être relâchée')
    pg.evaluate("barnKey({code:'Escape'});barnKey({code:'Escape'})");check(pg.evaluate("G.mode")=='play','Échap : on quitte Barnabé')
    # on ne traverse pas le stand
    pg.evaluate("const B=barnSpot(R());P.x=B.x;P.y=B.y;update(.016)");check(pg.evaluate("P.y<barnSpot(R()).y-20"),'le comptoir bloque le passage')
    pg.evaluate("for(const k in Store.shiny)delete Store.shiny[k]")
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
