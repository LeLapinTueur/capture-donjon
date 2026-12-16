/* Capture Donjon — jeu/salles-speciales.js */
/* ================= salles spéciales : cachée, prison, autel, pension, arène ================= */
const nbRaw=(r,dx,dy)=>G.rooms[(r.gx+dx)+','+(r.gy+dy)];
const hiddenNb=(r,dx,dy)=>{const n=nbRaw(r,dx,dy);return n&&n.hidden?n:null};
const SPECIALS=['shop','capture','prison','tresor','autel','pension','arene','secret'];
function placeSecret(rooms,K){const cand=[];const xs=Object.values(rooms).map(r=>r.gx),ys=Object.values(rooms).map(r=>r.gy);
 for(let x=Math.min(...xs)-1;x<=Math.max(...xs)+1;x++)for(let y=Math.min(...ys)-1;y<=Math.max(...ys)+1;y++){if(rooms[K(x,y)])continue;const ns=DIRS.map(([a,b])=>rooms[K(x+a,y+b)]).filter(Boolean);if(ns.length<2||ns.some(n=>n.type==='boss'||n.type==='final'))continue;cand.push([x,y,ns.length-(ns.some(n=>SPECIALS.includes(n.type))?10:0)])}
 if(!cand.length)return;const best=Math.max(...cand.map(c=>c[2])),pool=cand.filter(c=>c[2]===best),[x,y]=pick(pool);rooms[K(x,y)]={gx:x,gy:y,type:'secret',hidden:true,cleared:true}}
function crackHit(r,b,force){let d=null;const w=DH+10;if(b.x<IX0&&Math.abs(b.y-CY)<w)d=[-1,0];else if(b.x>IX1&&Math.abs(b.y-CY)<w)d=[1,0];else if(b.y<IY0&&Math.abs(b.x-CX)<w)d=[0,-1];else if(b.y>IY1&&Math.abs(b.x-CX)<w)d=[0,1];if(!d)return;
 const n=hiddenNb(r,d[0],d[1]);if(!n)return;if(!force){const ps=PS();if(!(ps.tm&&ps.tm.big)){const cx=d[0]?(d[0]<0?IX0-WT/2:IX1+WT/2):CX,cy=d[1]?(d[1]<0?IY0-WT/2:IY1+WT/2):CY;burst(cx,cy,'#6a6070',2,50);return}}n.crack=(n.crack||0)+1;const cx=d[0]?(d[0]<0?IX0-WT/2:IX1+WT/2):CX,cy=d[1]?(d[1]<0?IY0-WT/2:IY1+WT/2):CY;burst(cx,cy,'#8a7fa0',7,100);atkSnd('thud',cx,cy);G.shake=Math.max(G.shake,.05);
 if(n.crack>=5){n.hidden=false;n.found=true;G.shake=.35;burst(cx,cy,'#cdb08a',34,220);burst(cx,cy,'#9a7aff',16,160);jingle('level');msg('Un passage secret ! Le mur s\'effondre…');saveRun()}}
function drawCrack(cx,cy,rot,hits,seek,t){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);const R0=mulberry(91+Math.round(cx*7+cy*3));
 if(seek){/* Loupe de spéléo : une vraie lézarde, discrète mais lisible, qui s'effrite parfois */
  const R1=mulberry(7+Math.round(cx*3+cy*11)),pts=[];let x=-DH*.75,y=(R1()-.5)*WT*.3;pts.push([x,y]);while(x<DH*.75){x+=6+R1()*9;y=clamp(y+(R1()-.5)*11,-WT*.36,WT*.36);pts.push([x,y])}
  const path=(dx,dy)=>{ctx.beginPath();pts.forEach(([px,py],k)=>k?ctx.lineTo(px+dx,py+dy):ctx.moveTo(px+dx,py+dy))};
  ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1.3;path(0,1.8);ctx.stroke();ctx.strokeStyle='rgba(4,2,8,.95)';ctx.lineWidth=3.2;path(0,0);ctx.stroke();
  ctx.lineWidth=1.2;for(let b=0;b<3;b++){const[bx,by]=pts[1+Math.floor(R1()*(pts.length-2))];ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+(R1()-.5)*14,by+(R1()<.5?-1:1)*(5+R1()*7));ctx.stroke()}
  const ph=(t*.4+cx*.01)%1;if(ph<.35){const[dx,dy]=pts[Math.floor(pts.length/2)];ctx.fillStyle=`rgba(190,175,160,${.7*(1-ph/.35)})`;for(let k=0;k<3;k++)ctx.fillRect(dx+(k-1)*3,dy+3+ph*34+k*4,1.6,1.6)}}
 ctx.strokeStyle=seek?'rgba(20,10,30,.85)':'rgba(0,0,0,.32)';ctx.lineWidth=seek?1.6:1.1;const lines=2+Math.min(5,hits)*2;
 for(let k=0;k<lines;k++){let x=(R0()-.5)*DH*1.2,y=(R0()-.5)*WT*.6;ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<3;s++){x+=(R0()-.5)*16;y+=(R0()-.5)*10;ctx.lineTo(x,y)}ctx.stroke()}
 if(hits>=3){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,2,8+hits*2,4+hits,0,0,7);ctx.fill()}ctx.restore()}
