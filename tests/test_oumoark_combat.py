# Oumoark, étape 4 : combat (prélude, apparition, vie 1, cendres et braises, vie 2, capture, fuite, clé, reprise)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
START="window.ACHV_OFF=true;T.newGame(4);G.mode='play';openTest();G.tstOum='combat';closeTest();G.god=true"
def spawn(pg):
    pg.wait_for_timeout(7400);pg.evaluate("G.mode='play'");pg.wait_for_timeout(100)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(START)
    check(pg.evaluate("G.oumF&&G.oumF.ph")=='intro' and pg.evaluate("G.leg.fight")=='on','entrer dans la salle lance le combat')
    pg.wait_for_timeout(1000);check(pg.evaluate("musicWant()") is None,'prélude : la musique se fige')
    pg.wait_for_timeout(1600);check(pg.evaluate("musicWant()")=='oumoark','puis sa musique rock démarre')
    pg.wait_for_timeout(4800);pg.evaluate("G.mode='play'")
    w=pg.evaluate("(w=>w&&{id:w.id,oum:w.oum,leg:w.leg,hp:w.hp,max:w.max})(R().wild)")
    check(w and w['id']==146 and w['oum'] and w['leg'],'Oumoark apparaît (légendaire)')
    check(pg.evaluate("G.oumF.ph")=='fight' and not pg.evaluate("G.noFire"),'le combat commence')
    pg.evaluate("G.oumF.cd=0");pg.wait_for_timeout(300)
    check(pg.evaluate("!!(G.oumF.spiral||G.oumF.dash||G.oumF.cone)"),'vie 1 : il attaque (spirale, charge ou cône)')
    check(pg.evaluate("(()=>{G.hintCd=0;return legNoBall()})()"),'pas de Cupule tant qu’il n’est pas assommé')
    # charge : traînée de feu
    pg.evaluate("G.oumF.spiral=null;G.oumF.cone=null;G.oumF.dash={st:'go',t:0,sx:G.oumF.hx,sy:G.oumF.hy,x:CX+150,y:CY}");pg.wait_for_timeout(400)
    check(pg.evaluate("G.oumF.trail.length")>2,'la charge laisse une traînée de feu')
    # vie 1 -> cendres
    pg.evaluate("R().wild.hp=0;wildFaint()")
    check(pg.evaluate("[G.oumF.ph,G.oumF.life,G.oumF.embers.length]")==['ash',2,3],'à 0 PV : cendres et 3 braises')
    check(pg.evaluate("(()=>{G.hintCd=0;return legNoBall()})()"),'pas de Cupule pendant les cendres')
    pg.wait_for_timeout(2700)
    check(pg.evaluate("G.oumF.embers.every(e=>e.st==='back')"),'les braises filent aux coins puis reviennent')
    # éteindre une braise par un tir
    pg.evaluate("const e=G.oumF.embers[0];G.pb.push({x:e.x,y:e.y,vx:0,vy:0,r:5,l:1,dmg:999,hit:new Set(),type:'normal'})");pg.wait_for_timeout(100)
    check(pg.evaluate("G.oumF.embers[0].st")=='dead','un tir éteint une braise')
    pg.evaluate("G.oumF.embers.slice(1).forEach(e=>{e.x=G.oumF.ax+3;e.y=G.oumF.ay})");pg.wait_for_timeout(200)
    hp=pg.evaluate("[R().wild.hp,R().wild.max]")
    check(pg.evaluate("G.oumF.back")==2 and abs(hp[0]-round(hp[1]*2/3))<=1,f'2 braises revenues : 2/3 des PV ({hp})')
    pg.wait_for_timeout(1700)
    check(pg.evaluate("G.oumF.ph")=='fight' and pg.evaluate("R().wild.x")>0,'il renaît de ses cendres')
    pg.evaluate("G.oumF.cd=0;G.oumF.last='spiral';G.oumF.spiral=null;G.oumF.cone=null;G.oumF.dash=null");
    found=False
    for _ in range(12):
        pg.evaluate("G.oumF.beam=null;G.oumF.spiral=null;G.oumF.cone=null;G.oumF.dash=null;G.oumF.cd=0;G.oumF.last='spiral'");pg.wait_for_timeout(60)
        if pg.evaluate("!!G.oumF.beam"):found=True;break
    check(found,'vie 2 : rayon solaire tournant')
    pg.evaluate("G.oumF.rainT=0");pg.wait_for_timeout(100);check(pg.evaluate("G.oumF.rain.length")>=3,'vie 2 : pluie de braises')
    pg.evaluate("G.oumF.beam=null;G.oumF.rain=[];R().wild.hp=0;wildFaint()")
    check(pg.evaluate("[!!R().wild.daze,R().wild.daze.t,G.leg.fight]")==[True,None,'cap'] or pg.evaluate("R().wild.daze.t===Infinity"),'vie 2 à 0 PV : assommé, sans limite de temps')
    # capture
    pg.evaluate("finishCap(R())")
    check(pg.evaluate("[G.leg.fight,G.leg.how]")==['done','capture'] and pg.evaluate("G.team.some(m=>m.id===146)"),'capturé : il rejoint l’équipe')
    check(pg.evaluate("!!G.oumF.cool"),'capturé : la lave du lac refroidit')
    pg.wait_for_timeout(6200)
    check(pg.evaluate("(G.keys||[]).includes((G.bossOrder||BOSS_IDS)[4])"),'la plume de feu devient la Clé de braise')
    check(pg.evaluate("!!G.trap&&G.trap.x===CX&&G.trap.y===CY"),'l’escalier s’ouvre au milieu de la salle')
    check(pg.evaluate("!R().grid.includes(2)"),'la lave a refroidi : toute la salle est praticable')
    # fuite après 3 essais
    pg.evaluate(START);spawn(pg)
    pg.evaluate("G.oumF.life=2;R().wild.hp=0;wildFaint();dazeEnd(R(),R().wild,'tries')")
    check(pg.evaluate("[G.leg.how,!!G.oumF.flee,R().cleared]")==['fuite',True,True],'3 essais ratés : il s’envole')
    pg.wait_for_timeout(3600);check(pg.evaluate("R().pick.filter(p=>p.k==='candy').length")==3,'s’il s’échappe : 3 Super Bonbons')
    check(pg.evaluate("!R().grid.includes(2)"),'enfui aussi : la lave refroidit')
    # reprise en plein combat
    pg.evaluate(START);spawn(pg)
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[R().type,G.leg.fight,Object.values(G.rooms).find(r=>r.type==='legende').cleared]})()")
    check(s==['soin',None,False],f'quitter en plein combat : on reprend dans la salle de soin {s}')
    # reprise pendant la capture
    pg.evaluate(START);spawn(pg)
    pg.evaluate("G.oumF.life=2;R().wild.hp=0;wildFaint()")
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[G.leg.fight,G.leg.how,(G.keys||[]).includes((G.bossOrder||BOSS_IDS)[4]),!!G.trap]})()")
    check(s==['done','fuite',True,True],f'quitter pendant la capture : capture ratée, clé et escalier {s}')
    check(pg.evaluate("!Object.values(G.rooms).find(r=>r.type==='legende').grid.includes(2)&&G.trap.x===CX&&G.trap.y===CY"),'après reprise : salle praticable, escalier au centre')
    # Pétaix non concerné
    check(pg.evaluate("!G.legF"),'le combat de Pétaix ne se déclenche pas')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
