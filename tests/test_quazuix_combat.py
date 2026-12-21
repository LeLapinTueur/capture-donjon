# Quazuix, étape 4 : combat (prélude, apparition, 3 phases dont les miroirs, capture, fuite, clé, salle libérée, reprise)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
START="window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.god=true;tstQuaFight()"
def spawn(pg):
    pg.wait_for_timeout(7600);pg.evaluate("G.mode='play'");pg.wait_for_timeout(100)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(START)
    check(pg.evaluate("G.quaF&&G.quaF.ph")=='intro' and pg.evaluate("G.leg.fight")=='on','entrer dans la salle lance le combat')
    pg.wait_for_timeout(1000);check(pg.evaluate("musicWant()") is None,'prélude : la musique se fige')
    pg.wait_for_timeout(1700);check(pg.evaluate("musicWant()")=='quazuix','puis la valse glacée')
    check(pg.evaluate("TRK.quazuix.steps===12&&TRK.quazuix.style==='valse'"),'la valse est à trois temps (12 pas par mesure)')
    pg.wait_for_timeout(5000);pg.evaluate("G.mode='play'")
    w=pg.evaluate("(w=>w&&{id:w.id,qua:w.qua,leg:w.leg})(R().wild)");check(w and w['id']==144 and w['qua'],'Quazuix apparaît (légendaire)')
    check(pg.evaluate("(()=>{G.hintCd=0;return legNoBall()})()"),'pas de Cupule tant qu’il n’est pas assommé')
    # phase 1 : souffle glacé et traînée de glace
    n0=pg.evaluate("R().iceZ.length");pg.evaluate("G.quaF.cd=0;G.quaF.breath=null;G.quaF.dive=null;ATK_FORCE='breath'");pg.wait_for_timeout(100);pg.evaluate("ATK_FORCE=null")
    check(pg.evaluate("!!G.quaF.breath"),'phase 1 : le souffle glacé, annoncé')
    pg.wait_for_timeout(1000);check(pg.evaluate("R().iceZ.length")>=n0,'il laisse une traînée de glace')
    pg.evaluate("G.quaF.breath=null;G.eb=[];G.quaF.cd=0;ATK_FORCE='fan'");pg.wait_for_timeout(100);pg.evaluate("ATK_FORCE=null")
    check(pg.evaluate("G.eb.length")>=7,'phase 1 : les éclats en éventail')
    # phase 2 : les miroirs
    pg.evaluate("G.eb=[];R().wild.hp=R().wild.max*.5");pg.wait_for_timeout(300)
    check(pg.evaluate("G.quaF.fakes.length")==3,'phase 2 : 3 faux reflets devant les piliers')
    hp=pg.evaluate("R().wild.hp")
    pg.evaluate("const f=G.quaF.fakes[0];G.pb.push({x:f.x,y:f.y,vx:0,vy:0,r:5,l:1,dmg:5,hit:new Set(),type:'normal',own:true})");pg.wait_for_timeout(150)
    check(pg.evaluate("!G.quaF.fakes[0].alive&&G.quaF.fakeHit===true") and pg.evaluate("R().wild.hp")==hp,'toucher un faux reflet le brise, sans blesser Quazuix')
    check(pg.evaluate("G.eb.length")>=3,'… et renvoie des éclats vers toi')
    pg.evaluate("G.eb=[];const w=R().wild;G.pb.push({x:w.x,y:w.y,vx:0,vy:0,r:5,l:1,dmg:.5,hit:new Set(),type:'normal',own:true})");pg.wait_for_timeout(150)
    check(pg.evaluate("R().wild.hp")<hp,'le vrai prend des dégâts')
    pg.evaluate("G.quaF.mt=0");pg.wait_for_timeout(100);check(pg.evaluate("G.quaF.fakes.filter(f=>f.alive).length")==3,'les reflets se redistribuent')
    # phase 3
    pg.evaluate("G.eb=[];R().wild.hp=R().wild.max*.2");pg.wait_for_timeout(1500)
    check(pg.evaluate("G.quaF.bl>0") and pg.evaluate("G.quaF.fakes.length")==0,'phase 3 : le blizzard, plus de reflets')
    check(pg.evaluate("(G.glaS||[]).length>0||G.quaF.st<1.2"),'phase 3 : pluie de stalactites')
    pg.evaluate("G.quaF.cd=0;G.quaF.breath=null;G.quaF.dive=null;ATK_FORCE='dive'");pg.wait_for_timeout(100);pg.evaluate("ATK_FORCE=null")
    check(pg.evaluate("!!G.quaF.dive"),'phase 3 : les piqués annoncés par une ombre')
    # capture
    pg.evaluate("G.quaF.dive=null;G.glaS=[];R().wild.hp=0;wildFaint()")
    check(pg.evaluate("[!!R().wild.daze,R().wild.daze.t===Infinity,G.leg.fight]")==[True,True,'cap'],'à 0 PV : assommé, sans limite de temps')
    pg.evaluate("finishCap(R())")
    check(pg.evaluate("[G.leg.fight,G.leg.how]")==['done','capture'] and pg.evaluate("G.team.some(m=>m.id===144)"),'capturé : il rejoint l’équipe')
    check(pg.evaluate("!!G.quaF.aur"),'capturé : l’aurore illumine la salle')
    pg.wait_for_timeout(6300)
    check(pg.evaluate("R().iceZ.length===0&&!R().grid.includes(1)"),'la glace fond : toute la salle est praticable')
    check(pg.evaluate("(G.keys||[]).includes((G.bossOrder||BOSS_IDS)[7])"),'la plume de givre devient la clé de la couche 8')
    check(pg.evaluate("!!G.trap&&G.trap.x===CX&&G.trap.y===CY"),'l’escalier s’ouvre au milieu')
    # fuite
    pg.evaluate(START);spawn(pg)
    pg.evaluate("R().wild.hp=0;wildFaint();dazeEnd(R(),R().wild,'tries')")
    check(pg.evaluate("[G.leg.how,!!G.quaF.flee,R().cleared]")==['fuite',True,True],'3 essais ratés : il s’envole')
    pg.wait_for_timeout(3600);check(pg.evaluate("R().pick.filter(p=>p.k==='candy').length")==3,'s’il s’échappe : 3 Super Bonbons')
    pg.wait_for_timeout(1000);check(pg.evaluate("R().iceZ.length===0"),'enfui aussi : la glace fond')
    # reprises
    pg.evaluate(START);spawn(pg)
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[R().type,G.leg.fight,Object.values(G.rooms).find(r=>r.type==='legende').cleared]})()")
    check(s==['soin',None,False],f'quitter en plein combat : on reprend dans la salle de soin {s}')
    pg.evaluate(START);spawn(pg);pg.evaluate("R().wild.hp=0;wildFaint()")
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);const r=Object.values(G.rooms).find(r=>r.type==='legende');return[G.leg.fight,G.leg.how,(G.keys||[]).includes((G.bossOrder||BOSS_IDS)[7]),!!G.trap,r.iceZ.length]})()")
    check(s==['done','fuite',True,True,0],f'quitter pendant la capture : capture ratée, clé, escalier, salle libérée {s}')
    check(pg.evaluate("!G.legF&&!G.oumF"),'les combats de Pétaix et d’Oumoark ne se déclenchent pas')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
