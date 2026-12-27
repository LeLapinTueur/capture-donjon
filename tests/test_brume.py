# Dame Brume (quête de Pétaix, étape 4) : déblocage, apparition sans coup du dresseur, comptines, aide, onglet Indices
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
BOSS1="""(()=>{T.newGame(4);G.mode='play';G.test=false;act().hp=act().max=40;act().evoHold=true;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');const r=G.rooms[k];r.init=false;r.boss=null;enter(k,[0,1]);G.talk=null;G.mode='play';G.msgs=[]})()"""
KILL="""(()=>{const r=R(),tr=r.enemies.find(e=>e.kind==='trainer');r.enemies.forEach(e=>{if(e!==tr)e.hp=0});tr.shield=false;tr.hp=1;hit(tr,{dmg:999,type:'feu',own:true,vx:0,vy:0},false);G.talk=null;G.mode='play'})()"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("for(const k of Object.keys(Store.stat))delete Store.stat[k]")
    pg.evaluate(BOSS1);pg.wait_for_timeout(200);pg.evaluate(KILL);pg.wait_for_timeout(3600)
    check(pg.evaluate("!G.brume"),'pas encore débloquée : pas de Dame Brume')
    pg.evaluate("Store.stat['win:1']=1;Store.stat['win:4']=1;Store.stat['win:7']=1;Store.stat.win=3")
    check(pg.evaluate("brumeUnlocked()"),'victoire avec Feuillon, Braisou et Goutto : débloquée')
    # touché par le dresseur lui-même : pas de Dame Brume
    pg.evaluate(BOSS1);pg.wait_for_timeout(200);pg.evaluate("G.god=false;P.inv=0;G._hb={tr:1};hurt('normal',1);G._hb=null")
    check(pg.evaluate("G.trHit===true"),'touché par le dresseur : noté')
    pg.evaluate(KILL);pg.wait_for_timeout(3600);check(pg.evaluate("!G.brume"),'touché par le dresseur : elle n\'apparaît pas')
    # touché seulement par ses créatures : elle apparaît
    pg.evaluate(BOSS1);pg.wait_for_timeout(200);pg.evaluate("G.god=false;P.inv=0;hurt('normal',1)")
    check(pg.evaluate("!G.trHit"),'touché par une créature du dresseur : ça ne compte pas')
    pg.evaluate(KILL);pg.wait_for_timeout(3300)
    check(pg.evaluate("!!G.brume"),'« Votre valeur a été prouvée » : Dame Brume apparaît')
    pg.evaluate("P.x=G.brume.x+110;P.y=G.brume.y+40");pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/br_app1.png')
    pg.wait_for_timeout(900);pg.locator('#game').screenshot(path='/tmp/br_app2.png')
    pg.wait_for_timeout(1200);pg.locator('#game').screenshot(path='/tmp/br_app3.png')
    pg.evaluate("P.x=G.brume.x+30;P.y=G.brume.y");pg.wait_for_timeout(300)
    check(pg.evaluate("G.mode")=='brume','s\'approcher : sa fenêtre s\'ouvre')
    pg.wait_for_timeout(1800);pg.locator('#game').screenshot(path='/tmp/br_win.png')
    check(pg.evaluate("brumeRows().length")==4,'4 légendaires, pas encore d\'aide')
    pg.evaluate("G.brumeOpen.sel=0;G.brumeOpen.t0=-1e9;brumeAct()")
    check(pg.evaluate("bGet('bh:petaix')")==1 and 'troisième palier' in pg.evaluate("G.brumeOpen.line"),'Pétaix : première comptine')
    pg.evaluate("G.brumeOpen.t0=-1e9;brumeAct()")
    check(pg.evaluate("bGet('bh:petaix')")==1,'une seule comptine par victoire')
    pg.evaluate("G.brumeOpen.sel=1;G.brumeOpen.t0=-1e9;brumeAct()")
    r=pg.evaluate("(()=>{const B=G.brumeOpen,o=[];B.sel=0;B.again=null;for(let i=0;i<3;i++){brumeAct();o.push(B.line)}B.sel=1;brumeAct();return[o[0]===BRUME_L.again&&o[0].includes('finis le jeu une nouvelle fois'),o[1]===BRUME_C.petaix[bGet('bh:petaix')-1],o[2]===BRUME_L.again]})()");check(r==[True,True,True],f'comptine déjà connue : elle dit de finir le jeu, puis la répète {r}')
    check('finis le jeu une nouvelle fois' in pg.evaluate("G.brumeOpen.line") and pg.evaluate("bGet('bh:lupior')")==0,'pas de comptine sur Lupior sans nouvelle victoire')
    check(pg.evaluate("brumeRows().length")==5,'l\'aide apparaît une fois une comptine connue')
    pg.evaluate("G.coins=5;G.brumeOpen.sel=4;G.brumeOpen.t0=-1e9;brumeAct()")
    check(pg.evaluate("!G.aid")and 'manque' in pg.evaluate("G.brumeOpen.line"),'pas assez de pièces')
    check(pg.evaluate("brumeCan()"),'sans achat : elle pourra revenir')
    pg.evaluate("G.coins=20;G.brumeOpen.t0=-1e9;brumeAct()")
    check(pg.evaluate("G.aid")=='petaix' and pg.evaluate("G.coins")==8,'aide achetée : 10 + 2 par comptine = 12 pièces')
    pg.wait_for_timeout(1200);pg.locator('#game').screenshot(path='/tmp/br_achat.png')
    check(pg.evaluate("brumeCan()"),'après un achat : elle revient quand même')
    r=pg.evaluate("(()=>{const w=bGet('win'),B0=G.brume,A=G.aid;G.aid=null;if(G.mode==='brume')closeBrume();G.mode='play';G.brume=B0||{k:G.cur,x:P.x,y:P.y,t0:0};G.coins=99;delete Store.stat.bHintW;openBrume();const l=G.brumeOpen.line===BRUME_L.shut,h=bGet('bh:petaix'),z=bGet('bh:lupior');G.brumeOpen.sel=1;brumeAct();const n=bGet('bh:lupior')===z&&G.brumeOpen.line===BRUME_L.shut;G.brumeOpen.sel=brumeRows().findIndex(r=>r.type==='aid');brumeAct();const v=G.coins===99&&!G.aid;bSet('win',w+1);closeBrume();G.mode='play';openBrume();const l2=G.brumeOpen.line!==BRUME_L.shut;G.brumeOpen.sel=brumeRows().findIndex(r=>r.type==='aid');brumeAct();const v2=!!G.aid&&G.coins<99;closeBrume();G.mode='play';return[l,n,v,l2,v2]})()");check(r==[True]*5,f'sans victoire : elle le dit, ni comptine ni aide ; après une victoire : tout rouvre {r}')
    r=pg.evaluate("(()=>{G.floor=1;G.cur=G.cur;G.trap={k:G.cur,arm:0,x:P.x,y:P.y,off:1};G.brHold={k:G.cur,t:performance.now()+9999};const o=startDescend;let n=0;startDescend=()=>{n++};stairsUpd(.1);const a=n;G.brHold.t=0;stairsUpd(.1);const b=n;P.x+=200;stairsUpd(.1);P.x-=200;stairsUpd(.1);startDescend=o;G.trap=null;return[a,b,n]})()");check(r==[0,0,1],f'l’escalier attend Dame Brume, sans descente surprise {r}')
    pg.evaluate("brumeKey({code:'Escape'})");check(pg.evaluate("G.mode")=='play','Échap : on la quitte')
    # l'aide en couche 3
    pg.evaluate("G.floor=2;nextFloor();G.mode='play'")
    ct=pg.evaluate("(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');const r=G.rooms[k];r.init=false;enter(k,[0,1]);G.mode='play';return r.items.filter(i=>i.row===2).map(i=>[i.k,i.id||''])})()")
    check(any(k=='ct' and i.startswith('elec:') for k,i in ct),f'boutique de la couche 3 : une attaque Électrik {ct}')
    w=pg.evaluate("(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');const r=G.rooms[k];enter(k,[1,0]);G.mode='play';r.enemies=[];return k})()")
    pg.wait_for_timeout(400)
    # 6 % du temps, la salle fait surgir une créature ordinaire : l'aide attend alors la salle suivante
    for _ in range(12):
        if pg.evaluate("G.aidC"):break
        pg.evaluate("(()=>{const r=R();r.wild=null;r.cap=null;r.cleared=false;r.enemies=[];G.enc=null;G.mode='play'})()");pg.wait_for_timeout(300)
    wi=pg.evaluate("R().wild?[sp(R().wild.id).type,sp(R().wild.id).type2||'']:null")
    check(wi is not None and 'elec' in wi,f'couche 3 : une créature Électrik surgit {wi}')
    # onglet Indices
    pg.evaluate("if(G.mode==='encounter'){G.enc.r.encSeen=true;G.enc=null}G.mode='play';openMenu();G.menuTab='indices'");pg.wait_for_timeout(400)
    check(pg.evaluate("MTABS.some(t=>t[0]==='indices')"),'onglet Indices dans la fiche')
    pg.locator('#game').screenshot(path='/tmp/br_indices.png')
    pg.evaluate("G.mode='play'")
    check(pg.evaluate("G.startId")==4,'le starter de la partie est noté (victoires par starter)')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
