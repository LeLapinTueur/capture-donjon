/* Capture Donjon — jeu/combat-fx.js */
/* ================= tirs, impacts, bandeaux d'ennemi, passage entre salles =================
   - Tirs du joueur dessinés selon le type (flammèche, goutte, feuille, étincelle, éclat de glace, onde de poing,
     goutte toxique, caillou, lame de vent, orbe psy, dard, feu follet, flamme draconique, orbe d'ombre,
     disque d'acier, étoile de fée…), avec une traînée de particules.
   - Tirs ennemis : même dessin selon le type, cerclé d'un liseré sombre et d'un halo rouge pour rester lisibles.
   - Impacts : chaque tir qui touche (ennemi, mur, rocher) laisse un petit effet propre à son type.
   - Bandeaux d'ennemi (boss et créature à capturer) : plaque de pierre et bronze en bas de l'écran,
     portrait dans un médaillon, nom en police grimoire, barre ornée.
   - Passage entre salles : glissement de caméra à la Isaac (l'ancienne salle part, la nouvelle arrive).
   - Portes des grandes salles : arche aux runes lilas. */

/* ---------- particules de traînée ---------- */
function tpart(x,y,c,r,l,vx,vy){if(G.mode!=='play'||G.parts.length>500)return;G.parts.push({x,y,vx:vx||0,vy:vy||0,l:l||.3,c,r:r||2.5})}
const SHOT={
 normal:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.4,'255,250,230',.35);trail(b,r*3,r*1.2,'255,245,220',.35);const g=ctx.createRadialGradient(b.x-r*.3,b.y-r*.3,0,b.x,b.y,r);g.addColorStop(0,'#fff');g.addColorStop(.6,'#efe6cf');g.addColorStop(1,'#b8ad92');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();sparkleAt(b.x,b.y,r*1.4,t*6,'rgba(255,255,255,.8)')},
 feu:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.8,'255,120,40',.5);trail(b,r*3.6,r*1.6,'255,110,30',.5);trail(b,r*2,r*.9,'255,220,90',.6);const fl=1+Math.sin(t*30+b.x)*.12;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a+Math.PI/2);
  for(const[k,c]of[[1,'#ff5a1f'],[.72,'#ffb347'],[.42,'#fff6c0']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-r*1.9*k*fl);ctx.quadraticCurveTo(r*1.1*k,-r*.2*k,r*.9*k,r*.5*k);ctx.arc(0,r*.5*k,r*.9*k,0,Math.PI);ctx.quadraticCurveTo(-r*1.1*k,-r*.2*k,0,-r*1.9*k*fl);ctx.fill()}ctx.restore();
  if(Math.random()<.45)tpart(b.x+rnd(-3,3),b.y+rnd(-3,3),Math.random()<.5?'#ffb347':'#ff6a2a',rnd(1.5,3),.35,-b.vx*.1+rnd(-20,20),-b.vy*.1-30)},
 eau:(b,r,a,t)=>{trail(b,r*3,r*1.1,'120,200,255',.35);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#d8f2ff');g.addColorStop(.5,'#5ab8ff');g.addColorStop(1,'#1a6ac8');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-r*2,0);ctx.quadraticCurveTo(-r*.3,-r*1.05,r*.4,-r);ctx.arc(r*.4,0,r,-Math.PI/2,Math.PI/2);ctx.quadraticCurveTo(-r*.3,r*1.05,-r*2,0);ctx.fill();ctx.strokeStyle='rgba(20,70,140,.7)';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(r*.5,-r*.35,r*.35,r*.2,0,0,7);ctx.fill();ctx.restore();
  if(Math.random()<.3)tpart(b.x,b.y,'#9ad8ff',rnd(1.5,2.5),.3,rnd(-25,25),rnd(-25,25))},
 plante:(b,r,a,t)=>{trail(b,r*2.5,r*.8,'120,220,110',.3);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*14+b.x*.02);const g=ctx.createLinearGradient(-r*1.5,0,r*1.5,0);g.addColorStop(0,'#2f9e44');g.addColorStop(.5,'#9ff08a');g.addColorStop(1,'#2f9e44');ctx.fillStyle=g;ctx.strokeStyle='#1a5a24';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-r*1.6,0);ctx.quadraticCurveTo(0,-r*1.1,r*1.6,0);ctx.quadraticCurveTo(0,r*1.1,-r*1.6,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-r*1.3,0);ctx.lineTo(r*1.3,0);ctx.stroke();ctx.restore();
  if(Math.random()<.2)tpart(b.x,b.y,'#7ad15a',2,.35,rnd(-20,20),rnd(-20,20))},
 elec:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.6,'255,224,102',.55);const ux=Math.cos(a),uy=Math.sin(a);ctx.strokeStyle='rgba(255,240,150,.85)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let k=1;k<=4;k++){const d=k*r*1.1,o=(k%2?1:-1)*r*.7*(.6+.4*Math.sin(t*40+k));ctx.lineTo(b.x-ux*d-uy*o,b.y-uy*d+ux*o)}ctx.stroke();
  ctx.strokeStyle='#fff6a0';ctx.lineWidth=1.3;ctx.beginPath();for(let k=0;k<4;k++){const an=k*1.6+t*25;ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+Math.cos(an)*r*1.5,b.y+Math.sin(an)*r*1.5)}ctx.stroke();ctx.fillStyle='#ffe066';ctx.beginPath();ctx.arc(b.x,b.y,r*.8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,r*.4,0,7);ctx.fill()},
 glace:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.2,'180,235,255',.35);trail(b,r*3,r*.9,'210,245,255',.45);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);const g=ctx.createLinearGradient(-r,-r,r*1.6,r);g.addColorStop(0,'#9ad8ec');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#7ac0de');ctx.fillStyle=g;ctx.strokeStyle='#4a90b8';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(r*1.8,0);ctx.lineTo(0,-r*.85);ctx.lineTo(-r*.6,0);ctx.lineTo(0,r*.85);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  if(Math.random()<.35)tpart(b.x+rnd(-2,2),b.y+rnd(-2,2),'#e8fbff',1.6,.4)},
 combat:(b,r,a,t)=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);
  for(const[k,al]of[[1,.35],[.7,.7]]){ctx.strokeStyle=`rgba(255,${150+60*k|0},90,${al})`;ctx.lineWidth=r*.7*k+1.5;ctx.lineCap='round';ctx.beginPath();ctx.arc(-r*.6,0,r*1.6*k,-1.05,1.05);ctx.stroke()}
  ctx.fillStyle='#ffd0a0';ctx.beginPath();ctx.arc(r*.5,0,r*.65,0,7);ctx.fill();for(const o of[-1,1]){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-r*1.6,o*r*.9);ctx.lineTo(-r*3,o*r*1.1);ctx.stroke()}ctx.restore()},
 poison:(b,r,a,t)=>{trail(b,r*2.4,r*1.1,'176,90,216',.4);const w=1+Math.sin(t*14+b.x*.1)*.1;ctx.save();ctx.translate(b.x,b.y);ctx.scale(w,2-w);const g=ctx.createRadialGradient(-r*.3,-r*.3,0,0,0,r);g.addColorStop(0,'#f0d0ff');g.addColorStop(.5,'#b05ad8');g.addColorStop(1,'#5a1a80');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(-r*.35,-r*.35,r*.25,0,7);ctx.fill();ctx.restore();
  if(Math.random()<.3)tpart(b.x+rnd(-3,3),b.y+rnd(-3,3),Math.random()<.5?'#c87aff':'#7a2aa8',rnd(1.5,3),.45,0,rnd(10,30))},
 vol:(b,r,a,t)=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);ctx.strokeStyle='rgba(230,240,255,.4)';ctx.lineWidth=1.2;for(const o of[-.7,0,.7]){ctx.beginPath();ctx.moveTo(-r*1.2,o*r);ctx.lineTo(-r*3.4,o*r*1.2);ctx.stroke()}
  const g=ctx.createLinearGradient(-r,0,r*1.4,0);g.addColorStop(0,'rgba(200,220,255,.3)');g.addColorStop(1,'#ffffff');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(r*1.4,0);ctx.quadraticCurveTo(-r*.2,-r*1.8,-r*.9,-r*1.7);ctx.quadraticCurveTo(r*.2,0,-r*.9,r*1.7);ctx.quadraticCurveTo(-r*.2,r*1.8,r*1.4,0);ctx.fill();ctx.restore()},
 psy:(b,r,a,t)=>{const pu=1+Math.sin(t*12+b.x)*.12;glowAt(b.x,b.y,(r+7)*pu,'255,111,168',.55);const g=ctx.createRadialGradient(b.x-1.5,b.y-1.5,1,b.x,b.y,r);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffb0d4');g.addColorStop(1,'#d8407e');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,230,.75)';ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(b.x,b.y,r+3.5,(r+3.5)*.35,t*4,0,7);ctx.stroke()},
 insecte:(b,r,a,t)=>{trail(b,r*2.6,r*.8,'200,230,90',.3);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);const fl=Math.sin(t*50)*.35;ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(-r*.2,-r*.75,r*.75,r*.35,-.5-fl,0,7);ctx.ellipse(-r*.2,r*.75,r*.75,r*.35,.5+fl,0,7);ctx.fill();
  const g=ctx.createLinearGradient(-r,0,r*1.5,0);g.addColorStop(0,'#6a8a1a');g.addColorStop(1,'#d8f070');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,r*1.15,r*.6,0,0,7);ctx.fill();ctx.fillStyle='#f4ffc0';ctx.beginPath();ctx.moveTo(r*1.1,-r*.25);ctx.lineTo(r*2,0);ctx.lineTo(r*1.1,r*.25);ctx.fill();ctx.restore()},
 spectre:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.6,'167,123,255',.45);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);ctx.globalAlpha*=.85;const g=ctx.createLinearGradient(-r*3,0,r,0);g.addColorStop(0,'rgba(120,70,220,0)');g.addColorStop(1,'#c8a8ff');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(r,0);ctx.arc(0,0,r,0,Math.PI*-1,true);
  for(let k=0;k<=6;k++){const x=-r*.2-k*r*.45,y=Math.sin(t*14+k)*r*.35;ctx.lineTo(x,(k%2?-1:1)*r*(1-k/7)+y)}ctx.closePath();ctx.fill();ctx.fillStyle='#1a0f2e';ctx.beginPath();ctx.arc(r*.3,-r*.3,r*.18,0,7);ctx.arc(r*.3,r*.3,r*.18,0,7);ctx.fill();ctx.restore();
  if(Math.random()<.25)tpart(b.x,b.y,'rgba(190,160,255,.8)',2.5,.5,rnd(-10,10),-20)},
 dragon:(b,r,a,t)=>{glowAt(b.x,b.y,r*3,'111,107,255',.55);trail(b,r*4,r*1.7,'90,80,255',.45);trail(b,r*2.2,r*.9,'200,190,255',.6);const fl=1+Math.sin(t*28+b.y)*.12,g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,r*fl);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#c8c0ff');g.addColorStop(.75,'#6f6bff');g.addColorStop(1,'rgba(60,40,200,.8)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r*fl,0,7);ctx.fill();
  if(Math.random()<.35)tpart(b.x+rnd(-3,3),b.y+rnd(-3,3),Math.random()<.5?'#a8a0ff':'#ff7a5a',2,.35,rnd(-20,20),rnd(-20,20))},
 tenebres:(b,r,a,t)=>{trail(b,r*3.2,r*1.6,'30,10,40',.55);ctx.save();ctx.translate(b.x,b.y);const g=ctx.createRadialGradient(0,0,0,0,0,r*1.3);g.addColorStop(0,'#000');g.addColorStop(.6,'#2a1630');g.addColorStop(1,'rgba(140,90,170,.0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*1.3,0,7);ctx.fill();ctx.strokeStyle='rgba(200,150,230,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,r*.9,t*6,t*6+4);ctx.stroke();ctx.restore();
  if(Math.random()<.35)tpart(b.x+rnd(-3,3),b.y+rnd(-3,3),'rgba(40,20,50,.9)',rnd(2.5,4),.5,0,-10)},
 acier:(b,r,a,t)=>{trail(b,r*2.6,r*1.2,'190,200,215',.25);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*22);const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#aab4c4');g.addColorStop(1,'#4a5262');ctx.fillStyle=g;ctx.strokeStyle='#2a303a';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<8;k++){const rr=k%2?r*.55:r*1.15,an=k*Math.PI/4;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#2a303a';ctx.beginPath();ctx.arc(0,0,r*.25,0,7);ctx.fill();ctx.restore()},
 fee:(b,r,a,t)=>{glowAt(b.x,b.y,r*2.6,'255,168,224',.5);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*5);const g=ctx.createRadialGradient(0,0,0,0,0,r*1.3);g.addColorStop(0,'#fff');g.addColorStop(1,'#ff8ccf');ctx.fillStyle=g;ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?r*.5:r*1.35,an=k*Math.PI/5;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.restore();
  if(Math.random()<.4)tpart(b.x+rnd(-4,4),b.y+rnd(-4,4),Math.random()<.5?'#fff':'#ffc8ec',rnd(1.2,2.4),.45)}};
