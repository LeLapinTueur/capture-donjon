/* Capture Donjon — jeu/objets.js */
/* ================= objets : Baie Boum, passe-partout, coffres ; décor : hautes herbes, feux de camp ================= */
function drawBomb(x,y,s,fuse){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,9,8,2.6,0,0,7);ctx.fill();const g=ctx.createRadialGradient(-3,-3,1,0,0,9);g.addColorStop(0,'#ff8a9a');g.addColorStop(.5,'#d0304a');g.addColorStop(1,'#701828');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();
 ctx.strokeStyle='#4a1018';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(-3,-3.5,2.2,1.3,-.6,0,7);ctx.fill();ctx.fillStyle='#4a8a3a';ctx.beginPath();ctx.ellipse(2,-9,4,1.8,-.5,0,7);ctx.fill();ctx.strokeStyle='#8a6a3a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-1,-8);ctx.quadraticCurveTo(-3,-12,-1,-14);ctx.stroke();
 if(fuse){glowAt(-1,-14,8,'255,200,80',.9);ctx.fillStyle='#fff6c0';ctx.fillRect(-2,-15,2,2)}ctx.restore()}
function drawPKey(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-.5);const g=ctx.createLinearGradient(-6,-8,6,8);g.addColorStop(0,'#f0f4f8');g.addColorStop(.5,'#a8b4c4');g.addColorStop(1,'#5a6474');ctx.fillStyle=g;ctx.strokeStyle='#3a4250';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-6,4.5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#2a3038';ctx.beginPath();ctx.arc(0,-6,1.8,0,7);ctx.fill();ctx.fillStyle=g;ctx.fillRect(-1.3,-1.5,2.6,10);ctx.strokeRect(-1.3,-1.5,2.6,10);ctx.fillRect(1.3,5,2.8,1.8);ctx.fillRect(1.3,2.4,2,1.6);ctx.restore()}
function placeBomb(){if(G.mode!=='play')return;if((G.bombs||0)<=0){if(G.sc<=0){msg('Plus de Baie Boum');G.sc=1.2}return}G.bombs--;(G.pbombs=G.pbombs||[]).push({x:P.x,y:P.y+6,t:1.6});atkSnd('blip',P.x,P.y)}
function updBombs(r,dt){if(!G.pbombs||!G.pbombs.length)return;for(const b of G.pbombs){b.t-=dt;if(b.t<=0){b.done=true;explode(r,b.x,b.y)}}G.pbombs=G.pbombs.filter(b=>!b.done)}
function explode(r,x,y){const R0=78;G.shake=.35;burst(x,y,'#ff9f43',30,260);burst(x,y,'#ffe066',20,200);burst(x,y,'#6a5a4a',16,140);(G.fxr=G.fxr||[]).push({x,y,R:8,max:R0,l:.35,c:'#ff7a3d'});atkSnd('rumble',x,y);
 const dmg=monDmg(act())*4+4;for(const e of r.enemies)if(e.hp>0&&!e.shield&&dist(x,y,e.x,e.y)<R0+e.r)abHit(e,dmg,'feu',{});if(r.wild&&dist(x,y,r.wild.x,r.wild.y)<R0+r.wild.r){r.wild.hp=Math.max(1,r.wild.hp-dmg*.5);r.wild.flash=.2}
 if(dist(x,y,P.x,P.y)<R0*.8+P.r)hurt(null,1);
 // rochers / rochers cadeaux
 let ch=false;for(let i=0;i<COLS*ROWS;i++){if(r.grid[i]!==1)continue;const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;if(dist(x,y,cx,cy)<R0+10){if(r.gift===i){giftHit(r,i,9);continue}r.grid[i]=0;ch=true;burst(cx,cy,'#8a7fa0',14,150);if(Math.random()<.08)addPick(r,cx,cy,'coin')}}if(ch)connected(r);
 // murs secrets
 for(const[dx,dy]of DIRS){const n=hiddenNb(r,dx,dy);if(!n)continue;const wx=dx?(dx<0?IX0:IX1):CX,wy=dy?(dy<0?IY0:IY1):CY;if(dist(x,y,wx,wy)<R0+30){n.crack=99;crackHit(r,{x:wx+dx*5,y:wy+dy*5},true)}}
 // herbes & feux
 if(r.grass)r.grass=r.grass.filter(i=>{const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;if(dist(x,y,cx,cy)<R0+14){burst(cx,cy,'#5a8a3a',8,90);return false}return true});
 for(const f of r.fires||[])if(f.lit&&dist(x,y,f.x,f.y)<R0+16)putOut(r,f,true)}
