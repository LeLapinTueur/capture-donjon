/* Capture Donjon — jeu/couches.js */
function genFloor(){
 if(G.floor>=9){G.rooms={'0,0':{gx:0,gy:0,type:'start',cleared:true},'1,0':{gx:1,gy:0,type:'shop',cleared:true},'0,-1':{gx:0,gy:-1,type:'final',cleared:false,finIds:finalPool()}};G.roomsFloor=G.floor;G.trap=null;G.rumor=false;return}
 const K=(x,y)=>x+','+y,extras=[];if(Math.random()<.45)extras.push('autel');if(Math.random()<.35)extras.push('fusion');if(G.floor>=2&&Math.random()<.4)extras.push('arene');
 const hasCap=CAP_SURE.includes(G.floor)||Math.random()<.3||pity>=2,prison=hasCap&&G.floor>1&&Math.random()<.4;if(hasCap)pity=0;else pity++;
 const want=['shop',...(hasCap?[prison?'prison':'capture']:[]),'tresor',...extras];let rooms,best=null;
 for(let att=0;att<120;att++){rooms={'0,0':{gx:0,gy:0,type:'start'}};const list=[[0,0]],target=6+Math.min(G.floor,4)+extras.length+(att>30?2:0)+(att>70?2:0);let tries=0;
  while(Object.keys(rooms).length<target&&tries<6000){tries++;const[bx,by]=pick(list),[dx,dy]=pick(DIRS),nx=bx+dx,ny=by+dy;
   if(rooms[K(nx,ny)])continue;if(DIRS.filter(([a,b])=>rooms[K(nx+a,ny+b)]).length>1&&tries<4000)continue;rooms[K(nx,ny)]={gx:nx,gy:ny,type:'combat'};list.push([nx,ny])}
  const all=Object.values(rooms).filter(r=>r.type!=='start'),nbs=r=>DIRS.map(([a,b])=>rooms[K(r.gx+a,r.gy+b)]).filter(Boolean),deg=r=>nbs(r).length;
  const dd={'0,0':0},q=[rooms['0,0']];while(q.length){const c=q.shift();for(const n of nbs(c))if(dd[K(n.gx,n.gy)]==null){dd[K(n.gx,n.gy)]=dd[K(c.gx,c.gy)]+1;q.push(n)}}
  const bo=[...all].sort((a,b)=>(deg(b)===1)-(deg(a)===1)||dd[K(b.gx,b.gy)]-dd[K(a.gx,a.gy)])[0];
  if(nbs(bo).some(n=>n.type==='start'))continue;bo.type='boss';
  // les salles spéciales : jamais collées au boss ni à une autre salle spéciale
  const ok=r=>r.type==='combat'&&deg(r)===1&&!nbs(r).some(n=>n.type!=='combat'&&n.type!=='start');
  const order=[...all.filter(r=>deg(r)===1),...all.filter(r=>deg(r)!==1)].filter(r=>r!==bo);const pre=order.filter(r=>deg(r)===1).sort(()=>Math.random()-.5),rest=order.filter(r=>deg(r)!==1).sort(()=>Math.random()-.5),cand=[...pre,...rest];
  let placed=0;for(const ty of want){const r=cand.find(r=>ok(r)&&(ty!=='autel'||!rooms[K(r.gx,r.gy-1)]));if(!r)break;r.type=ty;placed++}
  const keep=nbs(bo).every(n=>n.type==='combat');
  if(placed===want.length&&keep){best=null;break}
  if(!best||placed>best.placed)best={rooms:JSON.parse(JSON.stringify(rooms)),placed}}
 if(best){rooms=best.rooms}
 /* grandes salles à la Isaac : de temps en temps une salle de combat plus large, plus haute, ou les deux (au plus 2 par couche) */
 {const cs=Object.values(rooms).filter(r=>r.type==='combat'&&Math.abs(r.gx)+Math.abs(r.gy)>1).sort(()=>Math.random()-.5);let nbig=0;for(const r of cs){if(nbig>=2)break;if(Math.random()<.24){r.sz=pick(['wide','wide','tall','tall','big']);nbig++}}}
 for(const r of Object.values(rooms)){r.cleared=!['combat','capture','boss','prison'].includes(r.type);if(r.type==='arene'){const l=breList().sort(()=>Math.random()-.5);r.arIds=l.slice(0,3)}if(r.type==='prison'){r.wid=pickSpecies();r.wsh=rollShiny()}if(r.type==='autel')r.eggId=eggSpecies();if(r.type==='capture'){r.wid=G.floor===1?firstCatch():pickSpecies();r.wsh=rollShiny()}if(r.type==='boss'){r.bk=bossOfFloor(G.floor);r.capRand=Math.random();r.guardIds=Array.from({length:5},()=>themedSpecies(BOSSES[r.bk].gt))}}
 for(const r of Object.values(rooms)){if((r.type==='tresor'&&G.floor>=2)||r.type==='fusion'||r.type==='autel')r.locked=true}{const cs=Object.values(rooms).filter(r=>r.type==='combat');if(cs.length)pick(cs).keyDrop=true}
 placeSecret(rooms,K);
 G.rooms=rooms;G.roomsFloor=G.floor;G.trap=null;const capT=Object.values(rooms).find(r=>r.type==='prison'||r.type==='capture');G.rumor=capT?(capT.type==='prison'?'prison':'cap'):false;
}
function enter(k,d){G.enterT=performance.now();
 if(G.cur&&G.rooms[G.cur]&&G.rooms[G.cur].grid/* couche toute neuve : pas encore de sol */&&G.ice)for(const c of G.ice)if(G.rooms[G.cur].grid[c.i]===1)G.rooms[G.cur].grid[c.i]=0;
 G.cur=k;const r=R();setGeo(r);G.pb=[];G.eb=[];G.proj=[];G.haz=[];G.rings=[];G.lobs=[];G.ice=[];G.roomShieldUsed=false;G.roomKills=0;G.strikes=[];G.streams=[];G.orbs=[];G.azones=[];G.blasts=[];G.beams=[];G.fxr=[];G.bolts=[];G.arcs=[];P.dash=null;P.trail=[];
 if(!d){P.x=CX;P.y=CY+70}else{const[dx,dy]=d;if(dx===1){P.x=IX0+P.r+6;P.y=CY}if(dx===-1){P.x=IX1-P.r-6;P.y=CY}if(dy===1){P.x=CX;P.y=IY0+P.r+6}if(dy===-1){P.x=CX;P.y=IY1-P.r-6}}
 updCam(true);G.team.forEach(m=>{m.fx=P.x;m.fy=P.y});const first=!r.visited;r.visited=true;if(!r.init)initRoom(r);
 if(first&&r.type==='start'){msg(G.floor===1?`${coucheNom(1)} : la Team Croquette a corrompu les créatures de la grotte`:`Couche ${G.floor} · ${coucheNom(G.floor)}`);if(G.rumor)msg(G.rumor==='prison'?'Des cris résonnent : la Team Croquette retient une créature prisonnière…':'Une créature saine se cache dans cette couche…');msg('Un membre de la Team Croquette garde l\'escalier de cette couche')}
 if(r.cleared||(r.type==='capture'&&r.wild))saveRun();
 if(r.fled){r.fled=0;msg('La créature sauvage s\'est enfuie pendant ton absence…')}
 if(r.type==='secret'&&!r.achSeen){r.achSeen=1;statAdd('secret')}
 if(r.type==='capture'&&r.wild&&!r.cleared)openEncounter(r,'wild');if(r.type==='prison'&&!r.cleared)openEncounter(r,'prison');
 if(r.type==='start'&&G.floor>=9&&!r.shopHint){r.shopHint=1;msg('Une dernière boutique t\'attend à droite : prépare-toi avant la Grande Porte')}
 if(r.type==='final'&&r.fin&&r.fin.ph==='door'){msg('La grande porte de la Team Croquette…');setTimeout(()=>{if(R()===r&&G.mode==='play')startFinal(r)},700)}
 if(r.type==='boss'&&!r.boss.started){r.boss.started=true;bossTalk(r,r.boss.intro,()=>startBoss(r))}
}
function lvlRef(){const fb=1+(G.floor-1)*2.5,c=G.team&&G.team.length?act().lvl:1;return Math.max(1,Math.round((fb+c)/2))}
function rollLvl(){const ref=lvlRef(),x=Math.random();if(x<.2)return{l:Math.max(1,ref-ri(1,3))};if(x<.7)return{l:Math.max(1,ref+ri(-1,1))};if(x<.95)return{l:ref+ri(2,4)};return{l:ref+ri(5,7),elite:true}}
const lvCol=l=>{const d=l-(G.team&&G.team.length?act().lvl:1);return d<=-3?'#8a8a99':d<=1?'#e8e3f0':d<=4?'#ffb347':'#ff5050'};
const EXP={chaser:3,shooter:4,bat:2,slime:4,slimelet:1,charger:6,turret:5,nest:7,fly:1,spore:4};
function levelUp(m){m.lvl++;m.evoHold=false;if(m===act())jingle('level');const gp=isSolo(m.id)&&m.lvl%SOLO_LV===0?2:1;m.pts=(m.pts||0)+gp;if(learnLevels(sp(m.id)).includes(m.lvl)){const o=makeOffer(m);if(o.length){m.offers.push(o);msg(`${sp(m.id).name} peut apprendre un pouvoir ! (F)`)}else{m.pts++;msg(`${sp(m.id).name} connaît déjà tous ses pouvoirs : +1 point de stats`)}}if(m.lvl%2===0){m.max++;m.hp++}if(m===act())txt(P.x,P.y-40,`Niveau ${m.lvl} ! +${gp} point${gp>1?'s':''} (F)`,'#9be7ff');else msg(`${sp(m.id).name} passe au niveau ${m.lvl} : +${gp} point${gp>1?'s':''} à dépenser (F)`)}
const xpFull=m=>m.lvl<50&&m.xp>=xpNeed(m.lvl);
function addXp(m,x){if(m.ko||m.lvl>=50)return;m.xp+=x;
 if(m.xp>=xpNeed(m.lvl)){while((m.ups||0)<LV_CAP&&m.xp>=xpNeed(m.lvl)&&m.lvl<50){m.xp-=xpNeed(m.lvl);m.ups=(m.ups||0)+1;levelUp(m)}if(m.xp>=xpNeed(m.lvl)){m.xp=xpNeed(m.lvl);if(!m.capMsg){m.capMsg=true;msg(`${sp(m.id).name} est au maximum pour cet étage : le niveau suivant arrivera à l'étage d'après`)}}}}
