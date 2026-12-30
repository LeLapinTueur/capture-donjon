"""Commandes tactiles : mise en page sur plusieurs écrans, deux pouces à la fois, boutons, Cupule, menus, rotation, plein écran, retour au clavier."""
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def page(w,h,touch=True):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=2 if touch else 1);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200);return pg,c.new_cdp_session(pg)
    def T(cd,ty,*pts):cd.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in pts]})
    def tap(pg,cd,x,y):T(cd,'touchStart',(0,x,y));pg.wait_for_timeout(40);T(cd,'touchEnd');pg.wait_for_timeout(80)
    PLAY="T.newGame(4);G.intro=null;G.mode='play';G.msgs=[];act().ab=[Object.keys(AB)[0],null];0"
    ctr="k=>{const r=TC.b[k].getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}"
    out="""()=>{const L=[...document.querySelectorAll('.tcb.v,.tcs.v')].map(e=>[e.dataset.k||'manche',e.getBoundingClientRect()]);const o=[];for(const[k,r]of L){if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)o.push(k+' hors écran');for(const[k2,q]of L)if(k<k2&&r.left<q.right-1&&q.left<r.right-1&&r.top<q.bottom-1&&q.top<r.bottom-1&&k!=='manche'&&k2!=='manche')o.push(k+'/'+k2)}return o}"""
    for nm,w,h in [('paysage',844,390),('petit',667,325),('portrait',390,664),('mini',320,568),('tablette',1024,700),('tabletteP',768,954),('android',915,412)]:
        pg,cd=page(w,h);ev=pg.evaluate
        check(ev("TC.on&&document.documentElement.classList.contains('tcfull')"),f'{nm} : commandes tactiles dès le chargement')
        pg.screenshot(path=f'/tmp/tc_{nm}_home.png')
        ev(PLAY);pg.wait_for_timeout(300);o=ev(out);r=ev("(()=>{const r=cv.getBoundingClientRect();return[r.x>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,Math.abs(r.width/r.height-1.5)<.01,Math.round(r.width)]})()")
        check(not o and r[0] and r[1],f'{nm} : tout tient à l’écran, image de {r[2]} px {o}');pg.screenshot(path=f'/tmp/tc_{nm}.png');pg.context.close()
    pg,cd=page(844,390);ev=pg.evaluate;ev(PLAY);pg.wait_for_timeout(450)
    x0=ev("P.x");hL,hA=ev("[TC.home.L,TC.home.A]")
    T(cd,'touchStart',(1,*hL));T(cd,'touchMove',(1,hL[0]+40,hL[1]));T(cd,'touchStart',(1,hL[0]+40,hL[1]),(2,*hA));T(cd,'touchMove',(1,hL[0]+40,hL[1]),(2,hA[0],hA[1]-40));pg.wait_for_timeout(500)
    r=ev("[P.x,G.shOn&&(G.pb.length||P.cd>0),P.ax,P.ay]");check(r[0]>x0+30 and r[1] and abs(r[2])<.1 and r[3]<-.9,f'deux pouces : bouge à droite et tire vers le haut {r}')
    T(cd,'touchEnd');pg.wait_for_timeout(80);a=ev("P.x");pg.wait_for_timeout(200);check(abs(ev("P.x")-a)<1 and ev("TC.L===null&&TC.A===null"),'pouces levés : tout s’arrête')
    # doigt posé ailleurs : le manche vient sous le pouce
    T(cd,'touchStart',(1,300,150));T(cd,'touchMove',(1,300,105));pg.wait_for_timeout(100);check(ev("TC.mv[1]<-.8&&Math.abs(TC.mv[0])<.1"),'manche flottant');T(cd,'touchEnd')
    B=lambda k:ev(f"({ctr})('{k}')")
    ev("G.bombs=2");tap(pg,cd,*B('bomb'));check(ev("G.bombs===1"),'bouton Baie Boum');ev("G.pbombs=[]")
    ev("window.ua=[];useAbility=(o=>k=>{ua.push(k);o(k)})(useAbility);0");tap(pg,cd,*B('a'));tap(pg,cd,*B('e'));print(ev("[ua,G.mode]"));check(ev("ua.join()==='0,1'"),'boutons des capacités')
    tap(pg,cd,*B('carte'));check(ev("!!keys.Tab"),'carte ouverte');pg.screenshot(path='/tmp/tc_carte.png');tap(pg,cd,420,200);check(ev("!keys.Tab"),'un toucher la referme')
    ev("joinTeam(7,5,'x');G.swapCd=0;0");pg.wait_for_timeout(100);g=ev("[TC.g.x,TC.g.w/960]");tap(pg,cd,g[0]+(8+81+37)*g[1],30*g[1]);check(ev("G.act===1"),'toucher un portrait change de créature');ev("G.swapCd=0");tap(pg,cd,*B('swap'));check(ev("G.act===0"),'bouton Changer')
    ev("G.charms=Object.keys(BRE).slice(0,5);R().enemies=[];0");q=ev("[TC.g.x+(IX0+66+24*2)*TC.g.w/W,TC.g.y+(IY1+WT/2+1)*TC.g.h/H]");tap(pg,cd,*q);pg.wait_for_timeout(120);check(ev("!!G.tip&&G.tip[0]===G.charms[2]"),'toucher une breloque en bas affiche son effet');pg.screenshot(path='/tmp/tc_tip.png')
    ev("(()=>{const r=Object.values(G.rooms).find(r=>r.type==='shop');r.init=false;enter(r.gx+','+r.gy,null);G.slide=null;G.coins=99;act().hp=1;openTrade(R(),1)})()");pg.wait_for_timeout(450)
    cc=lambda js:ev(f"(()=>{{const c={js},g=TC.g;return[g.x+(c.x+c.w/2)*g.w/W,g.y+(c.y+c.h/2)*g.h/H]}})()")
    n0=ev("G.coins");tap(pg,cd,*cc('TL(5)'));a=ev("[G.coins,G.trade.sel]");tap(pg,cd,*cc('TL(5)'));check(a==[n0,5] and ev("G.coins")<n0,'acheter : deux touchers');ev("G.trade=null;G.mode='play'")
    ev("G.team.length=1;for(const i of[1,16,25])joinTeam(i,5,'x');G.pending=joinMon(30,9);G.mode='release'");pg.wait_for_timeout(450);tap(pg,cd,*cc('RC(1)'));a=ev("G.mode");pg.screenshot(path='/tmp/tc_rel.png');c1=ev("!!G.relC");pg.wait_for_timeout(350);tap(pg,cd,*cc('RLB[1]'));tap(pg,cd,*cc('RC(2)'));b2=ev("[G.mode,G.team.length]");pg.wait_for_timeout(350);tap(pg,cd,*cc('RLB[0]'));check(c1 and a=='release' and b2==['release',4] and ev("G.mode==='play'&&!G.team.some(m=>m.id===16)"),'relâcher : une carte, puis confirmer');ev("G.team.length=2;G.act=0")
    ev("(()=>{const s=G.rooms['0,0'];enter('0,0',null);G.slide=null;G.mode='play'})()")
    # petits textes grossis, sans dépasser
    r=ev("(()=>{const a=F(12),b=F(24);const z=TZK;TZK=0;const c=F(12);TZK=z;return[a,b,c].map(x=>parseFloat(x.match(/([\\d.]+)px/)[1]))})()");check(r[0]>=15 and r[1]==24 and r[2]==12,f'petits textes grossis sur téléphone {r}')
    # Cupule
    ev("(()=>{const s=R(),d=DIRS.find(([a,b])=>nb(s,a,b)),n=nb(s,d[0],d[1]);n.type='capture';n.wid=16;n.wpers='calme';n.init=false;n.cleared=false;n.encSeen=true;enter(n.gx+','+n.gy,d);G.enc=null;G.slide=null;G.mode='play';R().enemies=[];const w=R().wild;hit(w,{dmg:999,type:'feu'},true);P.x=CX-150;P.y=w.y=CY;w.x=CX+60})()");pg.wait_for_timeout(500)
    n=ev("G.balls[G.sel]");tap(pg,cd,*B('cup'));check(ev("G.hold"),'Cupule en main');T(cd,'touchStart',(3,*hA));T(cd,'touchMove',(3,hA[0]+42,hA[1]));pg.wait_for_timeout(200);check(ev("G.hold&&G.pb.length===0&&!G.proj.length"),'viser ne tire pas et ne lance pas encore');pg.screenshot(path='/tmp/tc_cupule.png')
    T(cd,'touchEnd');pg.wait_for_timeout(60);r=ev("[G.hold,G.balls[G.sel],G.proj.length?G.proj[0].vx>400:!!R().cap]");check(r==[False,n-1,True],f'relâcher lance la Cupule {r}');pg.wait_for_timeout(700);check(ev("!!R().cap||!R().wild||R().wild.daze.tries>0||G.team.length>2"),'elle touche la créature')
    # menus
    ev(PLAY);pg.wait_for_timeout(450);tap(pg,cd,*B('pause'));check(ev("G.mode==='pause'"),'bouton pause');pg.wait_for_timeout(400);pg.screenshot(path='/tmp/tc_pause.png')
    def cvp(x,y):return ev("([x,y])=>{const g=TC.g;return[g.x+x*g.w/W,g.y+y*g.h/H]}",[x,y])
    i=ev("MENUS.pause().findIndex(x=>x.t==='Options')");c=ev(f"(()=>{{const c=LI({i},'pause');return[c.x+c.w/2,c.y+c.h/2]}})()");tap(pg,cd,*cvp(*c));check(ev("G.mode==='options'"),'toucher une ligne du menu');pg.wait_for_timeout(500);pg.screenshot(path='/tmp/tc_options.png')
    r=ev("(()=>{const L=MENUS.options(),c=LI(L.length-1,'options');return[L.map(x=>x.t),c.y+c.h]})()");print(r);check(r[1]<=600 and any('Plein écran' in t for t in r[0]),'option Plein écran, le panneau tient')
    i=[k for k,t in enumerate(r[0]) if 'Plein' in t][0];c=ev(f"(()=>{{const c=LI({i},'options');return[c.x+c.w/2,c.y+c.h/2]}})()");tap(pg,cd,*cvp(*c));pg.wait_for_timeout(500);check(ev("FS.is()||TC.pop.classList.contains('v')"),f"plein écran demandé au relâcher (actif : {ev('FS.is()')})");ev("TC.pop.classList.remove('v')");
    if ev("FS.is()"):ev("document.exitFullscreen()");pg.wait_for_timeout(300)
    tap(pg,cd,*B('back'));check(ev("G.mode==='pause'"),'flèche : retour');pg.wait_for_timeout(400);tap(pg,cd,*B('back'));check(ev("G.mode==='play'"),'flèche : reprendre')
    pg.wait_for_timeout(400);tap(pg,cd,*B('sac'));check(ev("G.mode==='menu'"),'bouton Équipe');pg.wait_for_timeout(400)
    ev("G.charms=Object.keys(BRE).slice(0,24);G.menuTab='inv';G.invTab='bre';0");pg.wait_for_timeout(200);x,y=cvp(*ev("[INV_BAG.x+60,INV_LY+INV_LH-20]"));T(cd,'touchStart',(0,x,y))
    dr=ev("!!G.drag");
    for k in range(8):T(cd,'touchMove',(0,x,y-14*(k+1)));pg.wait_for_timeout(16)
    T(cd,'touchEnd');check(not dr and ev("G.invS>0&&!G.drag"),'sac : glisser fait défiler la liste');pg.wait_for_timeout(60);x,y=cvp(*ev("[INV_BAG.x+60,INV_LY+30]"));tap(pg,cd,x,y);check(ev("!!G.invSel"),'sac : toucher choisit l’objet');q=cvp(*ev("(()=>{const c=invCards()[0];return[c.x+c.w/2,c.y+c.h/2]})()"));n=ev('G.charms.length');tap(pg,cd,*q);check(ev("!!act().held"),'sac : toucher la créature l’équipe')
    ev('act().held=null;G.invSel=null;0');T(cd,'touchStart',(0,x,y));pg.wait_for_timeout(330);g=ev('!!G.drag');T(cd,'touchMove',(0,(x+q[0])/2,(y+q[1])/2));T(cd,'touchMove',(0,*q));pg.wait_for_timeout(40);T(cd,'touchEnd');check(g and ev('!!act().held'),'sac : appui long, puis porter sur la créature');pg.screenshot(path='/tmp/tc_sac.png')
    ev("closeMenu();G.back='pause';G.mode='rules';G.gtab=1;G.gscroll=0;0");pg.wait_for_timeout(450);x,y=cvp(480,400);T(cd,'touchStart',(0,x,y))
    for k in range(8):T(cd,'touchMove',(0,x,y-14*(k+1)));pg.wait_for_timeout(16)
    T(cd,'touchEnd');check(ev("G.gscroll>0&&G.mode==='rules'"),'glisser fait défiler le guide')
    ev("G.gtab=0");pg.wait_for_timeout(80);pg.screenshot(path='/tmp/tc_guide.png');ev("G.mode='play'");pg.wait_for_timeout(50);ev("G.mode='confirm'");tap(pg,cd,*cvp(480,360));check(ev("G.mode==='confirm'"),'rien ne se valide par accident juste après un changement d’écran')
    ev(PLAY);ev("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden");check(ev("G.mode==='pause'"),'quitter la page met en pause')
    ev("G.mode='play'");pg.keyboard.press('KeyC');check(ev("!TC.on&&!document.documentElement.classList.contains('tcfull')"),'un vrai clavier retire les commandes');pg.context.close()
    # portrait tourné
    pg,cd=page(390,700);ev=pg.evaluate;tap(pg,cd,*ev(f"({ctr})('rot')"));check(ev("TC.g.rot"),'bouton tourner');ev(PLAY);pg.wait_for_timeout(450);pg.screenshot(path='/tmp/tc_tourne.png');check(not ev(out),f'tourné : tout tient {ev(out)}')
    r=ev("(()=>{const b=TC.sL.getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]})()");x0=ev("P.x");T(cd,'touchStart',(1,*r));T(cd,'touchMove',(1,r[0],r[1]+45));pg.wait_for_timeout(300);T(cd,'touchEnd');check(ev("P.x")>x0+30,'tourné : le pouce va dans le bon sens')
    tap(pg,cd,*ev(f"({ctr})('pause')"));pg.wait_for_timeout(400);q=ev("(()=>{const c=LI(0,'pause'),g=TC.g,lx=g.x+(c.x+c.w/2)*g.w/W,ly=g.y+(c.y+c.h/2)*g.h/H;return[g.vw-ly,lx]})()");tap(pg,cd,*q);check(ev("G.mode==='play'"),'tourné : les menus répondent au bon endroit');pg.context.close()
    pg,cd=page(1024,700);check(pg.evaluate('TZK===0'),'tablette : textes d’origine');pg.context.close()
    # ordinateur : inchangé
    pg,cd=page(1200,900,False);ev=pg.evaluate;check(ev("TZK===0&&!TC.on&&!TC.g&&getComputedStyle(cv).position==='static'"),'ordinateur : rien ne change');ev(PLAY);pg.wait_for_timeout(200)
    x0=ev("P.x");pg.keyboard.down('KeyD');pg.wait_for_timeout(250);pg.keyboard.up('KeyD');check(ev("P.x")>x0+20,'clavier : inchangé');bx=pg.locator('#game').bounding_box();pg.mouse.move(bx['x']+bx['width']-150,bx['y']+bx['height']/2);pg.mouse.down();pg.wait_for_timeout(250);pg.mouse.up();check(ev("G.pb.length>0&&P.ax>0"),'souris : inchangée')
    ev("G.mode='pause';G.msel=0;0");pg.wait_for_timeout(300);c=ev("(()=>{const i=MENUS.pause().findIndex(x=>x.t==='Options'),c=LI(i,'pause');return[c.x+190,c.y+20]})()");bx=pg.locator('#game').bounding_box();pg.mouse.click(bx['x']+c[0]*bx['width']/960,bx['y']+c[1]*bx['height']/640);check(ev("G.mode==='options'"),'souris : Options depuis la pause ouvre bien les Options')
    ev("G.msel=MENUS.options().findIndex(x=>x.t.startsWith('Plein'))");pg.keyboard.press('Enter');pg.wait_for_timeout(600);r=ev("[FS.is(),TC.g&&Math.round(TC.g.h)===Math.min(innerHeight,Math.round(innerWidth/1.5)),!TC.on]");check(r[0] and r[1] and r[2],f'ordinateur : plein écran, le jeu remplit {r}');pg.screenshot(path='/tmp/tc_pcfull.png')
    if r[0]:ev("document.exitFullscreen()");pg.wait_for_timeout(400);check(ev("!TC.g&&getComputedStyle(cv).position==='static'"),'sortie du plein écran : page normale')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
