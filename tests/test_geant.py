# Boss géant Gloutombre (mode test, onglet Boss) : entrée, attaques, gavé, colère, victoire, défaite, sortie
import sys
from playwright.sync_api import sync_playwright
ok=True;SH=len(sys.argv)>1
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:500]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate;w=pg.wait_for_timeout
    def shot(n):
        if SH:pg.locator('#cv').screenshot(path=f'/tmp/gt_{n}.png') if pg.locator('#cv').count() else pg.screenshot(path=f'/tmp/gt_{n}.png')
    ev("window.ACHV_OFF=true;T.newGame(4);G.mode='play';G.intro=null;saveRun()");w(200)
    s0=ev("JSON.stringify(Store.runs[Store.slot])");ev("window.K0=[G.floor,G.cur,P.x,P.y,act().hp]")
    ev("openTest();tstTab=TST_TABS.indexOf('Boss')");w(150);shot('menu')
    ev("tstTab=TST_TABS.indexOf('Boss');(b=>tstClick({x:b.x+5,y:b.y+5}))(tstFind('Gloutombre'))");s1=ev("JSON.stringify(Store.runs[Store.slot])")
    ev("closeTest()");w(150)
    check(ev("gtOn()&&R().type==='geant'&&G.geant.ph==='intro'&&R().sz==='big'"),'entrer dans l’arène');check(ev("coucheNom(G.floor)")=='Forêt de nuit','nom de la couche')
    w(2700);shot('intro');w(1900);check(ev("G.geant.ph")=='fight','le combat commence après l’arrivée')
    check(ev("musicWant()")=='arene','musique de combat')
    ev("G.god=true;gtGo('saut');G.geant.jumps=1;G.eb=[]");w(900);check(ev("G.geant.air&&R().enemies[0].under"),'bond : intouchable en l’air');shot('saut')
    w(600);check(ev("G.eb.length")>=10,'atterrissage : anneau de gouttes');shot('land')
    # avale : les tirs nourrissent sans blesser
    ev("G.eb=[];P.x=CX;P.y=IY1-120;R().enemies[0].x=CX;R().enemies[0].y=CY-70;gtGo('avale');G.geant.fill=0;G.geant.deb=.2;window.H0=R().enemies[0].hp;window.Y0=P.y");w(700)
    ev("mouse.x=P.x-CAM.x;mouse.y=P.y-CAM.y-100;mouse.down=true");w(1100);shot('avale')
    r=ev("[G.geant.fill,R().enemies[0].hp===H0,P.y<Y0]");check(r[0]>0 and r[1],f'avale : les tirs nourrissent sans blesser ({r[0]:.1f}/{ev("G.geant.need"):.1f})');check(r[2],'avale : le joueur est attiré')
    ev("G.geant.fill=G.geant.need");w(60);check(ev("G.geant.st")=='gave','rassasié : gavé');w(500);shot('gave')
    ev("mouse.down=false;G.pb=[]");w(50)
    d=ev("(e=>{const g=()=>{const h=e.hp;hit(e,{dmg:1,type:'normal',vx:0,vy:0,hit:new Set()},false);return h-e.hp};const a=g();gtGo('repos');G.geant.cd=9;const b=g();return[a,b]})(R().enemies[0])")
    check(abs(d[0]-2)<.01 and abs(d[1]-.75)<.01,f'dégâts : ×2 gavé, ×0,75 sinon ({d})')
    ev("gtGo('avale');G.geant.fill=0;G.geant.s=4.3;G.eb=[]");w(100);check(ev("G.geant.st")=='crache','pas assez nourri : il recrache');w(1100);check(ev("G.eb.length")>=7,'éventail de gouttes');shot('crache')
    ev("G.eb=[];gtGo('pluie')");w(1300);check(ev("G.strikes.length")>=4,'pluie d’encre annoncée au sol');shot('pluie')
    ev("G.strikes=[];gtGo('repos');G.geant.cd=9;R().enemies[0].hp=R().enemies[0].max*.45");w(150);check(ev("G.geant.rage")==1,'colère sous la moitié des PV');shot('rage')
    ev("hit(R().enemies[0],{dmg:99999,type:'normal',vx:0,vy:0,hit:new Set()},false)");w(1200);check(ev("G.geant.ph")=='mort' and ev("R().enemies.length")==1,'vaincu : fin animée');shot('mort')
    w(3700);check(ev("G.mode")=='geant' and ev("G.geant.win"),'écran de résultat');shot('win')
    ev("gtPick(0)");w(100);check(ev("G.mode==='play'&&G.geant.ph==='intro'"),'rejouer');w(4600)
    ev("G.god=false;G.team.forEach(m=>{m.hp=.5});P.inv=0;hurt(null,1)");w(100);check(ev("G.geant.ph")=='ko' and ev("G.mode")=='play','K.O. : pas de partie perdue')
    w(3100);check(ev("G.mode")=='geant' and not ev("G.geant.win"),'écran de défaite');shot('ko')

    check(ev("JSON.stringify(Store.runs[Store.slot])")==s1,'la sauvegarde n’a pas bougé')
    pg.keyboard.press('Escape');w(150)
    check(ev("!G.geant&&G.mode==='play'&&JSON.stringify([G.floor,G.cur,P.x,P.y,act().hp])===JSON.stringify(K0)"),'retour au donjon, tel quel')
    # chaque type nourrit
    bad=[]
    for i in (1,4,7,25,56,74,92):
        ev(f"T.newGame({i});G.mode='play';G.intro=null;gtEnter('gloutombre');G.god=true");w(80)
        ev("GTD.gloutombre.init(G.geant);Object.assign(G.geant,{ph:'fight',z:0,fill:0});R().enemies[0].under=false;G.noFire=false;gtGo('avale');G.geant.deb=99");w(500)
        ev("mouse.x=R().enemies[0].x-CAM.x;mouse.y=R().enemies[0].y-CAM.y;mouse.down=true");w(3400)
        st=ev("[G.geant.st,G.geant.gav,G.geant.fill/G.geant.need]");ev("mouse.down=false")
        if st[1]<1:bad.append((i,st))
    check(not bad,f'tout starter peut le gaver en un souffle {bad}')
    # ---- les autres boss ----

    def start(i,sid=4):
        ev(f"T.newGame({sid});G.mode='play';G.intro=null;gtEnter('{i}');G.god=true");w(2700);shot(i+'_intro');w(1900)
        check(ev("G.geant.ph")=='fight',f'{i} : entrée');ev("window.EE=G.geant.e;window.GG=G.geant;window.HT=(o,d)=>hit(o,{dmg:d,type:'normal',vx:0,vy:0,hit:new Set()},false);0")
    check(ev("Object.keys(GTD).every(k=>TD[GTD[k].ty]&&GTI[k]&&Object.values(GTD[k].rows).length===4)"),'fiches complètes')
    # Enclumor
    start('enclumor');ev("G.eb=[];gtGo('forge')");w(900);shot('enc_forge');w(1000);n=ev("gtObjs('tas').length");check(n>=3,f'forge : {n} tas de ferraille')
    ev("gtGo('repos');GG.cd=99;window.h0=EE.hp;HT(gtObjs('tas')[0],1e6);HT(gtObjs('tas')[1],1e6)");w(250);check(ev("gtObjs('tas').filter(o=>o.hot>0).length")==2 and ev("EE.hp===h0"),'tirer sur la ferraille la rend brûlante');shot('enc_hot')
    ev("gtGo('attire')");w(1300);shot('enc_attire');w(2300);check(ev("GG.st")=='sonne' and ev("EE.hp<h0"),'deux tas brûlants : sonné ('+ev("GG.st")+')');shot('enc_sonne')
    ev("for(let i=0;i<3;i++)gtObj('tas',CX-250+i*250,CY+150,25,{q:0,hot:0,v:i});gtGo('attire');GG.boom=0");w(3300);check(ev("GG.gav")==1 and ev("G.eb.length>0||GG.rings.length>0"),'tas froids : il les renvoie');shot('enc_lance')
    ev("G.eb=[];GG.rings=[];gtGo('onde')");w(1500);check(ev("GG.rings.length")>=1,'ondes de choc');shot('enc_onde')
    r=ev("(()=>{const o=hurt;let n=0;hurt=()=>n++;GG.rings=[{x:P.x-200,y:P.y,r:190,v:200,g:[0,3.14],w:.4}];GG.st='repos';GG.cd=9;for(let i=0;i<20;i++)GTD.enclumor.step(GG,EE,.016);const a=n;GG.rings=[{x:P.x-200,y:P.y,r:190,v:200,g:[1.57,4.71],w:.4}];for(let i=0;i<20;i++)GTD.enclumor.step(GG,EE,.016);hurt=o;GG.rings=[];return[a,n-a]})()");check(r==[0,1],f'onde : on passe par l’ouverture, on est touché ailleurs {r}')
    ev("gtGo('groin')");w(1000);check(ev("G.strikes.length")>=6,'coup de groin : fissures');shot('enc_groin')
    # Miroitelle
    start('miroitelle');ev("G.eb=[];gtGo('plumes')");w(1700);check(ev("G.eb.length")>=20,'plumes');shot('mir_plumes')
    ev("G.eb=[];gtGo('rayon')");w(700);shot('mir_vise');w(600);check(ev("GG.beams.some(b=>b.on&&b.p.length===3)"),'rayon avec rebond');shot('mir_rayon');w(2600)
    ev("G.eb=[];GG.beams=[];gtGo('renvoi');GG.s=.6;GG.k=4;window.h0=EE.hp;HT(EE,5)");w(30);check(ev("EE.hp===h0&&G.eb.length>=1"),'renvoi : le tir repart');shot('mir_renvoi')
    ev("G.eb=[];gtGo('cache')");w(1500);check(ev("GG.st")=='reflets' and ev("gtObjs('reflet').length")==2,'deux copies');shot('mir_reflets')
    ev("G.eb=[];HT(gtObjs('reflet')[0],1e6)");w(30);check(ev("gtObjs('reflet').length===1&&G.eb.length>=12"),'une copie frappée éclate')
    ev("HT(EE,GG.dps*1.2)");w(60);check(ev("GG.st")=='fele' and ev("gtObjs('reflet').length")==0,'la vraie touchée : fêlée');w(300);shot('mir_fele')
    ev("gtGo('cache')");w(1000);ev("GG.s=6.9");w(1400);check(ev("GG.st")in('eclat','repos'),'trop tard : tous les rayons');w(1500);check(ev("gtObjs('reflet').length")==0,'les copies s’en vont')
    # Follaigrette
    start('follaigrette');check(ev("gtObjs('feu').length===4&&EE.under"),'quatre feux, elle est intouchable');shot('fol_feux')
    ev("G.eb=[];gtGo('feux')");w(1000);check(ev("G.eb.length")>=8,'chaque feu tire');shot('fol_volee')
    ev("G.eb=[];gtGo('souffle')");w(600);shot('fol_cone');w(1100);check(ev("G.eb.length")>=12,'souffle');shot('fol_souffle')
    ev("G.eb=[];gtGo('pique')");w(650);shot('fol_vise');w(900);check(ev("GG.flam.length")>=2,'piqué : flammes au sol');shot('fol_pique')
    ev("GG.flam=[];gtGo('repos');GG.cd=99;gtObjs('feu').forEach(o=>HT(o,1e6))");w(80);check(ev("GG.st==='eteint'&&!EE.under"),'tous éteints : vulnérable');w(300);shot('fol_eteint')
    ev("GG.s=6.1");w(150);check(ev("gtObjs('feu').length===4&&EE.under"),'elle rallume')
    ev("GG.st='repos';EE.hp=EE.max*.4");w(200);check(ev("gtObjs('feu').length")==5,'colère : cinq feux')
    ev("gtDown(EE)");w(4900);check(ev("G.mode==='geant'&&GG.win&&gtObjs().length===0"),'victoire');shot('fol_win');ev("gtPick(1)");w(100);check(ev("!G.geant&&G.mode==='play'"),'sortie')
    check(not errs,'aucune erreur '+str(errs[:2]))
    b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