/* ---- rochers cadeaux ---- */
function giftHit(r,i,pow){r.giftHp=(r.giftHp==null?5:r.giftHp)-(pow||1);const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;burst(cx,cy,'#b8a88a',6,90);atkSnd('thud',cx,cy);
 if(r.giftHp<=0){r.grid[i]=0;r.gift=null;connected(r);G.shake=.2;burst(cx,cy,'#ffe066',30,200);burst(cx,cy,'#b8a88a',18,160);jingle('level');msg('Un rocher cadeau ! Il cachait un trésor');
  if(Math.random()<.6){const c=rollCharm();if(c)r.pick.push({x:cx,y:cy,k:'charm',id:c});else r.pick.push({x:cx,y:cy,k:'ct',id:rollCT()})}else r.pick.push({x:cx,y:cy,k:'ct',id:rollCT()});addPick(r,cx-30,cy+20,'coin5');addPick(r,cx+30,cy+20,'coin5')}}
function drawGift(r,t){if(r.gift==null||!r.grid||r.grid[r.gift]!==1)return;const i=r.gift,cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS,seek=PS().seek,dmg=5-(r.giftHp==null?5:r.giftHp);
 ctx.save();ctx.fillStyle='rgba(255,210,120,.05)';ctx.beginPath();ctx.ellipse(cx,cy+2,19,16,0,0,7);ctx.fill();
 const ph=(t*.23+i*.137)%1;if(ph<.04){const k=1-Math.abs(ph-.02)/.02;ctx.fillStyle=`rgba(255,240,200,${.7*k})`;ctx.fillRect(cx+6,cy-9,1.5,1.5)}
 if(seek){ctx.strokeStyle='rgba(255,214,110,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx-9,cy-8);ctx.lineTo(cx-3,cy-2);ctx.lineTo(cx-6,cy+4);ctx.moveTo(cx-3,cy-2);ctx.lineTo(cx+5,cy);ctx.lineTo(cx+9,cy+7);ctx.stroke();const q=(t*.5+i*.3)%1;if(q<.25){ctx.fillStyle=`rgba(255,240,180,${1-q*4})`;ctx.fillRect(cx+4,cy-1,2,2)}}
 if(dmg>0){ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1.3;for(let k=0;k<dmg;k++){ctx.beginPath();ctx.moveTo(cx-8+k*4,cy-10+k*3);ctx.lineTo(cx-2+k*3,cy-2);ctx.lineTo(cx+4-k*2,cy+6);ctx.stroke()}}
 ctx.restore()}
/* ---- rejoindre l'équipe (prison, œuf) ---- */
function joinTeam(id,lvl,how){const nm=makeMon(id,Math.max(1,lvl));nm.fx=P.x;nm.fy=P.y;const isNew=!Store.caught[id];if(isNew&&!G.test){Store.caught[id]=true;Store.saveProgress();if(typeof updateCard==='function'){updateCard(id);updCount()}achDex();}
 jingle('capture');msg(`${sp(id).name} ${how} et rejoint l'équipe !${isNew?' (nouveau dans le bestiaire)':''}`);if(G.team.length<4)G.team.push(nm);else{G.pending=nm;G.mode='release'}}
/* ---- œuf mystère ---- */
function eggSpecies(){const x=Math.random(),tier=x<.05?'legend':x<.75?'rare':'peu';let pool=DEX.filter(d=>d.tier===tier&&(d.stage||1)===1);if(!pool.length)pool=DEX.filter(d=>d.tier===tier);return pick(pool.length?pool:DEX).id}
function eggTick(){const e=G.egg;if(!e)return;e.n--;if(e.n>0){txt(P.x,P.y-50,e.n===1?'L\'œuf bouge beaucoup !':'L\'œuf a bougé…','#fff3c4');return}G.egg=null;G.hatch={t0:performance.now(),id:e.id};burst(P.x,P.y-30,'#fff3c4',36,220);setTimeout(()=>{if(G.team)ach('oeuf');if(G.team)joinTeam(e.id,lvlRef(),'sort de l\'œuf mystère')},1400)}
function drawEgg(x,y,s,wob,t){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*14)*.18*wob);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,10,8,2.5,0,0,7);ctx.fill();const g=ctx.createRadialGradient(-3,-5,1,0,0,12);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e8dcc0');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,8,10.5,0,0,7);ctx.fill();ctx.strokeStyle='#a89870';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#7ad1a0';ctx.beginPath();ctx.arc(-3,-3,2.2,0,7);ctx.arc(3.5,2,2.6,0,7);ctx.arc(-1,6,1.6,0,7);ctx.fill();ctx.fillStyle='#ff9fc8';ctx.beginPath();ctx.arc(3,-5,1.5,0,7);ctx.fill();ctx.restore()}
function drawEggHud(t){if(!G.egg)return;const x=IX1-8*24-90,y=IY1+WT/2+2;drawEgg(x,y,1,G.egg.n<=1?1:.3,t);ctx.font=F(11,700);ctx.textAlign='left';ctx.fillStyle='#fff3c4';ctx.fillText(`${G.egg.n}`,x+11,y+5);
 if(Math.abs(mouse.x-x)<12&&Math.abs(mouse.y-y)<14){ctx.fillStyle='rgba(12,9,18,.9)';rr(x-90,y-46,180,26,6);ctx.fill();ctx.fillStyle='#fff3c4';ctx.textAlign='center';ctx.fillText(`Œuf mystère : éclot dans ${G.egg.n} salle${G.egg.n>1?'s':''}`,x,y-29)}}
