# Oumoark, étape 2 : épreuve de la couche 2 (équipe 100 % Feu), orbe de feu, rencontres Feu, porte de lave de la couche 4
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
BOSS="(()=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');const r=G.rooms[k];const d=[[1,0],[-1,0],[0,1],[0,-1]].find(q=>nb(r,-q[0],-q[1]))||[1,0];enter(k,d);G.mode='play';R().enemies=[]})()"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("window.ACHV_OFF=true")
    # équipe non Feu : rien
    pg.evaluate("T.newGame(1);G.mode='play';nextFloor();G.mode='play'")
    check(pg.evaluate("G.fireOK")==False,'Feuillon : pas d’épreuve du feu')
    pg.evaluate(BOSS);pg.evaluate("legBossWon(R(),{ty:'plante',i:0,t:performance.now()},CX,CY)")
    check(pg.evaluate("G.leg")is None,'pas d’orbe sans équipe 100 % Feu')
    # une créature non Feu de passage pendant la couche 2 ne fait plus rater
    pg.evaluate("T.newGame(4);G.mode='play';nextFloor();G.mode='play';G.team.push(makeMon(1,5));update(0.016);G.team.pop()")
    pg.evaluate(BOSS);pg.evaluate("legBossWon(R(),null,CX,CY)")
    check(pg.evaluate("G.leg&&G.leg.k")=='oumoark','un non-Feu de passage pendant la couche 2 ne gêne plus : seule compte l’équipe devant le boss')
    # réussite : l'orbe va au dernier frappeur
    pg.evaluate("T.newGame(4);G.mode='play';nextFloor();G.mode='play';G.team.push(makeMon(37,6))")
    check(pg.evaluate("allFire()")==True,'Braisou : équipe toute Feu')
    pg.evaluate(BOSS);pg.evaluate("legBossWon(R(),{ty:'normal',i:1,t:performance.now()},CX,CY)")
    check(pg.evaluate("[G.leg&&G.leg.k,G.leg&&G.leg.st,G.team[1].orb,G.team[0].orb||null]")==['oumoark','orbe','feu',None],'orbe de feu sur le dernier frappeur, même sans attaque Feu')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[G.leg.k,G.leg.st,G.team[1].orb]})()")
    check(s==['oumoark','orbe','feu'],f'l’orbe est gardé dans la sauvegarde {s}')
    fr=pg.evaluate("(()=>{let n=0;for(let i=0;i<600;i++)n+=hasT(sp(pickSpecies()),'feu')?1:0;return n/600})()")
    check(.4<fr<.7,f'une rencontre sur deux est Feu ({fr:.2f})')
    # la Pétaix est fermée
    pg.evaluate("G.floor=3;legBossWon(R(),{ty:'elec',i:0,t:performance.now()},CX,CY)")
    check(pg.evaluate("G.leg.k")=='oumoark','l’épreuve de Pétaix est fermée pour la partie')
    # perte : une créature non Feu rejoint
    pg.evaluate("G.team.push(makeMon(7,5));update(0.016)")
    check(pg.evaluate("[G.leg.st,G.team[1].orb||null]")==['brise',None],'un non-Feu rejoint : l’orbe s’éteint')
    # perte : K.O. du porteur
    pg.evaluate("T.newGame(4);G.mode='play';G.leg={k:'oumoark',st:'orbe'};act().orb='feu';G.team.push(makeMon(37,5));G.team[0].ko=true;update(0.016)")
    check(pg.evaluate("G.leg.st")=='brise','le porteur K.O. : l’orbe s’éteint')
    # couche 4 : la porte de lave
    pg.evaluate("T.newGame(4);G.mode='play';G.floor=3;nextFloor();G.mode='play';G.leg={k:'oumoark',st:'orbe'};act().orb='feu'")
    pg.evaluate(BOSS);pg.evaluate("legBossWon(R(),null,CX,CY)")
    L=pg.evaluate("G.leg");check(L['st']=='porte' and L['tk']==pg.evaluate("G.cur"),'boss de la couche 4 : la porte de lave s’ouvre')
    check(pg.evaluate("(()=>{const d=R().inD,L=G.leg;return!(L.dx===-d[0]&&L.dy===-d[1])&&!nb(R(),L.dx,L.dy)})()"),'la porte est sur un mur libre, pas celui de l’entrée')
    check(pg.evaluate("act().orb||null") is None,'l’orbe quitte sa créature pour le mur')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[G.leg.st,G.leg.tk===G.cur||!!G.rooms[G.leg.tk]]})()")
    check(s==['porte',True],'la porte ouverte reste ouverte après une reprise')
    pg.evaluate("enter(G.leg.tk,null);G.enterT=0;G.mode='play';G.leg.t0=performance.now()-5000;const[x,y]=lavaDoorPt();P.x=clamp(x,IX0+P.r,IX1-P.r);P.y=clamp(y,IY0+P.r,IY1-P.r);update(0.016)")
    check(pg.evaluate("[G.mode,!!(G.desc&&G.desc.ash)]")==['descend',True],'entrer dans le passage lance le chemin de cendre')
    # prendre l'escalier normal
    pg.evaluate("T.newGame(4);G.mode='play';G.floor=4;G.leg={k:'oumoark',st:'porte',tk:'x',dx:1,dy:0};nextFloor()")
    check(pg.evaluate("G.leg.st")=='passe','l’escalier normal : la lave se refige')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
