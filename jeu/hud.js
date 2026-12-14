/* Capture Donjon — jeu/hud.js */
/* ================= HUD et mini-carte =================
   HUD : barre de pierre bordée d'or, au style des menus. Quatre alvéoles d'équipe (plaques usées, portrait,
   PV en barre cerclée de bronze, XP),
   au centre les capacités A/E en médaillons ronds (pictogramme, remplissage pendant la recharge),
   à droite le nom de la couche ; pièces, balls et objets en ligne en haut à gauche de la salle.
   Mini-carte : posée en haut à droite de la salle, semi-transparente (s'efface quand la créature passe dessous),
   salles colorées par type avec leur icône, grandes salles dessinées plus grandes, objets à ramasser
   signalés dans chaque salle et résumés par icône sous la carte. */
const HUDF={sock:(x,y,r,on)=>{ctx.fillStyle='#0b0810';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle=on?'#f2c14e':'#4a3d62';ctx.lineWidth=on?2:1.3;ctx.stroke();if(on){const g=ctx.createRadialGradient(x,y,1,x,y,r+3);g.addColorStop(0,'rgba(242,193,78,.25)');g.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+3,0,7);ctx.fill()}},
 num:(t,x,y,c='#efe9f7',s=13)=>{ctx.font=F(s,700);ctx.textAlign='left';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}};
function hudBar(){ctx.save();const g=ctx.createLinearGradient(0,0,0,TOP);g.addColorStop(0,'#1c1526');g.addColorStop(1,'#100c17');ctx.fillStyle=g;ctx.fillRect(0,0,W,TOP);
 ctx.globalAlpha=.8;ctx.fillStyle=STONE();ctx.fillRect(0,0,W,TOP);ctx.globalAlpha=1;
 ctx.fillStyle='#07050b';ctx.fillRect(0,TOP-5,W,5);const gg=ctx.createLinearGradient(0,0,W,0);gg.addColorStop(0,'#7a5a22');gg.addColorStop(.5,'#e8b84a');gg.addColorStop(1,'#7a5a22');ctx.fillStyle=gg;ctx.fillRect(0,TOP-4,W,2);
 ctx.fillStyle='rgba(255,240,220,.06)';ctx.fillRect(0,0,W,1);
 for(const x of[334,758]){ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x,6,2,TOP-14);ctx.fillStyle='rgba(255,240,220,.06)';ctx.fillRect(x+2,6,1,TOP-14)}
 bracket(2,2,1,1,'#8a6a42',14);bracket(W-2,2,-1,1,'#8a6a42',14);ctx.restore()}