function drawHatch(){const h=G.hatch;if(!h)return;const q=(performance.now()-h.t0)/1000;if(q>1.6){G.hatch=null;return}const x=P.x,y=P.y-40;if(q<1){drawEgg(x,y,1.8+q*.4,1,performance.now()/1000*2);ctx.strokeStyle='#5a4a30';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-8,y-4);ctx.lineTo(x-2,y+2);ctx.lineTo(x+4,y-4);ctx.lineTo(x+10,y+1);ctx.stroke()}else{glowAt(x,y,60*(q-1)/.6+20,'255,243,196',.9*(1.6-q)/.6)}}
/* ---- interactions des salles ---- */
function pushOut(x,y,rad){const d=dist(P.x,P.y,x,y);if(d<rad&&d>0.01){P.x=x+(P.x-x)/d*rad;P.y=y+(P.y-y)/d*rad}}
function specialUpd(r,dt){const t=r.type;r.icd=Math.max(0,(r.icd||0)-dt);
 if(t==='prison'&&r.pz){if(r.pz.st==='cage')pushOut(CX,CY,46);else if(r.pz.st==='open'){r.pz.t+=dt;if(r.pz.t>1.3){r.pz.st='gone';(ach('prison'),joinTeam(r.pz.id,r.pz.lvl,'est libéré de sa cage'));G.rescues=(G.rescues||0)+1;saveRun()}}}
 if(t==='autel')altarUpd(r);
 if(t==='pension'){pushOut(CX,CY-90,44);const on=dist(P.x,P.y,CX,CY-38)<26;if(on&&!r.onM){G.mode='pension';for(const k in keys)keys[k]=false;mouse.down=false}r.onM=on}
 if(t==='arene')arenaUpd(r,dt)}
function arenaUpd(r,dt){const A=r.ar;if(!A)return;
 if(A.ph==='idle'){pushOut(GONG_X,GONG_Y+20,34);let hitG=dist(P.x,P.y,GONG_X,GONG_Y+20)<50&&r.icd<=0;for(const b of G.pb||[])if(b.l>0&&dist(b.x,b.y,GONG_X,GONG_Y)<30){b.l=0;hitG=true}
  if(hitG){A.ph='fight';A.w=0;A.next=1.1;A.gt=performance.now();r.cleared=false;G.shake=.35;gongSnd();burst(GONG_X,GONG_Y,'#ffcf6a',26,220);msg('Le gong résonne : le défi commence ! Les portes se ferment…')}return}
 if(A.ph==='fight')pushOut(GONG_X,GONG_Y+20,34);
 if(A.ph==='fight'&&!r.enemies.some(e=>e.hp>0)){A.next-=dt;if(A.next<=0){if(A.w<3){A.w++;const n=Math.min(3+Math.ceil(G.floor/2)+A.w,9);for(let i=0;i<n;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>180),L=rollLvl(),e=mkMonEnemy(enemySpecies(),x,y,L.l+1+A.w,L.elite||(A.w===3&&i===0));r.enemies.push(e);burst(x,y,'#e0524a',12,120)}msg(`Vague ${A.w} / 3`);A.next=1}
  else{A.ph='done';ach('arene');clearRoom(r);const ids=A.ids&&A.ids.length?A.ids:[rollCharm(),rollCharm(),rollCharm()].filter(Boolean);ids.forEach((c,i)=>r.pick.push({x:CX-130+i*130,y:CY-110,k:'charm',id:c,ped:true,grp:'arena'}));msg('Défi réussi ! Choisis UNE breloque');jingle('capture');saveRun()}}}}
/* ---- autel d'offrande : œuf derrière une grille au bord du vide ---- */
const ALT_X=CX,ALT_Y=CY+50,CAGE_Y=IY0+62,VOID_Y=IY0+128,ALT_CH=[.1,.15,.2,.25,.3];
function altState(r){if(!r.alt)r.alt={eggId:r.eggId||eggSpecies(),tries:0,st:(r.egg||G.egg)?'none':'egg',t0:0};return r.alt}
function altarUpd(r){const A=altState(r);pushOut(ALT_X,ALT_Y,30);if(Math.abs(P.x-CX)<130&&P.y<VOID_Y+40)P.y=VOID_Y+40;const on=dist(P.x,P.y,ALT_X,ALT_Y)<50;if(on&&!r.onA&&r.icd<=0){r.icd=.4;sacrifice(r)}r.onA=on}
function altReward(r){const x=Math.random(),px=ALT_X+rnd(-50,50),py=ALT_Y+48;if(x<.2){msg('L\'autel reste silencieux…');return}if(x<.5)addPick(r,px,py,'coin');else if(x<.66){addPick(r,px,py,'coin');addPick(r,px+20,py,'coin')}else if(x<.8)addPick(r,px,py,'coin5');else if(x<.9)addPick(r,px,py,'bomb');else if(x<.97)addPick(r,px,py,'ball');else addPick(r,px,py,'superball')}
function sacrifice(r){const a=act(),A=altState(r);if(a.hp<=1){msg('Tu es trop faible pour offrir tes PV à l\'autel');return}
 a.hp-=1;P.inv=.7;sfx('hurt');G.shake=.2;burst(P.x,P.y,'#c0303a',16,140);burst(ALT_X,ALT_Y-10,'#ff5050',14,120);r.sac=(r.sac||0)+1;txt(P.x,P.y-30,'−1 PV','#ff5050');
 if(A.st==='egg'){A.tries++;const ch=ALT_CH[Math.min(A.tries,5)-1];G.shake=.3;
  if(Math.random()<ch){A.st='got';A.t0=performance.now();G.egg={id:A.eggId,n:4};jingle('capture');burst(CX,CAGE_Y,'#fff3c4',34,220);msg('La grille se lève : l\'œuf mystère est à toi ! Il éclora dans 4 salles');saveRun();return}
  if(A.tries>=5){A.st='lost';A.t0=performance.now();atkSnd('rumble',CX,VOID_Y);G.shake=.45;burst(CX,VOID_Y,'#6a5a5a',26,160);msg('Le rebord s\'effondre… l\'œuf tombe dans le vide');saveRun();return}
  msg(`La grille tremble mais tient bon… (essai ${A.tries} / 5)`)}
 altReward(r);saveRun()}