function drawBombs(t){for(const b of G.pbombs||[]){const q=b.t/1.6,pu=1+(1-q)*.25*Math.abs(Math.sin(t*(8+(1-q)*20)));glowAt(b.x,b.y,30*(1-q)+8,'255,80,60',.35*(1-q));drawBomb(b.x,b.y,1.3*pu,true)}}
/* ---- coffres ---- */
function drawChest(p,t){const iron=p.t==='iron',o=p.open?Math.min(1,(performance.now()-p.ot)/350):0,x=p.x,y=p.y;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+12,18,5,0,0,7);ctx.fill();
 const base=iron?['#8a94a4','#4a5260']:['#a8703c','#6a4220'],g=ctx.createLinearGradient(0,y-4,0,y+12);g.addColorStop(0,base[0]);g.addColorStop(1,base[1]);ctx.fillStyle=g;rr(x-16,y-4,32,16,3);ctx.fill();ctx.strokeStyle=iron?'#2a3038':'#3a2410';ctx.lineWidth=1.5;rr(x-16,y-4,32,16,3);ctx.stroke();
 ctx.fillStyle=iron?'#c8d0dc':'#c8a060';ctx.fillRect(x-16,y+2,32,2.5);
 ctx.save();ctx.translate(x,y-4);ctx.scale(1,1-o*1.6);const g2=ctx.createLinearGradient(0,-10,0,0);g2.addColorStop(0,base[0]);g2.addColorStop(1,base[1]);ctx.fillStyle=g2;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-16,-5);ctx.quadraticCurveTo(0,-14,16,-5);ctx.lineTo(16,0);ctx.closePath();ctx.fill();ctx.strokeStyle=iron?'#2a3038':'#3a2410';ctx.stroke();ctx.restore();
 if(!p.open){ctx.fillStyle=iron?'#e8c84a':'#d8b060';rr(x-4,y-6,8,8,2);ctx.fill();if(iron){ctx.fillStyle='#2a2010';ctx.beginPath();ctx.arc(x,y-3,1.4,0,7);ctx.fill();ctx.fillRect(x-.6,y-3,1.2,3)}const ph=(t*.4+x*.01)%1;if(ph<.1)glowAt(x+8,y-8,10,'255,255,220',.6*(1-ph*10))}
 else{ctx.fillStyle='#120c16';ctx.fillRect(x-14,y-4,28,4);if(o<1)glowAt(x,y-6,30,'255,224,140',.6*(1-o))}ctx.restore()}
function openChest(r,p){const iron=p.t==='iron';if(iron){if((G.pkeys||0)<=0){if(G.sc<=0){msg('Ce coffre en fer est verrouillé : il faut un passe-partout');G.sc=2}return}G.pkeys--;msg('Le passe-partout ouvre le coffre en fer')}
 p.open=true;know('i:chest');p.ot=performance.now();pickSnd('buy');burst(p.x,p.y-6,iron?'#c8d0dc':'#d8b060',16,140);const x=p.x,y=p.y+26,drop=k=>addPick(r,x+rnd(-36,36),y+rnd(-6,14),k);
 if(iron){const q=Math.random();if(q<.45){const c=rollCharm();if(c)r.pick.push({x,y:y+6,k:'charm',id:c});else r.pick.push({x,y:y+6,k:'ct',id:rollCT()})}else if(q<.7)r.pick.push({x,y:y+6,k:'ct',id:rollCT()});else if(q<.8){drop('candy');drop('coin5')}else{drop('coin5');drop('coin5');drop('bomb');drop('pkey')}drop('coin5')}
 else{const n=ri(1,3);for(let i=0;i<n;i++){const q=Math.random();drop(q<.32?'coin':q<.5?'coin5':q<.65?'bomb':q<.75?'pkey':q<.86?'vit':q<.94?'heart':'ball')}}saveRun()}
