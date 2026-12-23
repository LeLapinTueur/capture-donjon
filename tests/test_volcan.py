# Oumoark, étape 3 : chemin de cendre, couche « Le Cœur du Volcan », geysers, souffle, ennemis, soin, mode test
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.floor=4;G.leg={k:'oumoark',st:'porte',tk:G.cur,dx:0,dy:-1,t0:0};startVolcano()")
    check(pg.evaluate("G.mode")=='descend' and pg.evaluate("!!G.desc.ash"),'le passage lance le chemin de cendre')
    try:pg.wait_for_function("G.floor===5&&G.leg.st==='volcan'",timeout=15000)
    except Exception:pass
    pg.wait_for_timeout(500);check(pg.evaluate("[G.mode,G.floor,G.leg.st]")==['descend',5,'volcan'],'la couche 5 est générée pendant l’animation')
    pg.keyboard.press('Space')
    try:pg.wait_for_function("G.mode==='play'",timeout=2500)
    except Exception:pass
    check(pg.evaluate("G.mode")=='play','Espace : on passe l’animation')
    check(pg.evaluate("coucheNom(5)")=='Le Cœur du Volcan' and pg.evaluate("BIO().n")=='Cœur du Volcan','nom et décor de la couche')
    ty=pg.evaluate("Object.values(G.rooms).map(r=>r.type)")
    check(5<=len(ty)<=6 and ty.count('soin')==1 and ty.count('legende')==1 and 'boss' not in ty,f'5 à 6 salles : {ty}')
    # toutes les salles : chemins connexes, pas d'eau, lave autour
    res=pg.evaluate("""(()=>{const out=[];for(const k of Object.keys(G.rooms)){enter(k,[1,0]);const g=R().grid;out.push([g.includes(3),g.filter(v=>v===2).length,connectedVol(R())])}return out})()""")
    check(all(not w for w,_,_ in res),'aucune case d’eau')
    check(all(n>20 for _,n,_ in res),'de la lave dans chaque salle')
    check(all(c for _,_,c in res),'les chemins relient toutes les portes')
    for _ in range(40):
        pg.evaluate("{const r=Object.values(G.rooms).find(r=>r.type==='combat');r.init=false;r.edge=null;initVolRoom(r)}")
        if not pg.evaluate("connectedVol(Object.values(G.rooms).find(r=>r.type==='combat'))"):check(False,'grille de combat non connexe');break
    # ennemis
    en=pg.evaluate("Object.values(G.rooms).filter(r=>r.type==='combat').flatMap(r=>{if(!r.init){G.cur=Object.keys(G.rooms).find(k=>G.rooms[k]===r);initRoom(r)}return r.enemies.map(e=>e.id)})")
    check(all(pg.evaluate(f"(d=>(hasT(d,'feu')||hasT(d,'roche')||hasT(d,'sol'))&&!hasT(d,'eau'))(sp({i}))") for i in en),'ennemis Feu, Roche ou Sol, jamais Eau')
    check(pg.evaluate("Object.values(G.rooms).filter(r=>r.type==='combat').every(r=>r.enemies.length>=2&&r.enemies.length<=3)"),'2 ou 3 ennemis par salle')
    # mouvement : lave infranchissable sauf Vol
    check(pg.evaluate("(playerMask()&M_PIT)>0"),'la lave bloque une créature Feu')
    # geysers
    pg.evaluate("const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');enter(k,[1,0]);G.mode='play';R().enemies.forEach(e=>{e.x=-999;e.y=-999});P.inv=0")
    q=pg.evaluate("R().gey.length");check(q>=1,f'geysers dans la salle ({q})')
    hp0=pg.evaluate("act().hp");pg.evaluate("const q=R().gey[0];q.ph='bub';q.t=.01;P.x=q.x;P.y=q.y;P.inv=0;update(.02);update(.02)")
    check(pg.evaluate("R().gey[0].ph")=='up','après le bouillonnement, la colonne de feu')
    check(pg.evaluate("act().hp")<hp0,'la colonne de feu blesse')
    # souffle
    pg.evaluate("R().gey.forEach(q=>{q.ph='idle';q.t=99});P.inv=0;const e=volEdge(R())[0];P.x=IX0+(e.i%COLS+.5)*TS;P.y=IY0+((e.i/COLS|0)+.5)*TS;G.volB={ph:'warn',t:.01};update(.02)")
    hp1=pg.evaluate("act().hp");pg.evaluate("P.inv=0;update(.02)")
    check(pg.evaluate("G.volB.ph")=='flood' and pg.evaluate("act().hp")<hp1,'le souffle : la lave déborde et blesse au bord des chemins')
    pg.evaluate("G.volB={ph:'calm',t:99};G.team.forEach(m=>{m.ko=false;m.hp=m.max});G.mode='play'")
    # soin
    pg.evaluate("act().hp=1;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='soin');enter(k,[1,0]);G.mode='play';update(.02)")
    check(pg.evaluate("act().hp===act().max&&R().pick.some(p=>p.k==='superball')"),'salle de soin : soin et Super Cupule')
    # salle d'Oumoark puis sortie
    pg.evaluate("const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');enter(k,[1,0]);G.mode='play';update(.02)")
    check(pg.evaluate("!!(G.oumF&&G.oumF.ph==='intro')"),'la salle d’Oumoark lance le combat')
    pg.evaluate("G.oumF=null;G.leg.fight=null")
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return s&&s.leg&&s.leg.st})()")
    check(s=='volcan','la couche du volcan est gardée dans la sauvegarde')
    pg.evaluate("G.mode='play';nextFloor()");check(pg.evaluate("[G.floor,G.leg.st,BIO().n!=='Cœur du Volcan']")==[6,'fini',True],'en sortant : couche 6 normale')
    # mode test
    cols=pg.evaluate("TST_ACTS.map(a=>a[0])");check('Oumoark' in cols,'mode test : colonne Oumoark')
    pg.evaluate("T.newGame(4);G.mode='play';openTest();G.tstOum='volcan';closeTest()");check(pg.evaluate("[G.floor,G.leg.st]")==[5,'volcan'],'mode test : couche du volcan')
    pg.evaluate("G.mode='play';openTest();G.tstOum='porte';closeTest()");check(pg.evaluate("[G.floor,G.leg.st,R().type]")==[4,'porte','boss'],'mode test : porte de lave')
    pg.evaluate("G.mode='play';openTest();G.tstOum='cendre';closeTest()");check(pg.evaluate("!!(G.desc&&G.desc.ash)"),'mode test : chemin de cendre')
    pg.wait_for_timeout(2000);pg.keyboard.press('Space');pg.wait_for_timeout(900)
    pg.evaluate("T.newGame(1);G.mode='play';G.floor=2;openTest();TST_OUM.find(b=>b[0]==='Équipe tout Feu')[1]();closeTest()")
    check(pg.evaluate("allFire()&&G.fireOK"),'mode test : équipe tout Feu')
    pg.evaluate("G.mode='play';openTest();G.tstOum='orbe';closeTest()");check(pg.evaluate("[G.leg.k,G.leg.st,act().orb]")==['oumoark','orbe','feu'],'mode test : orbe de feu')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