function hudTeam(t){for(let i=0;i<4;i++){const m=G.team[i],x=8+i*81,y=6,w=75,h=70;
  if(!m){ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';rr(x,y+1,w,h,10);ctx.fill();ctx.strokeStyle='#2a2138';ctx.lineWidth=1.5;rr(x,y+1,w,h,10);ctx.stroke();ctx.globalAlpha=.35;drawIcon('egg',x+w/2,y+h/2,'#4a3d62',0);ctx.restore();continue}
  const a=i===G.act,d=sp(m.id),tc=TD[d.type].c;drawPlate(x,y,w,h,a,false,t,10,700+i*13);
  ctx.save();rr(x+3,y+3,w-6,h-6,8);ctx.clip();const gl=ctx.createRadialGradient(x+w/2,y+28,2,x+w/2,y+28,36);gl.addColorStop(0,tc+'55');gl.addColorStop(1,tc+'00');ctx.fillStyle=gl;ctx.fillRect(x,y,w,h);ctx.restore();
  ctx.globalAlpha=m.ko?.3:1;drawMon(ctx,d,x+w/2,y+30,.8,{still:true,sh:m.shiny,noAura:true});ctx.globalAlpha=1;
  ctx.font=F(10,700);ctx.textAlign='left';ctx.fillStyle=a?'#ffd36b':'#8a7da0';ctx.fillText(i+1,x+7,y+14);
  {const s=`Nv ${m.lvl}`;ctx.font=F(11,700);const bw=ctx.measureText(s).width+10;ctx.fillStyle='#0b0810';rr(x+w-bw-4,y+4,bw,14,7);ctx.fill();ctx.strokeStyle='#8a6a42';ctx.lineWidth=1;rr(x+w-bw-4,y+4,bw,14,7);ctx.stroke();ctx.fillStyle='#9be7ff';ctx.textAlign='center';ctx.fillText(s,x+w-bw/2-4,y+14.5)}
  {const ks=[d.type,d.type2].filter(Boolean);ks.forEach((k,j)=>{ctx.fillStyle=TD[k].c;ctx.beginPath();ctx.arc(x+9+j*8,y+46,3,0,7);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1;ctx.stroke()})}
  /* PV : barre cerclée de bronze, segmentée */
  const bx=x+7,by=y+53,bw=w-14,p=Math.max(0,m.hp/m.max);ctx.fillStyle='#0b0810';rr(bx-1,by-1,bw+2,9,4);ctx.fill();
  const hc=p>.5?['#3fbf62','#8af0a0']:p>.25?['#d4a01a','#ffe080']:['#c83a3a','#ff8a8a'],hg=ctx.createLinearGradient(0,by,0,by+7);hg.addColorStop(0,hc[1]);hg.addColorStop(1,hc[0]);ctx.fillStyle=hg;rr(bx,by,Math.max(2,bw*p),7,3);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.35)';for(let k=1;k<5;k++)ctx.fillRect(bx+bw*k/5,by,1,7);ctx.strokeStyle='#8a6a42';ctx.lineWidth=1;rr(bx-1,by-1,bw+2,9,4);ctx.stroke();
  ctx.fillStyle='#0b0810';ctx.fillRect(bx,by+9,bw,3);ctx.fillStyle=xpFull(m)?'#f2c14e':'#7ad0ff';ctx.fillRect(bx,by+9,bw*Math.min(1,m.xp/xpNeed(m.lvl)),3);
  if(m.held)drawCharm(m.held,x+11,y+31,.5);
  if(m.ko){ctx.save();ctx.strokeStyle='rgba(255,80,80,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+22,y+16);ctx.lineTo(x+w-22,y+44);ctx.moveTo(x+w-22,y+16);ctx.lineTo(x+22,y+44);ctx.stroke();ctx.restore()}
  if(m.offers&&m.offers.length){ctx.fillStyle='#9be7ff';ctx.beginPath();ctx.arc(x+10,y+30,8,0,7);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#1b1422';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('★',x+10,y+34)}
  if(m.pts>0){const pu=.85+.15*Math.sin(t*5);ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(x+w-11,y+30,8*pu,0,7);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#1b1422';ctx.font=F(10,700);ctx.textAlign='center';ctx.fillText('+'+m.pts,x+w-11,y+33.5)}}}
/* noms des couches (le décor suit biomeOf) */
const COUCHES=['La Gueule de la Grotte','Les Galeries Suintantes','Le Bois Englouti','Les Racines Mortes','L\'Avant-poste Croquette','La Veine de Cristal','Les Échos Gelés','La Forge Noire','La Grande Porte'];
const coucheNom=f=>COUCHES[Math.max(1,Math.min(9,f||1))-1];
/* icône d'une capacité : un pictogramme par genre (et par effet pour les renforts) */
function abIcon(A,x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.lineJoin='round';const p=A.p||{};
 const L=(...q)=>{ctx.beginPath();ctx.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)ctx.lineTo(q[i],q[i+1]);ctx.stroke()},O=(a,b,r,f)=>{ctx.beginPath();ctx.arc(a,b,r,0,7);f?ctx.fill():ctx.stroke()};
 switch(A.k){
 case'dash':L(-9,-8,-1,0,-9,8);L(0,-8,8,0,0,8);if(p.ghost){ctx.globalAlpha=.5;L(-10,11,10,11)}break;
 case'beam':O(-8,0,4,1);ctx.lineWidth=5;L(-4,0,11,0);ctx.lineWidth=1.6;L(-8,-8,-8,-6);L(-8,6,-8,8);L(-14,0,-13,0);break;
 case'nova':O(0,0,3,1);ctx.lineWidth=2;O(0,0,7.5);ctx.globalAlpha=.6;O(0,0,11.5);break;
 case'stream':L(-10,0,10,-8);L(-10,0,11,0);L(-10,0,10,8);O(-10,0,2.6,1);break;
 case'proj':if(p.dirs){for(const a of[.785,2.356,3.927,5.498]){ctx.save();ctx.rotate(a);L(3,0,10,0);L(7,-3,10,0,7,3);ctx.restore()}}
  else if(p.home){O(-7,6,3,1);O(1,-1,3,1);O(8,-8,3,1);ctx.lineWidth=1.4;ctx.globalAlpha=.6;ctx.beginPath();ctx.moveTo(-11,10);ctx.quadraticCurveTo(-3,9,1,-1);ctx.quadraticCurveTo(4,-6,8,-8);ctx.stroke()}
  else if((p.n||1)>1){for(const a of[-.45,0,.45]){ctx.save();ctx.rotate(a);O(8,0,2.8,1);ctx.lineWidth=1.4;ctx.globalAlpha=.55;L(-8,0,4,0);ctx.restore()}}
  else{O(3,0,6,1);ctx.lineWidth=1.6;ctx.globalAlpha=.6;L(-11,-4,-5,-2);L(-12,1,-5,1);L(-10,5,-5,4)}break;
 case'orbit':ctx.lineWidth=1.4;ctx.globalAlpha=.55;O(0,0,9);ctx.globalAlpha=1;O(0,0,3,1);O(9,0,3.4,1);O(-9,0,3.4,1);break;
 case'strike':ctx.beginPath();ctx.moveTo(2,-12);ctx.lineTo(-6,1);ctx.lineTo(0,1);ctx.lineTo(-3,12);ctx.lineTo(7,-3);ctx.lineTo(1,-3);ctx.closePath();ctx.fill();break;
 case'blast':for(const[a,b,r]of[[-5,-8,3.6],[4,-6,3],[0,-1,3.4]]){ctx.beginPath();ctx.moveTo(a-r,b);ctx.lineTo(a-r*.3,b-r);ctx.lineTo(a+r,b-r*.4);ctx.lineTo(a+r*.6,b+r);ctx.lineTo(a-r*.7,b+r*.8);ctx.closePath();ctx.fill()}ctx.lineWidth=1.8;L(-11,9,11,9);L(-8,5,-11,2);L(8,5,11,2);break;
 case'zone':ctx.lineWidth=2;ctx.setLineDash([3.5,3]);O(0,0,10);ctx.setLineDash([]);ctx.beginPath();ctx.arc(0,0,5,0,4.4);ctx.stroke();O(0,0,1.8,1);break;
 case'blink':ctx.lineWidth=1.8;ctx.setLineDash([1,4]);L(-11,8,-2,-1);ctx.setLineDash([]);ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2.4:7.5;ctx.lineTo(5+Math.cos(a)*r,-4+Math.sin(a)*r)}ctx.closePath();ctx.fill();break;
 case'buff':
  if(p.heal){ctx.fillRect(-3,-10,6,20);ctx.fillRect(-10,-3,20,6)}
  else if(p.shield){ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(9,-7);ctx.quadraticCurveTo(9,5,0,11);ctx.quadraticCurveTo(-9,5,-9,-7);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.5;L(0,-7,0,7)}
  else if(p.dmg){ctx.lineWidth=3;L(-8,8,6,-6);ctx.lineWidth=2.2;L(-10,2,-2,10);L(5,-9,9,-5);ctx.lineWidth=1.6;L(10,-10,12,-12)}
  else if(p.rate){for(const o of[-6,0,6]){L(o-2,4,o+3,-1);L(o,-3,o+3,-1,o+1,2)}ctx.lineWidth=1.6;L(-10,9,10,9)}
  else if(p.spd){ctx.beginPath();ctx.moveTo(-10,6);ctx.quadraticCurveTo(-2,-12,11,-8);ctx.quadraticCurveTo(4,-4,6,1);ctx.quadraticCurveTo(0,-1,-2,4);ctx.closePath();ctx.fill();ctx.lineWidth=1.5;L(-12,10,-4,10);L(-10,13,0,13)}
  else{O(0,0,4,1);for(let i=0;i<8;i++){const a=i*Math.PI/4;L(Math.cos(a)*7,Math.sin(a)*7,Math.cos(a)*10,Math.sin(a)*10)}}break;
 default:O(0,0,5,1)}
 ctx.restore()}
/* capacités A / E : deux médaillons ronds qui se remplissent pendant la recharge */
function hudAbilities(t){const m=act(),cx0=551,cy=38,R0=29;
 /* dalle sculptée qui relie les deux médaillons */
 ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';rr(cx0-120,cy-17,240,34,17);ctx.fill();ctx.strokeStyle='rgba(138,106,66,.55)';ctx.lineWidth=1.2;rr(cx0-120,cy-17,240,34,17);ctx.stroke();
 ctx.fillStyle='#8a6a42';for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(cx0+sx*112,cy);ctx.lineTo(cx0+sx*107,cy-4);ctx.lineTo(cx0+sx*102,cy);ctx.lineTo(cx0+sx*107,cy+4);ctx.closePath();ctx.fill()}
 ctx.fillStyle='rgba(138,106,66,.7)';ctx.beginPath();ctx.moveTo(cx0,cy-6);ctx.lineTo(cx0+5,cy);ctx.lineTo(cx0,cy+6);ctx.lineTo(cx0-5,cy);ctx.closePath();ctx.fill();ctx.restore();
 for(let k=0;k<2;k++){const x=cx0+(k?58:-58),y=cy,id=m.ab[k],A=id&&abGet(id),heal=isHealAb(A),rc=heal&&m.rcd?m.rcd[k]||0:0,cd=rc?0:m.cds[k]||0,ready=A&&cd<=0&&rc<=0,tc=A?TD[A.ty].c:'#4a3d62';
  const fr=!A?0:rc>0?1-rc/healRooms(m,A):cd>0?Math.max(0,1-cd/abCd(m,A)):1;
  ctx.save();
  /* halo quand c'est prêt */
  if(ready){const pu=.5+.5*Math.sin(t*3+k);const g=ctx.createRadialGradient(x,y,R0-4,x,y,R0+9);g.addColorStop(0,tc+'00');g.addColorStop(.4,tc+Math.round(60+70*pu).toString(16).padStart(2,'0'));g.addColorStop(1,tc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R0+9,0,7);ctx.fill()}
  /* anneau de bronze */
  const rg=ctx.createLinearGradient(x,y-R0-3,x,y+R0+3);rg.addColorStop(0,'#d8a650');rg.addColorStop(.5,'#7a5a22');rg.addColorStop(1,'#4a3414');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,R0+3,0,7);ctx.fill();
  ctx.fillStyle='#07050b';ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.fill();
  /* puits intérieur : rempli de la couleur du type à mesure qu'il se recharge */
  ctx.save();ctx.beginPath();ctx.arc(x,y,R0-2,0,7);ctx.clip();ctx.fillStyle='#120d1a';ctx.fillRect(x-R0,y-R0,R0*2,R0*2);
  if(A&&fr>0){const top=y+R0-2-(2*R0-4)*fr,wv=ready?0:2.2;const lg=ctx.createLinearGradient(0,y-R0,0,y+R0);lg.addColorStop(0,tc);lg.addColorStop(1,shade(tc,-.45));ctx.fillStyle=lg;ctx.globalAlpha=ready?1:.62;ctx.beginPath();ctx.moveTo(x-R0,y+R0);for(let i=0;i<=24;i++){const xx=x-R0+i*(2*R0)/24;ctx.lineTo(xx,top+Math.sin(i*.7+t*4)*wv)}ctx.lineTo(x+R0,y+R0);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
   if(!ready){ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++){const bx=x-10+i*10,by=y+R0-4-((t*16+i*9)%((2*R0-4)*fr+1));if(by>top+3)ctx.fillRect(bx,by,1.6,1.6)}}}
  /* reflet de verre */
  const hl=ctx.createLinearGradient(x,y-R0,x,y);hl.addColorStop(0,'rgba(255,255,255,.18)');hl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=hl;ctx.beginPath();ctx.ellipse(x,y-R0*.45,R0*.72,R0*.42,0,0,7);ctx.fill();ctx.restore();
  /* pictogramme */
  if(A){ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=4;abIcon(A,x,y-1,1.15,ready?'#ffffff':'rgba(225,215,240,.6)');ctx.shadowBlur=0}
  else{ctx.fillStyle='#4a3d62';ctx.font=F(16,700);ctx.textAlign='center';ctx.fillText('—',x,y+5)}
  ctx.strokeStyle=ready?'#f2c14e':'rgba(0,0,0,.6)';ctx.lineWidth=ready?1.6:1;ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.stroke();
  /* touche */
  const kx=x+(k?R0+1:-R0-1),ky=y-R0+9;ctx.fillStyle='#0a070f';rr(kx-8,ky-7,16,16,4);ctx.fill();ctx.fillStyle='#2a2138';rr(kx-8,ky-8,16,15,4);ctx.fill();ctx.strokeStyle=ready?'#c98a2b':'#4a3d62';ctx.lineWidth=1;rr(kx-8,ky-8,16,15,4);ctx.stroke();
  ctx.fillStyle='#e8def5';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText(k?'E':'A',kx,ky+3.5);
  /* temps ou salles restants */
  if(A&&!ready){const s=rc>0?`${rc} salle${rc>1?'s':''}`:Math.ceil(cd)+' s';ctx.font=F(10.5,700);const bw=ctx.measureText(s).width+12,by=y+R0-4;
   ctx.fillStyle='#0b0810';rr(x-bw/2,by-7,bw,14,7);ctx.fill();ctx.strokeStyle=rc>0?'#5fbf7a':tc;ctx.lineWidth=1;rr(x-bw/2,by-7,bw,14,7);ctx.stroke();ctx.fillStyle=rc>0?'#bdf5c8':'#fff';ctx.textAlign='center';ctx.fillText(s,x,by+3.5)}
  ctx.restore()}}