function sparkleAt(x,y,r,rot,c){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*.18,-r*.18);ctx.lineTo(r,0);ctx.lineTo(r*.18,r*.18);ctx.lineTo(0,r);ctx.lineTo(-r*.18,r*.18);ctx.lineTo(-r,0);ctx.lineTo(-r*.18,-r*.18);ctx.closePath();ctx.globalAlpha*=.5;ctx.fill();ctx.restore()}
function rockShot(b,r,t,ty){if(Math.random()<.25)tpart(b.x,b.y,ty==='roche'?'#8a7a5a':'#c8a868',rnd(1.5,3),.4,rnd(-15,15),rnd(-15,15));ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*8+b.x*.05);const dk=ty==='roche'?'#6b5a40':'#8a6a30',lt=ty==='roche'?'#c9b48a':'#e8c878';ctx.fillStyle=dk;ctx.beginPath();for(let k=0;k<7;k++){const an=k/7*Math.PI*2,rr=r*(1+.18*Math.sin(k*2.7));ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.fillStyle=lt;ctx.beginPath();for(let k=0;k<7;k++){const an=k/7*Math.PI*2,rr=r*.72*(1+.18*Math.sin(k*2.7));ctx.lineTo(Math.cos(an)*rr-r*.15,Math.sin(an)*rr-r*.15)}ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,40,20,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-r*.3,-r*.1);ctx.lineTo(r*.2,r*.3);ctx.stroke();ctx.restore()}
/* tir du joueur (remplace celui de dessin.js) */
function drawPShot(b,t){const r=b.r||5,ty=b.type,col=(typeof b.col==='string'&&/^#[0-9a-f]{6}$/i.test(b.col))?b.col:(TD[ty]?TD[ty].c:'#ffffff'),ang=Math.atan2(b.vy,b.vx);ctx.save();if(b.ghost)ctx.globalAlpha=.7;
 if(b.added){ctx.strokeStyle=col;ctx.globalAlpha*=.55;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b.x,b.y,r+3+Math.sin(t*20)*.8,0,7);ctx.stroke();ctx.globalAlpha=b.ghost?.7:1}
 if(ty==='roche'||ty==='sol')rockShot(b,r,t,ty);else if(SHOT[ty])SHOT[ty](b,r,ang,t);
 else{const rgb=hexRgb(col);glowAt(b.x,b.y,r*2,rgb,.3);const g=ctx.createRadialGradient(b.x-r*.3,b.y-r*.3,0,b.x,b.y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,col);g.addColorStop(1,col);ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill()}
 ctx.restore()}