function gainXp(base,el,x,y){const c=act(),f=clamp(1+.2*(el-c.lvl),.25,2.5),xp=Math.max(1,Math.round(base*(1+.05*el)*f*PS(c).xp));addXp(c,xp);G.team.forEach((m,i)=>{if(i!==G.act&&!m.ko)addXp(m,Math.max(1,Math.round(xp*.3)))});if(x!=null)txt(x,y+18,`+${xp} xp`,'#9be7ff')}
function pickSpecies(){const f=G.floor,w={commun:60-4*f,peu:28,rare:8+3*f,legend:0,fabuleux:0};let x=Math.random()*Object.values(w).reduce((a,b)=>a+b,0),tier='commun';for(const k of TIK){x-=w[k];if(x<=0){tier=k;break}}
 const pool=DEX.filter(d=>d.tier===tier);return pick(pool.length?pool:DEX).id}
function firstCatch(){const own=new Set((G.team||[]).map(m=>m.id)),l=DEX.filter(d=>d.tier==='commun'&&d.stage===1&&!own.has(d.id));return pick(l.length?l:DEX.filter(d=>d.tier==='commun'&&d.stage===1)).id}
function spawnWild(r,fid){const id=fid||r.wid||(G.floor===1&&r.type==='capture'?firstCatch():pickSpecies()),d=sp(id),lv=Math.max(1,lvlRef()+{commun:ri(-1,1),peu:ri(0,2),rare:ri(1,3),legend:ri(4,6),fabuleux:ri(5,7)}[d.tier]),max=Math.round(20*(1+.12*(lv-1))*powK(lv)*{commun:1,peu:1.1,rare:1.25,legend:1.6,fabuleux:1.7}[d.tier]);
 r.wild={id,lvl:lv,sh:(fid||r.type!=='combat')?!!r.wsh:rollShiny(),x:CX,y:CY,r:22,hp:max,max,cd:1.6,tx:CX,ty:CY,tt:0,enr:false,burn:0,slow:0,para:0,flash:0,dash:0,dvx:0,dvy:0};r.timer=capTime();r.el=0;r.cap=null;r.cleared=false;setTimeout(()=>cry(d,false,1.1),250);G.cryT=rnd(4,5);
 if(r.wild.sh)msg(`✦ Un ${d.name} CHROMATIQUE apparaît !`);else msg(d.tier==='fabuleux'?`Un ${d.name} FABULEUX apparaît !`:d.tier==='legend'?`Un ${d.name} LÉGENDAIRE apparaît !`:`Un ${d.name} sauvage apparaît ! (${TIERS[d.tier].n})`);
 if(G.hint){G.hint=false;msg('Affaiblis-le vers la zone verte sans le mettre K.O.');msg('Puis Espace pour prendre une cupule, et une flèche pour la lancer')}
 if(!fid&&r.type==='combat'&&G.mode==='play')openEncounter(r,'wild')}
const EK={chaser:{n:3,r:13},shooter:{n:4,r:15},bat:{n:2,r:10,fly:1},slime:{n:6,r:18},slimelet:{n:2,r:11},charger:{n:6,r:16},turret:{n:6,r:16},nest:{n:8,r:18},fly:{n:1,r:7,fly:1},spore:{n:5,r:15}};
function hpGap(lv){const a=G.team&&act(),base=a?Math.max(a.lvl,lvlRef()-1):lvlRef(),g=Math.max(0,lv-base);return 1+.12*g+.015*g*g}
function mkEnemy(kind,x,y,lv,elite){const k=EK[kind];lv=lv||1;const hp=k.n*1.15*(1+.18*(lv-1))*powK(lv)*hpGap(lv)*(1+.08*(G.floor-1))*(elite?1.6:1)*DF().ehp;return{kind,x,y,r:k.r*(elite?1.2:1),fly:!!k.fly,lvl:lv,elite:!!elite,sf:1+Math.min(.4,.02*(lv-1)),hp,max:hp,cd:rnd(.8,2),burn:0,slow:0,para:0,flash:0,tx:x,ty:y,tt:0,t:rnd(0,6),st:'idle',dx:0,dy:0,flip:0}}
const SIX=TK,FLYT=['vol','spectre','fee'];
const CDB={normal:3.2,plante:2.4,eau:2.2,feu:2.6,elec:3.2,vol:3,glace:2.6,combat:3.4,poison:3,sol:3.2,psy:2.8,insecte:1.8,roche:3.4,spectre:2.6,dragon:4,tenebres:3,acier:2.8,fee:3.6};
const TELE={normal:1,plante:.55,feu:.45,elec:1,eau:.01,glace:.4,combat:.6,poison:.7,sol:.6,psy:.4,insecte:.25,roche:.9,spectre:.3,dragon:.5,tenebres:.3,acier:.4,fee:.4};
function enemySpecies(){const f=G.floor,x=Math.random(),ms=f<=1?1:f<=3?(x<.3?2:1):f<=5?(x<.25?3:2):(x<.45?3:2);const pool=DEX.filter(d=>!isMythe(d)&&SIX.includes(d.type)&&d.stage<=ms);return pick(pool.length?pool:DEX.filter(d=>SIX.includes(d.type))).id}
function mkMonEnemy(id,x,y,lv,elite){const d=sp(id),st=d.stage||1,mt=d.type2||d.type;lv=lv||1;const hp=(4+2*(st-1))*1.15*(1+.18*(lv-1))*powK(lv)*hpGap(lv)*(1+.08*(G.floor-1))*(elite?1.6:1)*(hasT(d,'roche')?1.5:hasT(d,'acier')?1.3:1)*DF().ehp;
 return{kind:'mon',id,t1:d.type,mt,st,x,y,r:(12+2*st)*(elite?1.2:1),fly:FLYT.includes(mt),under:mt==='sol',mask:mt==='eau'?M_ROCK|M_PIT:M_GROUND,lvl:lv,elite:!!elite,sf:1+Math.min(.4,.02*(lv-1)),hp,max:hp,cd:rnd(1.2,2.4),burn:0,slow:0,para:0,flash:0,tx:x,ty:y,tt:0,t:rnd(0,6),atk:null,at:0,aim:0,side:1}}
/* couche 1 adoucie : 2 ou 3 ennemis par petite salle (3 au plus), 4 ou 5 dans une grande (5 au plus), essaims compris ;
   presque pas de trous ni d'eau. Moins d'ennemis, donc plus d'expérience et de butin chacun : on arrive en couche 2 aussi fort qu'avant. */