/* nom de la couche, à droite */
function hudDepth(t){const x0=766,cx=x0+93,fin=G.floor>=9,b=BIO(),nm=coucheNom(G.floor);
 ctx.save();ctx.textAlign='center';let fs=17,lines=[nm];ctx.font=F(fs,700);
 if(ctx.measureText(nm).width>176){const w=nm.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),d=Math.max(ctx.measureText(a).width,ctx.measureText(c).width);if(!best||d<best[0])best=[d,a,c]}lines=[best[1],best[2]];fs=16;ctx.font=F(fs,700)}
 const y0=lines.length>1?33:44;
 lines.forEach((l,i)=>{const y=y0+i*19;ctx.lineWidth=4;ctx.strokeStyle='#1a0f08';ctx.strokeText(l,cx,y);const tg=ctx.createLinearGradient(0,y-13,0,y);tg.addColorStop(0,'#ffe9a8');tg.addColorStop(1,'#e9a93a');ctx.fillStyle=tg;ctx.fillText(l,cx,y)});
 /* filet orné aux couleurs du décor */
 const ly=y0+(lines.length-1)*19+12,ac=fin?'#ff6a5a':b.door;ctx.strokeStyle=ac;ctx.globalAlpha=.7;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-70,ly);ctx.lineTo(cx-10,ly);ctx.moveTo(cx+10,ly);ctx.lineTo(cx+70,ly);ctx.stroke();ctx.globalAlpha=1;
 const pu=.75+.25*Math.sin(t*2);ctx.fillStyle=ac;ctx.beginPath();ctx.moveTo(cx,ly-4*pu);ctx.lineTo(cx+4,ly);ctx.lineTo(cx,ly+4*pu);ctx.lineTo(cx-4,ly);ctx.closePath();ctx.fill();
 for(const sx of[-1,1]){ctx.beginPath();ctx.arc(cx+sx*73,ly,1.6,0,7);ctx.fill()}
 ctx.restore()}
