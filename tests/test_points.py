# Points de compétence à +15 %, Portée améliorable, vitamines de Portée, PV des ennemis
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
near=lambda a,b:abs(a-b)<1e-6
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("window.ACHV_OFF=true;window.go=id=>{T.newGame(id);G.intro=null;G.mode='play';G.god=true;R().enemies=[];const m=act();m.pas=[];m.held=null;m.up={spd:0,dmg:0,rate:0,ss:0,range:0};return m};0")
    r=ev("(()=>{const m=go(4),a=mst(m),o={};for(const k of ['spd','dmg','rate','ss','range']){m.up[k]=2;const b=mst(m);m.up[k]=0;o[k]=[b.spd/a.spd,b.dmg/a.dmg,a.rate/b.rate,b.ss/a.ss,(b.ss*b.range)/(a.ss*a.range)]}return o})()")
    exp={'spd':[1.2,1,1,1,1],'dmg':[1,1.3,1,1,1],'rate':[1,1,1.3,1,1],'ss':[1,1,1,1.3,1],'range':[1,1,1,1,1.3]}
    for k in exp:check(all(near(x,y) for x,y in zip(r[k],exp[k])),f'{k} : 2 points {r[k]}')
    # portée réelle d'un tir
    r=ev("(()=>{const f=n=>{const m=go(4);m.up.range=n;R().grid=new Array(COLS*ROWS).fill(0);P.x=IX0+40;P.y=CY;P.ax=1;P.ay=0;G.pb=[];fire();const b=G.pb[0];const x0=b.x;let x=x0;for(let i=0;i<200&&G.pb.includes(b)&&b.l>0;i++){x=b.x;P.cd=9;update(1/60)}return x-x0};return[f(0),f(3)]})()")
    check(1.35<r[1]/r[0]<1.55,f'le tir va vraiment plus loin {r}')
    # maximum
    r=ev("(()=>{let bad=0,big=0;for(const d of DEX){const m={id:d.id,up:{range:60}},R0=d.st.ss*d.st.range,q=R0*reachK(m);if(q>Math.max(REACH_MAX,R0)+.01)bad++;if(R0>=REACH_MAX)big++}return[bad,big]})()");check(r[0]==0,f'portée plafonnée pour les 151 {r}')
    check(ev("(()=>{const m=go(4);m.pts=40;let n=0;G.menuSel=0;for(let i=0;i<40;i++)spend(3);return m.pts>0&&reachFull(m)&&m.up.range+m.pts===40})()"),'au maximum, plus aucun point n’est dépensé')
    # menu
    ev("(()=>{const m=go(7);for(let i=0;i<9;i++)levelUp(m);m.offers=[];m.pts=6;m.up={spd:1,dmg:3,rate:2,ss:-1,range:2};openMenu();G.menuTab='up';G.menuSel=0})()");pg.wait_for_timeout(300)
    check(ev("UPS.every((u,i)=>UR(i).x>=40&&UR(i).x+UR(i).w<=W-40)&&UPS.length===4&&!UPS.some(u=>u[0]==='ss')"),'quatre cartes dans l’onglet Progression')
    pg.keyboard.press('Digit4');check(ev("act().up.range===3&&act().pts===5"),'touche 4 : Portée')
    bx=pg.locator('#game').bounding_box();k=bx['width']/960;c=ev("UR(3)");pg.mouse.click(bx['x']+(c['x']+30)*k,bx['y']+(c['y']+30)*k);check(ev("act().up.range===4&&act().pts===4"),'clic : Portée')
    pg.wait_for_timeout(600);pg.locator('#game').screenshot(path='/tmp/pt_prog.png');ev("G.menuTab='fiche';G.menuTab=MTABS[0][0]");pg.wait_for_timeout(300);pg.locator('#game').screenshot(path='/tmp/pt_fiche.png')
    ev("G.menuTab='carac'");pg.wait_for_timeout(300);pg.locator('#game').screenshot(path='/tmp/pt_carac.png');ev("closeMenu()")
    # vitamines
    r=ev("(()=>{const m=go(4);G.menuSel=0;const out=[];for(const v of[11,12,12]){G.vits=[v];takeVit(0,m);out.push(m.up.range)}return[out,VIT.length,VLOOK.length,VIT[10].e.rand,new Set(G.vitLook).size]})()");check(r==[[1,0,-1],13,13,1,13],f'Magnésium et Vitamine trouble {r}')
    check(ev("(()=>{const s=new Set();for(let i=0;i<3000;i++)s.add(rollVit());return s.size})()")==13,'toutes les vitamines peuvent tomber')
    # sauvegarde
    r=ev("(()=>{const m=go(4);m.up={spd:0,dmg:2,rate:-1,ss:0,range:3};saveRun();const s=JSON.parse(JSON.stringify(Store.runs[Store.slot])),a=sanitizeRun(s).team[0].up;const old=JSON.parse(JSON.stringify(s));delete old.team[0].up.range;old.vitLook=[10,9,8,7,6,5,4,3,2,1,0];old.vits=[3];const q=sanitizeRun(old);T.newGame(null,q);G.intro=null;const m2=act();m2.pts=1;G.menuSel=0;spend(3);return[a,q.vitLook,m2.up.range,Number.isFinite(mst(m2).range)]})()")
    check(r[0]=={'spd':0,'dmg':2,'rate':-1,'ss':0,'range':3},f'points gardés, malus compris {r[0]}');check(r[1]==[10,9,8,7,6,5,4,3,2,1,0,11,12] and r[2]==1 and r[3],f'ancienne partie : couleurs conservées, Portée utilisable {r[1:]}')
    # ennemis
    r=ev("[1,11,24].map(powK)");check(near(r[0],1) and 1.16<r[1]<1.18 and 1.26<r[2]<1.28,f'PV des ennemis : +{(r[1]-1)*100:.0f} % au niveau 11, +{(r[2]-1)*100:.0f} % au niveau 24')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
