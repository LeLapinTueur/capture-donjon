# Les six tirs qui changent la façon de jouer : chargé, satellite, suspendu, rayon, semeur, en croix
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""(()=>{window.ACHV_OFF=true;window.requestAnimationFrame=()=>0;
     window.go=(pas,id=16)=>{T.newGame(id);G.intro=null;G.mode='play';const r=Object.values(G.rooms).find(r=>r.type==='combat'&&!r.sz);enter(r.gx+','+r.gy,null);r.grid=new Array(COLS*ROWS).fill(0);connected(r);r.fires=null;r.grass=null;r.croo=null;const m=act();m.pas=pas;m.held=null;P.x=CX-150;P.y=CY;P.inv=99;P.cd=0;P.ax=1;P.ay=0;r.enemies=[];r.cleared=true;for(const k in keys)keys[k]=false;G.noFire=false;return r};
     window.foe=(x,y)=>{const e=mkMonEnemy(19,x,y,1);e.hp=e.max=1e6;e.para=1e9;R().enemies.push(e);R().cleared=false;return e};
     window.step=(n,on)=>{for(let i=0;i<n;i++){keys.ArrowRight=!!on;G.mode='play';G.eb=[];for(const e of R().enemies){e.para=1e9;if(e.px==null){e.px=e.x;e.py=e.y}e.x=e.px;e.y=e.py}update(1/60)}};window.snap=()=>draw()})();0""")
    check(ev("TIRN.every(id=>{const A=pasGet(id);return A&&A.tir&&A.desc.length>10})&&TIRN.every(id=>tirList().includes(id))&&TIRN.every(id=>!lockedId(id))"),'les six tirs existent, sont proposés aux créatures et en CT')
    check(ev("encyCats().find(c=>c.k==='pas').list.filter(q=>TIRN.includes(q.key.slice(2))).length")==6,'ils sont dans l’encyclopédie')
    # chargé
    r=ev("(()=>{go(['T:dragon:2']);step(20,true);const a=G.pb.length,c0=G.chg;step(Math.ceil(chgTime(mst(act()))*60)+2,true);const c1=G.chg;step(1,false);const b=G.pb[0];return[a,c0>0&&c0<1,c1,G.pb.length,b&&b.dmg/mst(act()).dmg,b&&b.pierce,b&&b.r]})()")
    check(r[0]==0 and r[1] and r[2]==1 and r[3]==1 and r[4]>5 and r[5] and r[6]>12,f'chargé : rien tant qu’on maintient, puis un énorme tir perçant {r}')
    r=ev("(()=>{go(['T:dragon:2']);step(2,true);step(1,false);const b=G.pb[0];return[G.pb.length,b.dmg/mst(act()).dmg,!!b.pierce]})()");check(r[0]==1 and r[1]<1.6 and not r[2],f'chargé : un appui bref donne un tir normal {r}')
    check(ev("(()=>{go(['T:dragon:2']);step(30,true);G.noFire=true;step(1,true);const a=G.chg;G.noFire=false;step(5,false);return a===0&&G.pb.length===0})()"),'chargé : ouvrir un menu annule la charge, sans tirer tout seul')
    # satellite
    r=ev("(()=>{go(['T:acier:2']);step(1,true);step(30,false);const b=G.pb[0],d=dist(b.x,b.y,P.x,P.y),h=!!b.held;P.x+=60;step(3,false);const d2=dist(b.x,b.y,P.x,P.y);foe(P.x+200,P.y-60);step(30,false);const n=!b.held,a=Math.atan2(b.vy,b.vx);return[h,d,d2,n,a]})()")
    check(r[0] and 45<r[1]<65 and 45<r[2]<65 and r[3] and r[4]<-.05,f'satellite : il tourne autour, suit la créature, puis part vers l’ennemi {r}')
    check(ev("(()=>{go(['T:acier:2']);const e=foe(P.x+52,P.y);step(1,true);step(50,false);return e.hp<1e6})()"),'satellite : il blesse au passage')
    # suspendu
    r=ev("(()=>{go(['T:psy:2']);step(120,true);const n=G.pb.length,st=G.pb.filter(b=>b.held).length;const e=foe(P.x+120,P.y-130);step(30,true);const hp0=e.hp;step(60,false);return[n,st,G.pb.filter(b=>b.held).length,hp0-e.hp>0]})()")
    check(r[0]>=3 and r[1]>=2 and r[2]==0 and r[3],f'suspendu : les tirs attendent, puis fondent sur l’ennemi {r}')
    check(ev("(()=>{go(['T:psy:2','P:insecte:0','T:normal:0'],25);step(500,true);return G.pb.filter(b=>b.held).length})()")<=16,'suspendu : pas d’accumulation sans fin')
    # rayon
    r=ev("(()=>{go(['T:elec:2']);const e=foe(P.x+230,P.y);step(9,true);const q=G.rays[0];return[e.hp<1e6,!!q,q&&q.p.length>1&&Math.abs(q.p[q.p.length-1][0]-e.x)<60]})()");check(all(r),f'rayon : touche presque aussitôt et laisse un trait jusqu’à l’ennemi {r}')
    r=ev("(()=>{go(['T:elec:2']);R().grid[Math.floor((CY-IY0)/TS)*COLS+Math.floor((P.x+100-IX0)/TS)]=1;const e=foe(P.x+230,P.y);step(20,true);return e.hp===1e6})()");check(r,'rayon : un rocher l’arrête')
    r=ev("(()=>{go(['T:elec:2','T:eau:0'],35);act().up.range=20;P.x=IX1-60;for(let i=0;i<40&&!(G.rays||[]).length;i++)step(1,true);return Math.max(...(G.rays||[]).map(q=>q.p.length),0)&&G.rays.some(q=>q.p.some(([x],i)=>i&&x<q.p[i-1][0]-5))})()");check(r,'rayon + rebond : le trait rebondit sur le mur')
    # semeur
    r=ev("(()=>{go(['T:roche:2']);step(90,true);step(40,false);const n=G.mines.length;const m=G.mines[0],e=foe(m.x,m.y);step(4,false);const d=1e6-e.hp,n2=G.mines.length;step(500,false);return[n,d>0,n2<n,G.mines.length]})()");check(r[0]>=1 and r[1] and r[2] and r[3]==0,f'semeur : des mines, elles explosent au contact et finissent par disparaître {r}')
    check(ev("(()=>{go(['T:roche:2']);const e=foe(P.x+60,P.y);step(60,true);step(30,false);return e.hp<1e6&&G.mines.length===0})()"),'semeur : un tir qui touche ne laisse pas de mine')
    check(ev("(()=>{go(['T:roche:2']);step(60,true);step(40,false);const k=G.cur;enter(k,null);return G.mines.length})()")==0,'semeur : les mines restent dans leur salle')
    # croix
    r=ev("(()=>{go(['T:normal:2']);step(1,true);return G.pb.map(b=>Math.round(Math.atan2(b.vy,b.vx)/Math.PI*2)).sort((a,b)=>a-b).join()})()");check(r in('-2,-1,0,1','-1,0,1,2'),f'en croix : quatre directions [{r}]')
    # tous les mélanges, toutes les formes de tir
    r=ev("""(()=>{const sh={};DEX.forEach(d=>sh[d.st.shot]=sh[d.st.shot]||d.id);const all=[...tirList(),...Object.keys(TIRX).filter(k=>!TIRN.includes(k))];let bad=[],max=0;
     for(const s in sh)for(const t of TIRN)for(const u of all){if(u===t)continue;go([t,u],sh[s]);foe(CX+40,CY);foe(CX+80,CY-90);let hp=0;for(let c=0;c<2;c++){step(60,true);step(12,false)}hp=R().enemies.reduce((q,e)=>q+1e6-e.hp,0);max=Math.max(max,G.pb.length);if(!Number.isFinite(hp)||G.pb.some(b=>![b.x,b.y,b.vx,b.vy,b.dmg,b.l].every(Number.isFinite)))bad.push(s+' '+t+' '+u)}return[bad.slice(0,5),max]})()""")
    check(not r[0] and r[1]<220,f'tous les couples avec les 9 formes de tir : rien ne casse, {r[1]} projectiles au plus {r[0]}')
    r=ev("""(()=>{const all=[...tirList(),...Object.keys(TIRX).filter(k=>!TIRN.includes(k))];go(all,25);G.dbl=null;for(let i=0;i<4;i++)foe(CX+40*i,CY-60+40*i);const t0=performance.now();let mx=0;for(let c=0;c<4;c++){step(90,true);step(20,false);mx=Math.max(mx,G.pb.length)}snap();return[mx,(performance.now()-t0)/440]})()""");check(r[1]<9,f'les {"26+6"} tirs à la fois restent fluides : {r[0]} projectiles, {r[1]:.1f} ms par image')
    # salle suivante, sauvegarde
    check(ev("(()=>{go(['T:acier:2','T:psy:2']);step(40,true);saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return s.team[0].pas.join()})()")=='T:acier:2,T:psy:2','les nouveaux tirs restent après une reprise')
    # images
    def img(js,n):ev(js+";snap();0");pg.locator('#game').screenshot(path=f'/tmp/tn_{n}.png')
    F="foe(CX+120,CY-70);foe(CX+150,CY+60);"
    img("go(['T:dragon:2']);"+F+"step(70,true)",1);img("go(['T:acier:2'],25);"+F+"step(50,true)",2);img("go(['T:psy:2']);"+F+"step(200,true)",3)
    img("go(['T:elec:2','T:eau:0'],35);act().up.range=9;P.y=CY-40;"+F+"step(15,true)",4);img("go(['T:roche:2'],10);step(60,true);P.y+=60;step(60,true);P.y-=120;step(60,true);step(30,false)",5);ev('window.zz=1');img("go(['T:normal:2'],7);"+F+"step(26,true)",6)
    # mode test
    ev("go([]);openTest()");r=ev("(()=>{const l=[];for(let k=0;k<4;k++){tstTab=k;l.push(tstButtons().every(b=>b.x>=TST_X&&b.x+b.w<=TST_X+TST_W&&b.y+b.h<=TST_Y+TST_H)&&tstCols().every(([,q])=>TST_Y+96+q.length*37<=TST_Y+TST_H-104))}return l})()");check(all(r),f'mode test : les quatre onglets tiennent {r}')
    ev("tstTab=3;snap()");pg.locator('#game').screenshot(path='/tmp/tn_7.png')
    check(ev("(()=>{const q=tstFind('Tir rayon');tstClick({x:q.x+5,y:q.y+5});closeTest();tstTab=0;return act().pas.join()})()")=='T:elec:2','mode test : choisir un tir')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