/* ressources : en ligne en haut à gauche de la salle, semi-transparentes */
let invA=1;
function hudInv(t){if(!G.team||keys.Tab)return;const y=TOP+24,x0=12,E=[];
 E.push({d:x=>coin(x,y-2,9),n:G.coins,c:'#ffe08a'});
 for(const k of BK)E.push({d:x=>drawBall(x,y,10,k),n:G.balls[k],on:G.sel===k});
 E.push({d:x=>drawBomb(x,y+1,1.15,false),n:G.bombs||0});E.push({d:x=>drawPKey(x,y,1.25),n:G.pkeys||0});
 const nv=(G.vits||[]).length;E.push({d:x=>{ctx.globalAlpha*=nv?1:.4;drawVit(x,y,1.1,nv?G.vits[nv-1]:0)},n:nv});
 ctx.save();ctx.font=F(17,700);let w=8;for(const e of E){e.w=26+ctx.measureText(e.n+'').width+14;w+=e.w}
 const px=P.x-CAM.x,py=P.y-CAM.y,under=px<x0+w+40&&py<y+60;invA+=((under?.3:1)-invA)*.12;
 ctx.globalAlpha=invA;ctx.fillStyle='rgba(10,7,16,.5)';rr(x0-4,y-18,w,36,12);ctx.fill();ctx.strokeStyle='rgba(201,138,43,.45)';ctx.lineWidth=1.1;rr(x0-4,y-18,w,36,12);ctx.stroke();
 let x=x0+12;for(const e of E){if(e.on){const g=ctx.createRadialGradient(x,y,2,x,y,17);g.addColorStop(0,'rgba(242,193,78,.45)');g.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,17,0,7);ctx.fill();ctx.strokeStyle='#f2c14e';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,13.5,0,7);ctx.stroke()}
  ctx.save();e.d(x);ctx.restore();HUDF.num(e.n+'',x+15,y+6,e.on?'#ffd36b':e.c||'#efe9f7',17);x+=e.w}
 ctx.restore()}
