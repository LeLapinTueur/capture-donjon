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
    ev("(b=>tstClick({x:b.x+5,y:b.y+5}))(tstFind('Gloutombre'))");s1=ev("JSON.stringify(Store.runs[Store.slot])")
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
        ev("Object.assign(G.geant,{ph:'fight',z:0,fill:0});R().enemies[0].under=false;G.noFire=false;gtGo('avale');G.geant.deb=99");w(500)
        ev("mouse.x=R().enemies[0].x-CAM.x;mouse.y=R().enemies[0].y-CAM.y;mouse.down=true");w(3400)
        st=ev("[G.geant.st,G.geant.gav,G.geant.fill/G.geant.need]");ev("mouse.down=false")
        if st[1]<1:bad.append((i,st))
    check(not bad,f'tout starter peut le gaver en un souffle {bad}')
    check(not errs,'aucune erreur '+str(errs[:2]))
    b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