/* ---- portes verrouillées ---- */
function drawPadlock(x,y,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#c8d0dc';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-4,6,Math.PI,0);ctx.stroke();const g=ctx.createLinearGradient(0,-4,0,8);g.addColorStop(0,'#e8c84a');g.addColorStop(1,'#a07a20');ctx.fillStyle=g;rr(-8,-4,16,13,3);ctx.fill();ctx.strokeStyle='#5a4010';ctx.lineWidth=1.2;rr(-8,-4,16,13,3);ctx.stroke();ctx.fillStyle='#2a2010';ctx.beginPath();ctx.arc(0,1,1.8,0,7);ctx.fill();ctx.fillRect(-.7,1,1.4,4);ctx.restore()}
function tryUnlock(n){if(!n||!n.locked)return true;if((G.pkeys||0)>0){G.pkeys--;n.locked=false;pickSnd('buy');msg('Le passe-partout déverrouille la porte');burst(P.x,P.y,'#c8d0dc',14,120);return true}if(G.hintCd<=0){msg('Porte verrouillée : il faut un passe-partout');G.hintCd=2.5}return false}
/* ---- hautes herbes ---- */
const inGrassAt=(r,x,y)=>{if(!r||!r.grass||!r.grass.length)return false;const c=Math.floor((x-IX0)/TS),w=Math.floor((y-IY0)/TS);return r.grass.includes(w*COLS+c)};
function growDecor(r){const free=[];for(let i=0;i<COLS*ROWS;i++){if(r.grid[i]!==0||(r.reach&&!r.reach[i]))continue;const c=i%COLS,w=i/COLS|0,mc=(COLS-1)/2,mr=(ROWS-1)/2;if((c===mc&&(w<2||w>ROWS-3))||(w===mr&&(c<2||c>COLS-3)))continue;free.push(i)}
 if(Math.random()<.32){r.grass=[];const nP=ri(1,3);for(let k=0;k<nP;k++){let i=pick(free);const len=ri(4,9);for(let j=0;j<len&&i!=null;j++){if(free.includes(i)&&!r.grass.includes(i))r.grass.push(i);const c=i%COLS,w=i/COLS|0,[a,b]=pick(DIRS),nc=c+a,nw=w+b;if(nc>=0&&nw>=0&&nc<COLS&&nw<ROWS)i=nw*COLS+nc}}}
 if(Math.random()<.22){r.fires=[];const n=ri(1,3);for(let k=0;k<n;k++){const i=pick(free);if(i==null||(r.grass&&r.grass.includes(i))||r.fires.some(f=>f.i===i))continue;r.fires.push({i,x:IX0+(i%COLS+.5)*TS,y:IY0+((i/COLS|0)+.5)*TS,hp:4,lit:true})}}}
function drawGrass(r,t){if(!r.grass||!r.grass.length)return;const pin=inGrassAt(r,P.x,P.y);for(const i of r.grass){const x0=IX0+(i%COLS)*TS,y0=IY0+(i/COLS|0)*TS,R0=mulberry(i*131+7);ctx.fillStyle='rgba(30,80,30,.45)';rr(x0,y0+4,TS,TS-4,12);ctx.fill();
 for(let k=0;k<15;k++){const bx=x0+3+R0()*(TS-6),by=y0+TS-2-R0()*(TS-14),h=13+R0()*14,near=dist(bx,by,P.x,P.y)<26,sw=Math.sin(t*2+bx*.1)*2+(near?(bx<P.x?-6:6):0);ctx.strokeStyle=k%3?'#5a9a3a':'#7ac04a';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+sw*.4,by-h*.6,bx+sw,by-h);ctx.stroke()}}
 if(pin&&Math.random()<.15)burst(P.x+rnd(-10,10),P.y+8,'#7ac04a',2,50)}