function drawHUD(){const t=performance.now()/1000;hudBar();hudTeam(t);hudAbilities(t);hudDepth(t);hudInv(t)}
/* ================= mini-carte ================= */
const MAPC={start:'#3d3a52',combat:'#463c58',capture:'#24557a',shop:'#7a5a1a',boss:'#7a2a2e',tresor:'#6e5a16',secret:'#4a2a7a',prison:'#4a4a5e',autel:'#6e2a3a',pension:'#2a5a3e',arene:'#7a4a1a',final:'#7a1a1a'};
function leftovers(r){const L=[];for(const p of r.pick||[]){if(p.dead||(p.k==='chest'&&p.open))continue;L.push(p.k)}return L}
const LCAT=k=>k==='coin'||k==='coin5'?'coin':k==='ball'||k==='superball'?'ball':k==='heart'||k==='miniheart'?'heart':k==='chest'?'chest':k==='bomb'?'bomb':k==='pkey'?'pkey':k==='key'?'key':'item';
function lootIcon(cat,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 switch(cat){case'coin':coin(0,-1,4.5);break;case'ball':drawBall(0,0,4.5,'basic');break;
  case'heart':ctx.fillStyle='#ff5a6a';ctx.beginPath();ctx.moveTo(0,4);ctx.bezierCurveTo(-6,0,-4,-5,0,-2);ctx.bezierCurveTo(4,-5,6,0,0,4);ctx.fill();break;
  case'chest':ctx.fillStyle='#8a5a2a';ctx.fillRect(-5,-3,10,7);ctx.fillStyle='#ffd84a';ctx.fillRect(-5,-1,10,1.5);ctx.fillRect(-1,-1,2,3);break;
  case'bomb':drawBomb(0,1,.55,false);break;case'pkey':drawPKey(0,0,.6);break;
  case'key':ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(-2,0,3,0,7);ctx.fill();ctx.fillRect(0,-1,6,2);ctx.fillRect(4,0,1.5,3);break;
  default:ctx.fillStyle='#c8a8ff';ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr2=i%2?1.8:5;ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}ctx.closePath();ctx.fill()}
 ctx.restore()}