const F1={max:r=>r.sz?5:3,xp:1.9,coin:.8,ball:.13,liq:.3};
function initRoom(r){
 r.init=true;r.enemies=[];r.pick=[];r.items=[];genGrid(r,r.type==='combat'?(Math.random()<.12?'empty':'normal'):r.type==='capture'?'light':'empty');
 if(r.type==='shop'){const SY=r.shopY=nb(r,0,-1)?[CY-106,CY-8,CY+86]:[CY-165,CY-62,CY+42];[['basic',5],['basic',5],['super',12],Math.random()<.25?['hyper',30]:['super',12]].forEach(([k,p],i)=>r.items.push({k,p,x:CX-150+i*115,y:SY[0],row:0}));[['potion',8],['rappel',10],['nectar',18],...(G.feast?[]:[['festin',50]]),['bomb',5],['pkey',7]].forEach(([k,p],i)=>r.items.push({k,p,x:CX-195+i*150,y:SY[1],row:1}));
  for(let i=0;i<3;i++){const ct=Math.random()<.5;let id=ct?rollCT():rollCharm();let kk=ct?'ct':'charm';if(!id){id=rollCT();kk='ct'}r.items.push({k:kk,id,p:(kk==='ct'?14:18)+2*G.floor,x:CX-170+i*210,y:SY[2],row:2})};if(Math.random()<.45){const it=r.items.find(i=>i.row===2&&i.x===CX-170+2*210);if(it){it.k='vit';delete it.id;it.v=rollVit();it.p=6}}else if(Math.random()<.2){const it=r.items.find(i=>i.row===2&&i.x===CX-170+210);if(it){it.k='candy';delete it.id;it.p=10+G.floor}}
  msg('Boutique : va parler aux marchands')}
 if(r.type==='combat'){
  const n0=Math.min(Math.round((3+G.floor+ri(0,1))*(r.sz==='big'?2.5:r.sz?1.75:1)),r.sz==='big'?19:r.sz?14:8),cap=G.floor===1?F1.max(r):99,n=cap<99?cap-(Math.random()<.4?1:0):n0;let nests=0;
  for(let i=0;i<n&&r.enemies.length<cap;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>200),L=rollLvl(),q=Math.random();
   if(G.floor>=2&&q<.12)r.enemies.push(mkEnemy('turret',x,y,L.l,L.elite));else if(G.floor>=3&&q<.2&&!nests++)r.enemies.push(mkEnemy('nest',x,y,L.l,L.elite));else{const id=enemySpecies(),dd=sp(id);r.enemies.push(mkMonEnemy(id,x+rnd(-8,8),y+rnd(-8,8),L.l,L.elite));if(dd.type==='insecte'&&dd.stage===1)for(let k=0;k<2&&r.enemies.length<cap;k++){const[sx,sy]=snapWalk(r,x+rnd(-40,40),y+rnd(-40,40));r.enemies.push(mkMonEnemy(id,sx,sy,Math.max(1,L.l-1)))}}}}
 rollChampions(r);
 if(r.type==='capture')spawnWild(r);
 if(r.type==='boss')initBoss(r);
 if(r.type==='final'){r.fin={ph:'door',open:0,ids:r.finIds||finalPool()}}
 if(r.type==='combat'||r.type==='capture'||r.type==='prison')growDecor(r);
 if(r.type==='combat'&&Math.random()<.04&&!r.grass)r.pick.push({x:CX+pick([-1,1])*180,y:CY+pick([-1,1])*120,k:'chest',t:'wood'});
 if(r.type==='combat'&&Math.random()<.03){const rocks=r.grid.map((v,i)=>v===1?i:-1).filter(i=>i>=0);if(rocks.length){r.gift=pick(rocks);r.giftHp=5}}
 if(r.type==='prison'){spawnPrison(r);r.pz={id:r.wid||pickSpecies(),lvl:lvlRef(),st:'cage',t:0};msg('Prison de la Team Croquette : bats les gardes et leurs créatures pour ouvrir la cage !')}
 if(r.type==='autel')msg(G.egg?'Un autel d\'offrande… mais sa niche est vide':'Un œuf est enfermé derrière une grille… L\'autel réclame des PV pour l\'ouvrir');
 if(r.type==='fusion')msg('Une machine étrange bourdonne… Marche sur la plaque pour l\'approcher');
 if(r.type==='arene'){r.ar={ph:'idle',ids:r.arIds};r.cleared=true;msg('Arène : frappe le gong pour lancer le défi')}
 if(r.type==='secret'){const x=Math.random();if(x<.45){const c=rollCharm();r.pick.push(c?{x:CX,y:CY,k:'charm',id:c,ped:true}:{x:CX,y:CY,k:'ct',id:rollCT(),ped:true})}else if(x<.7)r.pick.push({x:CX,y:CY,k:'ct',id:rollCT(),ped:true});else{for(let i=0;i<2;i++)addPick(r,CX-30+i*60,CY,'coin5');addPick(r,CX,CY+50,'superball')}if(Math.random()<.35)r.pick.push({x:CX+130,y:CY+60,k:'chest',t:'iron'});msg('Une salle secrète !')}
 if(r.type==='tresor')treasureDrop(r)
}
/* grille d'obstacles : 0 sol, 1 rocher, 2 trou, 3 eau */
const cellAt=(r,x,y)=>{if(!r.grid)return 0;const c=Math.floor((x-IX0)/TS),w=Math.floor((y-IY0)/TS);return c<0||w<0||c>=COLS||w>=ROWS?0:r.grid[w*COLS+c]};
const M_ROCK=2,M_PIT=4,M_WATER=8,M_GROUND=14;
const hasT=(d,t)=>d.type===t||d.type2===t;
function playerMask(){const d=sp(act().id);if(hasT(d,'vol'))return 0;return M_ROCK|M_PIT|(hasT(d,'eau')?0:M_WATER)}
function blocked(r,x,y,rad,mask){if(!r.grid)return false;const c0=Math.floor((x-rad-IX0)/TS),c1=Math.floor((x+rad-IX0)/TS),w0=Math.floor((y-rad-IY0)/TS),w1=Math.floor((y+rad-IY0)/TS);
 for(let w=w0;w<=w1;w++)for(let c=c0;c<=c1;c++){if(c<0||w<0||c>=COLS||w>=ROWS)continue;const t=r.grid[w*COLS+c];if(!t||!(mask&(1<<t)))continue;const rx=IX0+c*TS,ry=IY0+w*TS,nx=clamp(x,rx,rx+TS),ny=clamp(y,ry,ry+TS);if((x-nx)**2+(y-ny)**2<rad*rad)return true}return false}
function settle(e,ox,oy,rad,mask){const r=R();if(!blocked(r,e.x,e.y,rad,mask))return false;if(!blocked(r,e.x,oy,rad,mask))e.y=oy;else if(!blocked(r,ox,e.y,rad,mask))e.x=ox;else{e.x=ox;e.y=oy}return true}
const isRock=(r,x,y)=>cellAt(r,x,y)===1,inWater=(r,x,y)=>cellAt(r,x,y)===3;
function freeCell(r,pred){const cs=[];for(let i=0;i<COLS*ROWS;i++)if(r.grid[i]===0&&(!r.reach||r.reach[i])){const x=IX0+(i%COLS+.5)*TS,y=IY0+((i/COLS|0)+.5)*TS;if(!pred||pred(x,y))cs.push([x,y])}return cs.length?pick(cs):[CX,CY]}
function snapWalk(r,x,y){const t=cellAt(r,x,y);if(t===0)return[x,y];let best=[CX,CY],bd=1e9;for(let i=0;i<COLS*ROWS;i++){if(r.grid[i]!==0||(r.reach&&!r.reach[i]))continue;const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS,d=dist(x,y,cx,cy);if(d<bd){bd=d;best=[cx,cy]}}return best}
function addPick(r,x,y,k){if(r.type==='final'&&!(r.fin&&r.fin.gone)&&Math.abs(x-CX)<190)y=Math.max(y,IY0+122);[x,y]=snapWalk(r,x,y);r.pick.push({x,y,k,t0:performance.now()})}
function connected(r){const g=r.grid,N=COLS*ROWS,seen=new Uint8Array(N),st=[4*COLS+7];seen[st[0]]=1;
 while(st.length){const i=st.pop(),c=i%COLS,w=i/COLS|0;for(const[a,b]of DIRS){const cc=c+a,ww=w+b;if(cc<0||ww<0||cc>=COLS||ww>=ROWS)continue;const j=ww*COLS+cc;if(seen[j]||g[j])continue;seen[j]=1;st.push(j)}}
 r.reach=seen;let free=0,isl=[];for(let i=0;i<N;i++){if(g[i]===0&&!seen[i])isl.push(i);if(g[i]===0&&seen[i])free++}r.islands=isl;const mc=(COLS-1)/2,mr=(ROWS-1)/2,doors=[mr*COLS,mr*COLS+COLS-1,mc,(ROWS-1)*COLS+mc,mr*COLS+1,mr*COLS+COLS-2,COLS+mc,(ROWS-2)*COLS+mc];return free>=45&&isl.length<=8&&doors.every(i=>g[i]===0&&seen[i])}
function genGrid(r,style){const N=COLS*ROWS,g=new Array(N).fill(0);r.grid=g;r.reach=null;if(style==='empty')return;
 const mc=(COLS-1)/2,mr=(ROWS-1)/2,prot=new Set(),addP=(c,w)=>prot.add(w*COLS+c);
 for(let k=0;k<2;k++){addP(k,mr);addP(COLS-1-k,mr);addP(mc,k);addP(mc,ROWS-1-k)}addP(mc,mr);for(const[a,b]of DIRS)addP(mc+a,mr+b);
 const set=(c,w,t)=>{for(const[a,b]of[[c,w],[COLS-1-c,w],[c,ROWS-1-w],[COLS-1-c,ROWS-1-w]]){const i=b*COLS+a;if(!prot.has(i))g[i]=t}};
 const f1=G.floor===1;for(let tries=0;tries<40;tries++){g.fill(0);let liq=f1?(Math.random()<F1.liq?1:0):99;/* couche 1 : au plus une petite mare ou un petit trou, dans 3 salles sur 10 */
  const dens=style==='light'?ri(2,3):ri(3,4)+Math.min(G.floor,3),kinds=style==='light'?[3,3,2,1]:pick([[1,1,1,2],[1,2,2,3],[3,3,1,2],[1,1,3,3],[2,2,1],[1,1,1,1,3]]);
  for(let n=0;n<dens;n++){const t=pick(kinds);let c=ri(0,mc),w=ri(0,mr);if(t>1&&liq--<=0)continue;const len=t===1?ri(1,3):f1?ri(1,2):ri(2,4);for(let j=0;j<len;j++){set(c,w,t);if(Math.random()<.5)c=clamp(c+pick([-1,1]),0,mc);else w=clamp(w+pick([-1,1]),0,mr)}}
  if(connected(r)){if(r.islands.length&&r.pick&&Math.random()<.8){const i=pick(r.islands);r.pick.push({x:IX0+(i%COLS+.5)*TS,y:IY0+((i/COLS|0)+.5)*TS,k:pick(['coin','coin','heart','bomb','ball'])})}return}}
 g.fill(0);connected(r)}