/* tirs ennemis « simples » : dessin du type + liseré sombre et halo rouge (les attaques spéciales gardent leur dessin) */
{const base=drawEShot;drawEShot=function(b,t){if(b.kind||!b.ty||!(SHOT[b.ty]||b.ty==='roche'||b.ty==='sol'))return base(b,t);const r=b.r||7;
  glowAt(b.x,b.y,r*2.4,'255,40,60',.35);ctx.save();ctx.strokeStyle='rgba(20,4,10,.85)';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(b.x,b.y,r+1.5,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,70,80,.75)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(b.x,b.y,r+3,0,7);ctx.stroke();ctx.restore();
  ctx.save();if(b.ty==='roche'||b.ty==='sol')rockShot(b,r,t,b.ty);else SHOT[b.ty](b,r,Math.atan2(b.vy,b.vx),t);ctx.restore()}}

/* ---------- impacts ---------- */
const IMPS={normal:['#fff4dc','#ffffff','spark'],feu:['#ff8a3a','#ffd060','ember'],eau:['#7ac8ff','#d8f2ff','drop'],plante:['#7ad15a','#3fa44a','leaf'],elec:['#ffe066','#fff6a0','bolt'],glace:['#bfefff','#ffffff','shard'],
 combat:['#ffb070','#ffe0c0','spark'],poison:['#c87aff','#7a2aa8','drop'],sol:['#d8b25a','#8a6a30','pebble'],vol:['#e8f0ff','#ffffff','swirl'],psy:['#ff8cc0','#ffd0e6','ring'],insecte:['#c8e05a','#6a8a1a','spark'],
 roche:['#c9b48a','#6b5a40','pebble'],spectre:['#b48cff','#e0d0ff','wisp'],dragon:['#8a86ff','#ff8a5a','ember'],tenebres:['#7a5a8a','#1a0a20','wisp'],acier:['#e8eef8','#ffffff','spark'],fee:['#ffa8e0','#ffffff','star']};