function roomIcon(r,ix,iy,sz,big){const t=r.type;
 if(t==='capture')drawBall(ix,iy,4.5*sz,BK[0],0);
 else if(t==='boss'||t==='final'){ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.arc(ix,iy-1*sz,4*sz,0,7);ctx.fill();ctx.fillRect(ix-2.4*sz,iy+2*sz,4.8*sz,2.6*sz);ctx.fillStyle='#c0303a';ctx.beginPath();ctx.arc(ix-1.5*sz,iy-1*sz,1.2*sz,0,7);ctx.arc(ix+1.5*sz,iy-1*sz,1.2*sz,0,7);ctx.fill()}
 else if(t==='tresor'){ctx.fillStyle='#ffd84a';ctx.font=F(12*sz,700);ctx.textAlign='center';ctx.fillText('★',ix,iy+4*sz)}
 else if(t==='shop'){ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(ix,iy,4.2*sz,0,7);ctx.fill();ctx.fillStyle='#8a5a10';ctx.font=F(7*sz,700);ctx.textAlign='center';ctx.fillText('$',ix,iy+2.5*sz)}
 else if(t==='start'){ctx.fillStyle='rgba(232,222,245,.55)';ctx.beginPath();ctx.moveTo(ix,iy-3.5*sz);ctx.lineTo(ix+3.5*sz,iy);ctx.lineTo(ix,iy+3.5*sz);ctx.lineTo(ix-3.5*sz,iy);ctx.closePath();ctx.fill()}
 mapIcon(r,ix,iy,sz,big)}
