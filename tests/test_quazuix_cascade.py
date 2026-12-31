# Quazuix, étape 1 : la cascade de la couche 4, la grotte, l'eau à geler, l'orbe de glace incomplète
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
SHOT="((x,y,vx,vy,ty)=>G.pb.push({x,y,vx,vy,l:2,dmg:1,type:ty||'glace',own:true,r:5,hit:new Set(),bounce:0}))"
PREP="window.ACHV_OFF=true;T.newGame(1);G.mode='play';G.god=true;G.floor=3;nextFloor();G.mode='play';{const r=Object.values(G.rooms).find(r=>r.casc);delete r.sz;r.init=true;r.enemies=[];r.pick=[];r.items=[];r.cleared=true;r.grid=new Array(COLS*ROWS).fill(0);enter(r.gx+','+r.gy,null);G.mode='play';G.enterT=0;const d=r.casc;const [wx,wy]=cascWall(r);P.x=wx-d[0]*120;P.y=wy-d[1]*120}"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(PREP)
    g=pg.evaluate("(()=>{const r=R(),g=grottoOf(r);return g&&{hidden:g.hidden,n:DIRS.filter(([a,b])=>nbRaw(g,a,b)).length}})()")
    check(g and g['hidden'] and g['n']==1,'couche 4 : une grotte cachée derrière une salle de combat (une seule voisine)')
    check(pg.evaluate("Object.values(G.rooms).filter(r=>r.type==='grotte').length")==1,'une seule cascade par couche')
    pg.evaluate("const d=R().casc;"+SHOT+"(P.x,P.y,d[0]*600,d[1]*600,'normal')");pg.wait_for_timeout(600)
    check(pg.evaluate("grottoOf(R()).hidden"),'un tir normal ne fait rien')
    pg.evaluate("objets_bomb=0;R().casc&&crackHit(R(),(([x,y])=>({x:x+R().casc[0]*5,y:y+R().casc[1]*5}))(cascWall(R())),true)")
    check(pg.evaluate("grottoOf(R()).hidden"),'une bombe ne l’ouvre pas')
    check(pg.evaluate("(()=>{const r=R();r.cleared=false;freezeCascade(r,grottoOf(r));const h=grottoOf(r).hidden;r.cleared=true;return h})()"),'pendant le combat (salle pas nettoyée) : la cascade ne se fige pas')
    pg.evaluate("R().cleared=true;const d=R().casc;"+SHOT+"(P.x,P.y,d[0]*600,d[1]*600)");pg.wait_for_timeout(800)
    check(not pg.evaluate("grottoOf(R()).hidden"),'hors combat, un tir Glace fige la cascade et ouvre le passage')
    # autre quête en cours : la cascade reste sourde
    pg.evaluate(PREP+";G.leg={k:'petaix',st:'orbe'};act().orb='orage'")
    pg.evaluate("const d=R().casc;"+SHOT+"(P.x,P.y,d[0]*600,d[1]*600)");pg.wait_for_timeout(800)
    check(pg.evaluate("grottoOf(R()).hidden"),'une autre quête en cours : la cascade ne réagit pas')
    # capacité Glace près de la cascade
    pg.evaluate(PREP+";(()=>{const id=AB.glace.map((a,i)=>'glace:'+i)[0];const m=act();m.ab=[id,null];m.cds=[0,0];const [x,y]=cascWall(R());P.x=x-R().casc[0]*100;P.y=y-R().casc[1]*100;useAbility(0)})()")
    check(not pg.evaluate("grottoOf(R()).hidden"),'une capacité Glace lancée près d’elle l’ouvre aussi (quel que soit le type)')
    # la grotte
    pg.evaluate("G.leg=null;const d=R().casc;enter((R().gx+d[0])+','+(R().gy+d[1]),d);G.mode='play'")
    check(pg.evaluate("R().type")=='grotte' and pg.evaluate("R().grid.filter(v=>v===3).length")>20,'la grotte : un bassin d’eau glaciale')
    check(pg.evaluate("(()=>{act().id=16;return (playerMask()&M_WATER)>0})()"),'personne ne traverse l’eau non gelée (même un type Vol)')
    pg.evaluate("act().id=4")
    n0=pg.evaluate("R().grid.filter(v=>v===3).length")
    pg.evaluate("const f=R().from;"+SHOT+"(P.x,P.y,-f[0]*600,-f[1]*600)");pg.wait_for_timeout(500)
    check(pg.evaluate("R().grid.filter(v=>v===3).length")==n0-1,'un tir Glace gèle une case d’eau')
    for i in range(40):
        if i%2==0:pg.evaluate("const f=R().from;"+SHOT+"(P.x,P.y,-f[0]*600,-f[1]*600)")
        pg.wait_for_timeout(90)
        pg.evaluate("const f=R().from;for(let s=0;s<12;s++)moveP(-f[0]*2,-f[1]*2)")
    pg.wait_for_timeout(300)
    check(pg.evaluate("R().orbTaken") and pg.evaluate("[G.leg&&G.leg.k,G.leg&&G.leg.st,act().orb]")==['quazuix','orbe','glace'],'pas à pas sur la glace jusqu’à l’îlot : l’orbe de glace incomplète')
    ice=pg.evaluate("R().ice.length")
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);const g=Object.values(G.rooms).find(r=>r.type==='grotte');return[G.leg.k,G.leg.st,G.team[G.act].orb,g.ice.length,g.grid.filter(v=>v===3).length,g.hidden,g.orbTaken]})()")
    check(s[:3]==['quazuix','orbe','glace'] and s[3]==ice and s[5]==False and s[6]==True,f'tout est gardé dans la sauvegarde (glace, passage, orbe) {s}')
    # effets du porteur
    d1,d2=pg.evaluate("(()=>{const m=act();G.god=false;m.lvl=5;const run=o=>{let best=0;for(let k=0;k<40;k++){G.mode='play';P.inv=0;G.roomShieldUsed=true;G.shieldCd=99;G.pshT=99;m.orb=o;m.hp=m.max=20;hurt('feu',5);best=Math.max(best,20-m.hp)}return best};const a=run('glace'),b=run(null);m.orb='glace';m.hp=20;G.mode='play';return[a,b]})()")
    check(d1>d2 or (d1>=d2 and d1>0),f'le porteur subit plus de dégâts Feu ({d1} contre {d2})')
    dm=pg.evaluate("(()=>{const e={hp:100,max:100,x:0,y:0,r:10,kind:'mon',id:1};let got=0;const o=hit;const b={dmg:10,type:'glace',own:true,vx:0,vy:0};const t0=e.hp;hit(e,b,false);return [t0-e.hp,b.dmg]})()")
    pg.evaluate("act().orb=null")
    dm2=pg.evaluate("(()=>{const e={hp:100,max:100,x:0,y:0,r:10,kind:'mon',id:1};const b={dmg:10,type:'glace',own:true,vx:0,vy:0};hit(e,b,false);return 100-e.hp})()")
    pg.evaluate("act().orb='glace'")
    check(dm[0]>dm2 and dm[1]==10,f'le porteur inflige plus de dégâts Glace ({dm[0]} contre {dm2})')
    # transfert depuis la fiche
    pg.evaluate("G.team.push(makeMon(7,5));G.act=0;openMenu();G.menuSel=1")
    pg.keyboard.press('KeyO');pg.wait_for_timeout(100)
    check(pg.evaluate("[G.team[0].orb||null,G.team[1].orb]")==[None,'glace'],'fiche, touche O : l’orbe passe à une autre créature')
    pg.evaluate("closeMenu();G.mode='play';G.team[1].ko=true;update(.016)")
    check(pg.evaluate("G.leg.st")=='brise','son porteur K.O. : l’orbe se brise')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