function shotImpact(b,mine){if(!G.impfx)G.impfx=[];if(G.impfx.length>70)return;const hit=b.l===0;if(!hit&&Math.random()<.6)return;const ty=b.type||b.ty||'normal';
 const n=hit?7:3,ps=[];for(let i=0;i<n;i++)ps.push({a:rnd(0,Math.PI*2),v:rnd(14,30)*(hit?1:.6),s:rnd(1,1.6),rot:rnd(0,6)});
 G.impfx.push({x:b.x,y:b.y,ty,t0:performance.now(),d:hit?420:240,sz:Math.max(.9,Math.min(2,(b.r||5)/5))*(hit?1.15:.65),ps,enemy:!mine})}
function drawImpacts(){if(!G.impfx||!G.impfx.length)return;const now=performance.now();G.impfx=G.impfx.filter(f=>now-f.t0<f.d);
 for(const f of G.impfx){const k=(now-f.t0)/f.d,S=IMPS[f.ty]||IMPS.normal,a=1-k,z=f.sz;ctx.save();ctx.globalAlpha=a;
  if(k<.35){glowAt(f.x,f.y,20*z*(1+k*2),hexRgb(S[0]),.85*(1-k/.35));ctx.fillStyle=`rgba(255,255,255,${.9*(1-k/.35)})`;ctx.beginPath();ctx.arc(f.x,f.y,(5-k*8)*z,0,7);ctx.fill()}
  ctx.strokeStyle=f.enemy?'rgba(255,90,90,.9)':S[0];ctx.lineWidth=3*(1-k)+.8;ctx.beginPath();ctx.arc(f.x,f.y,(5+18*k)*z,0,7);ctx.stroke();ctx.globalAlpha=a*.5;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(f.x,f.y,(3+26*k)*z,0,7);ctx.stroke();ctx.globalAlpha=a;
  for(const p of f.ps){const d=p.v*z*(.4+k*1.2),x=f.x+Math.cos(p.a)*d,y=f.y+Math.sin(p.a)*d+(S[2]==='drop'||S[2]==='pebble'?k*k*14*z:0)-(S[2]==='wisp'||S[2]==='ember'?k*10*z:0),s=p.s*z;
   ctx.save();ctx.translate(x,y);ctx.rotate(p.rot+k*4);
   switch(S[2]){
   case'ember':ctx.fillStyle=Math.random()<.5?S[0]:S[1];ctx.fillRect(-1.5*s,-1.5*s,3*s,3*s);break;
   case'drop':ctx.fillStyle=S[1];ctx.beginPath();ctx.ellipse(0,0,1.6*s,2.6*s,p.a+Math.PI/2,0,7);ctx.fill();break;
   case'leaf':ctx.fillStyle=S[0];ctx.beginPath();ctx.ellipse(0,0,3.6*s,1.6*s,0,0,7);ctx.fill();ctx.strokeStyle=S[1];ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-3*s,0);ctx.lineTo(3*s,0);ctx.stroke();break;
   case'bolt':ctx.strokeStyle=S[1];ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(3*s,-2*s);ctx.lineTo(1*s,1*s);ctx.lineTo(5*s,-1*s);ctx.stroke();break;
   case'shard':ctx.fillStyle=S[1];ctx.strokeStyle='#5aa9c8';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(4*s,0);ctx.lineTo(0,-1.6*s);ctx.lineTo(-2*s,0);ctx.lineTo(0,1.6*s);ctx.closePath();ctx.fill();ctx.stroke();break;
   case'pebble':ctx.fillStyle=S[1];ctx.beginPath();ctx.arc(0,0,2*s,0,7);ctx.fill();ctx.fillStyle=S[0];ctx.beginPath();ctx.arc(-.5*s,-.5*s,1*s,0,7);ctx.fill();break;
   case'swirl':ctx.strokeStyle=S[1];ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,3.5*s,0,3.5);ctx.stroke();break;
   case'ring':ctx.strokeStyle=S[1];ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,2.4*s,0,7);ctx.stroke();break;
   case'wisp':ctx.fillStyle=S[1];ctx.globalAlpha*=.8;ctx.beginPath();ctx.arc(0,0,2.8*s*(1+k),0,7);ctx.fill();break;
   case'star':sparkleAt(0,0,4*s,0,S[1]);ctx.fillStyle=S[0];ctx.fillRect(-1,-1,2,2);break;
   default:ctx.strokeStyle=S[1];ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-2*s,0);ctx.lineTo(3*s,0);ctx.stroke()}
   ctx.restore()}
  ctx.restore()}}