function drawRoomMap(mx,my,mw,mh,cw,chh,gp,big){const c=R(),t=performance.now()/1000;ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
 const cmp=PS().compass,vis=r=>(!r.hidden||cmp)&&(r.visited||DIRS.some(([a,b])=>{const n=nbRaw(r,a,b);return n&&n.visited}));
 const rooms=Object.values(G.rooms).filter(vis);let ox=c.gx,oy=c.gy;
 if(big&&rooms.length){const xs=rooms.map(r=>r.gx),ys=rooms.map(r=>r.gy),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);ox=(x0+x1)/2;oy=(y0+y1)/2;const k=Math.min(1,(mw-20)/((x1-x0+1)*(cw+gp)),(mh-20)/((y1-y0+1)*(chh+gp)));cw*=k;chh*=k;gp*=k}
 const sw=cw+gp,sh=chh+gp,ctr=r=>[mx+mw/2+(r.gx-ox)*sw,my+mh/2+(r.gy-oy)*sh];
 const dims=r=>{const wd=r.sz==='wide'||r.sz==='big',tl=r.sz==='tall'||r.sz==='big';return[wd?sw-gp*.25:cw*.82,tl?sh-gp*.25:chh*.8]};
 /* couloirs */
 for(const r of rooms){if(!r.visited)continue;const[x,y]=ctr(r);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const n=nb(r,a,b);if(!n||!vis(n))continue;if(n.visited&&(a<0||b<0))continue;ctx.strokeStyle=n.visited?'rgba(138,125,160,.8)':'rgba(155,231,255,.55)';ctx.lineWidth=big?4:2.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+a*sw,y+b*sh);ctx.stroke()}}
 for(const r of rooms){const[cx,cy]=ctr(r),[w,h]=dims(r),rx=cx-w/2,ry=cy-h/2,cur=r===c,rad=big?6:3,sz=big?2:1;
  if(r.visited){ctx.fillStyle='#07050b';rr(rx+1,ry+2,w,h,rad);ctx.fill();const col=MAPC[r.type]||MAPC.combat;const g=ctx.createLinearGradient(0,ry,0,ry+h);g.addColorStop(0,shade(col,.25));g.addColorStop(1,col);ctx.fillStyle=g;rr(rx,ry,w,h,rad);ctx.fill();
   if(r.cleared&&!['shop','start'].includes(r.type)){ctx.fillStyle='rgba(0,0,0,.22)';rr(rx,ry,w,h,rad);ctx.fill()}
   ctx.strokeStyle=cur?'#f2c14e':r.sz?'#c8a8ff':'rgba(200,190,220,.55)';ctx.lineWidth=cur?(big?3:2):r.sz?1.6:1;rr(rx,ry,w,h,rad);ctx.stroke();
   if(r.sz&&!cur){ctx.strokeStyle='rgba(200,168,255,.35)';ctx.lineWidth=1;rr(rx+2.5,ry+2.5,w-5,h-5,Math.max(1,rad-1));ctx.stroke()}}
  else{const pu=.55+.45*Math.sin(t*3);ctx.fillStyle='rgba(40,32,62,.75)';rr(rx,ry,w,h,rad);ctx.fill();ctx.setLineDash(big?[6,4]:[3,2]);ctx.strokeStyle=`rgba(155,231,255,${.45+.4*pu})`;ctx.lineWidth=big?2:1.2;rr(rx,ry,w,h,rad);ctx.stroke();ctx.setLineDash([]);
   if(!MAPC[r.type]||r.type==='combat'){ctx.fillStyle=`rgba(155,231,255,${.6+.3*pu})`;ctx.font=F(big?18:9,700);ctx.textAlign='center';ctx.fillText('?',cx,cy+(big?6:3.5))}}
  ctx.globalAlpha=r.cleared&&r.type!=='shop'?.65:1;roomIcon(r,cx,cy,sz,big);ctx.globalAlpha=1;
  if(G.trap&&G.trap.k===r.gx+','+r.gy){ctx.fillStyle='#000';rr(cx-4*sz,cy-3*sz,8*sz,6*sz,2);ctx.fill();ctx.strokeStyle='#9be7ff';ctx.lineWidth=1;rr(cx-4*sz,cy-3*sz,8*sz,6*sz,2);ctx.stroke()}
  /* objets oubliés dans la salle */
  if(r.visited&&!cur){const cats=[...new Set(leftovers(r).map(LCAT))].slice(0,3);cats.forEach((k,j)=>lootIcon(k,rx+w-3.5*sz-j*6.5*sz,ry+h-3*sz,.62*sz))}
  if(cur){const pu=.6+.4*Math.sin(t*4);ctx.fillStyle=TD[sp(act().id).type].c;ctx.beginPath();ctx.arc(cx+(r.sz?((P.x-IX0)/(IX1-IX0)-.5)*w*.7:0),cy+(r.sz?((P.y-IY0)/(IY1-IY0)-.5)*h*.6:0),(big?5:2.8)*pu+(big?1:.6),0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke()}}
 ctx.restore()}
