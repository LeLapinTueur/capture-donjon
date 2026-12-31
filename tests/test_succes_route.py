# Succès, récompenses et statistiques de la route 2
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate;S='s' in sys.argv[1:]
    shot=lambda n:S and (pg.wait_for_timeout(700),pg.locator('#game').screenshot(path=f'/tmp/sr_{n}.png'))
    ev("window.LG=[];{const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.message||e));o(a,e)}};0")
    r=ev("()=>[achTabList('route').length,ACH.length,ACH.filter(a=>a.cat==='route').map(a=>unlockName(a.u)).filter(s=>!s||s.includes('?')||s.includes('undefined')),ACH.filter(a=>a.cat==='route').every(a=>isLockedU(a.u.k,a.u.id)&&ACH_TIP[a.id]&&achRewardInfo(a.u).d.length>20)]");check(r==[13,95,[],True],f'treize succès, chacun sa récompense verrouillée {r}')
    # par le passage, partie normale : tout compte
    ev("""()=>{window.pas=s=>{for(let i=0;i<s*60;i++)update(1/60)};window.fin=()=>{G.enc=null;G.evo=null;G.evoQ=[];G.mode='play'};PAS_OUVERT=true;T.newGame(4);G.mode='play';G.intro=null;G.team[0].evoHold=true;saveRun();window.F0=Store.stat.fmax||0;rtStart(false,1,'passage');G.mode='play'}""")
    check(ev("!G.test&&rtOn()&&!!Store.ach.r2in&&Store.stat.r2run===1&&Store.stat.r2deep===1"),'entrer par le passage : vraie partie, Nouvelle route')
    r=ev("""()=>{const o=[];const g=()=>{const F=G.rt;G.team.forEach(m=>{m.ko=false;m.hp=m.max});R().cleared=true;rtBoss();rtBossDone();fin()};
      G.rt.w=3;rtPause();fin();G.rt.w=10;rtPause();fin();o.push(Store.stat.r2wave);g();o.push(!!Store.ach.gtnet,gtNb());
      for(let i=1;i<7;i++){rtNext();fin();rtBoss();if(i===2)G.bossHits++;rtBossDone();fin();o.push([!!Store.ach.r2f1,!!Store.ach.r2f2,!!Store.ach.r2f3,!!Store.ach.gt5].map(Number).join(''))}
      o.push(gtNb(),!!Store.ach.gt10,!!Store.ach.couche5,!!Store.ach.couche8,!!Store.ach.roc);return o}""");check(r==[4,True,1,'1000','1000','1100','1101','1111','1111',7,False,False,False,False],f'vagues, géants, forêt, forge, cimetière ; rien pour les couches du donjon {r}')
    r=ev("""()=>{saveRun();const o=[];for(let i=0;i<5;i++){const F=G.rt;F.ph='capture';R().wild=null;R().cleared=true;G.mode='play';while(typeof slideOn==='function'&&false);F.bon=i;rtBonFait(i+1)}o.push(Store.stat.r2bon,!!Store.ach.gourm);G.rt.bon=3;G.rt.ph='fini';saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));o.push(s.rt.bon,s.test,Math.max(F0,1)===Store.stat.fmax);T.newGame(null,s);o.push(G.rt.bon,G.test);fin();return o}""");check(r==[5,True,3,False,True,3,False],f'vagues bonus, reprise : toujours une vraie partie, profondeur du donjon intacte {r}')
    pg.wait_for_function("!slideOn()")
    r=ev("()=>{G.intro=null;const F=G.rt;F.ph='capture';F.bon=3;R().wild=null;R().cleared=true;G.mode='play';for(let i=0;i<5;i++)update(1/60);return[F.ph,F.bon]}");check(r==['fini',4],f'une vague bonus réussie s’ajoute {r}')
    r=ev("""()=>{fin();rtNext();fin();const F=G.rt;F.ph='seul';F.oubOk=2;F.oubNo=1;G.geant={id:'perdu',ph:'fight',e:{x:CX,y:CY}};rtBossDone();const a=!!Store.ach.souvi;F.ph='seul';F.oubNo=0;G.geant={id:'perdu',ph:'fight',e:{x:CX,y:CY}};rtBossDone();const b=!!Store.ach.souvi;F.T=1234;rtEnd(true);return[a,b,!!Store.ach.r2fin,Store.stat.r2win,Store.stat.r2best,Store.stat.r2lose||0,Store.stat.fmax===Math.max(F0,1)]}""");check(r==[False,True,True,1,1234,0,True],f'le dresseur : la couleur, puis la fin {r}')
    r=ev("()=>{rtRestore();fin();const a=!G.rt&&!G.test;for(const i of G2N.slice(0,35))Store.caught[i]=true;updCount();const b=[!!Store.ach.g2_35,!!Store.ach.g2_70];for(const i of G2N)Store.caught[i]=true;updCount();return[a,...b,!!Store.ach.g2_70,!!Store.ach.g2_105,rtRareP()]}");check(r==[True,True,False,True,True,2],f'retour au donjon, bestiaire, Pacte de la nuit {r}')
    r=ev("()=>{const a=JSON.stringify(Store.stat);const k=Object.keys(Store.stat).filter(x=>/^(r2|gt:)/.test(x)).length;const d=JSON.parse(JSON.stringify(Store.slotData()));Store.readSlots(d);const m=mergeSave(d,{slot:1,s:{},stat:{1:{r2best:900,r2win:4}},at:{1:9}});return[Object.keys(Store.stat).filter(x=>/^(r2|gt:)/.test(x)).length===k,m.stat[1].r2best,m.stat[1].r2win]}");check(r==[True,900,4],f'compteurs gardés, meilleur temps : le plus petit {r}')
    # mode test : rien
    r=ev("()=>{const a=JSON.stringify([Store.stat,Store.ach]);G.test=true;rtStart(true,8,null,0);fin();rtPause();fin();rtBoss();rtBossDone();fin();rtBonFait(5);return[G.test,JSON.stringify([Store.stat,Store.ach])===a]}");check(r==[True,True],f'mode test : rien ne compte {r}')
    ev("rtRestore();G.mode='play'")
    # récompenses
    prep="T.newGame(4);G.test=true;G.mode='play';G.intro=null;G.god=true;G.fxs={};const r=R();r.grid.fill(0);const E=(x,y)=>{const e=mkMonEnemy(19,x,y,5);e.hp=e.max=9999;e.para=99;return e};r.enemies=[E(CX+100,CY)];r.cleared=false;P.x=CX-40;P.y=CY;P.ax=1;P.ay=0;const e=r.enemies[0];G.pb=[];G.eb=[];const m=act();"
    r=ev("()=>{"+prep+"r.enemies.push(E(CX,CY-110),E(CX,CY+110));m.ab=[CTR.nuee];m.cds=[0,0];useAbility(0);pas(.5);draw();const n=G.pb.filter(b=>b.crow).length;pas(1.6);return[n>0,r.enemies.map(x=>x.hp<9999)]}");check(r==[True,[True]*3],f'Nuée d’ombres : tous touchés {r}')
    ev("()=>{"+prep+"m.ab=[CTR.nuee];m.cds=[0,0];useAbility(0);pas(.3)}");ev("G.mode='pause0';draw()");
    r=ev("()=>{"+prep+"m.ab=[CTR.tourl];m.cds=[0,0];useAbility(0);const x=G.fxs.tourl.x;P.x-=80;pas(2);const h=9999-e.hp;pas(7);return[h>0,x===CX-40,!G.fxs.tourl]}");check(r==[True]*3,f'Tourelle : reste sur place, tire, disparaît {r}')
    r=ev("()=>{"+prep+"m.ab=[CTR.souvn];m.cds=[0,0];useAbility(0);const vide=m.cds[0];G.team.push(makeMon(168,9));const q=G.team[1];q.ab=['tenebres:1'];q.cds=[0,0];G.act=1;useAbility(0);G.act=0;m.cds=[0,0];const h=e.hp;P.x=e.x-40;useAbility(0);pas(.4);return[vide<=1,q.lastAb.id,m.ab[0]===CTR.souvn,m.cds[0]>5,e.hp<h,m.held]}");check(r==[True,'tenebres:1',True,True,True,None],f'Souvenir : relance la capacité d’une autre {r}')
    r=ev("()=>{"+prep+"r.enemies=[E(CX-40+120,CY-150)];m.pas=[TIRS_R.os];P.ay=0;for(let k=0;k<4;k++){m.fcd=0;fire();pas(.05)}pas(.1);while(G.osTr.size)rtTirUpd(0),pas(.02),G.osT=0;G.osT=0;const n=(G.os||[]).length;const b=E(P.x+90,P.y);r.enemies=[b];pas(.33);const v=G.pb.filter(x=>x.osR).length;pas(.7);return[n>=4,v===n,b.hp<9999,(G.os||[]).length]}");check(r==[True,True,True,0],f'Tir d’os : plantés, puis rappelés à travers l’ennemi {r}')
    r=ev("()=>{"+prep+"m.pas=[TIRS_R.lune];e.y=P.y+22+e.r*.4+4;e.x=P.x+90;fire();const b=G.pb.find(x=>x.lune);let h=0;for(let i=0;i<60;i++){update(1/60);if(b.lune.h.size)h=1}return[!!b,h]}");check(r==[True,1],f'Tir des deux lunes : elles touchent à côté du tir {r}')
    r=ev("()=>{"+prep+"const k=()=>{const b=ownMult(e);return b};const o=[],B=k();m.held='lanterne';o.push(k()/B);e.hp=100;o.push(k()/B);e.hp=9999;m.held='verre';G.vCut=false;o.push(k()/B);G.god=false;m.hp=m.max=20;P.inv=0;let z=0;while(!G.vCut&&z++<50){P.inv=0;hurt('normal',1)}o.push(k()/B);m.held='eclat';G.roomKills=4;o.push(k()/B);G.roomKills=50;o.push(k()/B);m.held=null;G.rel=['dentG'];o.push(k()/B);o.push(ownMult({kind:'geant',boss:true,hp:1,max:1})/B);return o.map(x=>+x.toFixed(2))}");check(r==[1.15,1,1.3,1,1.12,1.3,.9,1.4],f'Lanterne, Verre, Éclat, Dent {r}')
    r=ev("()=>{"+prep+"G.pb=[];fire();const a=G.pb[0].r;G.pb=[];const d=PS().dmg;G.rel=['coeurG'];fire();const b=G.pb[0].r;pas(.02);const c=P.r;const x=PS().dmg/d;G.rel=[];pas(.02);return[b/a,c,P.r,+x.toFixed(2)]}");check(r==[2,20,16,1.3],f'Cœur de géant {r}')
    r=ev("()=>{"+prep+"const x0=PS().xp;G.charms=['cupuleD'];m.held='carnet';const s=G.balls.super;const x=[PS().xp/x0,PS().cap];nextFloor();return[G.balls.super-s,...x]}");check(r==[1,1.25,1.1],f'Cupule du dresseur, Carnet de route {r}')
    if S:
        ev("()=>{"+prep+"r.enemies.push(E(CX,CY-110),E(CX,CY+110));m.ab=[CTR.tourl,CTR.nuee];m.cds=[0,0];useAbility(0);P.x-=70;P.y+=40;pas(.5);useAbility(1);pas(.35);G.os=[[60,60],[90,70],[120,50]].map(([a,b])=>({x:P.x+a,y:P.y+b,a:a,l:8,d:1}));G.osT=-99;m.pas=[TIRS_R.lune];fire();pas(.12);window.UPD0=update;update=()=>{}}");shot('jeu');ev("update=UPD0;0")
        ev("G.rel=['coeurG'];0");shot('gros');ev("G.rel=[];0")
        ev("G.mode='test';tstTab=TST_TABS.indexOf('Route 2')");shot('test')
        ev("()=>{const r=R();r.pick=[];G.mode='play';G.intro=null;r.enemies=[];['dentG','coeurG'].forEach((k,i)=>r.pick.push({x:CX-90+i*180,y:CY-60,k:'rel',id:k,ped:true,t0:0}));['lanterne','cupuleD','verre','eclat','carnet'].forEach((k,i)=>r.pick.push({x:CX-240+i*120,y:CY+70,k:'charm',id:k,ped:true}))}");shot('objets')
        ev("for(const a of ACH.filter(a=>a.cat==='route').slice(0,8))Store.ach[a.id]=true;for(const a of ACH.filter(a=>a.cat==='route').slice(8))delete Store.ach[a.id];G={mode:'ach',achTab:5,achSel:0,msel:0};achSetTab(5)");shot('succes');ev("achZoomOpen(ACH.findIndex(a=>a.id==='r2fin'))");shot('zoom')
    ev("G={mode:'stats'}");shot('stats1');pg.keyboard.press('ArrowRight');check(ev("G.stPg")==1,'→ : page de la route');ev("Store.stat['gt:gloutombre']=3");shot('stats2')
    pg.keyboard.press('Escape');check(ev("G.mode")=='slotmenu','Échap : retour')
    ev("()=>{Store.owner=false;Store.creator=false;eraseSlot(1);G={mode:'stats'}}");pg.wait_for_timeout(100);check(not ev("stR2On()"),'sauvegarde vide : une seule page')
    lg=ev('LG');check(errs==[] and lg==[],f'aucune erreur {errs[:3]} {lg[:3]}');b.close()
sys.exit(0 if ok else 1)
