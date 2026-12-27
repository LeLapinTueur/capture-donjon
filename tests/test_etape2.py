# Marchands plus proches, Super Cupule, clé et objets loin de l'escalier, Rappel au choix, Nectar, Grand festin, vitesse des tirs
import sys,base64
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    def shot(n):
        ev("draw()");open(f'/tmp/e2_{n}.png','wb').write(base64.b64decode(ev("cv.toDataURL()").split(',')[1]))
    ev("""window.requestAnimationFrame=()=>0;window.neuf=()=>{T.newGame(4);G.intro=null;G.mode='play';G.test=false;return act()};window.shop=()=>{neuf();for(const i of[1,7])G.team.push(makeMon(i,6));const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');enter(k,null);G.mode='play';G.enterT=-1e9;G.coins=99;return shopStalls(R())};0""")
    # distance
    r=ev("""(()=>{const S=shop()[0],o=[];const at=(x,y)=>{G.mode='play';G.trade=null;G.tradeLock=null;P.x=x;P.y=y;G.shopQ={x,y};shopUpdate(R(),.016);return G.mode==='trade'};o.push(at(S.x,S.y+80),at(S.x+50,S.y+44),at(S.x,S.y+44));G.mode='play';G.trade=null;G.tradeLock=null;let op=false;for(let x=S.x-90;x<S.x+90;x+=3){P.x=x;P.y=S.y+44;shopUpdate(R(),.016);op=op||G.mode==='trade'}o.push(op);return o})()""");check(r==[False,False,True,False],f'marchand : seulement au comptoir, en face, pas en longeant {r}')
    check(ev("BALLS.super.m")==1.5,'Super Cupule ×1,5')
    # clé et objets
    r=ev("""(()=>{const o=[];for(let n=0;n<12;n++){neuf();G.floor=2;genFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');G.cur=k;const r=G.rooms[k];initRoom(r);bossEnd(r,true);openStairs(r,k);const q=r.pick.filter(p=>p.k==='key'||p.k==='rel');o.push(q.length===4&&q.every(p=>Math.hypot(p.x-G.trap.x,p.y-G.trap.y)>140&&p.x>IX0+20&&p.x<IX1-20&&p.y>IY0+20)&&(!nb(r,0,-1)||q.every(p=>p.y>IY0+90||Math.abs(p.x-CX)>70)))}draw();return o})()""");check(all(r),f'clé et objets de boss loin de l’escalier et de la porte {r}')
    shot('boss')
    # Rappel au choix
    r=ev("""(()=>{const S=shop();G.team[0].hp=2;G.team[1].ko=true;G.team[1].hp=0;G.team[2].ko=true;G.team[2].hp=0;openTrade(R(),1);const I=k=>{G.trade.sel=stallItems(R(),1).findIndex(i=>i.k===k);tradeBuy()};I('rappel');const a=[!!G.trade.pick,G.coins];healKey('Escape');const b=[!!G.trade.pick,G.coins,G.team[2].ko];I('rappel');healKey('Digit1');const c=G.team[0].ko===false&&!!G.trade.pick;healKey('Digit3');return JSON.stringify([a,b,c,G.team[1].ko,G.team[2].ko,G.team[2].hp===Math.ceil(G.team[2].max/2),G.coins,stallItems(R(),1).find(i=>i.k==='rappel').dead])})()""");check(r=='[[true,99],[false,99,true],true,true,false,true,89,true]',f'Rappel : au choix, Échap ne paie pas {r}')
    ev("(()=>{G.trade.sel=2;tradeBuy()})()");shot('choix')
    r=ev("(()=>{G.trade.pick.sel=0;healGo();const a=[G.team[0].hp===G.team[0].max,G.coins];G.trade.sel=stallItems(R(),1).findIndex(i=>i.k==='festin');tradeBuy();return JSON.stringify([a,G.team.every(m=>!m.ko&&m.hp===m.max),G.coins,(tradeBuy(),G.coins)])})()");check(r=='[[true,71],true,21,21]',f'Nectar 18, Grand festin 50, un seul par couche {r}')
    ev("(()=>{shop();openTrade(R(),1);G.trade.sel=2;G.trade.t0=-1e9})()");shot('melisse')
    # vitesse des tirs
    r=ev("""(()=>{const m=neuf();m.up.ss=3;m.pts=1;saveRun();const s=JSON.parse(JSON.stringify(Store.runs[Store.slot]));const keep=sanitizeRun(JSON.parse(JSON.stringify(s))).team[0];delete s.nss;const o=sanitizeRun(s).team[0];return[keep.up.ss,keep.pts,o.up.ss,o.pts]})()""");check(r==[3,1,0,4],f'points de vitesse des tirs rendus une seule fois, vitamines gardées ensuite {r}')
    ev("(()=>{const m=neuf();m.pts=3;m.up.ss=1;openMenu();G.menuTab='up'})()");shot('prog')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nÉTAPE 2 :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
