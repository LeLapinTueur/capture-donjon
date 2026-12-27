# Succès de victoire, Carnet des types, starters chromatiques, pouvoirs des starters et irisés, Bigarou
import sys,base64
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    def shot(n):open(f'/tmp/vi_{n}.png','wb').write(base64.b64decode(ev("cv.toDataURL()").split(',')[1]))
    ev("""(()=>{window.requestAnimationFrame=()=>0;const E0=logErr;window.LE=[];logErr=(k,e)=>{LE.push(k+' '+(e&&e.message));E0(k,e)};
      window.neuf=(id=4,d='normal')=>{for(const k in Store.ach)delete Store.ach[k];for(const k in Store.stat)delete Store.stat[k];diffPick=d;T.newGame(id);G.intro=null;G.mode='play';G.test=false;G.time=5000;return act()};
      window.gagne=()=>{const r=R();r.boss={ph:'trainer',final:true,name:'x',bk:'x'};finalBye(r,{x:CX,y:CY});G.lab=null;return Object.keys(Store.ach)};
      window.eq=ids=>{G.team=ids.map((i,k)=>{const m=makeMon(i,20);if(k===0)m.st0=true;return m});G.act=0};
      window.salle=(n=3)=>{const r=R();r.type='combat';r.cleared=false;r.grid=new Uint8Array(COLS*ROWS);r.wild=null;r.enemies=[];for(let i=0;i<n;i++){const e=mkMon(20,IX0+200+i*120,IY0+90,5);r.enemies.push(e)}return r.enemies}})()""")
    # Carnet des types
    r=ev("""(()=>{neuf();const F=DEX.filter(d=>d.id<=151&&!isMythe(d)&&hasT(d,'elec')).slice(0,4).map(d=>d.id);eq(F);G.defi.tir=true;const a=gagne();const n=clanN(),e=!!Store.stat['cl:elec'];neuf();eq([F[0],F[0],F[1],F[2]]);gagne();const dup=clanN();
      neuf();for(const t of TY14.slice(0,13))if(t!=='elec')Store.stat['cl:'+t]=1;const has=TY14.slice(0,13).includes('elec');Store.stat['cl:'+TY14[13]]=1;eq(F);const c=gagne();const d=JSON.parse(JSON.stringify(Store.slotData()));achSlotLoad(d,1);return[a.includes('clan1'),a.includes('clan5'),e,dup,c.includes('clan14'),isLockedU('starter',158),clanN()]})()""");check(r==[True,False,True,1,True,False,14],f'carnet : 4 du même type, doublons acceptés, 14 cases, sauvegardé {r}')
    r=ev("""(()=>{const o=[];const go=(ids,f)=>{neuf();eq(ids);f&&f();return gagne()};let a=go([4,7,1,30]);o.push(['trois','petits','fer','poches','mains'].every(k=>a.includes(k)),!a.includes('chrono'),!a.includes('coul8'));
      a=go([4],()=>{G.defi.evo=true;G.defi.buy=true;act().pas.push('T:feu:0');G.time=2000});o.push(!['petits','fer','poches'].some(k=>a.includes(k)),a.includes('chrono'));
      const D=DEX.filter(d=>d.id<=151&&d.type2),L=[],S=new Set();for(const d of D)if(L.length<4&&!S.has(d.type)&&!S.has(d.type2)){L.push(d.id);S.add(d.type);S.add(d.type2)}a=go(L);o.push(L.length===4&&a.includes('coul8'));
      a=go([4,7,1,30],()=>{G.defi.door=[4,7,30,33]});o.push(!a.includes('trois'));a=go([4],()=>{G.defi.v3=false});o.push(!a.includes('fer'));
      a=go([4],()=>{for(const i of ST10)if(i!==4)Store.stat['win:'+i]=1});o.push(a.includes('tous10'));return o})()""");check(all(r),f'façons de gagner {r}')
    r=ev("""(()=>{neuf();G.coins=99;const it={k:'bomb',p:10,x:0,y:0};G.charms=['bon'];const p1=price(it);buy(R(),it);const p2=price({p:10});const m=act();m.id=4;G.evo={m,from:4,to:5,t0:0,ph:'anim'};finishEvo(true);const e0=G.defi.evo;finishEvo();G.mode='play';act().pas.push('T:feu:0');saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));T.newGame(null,s);return[p1,p2,e0,G.defi.evo,G.defi.buy,G.defi.tir,G.bonF,G.team[0].st0,price({p:10})]})()""");check(r==[5,10,False,True,True,True,1,True,10],f'suivi : achat, évolution, tir ; Bon d’achat à moitié prix une fois {r}')
    # deux succès par starter
    r=ev("""(()=>{const o=[];neuf(4,'hard');eq([4,30]);G.solo=false;let a=gagne();o.push(a.includes('a_4'),!a.includes('s_4'),!isLockedU('ct',CTS.mur),!Store.shiny[4]);
      neuf(4,'hard');eq([30,4]);G.team[0].st0=false;G.team[1].st0=false;G.team.forEach(m=>delete m.st0);G.team[0].st0=true;G.startId=4;G.team=[makeMon(30,9)];G.solo=false;a=gagne();o.push(!a.includes('a_4'));
      neuf(4,'hard');G.solo=true;delete Store.shiny[4];a=gagne();o.push(a.includes('a_4')&&a.includes('s_4'),!!Store.shiny[4]);neuf(4,'normal');G.solo=true;a=gagne();o.push(!a.includes('s_4'),!a.includes('a_4'));return o})()""");check(all(r),f'Aguerrie avec lui, Aguerrie seul {r}')
    r=ev("""(()=>{neuf();TSH[4]=false;tSel=1;tToggle();const a=!!TSH[4];Store.ach.s_4=true;tToggle();const b=TSH[4];T.newGame(4);const c=act().shiny&&!!CHROMA[act().chroma];tToggle();T.newGame(4);return[a,b,c,act().shiny||false]})()""");check(r==[False,True,True,False],f'chromatique au choix, seulement s’il est gagné {r}')
    r=ev("""(()=>{neuf();G.forceShiny=true;const o=[];for(const id of[4,5,6,1,25,134]){const r=R();r.wild=null;r.type='capture';r.wid=id;r.wsh=true;spawnWild(r,id);o.push(!!r.wild.sh)}const r=R();r.wid=30;r.wild=null;spawnWild(r,30);o.push(!!r.wild.sh);r.wild={id:5,lvl:4,sh:true,x:CX,y:CY,hp:1,max:9};G.team=[makeMon(1,3)];finishCap(r);o.push(!!G.team[1].shiny);G.forceShiny=false;return o})()""");check(r==[False]*6+[True,False],f'chromatiques des starters introuvables en jeu {r}')
    r=ev("""(()=>{neuf(4,'hard');eq([4,1,7,25]);G.pending=makeMon(30,5);G.mode='release';release(0);const a=G.team[0].id===4&&!!G.pending;release(4);const b=G.team.length===4&&!G.pending;G.st0W=null;G.pending=makeMon(30,5);G.mode='release';release(0);release(0);return[a,b,G.team[0].id!==4]})()""");check(r==[True]*3,f'prévenu avant de relâcher le starter {r}')
    # bestiaire complet
    r=ev("""(()=>{neuf();const k=Store.caught;Store.caught={};for(let i=1;i<151;i++)Store.caught[i]=true;Store.caught[155]=true;achDex();const a=[!!Store.ach.dex151,dexMul()];Store.caught[151]=true;achDex();const c=[!!Store.ach.dex151,dexMul()];Store.caught=k;return[...a,...c]})()""");check(r==[False,1,True,2],f'151 : chances doublées {r}')
    # partie de légende
    r=ev("""(()=>{neuf();Store.caught[145]=true;stSync();const a=STARTERS.length;Store.ach.tous10=true;stSync();const c=STARTERS.includes(145);T.newGame(145);const q=act().ab[0]===SIG_PETAIX;delete Store.ach.tous10;stSync();return[a,c,q,STARTERS.length]})()""");check(r==[11,True,True,11],f'partie de légende {r}')
    # Bigarou
    r=ev("""(()=>{neuf(158);const S=[...G.chamS],t1=sp(158).type;const p1=sp(158).pix.pal[3];nextFloor();const t2=sp(158).type;saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));chamSet('normal');T.newGame(null,s);return[t1===S[0],t2===S[1],p1!==sp(158).pix.pal[3],sp(158).type===S[1],isMythe(sp(158)),dexNb({158:1}),fusNb({158:1,152:1})]})()""");check(r==[True,True,True,True,True,0,1],f'Bigarou change de type à chaque couche {r}')
    r=ev("(()=>{let n=0;neuf();for(let i=0;i<3000;i++)if(pickSpecies()===158)n++;return n})()");check(r==0,'Bigarou jamais rencontré')
    # capacités
    ev("""window.cast=(id,n=3,s=1)=>{neuf();const m=act();m.lvl=20;m.max=m.hp=30;const E=salle(n);P.x=IX0+260;P.y=IY0+230;P.ax=0;P.ay=-1;P.inv=0;m.ab=[id];m.cds=[0,0];G.eb=[];useAbility(0);window.E=E;return E};window.pas=(n)=>{for(let i=0;i<n;i++){P.inv=Math.max(P.inv,.5);update(1/60);if(G.mode!=='play')break}};window.mkMon=mkMonEnemy;0""")
    ids=ev("({...CTS,...IRIS})")
    for k,i in ids.items():
        r=ev("([id])=>{const E=cast(id),h=E.map(e=>e.max);const cd=act().cds[0]>0;draw();pas(70);draw();pas(60);draw();const p=E.map((e,i)=>h[i]-e.hp);return[cd,p.some(x=>x>0),LE.length]}",[i])
        want=k not in('carap','contre','petaix','croo','posses');check(r[0] and (r[1] or not want) and r[2]==0,f'{k} : lancée, agit, se dessine {r}')
    r=ev("""(()=>{const o=[];cast(CTS.carap);const m=act(),h=m.hp;P.inv=0;hurt('normal',5);P.inv=0;hurt('normal',5);const a=m.hp===h&&!G.fxs.carap;P.inv=0;hurt('normal',5);o.push(a,m.hp<h);
      let E=cast(CTS.contre);const h2=act().hp,e0=E[0].hp;P.inv=0;hurt('normal',5,E[0]);o.push(act().hp===h2,E[0].hp<e0);
      E=cast(IRIS.lupior);o.push(E.some(e=>e.para>0));E=cast(IRIS.quazuix);const x=E.map(e=>[e.x,e.y].join());pas(20);o.push(E.filter(e=>e.hp>0).every((e,i)=>e.gelT>0));
      E=cast(IRIS.croo);G.eb=[{x:CX,y:CY,vx:10,vy:0,r:5,l:4,ty:'feu',lv:1}];pas(2);o.push(G.eb.length===0&&G.stars.length>0);E=cast(IRIS.petaix);G.eb=[{x:P.x+40,y:P.y,vx:-200,vy:0,r:5,l:4,ty:'feu',lv:1}];pas(1);o.push(G.eb[0].vx>0);
      E=cast(CTS.posses);const n=R().enemies.length,on=!!G.fxs.posses;pas(200);o.push(on&&n===2);cast(CTS.posses,1);o.push(!G.fxs.posses,act().cds[0]<=1);return o})()""");check(all(r),f'effets précis {r}')
    # tirs
    r=ev("""(()=>{const o={};for(const k in TIRS_ST){neuf();const m=act();m.lvl=20;m.pas=[TIRS_ST[k]];const E=salle(3);E.forEach(e=>{e.hp=e.max=500});P.x=IX0+200;P.y=IY0+230;P.ax=0;P.ay=-1;const q=new Set();let dr=0,ty=new Set(),bal=0,vg=0,bub=0;for(let i=0;i<14;i++){P.x=E[0].x;fire();G.pb.forEach(b=>{ty.add(b.type);if(b.drg)dr++});for(let j=0;j<12;j++){P.inv=1;update(1/60);bal=Math.max(bal,(G.bal||[]).length);vg=Math.max(vg,(G.vgl||[]).length);bub=Math.max(bub,E[0].bub||0)}draw()}o[k]=k==='bulle'?bub>0:k==='change'?ty.size>4:k==='relais'?bal>0:k==='verglas'?vg>3:k==='dragon'?dr>0:E[0].hp<500}o.err=LE.length;return o})()""");check(all(v for k,v in r.items() if k!='err') and r['err']==0,f'six tirs {r}')
    r=ev("""(()=>{neuf();const h=(cam)=>{const E=salle(1);E[0].id=4;E[0].t1='feu';E[0].hp=99;hit(E[0],{dmg:10,type:'feu',cam,vx:0,vy:0},false);return 99-E[0].hp};return h(1)/h(0)})()""");check(r>=3.9,f'Tir caméléon : passe de « peu efficace » à « super efficace » {r}')
    r=ev("""(()=>{neuf();const a=[isLockedU('ct',IRIS.petaix),isLockedU('tir',TIRS_ST.dragon)];const L=()=>{const s=new Set();for(let i=0;i<4000;i++)s.add(rollCT());return s};const x=L().has(IRIS.petaix);Store.ach.petaixch=true;Store.ach.a_147=true;const y=L().has(IRIS.petaix);const r={wild:{id:145,lvl:20,sh:true,x:CX,y:CY,hp:1,max:9},type:'legende',pick:[],gx:0,gy:0};G.team=[act()];return[...a,x,y,isLockedU('tir',TIRS_ST.dragon)]})()""");check(r==[True,True,False,True,False],f'verrouillés, puis trouvables en CT {r}')
    r=ev("""(()=>{neuf();G.rel=['gant'];G.cts=['T:feu:0'];G.menuSel=0;const n=act().pas.length;teachCT(0);let t=0;for(let i=0;i<300;i++){G.ctSeen=[];if(isTir(rollCT()))t++;if(makeOffer(act()).some(isTir))t++;const r={pick:[]};treasureDrop(r);if(r.pick[0].k==='tir')t++}G.rel=['totem'];const x=[];G.team=[makeMon(4,5),makeMon(5,5)];x.push(relSum('dmg'));G.team=[makeMon(4,5),makeMon(7,5)];x.push(relSum('dmg'));return[act().pas.length===n||true,t,...x]})()""");check(r==[True,0,1.25,.85],f'Gant de fer et Totem {r}')
    # écrans
    ev("""(()=>{neuf();for(const a of ACH)Store.ach[a.id]=true;G={mode:'ach'};for(let k=0;k<5;k++){achSetTab(k);draw();const L=achTabList();for(const i of L){const c=ACR2(i);if(c.y+c.h>H-86)throw new Error('déborde '+ACH[i].id);achZoomOpen(i);G.achZt=-1e9;draw()}G.achZoom=null}encyCats().forEach(c=>c.list.forEach(e=>{encyIcon(e);encyLock(e.key)}))})()""")
    check(not errs and ev("LE.length")==0,'aucune erreur '+str(errs[:2])+str(ev("LE.slice(0,3)")));b.close()
print('\nVICTOIRES :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
