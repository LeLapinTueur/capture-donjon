# Quazuix, étape 3 : la glissade et la couche « Le Cœur du Glacier » (glace qui glisse, stalactites, blizzard, ennemis, soin)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.floor=7;G.leg={k:'quazuix',st:'porte',full:true,tk:G.cur,dx:0,dy:-1,t0:0};startGlacier()")
    check(pg.evaluate("!!(G.desc&&G.desc.tobo)"),'le passage gelé lance la glissade')
    pg.wait_for_timeout(2600);check(pg.evaluate("[G.floor,G.leg.st]")==[8,'glacier'],'la couche 8 est générée pendant la glissade')
    pg.keyboard.press('Space');pg.wait_for_timeout(1500);check(pg.evaluate("G.mode")=='play','Espace : on passe la glissade')
    check(pg.evaluate("coucheNom(8)")=='Le Cœur du Glacier' and pg.evaluate("BIO().n")=='Cœur du Glacier','nom et décor de la couche')
    ty=pg.evaluate("Object.values(G.rooms).map(r=>r.type)");check(5<=len(ty)<=6 and ty.count('soin')==1 and ty.count('legende')==1 and 'boss' not in ty,f'5 à 6 salles {ty}')
    res=pg.evaluate("(()=>{const out=[];for(const k of Object.keys(G.rooms)){enter(k,[1,0]);const r=R();out.push([r.grid.includes(2)||r.grid.includes(3),r.iceZ.length,r.grid.filter(v=>v===1).length,r.type])}return out})()")
    check(all(not w for w,_,_,_ in res),'ni trous ni eau')
    check(all(n>0 for _,n,_,t in res if t in('combat','legende')),'des zones de glace qui glissent')
    check(any(rk>0 for _,_,rk,t in res if t=='combat'),'des rochers de glace')
    en=pg.evaluate("Object.values(G.rooms).filter(r=>r.type==='combat').flatMap(r=>{if(!r.init){G.cur=Object.keys(G.rooms).find(k=>G.rooms[k]===r);initRoom(r)}return r.enemies.map(e=>e.id)})")
    check(all(pg.evaluate(f"(d=>(hasT(d,'glace')||hasT(d,'eau')||hasT(d,'vol'))&&!hasT(d,'feu'))(sp({i}))") for i in en),'ennemis Glace, Eau ou Vol, jamais Feu')
    check(pg.evaluate("Object.values(G.rooms).filter(r=>r.type==='combat').every(r=>r.enemies.length>=2&&r.enemies.length<=3)"),'2 ou 3 ennemis par salle')
    # glisser sur la glace
    pg.evaluate("const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat');enter(k,[1,0]);G.mode='play';G.god=true;R().enemies.forEach(e=>{e.x=-999;e.y=-999});const i=R().iceZ[0];P.x=IX0+(i%COLS+.5)*TS;P.y=IY0+((i/COLS|0)+.5)*TS")
    check(pg.evaluate("iceFloorAt(P.x,P.y)"),'la case est glissante')
    x0=pg.evaluate("P.x");pg.evaluate("G.sv={x:3,y:0};slipUpd(P.x,P.y)");check(pg.evaluate("P.x")!=x0,'sur la glace, on glisse sur son élan')
    # stalactite
    pg.evaluate("G.god=false;act().hp=act().max=300;P.inv=0;G.roomShieldUsed=true;G.glaS=[];G.glaT=99");h0=300
    pg.evaluate("for(let k=0;k<25&&act().hp===300;k++){P.inv=0;G.mode='play';G.roomShieldUsed=true;G.shieldCd=99;G.pshT=99;G.glaS=[{x:P.x,y:P.y,t:.98,k:G.cur}];glaUpd(.05)}");check(pg.evaluate("act().hp")<h0,'une stalactite qui tombe blesse')
    # blizzard
    pg.evaluate("G.bliz={ph:'warn',t:.01};update(.02)");check(pg.evaluate("G.bliz.ph")=='storm','le blizzard se lève')
    pg.evaluate("G.bliz={ph:'calm',t:99};G.god=true")
    # soin
    pg.evaluate("act().hp=1;const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='soin');enter(k,[1,0]);G.mode='play';update(.02)")
    check(pg.evaluate("act().hp===act().max&&R().pick.some(p=>p.k==='superball')"),'salle de soin : soin et Super Cupule')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return s&&s.leg&&s.leg.st})()")
    check(s=='glacier','la couche de glace est gardée dans la sauvegarde')
    pg.evaluate("G.oumF=null;G.mode='play';nextFloor()");check(pg.evaluate("[G.floor,G.leg.st,BIO().n!=='Cœur du Glacier']")==[9,'fini',True],'en sortant : la suite normale')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
