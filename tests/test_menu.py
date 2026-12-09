import sys
from playwright.sync_api import sync_playwright
tab=sys.argv[1] if len(sys.argv)>1 else 'stats'
out=sys.argv[2] if len(sys.argv)>2 else '/tmp/menu.png'
lvl=sys.argv[3] if len(sys.argv)>3 else '6'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(300);pg.evaluate("T.G.intro&&(T.G.intro=null,T.G.mode='play')")
    pg.evaluate("""(()=>{const m=T.act();m.lvl=%s;m.xp=20;m.pts=2;m.ab=['feu:0'];m.pas=['T:roche:0','T:normal:0','P:feu:0'];
      try{T.gainCharm('t_eau')}catch(e){}T.G.cts=['eau:1','T:glace:0'];const G=T.G;G.mode='play';T.openMenu();G.menuTab='%s'})()"""%(lvl,tab))
    pg.wait_for_timeout(400)
    pg.query_selector('canvas').screenshot(path=out)
    print(errs);b.close()
