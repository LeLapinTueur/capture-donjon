# Oumoark, étape 5 : comptines, aide de Dame Brume, Renaissance, succès et récompenses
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
    check(pg.evaluate("BRUME_C.oumoark.length")==4,'4 comptines pour Oumoark')
    check(pg.evaluate("(()=>{const c=Store.caught[146];delete Store.caught[146];const a=brumeMax('oumoark');Store.caught[146]=true;const b2=brumeMax('oumoark');if(!c)delete Store.caught[146];return[a,b2]})()")==[3,4],'la 4e comptine seulement après la capture')
    # Dame Brume : comptine puis aide
    pg.evaluate("T.newGame(4);G.mode='play';G.test=true;for(const k in BRUME_TEST)delete BRUME_TEST[k];BRUME_TEST.win=1;G.coins=40;G.brume={k:G.cur,x:P.x,y:P.y,t0:0};openBrume()")
    pg.evaluate("G.brumeOpen.t0=-1e9;G.brumeOpen.sel=brumeRows().findIndex(r=>r.key==='oumoark');brumeAct()")
    check(pg.evaluate("BRUME_TEST['bh:oumoark']")==1 and 'deuxième palier' in pg.evaluate("G.brumeOpen.line"),'Dame Brume chante la 1re comptine d’Oumoark')
    rows=pg.evaluate("brumeRows().map(r=>r.type+':'+(r.key||r.leg))")
    check('aid:oumoark' in rows,f'l’aide d’Oumoark apparaît dans sa liste {rows}')
    pg.evaluate("G.brumeOpen.t0=-1e9;G.brumeOpen.sel=brumeRows().findIndex(r=>r.type==='aid'&&r.leg==='oumoark');brumeAct()")
    check(pg.evaluate("[G.aid,G.coins]")==['oumoark',28],'Bénédiction des braises : 10 + 2 par comptine (12 pièces)')
    s=pg.evaluate("(()=>{saveRun();return sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))).aid})()")
    check(s=='oumoark','l’aide est gardée dans la sauvegarde')
    pg.evaluate("closeBrume();G.floor=1;nextFloor();G.mode='play';const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');enter(k,[1,0]);G.mode='play';R().enemies=[];clearRoom(R())")
    check(pg.evaluate("!!R().wild&&hasT(sp(R().wild.id),'feu')"),'couche 2 : une créature Feu surgit dans la première salle nettoyée')
    check(pg.evaluate("G.aidC")==True,'une seule fois par partie')
    # Renaissance
    pg.evaluate("T.newGame(4);G.mode='play';G.god=false;const m=act();m.ab=[SIG_OUM,null];m.hp=1;P.inv=0;hurt(null,50)")
    r=pg.evaluate("[act().ko,act().hp,Math.ceil(act().max/3),G.mode]")
    check(r[0]==False and r[1]==r[2] and r[3]=='play',f'Renaissance : K.O. évité, 1/3 des PV {r}')
    pg.evaluate("P.inv=0;act().hp=1;hurt(null,50)");check(pg.evaluate("act().ko"),'une seule fois par couche')
    pg.evaluate("T.newGame(4);G.mode='play';const m=act();m.ab=[SIG_OUM,null];m.reborn=1;G.floor=1;nextFloor();G.mode='play';m.hp=1;P.inv=0;hurt(null,50)")
    check(pg.evaluate("!act().ko"),'elle revient à la couche suivante')
    cd=pg.evaluate("(()=>{const m=act();m.cds=[0,0];useAbility(0);return m.cds[0]})()");check(cd==0,'appuyer sur sa touche ne la consomme pas (passive)')
    check(pg.evaluate("lockedId(SIG_OUM)"),'CT Renaissance verrouillée avant le succès')
    # succès
    pg.evaluate("Store.ach={};G.test=false")
    for a in ['oumorbe','oumoark','oumcold','oumch']:
        check(pg.evaluate(f"!!ACH.find(a=>a.id==='{a}')&&!!ACHV_ART['{a}']&&!!ACH_TIP['{a}']"),f'succès {a} : médaille et conseil')
    pg.evaluate("T.newGame(4);G.test=false;G.mode='play';nextFloor();G.mode='play';const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');enter(k,[1,0]);G.mode='play';R().enemies=[];legBossWon(R(),null,CX,CY)")
    check(pg.evaluate("!!Store.ach.oumorbe"),'Porteur de braise : obtenir l’Orbe de feu')
    check(pg.evaluate("!Store.ach.orbe"),'… sans débloquer Porteur d’orage')
    pg.evaluate("G.oumF={out:3,embers:[],coldA:0};oumEmbers(G.oumF,R(),0)");check(pg.evaluate("!!Store.ach.oumcold"),'Cendres froides : éteindre les 3 braises')
    pg.evaluate("G.oumF=null;const r=R();spawnWild(r,146);r.wild.oum=true;r.wild.leg=true;r.wild.sh=true;finishCap(r)")
    check(pg.evaluate("!!Store.ach.oumoark&&!!Store.ach.oumch"),'Maître du soleil et Soleil irisé à la capture chromatique')
    check(pg.evaluate("!Store.ach.petaix&&!Store.ach.petaixch"),'… sans débloquer les succès de Pétaix')
    check(pg.evaluate("(G.team.find(m=>m.id===146)||G.pending).ab[0]===SIG_OUM"),'Oumoark capturé connaît Renaissance')
    check(not pg.evaluate("lockedId(SIG_OUM)") and not pg.evaluate("lockedId('T:sol:1')"),'récompenses débloquées (CT et tir)')
    check(pg.evaluate("!!BRE.braise&&!!BRE.solaire&&!!pasGet('T:sol:1')"),'breloques et tir définis')
    pg.evaluate("Store.ach={}")
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
