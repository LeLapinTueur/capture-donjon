# Quazuix, étape 5 : comptines, aide de Dame Brume, Miroir de givre, succès et récompenses, mode test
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
    check(pg.evaluate("BRUME_C.quazuix.length")==4,'4 comptines pour Quazuix')
    check(pg.evaluate("(()=>{delete Store.caught[144];const a=brumeMax('quazuix');Store.caught[144]=true;const b=brumeMax('quazuix');delete Store.caught[144];return[a,b]})()")==[3,4],'la 4e seulement après la capture')
    # Dame Brume
    pg.evaluate("T.newGame(4);G.mode='play';G.test=true;for(const k in BRUME_TEST)delete BRUME_TEST[k];BRUME_TEST.win=1;G.coins=40;G.brume={k:G.cur,x:P.x,y:P.y,t0:0};openBrume();G.brumeOpen.t0=-1e9;G.brumeOpen.sel=brumeRows().findIndex(r=>r.key==='quazuix');brumeAct()")
    check(pg.evaluate("BRUME_TEST['bh:quazuix']")==1 and 'quatrième palier' in pg.evaluate("G.brumeOpen.line"),'Dame Brume chante la 1re comptine')
    pg.evaluate("G.brumeOpen.t0=-1e9;G.brumeOpen.sel=brumeRows().findIndex(r=>r.type==='aid'&&r.leg==='quazuix');brumeAct()")
    check(pg.evaluate("[G.aid,G.coins]")==['quazuix',28],'Bénédiction du givre : 12 pièces avec une comptine')
    check(pg.evaluate("(()=>{saveRun();return sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))).aid})()")=='quazuix','l’aide est gardée dans la sauvegarde')
    check(pg.evaluate("(()=>{BRUME_TEST['bh:petaix']=BRUME_TEST['bh:oumoark']=1;const n=brumeRows().length,c=BL(n-1);return n===7&&c.y+c.h<BW.y+BW.h-24})()"),'les 3 aides tiennent dans la fenêtre')
    pg.evaluate("closeBrume();G.mode='play'")
    ct=pg.evaluate("(()=>{const out=[];for(let k=0;k<8;k++){G.floor=3;G.mode='play';nextFloor();const r=Object.values(G.rooms).find(r=>r.type==='shop');enter(r.gx+','+r.gy,null);const it=r.items.find(i=>i.aid);out.push(it&&it.k==='ct'&&it.id.startsWith('glace:')&&!lockedId(it.id)&&it.p)}return out})()")
    check(all(x==8 for x in ct),f'couche 4 : une CT Glace à 8 pièces en boutique, à chaque fois {ct}')
    # Miroir de givre
    pg.evaluate("T.newGame(4);G.mode='play';G.god=true;const r=R();r.enemies=[];r.grid=new Array(COLS*ROWS).fill(0);act().ab=[SIG_QUA,null];act().cds=[0,0];P.x=CX;P.y=CY;P.ax=1;P.ay=0;useAbility(0)")
    check(pg.evaluate("!!G.mirror&&act().cds[0]>0"),'Miroir de givre : un reflet apparaît')
    pg.evaluate("const e=mkMonEnemy(10,CX+70,CY-190,3);e.hp=e.max=500;e.spd=0;R().enemies=[e];window.tstE=e;G.eb=[{x:CX+70,y:CY-160,vx:-110,vy:110,r:6,l:4,c:'#fff',home:false,ty:'feu',lv:3}]")
    seen=False
    for _ in range(20):
        pg.wait_for_timeout(100);E=pg.evaluate("[G.mirror&&G.mirror.n,tstE.hp]")
        if E[1]<500:seen=True;break
    check(seen,'il attire un tir ennemi et le renvoie sur l’ennemi')
    pg.evaluate("if(G.mirror)G.mirror.t=.01");pg.wait_for_timeout(200);check(pg.evaluate("G.mirror===null"),'puis il se brise')
    check(pg.evaluate("(()=>{act().cds=[0,0];useAbility(0);const k=Object.keys(G.rooms).find(k=>k!==G.cur);enter(k,null);return G.mirror===null})()"),'il ne suit pas dans une autre salle')
    # la cascade réagit aussi à cette capacité
    pg.evaluate("Store.ach={};G.test=false")
    check(pg.evaluate("lockedId(SIG_QUA)&&lockedId('T:glace:1')"),'CT et tir verrouillés avant les succès')
    for a in ['quaorbe','quazuix','quamir','quach']:
        check(pg.evaluate(f"!!ACH.find(a=>a.id==='{a}')&&!!ACHV_ART['{a}']&&!!ACH_TIP['{a}']"),f'succès {a} : médaille et conseil')
    pg.evaluate("T.newGame(4);G.test=false;G.mode='play';takeIceOrb(R(),P.x,P.y)")
    check(pg.evaluate("!!Store.ach.quaorbe&&!Store.ach.orbe&&!Store.ach.oumorbe"),'Porteur de givre, sans débloquer ceux des autres orbes')
    # Reflet fidèle : réussi, raté, et phase sautée
    M="((hit,skip)=>{Store.ach={};window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.god=true;tstQuaFight();G.test=false;const F=G.quaF;F.t0=-1e9;quaSpawn();G.mode='play';const w=R().wild,F2=G.quaF;const go=n=>{for(let i=0;i<n;i++){G.eb=[];quaUpd(F2,R(),.05)}};w.hp=w.max*.5;go(skip?1:40);if(hit)F2.fakeHit=true;w.hp=w.max*.2;go(3);return!!Store.ach.quamir})"
    check(pg.evaluate(M+"(false,false)"),'Reflet fidèle : aucun faux reflet touché')
    check(not pg.evaluate(M+"(true,false)"),'Reflet fidèle : raté si un faux reflet est touché')
    check(not pg.evaluate(M+"(false,true)"),'Reflet fidèle : pas donné si la phase est sautée')
    pg.evaluate("Store.ach={};G.quaF=null;R().wild.sh=true;finishCap(R())")
    check(pg.evaluate("!!Store.ach.quazuix&&!!Store.ach.quach"),'Maître du givre et Givre irisé à la capture chromatique')
    check(pg.evaluate("!Store.ach.petaix&&!Store.ach.petaixch&&!Store.ach.oumoark&&!Store.ach.oumch"),'… sans débloquer ceux des autres légendaires')
    check(pg.evaluate("(G.team.find(m=>m.id===144)||G.pending).ab[0]===SIG_QUA"),'Quazuix capturé connaît Miroir de givre')
    pg.evaluate("Store.ach.quamir=true");check(pg.evaluate("!lockedId(SIG_QUA)&&!lockedId('T:glace:1')&&!!pasGet('T:glace:1')&&!!BRE.givre&&!!BRE.boreale"),'récompenses débloquées et définies')
    check(pg.evaluate("[SIG_QUA,SIG_OUM,SIG_PETAIX].every(id=>!!abIconImg(abGet(id)))"),'icônes des trois attaques uniques')
    # rien en mode test
    pg.evaluate("Store.ach={};T.newGame(4);G.test=true;G.mode='play';takeIceOrb(R(),P.x,P.y)");check(not pg.evaluate("!!Store.ach.quaorbe"),'rien ne compte en mode test')
    # colonne du mode test
    check(pg.evaluate("TST_ACTS.some(a=>a[0]==='Quazuix')&&tstButtons().every(b=>b.x+b.w<=TST_X+TST_W&&b.y+b.h<=TST_Y+TST_H)"),'mode test : colonne Quazuix, tout tient dans le panneau')
    def tst(k):pg.evaluate(f"T.newGame(4);G.mode='play';openTest();G.tstQua='{k}';closeTest()")
    tst('cascade');check(pg.evaluate("[G.floor,!!R().casc,R().cleared,(act().ab[0]||'').startsWith('glace:')]")==[4,True,True,True],'mode test : aller à la cascade')
    pg.evaluate("G.mode='play';useAbility(0)");check(not pg.evaluate("grottoOf(R()).hidden"),'… et sa capacité Glace la fige')
    tst('orbe');check(pg.evaluate("[G.leg.k,G.leg.st,act().orb]")==['quazuix','orbe','glace'],'mode test : orbe de glace')
    tst('gardien');check(pg.evaluate("[G.floor,!!R().boss.guard]")==[7,True],'mode test : gardien Salzuor')
    tst('mur');check(pg.evaluate("[G.floor,G.leg.st,R().type]")==[7,'porte','boss'],'mode test : mur de glace')
    tst('glisse');check(pg.evaluate("!!(G.desc&&G.desc.tobo)"),'mode test : glissade')
    pg.wait_for_timeout(6500)
    tst('glacier');check(pg.evaluate("[G.floor,G.leg.st]")==[8,'glacier'],'mode test : couche du glacier')
    tst('combat');check(pg.evaluate("[R().type,G.quaF&&G.quaF.ph]")==['legende','intro'],'mode test : combat contre Quazuix')
    pg.evaluate("Store.ach={}")
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
