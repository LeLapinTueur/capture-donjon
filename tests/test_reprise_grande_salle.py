# Reprendre une partie après avoir visité une grande salle : la couche doit être la même (elle était retirée au sort)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=pg.evaluate
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev("localStorage.clear()");pg.reload();pg.wait_for_timeout(1000)
    PLAN="JSON.stringify([G.floor,Object.keys(G.rooms).sort().map(k=>[k,G.rooms[k].type,G.rooms[k].sz||0,!!G.rooms[k].visited,!!G.rooms[k].cleared,(G.rooms[k].grid||[]).join('')])])"
    for sz in('big','wide','tall'):
        a=ev("""sz=>{T.newGame(4);G.intro=null;G.mode='play';const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='combat'&&!G.rooms[k].init);G.rooms[k].sz=sz;enter(k,[1,0]);const r=R();r.enemies=[];r.cleared=true;r.wild=null;saveRun();enter('0,0',null);saveRun();return """+PLAN+"}",sz)
        pg.reload();pg.wait_for_timeout(1000);ev("()=>{newGame(null,runOf(Store.slot));G.intro=null;G.mode='play'}")
        c=ev(PLAN);check(a==c,f'salle {sz} : même couche, mêmes salles, même sol après rechargement')
        ev("()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].sz&&G.rooms[k].init);enter(k,[1,0]);for(let i=0;i<30;i++)update(1/60);draw();sanitizeRun(JSON.parse(JSON.stringify(runOf(Store.slot))))}")
        check(ev("()=>{const r=sanitizeRun(JSON.parse(JSON.stringify(runOf(Store.slot))));return!!r.fl}"),f'salle {sz} : lisible aussi quand on s’y trouve')
    r=ev("()=>{const x=JSON.parse(JSON.stringify(runOf(Store.slot))),k=Object.keys(x.fl.rooms).find(k=>x.fl.rooms[k].grid);x.fl.rooms[k].grid.pop();return sanitizeRun(x).fl===null}");check(r,'un sol abîmé est toujours refusé')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
