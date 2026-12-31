# Sauvegarde pendant la route 2 : vraie page rechargée à chaque moment calme, combat, défaite, abandon, données abîmées
import sys
from playwright.sync_api import sync_playwright
ok=True;SH='s' in sys.argv[1:]
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
AIDE="""()=>{window.LG=[];const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.stack||e).slice(0,300));o(a,e)};
 window.libre=()=>{if(G.mode==='evolve'){G.evo=null;G.evoQ=[];G.mode='play'}};window.pas=s=>{for(let i=0;i<s*60;i++){libre();if(G.mode!=='play')break;update(1/60)}};
 window.tue=()=>{if(G.rt&&G.rt.ph==='commun'&&R().wild){window.VUC=[G.rt.w,R().wild.id===G.rt.com,sp(R().wild.id).tier,sp(R().wild.id).stage,R().enemies.filter(e=>e.hp>0).length,R().cleared,dist(R().wild.x,R().wild.y,CX,CY)>100,G.mode];G.enc=null;G.mode='play';R().wild=null}for(const e of [...R().enemies])if(e.hp>0){e.hp=0;killEnemy(e)}R().enemies=[]};
 window.frappe=()=>{P.x=CX;P.y=CY+190;pas(1.6);const F=G.rt;F.off=1;F.cd=0;P.x=CX;P.y=CY+44;pas(.1);P.y=CY+190};
 window.vagues=()=>{G.team.forEach(m=>m.evoHold=true);frappe();for(let i=0;i<4000&&['vague','commun'].includes(G.rt.ph);i++){pas(.25);tue()}pas(1)};
 window.eq=()=>G.team.map(m=>[m.id,m.lvl,m.xp,m.hp,m.max,m.ko,m.held||null]);
 window.etat=()=>JSON.stringify({i:G.rt.i,ph:G.rt.ph,w:G.rt.w,exit:G.rt.exit,bosses:G.rt.bosses,bonus:G.rt.bonus,sh:G.rt.bonusSh,charm:G.rt.charm,ct:G.rt.ct,k:G.rt.kills,floor:G.floor,eq:eq(),coins:G.coins,balls:G.balls,pk:G.pkeys,ch:G.charms,vis:Object.keys(G.rooms).sort().map(k=>[k,!!G.rooms[k].visited,!!G.rooms[k].locked]),pick:(G.rooms['0,0'].pick||[]).filter(p=>!p.dead).map(p=>p.k).sort()})}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=pg.evaluate;w=pg.wait_for_timeout
    pg.goto('file:///tmp/cdt/test.html');w(1000);ev("localStorage.clear()");pg.reload();w(1000);ev(AIDE)
    LG=[]
    def recharge():
        LG.extend(ev('LG'));pg.reload();w(1100);ev(AIDE);ev("()=>{newGame(null,runOf(Store.slot))}");
        r=ev("G.mode");ev("()=>{draw();G.intro=null;G.mode='play';pas(.05);draw()}");return r
    def pareil(nom):
        a=ev('etat()');m=recharge();c=ev('G.rt?etat():"plus de route"');check(a==c and m=='intro',f'{nom} : tout revient après rechargement'+('' if a==c else f'\n   {a}\n   {c}'))
    ev("()=>{T.newGame(4);G.intro=null;G.mode='play';G.coins=17;pas(.2);const m=G.rooms[Object.keys(G.rooms)[1]];saveRun();window.N0=JSON.stringify([G.floor,G.coins,eq(),Object.keys(G.rooms).sort()]);rtStart(true,12,null,0);G.rt.in=0}")
    n0=ev('N0');pareil('arrivée dans la couche')
    check(ev("runLieu(runOf(Store.slot))")=='Route 2 · Forêt de nuit' and 'Forêt de nuit' in ev("MENUS.slotmenu()[0].sub"),'le menu annonce la route')
    if SH:ev("()=>{G={mode:'slots',msel:0}}");w(500);pg.locator('#game').screenshot(path='/tmp/rs_carte.png');recharge();ev("()=>{startIntro('resume')}");w(1500);pg.locator('#game').screenshot(path='/tmp/rs_reprise.png');ev("()=>{G.intro=null;G.mode='play'}")
    # boutique, breloque et CT
    r=ev("""()=>{enter('-1,0',[-1,0]);pas(.1);const S=R(),f=()=>JSON.stringify([R().items.map(i=>[i.k,i.id||0,i.pr||i.price||0,!!i.dead]),barnBaskets(R()).map(b=>b&&b.id||0)]);const it=S.items.find(i=>!i.dead);S.items.splice(S.items.indexOf(it),1);const a=f();enter('0,0',[1,0]);enter('1,0',[1,0]);const c=R().pick[0].id;R().pick=[];enter('0,0',[-1,0]);G.coins=9;saveRun();return[a,c]}""");recharge()
    r2=ev("""()=>{enter('-1,0',[-1,0]);pas(.1);draw();const a=JSON.stringify([R().items.map(i=>[i.k,i.id||0,i.pr||i.price||0,!!i.dead]),barnBaskets(R()).map(b=>b&&b.id||0)]);const st=shopStalls(R()).length;enter('0,0',[1,0]);G.msgs=[];enter('1,0',[1,0]);const n=R().pick.length,m=G.msgs.length;enter('0,0',[-1,0]);return[a,n,m,st,G.coins]}""")
    check(r[0]==r2[0] and r2[1:]==[0,0,3,9],f'étals inchangés, breloque prise une seule fois {r2[1:]}')
    ct=ev("G.rt.ct");r=ev("()=>{G.pkeys=1;const n=G.rooms['0,1'],o=doorOK(n);enter('0,1',[0,1]);const id=R().pick[0].id;enter('0,0',[0,-1]);return[o,id,n.locked,G.pkeys]}");recharge();r2=ev("()=>{const l=G.rooms['0,1'].locked;enter('0,1',[0,1]);const id=R().pick[0].id;enter('0,0',[0,-1]);return[l,id,G.pkeys]}");check(r[1]==ct and r2==[False,ct,0],f'grille ouverte, la même CT attend {r2}')
    # combat : retour à la dernière pause
    a=ev("()=>{saveRun();const a=etat();frappe();pas(5);G.coins+=50;act().hp=1;saveRun();return a}");check(ev("G.rt.ph==='vague'"),'vague en cours');recharge();check(ev('etat()')==a,'en plein combat : on reprend au dernier moment calme, sans rien gagner')
    ev("vagues()");check(ev("[G.rt.ph,G.rt.w].join()")=='pause,3','pause après la vague 3');ev("act().hp=Math.max(1,act().hp-2);saveRun()");pareil('pause')
    ev("vagues()");check(ev("G.rt.w")==6,'on continue à la vague 4, pause après la 6');ev("vagues();vagues()");check(ev("[G.rt.ph,G.rt.w].join()")=='pause,10','vague 10');pareil('avant le géant')
    a=ev('etat()');ev("()=>{pas(1.5);frappe();pas(6)}");check(ev('gtOn()'),'géant');recharge();check(ev('etat()')==a and not ev('gtOn()'),'fermé pendant le géant : on revient juste avant')
    ev("()=>{pas(1.5);frappe();pas(6);const e=R().enemies[0];killEnemy(e);pas(6);libre()}");check(ev("G.rt.ph==='bonus?'&&G.rt.exit"),'géant vaincu');pareil('après le géant')
    a=ev('etat()');ev("()=>{pas(1.2);rtBonus();pas(4)}");recharge();check(ev('etat()')==a,'fermé pendant la vague bonus : elle attend toujours, même créature')
    ev("()=>{rtBonus();for(let i=0;i<200&&G.rt.ph==='bonus';i++){pas(.25);tue()}G.enc=null;G.mode='play';R().wild=null;R().cap=null;G.rt.ph='capture';pas(.2)}");check(ev("G.rt.ph")=='fini','vague bonus finie');pareil('après la vague bonus')
    ev("()=>{P.x=CX;P.y=IY0+P.r;pas(.05)}");check(ev("G.rt.i")==1,'couche 2');pareil('couche suivante')
    # chaque couche
    r=ev("()=>{const o=[];for(let d=0;d<RTL.length;d++){rtRestore();rtStart(true,8,d%2?'passage':null,d);const a=etat();newGame(null,sanitizeRun(JSON.parse(JSON.stringify(runOf(Store.slot)))));G.intro=null;G.mode='play';draw();const c=G.rt&&etat();pas(.2);draw();o.push(a===c&&FORMODE.startsWith(RTL[d].v))}return o}");check(all(r) and len(r)==8,f'les huit couches se rechargent {r}')
    ev("()=>{P.x=CX;P.y=PERY()+110;pas(.1);while(G.mode==='talk'){const T=G.talk;resumePlay();G.talk=null;T.done()}pas(3)}");check(ev("G.rt.ph")=='equipe','dresseur perdu : ses créatures');recharge();check(ev("G.rt.ph")=='per0','fermé pendant ses créatures : on revient avant de lui parler')
    ev("()=>{P.x=CX;P.y=PERY()+110;pas(.1);while(G.mode==='talk'){const T=G.talk;resumePlay();G.talk=null;T.done()}G.god=true;for(let i=0;i<900&&G.rt.ph==='equipe';i++){pas(.05);const e=G.rt.cur;if(e&&e.hp>0){e.hp=0;killEnemy(e)}}pas(.2)}");check(ev("G.rt.ph")=='souffle','répit');pareil('répit avant le dresseur seul')
    r=ev("()=>{draw();P.x=CX;P.y=IY1-60;pas(2);P.x=CX;P.y=PERY()+90;pas(.1);let n=0;while(G.mode==='talk'){const T=G.talk;n++;resumePlay();G.talk=null;T.done()}pas(.3);return[n,G.rt.ph]}");check(r==[2,'seul'],f'le combat final part bien après une reprise {r}')
    # quitter, perdre, finir
    if SH:ev("()=>{G.mode='pause';G.msel=3;G.rtQ=performance.now()}");w(400);pg.locator('#game').screenshot(path='/tmp/rs_pause.png');ev("()=>{G.rtQ=0;G.mode='play'}")
    r=ev("()=>{G.mode='pause';const L=MENUS.pause(),b=L.find(x=>x.t==='Quitter la route 2');b.a();const s=MENUS.pause().find(x=>x.t==='Quitter la route 2'),deux=s.sub,la=!!G.rt;s.a();return[L.length,deux,la,!!G.rt,G.mode,JSON.stringify([G.floor,G.coins,eq(),Object.keys(G.rooms).sort()])]}");check(r[0]==7 and 'perdue' in r[1] and r[2] and not r[3] and r[4]=='play' and r[5]==n0,f'quitter demande confirmation, puis rend la partie normale {r[:5]}')
    recharge();check(ev("JSON.stringify([!!G.rt,G.floor,G.coins,eq(),Object.keys(G.rooms).sort()])")=='[false,'+n0[1:],'et elle y est encore après rechargement');check(ev("!MENUS.pause().some(x=>x.t==='Quitter la route 2')"),'bouton absent hors de la route')
    r=ev("()=>{rtStart(true,5,null,0);frappe();G.team.forEach(m=>{m.hp=.5});for(let i=0;i<80&&G.mode==='play';i++){P.inv=0;hurt(null,9)}draw();draw();return[G.mode,!!runOf(Store.slot).rt]}");check(r==['rtfin',False],f'défaite : plus de reprise possible sur la route {r}');recharge();check(ev("JSON.stringify([!!G.rt,G.floor,G.coins,eq(),Object.keys(G.rooms).sort()])")=='[false,'+n0[1:],'fermé sur l’écran de défaite : partie normale rendue')
    # données abîmées, et autres parties
    r=ev("()=>{rtStart(true,5,null,2);const s=()=>JSON.parse(JSON.stringify(runOf(Store.slot))),o=[];for(const f of[x=>{x.rt.i=99},x=>{x.rt.ph='vague'},x=>{x.rt.bosses=['a']},x=>{x.rt=7},x=>{x.rt.bonus='x'},x=>{x.rt.bosses={length:10}}]){const x=s();f(x);const r=sanitizeRun(x);o.push(!!r&&!r.rt&&r.floor===1)}const y=s();y.rt.rooms='x';const z=sanitizeRun(y);o.push(!!z.rt);const q=s();q.rt.rooms['0,0'].sv={pick:[{k:'charm',id:'nimporte',x:1,y:1},{k:'coin',x:500,y:500}]};o.push(sanitizeRun(q).rt.rooms['0,0'].sv.pick.length===1);const u=s();u.rt.ct=4.95;o.push(!!sanitizeRun(u).rt&&!sanitizeRun(u).rt.ct);return o}");check(all(r),f'sauvegarde abîmée : la partie normale est rendue, jamais perdue {r}')
    r=ev("()=>{T.newGame(1);const a=[!!G.rt,RTB,!!runOf(Store.slot).rt];G.intro=null;G.mode='play';rtStart(false,3,null,0);tstFloor(3);G.mode='play';saveRun();return[...a,!!G.rt,RTB,!!runOf(Store.slot).rt,runOf(Store.slot).floor]}");check(r==[False,None,False,False,None,False,3],f'nouvelle partie ou saut de couche : rien ne traîne {r}')
    t=ev("()=>{rtStart(true,8,null,6);const a=performance.now();for(let i=0;i<20;i++)saveRun();return[(performance.now()-a)/20,JSON.stringify(runOf(Store.slot)).length]}");check(t[0]<25,f'rapide : {t[0]:.1f} ms, {t[1]//1024} Ko')
    LG.extend(ev('LG'));check(LG==[] and not errs,'aucune erreur '+str(LG[:3])+str(errs[:3]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