function grassBoost(m,ent){return hasT(sp(m.id),'plante')&&inGrassAt(R(),ent.x,ent.y)}
/* ---- feux de camp ---- */
function putOut(r,f,quiet){f.lit=false;f.hp=0;f.smoke=performance.now();burst(f.x,f.y-6,'#9a90a8',14,110);if(!quiet&&Math.random()<.35)addPick(r,f.x,f.y+30,pick(['coin','coin','bomb','coin5']))}
function updFires(r,dt){if(!r.fires)return;for(const f of r.fires){if(!f.lit)continue;const d=dist(P.x,P.y,f.x,f.y);if(d<24){const a=act();if(hasT(sp(a.id),'feu')){if(a.hp<a.max){a.hp+=1;txt(P.x,P.y-30,'+1 PV','#ffb347');burst(f.x,f.y,'#ffb347',16,140);putOut(r,f,true);msg(`${sp(a.id).name} absorbe le feu de camp`)}}else{hurt('feu',lvlRef(),null);if(d>0.1){P.x=f.x+(P.x-f.x)/d*26;P.y=f.y+(P.y-f.y)/d*26}}}}}
function fireHit(r,b){if(!r.fires)return false;for(const f of r.fires){if(!f.lit||dist(b.x,b.y,f.x,f.y)>14+b.r)continue;b.l=0;f.hp-=hasT({type:b.type},'eau')||b.type==='eau'?4:1;burst(b.x,b.y,'#c8c0d0',5,70);if(f.hp<=0)putOut(r,f);return true}return false}
function drawFires(r,t){if(!r.fires)return;for(const f of r.fires){const x=f.x,y=f.y+8;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+4,20,6,0,0,7);ctx.fill();for(let k=0;k<8;k++){const a=k/8*Math.PI*2;ctx.fillStyle=k%2?'#6a6270':'#7a7280';ctx.beginPath();ctx.ellipse(x+Math.cos(a)*15,y+Math.sin(a)*5,4.5,3.5,0,0,7);ctx.fill()}
 ctx.strokeStyle='#5a3a1c';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y+2);ctx.lineTo(x+8,y-3);ctx.moveTo(x-8,y-3);ctx.lineTo(x+10,y+2);ctx.stroke();
 if(f.lit){const q=f.hp/4;glowAt(x,y-8,46*q+14,f.pk?'255,110,200':'255,140,40',f.pk?.27:.45);for(let k=0;k<4;k++)flameTongue(x-7+k*4.6,y,(4+q*3)*(k===1||k===2?1.2:.8),(10+q*14)*(k===1||k===2?1.25:.8),k*1.9+x*.07,t,f.pk);for(let k=0;k<3;k++){const ph=(t*1.3+k*.33+x*.01)%1;ctx.fillStyle=f.pk?`rgba(255,${200-ph*90|0},230,${1-ph})`:`rgba(255,${200-ph*120|0},80,${1-ph})`;ctx.fillRect(x+Math.sin(k*2+t*3)*6,y-16-ph*26,1.8,1.8)}}
 else{const sm=(performance.now()-(f.smoke||0))/1000;for(let k=0;k<3;k++){const ph=(t*.4+k*.33)%1;ctx.fillStyle=`rgba(140,130,150,${(sm<6?.35:.12)*Math.sin(ph*Math.PI)})`;ctx.beginPath();ctx.arc(x+Math.sin(t+k)*4+ph*6,y-6-ph*30,3+ph*7,0,7);ctx.fill()}}}}