/* ---------- bandeaux d'ennemi : boss et créature à capturer ---------- */
function foePlate(x,y,w,h,acc,seed){ctx.save();roughPath(x+2,y+5,w,h,10,seed,1.3);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#2a2038');g.addColorStop(1,'#130e1b');roughPath(x,y,w,h,10,seed,1.3);ctx.fillStyle=g;ctx.fill();
 ctx.save();roughPath(x,y,w,h,10,seed,1.3);ctx.clip();ctx.globalAlpha=.85;ctx.fillStyle=STONE();ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;const ag=ctx.createRadialGradient(x+40,y+h/2,4,x+40,y+h/2,w*.6);ag.addColorStop(0,acc+'30');ag.addColorStop(1,acc+'00');ctx.fillStyle=ag;ctx.fillRect(x,y,w,h);ctx.restore();
 crack(x,y,w,h,seed);ctx.strokeStyle='#43355c';ctx.lineWidth=2;roughPath(x,y,w,h,10,seed,1.3);ctx.stroke();ctx.strokeStyle=acc;ctx.globalAlpha=.55;ctx.lineWidth=1;roughPath(x+5,y+5,w-10,h-10,7,seed+3,.6);ctx.stroke();ctx.globalAlpha=1;
 const bc='#8a6a42';bracket(x-1,y-1,1,1,bc,14);bracket(x+w+1,y-1,-1,1,bc,14);bracket(x-1,y+h+1,1,-1,bc,14);bracket(x+w+1,y+h+1,-1,-1,bc,14);ctx.restore()}
