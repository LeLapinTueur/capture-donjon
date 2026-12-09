from playwright.sync_api import sync_playwright
ids=['brute','pyra','toxi','volt','givra','spectra','bombix','croc']
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200)
    for i,k in enumerate(ids):
        pg.evaluate("""(k=>{const G=T.G;G.floor=%d;const bk=Object.keys(G.rooms).find(x=>G.rooms[x].type==='boss');const r=G.rooms[bk];r.bk=k;r.init=false;r.boss=null;G.bossOrder[G.floor-1]=k;T.enter(bk);})('%s')"""%(1+i*1,k))
        pg.wait_for_timeout(100)
        pg.keyboard.press('Space');pg.wait_for_timeout(100);pg.keyboard.press('Space');pg.wait_for_timeout(100);pg.keyboard.press('Space');pg.wait_for_timeout(100)
        pg.evaluate("(()=>{const r=T.R();r.enemies.filter(e=>e.boss).forEach(e=>{e.hp=0});T.act().hp=999;T.act().max=999})()")
        pg.wait_for_timeout(5000 if i in (0,3,6) else 2500)
        if i in (0,3,6,7):pg.query_selector('canvas').screenshot(path=f'/tmp/f_{k}.png')
        st=pg.evaluate("(()=>{const r=T.R(),tr=r.enemies.find(e=>e.kind==='trainer');return [T.G.mode,r.boss&&r.boss.ph,r.boss&&r.boss.name,tr&&tr.n,(T.G.strikes||[]).length,T.G.eb.length]})()")
        tr=pg.evaluate("(()=>{const r=T.R(),tr=r.enemies.find(e=>e.kind==='trainer');T.killEnemy(tr);return r.pick.filter(p=>p.k==='key').map(p=>p.id)})()")
        pg.evaluate("(()=>{const r=T.R(),k=r.pick.find(p=>p.k==='key');if(k){T.P.x=k.x;T.P.y=k.y}})()");pg.wait_for_timeout(300)
        if i==0:pg.wait_for_timeout(300);pg.query_selector('canvas').screenshot(path='/tmp/keyfx.png')
        print(k,st,tr,pg.evaluate("T.G.keys.join(',')"))
        pg.wait_for_timeout(2500)
    print(errs[:3]);b.close()
