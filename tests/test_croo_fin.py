# Croo, étape 4 : Caprice, succès secrets, récompenses, Dame Brume, mode test
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'getImageData' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("window.ACHV_OFF=true;window.ng=()=>{T.newGame(4);G.intro=null;G.mode='play';G.god=true;const r=R();r.enemies=[];r.grid=new Array(COLS*ROWS).fill(0);r.type='combat';const e=mkMonEnemy(10,CX+120,CY,1);e.hp=e.max=9e5;e.para=9e9;r.enemies=[e];r.cleared=false;P.x=CX-60;P.y=CY;P.ax=1;P.ay=0;G.pb=[];window.E9=e}")
    # Caprice
    r=ev("""(()=>{const n={orage:0,givre:0,double:0,feu:0,all:0};for(let i=0;i<600;i++){ng();const l=startCaprice(act());if(l.length===4)n.all++;else n[l[0]]++}return n})()""")
    check(all(r[k]>90 for k in('orage','givre','double','feu')) and 30<r['all']<100,f'Caprice : un pouvoir au hasard, les quatre une fois sur dix {r}')
    check(ev("(()=>{ng();startCaprice(act(),CAPR);return !!G.kite&&!!G.mirror&&!!G.dbl&&G.pb.filter(b=>b.type==='feu').length===24})()"),'tout à la fois : cerf-volant, miroir, double et feu')
    check(ev("(()=>{ng();act().ab=[SIG_CROO];act().cds=[0,0];useAbility(0);const a=act().cds[0]>0&&!!G.capr;G.capr=null;useAbility(0);return a&&!G.capr})()"),'touche A : il part, puis se recharge')
    pg.wait_for_timeout(700);check(ev("!!abIconImg(abGet(SIG_CROO))"),'icône de Caprice')
    # Tir stellaire
    check(ev("(()=>{ng();act().pas=['T:psy:1'];fire();const n=G.pb.length,h=E9.hp;for(let i=0;i<60&&E9.hp===h;i++){E9.para=9e9;update(1/60)}const st=G.pb.filter(b=>b.home===5&&b.r===4).length;for(let i=0;i<60;i++){E9.para=9e9;P.cd=9;update(1/60)}return E9.hp<h&&st>=2&&G.pb.length<30})()"),'Tir stellaire : deux étoiles à l’impact, sans réaction en chaîne')
    # breloques
    r=ev("(()=>{ng();const m=act(),a=mst(m),p0=PS(m);m.held='rire';const s1=mst(m).spd/a.spd;m.held='etoilee';const p=PS(m);m.held=null;return[s1,p.dmg/p0.dmg,p.rate/p0.rate,p.spd/p0.spd,p.ss/p0.ss]})()");check(all(abs(x-y)<1e-6 for x,y in zip(r,[1.1,1.08,1.08,1.08,1.08])),f'Grelot et Couronne {r}')
    r=ev("""(()=>{let a=0,b=0,n=0;for(let i=0;i<30;i++){T.newGame(4);G.intro=null;G.mode='play';act().held='rire';for(const k in G.rooms){const q=G.rooms[k];if(q.type==='secret'||q.type==='boss')continue;const near=DIRS.some(([x,y])=>{const s=G.rooms[(q.gx+x)+','+(q.gy+y)];return s&&s.type==='secret'});G.enc=null;G.mode='play';enter(k,null);n++;if(near!==!!G.bell)a++;if(near)b++}}act().held=null;return[a,b>10,b<n*.7]})()""");check(r==[0,True,True],f'le Grelot ne tinte qu’à côté d’une salle secrète {r}')
    # succès secrets
    ids=['crootrouve','croo4','croo','crooch'];ev("Store.ach={};G.test=false")
    check(all(ev(f"(()=>{{const a=ACH.find(a=>a.id==='{i}');return a.n==='???'&&!/Croo/.test(a.d+ACH_TIP['{i}']+unlockName(a.u)+achRewardInfo(a.u).t+achRewardInfo(a.u).d)&&!!ACHV_ART['{i}']}})()") for i in ids),'tant qu’ils ne sont pas obtenus : ???, sans jamais nommer Croo')
    check(ev("lockedId(SIG_CROO)&&lockedId('T:psy:1')&&!breList().includes('rire')&&!breList().includes('etoilee')&&!/Croo|Caprice/.test(encyLock('c:'+SIG_CROO)+encyLock('b:rire'))"),'récompenses verrouillées, l’encyclopédie ne trahit rien')
    ev("CROO_LEG.forEach(i=>Store.caught[i]=true);T.newGame(4);G.intro=null;G.mode='play';G.test=false;window.fin=k=>{const r=R();r.croo={k,st:'play'};G.crooC={r,k,ph:'go',t:0,x:CX,y:CY};crooEnd(G.crooC,true)};fin(G.croo.plan[0].k)")
    check(ev("!!Store.ach.crootrouve&&!Store.ach.croo4&&ACH.find(a=>a.id==='crootrouve').n==='Trouvé !'"),'première cachette : Trouvé !, et le nom se dévoile')
    ev("G.croo.plan.slice(1).forEach(e=>fin(e.k))");check(ev("!!Store.ach.croo4"),'quatre cachettes : Quatre étoiles')
    ev("Store.ach={};G.crooC=null;enterCroo();const F7=crwStart('hello');F7.last='r3';F7.ph='won';F7.t=2.7;for(let i=0;i<260;i++){if(G.mode==='encounter'){G.enc=null;resumePlay()}update(1/60)}R().wild.sh=true;finishCap(R())")
    check(ev("!!Store.ach.croo&&!!Store.ach.crooch&&!Store.ach.lupior&&!Store.ach.petaix"),'capture chromatique : Le grand jeu et Rose irisé');check(ev("G.team.find(m=>m.id===151).ab[0]===SIG_CROO"),'Croo connaît Caprice')
    check(ev("!lockedId(SIG_CROO)&&breList().includes('etoilee')"),'récompenses débloquées')
    ev("Store.ach={};delete Store.caught[151];T.newGame(4);G.test=true;ach('croo')");check(ev("Object.keys(Store.ach).length")==0,'rien ne compte en mode test')
    # Dame Brume
    L="(()=>{T.newGame(4);G.mode='play';G.test=true;G.brume={k:G.cur,x:P.x,y:P.y,t0:0};openBrume();const l=G.brumeOpen.line,n=brumeRows().some(r=>r.id===151);closeBrume();G.mode='play';return[l,n]})()"
    r=ev(L);check('entendu rire' in r[0] and not r[1],'Dame Brume : une seule phrase, Croo absent de sa liste')
    ev("Store.caught[151]=true");c=ev(L)[0];ev("delete Store.caught[151];delete Store.caught[144]");d=ev(L)[0];check('rire' not in c and 'rire' not in d,'… plus rien une fois capturé, ni avant les quatre légendaires')
    # écran des succès et mode test
    ev("Store.ach={crootrouve:true};homeNow&&0") if ev("typeof homeNow==='function'") else ev("Store.ach={crootrouve:true}")
    check(ev("(()=>{try{ctx.save();drawAchScreen();ctx.restore();return true}catch(e){return String(e)}})()") is True,'l’écran des succès se dessine')
    check(ev("[0,1,2].every(k=>{tstTab=k;return tstButtons().every(b=>b.x>=TST_X&&b.x+b.w<=TST_X+TST_W&&b.y+b.h<=TST_Y+TST_H)})"),'mode test : tout tient')
    ev("T.newGame(4);G.intro=null;G.mode='play';openTest();const q=tstFind('Caprice : tout');tstClick({x:q.x+5,y:q.y+5});closeTest();tstTab=0");check(ev("!!G.kite&&!!G.dbl"),'mode test : Caprice, tout à la fois');pg.wait_for_timeout(300)
    ev("Store.ach={};CROO_LEG.forEach(i=>delete Store.caught[i])");check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