/* ---------- mini-carte posée sur la salle ---------- */
let mmA=1;
function drawMinimap(){if(!G.team||!G.rooms||keys.Tab)return;const mw=244,mh=150,x=W-mw-10,y=TOP+8,t=performance.now()/1000;
 const px=P.x-CAM.x,py=P.y-CAM.y,under=px>x-40&&py<y+mh+70;mmA+=((under?.32:1)-mmA)*.12;
 ctx.save();ctx.globalAlpha=mmA;
 ctx.fillStyle='rgba(10,7,16,.52)';rr(x,y,mw,mh,10);ctx.fill();ctx.strokeStyle='rgba(201,138,43,.55)';ctx.lineWidth=1.2;rr(x,y,mw,mh,10);ctx.stroke();
 for(const[a,b,sx,sy]of[[x,y,1,1],[x+mw,y,-1,1],[x,y+mh,1,-1],[x+mw,y+mh,-1,-1]])bracket(a,b,sx,sy,'#8a6a42',10);
 drawRoomMap(x+4,y+6,mw-8,mh-30,30,20,9,false);
 /* résumé des objets non ramassés sur la couche */
 const cnt={};for(const r of Object.values(G.rooms))if(r.visited&&r!==R())for(const k of leftovers(r)){const c=LCAT(k);cnt[c]=(cnt[c]||0)+1}
 const ks=Object.keys(cnt);ctx.fillStyle='rgba(0,0,0,.35)';rr(x+6,y+mh-22,mw-12,17,6);ctx.fill();
 if(!ks.length){ctx.fillStyle='rgba(168,155,192,.8)';ctx.font=F(10,600);ctx.textAlign='center';ctx.fillText('Rien d\'oublié derrière toi',x+mw/2,y+mh-10)}
 else{let cx2=x+14;ctx.font=F(10.5,700);for(const k of ks){lootIcon(k,cx2,y+mh-14,1);ctx.fillStyle='#efe9f7';ctx.textAlign='left';ctx.fillText('×'+cnt[k],cx2+7,y+mh-9.5);cx2+=ctx.measureText('×'+cnt[k]).width+20;if(cx2>x+mw-20)break}}
 ctx.fillStyle='rgba(155,231,255,.55)';ctx.font=F(9,600);ctx.textAlign='right';ctx.fillText('Tab',x+mw-8,y+13);
 ctx.restore()}
