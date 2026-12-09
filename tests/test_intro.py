from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);print(pg.evaluate("T.G.intro&&T.G.intro.kind"))
    pg.keyboard.press('Escape');pg.wait_for_timeout(100)
    pg.evaluate("(()=>{T.askNew();T.confirmNew(true);T.newGame(7)})()");pg.wait_for_timeout(1500);print(pg.evaluate("T.G.intro&&T.G.intro.kind"))
    pg.query_selector('canvas').screenshot(path='/tmp/restart.png')
    print(errs[:3]);b.close()