function doorOK(n){if(!n)return false;if(n.locked&&!tryUnlock(n))return false;if(n.type!=='arene'||(n.ar&&n.ar.ph==='done'))return true;const a=act();if(a.hp>=a.max)return true;if(G.hintCd<=0){msg('L\'arène n\'accepte que les créatures en pleine forme (PV au maximum)');G.hintCd=3}return false}
function moveP(dx,dy){
 const r=R(),o=r.cleared||dazeOut(r),pr=P.r;let x=P.x+dx,y=P.y+dy;
 const inX=Math.abs(x-CX)<=DH-pr,inY=Math.abs(y-CY)<=DH-pr;
 if(y<IY0+pr&&!(o&&inX&&doorOK(nb(r,0,-1))))y=Math.max(y,IY0+pr);
 if(y>IY1-pr&&!(o&&inX&&doorOK(nb(r,0,1))))y=Math.min(y,IY1-pr);
 if(x<IX0+pr&&!(o&&inY&&doorOK(nb(r,-1,0))))x=Math.max(x,IX0+pr);
 if(x>IX1-pr&&!(o&&inY&&doorOK(nb(r,1,0))))x=Math.min(x,IX1-pr);
 if(y<IY0+pr||y>IY1-pr)x=clamp(x,CX-(DH-pr),CX+(DH-pr));
 if(x<IX0+pr||x>IX1-pr)y=clamp(y,CY-(DH-pr),CY+(DH-pr));
 const ox=P.x,oy=P.y;P.x=x;P.y=y;const pm=playerMask();if(settle(P,ox,oy,pr*.8,pm)&&G.hintCd<=0){const t=cellAt(r,x+dx*12,y+dy*12)||cellAt(r,x,y);if(t===3&&pm&M_WATER){msg('Il faut une créature Eau (nage) ou Vol (vole) pour passer');G.hintCd=4}else if(t===2&&pm&M_PIT){msg('Seul un type Vol peut survoler les trous');G.hintCd=4}else if(t===1&&!hasT(sp(act().id),'roche')){msg('Un type Roche brise les rochers en tirant, un type Vol les survole');G.hintCd=6}}
 const go=(a,b)=>enter((r.gx+a)+','+(r.gy+b),[a,b]);
 if(P.y<IY0-WT+6)go(0,-1);else if(P.y>IY1+WT-6)go(0,1);else if(P.x<IX0-WT+6)go(-1,0);else if(P.x>IX1+WT-6)go(1,0);
}
const famHas=t=>G.team.some((m,i)=>i!==G.act&&!m.ko&&(sp(m.id).type===t||sp(m.id).type2===t));
function fire(){P.atkT=performance.now();
 const m=act(),ps=PS(m),tm=ps.tm,s=mst(m),ty=sp(m.id).type,punch=tm.punch&&(G.shotN=(G.shotN||0)+1)%4===0,d=monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*(tm.big?1.2:1)*(punch?2.5:1),pierce=s.shot==='pierce'||famHas('spectre')||!!ps.pierce,home=s.shot==='home'?3.2:Math.max(famHas('psy')?1.2:0,ps.home);
 const base=Math.atan2(P.ay,P.ax),offs=s.shot==='spread'?[-.22,0,.22]:s.shot==='rapid'?[rnd(-.08,.08)]:[0],N='normal',par=s.shot==='duo'?(tm.twin?[[-15,N],[-5],[5],[15,N]]:[[-5.5],[5.5]]):s.shot==='twin'?(tm.twin?[[-11],[0,N],[11]]:[[-7],[7]]):tm.twin?[[-7],[7,N]]:[[0]];const offT=offs.map(()=>null);for(let k=0;k<ps.extra;k++){offs.push((k%2?-1:1)*(.3+.1*(k>>1)));offT.push('insecte')}
 const crit=(TD[ty].onhit==='crit'?.25:famHas('tenebres')?.15:0)+ps.crit;
 let mi=0;offs.forEach((o,i)=>{if(Math.abs(o)<Math.abs(offs[mi]))mi=i});let first=true;
 offs.forEach((o,oi)=>{for(const[q,qt]of par){const main=first&&oi===mi&&!qt;if(main)first=false;const a=base+o,nx=-Math.sin(a)*q,ny=Math.cos(a)*q;const c=Math.random()<crit;
  shot(a,nx,ny,c,1,false,main,offT[oi]||qt)}});
 function shot(a,nx,ny,c,k,small,main,tyo){const bt=tyo||ty;const v=s.ss*(tm.big?.9:1),l=s.range*(tm.ghost?1.2:1),r0=(s.shot==='big'?10:s.shot==='punch'?13:6)+(tm.big?3:0)+(punch&&!small?8:0);
  G.pb.push({x:P.x+Math.cos(a)*16+nx,y:P.y+Math.sin(a)*16+ny,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,l0:l,dmg:d*(c?2:1)*k*(tm.twin&&!small?.7:1),crit:c,type:bt,added:!!tyo&&tyo!==ty,pierce,home,brk:hasT(sp(m.id),'roche')||bt==='roche'||!!ps.brk,own:true,pfx:tm.root&&main?[...ps.hitfx,['root',tm.root]]:ps.hitfx,bounce:(s.shot==='bounce'?2:0)+(tm.bnc||0),r:small?4:r0,r0:small?4:r0,hit:new Set(),fx:TD[bt].onhit==='slow'?'slow':TD[bt].onhit==='poison'?'poison':null,col:TD[bt].c,tm:main?tm:null,bnc:!!tm.bnc,kbm:punch&&!small?6:1,pn:tm.ap||0,ap:!!tm.ap,ghost:!!tm.ghost,exec:!!tm.exec,boomer:!!tm.boomer&&!small,wave:tm.wave&&!home?1:0,wb:a,wt:0,grow:!!tm.grow,d0:0})}
 if(tm.fan)for(const o of[-.5,.5])shot(base+o,0,0,false,.4,true,false,'insecte');
 if(m.shiny&&m.chroma==='tir'){G.chSide=-(G.chSide||1);shot(base+G.chSide*.16,0,0,Math.random()<crit,1,false,false)}
 if(punch){burst(P.x+Math.cos(base)*20,P.y+Math.sin(base)*20,'#ffb347',8,90);atkSnd('thud')}else shotSnd(ty,s.shot==='big'||!!tm.big);
 P.cd=s.rate/(G.buff.rate>0?G.buff.rateM:1)}
function placeIce(r,x,y){const c=Math.floor((x-IX0)/TS),w=Math.floor((y-IY0)/TS);if(c<0||w<0||c>=COLS||w>=ROWS)return;const i=w*COLS+c,mc=(COLS-1)/2,mr=(ROWS-1)/2;
 if(r.grid[i]!==0||(w===mr&&(c<=1||c>=COLS-2))||(c===mc&&(w<=1||w>=ROWS-2)))return;r.grid[i]=1;if(blocked(r,P.x,P.y,P.r*.8,M_ROCK)){r.grid[i]=0;return}G.ice.push({i,l:4});burst(IX0+(c+.5)*TS,IY0+(w+.5)*TS,'#cdeffa',8,60)}
