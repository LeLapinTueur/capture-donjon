# Génération 2 : 105 créatures jouables en mode test, invisibles dans les parties normales
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None);pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200)
    ev=pg.evaluate;shot=lambda n:(pg.wait_for_timeout(150),pg.locator('#game').screenshot(path=f'/tmp/g2_{n}.png'))
    def click(js):
        q=ev(f"(()=>{{const c={js},k=cv.getBoundingClientRect();return[k.left+(c.x+c.w/2)*k.width/W,k.top+(c.y+c.h/2)*k.height/H]}})()");pg.mouse.click(*q);pg.wait_for_timeout(60)
    check(ev("G2N.length===105&&G2N[0]===159&&G2N[104]===263&&G2STY.length===G2FAM.length&&DEX.length===158"),'105 créatures, hors du bestiaire (158)')
    r=ev("(()=>{const n=[...DEX,...G2N.map(sp)].map(d=>d.name);return n.filter((x,i)=>n.indexOf(x)!==i)})()");check(r==[],f'aucun nom en double {r}')
    r=ev("""()=>{const bad=[];for(const id of G2N){const d=sp(id),s=d.st;if(!(s.hp>=3&&s.dmg>0&&s.rate>0&&s.spd>100&&s.shot&&abList(d).length>=3&&pasList(d).length>=1&&hasAnim(d)))bad.push(d.name);const p=evoPrev(id);if(p){const q=sp(p).st;if(s.hp<q.hp+2||s.dmg<q.dmg*1.199)bad.push(d.name+' évolution')}}return bad}""");check(r==[],f'stats, capacités et images complètes ; chaque évolution se sent {r}')
    # jamais dans une partie normale
    r=ev("""()=>{T.newGame(4);G.mode='play';G.intro=null;const s=new Set();for(let f=1;f<=8;f++){G.floor=f;for(let i=0;i<400;i++){s.add(enemySpecies());s.add(pickSpecies());s.add(eggSpecies())}}s.add(firstCatch());return[[...s].filter(i=>i>158).length,evoNext(20),evoLevel(123),evoNext(142)]}""");check(r==[0,None,None,None],f'partie normale : ni rencontre, ni nouvelle évolution {r}')
    # onglet
    pg.keyboard.press('F9');pg.wait_for_timeout(100);i=ev("TST_TABS.indexOf('Gén. 2')");click(f'tstTabR({i})');check(ev('g2Tab()'),'onglet « Gén. 2 »');shot('onglet')
    click("g2Cell(G2N.indexOf(G2N.find(i=>sp(i).name==='Dracolys')))");click('g2Btn(0)');check(ev("G.test&&G.team.length===2&&sp(G.team[1].id).name==='Dracolys'&&G.mode==='test'"),'rejoint l’équipe')
    click("g2Cell(G2N.indexOf(G2N.find(i=>sp(i).name==='Fossette')))");click('g2Btn(1)');check(ev("sp(act().id).name==='Fossette'"),'remplace la créature jouée')
    click('g2Btn(3)');check(ev("R().enemies.length===1&&sp(R().enemies[0].id).name==='Fossette'"),'ennemi corrompu');ev("R().enemies=[]")
    click("g2Cell(30)");click('g2Btn(2)');pg.keyboard.press('Escape');pg.wait_for_timeout(300);check(ev("R().wild&&R().wild.id===G2N[30]"),'sauvage ici');shot('rencontre')
    # évolutions
    r=ev("""()=>{G.enc=null;G.mode='play';R().wild=null;const m=act();while(m.lvl<16){levelUp(m)}G.evoQ=[m];startEvo();finishEvo(false);const a=sp(m.id).name;G.evo=null;G.evoQ=[];const s=Object.keys(Store.caught).concat(Object.keys(Store.seen)).filter(i=>+i>158).length;return[a,s,sp(evoNext(20)).name,evoLevel(20),evoLevel(123),sp(evoNext(142)).name]}""");check(r==['Fossombre',0,'Droiblinde',20,16,'Grigodrac'],f'évolutions en mode test, rien au bestiaire {r}')
    # les 105, jouées : tir, capacités, dessin dans tous les états, chromatique, K.O., corrompues
    r=ev("""()=>{const bad=[],o=logErr;let E=0;logErr=(a,e)=>{E++;bad.push(a+' '+e)};G.god=true;G.mode='play';for(const id of G2N){const n=sp(id).name;try{const m=makeMon(id,12);m.fx=P.x;m.fy=P.y;G.team=[m];G.act=0;m.ab=abList(sp(id)).slice(0,2);m.shiny=id%2>0;m.chroma='dmg';const r=R();r.enemies=[mkMonEnemy(id,P.x+140,P.y,5)];r.cleared=false;P.ax=1;P.ay=0;m.fcd=0;mouse.down=false;keys.ArrowRight=true;for(let i=0;i<8;i++)update(1/60);useAbility(0);useAbility(1);for(let i=0;i<12;i++)update(1/60);draw();keys.ArrowRight=false;for(const e of r.enemies)if(!e.dead)killEnemy(e);draw();G.pb=[];G.eb=[]}catch(e){bad.push(n+' '+e.message)}}logErr=o;return bad.slice(0,6)}""");check(r==[],f'les 105 tirent, attaquent, se dessinent et tombent {r}')
    # sauvegarde
    r=ev("""()=>{G.mode='play';R().enemies=[];R().cleared=true;G.team=[makeMon(178,9),makeMon(263,20)];G.act=0;saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return s&&s.team.map(m=>m.id)}""");check(r==[178,263],f'la partie de test se reprend {r}')
    ev("openMenu();G.menuTab='stats'");shot('fiche')
    # planche : toutes, en jeu
    ev("""()=>{G.mode='pause';const c=document.createElement('canvas');c.id='pl';c.width=1500;c.height=770;c.style.cssText='position:fixed;left:0;top:0;z-index:99999';const g=c.getContext('2d');g.fillStyle='#4a4458';g.fillRect(0,0,1500,770);g.imageSmoothingEnabled=false;G2N.forEach((id,i)=>drawMon(g,sp(id),50+i%15*100,70+Math.floor(i/15)*110,1.5,{still:true,dir:i%2?'side':'front'}));document.body.append(c)}""");pg.set_viewport_size({'width':1500,'height':780});pg.locator('#pl').screenshot(path='/tmp/g2_planche.png')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
