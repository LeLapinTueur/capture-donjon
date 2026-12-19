# Quête de Pétaix, étape 2 : la couche des Hauteurs de l'Orage
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
GO="""(ty=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type===ty);enter(k,null);G.mode='play';G.talk=null;return k})('%s')"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4);G.mode='play';act().hp=act().max=40;act().evoHold=true;G.leg={k:'petaix',st:'ciel',inSky:true};act().orb='orage';G.floor=5;nextFloor();G.mode='play'");pg.wait_for_timeout(400)
    info=pg.evaluate("[G.floor,biomeOf(G.floor),Object.values(G.rooms).map(r=>r.type)]")
    print('  ',info)
    check(info[0]==6 and info[1]=='orage','couche 6 remplacée par la couche de l\'orage')
    ts=info[2];check(ts.count('soin')==1 and ts.count('legende')==1 and 4<=ts.count('combat')<=5 and len(ts)<=8,'plan court : départ, 4-5 combats, soin, Pétaix')
    pg.locator('#game').screenshot(path='/tmp/ciel_depart.png')
    k=pg.evaluate(GO%'combat');pg.wait_for_timeout(500)
    sp=pg.evaluate("R().enemies.map(e=>[sp(e.id).type,sp(e.id).type2||''])")
    check(len(sp)>=5 and all(('elec' in t or 'vol' in t) and 'sol' not in t for t in sp),f'ennemis Électrik et Vol, pas de Sol ({len(sp)})')
    pg.wait_for_timeout(1500);pg.locator('#game').screenshot(path='/tmp/ciel_combat.png')
    check(pg.evaluate("(G.strikes||[]).some(s=>s.sky)||(G.scorch||[]).length>0"),'des éclairs tombent sur des cases signalées')
    # vide : on tombe
    r=pg.evaluate("(()=>{G.god=false;R().enemies=[];R().cleared=true;R().wild=null;G.eb=[];G.strikes=[];G.skyQ=[];const i=R().grid.findIndex(v=>v===2);const m=act();const h=m.hp;P.inv=0;G.fallCd=0;P.x=IX0+(i%COLS+.5)*TS;P.y=IY0+((i/COLS|0)+.5)*TS;return[i,h]})()")
    pg.wait_for_timeout(300)
    f=pg.evaluate("[act().hp,cellAt(R(),P.x,P.y),Math.round(P.x),Math.round(P.y),Math.round(G.skyIn.x),Math.round(G.skyIn.y)]")
    check(r[0]>=0 and f[0]==r[1]-1 and f[1]!=2,f'chute dans le vide : −1 PV et retour à l\'entrée {f}')
    # nuages : on ralentit
    d=pg.evaluate("(()=>{const g=R().grid;let i=g.findIndex(v=>v===3);if(i<0){i=R().grid.findIndex(v=>v===0);g[i]=3}P.x=IX0+(i%COLS+.5)*TS;P.y=IY0+((i/COLS|0)+.5)*TS;const x0=P.x;moveP(10,0);const a=P.x-x0;return a})()")
    check(abs(d-5.5)<.01,f'les nuages ralentissent ({d})')
    # vent
    pg.evaluate("P.x=CX;P.y=CY;G.wind={ph:'gust',t:2.5,gt:3,dx:1,dy:0}");x0=pg.evaluate("P.x");pg.wait_for_timeout(500)
    check(pg.evaluate("P.x")>x0+10,'une rafale pousse la créature')
    pg.locator('#game').screenshot(path='/tmp/ciel_vent.png')
    pg.wait_for_timeout(2600);check(pg.evaluate("G.wind.ph")=='calm','après la rafale (3 s au plus) : pause calme')
    # salle de soin
    pg.evaluate("act().hp=5");pg.evaluate(GO%'soin');pg.wait_for_timeout(400)
    check(pg.evaluate("act().hp===act().max"),'salle de soin : équipe soignée')
    check(pg.evaluate("R().pick.some(p=>p.k==='superball')"),'salle de soin : une Super Cupule offerte')
    pg.locator('#game').screenshot(path='/tmp/ciel_soin.png')
    # salle de Pétaix : l'apparition commence ; à la fin du combat, la descente par les nuages s'ouvre
    pg.evaluate(GO%'legende');pg.wait_for_timeout(300)
    check(pg.evaluate("!!(G.legF&&G.legF.ph==='intro')"),'salle de Pétaix : l\'apparition commence')
    pg.evaluate("G.legF=null;R().cleared=true;openCloudHole(R())");pg.wait_for_timeout(1400)
    check(pg.evaluate("!!(G.trap&&G.trap.cloud)"),'trou dans les nuages')
    pg.locator('#game').screenshot(path='/tmp/ciel_trou.png')
    pg.evaluate("G.trap.arm=0;G.trap.off=1;P.x=G.trap.x;P.y=G.trap.y");pg.wait_for_timeout(2200)
    check(pg.evaluate("G.mode==='descend'&&G.desc&&G.desc.fall"),'on plonge à travers les nuages')
    pg.locator('#game').screenshot(path='/tmp/ciel_chute.png')
    pg.wait_for_timeout(2600)
    check(pg.evaluate("G.floor")==7 and pg.evaluate("G.leg.st")=='fini' and pg.evaluate("biomeOf(7)")!='orage','retour dans la grotte en couche 7')
    check(pg.evaluate("!G.team.some(m=>m.orb)"),'l\'orbe a fini son rôle')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