function portraitMedal(x,y,r,acc,draw,o={}){ctx.save();const t=performance.now()/1000;
 if(o.pulse){const pu=.5+.5*Math.sin(t*4);const g=ctx.createRadialGradient(x,y,r,x,y,r+10);g.addColorStop(0,acc+Math.round(80+80*pu).toString(16).padStart(2,'0'));g.addColorStop(1,acc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+10,0,7);ctx.fill()}
 const rg=ctx.createLinearGradient(0,y-r-4,0,y+r+4);rg.addColorStop(0,'#ffe2a0');rg.addColorStop(.5,'#c98a2b');rg.addColorStop(1,'#4a3414');ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(x,y+2,r+4,0,7);ctx.fill();ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,r+3.5,0,7);ctx.fill();
 for(let i=0;i<10;i++){const a=i*Math.PI/5;ctx.fillStyle='#5a3a10';ctx.beginPath();ctx.arc(x+Math.cos(a)*(r+1.8),y+Math.sin(a)*(r+1.8),.9,0,7);ctx.fill()}
 ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle='#120d1a';ctx.fill();ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();const ig=ctx.createRadialGradient(x,y-r*.2,1,x,y,r);ig.addColorStop(0,acc+'66');ig.addColorStop(1,acc+'10');ctx.fillStyle=ig;ctx.fillRect(x-r,y-r,2*r,2*r);draw();
 const hl=ctx.createLinearGradient(x,y-r,x,y);hl.addColorStop(0,'rgba(255,255,255,.18)');hl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=hl;ctx.beginPath();ctx.ellipse(x,y-r*.5,r*.75,r*.42,0,0,7);ctx.fill();ctx.restore();
 ctx.strokeStyle=acc;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.restore()}
