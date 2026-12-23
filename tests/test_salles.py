from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.keyboard.press('Escape');pg.wait_for_timeout(1500)
    # generation stats
    print(pg.evaluate("""(()=>{const c={};for(let f=1;f<=8;f++)for(let k=0;k<20;k++){T.G.floor=f;T.genFloor();for(const r of Object.values(T.G.rooms))c[r.type]=(c[r.type]||0)+1}return JSON.stringify(c)})()"""))
    pg.reload();pg.wait_for_timeout(1200);pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.keyboard.press('Escape');pg.wait_for_timeout(1500)
    def room(ty,extra=''):
        return pg.evaluate("""(ty=>{const G=T.G;let k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat'&&k!=='0,0');const r=G.rooms[k];r.type=ty;r.init=false;r.hidden=false;r.cleared=!['prison'].includes(ty);if(ty==='prison')r.wid=25;if(ty==='arene')r.arIds=['loupe','boussole','baie'];T.P.x=480;T.P.y=520;T.enter(k,[0,-1]);if(T.G.mode==='encounter'){T.G.enc.t0=0;closeEncounter()}return k})('%s')"""%ty)
    G=lambda e:pg.evaluate(e)
    pg.evaluate("(()=>{T.G.floor=3;T.genFloor();T.enter('0,0',null)})()")
    # secret
    print('secret',pg.evaluate("(()=>{const s=Object.values(T.G.rooms).find(r=>r.type==='secret');return s&&[s.gx,s.gy,s.hidden]})()"))
    print(pg.evaluate("""(()=>{const G=T.G;const s=Object.values(G.rooms).find(r=>r.type==='secret');const k=Object.keys(G.rooms).find(k=>{const r=G.rooms[k];return !r.hidden&&Math.abs(r.gx-s.gx)+Math.abs(r.gy-s.gy)===1});const r=G.rooms[k];T.enter(k,null);r.cleared=true;r.enemies=[];T.act().pas.push('T:roche:0');const before=(()=>{const q={...s};return 0})();const dx=s.gx-r.gx,dy=s.gy-r.gy;for(let i=0;i<5;i++)T.crackHit(r,{x:dx?(dx<0?100:860):480,y:dy?(dy<0?120:600):362});return [s.hidden,!!T.nb(r,dx,dy),k]})()"""))
    pg.wait_for_timeout(300);pg.query_selector('canvas').screenshot(path='/tmp/sr_secret.png')
    # prison
    print('ERR',len(errs));k=room('prison');pg.wait_for_timeout(500);print('ERR2',len(errs),(errs[-1][:300] if errs else ''));pg.query_selector('canvas').screenshot(path='/tmp/sr_prison.png')
    pg.evaluate("(()=>{T.act().hp=99;T.act().max=99;T.R().enemies.forEach(e=>T.killEnemy(e))})()");pg.wait_for_timeout(2200)
    print('prison',pg.evaluate("[T.R().pz.st,T.G.team.length,T.G.mode]"))
    # autel
    k=room('autel');pg.wait_for_timeout(300);pg.evaluate("(()=>{T.act().hp=20;T.act().max=20})()")
    res=[]
    for i in range(8):
        pg.evaluate("T.P.x=480;T.P.y=420");pg.wait_for_timeout(120);pg.evaluate("T.P.x=480;T.P.y=360;T.P.inv=0");pg.wait_for_timeout(150)
    print('autel',pg.evaluate("[T.R().sac,T.act().hp,JSON.stringify(T.G.egg),T.R().pick.map(p=>p.k).join(',')]"))
    pg.query_selector('canvas').screenshot(path='/tmp/sr_autel.png')
    # egg tick
    pg.evaluate("(()=>{if(!T.G.egg)T.G.egg={id:30,n:2}})()")
    for i in range(2):
        pg.evaluate("(()=>{const G=T.G;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat'&&!G.rooms[k].cleared);if(k){T.enter(k,null);T.R().enemies=[];T.clearRoom(T.R())}})()");pg.wait_for_timeout(300)
    pg.wait_for_timeout(1700);print('egg',pg.evaluate("[JSON.stringify(T.G.egg),T.G.team.length,T.G.mode]"))
    pg.evaluate("(()=>{if(T.G.mode==='release'){T.G.team.pop&&0}})()")
    if pg.evaluate("T.G.mode")=='release':pg.keyboard.press('Digit5');pg.wait_for_timeout(200)
    # pension
    k=room('pension');pg.wait_for_timeout(300);pg.evaluate("T.P.x=480;T.P.y=330");pg.wait_for_timeout(200)
    print('pension mode',pg.evaluate("T.G.mode"));pg.query_selector('canvas').screenshot(path='/tmp/sr_pension.png')
    pg.keyboard.press('Digit1');pg.wait_for_timeout(200);print('pension',pg.evaluate("[T.G.mode,T.G.pension&&T.sp(T.G.pension.id).name,T.G.team.length]"))
    # arena
    pg.evaluate("T.act().hp=T.act().max")
    k=room('arene');pg.wait_for_timeout(300);pg.evaluate("T.P.x=480;T.P.y=362");pg.wait_for_timeout(1500)
    pg.query_selector('canvas').screenshot(path='/tmp/sr_arena.png')
    for w in range(3):
        pg.evaluate("(()=>{T.act().hp=99;T.R().enemies.forEach(e=>T.killEnemy(e))})()");pg.wait_for_timeout(1400)
    for w in range(20):
        if pg.evaluate("T.R().pick.some(p=>p.grp)"):break
        pg.evaluate("(()=>{T.act().hp=99;T.R().enemies.forEach(e=>T.killEnemy(e))})()");pg.wait_for_timeout(500)
    print('arena',pg.evaluate("[T.R().ar.ph,T.R().cleared,T.R().pick.filter(p=>p.grp).map(p=>p.id).join(',')]"))
    pg.evaluate("(()=>{const q=T.R().pick.find(p=>p.grp);T.P.x=q.x;T.P.y=q.y})()");pg.wait_for_timeout(300)
    print('after pick',pg.evaluate("T.R().pick.filter(p=>p.grp).length"))
    # save roundtrip
    pg.evaluate("(()=>{T.saveRun();T.Store.saveLocal()})()");pg.reload();pg.wait_for_timeout(1500)
    print('reload',pg.evaluate("(()=>{const s=T.Store.runs[T.Store.slot];return [!!s.fl,s.pension&&s.pension.id,JSON.stringify(s.egg)]})()"))
    print(errs[:4]);b.close()
