# Prison : gardes (pas des boss) avec 1 ou 2 créatures, protégés tant qu'elles vivent, cage ouverte à la fin
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("""T.newGame(4);G.floor=5;G.mode='play';const s=R();const dd=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>nb(s,a,b));const n=nb(s,dd[0],dd[1]);n.type='prison';n.wid=7;n.init=false;n.cleared=false;n.encSeen=true;window._pk=n.gx+','+n.gy;s.enemies=[];s.cleared=true""")
    pg.evaluate("enter(window._pk,[1,0]);G.enc=null;G.mode='play'");pg.wait_for_timeout(500)
    E=pg.evaluate("R().enemies.map(e=>({k:e.kind,g:e.gid||0,d:e.gd||0,s:!!e.shield}))")
    gs=[e for e in E if e['k']=='garde'];check(len(gs)==2,f'couche 5 : {len(gs)} gardes')
    for g in gs:
        n=sum(1 for e in E if e['d']==g['g']);check(1<=n<=2,f'garde {g["g"]} : {n} créature(s)')
    check(all(g['s'] for g in gs),'gardes protégés au début')
    check(not pg.evaluate("R().boss"),'pas de boss ni de barre de boss')
    pg.evaluate("const g=R().enemies.find(e=>e.kind==='garde');window._h=g.hp;hit(g,{dmg:5,type:'feu'})")
    check(pg.evaluate("R().enemies.find(e=>e.kind==='garde').hp===window._h"),'un garde protégé ne prend pas de dégâts')
    pg.evaluate("for(const e of R().enemies)if(e.kind==='mon')killEnemy(e)");pg.wait_for_timeout(300)
    check(pg.evaluate("R().enemies.filter(e=>e.kind==='garde'&&!e.dead).every(e=>!e.shield)"),'créatures vaincues : protection levée')
    check(pg.evaluate("R().pz.st")=='cage','la cage reste fermée tant que des gardes sont debout')
    pg.evaluate("for(const e of R().enemies)if(e.kind==='garde'){e.hp=0;killEnemy(e)}");pg.wait_for_timeout(400)
    check(pg.evaluate("R().pz.st")!='cage','gardes vaincus : la cage s\'ouvre')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
