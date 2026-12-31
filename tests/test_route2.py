# Route 2, sept premières couches (mode test) : salles, dix vagues, pauses, boss, vague bonus, capture, sortie, défaite, retour
import sys
from playwright.sync_api import sync_playwright
ok=True;SH=len(sys.argv)>1
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type in('error','warning') and 'ERR_' not in m.text and 'Failed to load' not in m.text and 'willRead' not in m.text else None);pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    ev=pg.evaluate;w=pg.wait_for_timeout
    def pose():pg.wait_for_function("G.mode==='play'&&!G.desc",timeout=40000);w(150)  # fin de la descente, même sur une machine lente
    def shot(n):
        w(120)
        if SH:pg.locator('#game').screenshot(path=f'/tmp/r2_{n}.png')
    ev("""()=>{window.ACHV_OFF=true;window.LG=[];const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.message||e));o(a,e)};T.newGame(4);G.mode='play';G.intro=null;saveRun();window.K0=[G.floor,G.cur,act().lvl,G.team.length,act().hp];window.S0=JSON.stringify(Store.runs[Store.slot]);
     window.pas=s=>{for(let i=0;i<s*60;i++){if(G.mode!=='play')break;update(1/60)}};window.tue=()=>{if(G.rt&&G.rt.ph==='commun'&&R().wild){window.VUC=[G.rt.w,R().wild.id===G.rt.com,sp(R().wild.id).tier,sp(R().wild.id).stage,R().enemies.filter(e=>e.hp>0).length,R().cleared,dist(R().wild.x,R().wild.y,CX,CY)>100,G.mode];G.enc=null;G.mode='play';R().wild=null}for(const e of[...R().enemies])if(!e.dead)killEnemy(e);R().enemies=R().enemies.filter(e=>!e.dead)};window.frappe=()=>{P.x=CX;P.y=CY+150;pas(1.5);P.y=CY+44;pas(.05)}}""")
    pg.keyboard.press('F9');w(80);ev("tstTab=TST_TABS.indexOf('Boss');for(const l of['Montée au Nv 5','▶ Route 2 · 1'])(b=>tstClick({x:b.x+5,y:b.y+5}))(tstFind(l))");shot('menu');pg.keyboard.press('Escape');w(300)
    r=ev("[rtOn(),R().type,R().sz,G.team.length,G.team.every(m=>m.lvl===5),coucheNom(G.floor),biomeOf(G.floor),R().cleared,Object.keys(G.rooms).length,G.rt.ph]");check(r==[True,'vague','big',3,True,'Forêt de nuit','foret',True,4,'attente'],f'la route commence {r}');shot('debut')
    r=ev("""()=>{const L=[],o=roomIcon,m=drawMinimap;const vu=()=>{L.length=0;roomIcon=(r,...a)=>{L.push(r.rk||r.type);o(r,...a)};draw();roomIcon=o;return[...new Set(L)].sort().join()};window.VU=vu;return vu()}""");ev("enter('-1,0',[-1,0])");w(1200);r=[r,ev('VU()')];ev("enter('0,0',[1,0])");w(1200);check(r==['charm,ct,shop,vague']*2,f'mini-carte : les quatre salles, dès l’arrivée et depuis la boutique {r}')
    # petites salles
    r=ev("""()=>{const o=[];enter('-1,0',[-1,0]);draw();o.push(R().type,R().items.length>8);enter('0,0',[1,0]);enter('1,0',[1,0]);draw();o.push(R().pick.map(p=>p.k).join());enter('0,0',[-1,0]);G.pkeys=0;o.push(doorOK(G.rooms['0,1']));G.pkeys=1;o.push(doorOK(G.rooms['0,1']));enter('0,1',[0,1]);draw();o.push(R().pick.map(p=>p.k).join());enter('0,0',[0,-1]);return o}""");check(r==['shop',True,'charm',False,True,'ct'],f'boutique, breloque libre, CT à Passe-partout {r}')
    if SH:
        for k,d in(('-1,0','boutique'),('1,0','breloque'),('0,1','ct')):ev(f"enter('{k}',null);G.msgs=[]");shot(d)
        ev("enter('0,0',null);P.y=CY+160;updCam(true)")
    # vagues
    ev("G.god=true;frappe()");check(ev("G.rt.ph==='vague'&&G.rt.w===1&&!R().cleared&&G.rt.q.length===6"),'toucher le cristal : vague 1, six ennemis, portes fermées');w(900);shot('annonce')
    r=ev("()=>{pas(1.3);const a=rtAlive();pas(3.6);return[a,rtAlive()]}");check(r[0]in(2,3) and r[1]>=r[0]+1,f'deux groupes de trois {r}');shot('vague1')
    r=ev("()=>{pas(8);const a=G.rt.w;pas(3);return[a,G.rt.w,G.rt.q.length+rtAlive()]}");check(r[0]==1 and r[1]==2 and 9<=r[2]<=12,f'pas finie en 15 s : la vague 2 arrive quand même {r}')
    r=ev("()=>{let mx=0;for(let i=0;i<40;i++){pas(1);mx=Math.max(mx,rtAlive()+G.rt.q.length)}return[G.rt.w,mx]}");check(r[0]<=3 and r[1]<=20,f'jamais plus de 20 à la fois {r}');shot('foule')
    r=ev("""()=>{const P0=[];let n=0;for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);tue()}P0.push(G.rt.w,G.rt.ph,R().cleared);return P0}""");check(r==[3,'pause',True],f'pause après la vague 3, portes ouvertes {r}');w(200);shot('pause')
    r=ev('VUC');check(r[:4]==[3,True,'commun',1] and r[4]==0 and not r[5] and r[6] and r[7]=='encounter',f'avant la pause : une créature commune, seule, à capturer {r}')
    r=ev("""()=>{const L=[];for(let k=0;k<3;k++){G.mode='play';G.evoQ=[];frappe();for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);tue()}L.push(G.rt.w)}return L}""");check(r==[6,9,10],f'pauses après 6, 9 et 10 {r}')
    r=ev("[G.team.map(m=>m.lvl),G.coins,G.rt.kills,R().pick.filter(p=>p.k==='coin').length]");print('     ',r);check(r[2]==82,'quatre-vingt-deux ennemis')
    # boss
    w(1100);ev("G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];frappe()");check(ev("G.rt.ph==='boss'&&gtOn()&&G.geant.id===G.rt.boss&&R().enemies.length===1&&R().enemies[0].kind==='geant'"),'le cristal se brise : un géant');r=ev('VU()');check(r=='charm,ct,shop,vague',f'mini-carte visible aussi pendant le boss {r}');w(3000);shot('boss_arrivee');w(2000);check(ev("G.geant.ph")=='fight','le combat commence');shot('boss')
    ev("killEnemy(R().enemies[0]);window.X0=act().lvl+act().xp/100");r=ev("()=>{pas(5);return[G.geant,G.rt.ph,G.rt.exit,R().cleared,rtOn()]}");check(r==[None,'bonus?',True,True,True],f'vaincu : la porte s’ouvre, vague bonus proposée {r}');w(150);shot('bonus_choix')
    # bonus
    ev("frappe()");check(ev("G.rt.ph==='bonus?'&&G.rt.warn===1"),'premier contact : un rappel');ev("frappe()");check(ev("G.rt.ph==='bonus'&&!R().cleared&&G.rt.q.length===12"),'second contact : vague bonus')
    r=ev("()=>{for(let i=0;i<200&&G.rt.ph==='bonus';i++){if(G.mode==='evolve'){G.evo=null;G.evoQ=[];G.mode='play'}pas(.25);tue()}return[G.rt.ph,!!R().wild&&R().wild.id===G.rt.bonus,G.mode]}");check(r==['capture',True,'encounter'],f'réussie : la créature sauvage vient {r}')
    r=ev("()=>{G.enc=null;G.mode='play';const n=G.team.length;finishCap(R());pas(.2);return[G.team.length-n,G.rt.ph,R().cleared]}");check(r==[1,'fini',True],f'capture {r}')
    # deuxième couche : le Cœur de la forêt
    ev("G.ice=[{i:123,l:9,t:9}]")  # glace posée en partant : ne doit pas gêner l'arrivée
    ev("window.B1=G.rt.boss;window.N1=[G.team.length,G.coins,G.rt.kills];act().hp=Math.min(act().hp,2);G.evo=null;G.evoQ=[];G.mode='play';P.x=CX;P.y=IY0+P.r;pas(.05)");shot('c2_noir');w(1300)
    r=ev("[rtOn(),G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),G.rt.boss!==B1,G.team.length===N1[0],G.coins===N1[1],act().hp<=4,P.y>CY,G.floor]");check(r==[True,1,'attente',0,'Cœur de la forêt','route2:bgd','-1,0 -2,0 0,0 1,0',True,True,True,True,True,3],f'la porte du haut mène à la couche 2, l’équipe garde ses blessures, autre géant {r}');shot('c2_titre');w(1700);ev("G.msgs=[]");shot('c2_debut')
    check(ev('VU()')=='charm,ct,shop,vague','couche 2 : les quatre salles sur la carte')
    r=ev("()=>{const o=[];enter('1,0',[1,0]);draw();o.push(R().type,FORMODE);enter('0,0',[-1,0]);enter('-1,0',[-1,0]);draw();o.push(R().pick.map(p=>p.k).join(),FORMODE);G.pkeys=0;o.push(doorOK(G.rooms['-2,0']));G.pkeys=1;o.push(doorOK(G.rooms['-2,0']));enter('-2,0',[-1,0]);draw();o.push(R().pick.map(p=>p.k).join(),FORMODE);enter('-1,0',[1,0]);enter('0,0',[1,0]);return o}");check(r==['shop','route2:g','charm','route2:gd',False,True,'ct','route2:d'],f'boutique à droite, breloque à gauche, CT derrière {r}')
    if SH:
        for k,d in(('1,0','c2_boutique'),('-1,0','c2_breloque'),('-2,0','c2_ct')):ev(f"enter('{k}',null);G.msgs=[]");shot(d)
        ev("enter('0,0',null)")
        for n,x,y in(('hg',0,0),('hd',2000,0),('bg',0,2000),('bd',2000,2000)):ev(f"P.x=clamp({x},IX0+60,IX1-60);P.y=clamp({y},IY0+60,IY1-60);updCam(true);G.msgs=[]");shot('c2_'+n)
        ev("P.x=CX;P.y=CY+150;updCam(true)")
    ev("G.team.forEach(m=>{m.ko=false;m.hp=m.max})");k0=ev("G.rt.kills");w(200)
    ev("frappe()");check(ev("G.rt.w===1&&G.rt.q.length===7"),'couche 2, vague 1 : sept ennemis');ev("pas(6)");shot('c2_vague')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){if(k){G.mode='play';G.evoQ=[];frappe()}for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add(['tenebres','spectre','psy'].concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T]]}");check(r[0]==10 and r[1] in([True],[]),f'dix vagues, types de la couche {r}');r=ev("G.rt.kills")-k0;check(r==21+27+40,f'quatre-vingt-huit ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'second géant');shot('c2_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    # troisième couche : le gouffre, puis la Forge abandonnée
    ev("window.B2=[...new Set([B1,G.rt.boss])];G.evoQ=[];G.evo=null;G.mode='play';G.team.forEach(m=>{m.evoHold=true});P.x=CX;P.y=IY0+P.r;pas(.1)");check(ev("G.rt.i===1&&G.mode==='play'&&G.rt.exit"),'couche 2 : rien en haut, c’est le gouffre');shot('c3_gouffre')
    ev("R().cleared=false;P.x=RTT.x;P.y=RTT.y;pas(.1)");check(ev("G.mode==='play'"),'gouffre fermé tant que la salle n’est pas libre');ev("R().cleared=true;P.x=RTT.x;P.y=RTT.y;pas(.1)");check(ev("G.mode==='descend'&&G.desc.rt"),'on se laisse glisser');w(2600);shot('c3_chute');pose()
    r=ev("[rtOn(),G.mode,G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),biomeOf(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),!B2.includes(G.rt.boss),G.floor,G.leg]");check(r==[True,'play',2,'attente',0,'Forge abandonnée','forge','forge:hbgd','-1,0 0,0 0,1 1,0',True,4,None],f'la Forge, encore un autre géant {r}');ev("G.msgs=[]");shot('c3_debut')
    check(ev('VU()')=='charm,ct,shop,vague','couche 3 : les quatre salles sur la carte')
    r=ev("()=>{const o=[];for(const[k,d]of[['0,1',[0,1]],['1,0',[1,0]],['-1,0',[-1,0]]]){enter(k,d);draw();o.push(R().rk||R().type,FORMODE);enter('0,0',null)}return o}");check(r==['shop','forge:h','charm','forge:g','ct','forge:d'],f'boutique en bas, breloque à droite, CT à gauche {r}')
    r=ev("()=>{let m=0,z=0,n=0;for(let k=0;k<300;k++){const w=1+k%10,ids=rtSpecies(w);G.rt.q=[];rtGroup(ids,4,k%4,0,w);const a=G.rt.q.filter(q=>rtAc(q.id)).length;m=Math.max(m,a);n+=a;if(rtAc(ids[0]))z++}G.rt.q=[];return[m,z,n>40]}");check(r==[1,0,True],f'jamais de mur de boucliers : un Acier au plus par groupe {r}')
    k0=ev("G.rt.kills")
    ev("frappe()");check(ev("G.rt.w===1&&G.rt.q.length===6"),'couche 3, vague 1 : six ennemis');ev("pas(5)");shot('c3_vague')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){if(k){G.mode='play';G.evoQ=[];frappe()}for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add((rtL().plus||[]).includes(e.id)||['acier','elec','combat'].concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T]]}");check(r[0]==10 and r[1]==[True],f'dix vagues, types de la Forge {r}');r=ev("G.rt.kills")-k0;check(r==82,f'quatre-vingt-deux ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'troisième géant');shot('c3_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    # quatrième couche : la Fonderie noire
    ev("window.B3=[...B2,G.rt.boss];G.mode='play';G.evoQ=[];G.evo=null;G.team.forEach(m=>{m.evoHold=true});P.x=CX;P.y=IY0+P.r;pas(.05)");w(2900)
    r=ev("[rtOn(),G.mode,G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),!B3.includes(G.rt.boss),G.floor,G.leg]");check(r==[True,'play',3,'attente',0,'Fonderie noire','forge2:bgd','-1,0 0,0 1,0 2,0',True,5,None],f'la Fonderie noire, un quatrième géant {r}')
    check(ev('VU()')=='charm,ct,shop,vague','couche 4 : les quatre salles sur la carte');k0=ev("G.rt.kills")
    r=ev("()=>{const o=[];for(const[k,d]of[['-1,0',[-1,0]],['1,0',[1,0]],['2,0',[1,0]]]){enter(k,d);draw();o.push(R().rk||R().type,FORMODE)}enter('0,0',null);return o}");check(r==['shop','forge2:d','charm','forge2:gd','ct','forge2:g'],f'boutique à gauche, breloque à droite, CT derrière {r}')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){G.mode='play';G.evoQ=[];frappe();for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add(['acier','tenebres','combat'].concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T]]}");check(r[0]==10 and r[1]==[True],f'dix vagues, types de la Fonderie {r}');r=ev("G.rt.kills")-k0;check(r==94,f'quatre-vingt-quatorze ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'quatrième géant');shot('c4_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    # cinquième couche : le Cimetière des dragons
    ev("window.B4=[...B3,G.rt.boss];G.mode='play';G.evoQ=[];G.evo=null;G.team.forEach(m=>{m.evoHold=true});P.x=RTT.x;P.y=RTT.y;pas(.1)");check(ev("G.mode==='descend'&&G.desc.rt"),'gouffre de la Fonderie : on descend');pose()
    r=ev("[rtOn(),G.mode,G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),biomeOf(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),!B4.includes(G.rt.boss),G.floor,G.leg]");check(r==[True,'play',4,'attente',0,'Cimetière des dragons','cimetiere','cim:hbgd','-1,0 0,0 0,1 0,2 1,0',True,6,None],f'le Cimetière des dragons, un cinquième géant {r}')
    check(ev('VU()')=='charm,ct,fusion,shop,vague','couche 5 : les cinq salles sur la carte');k0=ev("G.rt.kills")
    r=ev("()=>{const o=[];for(const[k,d]of[['-1,0',[-1,0]],['0,1',[0,1]],['1,0',[1,0]]]){enter(k,d);draw();o.push(R().rk||R().type,FORMODE);enter('0,0',null)}return o}");check(r==['shop','cim:d','charm','cim:hb','ct','cim:g'],f'boutique à gauche, breloque en bas, CT à droite {r}')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){G.mode='play';G.evoQ=[];frappe();for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add(['dragon','glace','sol'].concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T],RTL[4].nb]}");check(r[0]==10 and r[1]==[True],f'dix vagues, types du Cimetière {r}');n=r[2];r=ev("G.rt.kills")-k0;check(r==3*(n[0]+n[1]+n[2])+n[3],f'compte des ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'cinquième géant');shot('c5_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    # sixième couche : le Grand Ossuaire
    ev("window.B5=[...B4,G.rt.boss];G.mode='play';G.evoQ=[];G.evo=null;G.team.forEach(m=>{m.evoHold=true});P.x=CX;P.y=IY0+P.r;pas(.05)");w(2900)
    r=ev("[rtOn(),G.mode,G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),!B5.includes(G.rt.boss),G.floor,G.leg]");check(r==[True,'play',5,'attente',0,'Grand Ossuaire','cim2:bgd','-1,0 0,0 1,0 2,0',True,7,None],f'le Grand Ossuaire, un sixième géant {r}')
    check(ev('VU()')=='charm,ct,shop,vague','couche 6 : les quatre salles sur la carte');k0=ev("G.rt.kills")
    r=ev("()=>{const o=[];for(const[k,d]of[['1,0',[1,0]],['2,0',[1,0]],['-1,0',[-1,0]]]){enter(k,d);draw();o.push(R().rk||R().type,FORMODE)}enter('0,0',null);return o}");check(r==['charm','cim2:gd','shop','cim2:g','ct','cim2:d'],f'breloque à droite, boutique derrière, CT à gauche {r}')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){G.mode='play';G.evoQ=[];frappe();for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add(rtL().ty.concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T],rtL().nb]}");check(r[0]==10 and r[1]==[True],f'dix vagues, types de l’Ossuaire {r}');n=r[2];r=ev("G.rt.kills")-k0;check(r==3*(n[0]+n[1]+n[2])+n[3],f'compte des ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'sixième géant');shot('c6_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    # septième couche : le Seuil de la source
    ev("window.B6=[...B5,G.rt.boss];G.mode='play';G.evoQ=[];G.evo=null;G.team.forEach(m=>{m.evoHold=true});P.x=RTT.x;P.y=RTT.y;pas(.1)");check(ev("G.mode==='descend'&&G.desc.rt"),'gouffre de l’Ossuaire : on descend');pose()
    r=ev("[rtOn(),G.mode,G.rt.i,G.rt.ph,G.rt.w,coucheNom(G.floor),biomeOf(G.floor),FORMODE,Object.keys(G.rooms).sort().join(' '),!B6.includes(G.rt.boss),new Set(G.rt.bosses).size,G.floor,G.leg]");check(r==[True,'play',6,'attente',0,'Seuil de la source','seuil','seuil:hbgd','-1,0 0,0 0,1 1,0',True,10,8,None],f'le Seuil de la source, un septième géant {r}')
    check(ev('VU()')=='charm,ct,shop,vague','couche 7 : les quatre salles sur la carte');k0=ev("G.rt.kills")
    r=ev("()=>{const o=[];for(const[k,d]of[['1,0',[1,0]],['0,1',[0,1]],['-1,0',[-1,0]]]){enter(k,d);draw();o.push(R().rk||R().type,FORMODE);enter('0,0',null)}return o}");check(r==['shop','seuil:g','charm','seuil:h','ct','seuil:d'],f'boutique à droite, breloque en bas, CT à gauche {r}')
    r=ev("()=>{const T=new Set();for(let k=0;k<4;k++){G.mode='play';G.evoQ=[];frappe();for(let i=0;i<4000&&G.rt.ph!=='pause';i++){pas(.25);for(const e of R().enemies)if(e.id)T.add(rtL().ty.concat(e.id<=151?rtL().inv:[]).some(t=>hasT(sp(e.id),t)));tue()}}return[G.rt.w,[...T],rtL().nb]}");check(r[0]==10 and r[1]==[True],f'dix vagues, types du Seuil {r}');n=r[2];r=ev("G.rt.kills")-k0;check(r==3*(n[0]+n[1]+n[2])+n[3],f'compte des ennemis {r}')
    ev("()=>{G.team.forEach(m=>m.evoHold=true);G.mode='play';G.evo=null;G.evoQ=[];pas(1.5);frappe();pas(6)}");check(ev("gtOn()&&G.geant.id===G.rt.boss"),'septième géant');shot('c7_boss');ev("killEnemy(R().enemies[0]);pas(5)")
    ev("G.mode='play';G.evoQ=[];G.evo=null;P.x=CX;P.y=IY0+P.r;pas(.05)");w(2900);r=ev("[rtOn(),G.rt.i,G.rt.ph,coucheNom(G.floor),G.floor,Object.keys(G.rooms).length]");check(r==[True,7,'per0','La Source',8,2],f'sortie du Seuil : la Source {r} (la suite : test_perdu.py)')
    ev("rtEnd(true)");w(700);shot('fin')
    # recommencer puis défaite
    pg.keyboard.press('Enter');w(200);check(ev("rtOn()&&G.rt.w===0&&G.team.length===3&&act().lvl===5&&G.mode==='play'"),'recommencer : équipe et niveaux du départ')
    ev("()=>{frappe();G.god=false;G.team.forEach(m=>{m.hp=.5});for(let i=0;i<60&&G.mode==='play';i++){P.inv=0;hurt(null,9)}draw()}");w(700);check(ev("G.mode==='rtfin'&&!G.rt.win"),'toute l’équipe K.O. : défaite');shot('defaite')
    pg.keyboard.press('Escape');w(200);r=ev("[!G.rt,G.mode,JSON.stringify([G.floor,G.cur,act().lvl,G.team.length,act().hp])===JSON.stringify(K0)]");check(r==[True,'play',True],f'retour au donjon tel quel {r}')
    r=ev("(()=>{const a=JSON.parse(S0),b=Store.runs[Store.slot];return a.floor===b.floor&&a.team.length===b.team.length&&a.coins===b.coins})()");check(r,'la sauvegarde n’a pas bougé')
    # invités de la génération 1
    r=ev("()=>{const o=[];for(let de=0;de<RTL.length-1;de++){rtStart(true,5,null,de);let n=0,g=0,bad=0;const E=new Set();for(let k=0;k<400;k++){G.rt.q=[];G.rt.w=k%10;rtWave();const q=G.rt.q;n+=q.length;const v=q.filter(x=>x.id<=151);g+=v.length;for(const x of v){E.add(x.id);if(isMythe(sp(x.id))||rtAc(x.id)||sp(x.id).stage>2)bad++}if(new Set(v.map(x=>x.id)).size>1||v.length*3>q.length+3)bad++}G.rt.q=[];o.push([Math.round(g/n*100),E.size,bad]);rtRestore()}return o}")
    check(all(8<=a<=20 and b>=6 and c==0 for a,b,c in r),f'génération 1 plus rare dans chaque couche : part en %, espèces, défauts {r}')
    # chaque boss peut servir ici ; arène du mode test toujours bonne
    r=ev("""()=>{const bad=[];for(let de=0;de<RTL.length-1;de++)for(const id in GTD){rtStart(true,5,null,de);G.rt.boss=id;G.god=true;G.rt.w=10;G.rt.ph='pause';rtBoss();pas(6);draw();if(!gtOn()||G.geant.ph!=='fight')bad.push(id);killEnemy(R().enemies[0]);pas(5);draw();if(G.rt.ph!=='bonus?')bad.push(id+' fin');rtRestore()}gtEnter('gloutombre');draw();if(FORMODE!=='geant')bad.push('arène');gtLeave();return bad}""");check(r==[],f'les dix géants marchent sur toutes les couches {r}')
    check(ev('LG')==[] and not errs,'aucune erreur '+str(ev('LG')[:3])+str(errs[:3]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
