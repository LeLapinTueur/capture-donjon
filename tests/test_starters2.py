# Starters de la génération 2 : déblocage par oiseau, écran de choix, succès, trois pouvoirs, sauvegarde
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]+str(e.stack)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate;S='s' in sys.argv[1:]
    shot=lambda n:S and (pg.wait_for_timeout(120),pg.locator('#game').screenshot(path=f'/tmp/st2_{n}.png'))
    ev("window.LG=[];{const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.message||e));o(a,e)}};0")
    check(ev("STARTERS.join()")=='1,4,7,133,74,92,25,66,124,147,158,162,159,165','quatorze personnages')
    ix=lambda i:ev(f"STARTERS.indexOf({i})")
    check(ev("[162,159,165].every(i=>stLocked(STARTERS.indexOf(i)))"),'verrouillés au départ')
    ev("G={mode:'title'};tSel=STARTERS.indexOf(162);tSlide.at=0");shot('verrou')
    r=ev("""()=>{const L=i=>[162,159,165].map(k=>stLocked(STARTERS.indexOf(k))?0:1).join('');const o=[];for(const k of['petaix','oumoark','quazuix']){Store.ach[k]=true;o.push(L())}return o}""");check(r==['100','110','111'],f'un par oiseau : Clapet, Fossette, Pandouce {r}')
    for i,n in((162,'clapet'),(159,'fossette'),(165,'pandouce')):ev(f"tSel=STARTERS.indexOf({i});tSlide.at=0");shot(n)
    ev("G={mode:'ach',achTab:3,achSel:0,msel:0}");ev("achSetTab(3)");shot('succes');check(ev("achTabList('start').length")==28,'28 succès de starters')
    r=ev("""()=>{const bad=[];for(const i of[162,159,165])for(const p of['a_','s_']){const a=ACH.find(x=>x.id===p+i);if(!a||!unlockName(a.u)||unlockName(a.u).includes('?')||!ACH_TIP[a.id])bad.push(p+i)}return bad}""");check(r==[],f'deux succès chacun {r}')
    # partie normale
    r=ev("""()=>{const o=[];for(const i of[162,159,165]){diffPick='hard';T.newGame(i);G.mode='play';G.intro=null;o.push(act().id===i&&!!Store.caught[i]&&!G.test&&G.startId===i);saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));o.push(s.startId===i&&s.team[0].id===i&&!!s.team[0].st0);
      const m=act();m.lvl=7;G.evoQ=[m];startEvo();finishEvo(false);o.push(act().id===i+1);G.evo=null;G.evoQ=[];G.mode='play';G.diff='hard';G.solo=true;defiWin();o.push(!!Store.ach['a_'+i],!!Store.ach['s_'+i],!!Store.shiny[i])}return o}""");check(all(r) and len(r)==18,f'partie, reprise, évolution, succès Aguerrie et solo {r}')
    check(ev("(()=>{TSH[159]=true;T.newGame(159);const r=act().shiny;TSH[159]=false;return r})()"),'version chromatique au choix')
    r=ev("(()=>{const r=R();r.wild=null;r.wsh=true;const q=Math.random;Math.random=()=>0;try{spawnWild(r,160)}finally{Math.random=q}const s=r.wild&&r.wild.sh;r.wild=null;return s})()");check(not r,'jamais chromatique ailleurs')
    # pouvoirs
    prep="G.test=true;G.mode='play';G.intro=null;G.god=true;G.fxs={};G.eb=[];G.pb=[];const r=R();r.grid.fill(0);r.enemies=[mkMonEnemy(16,CX+120,CY,5)];r.cleared=false;P.x=CX-40;P.y=CY;P.ax=1;P.ay=0;const e=r.enemies[0];e.hp=e.max=9999;e.para=99;const pas=s=>{for(let i=0;i<s*60;i++)update(1/60)};"
    r=ev("()=>{T.newGame(159);"+prep+"act().ab=[CTS.ombre];act().cds=[0,0];useAbility(0);const a=!!G.fxs.ombre;pas(1.2);const F=G.fxs.ombre,cote=F.x>e.x;G.eb=[{x:F.x,y:F.y,vx:0,vy:0,l:2,r:5,ty:'normal'}];pas(.05);const av=G.eb.every(b=>b.l<=0);pas(1.5);const h=e.hp;return[a,cote,av,h<9999]}");check(r==[True]*4,f'Double d’ombre : à revers, avale un tir, frappe {r}');ev("draw()");shot('ombre');ev("()=>{G.mode='play';for(let i=0;i<480;i++)update(1/60)}");check(ev("!G.fxs.ombre"),'l’ombre disparaît')
    r=ev("()=>{T.newGame(165);"+prep+"P.x=e.x-60;act().ab=[CTS.moul];act().cds=[0,0];useAbility(0);pas(.4);const h=e.hp;const n=G.pb.length;G.eb=[{x:P.x-40,y:P.y,vx:200,vy:0,l:2,r:5,ty:'normal'}];pas(.05);return[h<9999,G.eb.every(b=>b.l<=0),G.pb.length===n+1]}");check(r==[True]*3,f'Moulinet : frappe et renvoie {r}');ev("draw()");shot('moulinet')
    r=ev("()=>{T.newGame(162);"+prep+"const d=[];e.x=P.x+90;act().pas.push(TIRS_ST.clou);let vu=0,mx=0;for(let k=0;k<40&&!vu;k++){act().fcd=0;e.x=P.x+90;e.y=P.y;P.ax=1;P.ay=0;fire();for(let q=0;q<24&&!vu;q++){pas(.02);if(G.fxs.foudre)vu=1}mx=Math.max(mx,e.clou||0);}return[vu,mx]}");check(r[0]==1 and r[1]==4,f'Tir clou : la foudre au 5e {r}');ev("draw()");shot('clou')
    r=ev("()=>{const L=[];for(const id of[CTS.ombre,CTS.moul]){delete Store.ach.a_159;delete Store.ach.a_165;L.push(lockedId(id))}delete Store.ach.a_162;L.push(lockedId(TIRS_ST.clou));return L}");check(r==[True]*3,'introuvables sans leur succès')
    # l'onglet Nouveaux tient à l'écran
    ev("G.mode='test';tstTab=TST_TABS.indexOf('Nouveaux')");shot('test')
    lg=ev('LG');check(errs==[] and lg==[],f'aucune erreur {errs[:3]} {lg[:3]}');b.close()
sys.exit(0 if ok else 1)