function knock(t,dx,dy){const l=Math.hypot(dx,dy);if(l>40){dx*=40/l;dy*=40/l}const r=R(),ox=t.x,oy=t.y;t.x=clamp(t.x+dx,IX0+t.r,IX1-t.r);t.y=clamp(t.y+dy,IY0+t.r,IY1-t.r);if(!t.fly&&r.grid){const m=t.mask||M_GROUND;if(blocked(r,t.x,t.y,t.r*.8,m)){if(!blocked(r,t.x,oy,t.r*.8,m))t.y=oy;else if(!blocked(r,ox,t.y,t.r*.8,m))t.x=ox;else{t.x=ox;t.y=oy}}}}
function nearest(x,y,max,fam){const r=R(),c=r.enemies.filter(e=>!e.under&&!(e.ghost>0));if(r.wild&&!r.cap&&!(fam&&r.wild.hp/r.wild.max<=.25))c.push(r.wild);let best=null,bd=max;for(const t of c){const d=dist(x,y,t.x,t.y);if(d<bd){bd=d;best=t}}return best}
function ownMult(t){const ps=PS(),a=act();let k=1;for(const[c,v]of ps.vs)if((c==='burn'&&t.burn>0)||(c==='psn'&&t.psn>0))k*=v;if(ps.lowhp>1&&a.hp<=a.max/2)k*=ps.lowhp;if(ps.rage)k*=1+Math.min(.3,.05*(G.roomKills||0));return k}
function shotFx(b,t,wild){const tm=b.tm;if(!tm)return;const ty=b.type,c=TD[ty].c,base=b.d0||b.dmg;
 if(tm.leech){G.leechN=(G.leechN||0)+1;if(G.leechN>=tm.leech){G.leechN=0;healAct(1,'#7ad15a')}}
 if(tm.boom){novaAt(b.x,b.y,40,base*.4,'feu',{},'#ff9f43');G.shake=Math.max(G.shake,.05)}
 if(tm.chain){let o=null,bd=130;for(const e of foes())if(e!==t&&e.hp>0){const dd=dist(t.x,t.y,e.x,e.y);if(dd<bd){bd=dd;o=e}}if(o){(G.arcs=G.arcs||[]).push({x1:t.x,y1:t.y,x2:o.x,y2:o.y,l:.18,c:TD.elec.c});abHit(o,base*.5,'elec',{})}}
 if(tm.split&&!b.spl){b.spl=1;const a=Math.atan2(b.vy,b.vx),v=Math.hypot(b.vx,b.vy)*.8;for(const o of[-.75,.75])G.pb.push({x:b.x,y:b.y,vx:Math.cos(a+o)*v,vy:Math.sin(a+o)*v,l:.32,dmg:base*.35,type:'glace',pierce:false,bounce:0,r:4,hit:new Set([t]),fx:'slow',col:'#dff6ff',own:true})}
 if(tm.puddle)G.azones.push({x:t.x,y:t.y,r:26,t:2.2,tick:.3,dmg:base*.18,ty:'poison',p:{fx:'poison'}});
 if(tm.stars&&t.hp<=0)for(let k=0;k<3;k++){const a=k*2.094+rnd(0,1);G.pb.push({x:t.x,y:t.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:.9,dmg:base*.4,type:'fee',pierce:false,bounce:0,home:5,r:4,hit:new Set([t]),fx:null,col:'#ffd6f5',own:true})}}
/* nos attaques ne sont jamais nulles : contre une créature insensible, elles passent au quart. Les ennemis, eux, peuvent rester sans effet (hurt). */
const INSENS=.25;
function hit(t,b,wild){if(t.shield){if(!(t.sht>0)){txt(t.x,t.y-40,'Protégé','#9be7ff');t.sht=.5}return}const e=(wild||t.kind==='mon')?effOn(b.type,sp(t.id))||INSENS:1,d=b.dmg*e*(b.own?ownMult(t)*(PS().tyb[b.type]||1):1)*(b.exec&&!wild&&t.max&&t.hp/t.max<.3?2:1);t.hp-=d;if(e)sfx('hit',e);t.flash=e?.1:0;if(e&&b.pfx)for(const[f,pc]of b.pfx)if(Math.random()<pc){if(f==='burn')t.burn=3;if(f==='poison')t.psn=4;if(f==='frz')t.frz=2;if(f==='para'){t.para=2;txt(t.x,t.y-t.r-22,'Paralysé','#ffd23f')}if(f==='root'&&!wild){t.para=Math.max(t.para||0,1.5);txt(t.x,t.y-t.r-22,'Enlisé','#c9a25a')}}
 txt(t.x+rnd(-8,8),t.y-t.r-6,d.toFixed(1)+(b.crit?' !':''),b.crit?'#ff5e7e':e>1?'#ffb347':e<1?'#9aa4b0':'#fff');
 if(b.fx==='burn')t.burn=3;if(b.fx==='slow')t.slow=2.5;if(b.fx==='frz')t.frz=2;if(b.fx==='poison')t.psn=4;if(b.fx==='stun'&&Math.random()<.15){t.para=1.5;txt(t.x,t.y-t.r-22,'Étourdi','#ffd23f')}if(b.fx==='para'&&Math.random()<(b.pc||.3)){t.para=2.5;txt(t.x,t.y-t.r-22,'Paralysé','#ffd23f')}
 if(!wild&&t.kind!=='trainer'&&t.kind!=='turret'&&t.kind!=='nest'&&t.kind!=='spore'&&!t.atk&&!t.under&&!(t.dive>0)&&!(t.stun>0)){const kb=(b.fx==='stun'?.06:.02)*(b.kbm||1);knock(t,b.vx*kb,b.vy*kb)}
 if(t.hp<=0)wild?wildFaint():killEnemy(t)}


const ECOL={chaser:'#e0524a',shooter:'#b06bff',bat:'#8a6bd8',slime:'#7dd87d',slimelet:'#7dd87d',charger:'#b07a4a',turret:'#9aa4b0',nest:'#8a5a3c',fly:'#555',spore:'#e94444'};
function koAdd(o){(G.kos=G.kos||[]).push({...o,room:G.cur,t0:performance.now()})}
function killEnemy(e){if(e.dead)return;if(e.kind==='trainer'){bossEnd(R(),true);return}e.dead=true;if(e.kind==='mon'){const a=Math.atan2(P.y-e.y,P.x-e.x);koAdd({id:e.id,x:e.x,y:e.y+(e.fly?-10:0),s:e.r/14*SPR_K,lx:Math.cos(a),ly:Math.sin(a),corrupt:true})}sfx('kill');const r=R();e.hp=0;G.kills++;G.roomKills=(G.roomKills||0)+1;{const ps=PS();if(ps.killHeal&&G.kills%ps.killHeal===0)healAct(1);if(ps.killHealPc&&Math.random()<ps.killHealPc)healAct(1,'#ff5e7e')}if(famHas('plante')&&Math.random()<.1){addPick(r,e.x,e.y,'miniheart');burst(e.x,e.y,'#7dff8a',8,70)}burst(e.x,e.y,e.kind==='mon'?TD[e.t1].c:ECOL[e.kind],12);if(e.kind==='mon')burst(e.x,e.y,'#7a2a9a',10,90);gainXp((e.kind==='mon'?3+2*(e.st-1):EXP[e.kind])*(e.elite?3:1)*(G.floor===1&&r.type==='combat'?F1.xp:1),e.lvl,e.x,e.y);if(e.champ){champDeath(r,e);statAdd('champ');return}
 if(e.elite&&Math.random()<.08){const k=rollCharm();if(k){r.pick.push({x:e.x,y:e.y,k:'charm',id:k});msg('Un élite a lâché une breloque !')}}
 if(e.kind==='slime')for(const o of[-1,1]){const s=mkEnemy('slimelet',e.x+o*14,e.y,e.lvl);s.cd=0;r.enemies.push(s)}
 if(e.kind==='fly'&&Math.random()<.8)return;const p=Math.random();
 /* or et Cupules rares : de quoi s'offrir à peine une breloque par couche, 2 ou 3 Cupules (voir lootP) */
 const df=clamp(e.lvl-act().lvl,0,6),L=lootP(G.floor);
 if(e.elite){for(const o of[-10,10])addPick(r,e.x+o,e.y,'coin');if(Math.random()<L.elite)addPick(r,e.x,e.y+14,Math.random()<.5?'superball':'ball');return}
 if(p<.03)addPick(r,e.x,e.y,'bomb');else if(p<.045)addPick(r,e.x,e.y,'pkey');else if(p<.058)addPick(r,e.x,e.y,'vit');else if(p<.064)addPick(r,e.x,e.y,'candy');else if(p<.134)addPick(r,e.x,e.y,'heart');
 else{const q=Math.random(),cb=L.ball*(1+df*.12);if(q<cb)addPick(r,e.x,e.y,df>=3&&Math.random()<.35?'superball':'ball');else if(q<cb+L.coin)addPick(r,e.x,e.y,'coin')}}
/* chances par ennemi : elles baissent avec les couches, car il y a de plus en plus d'ennemis */
const lootP=f=>({coin:f===1?F1.coin:.48/(1+.2*(f-1)),ball:f===1?F1.ball:.07/(1+.6*(f-1)),elite:.14});
function wildFaint(){const r=R(),w=r.wild;koAdd({id:w.id,x:w.x,y:w.y,s:1.45*SPR_K,sh:w.sh});gainXp(10,w.lvl,w.x,w.y);burst(w.x,w.y,TYPES[sp(w.id).type].c,26,180);msg(`Le ${sp(w.id).name} sauvage est K.O. : capture ratée`);
 addPick(r,w.x,w.y+20,'coin');r.wild=null;clearRoom(r)}
