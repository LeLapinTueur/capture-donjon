# Talents (individuels et d'équipe), objets de boss, salle au trésor, tirs plus rares
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' and 'net::' not in m.text else None)
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""(()=>{window.requestAnimationFrame=()=>0;window.neuf=(n=1)=>{T.newGame(16);G.intro=null;G.mode='play';G.team=[16,1,7,4].slice(0,n).map(i=>makeMon(i,8));G.team.forEach(m=>{m.pas=[];m.tal={};m.relHp=0;m.held=null});G.act=0;G.rel=[];return act()};
     window.near=(a,b)=>Math.abs(a-b)<1e-6})();0""")
    check(ev("Object.keys(RELS).length===22&&Object.keys(RELS).every(k=>RELPX[k]&&RELPX[k].d.length===256)&&Object.keys(TALS).every(k=>{const id='K:'+k+(TALS[k].ty?':feu':TALS[k].st?':dmg':'');return cardGet(id)&&cardGet(id).desc})&&!cardGet('K:aff:zzz')&&!cardGet('K:toString')"),'vingt-deux objets dessinés, treize talents')
    # offres
    r=ev("""(()=>{let t=0,n=0,trois=0,tal=0,oth=0,dup=0;for(let i=0;i<3000;i++){if(i%50===0)neuf(i%100?3:1);const m=act(),o=makeOffer(m);n++;if(o.length===3)trois++;if(new Set(o).size<3)dup++;if(o.some(isTir))t++;if(o.some(isTal))tal++;if(G.team.length===1&&o.some(id=>isTal(id)&&TALS[id.split(':')[1]].oth))oth++}return[t/n,trois/n,tal/n,oth,dup]})()""")
    check(.08<r[0]<.18 and r[1]==1 and r[2]==1 and r[3]==0 and r[4]==0,f'niveaux : un tir une fois sur 8, toujours un talent, 3 cartes ; seule, pas de talent pour les autres {r}')
    r=ev("(()=>{let t=0;for(let i=0;i<4000;i++){G.ctSeen=[];if(isTir(rollCT()))t++}return t/4000})()");check(.04<r<.13,f'CT : tir très rare ({r:.2f})')
    # individuel / équipe
    r=ev("(()=>{const m=neuf(3),o=G.team[1],d0=PS(m).tyb.feu||1;learnTal(m,'K:aff:feu');learnTal(m,'K:aff:feu');return[near(PS(m).tyb.feu,1.3),(PS(o).tyb.feu||1)===1]})()");check(all(r),f'Affinité : individuelle, rang II = +30 % {r}')
    r=ev("(()=>{const m=neuf(3),o=G.team[1];learnTal(m,'K:bann:eau');return[near(PS(m).tyb.eau,1.08),near(PS(o).tyb.eau,1.08)]})()");check(all(r),f'Bannière : toute l’équipe {r}')
    r=ev("(()=>{const m=neuf(3),o=G.team[1],a=PS(m).dmg,b=PS(o).dmg,c=mst(o).dmg;learnTal(m,'K:mene');const x=[PS(m).dmg===a,near(PS(o).dmg,b*1.06),mst(o).dmg>c];m.ko=true;x.push(PS(o).dmg===b);return x})()");check(all(r),f'Meneur : les autres, et rien s’il est K.O. {r}')
    r=ev("(()=>{const m=neuf(3),o=G.team[1],k=m.max,h=o.max,t=capTime(),c=PS(o).cap;learnTal(m,'K:prot');learnTal(m,'K:calm');learnTal(m,'K:domp');learnTal(m,'K:peau');const u=m.up.dmg;learnTal(m,'K:ent:dmg');const x0=o.xp;learnTal(m,'K:ment');addXp(o,10);const x1=o.xp-x0;return[m.max===k+2,o.max===h+1,capTime()===t+3,near(PS(o).cap,c*1.08),m.up.dmg===u+2,x1===12||x1===11]})()");check(all(r),f'Protecteur, Sang-froid, Dompteur, Peau épaisse, Entraînement, Mentor {r}')
    r=ev("(()=>{const m=neuf(1);for(let i=0;i<5;i++)learnTal(m,'K:oeil');let n=0;for(let i=0;i<300;i++)if(talPool(m).includes('K:oeil'))n++;return[m.tal.oeil,n]})()");check(r==[3,0],f'rang III au maximum, puis plus proposé {r}')
    r=ev("(()=>{const m=neuf(1);for(let i=0;i<3;i++)learnTal(m,'K:recu');let n=0;G.balls.basic=0;for(let i=0;i<1000;i++)recupBall('basic',CX,CY);return G.balls.basic/1000})()");check(.52<r<.68,f'Récupérateur III : {r:.2f} des Cupules ratées')
    # carte choisie à l'écran
    r=ev("(()=>{const m=neuf(2);m.offers=[['K:mene','K:aff:feu','T:feu:0']];openMenu();G.menuTab='up';draw();chooseCard(0);draw();const a=m.tal.mene;m.offers=[['K:oeil']];closeMenu();return[a,m.offers.length]})()");check(r==[1,1],f'on choisit un talent comme les autres cartes {r}')
    # objets
    r=ev("(()=>{const m=neuf(2),h=m.max,s0=mst(m);G.rel=['coeurP','griffe'];relSync();relSync();const s1=mst(m),n=makeMon(25,5),h2=n.max;G.team.push(n);relSync();return[m.max===h+4,near(s1.dmg,s0.dmg*1.2),near(s1.spd,s0.spd*.78),n.max===h2+4]})()");check(all(r),f'objets : toute l’équipe, nouveaux venus compris {r}')
    r=ev("(()=>{const m=neuf(1);m.max=m.hp=5;G.rel=['ailes','montre','masque','couronne'];relSync();relSync();const a=m.max;m.max++;relSync();const b=m.max;G.rel=[];relSync();return[a,b,m.max]})()");check(r==[3,3,6],f'jamais sous 3 PV max, réversible {r}')
    r=ev("(()=>{const m=neuf(2),d0=mst(m).dmg;G.rel=['griffe','enclume','couronne'];const a=mst(m).dmg/d0;G.rel=['sablierR','trefle','gourde','de'];const b=mst(m).dmg/d0;G.rel=[];return[a,b]})()");check(abs(r[0]-1.8)<.01 and abs(r[1]-.4)<.01,f'les objets s’additionnent, plancher à 40 % {r}')
    r=ev("(()=>{const m=neuf(1),r0=mst(m),d=s=>s.ss*s.range;G.rel=['longue'];const a=mst(m);G.rel=['enclume'];const e=mst(m);G.rel=['ressort'];const s=mst(m);return[Math.abs(d(a)/d(r0)-1.3)<.01||d(a)>=759,near(d(e),d(r0)),near(d(s),d(r0)*.9),near(s.ss,r0.ss*1.35)]})()");check(all(r),f'portée et vitesse des tirs sont bien séparées {r}')
    # boss
    r=ev("""(()=>{neuf(1);G.floor=2;nextFloor();const r=Object.values(G.rooms).find(r=>r.type==='boss');const pre=r.rel3&&r.rel3.join();enter(r.gx+','+r.gy,null);G.talk=null;G.mode='play';r.boss.ph='trainer';P.x=CX;P.y=CY-104;P.inv=99;bossEnd(r,true);const L=r.pick.filter(p=>p.k==='rel');const ids=L.map(p=>p.id).join(),tir=r.pick.some(p=>p.k==='tir');
      for(let i=0;i<20;i++)update(1/60);const tot=G.rel.length;P.y=CY+60;for(let i=0;i<90;i++)update(1/60);const x=L[0].x;P.x=x;P.y=L[0].y;for(let i=0;i<5;i++)update(1/60);return[pre===ids,L.length,tir,tot,G.rel.join()===L[0].id,r.pick.filter(p=>p.k==='rel').length]})()""")
    check(r==[True,3,False,0,True,0],f'boss : trois objets tirés d’avance, plus de tir offert, pas de prise par accident, un seul gardé {r}')
    r=ev("(()=>{neuf(1);G.rel=Object.keys(RELS).filter(k=>k!=='griffe');const a=relRoll().length;G.rel=Object.keys(RELS);const r={pick:[]};relDrop(r);return[a,r.pick.length]})()");check(r==[1,0],f'un objet déjà pris ne revient pas {r}')
    # trésor
    r=ev("(()=>{neuf(1);const n={};for(let i=0;i<3000;i++){const r={pick:[]};G.ctSeen=[];G.charmSeen=[];treasureDrop(r);n[r.pick[0].k]=(n[r.pick[0].k]||0)+1/3000}return[n.tir,n.charm,n.ct]})()");check(.35<r[0]<.45 and .25<r[1]<.35 and .25<r[2]<.35,f'trésor : tir, breloque ou CT {r}')
    r=ev("(()=>{const m=neuf(1),r=R();r.pick=[{x:CX,y:CY,k:'tir',id:'T:feu:0',ped:true}];draw();P.x=CX;P.y=CY;for(let i=0;i<3;i++)update(1/60);return G.cts.join()})()");check(r=='T:feu:0',f'le tir annoncé est bien celui qu’on reçoit {r}')
    # sauvegarde
    r=ev("(()=>{const m=neuf(2),h=m.max;learnTal(m,'K:mene');learnTal(m,'K:aff:feu');G.rel=['coeurP'];relSync();m.offers=[['K:oeil','K:ent:dmg']];saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));T.newGame(16,s);const q=G.team[0];for(let i=0;i<3;i++)update(1/60);return[JSON.stringify(q.tal),q.max===h+4,G.rel.join(),q.offers[0].join()]})()");check(r==['{"mene":1,"aff:feu":1}',True,'coeurP','K:oeil,K:ent:dmg'],f'tout est gardé après rechargement {r}')
    r=ev("(()=>{const m=neuf(1);saveRun();const o=JSON.parse(JSON.stringify(Store.runs[Store.slot]));o.rel=['coeurP','coeurP','x',3];o.team[0].tal={mene:99,zz:2,'aff:feu':'2','__proto__':1};const a=sanitizeRun(o);delete o.rel;delete o.team[0].tal;delete o.team[0].relHp;const b=sanitizeRun(o);return[a.rel.join(),JSON.stringify(a.team[0].tal),b.rel.length,JSON.stringify(b.team[0].tal)]})()");check(r[0]=='coeurP' and '"mene":3' in r[1] and 'zz' not in r[1] and r[2:]==[0,'{}'],f'sauvegarde abîmée ou ancienne : nettoyée {r}')
    # fusion et écrans
    r=ev("(()=>{neuf(1);const L=DEX.filter(d=>!isMythe(d)&&fusLast(d)),a=L.find(d=>d.type==='feu').id,b=L.find(d=>d.type==='elec').id;G.team=[makeMon(a,10),makeMon(b,10)];G.team[0].tal={mene:2};G.team[1].tal={mene:1,oeil:3};const r=R();r.fus={a:.1,b:.9,c:.1,d:.2,e:.9,used:false};fuse(r,0,1);return JSON.stringify(G.team[0].tal)})()");check('"mene":2' in r and '"oeil":3' in r,f'une fusion garde les talents des parents {r}')
    ev("(()=>{const m=neuf(3);for(const k in TALS)m.tal[k+(TALS[k].ty?':feu':'')]=2;delete m.tal.ent;m.pas=['T:feu:0','P:feu:0'];G.rel=Object.keys(RELS);openMenu();G.menuTab='stats';draw();G.menuTab='pouv';for(let i=0;i<12;i++){draw();pouvScroll(120)}G.menuTab='carac';draw();closeMenu();encyCats().filter(c=>c.k==='tal'||c.k==='rel').forEach(c=>c.list.forEach(e=>encyIcon(e)));tstTab=4;for(const[,l]of tstCols())if(l.length>8)throw new Error('trop de lignes');for(const[n,f]of tstCols()[2][1]){f();G.mode='test';draw();G.mode='play';draw()}})()")
    check(ev("encyCats().filter(c=>c.k==='tal')[0].list.length===13&&encyCats().filter(c=>c.k==='rel')[0].list.length===22"),'encyclopédie : talents et objets de boss')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nTALENTS :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
