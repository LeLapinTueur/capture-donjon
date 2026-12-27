"""Points au hasard à l'arrivée, rochers ordinaires vides, un seul Grand festin, succès dans la pause."""
import sys,base64
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    def shot(n):open(f'/tmp/lr_{n}.png','wb').write(base64.b64decode(ev("(draw(),cv.toDataURL())").split(',')[1]))
    ev("""window.requestAnimationFrame=()=>0;window.neuf=()=>{T.newGame(4);G.intro=null;G.mode='play';G.test=false;return act()};
      window.som=m=>Object.values(m.up).reduce((a,b)=>a+b,0);
      window.sauv=()=>sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));
      window.cap=(id,lvl)=>{const r=R();r.wild={id,lvl,x:CX,y:CY,max:9,hp:1};finishCap(r)};0""")
    r=ev("(()=>{neuf();const st=[act().pts,som(act())];cap(16,12);const m=G.team[1];return[st,m.pts,som(m),makeMon(16,12).pts,m.up.ss,G.msgs.map(x=>x.t).join('|')]})()");print(r)
    check(r[0]==[0,0] and r[1]==0 and r[2]==r[3] and r[4]==0,'capture : tous les points répartis, aucun en vitesse des tirs');check('Ses points' in r[5],'le résultat est annoncé')
    r=ev("(()=>{const s=new Set(),t={spd:0,dmg:0,rate:0,range:0};for(let i=0;i<60;i++){const m=joinMon(16,12);s.add(JSON.stringify(m.up));for(const k in t)t[k]+=m.up[k]}return[s.size,t]})()");print(r);check(r[0]>20 and min(r[1].values())>60,'réparti vraiment au hasard')
    r=ev("(()=>{const m=neuf();levelUp(m);const a=m.pts;joinTeam(7,9,'x');const j=G.team[1],q=[j.pts,som(j)];levelUp(j);return[a,q,j.pts]})()");check(r[0]>=1 and r[1][0]==0 and r[1][1]>=8 and r[2]>=1,f'starter et niveaux gagnés : points au choix {r}')
    r=ev("(()=>{neuf();for(const i of[1,7,25])joinTeam(i,5,'x');cap(16,20);const u=JSON.stringify(G.pending.up),md=G.mode;const s=sauv();newGame(null,s);G.mode='play';for(const a of G.arr)a.at=0;arrUpd();return[md,!!G.pending,JSON.stringify(G.pending&&G.pending.up)===u,G.pending&&G.pending.pts]})()");check(r==['release',True,True,0],f'recharger pendant le choix garde les mêmes points {r}')
    shot('release')
    r=ev("(()=>{neuf();joinTeam(16,9,'x');saveRun();const u=JSON.stringify(G.team[1].up),s=sauv();return JSON.stringify(s.team[1].up)===u&&s.team[1].pts===0})()");check(r,'équipe : points gardés dans la sauvegarde')
    # rochers
    r=ev("""(()=>{neuf();const r=R();r.gift=null;let n=0;for(let k=0;k<300;k++){r.pick=[];r.grid.fill(0);r.grid[3*COLS+5]=1;explode(r,IX0+5.5*TS,IY0+3.5*TS);n+=r.pick.length+(r.grid[3*COLS+5]?1:0)}
      let q=0;for(let k=0;k<200;k++){r.pick=[];r.grid.fill(0);r.grid[3*COLS+5]=1;G.pb=[{x:IX0+5.5*TS,y:IY0+3.5*TS,vx:0,vy:0,l:1,r:5,brk:true,hit:new Set(),dmg:1}];G.mode='play';act().hp=5;act().ko=false;update(.001);q+=r.pick.length+(r.grid[3*COLS+5]?1:0)}return[n,q]})()""");check(r==[0,0],f'rochers ordinaires : rien {r}')
    r=ev("(()=>{const r=R();r.pick=[];r.grid.fill(0);r.grid[3*COLS+5]=1;r.gift=3*COLS+5;r.giftHp=1;giftHit(r,r.gift,9);return r.pick.length})()");check(r>=1,'rocher cadeau : garde son trésor')
    # festin
    r=ev("""(()=>{neuf();const sh=()=>{const r=Object.values(G.rooms).find(r=>r.type==='shop');r.init=false;enter(r.gx+','+r.gy,null);return r};let r=sh();const f=r.items.find(i=>i.k==='festin');G.coins=200;act().hp=1;buy(r,f);const a=[!!f,act().hp===act().max,f.dead,G.feast];
      saveRun();newGame(null,sauv());G.mode='play';a.push(G.feast);G.mode='play';nextFloor();r=sh();a.push(r.items.some(i=>i.k==='festin'));neuf();r=sh();a.push(r.items.some(i=>i.k==='festin'));return a})()""");check(r==[True,True,True,1,1,False,True],f'un seul Grand festin par partie {r}')
    # succès dans la pause
    ev("neuf();G.mode='pause';G.msel=0;draw()");pg.wait_for_timeout(300);ev("draw()");pg.wait_for_timeout(900);shot('pause')
    n=ev("MENUS.pause().map(x=>x.t)");print(n);i=n.index('Succès');ev(f"window.keep=G;MENUS.pause()[{i}].a()");check(ev("G===keep&&G.mode==='ach'"),'la pause ouvre les succès');shot('ach')
    key=lambda c:pg.keyboard.press(c)
    key('r');check(ev("G===keep&&G.mode==='ach'"),'R ne relance pas la partie');key('Enter');check(ev("G.achZoom!=null"),'fiche agrandie');shot('zoom');key('Escape');key('Escape');check(ev(f"G===keep&&G.mode==='pause'&&G.msel==={i}"),'Échap : retour à la pause, partie intacte')
    ev("G={mode:'ach'};draw()");key('Escape');check(ev("G.mode==='slotmenu'"),'depuis l’accueil : retour à l’accueil')
    # étourdie
    ev("""neuf();const s=R(),dd=DIRS.find(([a,b])=>nb(s,a,b)),n=nb(s,dd[0],dd[1]);n.type='capture';n.wid=16;n.wpers='calme';n.init=false;n.cleared=false;n.encSeen=true;enter(n.gx+','+n.gy,dd);G.enc=null;G.mode='play';R().enemies=[];hit(R().wild,{dmg:999,type:'feu'},true);update(.016);draw()""");pg.wait_for_timeout(800);shot('daze')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