function clearRoom(r){if(!r.cleared&&G.team&&['combat','boss','prison','arene'].includes(r.type)){if(G.egg)eggTick();if(G.pension){const pm=G.pension;addXp(pm,Math.round(xpNeed(pm.lvl)*.4))}}r.cleared=true;r.openT=performance.now();if(G.team&&R()===r)for(const[dx,dy]of DIRS)if(nb(r,dx,dy)){const x=dx?(dx<0?IX0-WT/2:IX1+WT/2):CX,y=dy?(dy<0?IY0-WT/2:IY1+WT/2):CY;burst(x+dx*-20,y+dy*-20,'#b8a88a',14,120)}if(G.team&&PS().hydra){const a=act();if(Math.random()<(offType(a,'eau')?.25:1/3)&&a.hp<a.max){a.hp=Math.min(a.max,a.hp+2);txt(P.x,P.y-30,'+2 PV (Hydratation)','#5ce1e6');burst(P.x,P.y,'#5ce1e6',10)}}setTimeout(()=>{if(G.mode==='play'&&R()===r)evoQueue()},900);if(G.team)G.team.forEach(m=>{if(m.rcd)m.rcd=m.rcd.map(v=>Math.max(0,v-1))});if(G.team&&PS().roomHeal)healAct(1);if(G.team&&famHas('fee')){const a=act();if(a.hp<a.max){a.hp=Math.min(a.max,a.hp+1);txt(P.x,P.y-26,'+1 PV','#ffa8e0')}}if(!G.trap&&r.type==='boss')openStairs(r,G.cur);if(G.team&&R()===r)setTimeout(()=>{if(G.team&&R()===r&&G.mode!=='over')saveRun()},1200)}
function tick(t,wild,dt){if(t.sht>0)t.sht-=dt;if(t.shield){t.burn=0;t.psn=0}t.flash=Math.max(0,t.flash-dt);t.slow=Math.max(0,t.slow-dt);t.para=Math.max(0,t.para-dt);t.frz=Math.max(0,(t.frz||0)-dt);
 const dot=(t.burn>0?.6:0)+(t.psn>0?.9:0);if(t.burn>0)t.burn-=dt;if(t.psn>0)t.psn-=dt;if(dot){const nh=t.hp-dot*dt;t.hp=wild?Math.max(Math.min(t.hp,1),nh):nh;if(!wild&&t.hp<=0)killEnemy(t)}}
let shotLv=1;function eshot(x,y,a,s,c,home,ty,r=7){G.eb.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r,l:4,c,home,ty,lv:shotLv})}
function wildAttack(w){shotLv=w.lvl;const a=Math.atan2(P.y-w.y,P.x-w.x),d=sp(w.id),t=d.type,c=TD[t].c,pat=TD[t].pat,sh=(ang,v,h,r)=>eshot(w.x,w.y,ang,v,c,h,t,r);
 if(pat==='fan'){for(const o of[-.3,-.1,.1,.3])sh(a+o,230);w.cd=1.6}
 else if(pat==='ring'){const o=rnd(0,1);for(let i=0;i<10;i++)sh(o+i*Math.PI/5,170);w.cd=2.3}
 else if(pat==='seeds'){for(const o of[-.25,0,.25])sh(a+o,140,true);w.cd=1.8}
 else if(pat==='dash'){w.dash=.38;w.dvx=Math.cos(a)*430;w.dvy=Math.sin(a)*430;for(let i=0;i<6;i++)sh(i*Math.PI/3,200);w.cd=2}
 else if(pat==='boulder'){for(const o of[-.2,0,.2])sh(a+o,150,false,12);w.cd=1.9}
 else{burst(w.x,w.y,c,14);const[x,y]=freeCell(R(),(x,y)=>dist(x,y,P.x,P.y)>200);w.x=w.tx=x;w.y=w.ty=y;const b=Math.atan2(P.y-y,P.x-x);for(const v of[200,240,280])sh(b,v);w.cd=2}}
function chance(w,k){const hpF=(3*w.max-2*w.hp)/(3*w.max),bm=(BALLS[k]||BALLS.basic).m,st=w.para>0?1.5:w.frz>0?1.3:(w.burn>0||w.psn>0)?1.2:w.slow>0?1.1:1;return Math.min(1,hpF*TIERS[sp(w.id).tier].cr*bm*st*PS().cap*DF().cap)}
function startCap(r,w,k){r.cap={x:w.x,y:w.y,k,p:Math.cbrt(chance(w,k)),sh:0,t:0,next:.7,wob:0,ok:false,end:0};burst(w.x,w.y,'#fff',16);G.eb=[]}
function finishCap(r){jingle('capture');const w=r.wild,nm=joinMon(w.id,w.lvl);if(w.sh){nm.shiny=true;nm.chroma=rollChroma();if(!Store.shiny[w.id]&&!G.test){Store.shiny[w.id]=true;setTimeout(()=>Store.saveProgress(),0)}setTimeout(()=>{msg(`✦ Bonus chromatique : ${CHROMA[nm.chroma].n} (${CHROMA[nm.chroma].d})`);shinyFx(P.x,P.y)},600)}gainXp(20,w.lvl,w.x,w.y);nm.fx=P.x;nm.fy=P.y;r.wild=null;r.cap=null;G.captures++;const isNew=!Store.caught[w.id];msg(`Capturé ! ${sp(w.id).name} rejoint l'équipe${isNew?' (nouveau dans le bestiaire)':''}`);clearRoom(r);
 if(isNew&&!G.test){Store.caught[w.id]=true;Store.saveProgress();updateCard(w.id);updCount()}
 achCapture(w.id,w.sh);
 ptsMsg(nm);if(G.team.length<4)G.team.push(nm);else{G.pending=nm;G.mode='release'}}
/* PV affichés : les coups résistés enlèvent des demi-PV */
const pvTxt=v=>String(Math.round(v*10)/10).replace('.',',');
function hurt(ty,lv,src){if(P.inv>0||G.mode!=='play'||G.god)return;if(G.buff&&G.buff.shield>0){P.inv=.3;txt(P.x,P.y-30,'Protégé','#cdeffa');return}const m=act(),e=ty?effOn(ty,sp(m.id)):1;
 if(e===0){P.inv=.5;txt(P.x,P.y-30,'Aucun effet','#9aa4b0');return}
 if(famHas('sol')&&G.shieldCd<=0){G.shieldCd=12;P.inv=.8;txt(P.x,P.y-30,'Bouclier !','#d8b25a');burst(P.x,P.y,'#d8b25a',12);return}
 if(famHas('acier')&&Math.random()<.25){P.inv=.6;txt(P.x,P.y-30,'Bloqué','#aab4c4');return}
 const ps=PS(m);
 if(src&&ps.thorn.length&&src.hp>0)for(const f of ps.thorn){if(f==='burn')src.burn=3;if(f==='para'){src.para=2;txt(src.x,src.y-src.r-22,'Paralysé','#ffd23f')}}
 if(ps.roomShield&&!G.roomShieldUsed){G.roomShieldUsed=true;P.inv=.8;txt(P.x,P.y-30,'Bouclier !','#b9a8ff');burst(P.x,P.y,'#b9a8ff',16,140);return}
 if(ps.shield&&(G.pshT||0)<=0){G.pshT=ps.shield;P.inv=.8;txt(P.x,P.y-30,'Paré !','#d8b25a');burst(P.x,P.y,'#d8b25a',12);return}
 if(ps.dodge&&Math.random()<ps.dodge){P.inv=.5;txt(P.x,P.y-30,'Esquive','#cdeffa');return}
 if(ps.block&&Math.random()<ps.block){P.inv=.6;txt(P.x,P.y-30,'Bloqué','#aab4c4');return}
 const res=e<1?.5:1,dmg=res*Math.max(1,Math.round(((G.floor<=2?1:G.floor<=5?2:3)+(e>1?1:0)+((lv||0)>=m.lvl+5?1:0))*DF().dmg*(m.orb==='orage'&&ty==='sol'?1.5:1)*(m.orb==='glace'&&ty==='feu'?1.5:1)));if(m.orb==='orage'&&ty==='sol')txt(P.x,P.y-44,'Orbe : faiblesse Sol','#7af0ff');if(m.orb==='glace'&&ty==='feu')txt(P.x,P.y-44,'Orbe : faiblesse Feu','#9be7ff');m.hp-=dmg;P.hurtT=performance.now();G.bossHits=(G.bossHits||0)+1;sfx('hurt');if(e>1)txt(P.x,P.y-30,'Super efficace !','#ffb347');else if(e<1)txt(P.x,P.y-30,`Résisté : −${pvTxt(dmg)} PV`,'#9fc4e8');P.inv=1+(ps.inv||0);
 if(m.hp<=0&&ps.endure&&!m.endured){m.hp=1;m.endured=true;txt(P.x,P.y-44,'Ténacité !','#fff');burst(P.x,P.y,'#ffffff',16)}if(m.hp>0&&m.hp<=1&&ps.berry&&!m.berried){m.berried=true;m.hp=Math.min(m.max,m.hp+ps.berry);txt(P.x,P.y-58,`Baie de secours ! +${ps.berry} PV`,'#ff8aa8');burst(P.x,P.y,'#ff6b8a',18,140)}G.shake=.25;burst(P.x,P.y,'#ff5566',10);
 if(m.hp<=0){m.hp=0;m.ko=true;koAdd({id:m.id,x:P.x,y:P.y,s:1.1*SPR_K,lx:P.ax,ly:P.ay,sh:m.shiny});const n=G.team.findIndex(t=>!t.ko);if(n<0){G.mode='over';G.overT=performance.now();clearRun();jingle('over');return}msg(`${sp(m.id).name} est K.O. ! ${sp(G.team[n].id).name} prend le relais`);G.act=n;P.inv=1.6;fixPos()}}
