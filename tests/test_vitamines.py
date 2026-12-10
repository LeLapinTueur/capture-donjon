"""Vitamines : ramassage dans le sac, utilisation depuis la fiche, effet ±1, identification, sauvegarde."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.evaluate("T.G.intro=null;T.G.mode='play'")
    pg.evaluate("(()=>{const G=T.G;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');T.enter(k,null);const r=T.R();r.enemies=[];r.cleared=true;r.pick.push({x:300,y:400,k:'vit',v:0},{x:600,y:400,k:'vit',v:5});T.P.x=480;T.P.y=300})()")
    pg.evaluate("T.P.x=300;T.P.y=400");pg.wait_for_timeout(200);pg.evaluate("T.P.x=600;T.P.y=400");pg.wait_for_timeout(200)
    print('sac',pg.evaluate("T.G.vits"))
    pg.evaluate("(()=>{T.G.mode='play';T.openMenu();T.G.menuTab='stats';window.scrollTo(0,0)})()");pg.wait_for_timeout(300)
    def click(x,y):
        r=pg.evaluate("(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
        pg.mouse.click(r[0]+x*r[2]/960,r[1]+y*r[3]/640);pg.wait_for_timeout(120)
    before=pg.evaluate("JSON.stringify(T.act().up)+T.act().max")
    click(916,527);print('sélection',pg.evaluate("T.G.vitSel"));pg.query_selector('canvas').screenshot(path='/tmp/vitm.png')
    click(916,527);pg.wait_for_timeout(200)
    print('effet',before,'->',pg.evaluate("JSON.stringify(T.act().up)+T.act().max"),'connues',pg.evaluate("T.G.vitKnown"),'sac',pg.evaluate("T.G.vits"))
    pg.query_selector('canvas').screenshot(path='/tmp/vitm2.png')
    pg.evaluate("(()=>{T.saveRun();T.newGame(null,T.Store.runs[T.Store.slot])})()");pg.wait_for_timeout(300)
    print('reprise',pg.evaluate("[T.G.vitLook.length,T.G.vitKnown.join(','),T.G.vits.join(',')]"))
    print(errs[:3]);b.close()
