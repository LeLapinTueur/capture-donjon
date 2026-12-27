"""Projet L (Lupior, étape 2) : plan, lasers, téléporteurs, drones, cuve, capture au bestiaire, K.O. sans défaite, reprise."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append('Error '+str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append('Error '+m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    def until(js,ms=9000):
        for _ in range(ms//100):
            if ev(js):return True
            pg.wait_for_timeout(100)
        return False
    ev("""()=>{window.lab=()=>{window.ACHV_OFF=true;T.newGame(4);G.intro=null;G.mode='play';for(let i=0;i<9;i++)levelUp(act());act().hp=act().max;enterLab()};
      window.go=(t,z)=>{const r=Object.values(G.rooms).find(r=>r.type===t&&(z==null||(r.sz||'')===z));enter(r.gx+','+r.gy,null);return r}}""")
    # --- plan : 8 salles reliées, la salle des cuves en impasse, jamais de salle à droite du hall ---
    ev("lab()")
    bad=ev("""()=>{let bad=[],rare=0,sh=0,N=1500;for(let i=0;i<N;i++){genLab();const L=Object.values(G.rooms),c=t=>L.filter(r=>r.type===t).length;
      if(L.length!==8||c('combat')!==4||c('cuves')!==1||c('soin')!==1||c('legende')!==1||L.filter(r=>r.sz).length!==2)bad.push('n');if(G.rooms['1,0'])bad.push('asc');
      const seen=new Set(['0,0']),q=['0,0'];while(q.length){const r=G.rooms[q.pop()];for(const[a,b]of DIRS){const k=(r.gx+a)+','+(r.gy+b);if(G.rooms[k]&&!seen.has(k)){seen.add(k);q.push(k)}}}if(seen.size!==8)bad.push('lien');
      const v=L.find(r=>r.type==='cuves');if(DIRS.filter(([a,b])=>G.rooms[(v.gx+a)+','+(v.gy+b)]).length!==1)bad.push('impasse');if(isMythe(sp(v.wid)))bad.push('mythe');
      if(sp(v.wid).tier==='rare')rare++;if(v.wsh)sh++}enter('0,0',null);return[bad.slice(0,5),rare/N,sh/N]}""")
    print('plan',bad);assert not bad[0];assert .33<bad[1]<.62 and .02<bad[2]<.085
    # --- salles : ennemis, drones, dalles accessibles ---
    ev("lab()")
    for z,mon,dr in(('',(2,3),1),('wide',(3,3),2),('big',(3,3),2)):
        r=ev("z=>{const r=go('combat',z);return[r.enemies.filter(e=>e.kind==='mon').length,r.enemies.filter(e=>e.kind==='drone').length,r.tp.length,r.lz.length,r.tp.every(T=>[T.a,T.b].every(([x,y])=>cellAt(r,x,y)===0))]}",z)
        print(z or 'normale',r);assert mon[0]<=r[0]<=mon[1] and r[1]==dr and r[4]
    # --- laser : allumé il blesse, éteint non ---
    ev("()=>{const r=go('combat','');r.enemies=[mkMonEnemy(4,IX0+40,IY0+40,1)];r.enemies[0].hp=9e9;r.enemies[0].para=9e9;r.grid.fill(0);r.tp=[];r.lz=[{v:true,ph:0,off:0}]}")
    res=ev("()=>{const r=R(),l=r.lz[0];const at=c=>{r.lt=LZ_CY*2+c;const s=laserAt(r,l);P.x=s.p;P.y=CY;P.inv=0;act().hp=act().max;act().max=50;act().hp=50;PS().dodge=0;labUpd(0);return[s.on,s.warn,act().hp]};return[at(.3),at(1.1),at(2.5)]}")
    print('laser',res);assert res[0][0] is False and res[0][2]==50;assert res[1][1] and res[1][2]==50;assert res[2][0] and res[2][2]<50
    # --- téléporteur ---
    res=ev("()=>{const r=R();r.lz=[];r.tp=[{c:'#4ae0ff',a:[IX0+100,CY],b:[IX1-100,CY]}];G.tpLk=false;P.x=IX0+100;P.y=CY-8;labUpd(0);const x1=P.x;labUpd(0);const x2=P.x;P.x-=60;labUpd(0);P.x+=60;labUpd(0);return[x1>CX,x2===x1,P.x<CX]}")
    print('dalles',res);assert all(res)
    # --- drone : vise puis tire ---
    ev("()=>{const r=R();r.tp=[];r.enemies=[mkEnemy('drone',CX,IY0+60,5)];r.enemies[0].hp=9e9;r.enemies[0].cd=.1;P.x=CX;P.y=IY1-40;window.shots=0;const o=eshot;eshot=(...a)=>{shots++;o(...a)};G.god=true}")
    assert until("shots>=2",4000),'le drone tire';ev("G.god=false")
    # une salle nettoyée ne fait jamais surgir de créature sauvage
    assert ev("()=>{const r=R();r.enemies=[];spawnWild(r);return !r.wild&&r.cleared}")
    # --- cuve : on la brise en tirant, capture au bestiaire ---
    ev("()=>{lab();window.v=go('cuves');v.wid=30;v.wsh=true;delete Store.caught[30];P.x=CX;P.y=CY+90;P.ax=0;P.ay=-1;for(let i=0;i<6;i++){G.pb.push({x:CX,y:CY,vx:0,vy:0,l:1,r:5,own:true,hit:new Set()});vatUpd(v)}}")
    assert ev("v.vat.st==='open'&&v.wild&&v.wild.id===30&&v.wild.sh&&G.mode==='encounter'")
    ev("G.enc=null;G.mode='play';finishCap(v)")
    r=ev("[G.team.length,G.team[0].id===4||true,!!Store.caught[30],!!Store.shiny[30],G.lab.cap,G.mode,v.cleared,G.pending]");print('capture',r)
    assert r[0]==1 and r[2] and r[3] and r[4] and r[5]=='play' and r[6] and r[7] is None
    # l'œuf ne rejoint pas l'équipe au labo
    ev("()=>{lab();G.egg={id:7,n:1};const r=go('combat','');r.enemies=[];clearRoom(r)}");assert ev("G.team.length===1&&G.egg.n===1")
    # --- sauvegarde et reprise ---
    ev("()=>{lab();window.v=go('cuves');v.wid=DEX.find(d=>d.tier==='commun'&&!shBlock(d.id)).id;window._w=v.wid;v.wsh=true;saveRun();window._s=JSON.parse(JSON.stringify(Store.runs[Store.slot]))}")
    ev("newGame(4,sanitizeRun(_s));G.intro=null;G.mode='play'");pg.wait_for_timeout(250)
    r=ev("[labOn(),G.won,R().type,R().wid===_w,R().wsh,R().vat.st,Object.keys(G.rooms).length,coucheNom(G.floor)]");print('reprise',r);assert r==[True,True,'cuves',True,True,'shut',8,'Projet L']
    # une salle de combat quittée en plein combat est regénérée façon labo
    ev("()=>{go('combat','');saveRun();newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'}");pg.wait_for_timeout(200);assert ev("R().type==='combat'&&!!R().lz&&R().enemies.some(e=>e.kind==='drone')")
    # quitter en plein combat contre la créature de la cuve : elle est partie, la cuve reste brisée
    ev("()=>{const r=go('cuves');vatOpen(r);saveRun();newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'}");assert ev("R().cleared&&!R().wild&&R().vat.st==='open'")
    # --- K.O. : pas une défaite ---
    ev("()=>{lab();go('combat','big');G.god=false;P.inv=0;for(let i=0;i<60&&G.mode==='play';i++){P.inv=0;act().hp=1;hurt(null,40)}}");assert until("G.mode==='descend'&&G.desc.labOut==='ko'",2000)
    assert ev("Store.runs[Store.slot]")is None;pg.wait_for_timeout(1300);pg.keyboard.press('Space');assert until("G.mode==='win'",3000);assert ev("G.team[0].ko")is False
    # --- l'ascenseur mène bien au labo, et la salle de Lupior se termine sans défaite (en attendant l'étape 3) ---
    ev("()=>{lab();startElevator.call(null);G.desc.t=EL_END}");pg.wait_for_timeout(200);assert ev("labOn()&&R().type==='start'&&G.mode==='play'&&P.x>CX")
    if not ev("typeof lupRoom==='function'"):
        ev("go('legende')");assert until("G.mode==='descend'",8000);ev("G.desc.t=LO_END");assert until("G.mode==='win'",2000)
    print('ok');print(errs[:3]);b.close()