function drawAltar(r,t){const A=altState(r),now=performance.now(),q=A.t0?(now-A.t0)/1000:0;
 // le vide
 const vg=ctx.createLinearGradient(0,VOID_Y-14,0,VOID_Y+30);vg.addColorStop(0,'#000');vg.addColorStop(1,'rgba(0,0,0,.0)');ctx.fillStyle='#050308';ctx.beginPath();ctx.moveTo(CX-150,VOID_Y-10);for(let k=0;k<=12;k++){const x=CX-150+k*25;ctx.lineTo(x,VOID_Y-10+Math.sin(k*2.3)*4)}ctx.lineTo(CX+150,VOID_Y+20);for(let k=12;k>=0;k--){const x=CX-150+k*25;ctx.lineTo(x,VOID_Y+20+Math.sin(k*1.7)*5)}ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(120,20,30,.12)';ctx.fillRect(CX-140,VOID_Y-6,280,22);for(let k=0;k<5;k++){const ph=(t*.2+k*.2)%1;ctx.fillStyle=`rgba(180,60,70,${.25*(1-ph)})`;ctx.fillRect(CX-120+k*55,VOID_Y+12-ph*20,2,2)}
 // niche de pierre
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(CX,VOID_Y-14,92,10,0,0,7);ctx.fill();
 const ng=ctx.createLinearGradient(CX-80,0,CX+80,0);ng.addColorStop(0,'#2a2028');ng.addColorStop(.5,'#4a3a44');ng.addColorStop(1,'#241a22');ctx.fillStyle=ng;ctx.beginPath();ctx.moveTo(CX-84,VOID_Y-14);ctx.lineTo(CX-84,CAGE_Y-40);ctx.quadraticCurveTo(CX,CAGE_Y-88,CX+84,CAGE_Y-40);ctx.lineTo(CX+84,VOID_Y-14);ctx.closePath();ctx.fill();
 ctx.fillStyle='#120a10';ctx.beginPath();ctx.moveTo(CX-62,VOID_Y-16);ctx.lineTo(CX-62,CAGE_Y-30);ctx.quadraticCurveTo(CX,CAGE_Y-70,CX+62,CAGE_Y-30);ctx.lineTo(CX+62,VOID_Y-16);ctx.closePath();ctx.fill();
 glowAt(CX,CAGE_Y,70,'200,40,60',.18+.08*Math.sin(t*2));
 // rebord fissuré sous l'œuf
 const crk=Math.min(A.tries,5);if(A.st!=='lost'){ctx.fillStyle='#5a4a52';rr(CX-34,VOID_Y-24,68,10,3);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=1.2;for(let k=0;k<crk;k++){ctx.beginPath();ctx.moveTo(CX-26+k*13,VOID_Y-24);ctx.lineTo(CX-22+k*13,VOID_Y-19);ctx.lineTo(CX-27+k*13,VOID_Y-14);ctx.stroke()}}
 else if(q<1.2){for(let k=0;k<4;k++){ctx.fillStyle='#5a4a52';ctx.fillRect(CX-30+k*16,VOID_Y-24+q*q*140+k*6,12,7)}}
 // l'œuf
 if(A.st==='egg')drawEgg(CX,VOID_Y-38+Math.sin(t*2)*1.5,2.1,A.tries>=4?.6:.15,t);
 else if(A.st==='lost'&&q<1.4){ctx.globalAlpha=Math.max(0,1-q/1.4);drawEgg(CX,VOID_Y-38+q*q*160,2.1*(1-q*.4),1,t*3);ctx.globalAlpha=1}
 else if(A.st==='got'&&q<1.2){const e=Math.min(1,q/1.2);drawEgg(CX+(P.x-CX)*e,VOID_Y-38+(P.y-40-VOID_Y+38)*e-Math.sin(e*Math.PI)*50,2.1-e*.9,.3,t);glowAt(CX+(P.x-CX)*e,VOID_Y-38+(P.y-40-VOID_Y+38)*e,30,'255,243,196',.6*(1-e))}
 // grille
 const lift=A.st==='got'?Math.min(1,q/.6)*70:0;ctx.save();ctx.beginPath();ctx.rect(CX-64,CAGE_Y-90,128,VOID_Y-CAGE_Y+70);ctx.clip();ctx.translate(0,-lift);
 const bg=ctx.createLinearGradient(CX-60,0,CX+60,0);bg.addColorStop(0,'#3a3a44');bg.addColorStop(.5,'#9a9aa8');bg.addColorStop(1,'#34343e');ctx.strokeStyle=bg;ctx.lineWidth=4;for(let k=-4;k<=4;k++){const sh=A.st==='egg'&&r.icd>0?Math.sin(now/20+k)*1.5:0;ctx.beginPath();ctx.moveTo(CX+k*14+sh,CAGE_Y-54);ctx.lineTo(CX+k*14+sh,VOID_Y-18);ctx.stroke()}
 ctx.fillStyle='#4a4a56';for(const yy of[CAGE_Y-28,VOID_Y-40]){rr(CX-62,yy,124,7,2);ctx.fill();ctx.fillStyle='#8a8a98';for(let k=-4;k<=4;k++){ctx.beginPath();ctx.arc(CX+k*14,yy+3.5,1.5,0,7);ctx.fill()}ctx.fillStyle='#4a4a56'}
 ctx.fillStyle='#7a2028';ctx.beginPath();ctx.arc(CX,CAGE_Y-24,7,0,7);ctx.fill();ctx.fillStyle='#e0b040';ctx.fillRect(CX-2,CAGE_Y-27,4,6);ctx.restore();
 // autel
 const x=ALT_X,y=ALT_Y;glowAt(x,y,70,'200,40,50',.22+.1*Math.sin(t*2));ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(x,y+22,46,11,0,0,7);ctx.fill();
 const g=ctx.createLinearGradient(x-40,0,x+40,0);g.addColorStop(0,'#3a2a2e');g.addColorStop(.5,'#6a4a50');g.addColorStop(1,'#2e2024');ctx.fillStyle=g;rr(x-40,y-8,80,30,4);ctx.fill();ctx.fillStyle='#4a3238';rr(x-46,y-14,92,9,3);ctx.fill();
 ctx.strokeStyle='rgba(255,80,90,.55)';ctx.lineWidth=1.3;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(x+k*14-4,y+4);ctx.lineTo(x+k*14,y-2);ctx.lineTo(x+k*14+4,y+4);ctx.lineTo(x+k*14,y+12);ctx.closePath();ctx.stroke()}
 ctx.fillStyle='#d8d0d8';for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(x+k*12-4,y-14);ctx.lineTo(x+k*12,y-27-(k%2?0:5));ctx.lineTo(x+k*12+4,y-14);ctx.closePath();ctx.fill()}
 if(r.sac){ctx.fillStyle='rgba(150,15,25,.75)';ctx.beginPath();ctx.ellipse(x+5,y-16,9,3,0,0,7);ctx.fill();ctx.fillStyle='rgba(150,15,25,.6)';ctx.fillRect(x+9,y-14,2,10)}
 for(const sx of[-1,1]){const cx=x+sx*70,cy=y+6;ctx.fillStyle='#e8dcc8';ctx.fillRect(cx-3,cy-14,6,16);const fl=Math.sin(t*12+sx)*1.5;ctx.fillStyle='#ffb347';ctx.beginPath();ctx.ellipse(cx,cy-18+fl*.3,3,5+fl,0,0,7);ctx.fill();glowAt(cx,cy-18,20,'255,180,80',.4)}
 ctx.font=F(12,700);ctx.textAlign='center';ctx.fillStyle='#ff8a8a';ctx.fillText(A.st==='egg'?`Offre 1 PV sur l'autel pour forcer la grille · essai ${A.tries} / 5`:A.st==='none'?'Tu portes déjà un œuf : la niche est vide':A.st==='lost'?'L\'œuf est perdu… l\'autel accepte encore des offrandes':'L\'autel accepte encore des offrandes',x,y+46)}
