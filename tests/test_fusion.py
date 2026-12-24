# Fusion : les six exclusives, leurs tirs, la salle et ses deux tirages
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
    ev("""(()=>{window.ACHV_OFF=true;window.requestAnimationFrame=()=>0;
     window.go=(pas,id=16)=>{T.newGame(id);G.intro=null;G.mode='play';const r=Object.values(G.rooms).find(r=>r.type==='combat'&&!r.sz);enter(r.gx+','+r.gy,null);r.grid=new Array(COLS*ROWS).fill(0);connected(r);r.fires=null;r.grass=null;r.croo=null;const m=act();m.pas=pas;m.held=null;P.x=CX-150;P.y=CY;P.inv=99;P.cd=0;P.ax=1;P.ay=0;r.enemies=[];r.cleared=true;for(const k in keys)keys[k]=false;G.noFire=false;return r};
     window.foe=(x,y)=>{const e=mkMonEnemy(19,x,y,1);e.hp=e.max=1e6;e.para=1e9;R().enemies.push(e);R().cleared=false;return e};
     window.step=(n,on)=>{for(let i=0;i<n;i++){keys.ArrowRight=!!on;G.mode='play';G.eb=[];for(const e of R().enemies){e.para=1e9;if(e.px==null){e.px=e.x;e.py=e.y}e.x=e.px;e.y=e.py}update(1/60)}};
     window.duo=(a,b,F,la=20,lb=10)=>{const r=go([]);G.team=[makeMon(a,la),makeMon(b,lb),makeMon(25,5)];G.act=0;r.fus={a:.9,b:.9,c:.1,d:.2,e:.9,used:false,...F};return r}})();0""")
    # espèces
    check(ev("DEX.length===157&&FUSD.every(([id])=>sp(id).id===id&&sp(id).pix&&sp(id).st.hp>0&&EVO[id].len===1&&FSTY[MFAM[id]])"),'six espèces de plus, 152 à 157')
    r=ev("(()=>{const n=[];for(let k=0;k<4000;k++){n.push(pickSpecies(),enemySpecies(),eggSpecies())}return n.filter(i=>i>151).length})()");check(r==0,'jamais dans les rencontres, les ennemis ni les œufs')
    check(ev("(()=>{const keep=Store.caught;Store.caught={1:true,152:true};const r=[dexNb(Store.caught),fusNb(Store.caught)];updCount();const t=document.getElementById('dexCount').textContent;Store.caught=keep;return r.join()==='1,1'&&t.includes('1/151')&&t.includes('1/6 fusions')})()"),'elles comptent à part des 151')
    # tirs de fusion : jamais autrement
    check(ev("FTIRS.length===6&&FTIRS.every(id=>pasGet(id)&&pasGet(id).tir&&!tirList().includes(id))&&(()=>{for(let k=0;k<1500;k++){G.ctSeen=[];if(isFTir(rollCT()))return false}return true})()"),'les tirs de fusion ne sortent ni en CT ni en montant de niveau')
    r=ev("(()=>{go([FTIR.rocket]);const e=foe(P.x+260,P.y),f=foe(P.x+260,P.y+60);step(1,true);const b=G.pb[0],v0=Math.hypot(b.vx,b.vy);step(20);const v1=Math.hypot(b.vx,b.vy),n=G.pb.length;step(60);return[n,v0<v1,1e6-e.hp>mst(act()).dmg*2,f.hp<1e6]})()");check(r[0]==1 and all(r[1:]),f'lance-roquettes : une roquette qui accélère et explose autour {r}')
    r=ev("(()=>{const rr=go([FTIR.rocket]);rr.grid[Math.floor((CY-IY0)/TS)*COLS+Math.floor((P.x+150-IX0)/TS)]=1;step(1,true);step(80);return rr.grid.includes(1)})()");check(not r,'lance-roquettes : elle brise les rochers')
    r=ev("(()=>{go([FTIR.thermo]);const e=foe(P.x+120,P.y),f=foe(P.x+120,P.y+55);step(20,true);const m=e.thm>G.time,h=f.hp;for(let i=0;i<90&&e.thm>G.time;i++)step(1,true);return[m,h===1e6,!(e.thm>G.time),f.hp<1e6]})()");check(all(r),f'choc thermique : givre, puis éclat qui touche les voisins {r}')
    r=ev("(()=>{go([FTIR.circ]);const L=[foe(P.x+100,P.y),foe(P.x+250,P.y+100),foe(P.x+350,P.y-100)];step(18,true);return L.map(e=>e.hp<1e6)})()");check(all(r),f'court-circuit : l’arc saute d’ennemi en ennemi {r}')
    r=ev("(()=>{go([FTIR.sawf]);step(1,true);const b=G.pb[0];let s=new Set(),mx=0;for(let i=0;i<260&&G.pb.includes(b);i++){step(1);s.add(b.sw.ph);mx=Math.max(mx,b.x)}return[[...s].join(),mx>P.x+100,!G.pb.includes(b),dist(b.x,b.y,P.x,P.y)<60]})()");check(r[0]=='go,spin,back' and all(r[1:]),f'scie volante : elle va, tourne, revient {r}')
    r=ev("(()=>{go([FTIR.ghand]);step(1,true);const b=G.pb[0],e=foe(P.x+200,P.y-110);step(150);return[e.hp<1e6,b.gh.v>0]})()");check(all(r),f'main fantôme : elle se dirige vers l’ennemi {r}')
    r=ev("(()=>{go([FTIR.spore]);const e=foe(P.x+100,P.y),f=foe(P.x+190,P.y+60);step(20,true);step(20);const a=G.spH.length;step(100);return[a>=1,f.hp<1e6]})()");check(all(r),f'spores : elles gagnent les voisins {r}')
    check(ev("(()=>{for(const id of FTIRS)for(const o of TIRN){go([id,o]);foe(P.x+150,P.y);step(100,true);step(40);draw()}return !isNaN(R().enemies[0].hp)})()"),'chaque tir de fusion se cumule avec les six tirs modifiés récents')
    # refus
    r=ev("(()=>{go([]);const q=(id,o)=>fusNo({...makeMon(id,9),...o});return[q(1),q(144),q(151),q(152),q(3,{ko:true}),q(3,{orb:{}}),q(3),q(16)]})()");check(all(r[:6]) and r[6]=='' ,f'refus : à faire évoluer, légendaire, Croo, fusion, K.O., orbe {r}')
    fin=ev("(()=>{const f=t=>DEX.filter(d=>!isMythe(d)&&fusLast(d)&&hasT(d,t)).map(d=>d.id);return Object.fromEntries(TK.map(t=>[t,f(t)]))})()")
    # recettes
    r=ev("(f)=>FUSR.map(q=>{const a=f[q.t[0]][0],b=f[q.t[1]].find(x=>x!==a);return fusRecs({id:a},{id:b}).some(z=>z.id===q.id)&&fusRecs({id:b},{id:a}).some(z=>z.id===q.id)})",fin);check(all(r),f'les six recettes marchent dans les deux sens {r}')
    A,B=[x for x in fin['feu'] if x not in fin['elec']][0],[x for x in fin['elec'] if x not in fin['feu']][0]
    r=ev("([a,b])=>{const r=duo(a,b,{a:.2});G.team[0].ab=['feu:0'];G.team[1].ab=['elec:1'];G.team[0].held='croc';const res=fuse(r,0,1),m=G.team[0];return[res.ok,m.id,m.lvl,G.team.length,m.ab.join(),m.pas.includes(FTIR.rocket),G.charms.includes('croc'),G.act,r.fus.used,!!Store.caught[152],fuse(r,0,1)===null,m.hp===m.max]}",[A,B])
    check(r[0] and r[1]==152 and r[2]==15 and r[3]==2 and r[4]=='feu:0,elec:1' and all([r[5],r[6],r[7]==0,r[8],r[9],r[10],r[11]]),f'réussite : Mastobus, niveau entre les deux, les parents disparaissent {r}')
    r=ev("([a,b])=>{const r=duo(a,b,{a:.4,b:.3,c:.1});const res=fuse(r,0,1);return[res.ok,res.won,G.team.length,G.team[0].id,G.team[0].pas.includes(FTIR.rocket)]}",[A,B]);check(r==[False,True,2,A,True],f'échec puis second tirage gagné : le parent garde le tir de fusion {r}')
    r=ev("([a,b])=>{const r=duo(a,b,{a:.4,b:.41,c:.9});G.act=0;const n=G.team[1].pas.length,res=fuse(r,0,1);return[res.ok,!!res.won,G.team.length,G.team[0].id,G.team[0].pas.length===n,G.act]}",[A,B]);check(r==[False,False,2,B,True,0],f'les deux tirages ratés : l’autre parent ressort tel quel {r}')
    r=ev("([a,b])=>{const r=duo(a,b,{a:.4});G.team[1].held='noyau';G.charmSeen=['noyau'];const p=fusChance(G.team[0],G.team[1]),res=fuse(r,0,1);return[p,res.ok,G.charms.includes('noyau'),ownedCharms().includes('noyau'),G.charmSeen.includes('noyau')]}",[A,B]);check(r==[.5,True,False,False,False],f'noyau de fusion : 50 %, puis il se brise {r}')
    C,D=[x for x in fin['combat']][0],[x for x in fin['insecte']][0]
    r=ev("([a,b])=>{const r=duo(a,b,{a:0,b:.1,c:.1});G.team[0].held='noyau';const p=fusChance(G.team[0],G.team[1]),n=fusRecs(G.team[0],G.team[1]).length,res=fuse(r,0,1),d=sp(b);return[n,p,res.ok,res.won,!isFTir(res.shot),[d.type,d.type2].includes(res.shot.split(':')[1]),ownedCharms().includes('noyau')]}",[C,D]);check(r==[0,0,False,True,True,True,True],f'sans recette : pas d’exclusive, un tir du type du parent perdu, le noyau n’est pas gâché {r}')
    # recharger ne change rien
    r=ev("([a,b])=>{const r=duo(a,b,{});r.type='fusion';delete r.fus;r.init=false;enter(r.gx+','+r.gy,null);const f=JSON.stringify(r.fus);saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return[!!r.fus,JSON.stringify(s).includes(f)]}",[A,B]);check(all(r),f'les tirages sont enregistrés avec la salle {r}')
    r=ev("([a,b])=>{const r=duo(a,b,{a:.1});r.type='fusion';fuse(r,0,1);const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return[s.team[0].id,s.team[0].pas.includes(FTIR.rocket)]}",[A,B]);check(r==[152,True],f'l’exclusive et son tir survivent à un rechargement {r}')
    check(ev("(()=>{const f={rooms:{'0,0':{gx:0,gy:0,type:'start',cleared:true},'1,0':{gx:1,gy:0,type:'pension',cleared:true}},cur:'0,0'};sanitizeFloor(f);return f.rooms['1,0'].type==='fusion'})()"),'une ancienne partie avec une pension reçoit une machine à la place')
    # interface
    r=ev("([a,b])=>{const r=duo(a,b,{a:.4,b:.3});r.type='fusion';P.x=FPL.x;P.y=FPL.y;r.onF=false;step(1);const m=G.mode==='play';specialUpd(r,.01);r.onF=false;specialUpd(r,.01);const o=G.mode;const K=c=>fusKey({code:c});draw();K('Digit1');K('Digit2');draw();K('Enter');const s=G.fus.sure,n=G.team.length;draw();K('Enter');const ph=G.fus.ph,n2=G.team.length;return[o,s,n,ph,n2]}",[A,B]);check(r==['fusion',True,3,'anim',2],f'la plaque ouvre la machine ; deux validations avant de lancer {r}')
    for k in range(260):
        pg.wait_for_timeout(5);ev("(()=>{G.fus.fast=true;G.fus.last-=50;draw()})()")
        if ev("G.fus.ph")=='end':break
    check(ev("G.fus.ph")=='end','l’animation va au bout');ev("fusKey({code:'Space'})");check(ev("G.mode")=='play','puis le jeu reprend')
    check(ev("(()=>{const r=R();r.onF=false;specialUpd(r,.01);return G.mode==='play'})()"),'une seule fusion par machine')
    # machine solide
    r=ev("(()=>{T.newGame(16);G.intro=null;G.mode='play';tstFusRoom();const r=R(),o=[];r.fus.used=true;for(let x=IX0+16;x<=IX1-16;x+=9)for(let y=IY0+16;y<=IY1-16;y+=9){P.x=x;P.y=y;G.mode='play';for(let k=0;k<3;k++)update(1/60);if(P.x>FBOX.x0+2&&P.x<FBOX.x1-2&&P.y>FBOX.y0+2&&P.y<FBOX.y1-2)o.push([x,y]);if(P.x<IX0||P.x>IX1||P.y<IY0||P.y>IY1)o.push('mur')}return o})()");check(not r,f'la machine entière est solide {r[:3]}')
    r=ev("(()=>{const go=(x0,y0,seq,ok)=>{P.x=x0;P.y=y0;G.mode='play';for(const[k,n]of seq){keys[k]=true;for(let i=0;i<n;i++)update(1/60);keys[k]=false}return ok()};return[go(CX,IY0+18,[['KeyD',95],['KeyS',160]],()=>P.x>FBOX.x1&&P.y>FBOX.y1),go(CX,IY1-20,[['KeyW',200]],()=>P.y>=FBOX.y1)]})()");check(all(r),f'on en fait le tour depuis la porte du haut, et elle arrête depuis le bas {r}')
    ev("(()=>{tstTab=4;const c=tstCols();for(const[,l]of c)for(const[n,f]of l){f();G.mode='test';draw()}G.mode='play'})()");check(ev("tstCols().length===2&&(tstTab=3,tstCols().length===TST_ACTS.length-2-11)"),'mode test : onglet Fusion, l’onglet Tirs ne change pas')
    r=ev("(()=>{const o=[];for(let i=0;i<25;i++){T.newGame(16);G.intro=null;G.mode='play';if(i%5===4)startFinal&&tstFloor(9);openTest();G.mode='test';const b=tstFind('Aller dans une salle');tstClick({x:b.x+5,y:b.y+5});const r=R(),n=G.team.length;for(let k=0;k<20;k++)update(1/60);draw();const m=G.mode;keys.KeyW=true;for(let k=0;k<90&&G.mode==='play';k++)update(1/60);keys.KeyW=false;const f=G.mode;fusToggle(G.team.findIndex(q=>!fusNo(q)));o.push(r.type==='fusion'&&!r.locked&&n>=2&&m==='play'&&f==='fusion'&&G.team.filter(q=>!fusNo(q)).length>=2&&Object.values(G.rooms).includes(r));if(G.mode==='fusion')closeFusion()}return o})()");check(all(r),f'mode test : aller dans une salle de fusion, puis marcher sur la plaque ({sum(r)}/25)')
    check(ev("encyCats().find(c=>c.k==='fus').list.length===6"),'l’encyclopédie a sa page de recettes')
    r=ev("(()=>{let n=0;for(let i=0;i<60;i++){G.floor=1+i%8;const f=genFloor();const R=Object.values(f&&f.rooms||f||G.rooms);if(R.some(r=>r.type==='fusion'))n++;if(R.some(r=>r.type==='pension'))n=-99}return n})()");check(r>5,f'la salle apparaît dans les couches, plus aucune pension ({r}/60)')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nFUSION :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
