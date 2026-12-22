# Lupior, étape 4 : comptines, Double psychique, succès et récompenses, mode test
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'getImageData' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    ev("window.ACHV_OFF=true")
    # comptines
    check(ev("(()=>{delete Store.caught[150];const a=brumeMax('lupior');Store.caught[150]=true;const b=brumeMax('lupior');delete Store.caught[150];return[a,b]})()")==[3,4],'3 comptines, la 4e après la capture')
    ev("T.newGame(4);G.mode='play';G.test=true;for(const k in BRUME_TEST)delete BRUME_TEST[k];G.coins=40;G.brume={k:G.cur,x:P.x,y:P.y,t0:0};openBrume();G.brumeOpen.sel=brumeRows().findIndex(r=>r.key==='lupior')")
    L=ev("(()=>{const o=[];for(let i=1;i<=4;i++){BRUME_TEST.win=i;brumeAct();o.push(G.brumeOpen.line)}return o})()")
    check('quatrième attend' in L[0] and 'un seul te suffise' in L[1] and 'dernier tyran' in L[2],'une comptine par victoire')
    check('le chemin se fait seul' in L[3],'quand on les connaît toutes : elle ne peut rien pour lui')
    check(not ev("brumeRows().some(r=>r.type==='aid'&&r.leg==='lupior')"),'aucune aide proposée')
    ev("closeBrume();G.mode='play'")
    # Double psychique
    ev("T.newGame(4);G.mode='play';G.god=true;const r=R();r.enemies=[];r.grid=new Array(COLS*ROWS).fill(0);act().ab=[SIG_LUP];act().cds=[0,0];const e=mkMonEnemy(10,CX,CY,3);e.hp=e.max=9e5;e.para=9e9;r.enemies=[e];P.x=CX-150;P.y=CY;P.ax=1;P.ay=0;useAbility(0);G.pb=[];fire()")
    r=ev("[!!G.dbl,G.dbl.x>CX+50,act().cds[0]>0,G.pb.filter(b=>!b.dblB).length,G.pb.filter(b=>b.dblB).length,G.pb.find(b=>b.dblB).vx<0,G.pb.find(b=>b.dblB).dmg/G.pb.find(b=>!b.dblB&&b.crit===G.pb.find(c=>c.dblB).crit).dmg]")
    print(r);check(r[0] and r[1] and r[2] and r[3]==r[4]>0 and r[5],'le double est de l’autre côté de l’ennemi et répète le tir');check(abs(r[6]-.7)<.01,'à 70 % des dégâts')
    ev("G.dbl.t=.01");pg.wait_for_timeout(150);check(ev("!G.dbl"),'il disparaît après sa durée')
    ev("act().cds=[0,0];useAbility(0);enter(Object.keys(G.rooms).find(k=>k!==G.cur),null)");check(ev("!G.dbl"),'il ne suit pas dans une autre salle')
    # Tir hanté : traverse et tourne vers le suivant
    n=ev("""(()=>{T.newGame(4);G.mode='play';G.god=true;const r=R();r.grid=new Array(COLS*ROWS).fill(0);const mk=(x,y)=>{const e=mkMonEnemy(10,x,y,1);e.hp=e.max=9e5;e.para=9e9;return e};r.enemies=[mk(CX-60,CY),mk(CX-20,CY+110),mk(CX+90,CY+90)];act().pas=['T:spectre:1'];P.x=CX-170;P.y=CY;P.ax=1;P.ay=0;G.pb=[];fire();G.pb.length=1;G.pb[0].home=0;const h=r.enemies.map(e=>e.hp);for(let i=0;i<90;i++){r.enemies.forEach((e,k)=>{e.para=9e9;e.cd=9;e.atk=null});update(1/60)}return r.enemies.filter((e,k)=>e.hp<h[k]).length})()""")
    check(n==3,f'Tir hanté : un seul tir touche 3 ennemis ({n})')
    # Lien d'âme et Troisième œil
    r=ev("(()=>{T.newGame(4);const m=act();const a=PS(m).dmg;m.held='lien';const b=PS(m).dmg;G.team.push({...m,held:null});const c=PS(m).dmg;G.team.length=1;m.held='tiers';const q=PS(m);m.held=null;return[b/a,c/a,q.dodge,q.cdr]})()");check(abs(r[0]-1.2)<1e-6 and abs(r[1]-1)<1e-6 and r[2]>=.15 and abs(r[3]-1.1)<1e-6,f'Lien d’âme seul/en équipe, Troisième œil {r}')
    # succès
    ev("Store.ach={};G.test=false")
    check(ev("lockedId(SIG_LUP)&&lockedId('T:spectre:1')&&!breList().includes('lien')&&!breList().includes('tiers')"),'récompenses verrouillées avant les succès')
    for a in['lupsolo','lupior','lupself','lupch']:check(ev(f"!!ACH.find(a=>a.id==='{a}')&&!!ACHV_ART['{a}']&&!!ACH_TIP['{a}']"),f'succès {a} : médaille et conseil')
    W="(solo=>{Store.ach={};T.newGame(4);G.intro=null;G.mode='play';if(!solo)G.team.push({...G.team[0],id:1});update(1/60);const r={type:'final',enemies:[],boss:{final:true,admin:true,bk:'chef',ph:'x',name:''},grid:null,pick:[]};finalBye(r,{x:CX,y:CY});G.lab=null;return[!!Store.ach.final,!!Store.ach.lupsolo]})"
    check(ev(W+"(true)")==[True,True],'Seuls contre tous : boss final avec sa seule créature');check(ev(W+"(false)")==[True,False],'… pas avec une équipe')
    C="""((touch,sh)=>{Store.ach={};delete Store.caught[150];T.newGame(4);G.intro=null;G.mode='play';for(let i=0;i<20;i++)levelUp(act());act().offers=[];act().hp=act().max=900;enterLab();const r=Object.values(G.rooms).find(r=>r.type==='legende');enter(r.gx+','+r.gy,null);G.god=true;const st=s=>{for(let t=0;t<s;t+=1/60){if(G.mode==='encounter'){G.enc=null;G.mode='play'}update(1/60)}};st(9.3);r.wild.hp=1;st(2.6);if(touch){G.god=false;for(let i=0;i<50&&!(G.bossHits>G.lupF.hits2);i++){P.inv=0;hurt(null,9)}G.god=true}r.wild.hp=1;st(2.8);const self=!!Store.ach.lupself;r.wild.hp=0;wildFaint();r.wild.sh=sh;finishCap(r);return[self,!!Store.ach.lupior,!!Store.ach.lupch,!!Store.ach.petaix||!!Store.ach.oumoark||!!Store.ach.quazuix,G.team.find(m=>m.id===150).ab[0]===SIG_LUP]})"""
    check(ev(C+"(false,true)")==[True,True,True,False,True],'copie sans être touché, capture, chromatique, Lupior connaît son attaque')
    check(ev(C+"(true,false)")==[False,True,False,False,True],'touché pendant la copie : pas de « Plus fort que soi »')
    check(ev("!lockedId(SIG_LUP)&&!!abIconImg(abGet(SIG_LUP))&&!!pasGet('T:spectre:1')"),'CT débloquée, icône présente')
    # un écran de succès pendant la scène de fin ne la bloque pas
    ev("window.ACHV_OFF=false;Store.ach={};ACH_Q.length=0");ev(C+"(false,false)");pg.wait_for_timeout(500);seen=ev("G.mode")
    for _ in range(60):
        if ev("G.mode==='descend'||G.mode==='win'"):break
        if ev("G.mode==='achv'"):pg.keyboard.press('Space')
        pg.wait_for_timeout(300)
    check(seen=='achv' and ev("G.mode==='descend'||G.mode==='win'"),f'écran de succès ({seen}) puis la fin continue');ev("window.ACHV_OFF=true;ACH_Q.length=0;G.achv=null")
    # rien en mode test
    ev("Store.ach={};T.newGame(4);G.test=true;ach('lupior');lupMirrorWon()");check(ev("Object.keys(Store.ach).length")==0,'rien ne compte en mode test')
    # panneau de test : deux onglets, tout tient
    check(ev("[0,1].every(k=>{tstTab=k;return tstButtons().every(b=>b.x>=TST_X&&b.x+b.w<=TST_X+TST_W&&b.y+b.h<=TST_Y+TST_H)&&tstCols().every(([,l])=>TST_Y+96+l.length*37<=TST_Y+TST_H-104)})"),'mode test : les deux onglets tiennent dans le panneau')
    ev("T.newGame(4);G.intro=null;G.mode='play';openTest();tstTab=0;{const r=tstTabR(1);tstClick({x:r.x+5,y:r.y+5})}");check(ev("tstTab===1&&G.mode==='test'"),'un clic change d’onglet');ev("closeTest()")
    def tst(lab):ev(f"T.newGame(4);G.intro=null;G.mode='play';openTest();const b=tstFind({lab!r});tstClick({{x:b.x+5,y:b.y+5}});closeTest()");pg.wait_for_timeout(150)
    for lab,js in(('Fin en solo',"!!R().bye&&R().bye.solo"),('Descente en',"G.desc&&G.desc.lab"),('Étage Projet',"labOn()&&R().type==='start'"),('Salle des cuves',"R().type==='cuves'"),('Combat contre Lupior',"G.lupF&&G.lupF.ph==='intro'"),('Sa phase de copie',"G.lupF.p2===1&&!G.lupF.p3&&!!R().wild"),('Sa phase corrompue',"G.lupF.p3===1&&!!R().wild")):
        tst(lab);check(ev(js),f'mode test : {lab}')
    ev("openTest();if(G.mode!=='test')G.mode='test';const q=tstFind('Double psy');tstClick({x:q.x+5,y:q.y+5});closeTest()");check(ev("act().ab[0]===SIG_LUP"),'mode test : Double psychique')
    ev("Store.ach={}");check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