/* ---- pension ---- */
const PC=i=>({x:SCX-330+i*225,y:250,w:210,h:190});
function pensionKey(n){const cands=G.team.map((m,i)=>i).filter(i=>i!==G.act);if(n==='R'){if(!G.pension)return;if(G.team.length>=4){msg('Équipe pleine : choisis plutôt une créature à échanger');return}retrieve();return}const i=cands[n];if(i==null)return;deposit(i)}
function deposit(i){const m=G.team[i];if(!m)return;const back=G.pension;G.team.splice(i,1);if(G.act>i)G.act--;m.hp=m.max;m.ko=false;G.pension=m;m.pxp=0;msg(`${sp(m.id).name} est confié à la pension`);if(back){back.hp=back.max;back.ko=false;G.team.push(back);msg(`${sp(back.id).name} revient de la pension (Nv ${back.lvl})`)}G.mode='play';resumePlay();saveRun()}
function retrieve(){const m=G.pension;if(!m)return;m.hp=m.max;m.ko=false;G.team.push(m);G.pension=null;msg(`${sp(m.id).name} revient de la pension en pleine forme (Nv ${m.lvl})`);jingle('level');resumePlay();saveRun()}
function drawPension(){ctx.fillStyle='rgba(8,5,12,.9)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.fillStyle='#7ad15a';ctx.font=F(30,700);ctx.fillText('Pension des créatures',SCX,110);ctx.fillStyle='#d8cde8';ctx.font=F(15);ctx.fillText('Une créature confiée gagne de l\'expérience à chaque salle que tu nettoies, et revient en pleine forme.',SCX,142);
 const pm=G.pension;if(pm){ctx.fillStyle='#1d2a1c';rr(SCX-230,160,460,70,12);ctx.fill();ctx.strokeStyle='#7ad15a';ctx.lineWidth=1.5;rr(SCX-230,160,460,70,12);ctx.stroke();drawMon(ctx,sp(pm.id),SCX-190,206,1.2,{dir:'front',walk:true,sh:pm.shiny});ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(`En pension : ${sp(pm.id).name} · Nv ${pm.lvl}`,SCX-150,190);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(G.team.length<4?'[R] ou clic : la récupérer':'Équipe pleine : choisis une créature à échanger',SCX-150,214)}
 const cands=G.team.map((m,i)=>i).filter(i=>i!==G.act);if(!cands.length){ctx.textAlign='center';ctx.fillStyle='#8a7da0';ctx.font=F(16);ctx.fillText('Tu n\'as pas d\'autre créature à confier (la créature jouée reste avec toi).',SCX,330)}
 cands.forEach((ti,k)=>{const c=PC(k),m=G.team[ti],d=sp(m.id),hv=inR(mouse,c);ctx.fillStyle=hv?'#2a3a28':'#1d1628';rr(c.x,c.y,c.w,c.h,12);ctx.fill();ctx.strokeStyle=hv?'#7ad15a':'#33284a';ctx.lineWidth=2;rr(c.x,c.y,c.w,c.h,12);ctx.stroke();drawMon(ctx,d,c.x+c.w/2,c.y+80,1.8,{dir:'front',walk:hv});ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(17,700);ctx.fillText(d.name,c.x+c.w/2,c.y+132);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(`Nv ${m.lvl} · ${m.ko?'K.O.':m.hp+'/'+m.max+' PV'}`,c.x+c.w/2,c.y+152);ctx.fillStyle='#7ad15a';ctx.font=F(14,700);ctx.fillText(`[${k+1}] ${pm?'échanger':'confier'}`,c.x+c.w/2,c.y+176)});
 ctx.fillStyle='#8a7da0';ctx.font=F(14);ctx.textAlign='center';ctx.fillText('Échap : partir',SCX,H-30)}
