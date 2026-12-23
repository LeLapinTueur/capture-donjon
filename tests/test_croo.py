# Croo, étape 1 : conditions, tirage au hasard, cachettes, défis, erreurs, sauvegarde
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':640});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text and 'getImageData' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""()=>{window.ACHV_OFF=true;window.all4=v=>CROO_LEG.forEach(i=>v?Store.caught[i]=true:delete Store.caught[i]);window.ng=()=>{T.newGame(4);G.intro=null;G.mode='play'};window.step=s=>{for(let t=0;t<s;t+=1/60)update(1/60)};
      window.goHide=k=>{for(const r of Object.values(G.rooms))delete r.croo;const r=Object.values(G.rooms).find(r=>r.type==='combat'&&!r.sz);G.croo=crooPlan();G.croo.plan.find(e=>e.k===k).f=G.floor;r.croo={k,st:'hid',q:.5};enter(r.gx+','+r.gy,null);r.enemies=[];r.cleared=true;r.wild=null;step(.05);return r};
      window.load=()=>{newGame(4,sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot]))));G.intro=null;G.mode='play'}}""")
    ev("all4(false);ng()");check(ev("G.croo===null&&!Object.values(G.rooms).some(r=>r.croo)"),'sans les quatre légendaires : rien')
    ev("all4(true);delete Store.caught[146];ng()");check(ev("G.croo===null"),'trois légendaires ne suffisent pas');ev("all4(true)")
    r=ev("""(()=>{const seen={},f1=[0,0];let bad=0;for(let i=0;i<400;i++){const P0=crooPlan();if(new Set(P0.plan.map(e=>e.k)).size!==4)bad++;P0.plan.forEach((e,j)=>{if(e.f!==j*2+1&&e.f!==j*2+2)bad++;(seen[e.k]=seen[e.k]||new Set()).add(e.f)})}return[bad,CROO_K.map(k=>seen[k].size)]})()""")
    check(r==[0,[8,8,8,8]],f'chaque cachette peut tomber dans n’importe quelle couche {r}')
    r=ev("""(()=>{let miss=0,types={},two=0;for(let i=0;i<30;i++){ng();for(let f=1;f<=8;f++){if(f>1){const e=G.croo.plan.find(e=>e.f===G.floor);if(e)e.st='done';G.mode='play';nextFloor()}const c=Object.values(G.rooms).filter(r=>r.croo),want=G.croo.plan.find(e=>e.f===G.floor&&e.st==='hid');if(!!want!==(c.length===1))miss++;if(c.length>1)two++;c.forEach(r=>{types[r.type]=1;if(r.croo.k!==want.k)miss++})}}return[miss,two,Object.keys(types),G.croo.out]})()""")
    check(r==[0,0,['combat'],False],f'une cachette dans les 4 couches prévues, toujours en salle de combat {r}')
    # cachettes accessibles
    r=ev("""(()=>{let bad=0;for(const k of['orage','feu','glace'])for(let i=0;i<(k==='orage'?600:40);i++){ng();const r=goHide(k),[x,y]=inRoomPt(r.croo.x,r.croo.y),c=Math.floor((y-IY0)/TS)*COLS+Math.floor((x-IX0)/TS);if(r.grid[c]!==0||(r.reach&&!r.reach[c]))bad++}return bad})()""");check(r==0,'cachettes toujours atteignables')
    for k in('orage','feu','glace'):
        ev(f"window.boom=(dx,dy)=>{{const c=r.croo,q=inRoomPt(c.x,c.y);G.bombs=2;P.x=q[0]+dx;P.y=q[1]+dy;placeBomb();P.x=CX;P.y=CY;P.inv=9;step(1.8)}};ng();window.r=goHide('{k}');[P.x,P.y]=inRoomPt(r.croo.x,r.croo.y);step(1)");c0=ev("!G.crooC&&r.croo.st==='hid'")
        ev("r.cleared=false;r.enemies=[mkMonEnemy(4,CX,CY,1)];r.enemies[0].para=9e9;r.enemies[0].hp=r.enemies[0].max=9e9;boom(0,0)");c1=ev("!G.crooC&&r.croo.st==='hid'")
        ev("r.enemies=[];r.cleared=true;explode(r,inRoomPt(r.croo.x,r.croo.y)[0]+(r.croo.x>CX?-140:140),inRoomPt(r.croo.x,r.croo.y)[1])");c2=ev("!G.crooC&&!G.croo.out")
        ev("boom(0,0)");check(c0 and c1 and c2 and ev("!!G.crooC&&r.croo.st==='play'&&r.grid.every(v=>v===0)"),f'{k} : marcher dessus, une bombe en combat ou trop loin ne font rien ; une bombe tout près, salle vidée, lance le défi {[c0,c1,c2]}')
        ev("G.bombs=1;placeBomb()");check(ev("G.bombs===1&&!G.pbombs.length"),f'{k} : pas de bombe pendant le défi')
    ev("ng();r=goHide('esprit');step(.05);for(let i=0;i<120;i++){P.x=CX-150+i*2;P.y=CY;step(1/60)};P.x=G.crooS.x;P.y=G.crooS.y-14;step(.5)");c1=ev("!G.crooC");ev("explode(r,G.crooS.x+110,G.crooS.y)");c2=ev("!G.crooC");ev("P.inv=9;explode(r,G.crooS.x+30,G.crooS.y)");check(c1 and c2 and ev("!!G.crooC"),'esprit : toucher l’ombre ne fait rien, une bombe sur elle lance le défi')
    # pendant le défi : ni tirs ni capacités, salle fermée ; obstacles rendus ensuite
    ev("ng();r=goHide('orage');window.g0=JSON.stringify(r.grid);step(.05);crooStart(r,r.croo.x,r.croo.y);step(.05);act().ab=['psy:0'];act().cds=[0,0];useAbility(0)");check(ev("act().cds[0]===0&&G.noFire"),'ni tirs ni capacités')
    ev("P.x=IX1+60;P.y=CY;step(.02)");check(ev("P.x<IX1&&R()===r"),'on ne sort pas de la salle')
    hp=ev("act().hp");ev("step(3.8);G.crooC.b=[{x:P.x,y:P.y,t:.99,d:1,r:36}];step(.05)");check(ev("G.crooC.ph==='lose'&&G.croo.out&&act().hp")==hp,'orage raté : Croo disparaît, aucun PV perdu')
    check(ev("JSON.stringify(r.grid)===g0"),'les obstacles reviennent');ev("step(3.4)");check(ev("!G.crooC&&!G.noFire"),'puis on reprend la partie')
    ev("G.floor=5;G.mode='play';nextFloor()");check(ev("!Object.values(G.rooms).some(r=>r.croo)"),'plus aucune cachette ensuite')
    # chaque défi : réussite et échec
    S="(k=>{ng();r=goHide(k);crooStart(r,CX,CY-60);step(3.75);return G.crooC})"
    ev(f"window.C={S}('orage');for(let i=0;i<1200&&C.ph==='go';i++){{C.b=[];update(1/60)}}");check(ev("C.ph==='win'&&G.croo.stars===1&&r.croo.st==='done'"),'orage réussi : une étoile')
    ev(f"C={S}('feu');for(let i=0;i<20&&C.ph==='go';i++){{P.x=C.br[C.i].x;P.y=C.br[C.i].y;C.puffs=[];update(1/60)}}");check(ev("C.ph==='win'"),'feu réussi : tous les braseros allumés')
    ev(f"C={S}('feu');C.puffs=[];step(8)");check(ev("C.ph==='go'&&C.L===1&&!C.puffs.length"),'feu : tant qu’on ne bouge pas, la flamme ne baisse pas')
    r=ev(f"(()=>{{C={S}('feu');const L=C.br.length,out=[];for(let i=0;i<L-1;i++){{P.x=C.br[C.i].x;P.y=C.br[C.i].y;C.puffs=[];update(1/60)}}return[L,C.i,C.br[0].lit,C.say,C.br[0].x===C.br[L-1].x&&C.br[0].y===C.br[L-1].y]}})()");check(r[0]==7 and r[1]==6 and r[2]==0 and 'éteint' in r[3] and r[4],f'feu : à la fin, le premier s’éteint et Croo le dit {r}')
    check(ev("(()=>{let n=0;const o=ctx.fillText;ctx.fillText=function(s){if(String(s)==='Tab')n++;return o.apply(this,arguments)};drawMinimap();const a=n;G.crooC=null;drawMinimap();ctx.fillText=o;return a===0&&n===1})()"),'pas de mini-carte pendant un défi')
    ev(f"C={S}('feu');P.x=CX;P.y=CY+20;step(12);step(1)");check(ev("G.croo.out"),'feu raté : la flamme s’éteint')
    ev(f"C={S}('glace');for(let i=0;i<900&&C.ph==='go';i++){{P.x=C.x;P.y=C.y;update(1/60)}}");check(ev("C.ph==='win'&&C.hit===4"),'glace réussie : attrapé 4 fois')
    ev(f"C={S}('glace');for(let i=0;i<1500&&C.ph==='go';i++){{P.x=C.x>CX?IX0+20:IX1-20;P.y=IY1-20;update(1/60)}}");check(ev("G.croo.out"),'glace ratée : temps écoulé')
    ev(f"C={S}('esprit');for(let k=0;k<2;k++){{for(let i=0;i<1500&&(C.w>0||C.left>0||C.sw);i++)update(1/60);update(1/60);const q=crooSlot(C,C.cs[C.real].s);P.x=q[0];P.y=q[1];update(1/60)}}");check(ev("C.ph==='win'"),'esprit réussi : le vrai, deux fois')
    ev(f"C={S}('esprit');for(let i=0;i<1500&&(C.w>0||C.left>0||C.sw);i++)update(1/60);update(1/60);{{const q=crooSlot(C,C.cs[(C.real+1)%5].s);P.x=q[0];P.y=q[1];update(1/60)}}");check(ev("C.ph==='lose'&&G.croo.out"),'esprit raté : une copie')
    r=ev(f"(()=>{{C={S}('esprit');for(let i=0;i<1500&&(C.w>0||C.left>0||C.sw);i++){{const q=crooSlot(C,1);P.x=q[0];P.y=q[1];update(1/60)}}for(let i=0;i<60;i++)update(1/60);const a=C.ph;P.x=CX;P.y=CY+4;update(1/60);const q=crooSlot(C,C.cs[(C.real+1)%5].s);P.x=q[0];P.y=q[1];update(1/60);return[a,C.ph]}})()");check(r==['go','lose'],f'esprit : une copie déjà sous la créature ne compte pas, y revenir compte {r}')
    # feu : marcher simplement d'un socle à l'autre doit suffire, traîner fait perdre
    WALK='''(wait=>{let w=0,n=0;for(let id=1;id<=151;id+=3)for(let q=0;q<3;q++){T.newGame(id);G.intro=null;G.mode='play';const r=goHide('feu');crooStart(r,CX,CY-60);P.x=CX-100;P.y=CY+50;const C=G.crooC;let m=0,li=-1,rt=0;while(m++<6000&&(C.ph==='in'||C.ph==='go')){for(const k of['KeyW','KeyA','KeyS','KeyD'])keys[k]=false;if(C.ph==='go'){if(li!==C.i){li=C.i;rt=wait}if(rt>0)rt--;else{const b=C.br[C.i],dx=b.x-P.x,dy=b.y-P.y;if(Math.abs(dx)>14)keys[dx>0?'KeyD':'KeyA']=true;if(Math.abs(dy)>14)keys[dy>0?'KeyS':'KeyW']=true}}update(1/60)}n++;if(C.ph==='win')w++}for(const k in keys)keys[k]=false;return[w,n]})'''
    for wait,mn,mx,nm in((18,.97,1.01,'en réfléchissant 0,3 s à chaque socle'),(60,.97,1.01,'en hésitant 1 s à chaque socle'),(300,-1,.35,'en traînant 5 s à chaque socle')):
        w,n=ev(f"{WALK}({wait})");check(mn<=w/n<=mx,f'feu, {nm} : {w} réussites sur {n}')
    # sauvegarde
    ev("ng();window.pl=JSON.stringify(G.croo.plan);saveRun();load()");check(ev("JSON.stringify(G.croo.plan)===pl"),'recharger ne change pas le tirage')
    k=ev("(()=>{for(let i=0;i<40;i++){ng();if(G.croo.plan[0].f===1)break}const h=()=>{const r=Object.values(G.rooms).find(r=>r.croo);return r.gx+','+r.gy+r.croo.k};const a=h();saveRun();load();return a===h()})()");check(k,'même salle, même cachette après rechargement')
    ev("ng();r=goHide('feu');g0=JSON.stringify(r.grid);window.k0=r.gx+','+r.gy;crooStart(r,CX,CY);load()");check(ev("G.croo.out&&!G.crooC&&G.rooms[k0].croo.st==='fail'&&JSON.stringify(G.rooms[k0].grid)===g0"),'quitter pendant un défi : perdu, salle rendue')
    ev("ng();G.test=false;G.croo.plan[0].f=1;nextFloor()");check(ev("G.croo.out"),'quitter la couche sans l’avoir trouvé : perdu')
    ev("ng();G.croo.plan[0].f=1;G.croo.plan[0].st='done';nextFloor()");check(ev("!G.croo.out"),'cachette trouvée : on continue')
    ev("ng();saveRun();const s=Store.runs[Store.slot];delete s.croo;load()");check(ev("G.croo===null"),'ancienne sauvegarde : rien ne casse')
    # indice sonore une fois par entrée, mode test, rendu
    ev("ng();r=goHide('glace');P.x=CX;P.y=CY;step(1)");check(ev("G.crooL===1"),'le petit rire en entrant')
    for k in('orage','feu','glace','esprit'):
        for g in(0,1):
            ev(f"ng();G.floor={1+2*g};nextFloor();G.mode='play';openTest();G.tstCroo=['{k}',{g}];closeTest()");pg.wait_for_timeout(250);check(ev("!!G.crooC&&G.crooC.k==='%s'"%k if g else "!G.crooC&&R().croo.k==='%s'"%k),f'mode test : {k} {"défi" if g else "cachette"}')
            if g:ev("step(2.5)");pg.wait_for_timeout(200)
    ev("crooEnd(G.crooC,true)");pg.wait_for_timeout(900);ev("all4(false)")
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