/* ================= vitamines (effet caché, apparence tirée au hasard à chaque partie) ================= */
const VIT=[
 {n:'Protéine',d:'+1 en Force',e:{up:'dmg',v:1},good:1},{n:'Fer',d:'+1 en Cadence de tir',e:{up:'rate',v:1},good:1},{n:'Zinc',d:'+1 en Vitesse',e:{up:'spd',v:1},good:1},
 {n:'Calcium',d:'+1 en Vitesse des tirs',e:{up:'ss',v:1},good:1},{n:'PV Plus',d:'+1 PV max',e:{pv:1},good:1},
 {n:'Vitamine molle',d:'−1 en Force',e:{up:'dmg',v:-1},good:0},{n:'Vitamine lourde',d:'−1 en Cadence de tir',e:{up:'rate',v:-1},good:0},{n:'Vitamine pâteuse',d:'−1 en Vitesse',e:{up:'spd',v:-1},good:0},
 {n:'Vitamine tiède',d:'−1 en Vitesse des tirs',e:{up:'ss',v:-1},good:0},{n:'Vitamine amère',d:'−1 PV max',e:{pv:-1},good:0},{n:'Vitamine mystère',d:'Un effet au hasard à chaque fois',e:{rand:1},good:2},
 /* ajoutées à la fin : les parties enregistrées désignent les vitamines par leur rang */
 {n:'Magnésium',d:'+1 en Portée',e:{up:'range',v:1},good:1},{n:'Vitamine trouble',d:'−1 en Portée',e:{up:'range',v:-1},good:0}];
const VLOOK=[['#e84a4a','#ffffff',0],['#4a8ae8','#ffffff',0],['#f2c14e','#e84a4a',1],['#7ad15a','#2e7a3a',0],['#b05ad8','#f2c14e',2],['#ff8fc8','#8a4ad8',1],['#f4f0e8','#2a2a3a',2],['#4ad8d0','#f27a3a',0],['#e8d8a8','#7a5a3a',1],['#3a3a4a','#e84a4a',0],['#9be7ff','#ff6060',1],['#ff9a5a','#5a2a7a',2],['#c8f07a','#f4f0e8',1]];
const rollVit=()=>Math.floor(Math.random()*VIT.length);
const vitLook=v=>VLOOK[(G.vitLook&&G.vitLook[v]!=null?G.vitLook[v]:v)%VLOOK.length];
const vitName=v=>(G.vitKnown||[]).includes(v)?VIT[v].n:'Vitamine ???';
function drawVit(x,y,s,v,rot){const[c1,c2,pat]=vitLook(v);ctx.save();ctx.translate(x,y);ctx.rotate(rot==null?-.6:rot);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1,6,8,2.5,0,0,7);ctx.fill();
 const cap=()=>{ctx.beginPath();ctx.moveTo(-4.5,-4.5);ctx.lineTo(4.5,-4.5);ctx.arc(4.5,0,4.5,-Math.PI/2,Math.PI/2);ctx.lineTo(-4.5,4.5);ctx.arc(-4.5,0,4.5,Math.PI/2,Math.PI*1.5);ctx.closePath()};
 ctx.save();cap();ctx.clip();ctx.fillStyle=c1;ctx.fillRect(-10,-6,10,12);ctx.fillStyle=c2;ctx.fillRect(0,-6,10,12);
 if(pat===1){ctx.fillStyle='rgba(255,255,255,.55)';for(const[dx,dy]of[[-6,-1.5],[-3.5,2],[-2,-2.5]]){ctx.beginPath();ctx.arc(dx,dy,1,0,7);ctx.fill()}}
 if(pat===2){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(2,-5,1.6,10);ctx.fillRect(5,-5,1.6,10)}
 ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-7,-3.2,11,1.6);ctx.restore();
 ctx.strokeStyle='rgba(20,10,20,.7)';ctx.lineWidth=1;cap();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-4.5);ctx.lineTo(0,4.5);ctx.stroke();ctx.restore()}
