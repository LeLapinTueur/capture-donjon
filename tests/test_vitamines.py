"""Sac : vitamines (ramassage, don à une créature, ±1, identification, sauvegarde), breloque glissée, CT, soins rechargés par salle, transition de couche."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':1200})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.evaluate("T.G.intro=null;T.G.mode='play'")
    pg.evaluate("(()=>{const G=T.G;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');T.enter(k,null);const r=T.R();r.enemies=[];r.cleared=true;r.pick.push({x:300,y:400,k:'vit',v:0},{x:600,y:400,k:'vit',v:5});T.P.x=480;T.P.y=300})()")
    pg.evaluate("T.P.x=300;T.P.y=400");pg.wait_for_timeout(200);pg.evaluate("T.P.x=600;T.P.y=400");pg.wait_for_timeout(200)
    print('sac',pg.evaluate("T.G.vits"))
    pg.evaluate("""(()=>{const G=T.G,m=T.act();G.team.push({...m,id:7,up:{spd:0,dmg:0,rate:0,ss:0},ab:['eau:0'],pas:[],held:null,offers:[],cds:[0,0],rcd:[0,0]});
      G.charms=['t_glace'];G.cts=['P:vol:0'];G.mode='play';T.openMenu();G.menuTab='inv'})()""");pg.wait_for_timeout(300)
    R=pg.evaluate("(()=>{window.scrollTo(0,0);const r=document.querySelector('canvas').getBoundingClientRect();return [r.x,r.y,r.width/960,r.height/640]})()")
    sc=lambda x,y:(R[0]+x*R[2],R[1]+y*R[3])
    def cells():return [[k,*sc(x,y)] for k,x,y in pg.evaluate("['bre','ct','vit'].flatMap(k=>invLayout(k).cells).map(c=>[c.k,c.x+c.w/2,c.y+c.h/2])")]
    def card(i):return list(sc(*pg.evaluate(f"(c=>[c.x+c.w/2,c.y+c.h/2])(invCards()[{i}])")))
    before=pg.evaluate("JSON.stringify(T.G.team[1].up)+T.G.team[1].max")
    v=(pg.evaluate("invSetTab('vit')"),[c for c in cells() if c[0]=='vit'][0])[1];pg.mouse.click(v[1],v[2]);pg.wait_for_timeout(120)
    print('sélection',pg.evaluate("T.G.invSel"))
    c=card(1);pg.mouse.click(*c);pg.wait_for_timeout(200)
    print('effet',before,'->',pg.evaluate("JSON.stringify(T.G.team[1].up)+T.G.team[1].max"),'connues',pg.evaluate("T.G.vitKnown"),'sac',pg.evaluate("T.G.vits"))
    br=(pg.evaluate("invSetTab('bre')"),[c for c in cells() if c[0]=='bre'][0])[1];pg.mouse.move(br[1],br[2]);pg.mouse.down();pg.mouse.move(c[0]-40,c[1],steps=8);pg.mouse.move(*c,steps=4);pg.mouse.up();pg.wait_for_timeout(150)
    print('breloque glissée',pg.evaluate("[T.G.team[1].held,T.G.charms.length]"))
    ct=(pg.evaluate("invSetTab('ct')"),[c for c in cells() if c[0]=='ct'][0])[1];pg.mouse.click(ct[1],ct[2]);pg.evaluate('T.G.menuSel=0');pg.keyboard.press('ArrowRight');pg.keyboard.press('Enter');pg.wait_for_timeout(150)
    print('CT',pg.evaluate("[T.G.team[1].pas.join(','),T.G.cts.length]"))
    pg.query_selector('canvas').screenshot(path='/tmp/inv_test.png')
    pg.evaluate("(()=>{T.saveRun();T.newGame(null,T.Store.runs[T.Store.slot])})()");pg.wait_for_timeout(300)
    print('reprise',pg.evaluate("[T.G.vitLook.length,T.G.vitKnown.join(','),T.G.vits.join(','),T.G.team[1].held]"))
    # Synthèse : rechargée par les salles nettoyées
    r=pg.evaluate("""(()=>{const G=T.G;G.mode='play';const m=T.act();m.ab=['plante:2'];m.hp=1;m.cds=[0,0];m.rcd=[0,0];useAbility(0);const a=[m.hp,m.rcd[0]];
      const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat'&&!G.rooms[k].cleared);T.enter(k,null);const r=T.R();r.enemies.forEach(e=>e.hp=0);T.clearRoom(r);return[...a,m.rcd[0]]})()""")
    print('soin',r)
    pg.evaluate("T.G.mode='play';T.startDescend()");pg.wait_for_timeout(1200);print('descente',pg.evaluate("[T.G.mode,T.G.floor]"));pg.keyboard.press('Space');pg.wait_for_timeout(900);print('arrivée',pg.evaluate("[T.G.mode,T.G.floor]"))
    print(errs[:3]);b.close()
