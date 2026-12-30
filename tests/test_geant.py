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
    start('enclumor');r=ev("(()=>{const h=ty=>{const a=EE.hp;gtGo('repos');GG.cd=9;hit(EE,{dmg:4,type:ty,vx:0,vy:0,hit:new Set()},false);return +(a-EE.hp).toFixed(3)};return[h('normal'),h('feu'),h('psy'),h('poison'),Object.values(GTD).every(D=>D.tys&&D.tys.length&&D.tys.every(k=>TD[k])&&EFF)]})()");n=ev("gtEff('normal')");check(abs(r[1]/r[2]-2)<.02 and r[3]>0 and abs(r[3]-r[2])<.01 and r[4],f'types : bon ×1,5, mauvais ×0,75, jamais zéro {r}');shot('types')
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
    # Anneloss
    start('anneloss');ev("G.eb=[];gtGo('os')");w(1000);n=ev("G.eb.length");check(n>=7,'os revenants');shot('ann_os');w(3300);check(ev("G.eb.filter(b=>b.os).length")==0,'les os reviennent et disparaissent')
    ev("G.eb=[];GG.files=[];gtGo('files')");w(700);shot('ann_vise');w(1100);check(ev("GG.files.length")>=2 and ev("GG.files.some(q=>gtFile(q).length>4)"),'files de vertèbres');shot('ann_files');w(2500)
    ev("GG.files=[];gtGo('queue')");w(900);check(ev("G.strikes.length")>=10,'coup de queue');shot('ann_queue');w(1200)
    ev("G.eb=[];G.strikes=[];P.x=CX;P.y=CY+60;gtGo('serre')");w(1700);check(ev("gtObjs('vert').length===15&&gtObjs('vert').filter(v=>v.fe).length===1"),'étreinte : une vertèbre fêlée');shot('ann_serre')
    ev("HT(gtObjs('vert').find(v=>!v.fe),1e6)");w(30);check(ev("gtObjs('vert').length")==15,'les autres ne cassent pas');ev("HT(gtObjs('vert').find(v=>v.fe),1e6)");w(100);check(ev("GG.st")=='brise' and ev("gtObjs('vert').length")==0,'vertèbre cassée : brisé');shot('ann_brise')
    ev("gtGo('serre')");w(6300);check(ev("GG.an===null&&gtObjs('vert').length===0&&GG.gav===1"),'trop tard : l’anneau éclate')
    # Givrecorne
    start('givrecorne');ev("G.eb=[];gtGo('givre')");w(1000);shot('giv_givre');w(1300);n=ev("gtObjs('glace').length");check(n>=3,f'{n} blocs de glace')
    ev("[...gtObjs('glace')].forEach(gtDel);G.eb=[];EE.x=CX-250;EE.y=CY-40;P.x=CX+200;P.y=CY-20;gtObj('glace',CX+60,CY-20,30,{q:99,q0:99,v:0});GG.nb=1;gtGo('charge')");w(600);shot('giv_vise');w(1000);check(ev("GG.st")=='sonne' and ev("gtObjs('glace').length")==0,'charge dans la glace : corne brisée ('+ev("GG.st")+')');shot('giv_sonne')
    ev("EE.x=CX;EE.y=CY-40;P.x=CX+300;P.y=CY-20;GG.nb=1;gtGo('charge')");w(1900);check(ev("GG.gav===1&&G.eb.length>=5"),'charge dans le bord : éclats');shot('giv_mur')
    ev("G.eb=[];gtGo('avalanche')");w(700);shot('giv_colonnes');w(900);check(ev("GG.boul.filter(b=>b.t<=0).length")>=2,'avalanche');shot('giv_avalanche');w(2500)
    ev("GG.boul=[];gtGo('souffle')");w(1000);check(ev("G.eb.length")>=6,'souffle de givre')
    # Racinoire
    start('racinoire');ev("G.eb=[];gtGo('racines')");w(1300);check(ev("GG.pou.length")>=3,'racines sous les pas');shot('rac_racines');w(3000)
    ev("G.strikes=[];gtGo('haie')");w(700);shot('rac_vise');w(1300);check(ev("GG.haies.some(h=>h.d>50)"),'haie en marche');shot('rac_haie');w(3600)
    ev("G.eb=[];GG.haies=[];gtGo('feuilles')");w(1800);check(ev("G.eb.length")>=15,'feuilles en spirale');shot('rac_feuilles');w(1600)
    ev("G.eb=[];P.x=CX;P.y=CY+150;EE.x=CX;EE.y=CY-120;gtGo('terre');window.h0=EE.hp");w(900);shot('rac_terre');ev("HT(EE,GG.need*.5)");check(ev("EE.hp===h0&&GG.fill>0&&GG.st==='terre'"),'la butte encaisse')
    w(900);check(ev("GG.gone&&EE.under"),'il plonge plus profond');shot('rac_profond');w(700);ev("HT(EE,GG.need)");w(60);check(ev("GG.st")=='coeur','déterré : cœur à nu ('+ev("GG.st")+')');w(200);shot('rac_coeur')
    ev("gtGo('terre');GG.s=6.3");w(500);check(ev("GG.st")=='surgit','sinon il surgit');shot('rac_surgit');w(900);check(ev("!GG.gone&&!EE.under&&G.eb.length>=10"),'sortie de terre')
    # Tisseruine
    start('tisseruine');ev("G.eb=[];GG.fils=[{a:CX,b:IY0,c:CX,d:IY1,t:13,on:1},{a:CX+60,b:IY0,c:CX+60,d:IY1,t:13,on:1},{a:CX-60,b:IY0,c:CX-60,d:IY1,t:13,on:1}];EE.x=CX-270;EE.y=CY-40;P.x=CX+260;P.y=CY-20;GG.nb=2;gtGo('aiguille')");w(400);shot('tis_vise');w(700);shot('tis_file');w(1300);check(ev("GG.st")=='nouee' and ev("GG.fils.length")==0,'trois fils traversés : emmêlée ('+ev("GG.st")+')');shot('tis_nouee')
    ev("GG.wr=0;EE.x=CX;EE.y=CY-60;P.x=CX+250;P.y=CY+90;GG.nb=3;gtGo('aiguille')");w(5200);check(ev("GG.fils.length")>=1,'les fils restent tendus');shot('tis_fils')
    ev("GG.fils=[];G.eb=[];gtGo('ciseaux')");w(850);check(ev("GG.cis.length")>=1,'ciseaux');shot('tis_ciseaux');w(2600);ev("gtGo('bobines')");w(1300);check(ev("GG.bob.length")==4,'bobines');shot('tis_bobines')
    # Carillonde
    start('carillonde');ev("G.eb=[];GG.res=0;gtGo('carillon')");w(700);ev("window.h0=EE.hp;HT(EE,5)");w(20);check(ev("EE.hp===h0&&GG.res===0"),'hors rythme : rien');shot('car_attend');w(400);check(ev("GG.ring>0"),'coup de cloche');ev("HT(EE,GG.need*.6)");check(ev("GG.res>0"),'dans le rythme : la résonance monte');shot('car_sonne')
    w(1350);ev("HT(EE,GG.need*.6)");w(60);check(ev("GG.st")=='felee','résonance pleine : fêlée ('+ev("GG.st")+')');shot('car_felee')
    ev("G.eb=[];gtGo('foudre')");w(1100);check(ev("G.strikes.length")>=20,'foudre');shot('car_foudre');w(3000);ev("G.eb=[];gtGo('chant')");w(1900);check(ev("G.eb.filter(b=>b.wv).length")>=20,'chant');shot('car_chant')
    # Sablombre
    start('sablombre');ev("G.eb=[];EE.x=CX;EE.y=CY-60;P.x=CX+110;P.y=CY+110;gtGo('tourbillon')");w(2000);check(ev("!!GG.bt"),'il va mordre');shot('sab_mord');ev("P.x=IX0+60;P.y=IY1-60");w(800);check(ev("GG.pl")==1,'morsure évitée');ev("P.x=CX;P.y=CY");w(1000);check(ev("!!GG.bt"),'il mord encore');ev("P.x=IX1-60;P.y=IY1-60");w(900);check(ev("GG.st")=='ensable','deux morsures ratées : ensablé ('+ev("GG.st")+')');shot('sab_ensable')
    ev("P.x=IX0+30;P.y=IY1-30;EE.x=CX+200;EE.y=CY-100;G.eb=[];gtGo('nage')");w(450);shot('sab_vise');w(800);check(ev("G.eb.length")>=4,'nage : gerbes de sable');shot('sab_nage');w(3200)
    ev("G.eb=[];P.x=CX;P.y=CY+80;gtGo('tempete');window.x0=P.x");w(2200);check(ev("Math.abs(P.x-x0)>30&&G.eb.length>=15"),'tempête : le vent pousse');shot('sab_tempete');w(4200);ev("G.eb=[];gtGo('geysers')");w(1100);check(ev("G.strikes.length")>=8,'geysers');shot('sab_geysers')
    check(not errs,'aucune erreur '+str(errs[:2]))
    b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