function pickVit(r,p){if(p.v==null)p.v=rollVit();(G.vits=G.vits||[]).push(p.v);p.dead=true;pickSnd('ball');txt(p.x,p.y,vitName(p.v),'#ffd6f5');msg(`${vitName(p.v)} rangée dans ton sac · F → Sac pour la donner à une créature`)}
function vitUpd(r){}
function takeVit(i,mm){const L=G.vits||[];if(i==null||i<0||i>=L.length)return;const v=L.splice(i,1)[0];let k=v;
 if(VIT[v].e.rand){k=rollVit();while(VIT[k].e.rand)k=rollVit()}
 const m=mm||G.team[G.menuSel]||act(),d=sp(m.id),V=VIT[k],e=V.e;G.vitKnown=G.vitKnown||[];const first=!G.vitKnown.includes(v);if(first)G.vitKnown.push(v);
 if(e.up)m.up[e.up]=Math.max(-6,(m.up[e.up]||0)+e.v);if(e.pv){m.max=Math.max(3,m.max+e.pv);m.hp=Math.max(1,Math.min(m.max,m.hp+(e.pv>0?e.pv:0)))}
 const good=V.good===1;jingle(good?'level':'over2');G.vitFx={t0:performance.now(),txt:`${V.n} : ${V.d}`,good};
 msg(`${d.name} avale ${VIT[v].e.rand?'la Vitamine mystère… '+V.n:V.n} : ${V.d}${first&&!VIT[v].e.rand?' · identifiée !':''}`);saveRun()}
function drawVitFx(){const f=G.vitFx;if(!f)return;const q=(performance.now()-f.t0)/1000;if(q>2.2){G.vitFx=null;return}const a=Math.min(1,q*4,(2.2-q)*2);ctx.globalAlpha=a;ctx.font=F(16,700);const w=ctx.measureText(f.txt).width+30;ctx.fillStyle='rgba(12,9,18,.95)';rr(CX-w/2,284,w,34,10);ctx.fill();ctx.strokeStyle=f.good?'#7dff8a':'#d08aff';ctx.lineWidth=2;rr(CX-w/2,284,w,34,10);ctx.stroke();ctx.fillStyle=f.good?'#7dff8a':'#d08aff';ctx.textAlign='center';ctx.fillText(f.txt,CX,307);ctx.globalAlpha=1}

/* ================= Super Bonbon : +1 niveau à la créature choisie (rangé dans le sac) ================= */
function drawCandy(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 for(const sd of[-1,1]){ctx.fillStyle='#ff9ad5';ctx.beginPath();ctx.moveTo(sd*7,0);ctx.lineTo(sd*15,-6);ctx.lineTo(sd*13,0);ctx.lineTo(sd*15,6);ctx.closePath();ctx.fill();ctx.strokeStyle='#b0457e';ctx.lineWidth=1;ctx.stroke()}
 const g=ctx.createRadialGradient(-2,-3,1,0,0,9);g.addColorStop(0,'#fff6fb');g.addColorStop(1,'#9b6bff');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,8.5,0,7);ctx.fill();
 ctx.strokeStyle='#ffe066';ctx.lineWidth=2;ctx.beginPath();for(let a=0;a<4.2;a+=.25){const r=a*1.9;ctx.lineTo(Math.cos(a*2.2)*r*.9,Math.sin(a*2.2)*r*.9)}ctx.stroke();
 ctx.strokeStyle='#5a3aa0';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,8.5,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(-3,-4,2.4,1.4,-.5,0,7);ctx.fill();ctx.restore()}
function pickCandy(p){G.candies=(G.candies||0)+1;p.dead=true;know('i:candy');pickSnd('superball');burst(p.x,p.y,'#ffd6f5',20,160);txt(p.x,p.y-10,'Super Bonbon !','#ffd6f5');msg('Super Bonbon rangé dans le sac · F → Sac pour le donner à une créature')}
function useCandy(m){if(!m||(G.candies||0)<=0)return false;if(m.lvl>=50){msg(`${sp(m.id).name} est déjà au niveau maximum`);return false}
 G.candies--;levelUp(m);jingle('level');msg(m.ko?`${sp(m.id).name} gagne un niveau (Nv ${m.lvl}) mais reste K.O.`:`${sp(m.id).name} passe au niveau ${m.lvl} grâce au Super Bonbon !`);
 G.vitFx={txt:`${sp(m.id).name} : niveau ${m.lvl} !`,good:1,t0:performance.now()};return true}
