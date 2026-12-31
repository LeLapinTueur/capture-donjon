# Route 2 : créatures rares des vagues bonus, Bisonceau dans la Forge, machine de fusion à la 5e couche
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    ev("T.newGame(4);G.mode='play';G.intro=null;saveRun();rtStart(true,16,null,2);G.mode='play'")
    r=ev("""()=>{let n=0,N=4000;const vu=new Set();for(let k=0;k<7;k++)for(let i=0;i<N;i++){const id=rtBonusId(k);vu.add(id);if(rtRare(id))n++}return[n/(7*N),G2N.filter(i=>i>=168&&!vu.has(i)&&sp(i).stage<=2).map(i=>sp(i).name),[...vu].some(i=>i<168),G2N.filter(i=>rtRare(i)&&!vu.has(i)).length]}""");check(.23<r[0]<.27 and r[1:]==[[],False,0],f'une rare sur quatre, toutes les créatures proposées quelque part, jamais un starter {r}')
    r=ev("""()=>{const k=Store.caught;Store.caught=Object.fromEntries(rtRares(0).slice(1).map(i=>[i,true]));const s=new Set();for(let i=0;i<600;i++){const x=rtBonusId(0);if(rtRare(x))s.add(x)}Store.caught=k;return[s.size,[...s][0]===rtRares(0)[0],rtRares(0).every(i=>!EVO[i].prev)]}""");check(r==[1,True,True],f'd’abord celle qui manque ; pas d’évolution à la première couche {r}')
    r=ev("()=>{let n=0;for(let i=0;i<3000;i++)if(rtSpecies(1+i%10).some(x=>x===230||x===231))n++;return n/3000}");check(.02<r<.6,f'Bisonceau dans la Forge : {r:.2f} des vagues')
    r=ev("()=>{G.rt.bonus=246;G.rt.ph='bonus?';rtBonus();const a=G.rt.q.some(q=>q.id===246);G.rt.q=[];R().enemies=[];update(1/60);return[a,!!R().wild&&R().wild.id]}");check(r==[False,246],f'la rare vient seule, à la fin {r}')
    # machine de fusion
    ev("rtRestore();G.mode='play';rtStart(true,16,null,4);G.team=[makeMon(172,20),makeMon(6,30),makeMon(175,30)];G.act=0;G.mode='play';saveRun()")
    r=ev("()=>{const u={...G.rt.fus};enter('0,1',[0,1]);enter('0,2',[0,1]);const r=R();draw();return[r.type,!r.locked,r.fus===G.rt.fus,!r.fus.used,r.grid.every(c=>!c),musicWant(),u.a===r.fus.a]}");check(r==['fusion',True,True,True,True,'fusion',True],f'salle de fusion, ouverte, sol dégagé, tirage fait d’avance {r}')
    r=ev("()=>{const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));const a=s.rt.fus.a===G.rt.fus.a;T.newGame(null,s);G.mode='play';enter('0,1',[0,1]);enter('0,2',[0,1]);return[a,R().fus.a===s.rt.fus.a,R().fus.used]}");check(r==[True,True,False],f'recharger ne change pas le tirage {r}')
    pg.wait_for_function("!slideOn()");ev("G.intro=null");r=ev("()=>{P.x=FPL.x;P.y=FPL.y;R().onF=false;for(let i=0;i<10&&G.mode==='play';i++){P.x=FPL.x;P.y=FPL.y;update(1/60)}const m=G.mode;closeFusion();const n=G.team.length,z=fuse(R(),0,1);const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));T.newGame(null,s);G.mode='play';enter('0,1',[0,1]);enter('0,2',[0,1]);return[m,!!z,G.team.length-n,R().fus.used,fuse(R(),0,1)]}");check(r==['fusion',True,-1,True,None],f'une fusion, gardée après rechargement, pas de seconde {r}')
    r=ev("()=>{const x=JSON.parse(JSON.stringify(Store.runs[Store.slot]));delete x.rt.fus;const s=sanitizeRun(x);T.newGame(null,s);G.mode='play';return[!!s.rt,typeof G.rt.fus.a]}");check(r==[True,'number'],f'sauvegarde d’avant la machine : elle se reprend {r}')
    check(errs==[],f'aucune erreur {errs[:3]}');b.close()
sys.exit(0 if ok else 1)
