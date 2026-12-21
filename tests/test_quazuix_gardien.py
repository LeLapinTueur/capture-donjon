# Quazuix, étape 2 : le gardien Salzuor remplace le boss de la couche 7, complète l'orbe, le mur de glace s'ouvre
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
GO="(orb=>{window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.god=true;G.floor=6;nextFloor();G.mode='play';if(orb){G.leg={k:'quazuix',st:'orbe'};act().orb='glace'}const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');const r=G.rooms[k];const d=[[1,0],[-1,0],[0,1],[0,-1]].find(q=>nb(r,-q[0],-q[1]))||[1,0];enter(k,d);G.mode='play'})"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate(GO+"(false)")
    check(not pg.evaluate("R().boss.guard"),'sans l’orbe : le boss habituel')
    pg.evaluate(GO+"(true)")
    check(pg.evaluate("R().boss.guard") and pg.evaluate("R().boss.ph")=='intro','avec l’orbe incomplète : le gardien remplace le boss')
    check(pg.evaluate("musicWant()") is None,'apparition : la musique se fige')
    pg.wait_for_timeout(3300)
    e=pg.evaluate("(e=>e&&{id:e.id,hp:e.hp,kind:e.kind})(G.gdF.e)")
    check(e and e['id']==131 and e['kind']=='guard','Salzuor surgit')
    check(pg.evaluate("musicWant()")=='boss','puis la musique de boss')
    # attaques
    for k,cond,lab in [('wave',"G.gdF.waves.length>0",'la vague (avec une brèche)'),('spikes',"(G.strikes||[]).length>=9",'les pics de glace en ligne'),('bubbles',"G.eb.some(b=>b.gb)",'les bulles gelantes')]:
        pg.evaluate("G.gdF.waves=[];G.strikes=[];G.eb=[];G.gdF.e.hp=G.gdF.e.max;G.gdF.p2=1;G.gdF.cd=0;G.gdF.last='';ATK_FORCE='"+k+"';guardAI(R(),G.gdF.e,.016);ATK_FORCE=null")
        check(pg.evaluate(cond),lab)
    # la vague blesse hors de la brèche
    pg.evaluate("act().max=act().hp=300;G.gdF.e.x=IX1-60;G.gdF.e.y=IY0+60;G.god=false;G.strikes=[];G.eb=[];P.inv=0;G.gdF.waves=[{ax:'x',dir:1,pos:P.x-5,v:0,g0:-99,g1:-98,t:9,warn:.1,lv:5}];G.roomShieldUsed=true");h0=pg.evaluate("act().hp")
    pg.evaluate("G.gdF.cd=99;const h=act().hp;for(let k=0;k<8&&act().hp===h;k++){P.inv=0;G.mode='play';G.gdF.waves[0].pos=P.x-5;update(.016)}act().hp=Math.max(act().hp,1)");check(pg.evaluate("act().hp")<h0,'la vague blesse hors de la brèche')
    pg.evaluate("act().hp=act().max=300;P.inv=0;G.gdF.waves=[{ax:'x',dir:1,pos:P.x-5,v:0,g0:P.y-40,g1:P.y+40,t:9,warn:.1,lv:5}]");h0=pg.evaluate("act().hp")
    pg.evaluate("update(.016)");check(pg.evaluate("act().hp")==h0,'on passe sans dégâts par la brèche')
    pg.evaluate("G.gdF.waves=[];G.god=true")
    # flaques glissantes : on garde son élan
    pg.evaluate("G.gdF.puddles=[{x:P.x,y:P.y,r:60,l:9}];G.sv={x:4,y:0}");x0=pg.evaluate("P.x");pg.evaluate("slipUpd(P.x,P.y)")
    check(pg.evaluate("P.x")>x0,'sur une flaque gelée, on glisse sur son élan')
    pg.evaluate("G.gdF.puddles=[];G.sv=null")
    # plongée sous 50 %
    pg.evaluate("G.gdF.e.hp=G.gdF.e.max*.4;G.gdF.dive={st:'down',t:0,x:P.x,y:P.y}");pg.wait_for_timeout(800)
    check(pg.evaluate("G.gdF.e.under===true"),'sous 50 % : il plonge sous la glace (intouchable)')
    pg.wait_for_timeout(1900);check(pg.evaluate("!G.gdF.e.under"),'puis ressurgit')
    # défaite
    pg.evaluate("G.gdF.dive=null;G.gdF.cd=99;G.gdF.e.x=CX;G.gdF.e.y=CY-50;G.gdF.e.hp=0")
    pg.wait_for_timeout(3800);check(pg.evaluate("G.leg.full===true"),'vaincu : l’éclat complète l’orbe')
    pg.wait_for_timeout(1300);check(pg.evaluate("(G.keys||[]).includes(R().bkG)"),'il laisse la clé de la couche 7')
    pg.wait_for_timeout(1000)
    L=pg.evaluate("G.leg");check(L['st']=='porte' and L['tk']==pg.evaluate("G.cur"),'les murs gèlent, un pan de mur s’ouvre')
    check(pg.evaluate("(()=>{const d=R().inD,L=G.leg;return!(L.dx===-d[0]&&L.dy===-d[1])&&!nb(R(),L.dx,L.dy)})()"),'le passage est sur un mur libre, pas celui de l’entrée')
    check(pg.evaluate("!iceOrbCarrier()"),'l’orbe complétée quitte sa créature pour le mur')
    pg.wait_for_timeout(3600);check(pg.evaluate("R().cleared&&!!G.trap"),'la salle est libre, l’escalier normal au centre')
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);return[G.leg.st,G.leg.full]})()")
    check(s==['porte',True],f'tout est gardé dans la sauvegarde {s}')
    pg.evaluate("enter(G.leg.tk,null);G.enterT=0;G.mode='play';G.leg.t0=performance.now()-5000;const[x,y]=iceDoorPt();P.x=clamp(x,IX0+P.r,IX1-P.r);P.y=clamp(y,IY0+P.r,IY1-P.r);update(.016)")
    check(pg.evaluate("[G.mode,!!(G.desc&&G.desc.tobo)]")==['descend',True],'entrer dans le passage gelé lance la glissade vers la couche de glace')
    # l'orbe brisée avant la couche 7 : boss habituel
    pg.evaluate(GO+"(false)");pg.evaluate("T.newGame(4);G.mode='play';G.floor=6;nextFloor();G.mode='play';G.leg={k:'quazuix',st:'brise'};const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss');enter(k,[1,0]);G.mode='play'")
    check(not pg.evaluate("R().boss.guard"),'orbe brisée : le boss habituel')
    # reprise en plein combat
    pg.evaluate(GO+"(true)");pg.wait_for_timeout(3400)
    s=pg.evaluate("(()=>{saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(s.team[0].id,s);const r=Object.values(G.rooms).find(r=>r.type==='boss');return[R().type!=='boss',r.boss&&r.boss.guard,r.boss&&r.boss.ph]})()")
    check(s==[True,True,'wait'],f'quitter en plein combat : on reprend dans la salle d’avant, le gardien attend {s}')
    check(not errs,f'aucune erreur JS {errs[:2]}')
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
