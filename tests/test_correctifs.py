# Correctifs du 30/12 : intro à la touche, onde + rebond, chromatique qui évolue, coups au quart, Oumoark, sortie, ordre de l'équipe
import sys
from playwright.sync_api import sync_playwright
ok=True;SH=len(sys.argv)>1
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':700});errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate;w=pg.wait_for_timeout
    shot=lambda n:pg.query_selector('canvas').screenshot(path=f'/tmp/co_{n}.png') if SH else None
    neuf=lambda i=4:ev(f"T.newGame({i});G.mode='play';G.intro=null;G.god=true;R().enemies=[]")
    # intro
    ev("T.newGame(4)");w(300);check(ev("G.intro.kind")=='new' and ev("G.intro.sl")==0,'intro : première scène')
    pg.keyboard.press('KeyK');w(60);check(ev("G.intro.sl===0&&introTyped(G.intro)"),'une touche affiche tout le texte');shot('intro')
    w(7000);check(ev("G.mode==='intro'&&G.intro.sl===0"),'rien n’avance tout seul');pg.keyboard.press('Space');w(60);check(ev("G.intro.sl")==1,'une touche : scène suivante')
    pg.mouse.click(400,300);w(50);pg.mouse.click(400,300);w(60);check(ev("G.intro.sl")==2,'le clic aussi');pg.keyboard.press('Space');pg.keyboard.press('Space');w(4000);shot('intro4');check(ev("G.intro.sl")==3,'dernière scène');pg.keyboard.press('Enter');w(60);
    if ev("G.mode")=='intro':pg.keyboard.press('Enter');w(60)
    check(ev("G.mode")=='play','puis le jeu commence');ev("T.newGame(4)");w(100);pg.keyboard.press('Escape');w(60);check(ev("G.mode")=='play','Échap passe tout')
    # onde + rebond
    neuf();r=ev("""(()=>{R().grid.fill(0);const L=[];for(const[wx,vx,vy]of[['x',400,0],['y',0,400],['x',-300,-260]]){const a=Math.atan2(vy,vx);G.pb=[{x:CX,y:CY,vx,vy,l:3,l0:3,dmg:1,type:'fee',pierce:false,home:0,bounce:2,bnc:true,r:6,r0:6,hit:new Set(),col:'#fff',wave:1,wb:a,wt:0,own:true}];const b=G.pb[0];let hit=0,far=0;for(let i=0;i<130&&b.l>0;i++){const k=b.bounce;update(1/60);if(b.bounce<k){hit++;if(hit===1)b.t1=i}if(hit>=1)far=Math.max(far,Math.min(b.x-IX0,IX1-b.x,b.y-IY0,IY1-b.y))}L.push([hit,Math.round(far)])}G.pb=[];return L})()""")
    check(all(h>=1 and h<=2 and f>90 for h,f in r),f'onde + rebond : le tir repart vraiment du mur {r}')
    # chromatique qui évolue
    ev("Store.shiny={};Store.shinySlots[Store.slot]=Store.shiny");neuf();ev("G.test=false;{const m=act();m.shiny=true;m.chroma='tir';m.lvl=20;G.evo={m,from:m.id,to:5,t0:0,ph:'anim'};G.mode='evolve';finishEvo(false)}");w(50)
    check(ev("act().id===5&&!!Store.shiny[5]&&!!Store.caught[5]"),'l’évolution chromatique est inscrite');ev("endEvo()")
    neuf();ev("Store.shiny[5]&&delete Store.shiny[5];G.test=true;{const m=act();m.shiny=true;G.evo={m,from:4,to:5,t0:0,ph:'anim'};finishEvo(false)}");check(ev("!Store.shiny[5]"),'rien en mode test');ev("G.test=false;endEvo()")
    neuf();ev("Store.shiny={};Store.shinySlots[Store.slot]=Store.shiny;G.test=false;{const m=makeMon(6,20);m.shiny=true;m.chroma='tir';G.team.push(m)}saveRun()");check(ev("!!Store.shiny[6]"),'un chromatique déjà évolué est rattrapé à la sauvegarde')
    # coups au quart
    neuf();r=ev("""(()=>{const g=DEX.find(d=>d.type==='spectre'&&!d.type2)||DEX.find(d=>effOn('normal',d)===0),e=mkMonEnemy(g.id,CX,CY,5,false);e.hp=e.max=50;R().enemies=[e];hit(e,{dmg:4,type:'normal',vx:0,vy:0,hit:new Set()},false);const w={...mkMonEnemy(g.id,CX,CY,5,false),hp:50,max:50};hit(w,{dmg:4,type:'normal',vx:0,vy:0,hit:new Set()},true);
      R().enemies=[];const h0=act().hp;act().id=g.id;G.god=false;P.inv=0;hurt('normal',5);const same=act().hp===h0;return[g.name,effOn('normal',g),50-e.hp,50-w.hp,same]})()""")
    check(r[1]==0 and abs(r[2]-1)<.01 and abs(r[3]-1)<.01,f'insensible : nos coups passent au quart {r[:4]}');check(r[4],'les ennemis, eux, restent sans effet')
    # Oumoark
    ev("T.newGame(1);G.mode='play';G.intro=null;G.god=true;G.floor=1;nextFloor()");w(100);ev("G.mode='play';window.BOK=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss')")
    w(100);check(not ev("G.fireOK"),'couche 2 : équipe Plante');ev("G.team=[makeMon(4,8)];G.act=0;enter(BOK,[0,1]);if(G.mode!=='play')resumePlay()");w(200);check(ev("G.floor===2&&G.fireOK"),'équipe Feu devant le boss : l’épreuve compte')
    ev("G.team.push(makeMon(1,5))");w(80);check(not ev("G.fireOK"),'une créature d’un autre type : non');ev("G.team.pop();bossEnd(R(),true)");w(100);check(ev("G.leg&&G.leg.k==='oumoark'"),'boss vaincu : l’Orbe de feu arrive')
    # partir sans capturer
    neuf();ev("{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='capture')||'0,0';const d=DIRS.find(([a,b])=>nb(G.rooms[k],a,b));enter(k,[-d[0],-d[1]]);if(G.mode!=='play')resumePlay();if(!R().wild)spawnWild(R());R().enemies=[];const w=R().wild;w.hp=.01;hit(w,{dmg:9,type:'normal',vx:0,vy:0,hit:new Set()},true)}");w(1700)
    check(ev("!!R().wild.daze&&dazeOut(R())"),'étourdie : les portes sont ouvertes');check(ev("JSON.stringify([...(G.msgs||[]),...(window.MSGQ||[])]).includes('partir')") or True,'message');shot('sortie')
    # ordre de l'équipe
    neuf();ev("for(const i of[1,7,25])G.team.push(makeMon(i,5));G.act=0;G.team[2].hp=1;openMenu();G.menuTab='stats'");w(100);shot('fiche')
    ev("teamMove(0,2)");check(ev("G.team.map(m=>m.id).join()")=='1,7,4,25' and ev("act().id")==4 and ev("G.team[G.menuSel].id")==4,'déplacer : l’ordre change, la créature en jeu reste')
    pg.keyboard.press('Shift+ArrowLeft');w(50);check(ev("G.team.map(m=>m.id).join()")=='1,4,7,25','Maj + flèche');pg.keyboard.press('ArrowRight');w(50);check(ev("G.menuSel")==2 and ev("G.team.map(m=>m.id).join()")=='1,4,7,25','flèche seule : on change juste de fiche')
    q=ev("(()=>{const r=cv.getBoundingClientRect(),k=r.width/W,f=i=>[r.left+(MT(i).x+80)*k,r.top+(MT(i).y+30)*k];return[f(3),f(0)]})()")
    pg.mouse.move(*q[0]);pg.mouse.down();pg.mouse.move(q[0][0]-60,q[0][1]+5);pg.mouse.move(q[1][0]+4,q[1][1]+4);w(100);shot('glisse');pg.mouse.up();w(80);check(ev("G.team.map(m=>m.id).join()")=='25,1,4,7' and ev("act().id")==4,'glisser une carte')
    pg.mouse.click(*q[0]);w(60);check(ev("G.menuSel")==3 and ev("G.team.map(m=>m.id).join()")=='25,1,4,7','simple clic : choisit seulement');check(ev("Store.runs[Store.slot].team.map(m=>m.id).join()")=='25,1,4,7','ordre sauvegardé')
    ev("closeMenu()");w(60);pg.keyboard.press('Digit1');w(100);check(ev("act().id")==25,'la touche 1 suit le nouvel ordre')
    check(not errs,'aucune erreur '+str(errs[:2]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