/* ---- dessin des salles ---- */
function drawSpecial(r,t){const ty=r.type;
 if(ty==='secret'){ctx.fillStyle='rgba(154,122,255,.06)';ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);for(let k=0;k<12;k++){const a=t*.3+k*.52,x=CX+Math.cos(a)*(150+k*12),y=CY+Math.sin(a*1.3)*110;ctx.fillStyle='rgba(200,180,255,.35)';ctx.fillRect(x,y,2,2)}}
 if(ty==='prison'&&r.pz&&r.pz.st!=='gone'){const st=r.pz.st,lift=st==='open'?Math.min(1,r.pz.t/.8):0,d=sp(r.pz.id);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(CX,CY+30,46,12,0,0,7);ctx.fill();ctx.fillStyle='#3a3440';rr(CX-44,CY+18,88,12,4);ctx.fill();
  drawMon(ctx,d,CX,CY+6-(st==='open'?Math.abs(Math.sin(r.pz.t*8))*10:0),1.25*SPR_K,{sh:!!r.wsh,dir:'front',walk:st==='open'});if(st==='cage'){ctx.globalAlpha=.25+.1*Math.sin(t*3);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(CX,CY,1,0,7);ctx.fill();ctx.globalAlpha=1}
  ctx.save();ctx.translate(0,-lift*120);ctx.globalAlpha=1-lift;const gg=ctx.createLinearGradient(CX-44,0,CX+44,0);gg.addColorStop(0,'#5a5a66');gg.addColorStop(.5,'#b8b8c8');gg.addColorStop(1,'#4a4a56');ctx.strokeStyle=gg;ctx.lineWidth=3.5;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(CX+k*12,CY-52);ctx.lineTo(CX+k*12,CY+22);ctx.stroke()}ctx.fillStyle='#4a4a56';rr(CX-46,CY-58,92,9,3);ctx.fill();ctx.fillStyle='#e0524a';ctx.beginPath();ctx.arc(CX,CY-54,5,0,7);ctx.fill();ctx.fillStyle='#f2c14e';ctx.fillRect(CX-2,CY-56,4,4);ctx.restore();ctx.globalAlpha=1;
  if(st==='cage'){ctx.font=F(12,700);ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.fillText(`${d.name} prisonnier`,CX,CY-66);if(!r.enemies.some(e=>e.hp>0)){}}}
 if(ty==='autel')drawAltar(r,t);
 if(ty==='pension'){const x=CX,y=CY-90;ctx.fillStyle='rgba(120,90,40,.18)';ctx.beginPath();ctx.ellipse(CX,CY+40,240,120,0,0,7);ctx.fill();for(let k=0;k<26;k++){const a=k*2.4,rr2=60+(k*37)%170;ctx.strokeStyle='rgba(220,190,110,.35)';ctx.lineWidth=1.5;const px=CX+Math.cos(a)*rr2,py=CY+40+Math.sin(a)*rr2*.45;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+6,py-3);ctx.stroke()}
  ctx.fillStyle='#6a4a28';rr(x-70,y-14,140,34,6);ctx.fill();ctx.fillStyle='#8a6234';rr(x-74,y-20,148,10,4);ctx.fill();ctx.fillStyle='#7ad15a';ctx.font=F(13,700);ctx.textAlign='center';ctx.fillText('PENSION',x,y+8);
  const pm=G.pension;if(pm){drawMon(ctx,sp(pm.id),CX+150,CY+40,1.2*SPR_K,{sh:pm.shiny,dir:'side',walk:true,flip:Math.sin(t*.5)>0?1:0})}
  ctx.fillStyle=`rgba(122,209,90,${.25+.15*Math.sin(t*3)})`;rr(CX-24,CY-50,48,24,6);ctx.fill();ctx.strokeStyle='#7ad15a';ctx.lineWidth=1.5;rr(CX-24,CY-50,48,24,6);ctx.stroke();ctx.fillStyle='#dff6d0';ctx.font=F(11,700);ctx.fillText('ici',CX,CY-34)}
 if(ty==='arene')drawArena(r,t)}
