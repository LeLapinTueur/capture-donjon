# Croo, étape 3 : son monde, trois manches, capture, échecs, reprise
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'getImageData' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""()=>{window.ACHV_OFF=true;window.step=(s,f)=>{for(let t=0;t<s;t+=1/60){if(G.mode==='encounter'){G.enc=null;resumePlay()}if(G.mode!=='play')return;f&&f(G.crF);update(1/60)}};
      window.cw=n=>{T.newGame(4);G.intro=null;G.mode='play';for(let i=0;i<20;i++)levelUp(act());act().offers=[];act().pas=[];act().held=null;for(let i=1;i<(n||1);i++)G.team.push({...act(),id:i,ab:[],pas:[],offers:[],up:{...act().up}});act().hp=act().max=500;G.balls={basic:9,super:0,hyper:0};enterCroo()};
      window.jump=ph=>{const F=crwStart('hello');crwCard(F,ph);step(3.1);return F};
      window.load=()=>{newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'};
      window.win=(ph,h)=>{const F=G.crF;if(h)F.hits=1;crwWin(F)};
      window.toCap=pure=>{cw();const F=crwStart('hello');F.pure=pure;F.last='r3';F.ph='won';F.t=2.7;step(4.2)}}""")
    ev("cw();step(1)");check(ev("crwOn()&&G.crF.ph==='hello'&&coucheNom(G.floor)==='Chez Croo'&&Store.runs[Store.slot].lab.st==='croo'"),'arrivée chez Croo, partie sauvegardée')
    ev("step(5)");check(ev("G.crF.ph==='card'&&G.crF.next==='r1'"),'il propose son jeu');ev("step(3.2)");check(ev("G.crF.ph==='r1'&&G.crF.pl.length===14"),'manche 1 : quatorze planètes')
    # déplacements : on ne tombe jamais dans le vide
    r=ev("""(()=>{let bad=0,seen=new Set();const F=G.crF;G.god=true;for(let i=0;i<24000;i++){if(i%20===0){const a=Math.random()*6.28;window.dx=Math.cos(a);window.dy=Math.sin(a)}moveP(dx*4,dy*4);F.st=[];F.mines=[];F.fan=9;F.rest=9;F.react=0;F.ph='r1';F.catch=0;F.diz=0;crwUpd(1/60);if(F.ph!=='r1')F.ph='r1';if(!P.hop){seen.add(F.cur);if(dist(P.x,P.y,F.pl[F.cur].x,F.pl[F.cur].y)>F.pl[F.cur].r)bad++}}G.god=false;return[bad,seen.size]})()""")
    check(r==[0,14],f'on saute de planète en planète, toutes atteignables, jamais dans le vide {r}')
    ev("jump('r1')");ev("for(let k=0;k<3;k++){let i=0;while(G.crF.ch&&i++<200){G.crF.st=[];step(1/60)}const F=G.crF;F.cur=F.ci;P.hop=null;F.rest=9;F.react=0;P.x=F.c.x;P.y=F.c.y;F.st=[];F.mines=[];step(1/60)}");check(ev("G.crF.ph==='won'&&G.crF.pure===1"),'attrapé trois fois : manche gagnée, parfaite')
    h=ev("(()=>{const F=jump('r1');G.bossHits=0;PS().dodge=0;for(let i=0;i<40&&!G.bossHits;i++){P.inv=0;F.mines=[{x:P.x,y:P.y+6,l:3,t:1}];step(1/60)}return[G.bossHits,F.hits,act().hp<500]})()");check(h[0]>=1 and h[1]==h[0] and h[2],f'une étoile touchée coûte des PV {h}')
    check(ev("(()=>{const F=jump('r1');G.bossHits=0;crwHop(7);P.inv=0;F.mines=[{x:P.x,y:P.y+6,l:3,t:1}];F.st=[{x:P.x,y:P.y,vx:0,vy:0,l:2}];step(1/60);return G.bossHits===0&&!!P.hop})()"),'intouchable pendant un saut')
    # manche 2
    r=ev("""(()=>{const run=good=>{const F=jump('r2');G.bossHits=0;let n=0;for(let i=0;i<3000&&F.ph==='r2';i++){const d=dist(P.x,P.y,CX,CY),q=F.rings.filter(q=>q.R<d+10).sort((u,v)=>v.R-u.R)[0];if(q){const a=q.g[0]+(good?0:Math.PI/2);P.x=CX+Math.cos(a)*130;P.y=CY+Math.sin(a)*130}if(!good)P.inv=0;act().hp=500;step(1/60)}return[F.ph,G.bossHits]};return[run(true),run(false)]})()""")
    check(r[0]==['won',0] and r[1][0]=='won' and r[1][1]>=6,f'la ronde : 0 coup dans les ouvertures, touché sinon {r}')
    # manche 3
    r=ev("""(()=>{const run=good=>{const F=jump('r3');G.bossHits=0;for(let i=0;i<3000&&F.ph==='r3';i++){const B=F.bl.filter(b=>b.al>.5);let a=B.length?B[0].a:0;if(!good){a=F.b;P.inv=0}P.x=CX+Math.cos(a)*165;P.y=CY+Math.sin(a)*165;act().hp=500;if(good&&F.bl.some(b=>b.st==='blink'&&b===B[0])){const c=B.find(b=>b.st==='on');if(c){P.x=CX+Math.cos(c.a)*165;P.y=CY+Math.sin(c.a)*165}}step(1/60)}return[F.ph,G.bossHits]};return[run(true),run(false)]})()""")
    check(r[0]==['won',0] and r[1][1]>=3,f'se cacher : 0 coup dans l’ombre, touché sinon {r}')
    check(ev("(()=>{jump('r2');let m=1e9;for(let i=0;i<120;i++){moveP(0,-6);m=Math.min(m,dist(P.x,P.y,CX,CY))}return m>=49})()"),'on ne traverse pas Croo')
    # enchaînement complet
    ev("cw();G.god=true;step(8.7)");seq=[]
    for ph in('r1','r2','r3'):seq.append(ev("G.crF.ph"));ev(f"win('{ph}',{'true' if ph=='r2' else 'false'});step(5.8)")
    check(seq==['r1','r2','r3'] and ev("G.crF.pure===2"),f'les trois manches s’enchaînent {seq}')
    # la capture
    ev("window.n0=G.balls.hyper;step(1.5)");r=ev("[R().wild&&R().wild.id,R().wild.daze.t===Infinity,G.lab.fight,G.balls.hyper-n0,G.crF.crown]");print(r);check(ev("!!R().wild&&R().wild.croo&&R().wild.id===151&&G.lab.fight==='cap'&&G.balls.hyper===1"),'il pose sa couronne, offre une Hyper Cupule, 3 essais')
    check(ev("(()=>{const w=R().wild,c2=chance(w,'basic');G.crF.pure=0;const c0=chance(w,'basic');return Math.abs(c2/c0-1.7)<.01})()"),'deux manches parfaites : +70 % de chance')
    ev("delete Store.caught[151];G.test=false;finishCap(R());step(1)");check(ev("!!Store.caught[151]&&G.crF.ph==='fin'&&G.team.some(m=>m.id===151)&&G.lab.fight==='done'"),'capturé : au bestiaire et dans l’équipe')
    ev("step(4)");check(ev("G.mode==='descend'&&G.desc.crw==='cap'&&!Store.runs[Store.slot]"),'il redescend avec toi');ev("G.desc.t=CRW_OUT");pg.wait_for_timeout(150);check(ev("G.mode==='win'"),'écran de victoire')
    ev("cw(4);G.crF=null;const F9=crwStart('hello');F9.last='r3';F9.ph='won';F9.t=2.7;step(4.2);finishCap(R())");check(ev("G.team.length===4&&!G.pending&&G.mode==='play'"),'équipe pleine : pas d’écran de choix')
    ev("toCap(0);dazeEnd(R(),R().wild,'tries');step(4.5)");check(ev("G.mode==='descend'&&G.desc.crw==='fuite'"),'trois essais ratés : il repart, pas une défaite')
    ev("toCap(0);G.balls={basic:0,super:0,hyper:0};step(2.6)");check(ev("G.crF.ph==='fin'&&G.crF.how==='fuite'"),'plus aucune Cupule : pas de blocage')
    # chromatique
    check(ev("(()=>{cw();const a=crwShinyP(0),b=crwShinyP(3);return Math.abs(a-1/16)<1e-9&&Math.abs(b-1/4)<1e-9})()"),'chromatique : 1/16 à 1/4')
    ev("delete Store.caught[151];cw();G.lab.roll=0;window.F8=crwStart('hello');F8.last='r3';F8.ph='won';F8.t=2.7;step(4.2)");c1=ev("R().wild.sh");ev("Store.caught[151]=true;cw();G.lab.roll=0;F8=crwStart('hello');F8.last='r3';F8.ph='won';F8.t=2.7;step(4.2)");check(not c1 and ev("R().wild.sh"),'jamais chromatique la première fois');ev("delete Store.caught[151]")
    # K.O.
    ev("cw(2);jump('r1');for(let i=0;i<80&&G.mode==='play';i++){P.inv=0;act().hp=1;hurt(null,40)}");check(ev("G.mode==='descend'&&G.desc.crw==='ko'&&!Store.runs[Store.slot]&&G.team.every(m=>!m.ko)"),'équipe K.O. : Croo ramène en bas, pas une défaite')
    # reprise
    ev("cw();jump('r2');saveRun();load();step(.2)");check(ev("crwOn()&&G.crF.ph==='hello'&&G.won"),'quitter pendant le jeu : on recommence chez lui')
    ev("toCap(1);saveRun();load();step(.2)");check(ev("G.mode==='descend'&&G.desc.crw==='fuite'"),'quitter pendant la capture : il est reparti')
    # le blocage sans Cupule est aussi réglé pour Lupior
    ev("T.newGame(4);G.intro=null;G.mode='play';G.balls={basic:0,super:0,hyper:0};tstLab('legende');G.god=true;step(9.3);R().wild.hp=1;step(2.6);R().wild.hp=1;step(2.8);R().wild.hp=0;wildFaint();step(2.8)");check(ev("G.lupF&&G.lupF.ph==='fin'"),'Lupior sans Cupule : pas de blocage non plus')
    # mode test et rendu
    for k,js in(('0',"G.crF?G.crF.ph==='hello':crwOn()"),('r1',"G.crF.next==='r1'"),('r2',"G.crF.next==='r2'"),('r3',"G.crF.next==='r3'"),('cap',"['won','bow'].includes(G.crF.ph)")):
        ev(f"T.newGame(4);G.intro=null;G.mode='play';openTest();G.tstCw='{k}';closeTest()");pg.wait_for_timeout(250);check(ev(js),f'mode test {k}')
        if k in('r1','r2','r3'):ev("G.god=true;step(8)");pg.wait_for_timeout(150)
    check(ev("(()=>{tstTab=2;const r=tstButtons().every(b=>b.y+b.h<=TST_Y+TST_H)&&tstCols().every(([,l])=>TST_Y+96+l.length*37<=TST_Y+TST_H-104);tstTab=0;return r})()"),'mode test : la colonne tient')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
