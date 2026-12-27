# Or et Cupules par couche, starter Feu, boss final, onglet Pouvoirs, types au remplacement, bestiaire dans la pause
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""(()=>{window.raf0=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;window.sim=(f,N)=>{let or=0,cup=0;for(let i=0;i<N;i++){T.newGame(16);G.intro=null;G.mode='play';G.floor=f-1;nextFloor();for(const r of Object.values(G.rooms)){if(!['combat','boss'].includes(r.type))continue;G.cur=r.gx+','+r.gy;if(!r.init)initRoom(r);G.mode='play';if(r.type==='boss'){startBoss(r);for(const e of[...r.enemies])if(e.kind!=='trainer')killEnemy(e);bossEnd(r,true)}else for(const e of[...r.enemies])killEnemy(e);for(const p of r.pick||[]){or+=p.k==='coin'?1:p.k==='coin5'?5:0;cup+=p.k==='ball'||p.k==='superball'?1:0}}}return[or/N,cup/N]}})();0""")
    for f,lo,hi in((1,9,20),(5,20,37),(8,16,33)):
        o,c=ev(f"sim({f},40)");prix=18+2*f;check(lo<=o<=hi and o<prix*1.35,f'couche {f} : {o:.1f} pièces pour une breloque à {prix}');check(1.2<=c<=4.8,f'couche {f} : {c:.1f} Cupules')
    r=ev("""(()=>{const D=id=>{const s=sp(id).st;return monDmg({...makeMon(id,1),pas:[],held:null})*(s.shot==='duo'?2:1)/s.rate};return[D(4)/((D(1)+D(7))/2),D(6)/((D(3)+D(9))/2)]})()""");check(all(1.1<x<1.6 for x in r),f'starter Feu : {r[0]:.2f} puis {r[1]:.2f} fois les deux autres')
    check(ev("(()=>{for(let i=0;i<400;i++){const L=finalPool();if(L.length!==6||L.some(i=>isMythe(sp(i))||EVO[i].stage<EVO[i].len)||new Set(L.map(i=>sp(i).type)).size!==6)return false}return true})()"),'boss final : six créatures à leur dernière évolution, six types, aucun légendaire')
    r=ev("(()=>{T.newGame(16);G.intro=null;G.mode='play';G.floor=9;const r=R();r.type='final';r.enemies=[{kind:'trainer',x:CX,y:CY,hp:9,max:9}];r.boss={ph:'mons',final:true,bk:'chef'};r.fin={ph:'waves',w:5,next:0,ids:[3,6,9,12,15,145]};finUpd(r,.01);const e=r.enemies.find(e=>e.kind==='mon');return[isMythe(sp(e.id)),r.fin.ids.length]})()");check(r==[False,6],f'une partie déjà commencée n’envoie plus de légendaire {r}')
    # onglet Pouvoirs
    r=ev("""(()=>{T.newGame(16);G.intro=null;G.mode='play';G.team=[makeMon(152,20)];const m=act();m.offers=[];m.pts=0;m.pas=['P:feu:0','P:elec:0','P:feu:1','P:elec:1','P:normal:0','P:vol:0','T:feu:0','T:elec:0','T:elec:2','T:feu:9','T:normal:0'];m.held='croc';openMenu();G.menuTab='stats';draw();const c={x:PVB.x+9,y:PVB.y+9};return[MTABS.map(t=>t[0]).slice(0,3).join(),pouvSum(m),pouvList(m)[1].l.length,pouvList(m)[1].l[0].pas===FTIR.rocket,c]})()""");check(r[:4]==['stats,pouv,carac','5 tirs · 6 passifs',5,True],f'onglet Pouvoirs : tous les tirs, celui de fusion d’abord {r[:4]}')
    bx=pg.locator('#game').bounding_box();pg.mouse.click(bx['x']+r[4]['x']*bx['width']/960,bx['y']+r[4]['y']*bx['height']/640);check(ev("G.menuTab")=='pouv','le bouton de la fiche ouvre l’onglet')
    ev("draw()");m0=ev("G.pvMax");pg.keyboard.press('ArrowDown');s1=ev("G.pvS");pg.mouse.wheel(0,100);pg.wait_for_timeout(80);s2=ev("G.pvS");check(m0>0 and 0<s1<=s2<=m0,f'il défile au clavier et à la molette {[m0,s1,s2]}')
    ev("(()=>{for(const id of [...FTIRS,...Object.keys(TIRX),...TK.map(t=>'P:'+t+':0')]){act().pas=[id];draw()}act().pas=[];act().held=null;draw();closeMenu()})()")
    # remplacement
    ev("G.team=[1,4,7,152].map(i=>makeMon(i,9));G.pending=makeMon(154,9);G.mode='release';window.vus=[];const bo=badge;badge=function(x,y,k,f,z){vus.push(k);return bo(x,y,k,f,z)};drawRelease();badge=bo;0");check(ev("vus.join()===[...G.team,G.pending].flatMap(m=>[sp(m.id).type,sp(m.id).type2]).filter(Boolean).join()"),'remplacement : les types des cinq créatures sont affichés')
    # pause
    r=ev("(()=>{G.team.length=1;G.mode='pause';G.msel=0;draw();const it=MENUS.pause();const c=LI(it.length-1,'pause');return[it.map(i=>i.t).join(),c.y+c.h<560]})()");check(r==['Reprendre,Bestiaire,Encyclopédie,Succès,Options,Guide,Menu principal',True],f'menu pause {r}')
    ev("MENUS.pause()[1].a()");check(ev("!$('savePanel').hidden&&!$('dex').hidden&&getComputedStyle($('exp')).display==='none'&&getComputedStyle($('imp')).display==='none'"),'la pause ouvre le bestiaire, sans import ni export')
    ev("Store.caught[1]=true;openEd(1)");check(not ev("!!$('edModB')"),'en partie, pas de modification du dessin');pg.keyboard.press('Escape');pg.keyboard.press('Escape');check(ev("[G.mode,$('savePanel').hidden,!!G.team]")==['pause',True,True],'Échap ramène à la pause, la partie est toujours là')
    ev("MENUS.pause()[2].a()");check(ev("!$('encyclo').hidden"),'et l’encyclopédie');pg.keyboard.press('Escape');ev("G={mode:'slotmenu',msel:0};openPanel('dex');openEd(1)");check(ev("!!$('edModB')&&getComputedStyle($('exp')).display!=='none'"),'depuis le menu de la sauvegarde, tout reste modifiable')
    r=ev("""(()=>{const go=(id,ty,f)=>{const S=new Set();for(let i=0;i<60;i++){T.newGame(id);G.intro=null;G.mode='play';G.floor=f;const m=act();m.lvl=99;m.max=m.hp=50;P.inv=0;hurt(ty,1);S.add(50-m.hp)}return[...S].join('/')};return[go(4,'feu',1),go(4,'feu',4),go(4,'feu',7),go(4,'normal',4),go(4,'eau',4),go(92,'normal',4)]})()""");check(r==['0.5','1','1.5','2','3','0'],f'coup résisté : toujours la moitié {r}')
    r=ev("""(()=>{T.newGame(4);G.intro=null;G.mode='play';const m=act();m.hp=m.max-.5;healAct(1);const a=m.hp===m.max;m.hp=.5;P.inv=0;saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));const b=s.team[0].hp;hurt('feu',1);return[a,b,m.ko,m.hp,pvTxt(3.5),pvTxt(4)]})()""");check(r==[True,.5,True,0,'3,5','4'],f'demi-PV : soin, sauvegarde, K.O., affichage {r}')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nÉQUILIBRE :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
