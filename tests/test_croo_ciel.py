# Croo, étape 2 : le ciel s'ouvre après le boss final, choix des sorties, montée, reprise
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
    ev("""()=>{window.ACHV_OFF=true;CROO_LEG.forEach(i=>Store.caught[i]=true);window.step=(s,f)=>{for(let t=0;t<s;t+=1/60){if(G.mode==='talk'){G.talk.t0=-1e9;advanceTalk()}if(G.mode!=='play')return;f&&f();update(1/60)}};
      window.fin=(team,stars,out)=>{T.newGame(4);G.intro=null;G.mode='play';if(team){G.team.push({...G.team[0],id:1});step(.05)}G.keys=[...G.bossOrder];G.floor=8;G.croo.plan.forEach((e,i)=>e.st=i<stars?'done':'hid');G.croo.stars=stars;const o=G.test;G.test=true;nextFloor();G.test=o;G.croo.out=!!out;G.mode='play';
       const k='0,-1',r=G.rooms[k];initRoom(r);r.enemies=[];r.cleared=true;r.fin={ph:'open',open:1,w:6,gone:performance.now()-1e5};r.boss={ph:'done',final:true,admin:true,bk:'chef',name:BOSSES.chef.n};G.cur=k;setGeo(r);P.x=CX+150;P.y=CY+90;window.w0=bGet('win');finalWin(r,{x:CX,y:CY-60,face:1});return r};
      window.load=()=>{newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'}}""")
    # pas les quatre étoiles : fin habituelle
    ev("fin(true,3)");check(ev("!R().bye.sky&&!Store.runs[Store.slot]"),'trois étoiles, en équipe : fin habituelle');ev("step(6)");check(ev("G.mode==='win'"),'… écran de victoire')
    ev("fin(true,4,true)");check(ev("!R().bye.sky"),'une erreur dans la partie : pas de ciel')
    ev("fin(false,3)");check(ev("R().bye.solo&&!R().bye.sky"),'solo sans étoiles : seulement l’ascenseur')
    # équipe : ciel et air libre, pas d'ascenseur
    ev("fin(true,4)");check(ev("R().bye.sky&&!R().bye.solo&&!!Store.runs[Store.slot].lab&&Store.runs[Store.slot].lab.sky"),'quatre étoiles en équipe : le ciel est prévu et sauvegardé')
    ev("step(3.6)");check(ev("R().bye.ph==='choice'&&G.mode==='play'"),'après les derniers mots, le choix');ev("P.x=CX;P.y=CY;step(4.2)");check(ev("R().bye.sk>CSK_OPEN&&G.mode==='play'"),'déjà au centre quand ça s’ouvre : on n’est pas emporté')
    ev("P.x=IX1-P.r-4;P.y=CY;step(.3)");check(ev("G.mode==='play'&&!G.desc"),'pas d’ascenseur en équipe')
    # reprise
    ev("saveRun();load()");pg.wait_for_timeout(200);check(ev("R().type==='final'&&R().bye.ph==='choice'&&R().bye.sky&&!R().bye.solo&&G.team.length===2&&bGet('win')-w0===1"),'quitter et reprendre : devant les sorties, victoire non recomptée')
    ev("step(.2);P.x=CX+100;P.y=CY+60;step(.1);P.x=CX;P.y=CY+6;step(.1)");check(ev("G.mode==='descend'&&G.desc.croo"),'entrer dans la colonne : la montée commence')
    pg.wait_for_timeout(2300);pg.keyboard.press('Space');pg.wait_for_timeout(120);check(ev("G.desc.t>=CR_TOP"),'Espace passe la montée')
    for t in(3,6,9,11,13,15.5):ev(f"G.desc.t={t}");pg.wait_for_timeout(70)
    ev("G.desc.t=CR_END-.02");pg.wait_for_timeout(200);check(ev("typeof enterCroo==='function'||(G.mode==='win'&&!Store.runs[Store.slot])"),'arrivée (monde à venir : victoire)')
    # sortir à l'air libre
    ev("fin(true,4);step(3.6);step(1.5);P.x=IX0+P.r+4;P.y=CY;step(.1)");check(ev("G.mode==='win'"),'on peut préférer l’air libre')
    # solo : les trois sorties, une seule au choix
    ev("fin(false,4)");check(ev("R().bye.sky&&R().bye.solo"),'solo et quatre étoiles : ciel et ascenseur');ev("step(9);step(4)");check(ev("R().bye.ph==='choice'&&R().bye.sk>CSK_OPEN"),'les trois sorties sont ouvertes')
    ev("saveRun();load();step(.2)");check(ev("R().bye.solo&&R().bye.sky"),'… et gardées à la reprise')
    ev("P.x=IX1-P.r-4;P.y=CY;step(.1)");check(ev("G.desc&&G.desc.lab"),'l’ascenseur marche toujours');ev("G.desc.t=EL_END");pg.wait_for_timeout(200);check(ev("labOn()&&!G.lab.sky"),'une fois en bas, le ciel est refermé')
    # mode test
    for n,js in((1,"R().bye.sky&&!R().bye.solo"),(2,"R().bye.sky&&R().bye.solo"),(3,"G.desc&&G.desc.croo")):
        ev(f"T.newGame(4);G.intro=null;G.mode='play';openTest();G.tstSky={n};closeTest()");pg.wait_for_timeout(200);check(ev(js),f'mode test {n}')
    check(ev("[0,1,2].every(k=>{tstTab=k;const R0=tstTabR(0);return tstCols().length>0&&R0.x>TST_X+430&&tstButtons().every(b=>b.x>=TST_X&&b.x+b.w<=TST_X+TST_W&&b.y+b.h<=TST_Y+TST_H)})"),'mode test : trois onglets, tout tient');ev("tstTab=0")
    ev("CROO_LEG.forEach(i=>delete Store.caught[i])");check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