function canStand(id){const d=sp(id),mask=hasT(d,'vol')?0:M_ROCK|M_PIT|(hasT(d,'eau')?0:M_WATER);return!blocked(R(),P.x,P.y,P.r*.8,mask)}
function fixPos(){if(blocked(R(),P.x,P.y,P.r*.8,playerMask())){[P.x,P.y]=snapWalk(R(),P.x,P.y);burst(P.x,P.y,'#fff',10)}}
function swapTo(i){if(G.mode!=='play'||i===G.act||!G.team[i]||G.team[i].ko||G.swapCd>0)return;if(canStand(G.team[i].id))cry(sp(G.team[i].id),false,.7);if(!canStand(G.team[i].id)){if(G.hintCd<=0){msg(`${sp(G.team[i].id).name} ne peut pas aller ici`);G.hintCd=2}return}act().fx=P.x;act().fy=P.y;G.act=i;G.swapCd=.8;burst(P.x,P.y,TYPES[sp(act().id).type].c,14);txt(P.x,P.y-30,sp(act().id).name+' !','#fff')}
function swapNext(){for(let j=1;j<G.team.length;j++){const i=(G.act+j)%G.team.length;if(!G.team[i].ko){swapTo(i);return}}}
function canThrow(){const r=R();if(!r.wild){msg('Aucune créature sauvage ici');return false}if(r.cap||G.proj.length)return false;
 if(G.balls[G.sel]<=0){const alt=BK.find(k=>G.balls[k]>0);if(!alt){msg('Plus de cupules ! Passe à la boutique');return false}G.sel=alt}return true}
function toggleHold(){if(G.mode!=='play')return;if(G.hold){G.hold=false;return}if(!canThrow())return;G.hold=true;if(!G.holdHint){G.holdHint=true;msg('Ball en main : une flèche pour la lancer, Espace pour la ranger')}}
function throwBall(dx,dy){if(G.mode!=='play')return;const r=R();G.hold=false;
 if(!r.wild){msg('Aucune créature sauvage ici');return}
 if(r.cap||G.proj.length)return;
 if(G.balls[G.sel]<=0){const alt=BK.find(k=>G.balls[k]>0);if(!alt){msg('Plus de cupules ! Passe à la boutique');return}G.sel=alt}
 G.balls[G.sel]--;const l=Math.hypot(dx,dy)||1;G.proj.push({x:P.x,y:P.y,vx:dx/l*520,vy:dy/l*520,t:0,rot:0,k:G.sel})}
function release(i){const arr=[...G.team,G.pending],cur=G.team[G.act],gone=arr.splice(i,1)[0];if(gone&&gone.held){G.charms.push(gone.held);gone.held=null}G.team=arr;G.pending=null;let a=G.team.indexOf(cur);if(a<0||G.team[a].ko)a=G.team.findIndex(t=>!t.ko);G.act=a;resumePlay();msg(`${sp(gone.id).name} a été relâché`)}
function nextFloor(){if(G.pension){G.pension.ups=0;if(G.team.length<4){const m=G.pension;G.pension=null;m.hp=m.max;m.ko=false;G.team.push(m);msg(`La pension te rend ${sp(m.id).name} (Nv ${m.lvl})`)}}for(const k in G.rooms)for(const p of G.rooms[k].pick||[])if(p.k==='key'&&!(G.keys||[]).includes(p.id)){(G.keys=G.keys||[]).push(p.id);p.dead=true;msg(`Clé de ${BOSSES[p.id].n} récupérée en passant`)}jingle('floor');G.floor++;achFloor(G.floor);G.team.forEach(m=>{m.endured=false;m.berried=false;if(!m.ko)m.hp=Math.min(m.max,m.hp+2);m.ups=0;m.capMsg=false;if(xpFull(m)){m.xp=0;levelUp(m)}});saveRun();genFloor();enter('0,0',null)}
function buy(r,it){
 const pr=price(it);if(G.coins>=pr&&it.k!=='charm'&&it.k!=='ct')know('i:'+it.k);if(G.coins<pr){if(G.sc<=0){msg(`Il faut ${pr} pièces`);G.sc=1.5}return}
 if(it.k==='rappel'){const k=G.healT&&G.healT.ko?G.healT:G.team.find(t=>t.ko);if(!k){if(G.sc<=0){msg('Personne à ranimer');G.sc=1.5}return}k.ko=false;k.hp=Math.ceil(k.max/2)}
 else if(it.k==='nectar'){const k=G.healT&&!G.healT.ko?G.healT:G.team.find(t=>!t.ko&&t.hp<t.max);if(!k||k.hp>=k.max)return;k.hp=k.max}
 else if(it.k==='festin'){if(G.team.every(t=>!t.ko&&t.hp>=t.max))return;for(const t of G.team){t.ko=false;t.hp=t.max}feastDone()}
 else if(it.k==='potion'){if(G.team.every(t=>t.ko||t.hp>=t.max)){if(G.sc<=0){msg('Équipe déjà en pleine forme');G.sc=1.5}return}G.team.forEach(t=>{if(!t.ko)t.hp=Math.min(t.max,t.hp+4)})}
 else if(it.k==='charm'){G.coins-=pr;it.dead=true;pickSnd('buy');gainCharm(it.id,it.x,it.y);return}
 else if(it.k==='ct'){G.coins-=pr;it.dead=true;pickSnd('buy');gainCT(it.id,it.x,it.y);return}
 else if(it.k==='candy'){G.candies=(G.candies||0)+1;msg('Super Bonbon acheté · F → Sac pour le donner')}else if(it.k==='bomb')G.bombs=(G.bombs||0)+1;else if(it.k==='vit'){(G.vits=G.vits||[]).push(it.v);msg(`${vitName(it.v)} achetée · à avaler depuis la fiche (F)`)}else if(it.k==='pkey')G.pkeys=(G.pkeys||0)+1;
 else G.balls[it.k]++;
 G.coins-=pr;it.dead=true;pickSnd('buy');burst(it.x,it.y,'#ffe27a',14);msg(`Acheté : ${ITEMN[it.k]}`)}

/* recherche de chemin : carte des distances depuis la cible, calculée une fois par image */
const pathCache=new Map();
function flow(r,tc,mask){const key=tc+'|'+mask;let d=pathCache.get(key);if(d)return d;d=new Int16Array(COLS*ROWS).fill(-1);const q=[tc];d[tc]=0;
 for(let h=0;h<q.length;h++){const i=q[h],c=i%COLS,w=i/COLS|0;for(const[a,b]of DIRS){const cc=c+a,ww=w+b;if(cc<0||ww<0||cc>=COLS||ww>=ROWS)continue;const j=ww*COLS+cc;if(d[j]>=0)continue;const t=r.grid[j];if(t&&(mask&(1<<t)))continue;d[j]=d[i]+1;q.push(j)}}
 pathCache.set(key,d);return d}
function clearLine(r,x0,y0,x1,y1,rad,mask){const n=Math.ceil(dist(x0,y0,x1,y1)/14);for(let k=1;k<=n;k++){const t=k/n;if(blocked(r,x0+(x1-x0)*t,y0+(y1-y0)*t,rad,mask))return false}return true}
const cellOfXY=(x,y)=>clamp(Math.floor((y-IY0)/TS),0,ROWS-1)*COLS+clamp(Math.floor((x-IX0)/TS),0,COLS-1);
function steer(r,e,tx,ty,rad,mask){const direct=Math.atan2(ty-e.y,tx-e.x);if(!r.grid||!mask||clearLine(r,e.x,e.y,tx,ty,rad,mask))return direct;
 const d=flow(r,cellOfXY(tx,ty),mask),me=cellOfXY(e.x,e.y),c=me%COLS,w=me/COLS|0;let best=-1,bv=d[me]>=0?d[me]:1e9;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const cc=c+a,ww=w+b;if(cc<0||ww<0||cc>=COLS||ww>=ROWS)continue;const j=ww*COLS+cc;if(d[j]<0)continue;
  if(a&&b&&(d[w*COLS+cc]<0||d[ww*COLS+c]<0))continue;const v=d[j]+(a&&b?.4:0);if(v<bv){bv=v;best=j}}
 if(best<0)return direct;return Math.atan2(IY0+((best/COLS|0)+.5)*TS-e.y,IX0+(best%COLS+.5)*TS-e.x)}
