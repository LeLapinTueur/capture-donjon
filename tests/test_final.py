from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.evaluate("T.G.intro&&(T.G.intro=null,T.G.mode='play')");
    pg.evaluate("(()=>{const G=T.G;G.keys=[...G.bossOrder];G.floor=8;T.act().lvl=25;T.act().max=999;T.act().hp=999;T.nextFloor()})()");pg.wait_for_timeout(300)
    print(pg.evaluate("[T.G.floor,Object.keys(T.G.rooms).join(';'),T.G.cur]"))
    pg.evaluate("T.enter('0,-1',[0,-1])");pg.wait_for_timeout(1200)
    print('mode',pg.evaluate("T.G.mode"))
    pg.wait_for_timeout(1800);pg.query_selector('canvas').screenshot(path='/tmp/door1.png')
    pg.wait_for_timeout(2500);pg.query_selector('canvas').screenshot(path='/tmp/door2.png')
    pg.wait_for_timeout(1500);print('mode',pg.evaluate("T.G.mode"))
    pg.query_selector('canvas').screenshot(path='/tmp/door3.png')
    for _ in range(3):pg.keyboard.press('Space');pg.wait_for_timeout(120)
    for w in range(6):
        pg.wait_for_timeout(1700)
        st=pg.evaluate("(()=>{const r=T.R();const ms=r.enemies.filter(e=>e.boss&&e.kind==='mon'&&e.hp>0);const o=[r.fin.ph,r.fin.w,ms.map(e=>T.sp(e.id).name+':'+Math.round(e.hp)).join(',')];ms.forEach(e=>T.killEnemy(e));return o})()")
        print(st)
        if w==2:pg.query_selector('canvas').screenshot(path='/tmp/wave.png')
    pg.wait_for_timeout(2000);print(pg.evaluate("[T.R().fin.ph,T.R().boss.ph]"))
    pg.evaluate("T.act().hp=999");pg.wait_for_timeout(4000);pg.query_selector('canvas').screenshot(path='/tmp/chief.png')
    pg.evaluate("(()=>{const tr=T.R().enemies.find(e=>e.kind==='trainer');tr.hp=tr.max*.5})()");pg.wait_for_timeout(4000)
    pg.evaluate("(()=>{const tr=T.R().enemies.find(e=>e.kind==='trainer');tr.hp=tr.max*.2})()");pg.wait_for_timeout(4000);pg.query_selector('canvas').screenshot(path='/tmp/chief3.png')
    pg.evaluate("G.team.push({...G.team[0],id:1})");pg.wait_for_timeout(100)  # en équipe : pas d'ascenseur
    pg.evaluate("(()=>{const tr=T.R().enemies.find(e=>e.kind==='trainer');T.killEnemy(tr)})()");pg.wait_for_timeout(1500)
    print('derniers mots',pg.evaluate("G.mode==='talk'"))
    for _ in range(3):
        if pg.evaluate("G.mode==='talk'"):pg.keyboard.press('Space');pg.wait_for_timeout(200)
    for _ in range(12):
        if pg.evaluate("G.mode")=='win':break
        if pg.evaluate("G.mode")=='achv':pg.keyboard.press('Space')
        pg.wait_for_timeout(500)
    assert pg.evaluate("G.mode")=='win',pg.evaluate("G.mode")
    print('end mode',pg.evaluate("T.G.mode"),pg.evaluate("T.Store.runs[T.Store.slot]"))
    pg.query_selector('canvas').screenshot(path='/tmp/win.png')
    print(errs[:3]);b.close()
