"""Combat contre Lupior (étape 3) : réveil, phases impossibles à sauter, attaques, copie, capture, échec, K.O., reprise."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append('Error '+str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append('Error '+m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'getImageData' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    ev("""()=>{window.ACHV_OFF=true;window.step=(s,f)=>{for(let t=0;t<s;t+=1/60){if(G.mode==='encounter'){G.enc=null;G.mode='play';G.noFire=false}if(G.mode!=='play')return;f&&f();update(1/60)}};
      window.lup=(id)=>{T.newGame(4);G.intro=null;G.mode='play';for(let i=0;i<20;i++)levelUp(act());if(id){act().id=id;G.startId=id}act().offers=[];act().hp=act().max=500;enterLab();const r=Object.values(G.rooms).find(r=>r.type==='legende');enter(r.gx+','+r.gy,null);P.x=CX-200;P.y=CY+90;window.LR=r}}""")
    # réveil : pas de Cupule, pas de tir, puis il apparaît avec ses PV
    ev("lup();step(4)");assert ev("G.lupF.ph==='intro'&&G.lupF.neon>=3&&G.lupF.crack>=2&&!LR.wild&&legNoBall()&&!LR.cleared")
    ev("step(5.3)");r=ev("[LR.wild.id,LR.wild.max,lupHp(),G.lupF.ph,LR.wild.hp===LR.wild.max]");print('réveil',r);assert r[0]==150 and abs(r[1]-r[2])<3 and r[3]=='fight' and r[4]
    assert ev("legNoBall()"),'pas de capture avant de l\'assommer'
    # un coup énorme ne saute aucune phase
    ev("LR.wild.hp=1;wildFaint();step(.05)");assert ev("G.lupF.p2===1&&!G.lupF.p3&&LR.wild.shield&&!LR.wild.dazed")
    ev("step(2.6)");assert ev("!LR.wild.shield&&G.lupF.al===1")
    ev("LR.wild.hp=1;wildFaint();step(.05)");assert ev("G.lupF.p3===1&&!LR.wild.dazed&&G.lupF.pure2!=null");ev("step(2.6)");assert ev("LR.lz.length===2")
    # chaque attaque peut toucher, et reste sans erreur dans les 3 phases
    for ph,ks in((1,['orbs','tp']),(2,['dash','beam','nova','stream','proj','orbit','strike','buff','blast','zone','blink','inconnue']),(3,['spiral','rift','tp3','orbs'])):
        for k in ks:
            for _ in range(6):
                r=ev("""([ph,k])=>{G.god=false;lup();step(9.3);const F=G.lupF;if(ph>1){LR.wild.hp=1;step(2.5)}if(ph>2){LR.wild.hp=1;step(2.7)}LR.lz=[];window.ATK_FORCE=k;lupClear(F);F.cd=ph===2&&k!=='buff'?99:0;F.ac=0;G.bossHits=0;let mx=0;step(6,()=>{if(ph===2&&k!=='buff')F.cd=99;act().hp=500;PS().dodge=0;mx=Math.max(mx,G.eb.length+F.fx.length+F.orbs.length+F.rifts.length+(F.wave?1:0)+(F.tp?1:0));if(k==='orbit'||k==='wave'||k==='nova'||k==='blast'){P.x=LR.wild.x+90;P.y=LR.wild.y+20}});window.ATK_FORCE=null;return[G.bossHits,mx,LR.wild.x>IX0&&LR.wild.x<IX1&&LR.wild.y>IY0&&LR.wild.y<IY1]}""",[ph,k])
                if r[0]>0:break
            print(ph,k,r);assert r[1]>0 and r[2] and (r[0]>0 or k in('buff',)),(ph,k,r)
    # aucune créature n'est insensible à ses tirs
    assert ev("(()=>{lup();const k=act().id,ok=DEX.every(d=>{act().id=d.id;return !!lupTy()&&effOn(lupTy(),d)>0});act().id=k;return ok})()")
    # le souffle copié (Nova, Explosion) ne renvoie ni n'efface tes tirs
    assert ev("(()=>{lup();step(9.3);const F=G.lupF;lupClear(F);F.wave={t:0,d:1};const b={x:LR.wild.x-80,y:LR.wild.y,vx:400,vy:0,l:1,r:5,dmg:9,type:'normal',own:true,hit:new Set(),pierce:false,bounce:0};G.pb=[b];lupEffects(F,LR,LR.wild,1/60,1);return b.vx===400&&b.dmg===9&&b.l>0})()")
    # capture : la corruption s'échappe, il ne se débat plus, il entre au bestiaire, puis victoire
    down="lup();delete Store.caught[150];G.test=false;step(9.3);G.god=true;LR.wild.hp=1;step(2.6);LR.wild.hp=1;step(2.8);LR.wild.hp=0;wildFaint();step(.5)"
    ev(down);r=ev("[LR.wild.dazed,LR.wild.daze.t===Infinity,G.lab.fight,G.eb.length,legNoBall()]");print('assommé',r);assert r==[True,True,'cap',0,False]
    ev("step(3)");assert ev("G.eb.length===0&&!!LR.wild")
    ev("finishCap(LR);step(1)");assert ev("!!Store.caught[150]&&G.lupF.how==='capture'&&G.lab.fight==='done'")
    ev("P.x=CX;P.y=IY1-20;keys.KeyS=true;step(1);keys.KeyS=false");assert ev("R()===LR"),'on ne quitte pas la salle pendant la fin'
    ev("step(4)");assert ev("G.mode==='descend'&&G.desc.labOut==='cap'");ev("G.desc.t=LO_END");pg.wait_for_timeout(150);assert ev("G.mode==='win'")
    # 3 essais ratés : il disparaît, pas une défaite
    ev(down);ev("dazeEnd(LR,LR.wild,'tries');step(5)");assert ev("G.mode==='descend'&&G.desc.labOut==='fuite'")
    # K.O. pendant le combat
    ev("lup();step(9.3);G.god=false;for(let i=0;i<80&&G.mode==='play';i++){P.inv=0;act().hp=1;hurt(null,40)}");assert ev("G.mode==='descend'&&G.desc.labOut==='ko'&&Store.runs[Store.slot]===null")
    # reprise : combat recommencé depuis la salle de soin ; pendant la capture, il s'est rendormi
    load="newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'"
    ev("lup();step(9.3);saveRun();"+load);pg.wait_for_timeout(200);r=ev("[R().type,!G.lupF,G.lab.fight]");print('reprise',r);assert r[0]=='soin' and r[1]
    ev("(()=>{const r=Object.values(G.rooms).find(r=>r.type==='legende');enter(r.gx+','+r.gy,null);step(9.4)})()");assert ev("!!R().wild&&R().wild.lup")
    ev(down+";saveRun();"+load);pg.wait_for_timeout(300);assert ev("G.mode==='descend'&&G.desc.labOut==='fuite'")
    # chromatique : seulement si déjà capturé, plus de chances avec des salles sans plaie
    r=ev("(()=>{lup();G.lab.clean=0;const a=lupShinyP();G.lab.clean=4;return[a,lupShinyP()]})()");assert r==[1/16,1/4]
    ev("lup();Store.caught[150]=true;G.lab.roll=0;step(9.3)");assert ev("LR.wild.sh");ev("lup();delete Store.caught[150];G.lab.roll=0;step(9.3)");assert not ev("LR.wild.sh")
    # rendu de chaque phase
    ev("lup();step(.1)")
    for js in("G.lupF.t=5","G.lupF.t=7","step(4);G.god=true","LR.wild.hp=1","step(2.5);LR.wild.hp=1","step(2.6);LR.wild.hp=0;wildFaint()"):
        ev(js);pg.wait_for_timeout(300)
    print('ok');print(errs[:3]);b.close()