function mkShot(e,ang,spd,rad,kind,l){e.atkT=performance.now();return{x:e.x+Math.cos(ang)*e.r*.8,y:e.y+Math.sin(ang)*e.r*.8,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,r:rad,l,c:TD[e.t1].c,ty:e.t1,lv:e.lvl,kind,t2:0}}
function updMon(r,e,dt,cd,a,mv,wander){champUpd(e,dt);const dP=dist(e.x,e.y,P.x,P.y),big=e.st>=3,sl=(e.para>0?.4:1)*(e.frz>0?.5:1);
 if(!Number.isFinite(e.face))e.face=Number.isFinite(a)?a:0;{let df=a-e.face;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;const tr=(e.t1==='acier'||e.mt==='acier')?STEEL_TURN:2;e.face+=clamp(df,-tr*dt,tr*dt)}
 if(e.mt==='spectre'||e.t1==='spectre'){if(e.ghost>0)e.ghost-=dt;else{e.gc=(e.gc==null?rnd(2,4):e.gc)-dt;if(e.gc<=0){e.ghost=1.5;e.gc=rnd(3.5,5)}}}
 if(e.mt==='poison'&&!e.under){e.trail=(e.trail||0)-dt;if(e.trail<=0){e.trail=.9;G.haz.push({x:e.x,y:e.y+6,r:11,l:2.5,lv:e.lvl,ty:'poison'})}}
 if(e.dive>0){e.dive-=dt;e.x+=e.dvx*dt;e.y+=e.dvy*dt;if(!e.fly){const mk=e.mask||M_GROUND;if(blocked(r,e.x,e.y,e.r*.8,mk&M_ROCK)){e.x-=e.dvx*dt;e.y-=e.dvy*dt;e.dive=0;e.stun=.8;G.shake=.1;burst(e.x,e.y,'#cdb08a',8)}else if(blocked(r,e.x,e.y,e.r*.8,mk&~M_ROCK)){e.x-=e.dvx*dt;e.y-=e.dvy*dt;e.dive=0;e.cd=Math.max(e.cd||0,.6)}}return}
 if(e.stun>0){e.stun-=dt;return}
 if(e.breath>0){e.breath-=dt;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=.05;G.eb.push(mkShot(e,e.aim+rnd(-.35,.35),260,5,'ember',.45))}return}
 if(e.spiral>0){e.spiral-=dt;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=big?.06:.09;e.sang+=.55;for(const o of big?[0,Math.PI]:[0])G.eb.push(mkShot(e,e.sang+o,150,6,'star',4))}return}
 if(e.atk){e.at-=dt*sl;if(e.atk==='normal'&&e.at>.3)e.aim=a;if(e.atk==='combat'){e.x-=Math.cos(e.aim)*25*dt;e.y-=Math.sin(e.aim)*25*dt}if(e.at<=0)monFire(r,e,a);return}
 switch(e.mt){
  case'normal':case'combat':case'tenebres':mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),(e.mt==='combat'?75:e.mt==='tenebres'?85:70)*e.sf);break;
  case'plante':case'glace':wander(28*e.sf);break;
  case'eau':case'poison':wander(45*e.sf);break;
  case'feu':if(dP>230)mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),80*e.sf);else{if(Math.random()<dt*.6)e.side=-e.side;mv(dP<140?a+Math.PI:a+Math.PI/2*e.side,75*e.sf)}break;
  case'elec':mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),95*e.sf);break;
  case'vol':e.jt=(e.jt||0)-dt;if(e.jt<=0){e.jt=rnd(.2,.55);e.off=rnd(-1.6,1.6);e.bs=rnd(70,150)}mv(a+e.off+Math.sin(e.t*9)*.35,e.bs*e.sf);
   e.dcd=(e.dcd==null?rnd(2,4):e.dcd)-dt;if(e.dcd<=0&&dP<260){e.dcd=rnd(3.5,5.5);e.atk='dive';e.at=.5;atkSnd('wind',e.x,e.y,.5);return}break;
  case'sol':if(e.under){e.ut=(e.ut==null?2.5:e.ut)-dt;e.x+=Math.cos(a)*85*e.sf*dt;e.y+=Math.sin(a)*85*e.sf*dt;if(e.ut<=0||dP<45){e.atk='emerge';e.at=.55;atkSnd('rumble',e.x,e.y,.55);e.ut=null}return}
   e.surf=(e.surf==null?3.5:e.surf)-dt;wander(30);if(e.surf<=0){e.under=true;e.surf=null;burst(e.x,e.y,'#a08050',10)}break;
  case'psy':wander(35*e.sf);e.tp=(e.tp==null?rnd(2,3.5):e.tp)-dt;if(e.tp<=0){e.tp=rnd(3,4.5);[e.tpx,e.tpy]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>140);e.atk='tp';e.at=.6;return}break;
  case'insecte':e.jt=(e.jt||0)-dt;if(e.jt<=0){e.jt=rnd(.15,.4);e.off=rnd(-.9,.9)}mv(steer(r,e,P.x,P.y,e.r*.8,e.mask)+e.off,120*e.sf);break;
  case'roche':mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),40*e.sf);break;
  case'spectre':case'fee':wander(50*e.sf);break;
  case'dragon':e.dc=(e.dc==null?rnd(2,3):e.dc)-dt;if(e.dc<=0&&dP<300){e.dc=rnd(2.5,3.5);e.dive=.3;e.dvx=Math.cos(a)*260;e.dvy=Math.sin(a)*260;return}mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),50*e.sf);break;
  case'acier':mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),45*e.sf);break;
  default:mv(steer(r,e,P.x,P.y,e.r*.8,e.mask),70*e.sf)}
 e.cd-=cd;if(e.cd>0)return;const t=e.t1;
 if(t==='sol'&&e.mt==='sol'){e.cd=1;return}
 if(t==='elec'||t==='sol'){if(dP<(t==='sol'?130:170)){e.atk=t;e.at=TELE[t];atkSnd(TELE_SND[t],e.x,e.y,e.at)}else e.cd=.3;return}
 if((t==='tenebres'&&dP>220)||(t==='combat'&&dP>320)){e.cd=.3;return}
 e.atk=t;e.at=TELE[t]||.01;e.aim=a;if(t==='roche'||t==='poison'){e.tgx=P.x;e.tgy=P.y}if(e.at>=.35&&TELE_SND[t])atkSnd(TELE_SND[t],e.x,e.y,e.at)}
function monFire(r,e,a){const t=e.atk,big=e.st>=3;e.atk=null;if(FIRE_SND[t])atkSnd(FIRE_SND[t],e.x,e.y,t==='dragon'?.8:0);shotLv=e.lvl;const push=(ang,spd,rad,kind,l=4)=>{const b=mkShot(e,ang,spd,rad,kind,l);G.eb.push(b);return b};
 switch(t){
 case'dive':e.dive=.35;e.dvx=Math.cos(a)*340;e.dvy=Math.sin(a)*340;return;
 case'tp':burst(e.x,e.y,'#ff6fa8',12);e.x=e.tpx;e.y=e.tpy;burst(e.x,e.y,'#ff6fa8',12);return;
 case'emerge':e.under=false;[e.x,e.y]=snapWalk(r,e.x,e.y);G.rings.push({x:e.x,y:e.y,R:e.r,max:big?110:85,lv:e.lvl,ty:'sol',hit:false});G.shake=.15;burst(e.x,e.y,'#a08050',16);e.cd=e.t1==='sol'?CDB.sol:1;return;
 case'normal':for(const o of big?[-.1,.1]:[0])push(e.aim+o,560,6,'beam');break;
 case'plante':for(const o of big?[-.18,.18]:[0])push(a+o,230,9,'leaf',3);break;
 case'eau':for(const o of big?[-.35,.35]:[0])push(a+o,90,6,'bubble',5);break;
 case'feu':for(const o of big?[-.5,-.25,0,.25,.5]:[-.3,0,.3])push(a+o,210,7,'fire',.9);break;
 case'elec':G.rings.push({x:e.x,y:e.y,R:e.r,max:big?165:125,lv:e.lvl,ty:'elec',hit:false});break;
 case'sol':G.rings.push({x:e.x,y:e.y,R:e.r,max:big?110:85,lv:e.lvl,ty:'sol',hit:false});G.shake=.12;break;
 case'vol':e.atk='dive';e.at=.5;return;
 case'glace':for(const o of big?[-.15,.15]:[0])push(a+o,280,7,'ice',1.1);break;
 case'combat':e.dive=.55;e.dvx=Math.cos(e.aim)*430;e.dvy=Math.sin(e.aim)*430;break;
 case'poison':G.lobs.push({x0:e.x,y0:e.y,tx:e.tgx,ty:e.tgy,t:0,d:.8,lv:e.lvl});if(big)G.lobs.push({x0:e.x,y0:e.y,tx:e.tgx+rnd(-50,50),ty:e.tgy+rnd(-50,50),t:0,d:.9,lv:e.lvl});break;
 case'psy':for(let i=0;i<(big?3:2);i++){push(a+(i-(big?1:.5))*.6,120,7,'orb',5).home=true}break;
 case'insecte':for(const o of[-.15,0,.15])push(a+o,360,4,'sting',.55);break;
 case'roche':burst(e.tgx,e.tgy,'#b8a070',16,140);G.shake=.15;if(dist(e.tgx,e.tgy,P.x,P.y)<30+P.r)hurt('roche',e.lvl);break;
 case'spectre':for(const o of big?[-.3,0,.3]:[-.15,.15])push(a+o,170,6,'wave',4);break;
 case'dragon':e.breath=.8;e.aim=a;break;
 case'tenebres':e.dive=.3;e.dvx=Math.cos(a)*380;e.dvy=Math.sin(a)*380;break;
 case'acier':for(const o of big?[-.2,.2]:[0])push(a+o,230,8,'disc',4).bnc=2;break;
 case'fee':e.spiral=1;e.sang=a;break}
 e.cd=CDB[e.t1]*(big?.8:1)*rnd(.9,1.15)}
