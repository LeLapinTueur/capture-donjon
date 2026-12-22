"""Quête de Lupior, étape 1 : épreuve en solo, derniers mots, deux sorties, ascenseur, reprise."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append('Error '+str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate
    def new():
        ev("window.ACHV_OFF=true;T.newGame(4);G.intro=null;G.mode='play'");pg.wait_for_timeout(80)
    def until(js,ms=9000):
        for _ in range(ms//100):
            if ev(js):return True
            pg.wait_for_timeout(100)
        return False
    # --- l'épreuve ---
    new();assert ev("G.solo")
    ev("G.team[0].id=EVO[4]&&EVO[4].to?EVO[4].to:G.team[0].id");pg.wait_for_timeout(80);assert ev("G.solo"),'évolution permise'
    ev("G.team.push(mkMon?mkMon(1,3):null)") if ev("typeof mkMon==='function'") else ev("G.team.push({...G.team[0],id:1})")
    pg.wait_for_timeout(80);assert not ev("G.solo"),'capture = rompue'
    ev("G.team.length=1");pg.wait_for_timeout(80);assert not ev("G.solo"),'rompue pour toujours'
    ev("saveRun()");assert ev("sanitizeRun(Store.runs[Store.slot]).solo")is False
    # une ancienne sauvegarde sans le champ
    new();ev("saveRun();window._s=JSON.parse(JSON.stringify(Store.runs[Store.slot]));delete _s.solo")
    ev("newGame(4,sanitizeRun(_s))");assert ev("G.solo")
    ev("_s.captures=2;newGame(4,sanitizeRun(_s))");assert not ev("G.solo")
    # Lupior jamais champion du combat final
    assert ev("(()=>{for(let i=0;i<300;i++)if(finalPool().includes(150))return false;return true})()")
    # --- vraie victoire en solo ---
    def finale(team):
        new();ev("G.keys=[...G.bossOrder];G.floor=8;nextFloor();G.mode='play'")
        if team:ev("G.team.push({...G.team[0],id:1})");pg.wait_for_timeout(80)
        ev("(()=>{const k='0,-1',r=G.rooms[k];initRoom(r);r.enemies=[];r.cleared=true;r.fin={ph:'open',open:1,w:6,gone:performance.now()-1e5};r.boss={ph:'done',final:true,admin:true,bk:'chef',name:BOSSES.chef.n};G.cur=k;P.x=CX;P.y=CY+60;delete Store.ach.final;window._w=bGet('win');finalWin(r,{x:CX,y:CY-60,face:1})})()")
    finale(False)
    assert ev("Store.ach.final===true"),'succès acquis tout de suite'
    assert ev("Store.runs[Store.slot].lab.st")=='asc'
    assert until("G.mode==='talk'");assert 'RÉVEILLEZ' in ev("LAB_LINE.solo");assert ev("G.talk.hint")=='continuer'
    ev("G.talk.t0=-1e9;advanceTalk()");assert until("R().bye.ph==='choice'",15000),ev("[G.mode,R().bye.ph]")
    # quitter puis reprendre : devant les deux sorties, sans recompter la victoire
    ev("newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'");pg.wait_for_timeout(200)
    print('reprise',ev("[R().type,R().bye.ph,G.solo,bGet('win')-_w]"));assert ev("R().type==='final'&&R().bye.ph==='choice'&&bGet('win')-_w===1")
    # descendre : passable, puis on arrive au Projet L
    ev("P.x=IX1-P.r-4;P.y=CY");assert until("G.mode==='descend'&&G.desc.lab");pg.wait_for_timeout(2400);pg.keyboard.press('Space');pg.wait_for_timeout(100)
    assert ev("G.desc.t>=EL_STOP");assert until("G.mode==='play'&&labOn()");ev("act().hp=0;labOut('ko');G.desc.t=LO_END");assert until("G.mode==='win'");assert ev("Store.runs[Store.slot]")is None
    # sortir à l'air libre
    finale(False);assert until("G.mode==='talk'");ev("G.talk.t0=-1e9;advanceTalk()");assert until("R().bye.ph==='choice'",15000)
    ev("P.x=IX0+P.r+4;P.y=CY");assert until("G.mode==='win'")
    # --- avec une équipe : pas d'ascenseur, partie effacée ---
    finale(True);assert ev("Store.runs[Store.slot]")is None;assert until("G.mode==='talk'")
    ev("G.talk.t0=-1e9;advanceTalk();saveRun()");assert ev("Store.runs[Store.slot]")is None;assert until("G.mode==='win'")
    print('ok');print(errs[:3]);b.close()