const BAN={x:SCX-280,w:560,h:54},banY=()=>H-BAN.h-6;
/* créature sauvage (remplace drawCapUI) */
function drawCapUI(r){const w=r.wild;if(!w)return;const d=sp(w.id),x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,tc=TD[d.type].c,t=performance.now()/1000,acc=w.enr?'#ff5050':w.sh?'#fff3a0':tc;
 foePlate(x,y,bw,bh,acc,311);
 portraitMedal(x+34,y+bh/2,22,acc,()=>drawMon(ctx,d,x+34,y+bh/2+6,1.05,{still:true,dir:'front',sh:w.sh,noShadow:true,noAura:true}),{pulse:w.enr});
 const lx=x+68,tw=bw-68-62;let nx=lx;{const nm=(w.sh?'✦ ':'')+d.name;goldTxt(nm,lx,y+20,16,'left',w.sh?'#fff6c8':'#fff4e0');ctx.font=FF(16);nx+=ctx.measureText(nm).width+8}
 {const s=`Nv ${w.lvl}`;ctx.font=FF(12);const lw=ctx.measureText(s).width+12;ctx.fillStyle='#0b0810';rr(nx,y+8,lw,15,7);ctx.fill();ctx.strokeStyle='#8a6a42';ctx.lineWidth=1;rr(nx,y+8,lw,15,7);ctx.stroke();ctx.fillStyle=lvCol(w.lvl);ctx.textAlign='center';ctx.fillText(s,nx+lw/2,y+19.5);nx+=lw+6}
 {const s=w.croo?'IL T\'ATTEND':w.daze?'ÉTOURDIE':w.enr?'ENRAGÉ':TIERS[d.tier].n+(w.pers?' · '+persOf(w).n:'');ctx.font=FF(12);ctx.textAlign='left';ctx.fillStyle=w.daze?'#ffe066':w.enr?'#ff6060':TIERS[d.tier].c;ctx.fillText(s,nx,y+19.5);nx+=ctx.measureText(s).width+8;
  const tys=[d.type,d.type2].filter(Boolean);tys.forEach(k=>{ctx.fillStyle=TD[k].c;ctx.beginPath();ctx.arc(nx+4,y+15,4,0,7);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1;ctx.stroke();nx+=11})}
 /* chance de capture */
 {ctx.textAlign='right';ctx.font=FF(12.5,400);ctx.fillStyle='#c8bcd8';const s=`${Math.round(chance(w,G.sel)*100)} %`;const sw=ctx.measureText(s).width;ctx.fillText(s,lx+tw,y+19.5);drawBall(lx+tw-sw-12,y+15,6,G.sel,0);ctx.font=F(10,700);ctx.fillStyle='#8a7da0';ctx.fillText('×'+G.balls[G.sel],lx+tw-sw-22,y+19.5)}
 /* PV : barre ornée, zone de capture (≤ 25 %) marquée */
 const by=y+31,bh2=11,p=Math.max(0,w.hp/w.max);ornBar(lx+6,by,tw-12,bh2,p,p<=.25?'#3fbf62':p<.5?'#d4a01a':'#c83a3a',p<=.25?'#8af0a0':p<.5?'#ffe080':'#ff8a8a');
 {const zx=lx+6+(tw-12)*.25,on=p<=.25;ctx.save();ctx.fillStyle=on?`rgba(90,220,120,${.18+.12*Math.sin(t*8)})`:'rgba(90,220,120,.12)';ctx.fillRect(lx+6,by,(tw-12)*.25,bh2);ctx.strokeStyle=on?`rgba(140,255,160,${.6+.4*Math.sin(t*8)})`:'#5adc78';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(zx,by-4);ctx.lineTo(zx,by+bh2+4);ctx.stroke();drawBall(zx,by-6,4,'basic',0);ctx.restore()}
 /* sablier : temps restant */
 {const tx=x+bw-30,ty=y+bh/2,lg=!!(r.wild&&(r.wild.leg||r.wild.lup||r.wild.croo||r.wild.daze)),tt=lg?capTime():Math.max(0,r.timer),fr=Math.min(1,tt/capTime()),low=tt<8;portraitMedal(tx,ty,17,low?'#ff5050':'#f2c14e',()=>{ctx.strokeStyle=low?'#ff5050':'#f2c14e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(tx,ty,13,-Math.PI/2,-Math.PI/2+Math.PI*2*fr);ctx.stroke()},{pulse:low});
  const bo=(performance.now()-(G.capBon||-1e9))/1400,on=!lg&&bo<1;goldTxt(lg?'∞':`${Math.ceil(tt)}`,tx,ty+5.5,on?15+5*Math.max(0,1-bo*3):15,'center',on?'#7af0e0':low?'#ffb0b0':'#fff4e0');
  if(on){ctx.save();ctx.globalAlpha=Math.min(1,(1-bo)*2.5);goldTxt(`+${CAP_BONUS} s`,tx,y-8-bo*14,17,'center','#7af0e0');ctx.restore()}}}
/* boss (remplace drawBossBar) : dessiné en coordonnées écran */
function drawBossBar(r){}
function drawBossBanner(r){const b=r.boss;if(!b||b.ph==='done'||b.ph==='wait')return;const tr=r.enemies.find(e=>e.kind==='trainer');if(!tr)return;const D=BOSSES[b.bk]||{},acc=D.c||'#e0524a',x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,t=performance.now()/1000,prot=b.ph==='mons';
 foePlate(x,y,bw,bh,acc,733);
 portraitMedal(x+34,y+bh/2,22,acc,()=>{try{ctx.save();ctx.translate(0,0);drawTrainer(Object.assign({},tr,{x:x+34,y:y+bh/2+14,charge:null,dash:null,face:1,fade:0}),1);ctx.restore()}catch(e){ctx.restore()}},{pulse:!prot});
 const lx=x+68,tw=bw-68-20;goldTxt(b.name,lx,y+20,16,'left','#fff4e0');ctx.font=FF(16);let nx=lx+ctx.measureText(b.name).width+8;
 {const s=`Nv ${tr.lvl}`;ctx.font=FF(12);const lw=ctx.measureText(s).width+12;ctx.fillStyle='#0b0810';rr(nx,y+8,lw,15,7);ctx.fill();ctx.strokeStyle='#8a6a42';ctx.lineWidth=1;rr(nx,y+8,lw,15,7);ctx.stroke();ctx.fillStyle=acc;ctx.textAlign='center';ctx.fillText(s,nx+lw/2,y+19.5);nx+=lw+8}
 {ctx.textAlign='right';ctx.font=FF(12.5,400);const left=r.enemies.filter(e=>e.boss&&e.hp>0).length;let s='';if(b.final&&prot)s=`champion ${r.fin?r.fin.w:0} / 6`;else if(prot)s=`protégé · ${left} créature${left>1?'s':''}`;else s=b.admin?'Admin de la Team Croquette':'Team Croquette';ctx.fillStyle=prot?'#9ab0d8':'#c8bcd8';ctx.fillText(s,lx+tw,y+19.5);
  if(prot){const sw=ctx.measureText(s).width,sx=lx+tw-sw-12,sy=y+15;ctx.fillStyle='#6a7ab0';ctx.beginPath();ctx.moveTo(sx,sy-6);ctx.lineTo(sx+5,sy-4);ctx.quadraticCurveTo(sx+5,sy+3,sx,sy+6);ctx.quadraticCurveTo(sx-5,sy+3,sx-5,sy-4);ctx.closePath();ctx.fill()}}
 const by=y+30,p=Math.max(0,tr.hp/tr.max);ornBar(lx+6,by,tw-12,11,p,prot?'#4a5a7a':'#a8202a',prot?'#8a9ac0':'#ff6a5a');
 if(prot){ctx.save();ctx.strokeStyle=`rgba(160,180,230,${.35+.2*Math.sin(t*3)})`;ctx.lineWidth=1;for(let k=0;k<tw-12;k+=10){ctx.beginPath();ctx.moveTo(lx+6+k,by+11);ctx.lineTo(lx+12+k,by);ctx.stroke()}ctx.restore()}
 if(b.ph==='trainer'&&!b.final){const T=tr.admin?32:26,f=Math.max(0,tr.tm/T);ctx.fillStyle='#0b0810';rr(lx+6,by+15,tw-12,4,2);ctx.fill();ctx.fillStyle=tr.tm<6?'#ff5050':'#b3a6c6';rr(lx+6,by+15,(tw-12)*f,4,2);ctx.fill()}}

/* ---------- passage entre les salles ---------- */
{const enterBase=enter;enter=function(k,d){let snap=null;
  if(d&&(d[0]||d[1])&&G.team&&G.mode==='play'&&G.rooms&&G.rooms[G.cur]&&typeof cv!=='undefined'&&cv.width){try{G.noOverlay=true;ctx.save();ctx.beginPath();ctx.rect(0,TOP,W,H-TOP);ctx.clip();drawPlay();ctx.restore();G.noOverlay=false;snap=document.createElement('canvas');snap.width=W;snap.height=H;snap.getContext('2d').drawImage(cv,0,0,W,H)}catch(e){G.noOverlay=false;snap=null;ctx.restore();console.warn('glissement',e)}}
  enterBase(k,d);if(snap)G.slide={img:snap,dx:d[0],dy:d[1],t0:performance.now(),dur:360}}}
const slideOn=()=>!!(G.slide&&performance.now()-G.slide.t0<G.slide.dur);
/* dessine la salle, avec le glissement si une transition est en cours (appelé à la place de drawPlay dans le rendu) */
function drawPlaySlide(){const S=G.slide;if(!S){drawPlay();return}const e=(performance.now()-S.t0)/S.dur;if(e>=1){G.slide=null;drawPlay();return}
 const q=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,ox=S.dx*W,oy=S.dy*(H-TOP);
 ctx.save();ctx.translate(Math.round(ox*(1-q)),Math.round(oy*(1-q)));G.noOverlay=true;drawPlay();G.noOverlay=false;ctx.restore();
 ctx.save();ctx.translate(Math.round(-ox*q),Math.round(-oy*q));ctx.drawImage(S.img,0,TOP,W,H-TOP,0,TOP,W,H-TOP);ctx.restore();
 /* couture sombre entre les deux salles */
 ctx.save();if(S.dx){const sx=S.dx>0?W*(1-q):W*q;const g=ctx.createLinearGradient(sx-60,0,sx+60,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(sx-60,TOP,120,H-TOP)}
 else{const sy=S.dy>0?TOP+(H-TOP)*(1-q):TOP+(H-TOP)*q;const g=ctx.createLinearGradient(0,sy-50,0,sy+50);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,sy-50,W,100)}ctx.restore()}

/* ---------- porte des grandes salles : arche aux runes lilas ---------- */
{const ds2=doorStyle2;doorStyle2=function(kind,hw,time,R0,rot){if(kind!=='grande')return ds2(kind,hw,time,R0,rot);const top=-WT/2;
  ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.2);lg.addColorStop(0,'rgba(190,150,255,.22)');lg.addColorStop(1,'rgba(190,150,255,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.2,WT*.8,0,Math.PI,0);ctx.fill();ctx.restore();
  drawVoussoirs(hw+3,BIO().rock,R0);
  for(const k of[2,5,8]){const a=Math.PI+k*Math.PI/10,x=Math.cos(a)*(hw+9),y=Math.sin(a)*(WT/2+8)*.92-1,pu=.55+.45*Math.sin(time*2.4+k);ctx.save();ctx.translate(x,y);ctx.globalAlpha=pu;ctx.strokeStyle='#d8c0ff';ctx.lineWidth=1.3;ctx.shadowColor='#b48cff';ctx.shadowBlur=6;ctx.beginPath();ctx.moveTo(-2.5,-3);ctx.lineTo(0,3);ctx.lineTo(2.5,-3);ctx.moveTo(-2,0);ctx.lineTo(2,0);ctx.stroke();ctx.restore()}
  ctx.save();ctx.translate(0,top-7);ctx.rotate(-rot);ctx.strokeStyle='#d8c0ff';ctx.lineWidth=1.6;ctx.lineCap='round';for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){ctx.beginPath();ctx.moveTo(a*2,b*2);ctx.lineTo(a*6,b*6);ctx.moveTo(a*6,b*6);ctx.lineTo(a*6,b*3);ctx.moveTo(a*6,b*6);ctx.lineTo(a*3,b*6);ctx.stroke()}ctx.restore();
  return true}}