/* ---- styles de porte supplémentaires ---- */
function doorStyle2(kind,hw,time,R0,rot){const top=-WT/2,icon=fn=>{ctx.save();ctx.translate(0,top-7);ctx.rotate(-rot);fn();ctx.restore()};
 if(kind==='prison'){for(let k=0;k<=10;k++){const a=Math.PI+k*Math.PI/10,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.92+(k===0||k===10?WT/2-4:-1);ctx.fillStyle='#4a4a56';ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);rr(-7,-5,14,10,2);ctx.fill();ctx.fillStyle='#8a8a98';ctx.beginPath();ctx.arc(0,0,1.6,0,7);ctx.fill();ctx.restore()}
  ctx.strokeStyle='rgba(150,150,165,.55)';ctx.lineWidth=2;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(k*hw/3.5,top+4);ctx.lineTo(k*hw/3.5,WT/2-8);ctx.stroke()}icon(()=>{ctx.fillStyle='#b8b8c8';rr(-5,-2,10,8,2);ctx.fill();ctx.strokeStyle='#b8b8c8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-2,3.5,Math.PI,0);ctx.stroke()});return true}
 if(kind==='autel'){ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw);lg.addColorStop(0,`rgba(220,30,40,${.3+.1*Math.sin(time*2)})`);lg.addColorStop(1,'rgba(220,30,40,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,WT/2,hw,Math.PI,0);ctx.fill();ctx.restore();
  for(let k=0;k<=10;k++){const a=Math.PI+k*Math.PI/10,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.92+(k===0||k===10?WT/2-4:-1);ctx.fillStyle=k%2?'#5a2a30':'#3e1e24';ctx.beginPath();ctx.ellipse(x,y,7.5,6,a,0,7);ctx.fill()}for(const sx of[-1,1]){const fl=Math.sin(time*11+sx);ctx.fillStyle='#e8dcc8';ctx.fillRect(sx*(hw+6)-2,WT/2-16,4,10);ctx.fillStyle='#ffb347';ctx.beginPath();ctx.ellipse(sx*(hw+6),WT/2-19+fl*.4,2.2,3.5+fl*.8,0,0,7);ctx.fill()}
  icon(()=>{ctx.fillStyle='#e0303a';ctx.beginPath();ctx.moveTo(0,-7);ctx.quadraticCurveTo(6,1,0,6);ctx.quadraticCurveTo(-6,1,0,-7);ctx.fill()});return true}
 if(kind==='pension'){ctx.fillStyle='rgba(122,209,90,.12)';ctx.beginPath();ctx.ellipse(0,WT/2,hw,WT*.6,0,Math.PI,0);ctx.fill();for(const sx of[-1,1]){ctx.fillStyle='#8a6234';ctx.fillRect(sx*(hw+5)-5,top-2,10,WT+4)}ctx.fillStyle='#a8783c';rr(-hw-12,top-12,2*hw+24,11,3);ctx.fill();ctx.fillStyle='#6fbf5a';for(let k=0;k<7;k++){ctx.beginPath();ctx.ellipse(-hw-6+k*(2*hw+12)/6,top-12,5,3,k,0,7);ctx.fill()}
  icon(()=>{ctx.fillStyle='#7ad15a';ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(0,-7);ctx.lineTo(7,0);ctx.closePath();ctx.fill();ctx.fillRect(-5,0,10,6);ctx.fillStyle='#2a1f14';ctx.fillRect(-1.5,2,3,4)});return true}
 if(kind==='arene'){for(let k=0;k<=10;k++){const a=Math.PI+k*Math.PI/10,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.92+(k===0||k===10?WT/2-4:-1);ctx.fillStyle=k%2?'#6a5a5a':'#4e4242';ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);rr(-7,-5,14,10,1);ctx.fill();ctx.restore()}for(const sx of[-1,1]){ctx.fillStyle='#a0303a';ctx.beginPath();ctx.moveTo(sx*(hw+2)-6,top);ctx.lineTo(sx*(hw+2)+6,top);ctx.lineTo(sx*(hw+2)+6,top+22);ctx.lineTo(sx*(hw+2),top+17);ctx.lineTo(sx*(hw+2)-6,top+22);ctx.closePath();ctx.fill()}
  icon(()=>{ctx.strokeStyle='#e8e0e8';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(6,6);ctx.moveTo(6,-6);ctx.lineTo(-6,6);ctx.stroke();ctx.fillStyle='#c0a060';ctx.fillRect(-7,4,4,3);ctx.fillRect(3,4,4,3)});return true}
 if(kind==='secret'){ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw);lg.addColorStop(0,'rgba(154,122,255,.35)');lg.addColorStop(1,'rgba(154,122,255,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,WT/2,hw,Math.PI,0);ctx.fill();ctx.restore();return false}
 return false}
/* ---- icônes de carte ---- */
function mapIcon(r,ix,iy,sz,big){const t=r.type;
 if(t==='secret'){ctx.fillStyle='#b48cff';ctx.font=F(big?22:11,700);ctx.textAlign='center';ctx.fillText('✦',ix,iy+(big?7:4))}
 if(t==='prison'){ctx.strokeStyle='#b8b8c8';ctx.lineWidth=big?2.5:1.2;for(let k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(ix+k*3*sz,iy-4*sz);ctx.lineTo(ix+k*3*sz,iy+4*sz);ctx.stroke()}}
 if(t==='autel'){ctx.fillStyle='#f4ead6';ctx.strokeStyle='#5a2030';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(ix,iy+.3*sz,3.4*sz,4.4*sz,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#a87a48';for(const[a2,b2]of[[-1.2,-1.4],[1.3,.2],[-.4,1.8]]){ctx.beginPath();ctx.arc(ix+a2*sz,iy+b2*sz,.8*sz,0,7);ctx.fill()}}
 if(t==='pension'){ctx.fillStyle='#7ad15a';ctx.beginPath();ctx.moveTo(ix-4.5*sz,iy);ctx.lineTo(ix,iy-4.5*sz);ctx.lineTo(ix+4.5*sz,iy);ctx.closePath();ctx.fill();ctx.fillRect(ix-3*sz,iy,6*sz,3.5*sz)}
 if(t==='arene'){ctx.strokeStyle='#ff9f68';ctx.lineWidth=big?2.5:1.3;ctx.beginPath();ctx.moveTo(ix-3.5*sz,iy-3.5*sz);ctx.lineTo(ix+3.5*sz,iy+3.5*sz);ctx.moveTo(ix+3.5*sz,iy-3.5*sz);ctx.lineTo(ix-3.5*sz,iy+3.5*sz);ctx.stroke()}}

/* ---- arène : gong de défi en bronze, sur une estrade, entre deux poteaux à bannières ---- */
const GONG_X=CX,GONG_Y=CY-14;
function drawArena(r,t){const A=r.ar||{},gx=GONG_X,gy=GONG_Y,since=A.gt?(performance.now()-A.gt)/1000:9,sw=since<3?Math.sin(since*14)*Math.exp(-since*1.6)*.22:Math.sin(t*1.3)*.025;
 // piste de sable et cercles de l'arène
 ctx.save();const sg=ctx.createRadialGradient(CX,CY,30,CX,CY,170);sg.addColorStop(0,'rgba(196,140,90,.16)');sg.addColorStop(1,'rgba(196,140,90,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(CX,CY,170,0,7);ctx.fill();
 ctx.strokeStyle='rgba(224,82,74,.28)';ctx.lineWidth=3;ctx.setLineDash([14,10]);ctx.beginPath();ctx.arc(CX,CY,156,t*.05,t*.05+7);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle='rgba(224,82,74,.18)';ctx.beginPath();ctx.arc(CX,CY,92,0,7);ctx.stroke();
 for(let k=0;k<8;k++){const a=k*Math.PI/4;ctx.fillStyle='rgba(224,82,74,.22)';ctx.beginPath();ctx.arc(CX+Math.cos(a)*156,CY+Math.sin(a)*156,4,0,7);ctx.fill()}
 if(since<1.6){const q=since/1.6;ctx.strokeStyle=`rgba(255,207,106,${.6*(1-q)})`;ctx.lineWidth=4*(1-q)+1;for(const d of[0,.25]){const qq=Math.max(0,q-d);ctx.beginPath();ctx.arc(gx,gy,30+qq*220,0,7);ctx.stroke()}}
 // estrade
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(gx,gy+44,62,14,0,0,7);ctx.fill();
 ctx.fillStyle='#4a3a44';rr(gx-58,gy+26,116,18,6);ctx.fill();ctx.fillStyle='#6a5560';rr(gx-58,gy+26,116,6,4);ctx.fill();ctx.fillStyle='#e0524a';ctx.fillRect(gx-50,gy+33,100,2);
 // poteaux et bannières
 for(const sd of[-1,1]){const px=gx+sd*44;ctx.fillStyle='#3a2a22';ctx.fillRect(px-4,gy-46,8,74);ctx.fillStyle='#5a4232';ctx.fillRect(px-4,gy-46,3,74);ctx.fillStyle='#c8a040';ctx.beginPath();ctx.arc(px,gy-48,5,0,7);ctx.fill();
  const wv=Math.sin(t*2+sd)*2;ctx.fillStyle='#b0303a';ctx.beginPath();ctx.moveTo(px+sd*4,gy-40);ctx.lineTo(px+sd*18,gy-40);ctx.lineTo(px+sd*(18+wv),gy-4);ctx.lineTo(px+sd*11,gy-10);ctx.lineTo(px+sd*(4+wv*.5),gy-4);ctx.closePath();ctx.fill();ctx.fillStyle='#ffcf6a';ctx.beginPath();ctx.arc(px+sd*11,gy-27,3,0,7);ctx.fill()}
 ctx.fillStyle='#3a2a22';ctx.fillRect(gx-48,gy-46,96,7);ctx.fillStyle='#5a4232';ctx.fillRect(gx-48,gy-46,96,2);
 // gong suspendu qui se balance
 ctx.save();ctx.translate(gx,gy-40);ctx.rotate(sw);ctx.strokeStyle='#2a1e18';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(-8,14);ctx.moveTo(10,0);ctx.lineTo(8,14);ctx.stroke();
 const R=24,cy2=38,g=ctx.createRadialGradient(-7,cy2-8,3,0,cy2,R);g.addColorStop(0,'#ffe9a8');g.addColorStop(.45,'#d9a441');g.addColorStop(1,'#8a5a1a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,cy2,R,0,7);ctx.fill();
 ctx.strokeStyle='#6a4210';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='rgba(106,66,16,.6)';ctx.lineWidth=1;for(const rr2 of[8,15])ctx.beginPath(),ctx.arc(0,cy2,rr2,0,7),ctx.stroke();
 ctx.fillStyle='#b0303a';ctx.beginPath();ctx.arc(0,cy2,4,0,7);ctx.fill();
 const sh=(t*.6)%2.4;if(sh<1){ctx.save();ctx.beginPath();ctx.arc(0,cy2,R-1,0,7);ctx.clip();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(-R+sh*2*R,cy2-R);ctx.lineTo(-R+sh*2*R+8,cy2-R);ctx.lineTo(-R+sh*2*R-6,cy2+R);ctx.lineTo(-R+sh*2*R-14,cy2+R);ctx.closePath();ctx.fill();ctx.restore()}
 ctx.restore();
 // invitation ou compteur de vagues
 if(A.ph==='idle'){const pu=.5+.5*Math.sin(t*3);glowAt(gx,gy-2,46,'255,207,106',.18+.12*pu);ctx.font=F(12,700);ctx.textAlign='center';const msgT='Frappe le gong (contact ou tir) pour lancer 3 vagues';const w=ctx.measureText(msgT).width+24;frame(gx-w/2,gy-84,w,24,'#e0524a',{r:8,lw:2,noRivets:true});ctx.fillStyle='#ffcf9a';ctx.fillText(msgT,gx,gy-67.5)}
 else if(A.ph==='fight'){ctx.font=F(14,700);ctx.textAlign='center';ctx.fillStyle='#ff9f68';ctx.fillText(`Vague ${A.w} / 3`,CX,IY0+22)}
 ctx.restore()}
