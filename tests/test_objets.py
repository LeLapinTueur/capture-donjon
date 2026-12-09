from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    pg.evaluate("T.newGame(1)");pg.wait_for_timeout(200);pg.evaluate("T.G.intro&&(T.G.intro=null,T.G.mode='play')");pg.keyboard.press('Escape');pg.wait_for_timeout(1500)
    # build a decorated combat room
    k=pg.evaluate("""(()=>{const G=T.G;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');const r=G.rooms[k];T.enter(k,[0,-1]);r.enemies=[];r.cleared=true;r.grass=[];for(let i=0;i<5;i++)r.grass.push(2*15+2+i);r.fires=[{i:6*15+11,x:120+11.5*48,y:146+6.5*48,hp:4,lit:true},{i:2*15+11,x:120+11.5*48,y:146+2.5*48,hp:4,lit:true}];r.pick.push({x:300,y:470,k:'chest',t:'wood'},{x:380,y:470,k:'chest',t:'iron'},{x:460,y:470,k:'bomb'},{x:520,y:470,k:'pkey'});T.P.x=200;T.P.y=270;return k})()""")
    pg.wait_for_timeout(400);pg.query_selector('canvas').screenshot(path='/tmp/obj1.png')
    # bomb
    pg.evaluate("(()=>{T.P.x=480;T.P.y=300;T.act().hp=99;T.act().max=99})()");pg.click('canvas',position={'x':5,'y':5});pg.evaluate("T.G.mode='play'")
    rocks=pg.evaluate("T.R().grid.filter(v=>v===1).length")
    pg.keyboard.press('KeyB');pg.wait_for_timeout(200);pg.evaluate("T.P.x=200;T.P.y=500");pg.wait_for_timeout(1000);pg.query_selector('canvas').screenshot(path='/tmp/obj2.png');pg.wait_for_timeout(600)
    print('bombs',pg.evaluate("T.G.bombs"),'rocks',rocks,'->',pg.evaluate("T.R().grid.filter(v=>v===1).length"))
    # chests
    pg.evaluate("T.P.x=300;T.P.y=470");pg.wait_for_timeout(300)
    pg.evaluate("T.P.x=380;T.P.y=470");pg.wait_for_timeout(300)
    print('chests',pg.evaluate("T.R().pick.filter(p=>p.k==='chest').map(p=>p.t+':'+p.open).join(',')"),pg.evaluate("T.G.pkeys"))
    pg.evaluate("T.P.x=520;T.P.y=470");pg.wait_for_timeout(200);pg.evaluate("T.P.x=380;T.P.y=430");pg.wait_for_timeout(100);pg.evaluate("T.P.x=380;T.P.y=470");pg.wait_for_timeout(400)
    print('chests2',pg.evaluate("T.R().pick.filter(p=>p.k==='chest').map(p=>p.t+':'+p.open).join(',')"),pg.evaluate("T.G.pkeys"))
    pg.query_selector('canvas').screenshot(path='/tmp/obj3.png')
    # fire: starter id1 plant -> hurt
    pg.evaluate("(()=>{const f=T.R().fires[0];T.P.inv=0;T.act().hp=10;T.P.x=f.x;T.P.y=f.y})()");pg.wait_for_timeout(200);print('fire hp',pg.evaluate("T.act().hp"))
    # grass boost
    print('grass',pg.evaluate("(()=>{T.P.x=120+4.5*48;T.P.y=146+2.5*48;return [T.sp(T.act().id).type]})()"))
    # locked door test
    print(pg.evaluate("(()=>{const G=T.G;const l=Object.values(G.rooms).filter(r=>r.locked).map(r=>r.type);return l.join(',')})()"))
    print(errs[:3]);b.close()
