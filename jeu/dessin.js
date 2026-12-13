/* Capture Donjon — jeu/dessin.js */
/* ================= dessin du jeu ================= */
function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function drawBall(x,y,r,k,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);const c=BALLS[k].c;
 const g=ctx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r);g.addColorStop(0,shade(c,.5));g.addColorStop(1,shade(c,-.25));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='#15101c';ctx.lineWidth=Math.max(1.5,r*.14);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=Math.max(1.2,r*.16);ctx.beginPath();ctx.ellipse(0,0,r*.35,r*.92,0,0,7);ctx.stroke();
 ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.arc(0,0,r*.22,0,7);ctx.fill();ctx.restore();
 ctx.save();ctx.beginPath();ctx.arc(x,y,r-.5,0,7);ctx.clip();const sh=ctx.createRadialGradient(x+r*.35,y+r*.45,r*.2,x,y,r*1.1);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=sh;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
 ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(x-r*.38,y-r*.42,r*.22,r*.13,-.6,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(x-r*.12,y-r*.62,r*.07,0,7);ctx.fill()}
function coin(x,y,s,big){ctx.fillStyle='#9a6400';ctx.beginPath();ctx.ellipse(x,y+s*.22,s,s*.95,0,0,7);ctx.fill();const cg=ctx.createRadialGradient(x-s*.4,y-s*.45,s*.1,x,y,s*1.05);cg.addColorStop(0,'#fff6c8');cg.addColorStop(.45,big?'#ffe27a':'#ffcf3a');cg.addColorStop(1,'#c88a10');ctx.fillStyle=cg;ctx.strokeStyle='#7a4c00';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(150,95,0,.45)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,s*.72,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(x-s*.4,y-s*.45,s*.24,s*.13,-.7,0,7);ctx.fill();if(big){ctx.fillStyle='#9a6400';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('5',x,y+4)}else{ctx.strokeStyle='rgba(154,100,0,.6)';ctx.beginPath();ctx.moveTo(x,y-s*.5);ctx.lineTo(x,y+s*.5);ctx.stroke()}}
function heart(x,y,s,c){if(c==='#ff4d6a'){const hg=ctx.createRadialGradient(x-s*.5,y-s*.5,s*.1,x,y,s*1.4);hg.addColorStop(0,'#ffb0bc');hg.addColorStop(.45,'#ff4d6a');hg.addColorStop(1,'#a01c38');ctx.fillStyle=hg;ctx.beginPath();ctx.moveTo(x,y+s*.9);ctx.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.6,y-s*1.2,x,y-s*.35);ctx.bezierCurveTo(x+s*.6,y-s*1.2,x+s*1.5,y-s*.1,x,y+s*.9);ctx.fill();ctx.strokeStyle='rgba(90,10,30,.7)';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(x-s*.55,y-s*.4,s*.22,s*.13,-.7,0,7);ctx.fill();return}ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y+s*.9);ctx.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.6,y-s*1.2,x,y-s*.35);ctx.bezierCurveTo(x+s*.6,y-s*1.2,x+s*1.5,y-s*.1,x,y+s*.9);ctx.fill()}
function itemIcon(k,x,y){if(k==='candy'){drawCandy(x,y,1.3);return}if(k==='bomb'){drawBomb(x,y,1.5,false);return}if(k==='pkey'){drawPKey(x,y,1.8);return}if(BALLS[k])drawBall(x,y,12,k);else if(k==='potion'){ctx.fillStyle='#c070ff';ctx.beginPath();ctx.arc(x,y+3,11,0,7);ctx.fill();ctx.fillRect(x-4,y-14,8,8);ctx.fillStyle='#fff8';ctx.beginPath();ctx.arc(x-4,y,3,0,7);ctx.fill()}
 else{ctx.fillStyle='#ffe066';ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x+11,y);ctx.lineTo(x,y+14);ctx.lineTo(x-11,y);ctx.closePath();ctx.fill();ctx.strokeStyle='#9a6400';ctx.lineWidth=2;ctx.stroke()}}
const FLOOR={start:'#2a2238',combat:'#2a2333',capture:'#1f2c36',shop:'#302619'};
/* ---- biomes : chaque groupe de couches a son décor ---- */
const BIOMES={
 grotte:{n:'Grotte',floor:'#2a2333',wall:'#1a1424',line:'rgba(255,255,255,.045)',rock:['#5a5068','#2a2333','#7a7090'],pit:'rgba(90,70,120,.55)',door:'#7a6a90'},
 mousse:{n:'Grotte moussue',floor:'#1f2b22',wall:'#132017',line:'rgba(160,255,160,.05)',rock:['#4f5e48','#1f2a1c','#748a66'],pit:'rgba(70,120,70,.5)',door:'#6f9a6a'},
 cristal:{n:'Caverne de cristal',floor:'#1c2234',wall:'#10162a',line:'rgba(150,220,255,.06)',rock:['#4d5a7a','#1b2236','#8fb4e0'],pit:'rgba(80,150,220,.5)',door:'#6fa6d6'},
 volcan:{n:'Profondeurs volcaniques',floor:'#2c1b19',wall:'#1c0f0d',line:'rgba(255,140,80,.06)',rock:['#5e4440','#2a1a17','#86605a'],pit:'rgba(255,110,40,.6)',door:'#c0704a'},
 base:{n:'Base de la Team Croquette',floor:'#26262d',wall:'#17171d',line:'rgba(255,255,255,.04)',rock:['#5a5a66','#25252c','#8a8a98'],pit:'rgba(176,122,60,.45)',door:'#b07a3c'}};
function biomeOf(f){if(f%5===0||f>=9)return'base';return['grotte','mousse','cristal','volcan'][Math.floor((f-1-Math.floor(f/5))/2)%4]}
const BIO=()=>BIOMES[biomeOf(G.floor||1)];
function roomDeco(r){if(r.deco&&r.deco.f===G.floor)return r.deco;const R=mulberry((r.gx*928371+r.gy*12377+G.floor*7919)|0),b=biomeOf(G.floor),d={f:G.floor,b,fl:[],wl:[]};
 const free=i=>!r.grid||r.grid[i]===0;d.bl=[];d.pb=[];for(let k=0;k<38;k++)d.bl.push({x:IX0+R()*(IX1-IX0),y:IY0+R()*(IY1-IY0),rx:30+R()*90,ry:20+R()*55,r:R()*3.14,l:R()<.5,a:.018+R()*.03});for(let k=0;k<30;k++)d.pb.push({x:IX0+R()*(IX1-IX0),y:IY0+R()*(IY1-IY0),s:1.5+R()*3});
 for(let k=0;k<26;k++){const i=Math.floor(R()*COLS*ROWS);if(!free(i))continue;d.fl.push({x:IX0+(i%COLS)*TS+6+R()*(TS-12),y:IY0+(i/COLS|0)*TS+6+R()*(TS-12),s:.6+R()*.8,a:R()*6.28,p:R()*6})}
 for(let k=0;k<22;k++){const side=Math.floor(R()*4),u=R();let x,y;if(side<2){x=IX0-WT+u*(IX1-IX0+2*WT);y=side?IY1+WT*.5:IY0-WT*.5}else{y=IY0-WT+u*(IY1-IY0+2*WT);x=side===2?IX0-WT*.5:IX1+WT*.5}
  if(Math.abs(x-CX)<DH+14&&(side<2))continue;if(Math.abs(y-CY)<DH+14&&side>=2)continue;d.wl.push({x,y,side,s:.6+R()*.7,p:R()*6,h:R()})}
 return r.deco=d}
function drawBiomeFloor(r,time){const d=roomDeco(r),b=d.b;
 for(const o of d.fl){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a);
  if(b==='grotte'){ctx.fillStyle='rgba(255,255,255,.05)';ctx.beginPath();ctx.ellipse(0,0,5*o.s,3*o.s,0,0,7);ctx.fill()}
  else if(b==='mousse'){ctx.fillStyle='rgba(90,170,80,.22)';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(k*5*o.s-5*o.s,Math.sin(k)*3*o.s,6*o.s,0,7);ctx.fill()}if(o.p>4.5){ctx.fillStyle='rgba(230,240,140,.5)';ctx.beginPath();ctx.arc(0,-3,1.8,0,7);ctx.fill()}}
  else if(b==='cristal'){const tw=.15+.35*Math.abs(Math.sin(time*1.4+o.p));ctx.fillStyle=`rgba(150,220,255,${tw})`;ctx.beginPath();ctx.moveTo(0,-4*o.s);ctx.lineTo(1.3*o.s,0);ctx.lineTo(0,4*o.s);ctx.lineTo(-1.3*o.s,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-4*o.s,0);ctx.lineTo(0,1.3*o.s);ctx.lineTo(4*o.s,0);ctx.lineTo(0,-1.3*o.s);ctx.closePath();ctx.fill()}
  else if(b==='volcan'){const gl=.25+.25*Math.sin(time*2+o.p);ctx.strokeStyle=`rgba(255,120,40,${gl})`;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-10*o.s,0);ctx.lineTo(-3*o.s,3*o.s);ctx.lineTo(3*o.s,-2*o.s);ctx.lineTo(11*o.s,2*o.s);ctx.stroke()}
  else{ctx.rotate(-o.a);ctx.fillStyle='rgba(255,255,255,.07)';ctx.beginPath();ctx.arc(0,0,1.6,0,7);ctx.fill()}
  ctx.restore()}
 if(b==='base'){
  if(r.type==='start'||r.type==='boss'){ctx.globalAlpha=.08;ctx.fillStyle=BCOL;for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;ctx.beginPath();ctx.arc(CX+Math.cos(a)*34,CY+Math.sin(a)*34,46,0,7);ctx.fill()}ctx.globalAlpha=1}}}
function drawBiomeWalls(r,time){const d=roomDeco(r),b=d.b;
 if(b==='base'){ctx.save();ctx.beginPath();ctx.rect(IX0-WT,IY0-WT,IX1-IX0+2*WT,10);ctx.rect(IX0-WT,IY1+WT-10,IX1-IX0+2*WT,10);ctx.clip();for(let x=IX0-WT-20;x<IX1+WT;x+=24){ctx.fillStyle=BCOL;ctx.beginPath();ctx.moveTo(x,IY0-WT);ctx.lineTo(x+12,IY0-WT);ctx.lineTo(x+22,IY0-WT+10);ctx.lineTo(x+10,IY0-WT+10);ctx.fill();ctx.beginPath();ctx.moveTo(x,IY1+WT-10);ctx.lineTo(x+12,IY1+WT-10);ctx.lineTo(x+22,IY1+WT);ctx.lineTo(x+10,IY1+WT);ctx.fill()}ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.12)';for(const o of d.wl){ctx.beginPath();ctx.arc(o.x,o.y,2,0,7);ctx.fill()}return}
 for(const o of d.wl){ctx.save();ctx.translate(o.x,o.y);ctx.rotate([0,Math.PI,-Math.PI/2,Math.PI/2][o.side]);
  if(b==='mousse'){ctx.strokeStyle='#3f7a45';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,-WT*.4);ctx.quadraticCurveTo(5*Math.sin(time+o.p),WT*.2,0,WT*.4+o.h*16);ctx.stroke();ctx.fillStyle='#5aa860';ctx.beginPath();ctx.ellipse(3,WT*.1,4,2.4,.5,0,7);ctx.fill()}
  else if(b==='cristal'){const c=o.h>.5?'#8fd3ff':'#b98cff';ctx.fillStyle=c;ctx.globalAlpha=.55+.3*Math.sin(time*1.5+o.p);ctx.beginPath();ctx.moveTo(-6*o.s,-WT*.3);ctx.lineTo(6*o.s,-WT*.3);ctx.lineTo(2*o.s,WT*.35+o.h*10);ctx.lineTo(-2*o.s,WT*.35+o.h*6);ctx.closePath();ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-3*o.s,-WT*.25,1.5,10)}
  else if(b==='volcan'){const gl=.35+.3*Math.sin(time*2.2+o.p);ctx.fillStyle=`rgba(255,110,40,${gl})`;ctx.beginPath();ctx.ellipse(0,0,10*o.s,4*o.s,0,0,7);ctx.fill();ctx.fillStyle=`rgba(255,220,90,${gl*.8})`;ctx.beginPath();ctx.ellipse(0,0,4*o.s,1.6*o.s,0,0,7);ctx.fill()}
  else{ctx.fillStyle='rgba(255,255,255,.06)';rr(-10*o.s,-5*o.s,20*o.s,10*o.s,3);ctx.fill()}
  ctx.restore()}}
function drawWater(r,time,iceS){const W3=i=>r.grid[i]===3;const cells=[];for(let i=0;i<COLS*ROWS;i++)if(W3(i))cells.push(i);if(!cells.length)return;
 const at=(c,rw)=>c>=0&&c<COLS&&rw>=0&&rw<ROWS&&W3(rw*COLS+c);
 const blob=pad=>{ctx.beginPath();for(const i of cells){const c=i%COLS,rw=i/COLS|0,x=IX0+c*TS+TS/2,y=IY0+rw*TS+TS/2,h=TS/2+pad,k=Math.max(2,TS*.42+pad);
   ctx.moveTo(x+k,y);ctx.arc(x,y,k,0,Math.PI*2);
   const rad=Math.max(2,TS*.32+pad*.8);ctx.moveTo(x-h+rad,y-h);ctx.arcTo(x+h,y-h,x+h,y+h,rad);ctx.arcTo(x+h,y+h,x-h,y+h,rad);ctx.arcTo(x-h,y+h,x-h,y-h,rad);ctx.arcTo(x-h,y-h,x+h,y-h,rad);ctx.closePath();
   if(at(c+1,rw))ctx.rect(x,y-h,TS,2*h);if(at(c,rw+1))ctx.rect(x-h,y,2*h,TS);
   if(at(c+1,rw)&&at(c,rw+1)&&at(c+1,rw+1))ctx.rect(x,y,TS,TS)}};
 // berge humide
 ctx.fillStyle='rgba(0,0,0,.38)';blob(5);ctx.fill('nonzero');ctx.fillStyle='rgba(40,70,90,.35)';blob(3);ctx.fill('nonzero');
 // eau profonde
 ctx.fillStyle=`rgba(175,225,255,${.55+.15*Math.sin(time*2)})`;blob(0);ctx.fill('nonzero');
 const g=ctx.createLinearGradient(0,IY0,0,IY1);g.addColorStop(0,'#1f5684');g.addColorStop(1,'#163e66');ctx.fillStyle=g;blob(-2.5);ctx.fill('nonzero');
 ctx.save();blob(-2.5);ctx.clip('nonzero');
 ctx.fillStyle='rgba(70,150,210,.28)';blob(-9);ctx.fill('nonzero');
 // vaguelettes et reflets
 ctx.strokeStyle='rgba(170,220,255,.32)';ctx.lineWidth=2;ctx.lineCap='round';
 for(const i of cells){const x=IX0+(i%COLS)*TS,y=IY0+(i/COLS|0)*TS;for(let k=0;k<2;k++){const yy=y+14+k*20+Math.sin(time*1.6+i*1.3+k)*3,xo=Math.sin(time*.8+i+k)*4;ctx.beginPath();ctx.moveTo(x+6+xo,yy);ctx.quadraticCurveTo(x+16+xo,yy-4,x+26+xo,yy);ctx.quadraticCurveTo(x+34+xo,yy+3,x+42+xo,yy);ctx.stroke()}
  const sp=(time*.7+i*.37)%3;if(sp<.5){const a=1-Math.abs(sp-.25)/.25;ctx.fillStyle=`rgba(255,255,255,${a*.8})`;const sx=x+10+(i*17)%28,sy=y+8+(i*29)%30;ctx.fillRect(sx-.5,sy-2,1.5,4);ctx.fillRect(sx-2,sy-.5,4,1.5)}}
 ctx.restore()}
function drawPits(r,time){const P2=i=>r.grid[i]===2;const cells=[];for(let i=0;i<COLS*ROWS;i++)if(P2(i))cells.push(i);if(!cells.length)return;
 const at=(c,rw)=>c>=0&&c<COLS&&rw>=0&&rw<ROWS&&P2(rw*COLS+c),RK=BIO().rock,volc=biomeOf(G.floor)==='volcan';
 const blob=pad=>{ctx.beginPath();for(const i of cells){const c=i%COLS,rw=i/COLS|0,x=IX0+c*TS+TS/2,y=IY0+rw*TS+TS/2,h=TS/2+pad,rad=Math.max(2,TS*.3+pad*.8);
   ctx.moveTo(x-h+rad,y-h);ctx.arcTo(x+h,y-h,x+h,y+h,rad);ctx.arcTo(x+h,y+h,x-h,y+h,rad);ctx.arcTo(x-h,y+h,x-h,y-h,rad);ctx.arcTo(x-h,y-h,x+h,y-h,rad);ctx.closePath();
   if(at(c+1,rw))ctx.rect(x,y-h,TS,2*h);if(at(c,rw+1))ctx.rect(x-h,y,2*h,TS);if(at(c+1,rw)&&at(c,rw+1)&&at(c+1,rw+1))ctx.rect(x,y,TS,TS)}};
 // lèvre de roche
 ctx.fillStyle='rgba(0,0,0,.4)';blob(5);ctx.fill();ctx.fillStyle=RK[1];blob(3);ctx.fill();
 // gouffre
 ctx.fillStyle=volc?'#1a0603':'#030205';blob(0);ctx.fill();
 ctx.save();blob(0);ctx.clip();
 for(const i of cells){const c=i%COLS,rw=i/COLS|0,x=IX0+c*TS,y=IY0+rw*TS;if(!at(c,rw-1)){const g=ctx.createLinearGradient(0,y,0,y+22);g.addColorStop(0,volc?'rgba(255,110,40,.0)':'rgba(120,100,150,.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-2,y,TS+4,22)}
  if(volc){const gl=.25+.15*Math.sin(time*2+i);const g2=ctx.createRadialGradient(x+TS/2,y+TS*.7,2,x+TS/2,y+TS*.7,TS*.7);g2.addColorStop(0,`rgba(255,120,40,${gl})`);g2.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g2;ctx.fillRect(x,y,TS,TS)}}
 ctx.restore();
 // cailloux sur les bords
 for(const i of cells){const c=i%COLS,rw=i/COLS|0,x=IX0+c*TS,y=IY0+rw*TS,R0=mulberry(i*613);
  for(const[dc,dr,ex,ey,vx,vy]of[[0,-1,x,y-2,1,0],[0,1,x,y+TS+2,1,0],[-1,0,x-2,y,0,1],[1,0,x+TS+2,y,0,1]]){if(at(c+dc,rw+dr))continue;
   for(let k=0;k<3;k++){const t=.15+k*.32+R0()*.12,px=ex+vx*t*TS,py=ey+vy*t*TS,q=2.2+R0()*1.8;ctx.fillStyle=RK[0];ctx.beginPath();ctx.ellipse(px,py,q,q*.75,0,0,7);ctx.fill();ctx.fillStyle=RK[2];ctx.beginPath();ctx.ellipse(px-.6,py-.7,q*.45,q*.3,0,0,7);ctx.fill()}}}}
function drawTile(t,x,y,time,i){
 if(t===3){ctx.fillStyle='#1d4a74';ctx.fillRect(x,y,TS,TS);ctx.strokeStyle='rgba(160,215,255,.35)';ctx.lineWidth=2;for(let k=0;k<2;k++){const yy=y+14+k*20+Math.sin(time*2+i+k)*3;ctx.beginPath();ctx.moveTo(x+8,yy);ctx.quadraticCurveTo(x+18,yy-5,x+28,yy);ctx.quadraticCurveTo(x+36,yy+4,x+42,yy);ctx.stroke()}}
 else if(t===2){const B=BIO();ctx.fillStyle=biomeOf(G.floor)==='volcan'?'#1a0603':'#030205';ctx.fillRect(x,y,TS,TS);const g=ctx.createLinearGradient(0,y,0,y+18);g.addColorStop(0,B.pit);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x,y,TS,18)}
 else if(t===1){const cx=x+TS/2,cy=y+TS/2,RK=BIO().rock,R0=mulberry(i*7919+G.floor*31);
  ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(cx+2,cy+15,21,7,0,0,7);ctx.fill();
  const pts=[];const n=11;for(let k=0;k<n;k++){const a=k/n*Math.PI*2,rr2=(k%3===0?17:19.5)+R0()*3;pts.push([cx+Math.cos(a)*rr2*1.05,cy+2+Math.sin(a)*rr2*.82])}
  const path=()=>{ctx.beginPath();for(let k=0;k<n;k++){const[a1,b1]=pts[k],[a2,b2]=pts[(k+1)%n];const mx=(a1+a2)/2,my=(b1+b2)/2;if(k===0)ctx.moveTo(mx,my);else ctx.quadraticCurveTo(a1,b1,mx,my)}const[a1,b1]=pts[0],[a2,b2]=pts[1];ctx.quadraticCurveTo(a1,b1,(a1+a2)/2,(b1+b2)/2);ctx.closePath()};
  const g=ctx.createRadialGradient(cx-7,cy-8,2,cx,cy+2,24);g.addColorStop(0,RK[2]);g.addColorStop(.45,RK[0]);g.addColorStop(1,RK[1]);ctx.fillStyle=g;path();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=2;ctx.stroke();
  ctx.save();path();ctx.clip();ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(cx+6,cy+12,20,9,-.2,0,7);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.4;ctx.beginPath();const c0=R0()*6-3;ctx.moveTo(cx+c0,cy-10);ctx.lineTo(cx+c0+4,cy-2);ctx.lineTo(cx+c0+1,cy+5);ctx.moveTo(cx+c0+4,cy-2);ctx.lineTo(cx+c0+10,cy);ctx.stroke();ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(cx-8,cy-9,6,3,-.5,0,7);ctx.fill();
  for(let k=0;k<2;k++){const px=cx+(k?14:-16)+R0()*3,py=cy+15+R0()*2;ctx.fillStyle=RK[1];ctx.beginPath();ctx.ellipse(px,py,3.2,2.2,0,0,7);ctx.fill();ctx.fillStyle=RK[0];ctx.beginPath();ctx.ellipse(px-.5,py-.6,2.4,1.5,0,0,7);ctx.fill()}
  if(biomeOf(G.floor)==='cristal'&&i%3===0){ctx.fillStyle='rgba(143,211,255,.85)';ctx.beginPath();ctx.moveTo(cx+3,cy-6);ctx.lineTo(cx+8,cy-22);ctx.lineTo(cx+13,cy-5);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(cx+7,cy-16,1.5,7)}
  if(biomeOf(G.floor)==='mousse'){ctx.fillStyle='rgba(90,170,80,.7)';ctx.beginPath();ctx.ellipse(cx-1,cy-13,13,5,0,0,7);ctx.fill();ctx.fillStyle='rgba(150,220,120,.6)';ctx.beginPath();ctx.ellipse(cx-4,cy-15,6,2,0,0,7);ctx.fill()}}}
function doorStyle(kind,hw,time,R0,rot){const top=-WT/2;
 const icon=(fn)=>{ctx.save();ctx.translate(0,top-7);ctx.rotate(-rot);fn();ctx.restore()};
 if(kind==='shop'){// cadre en bois
  ctx.fillStyle='rgba(255,190,100,.16)';ctx.beginPath();ctx.ellipse(0,WT/2,hw,WT*.6,0,Math.PI,0);ctx.fill();
  for(const sx of[-1,1]){const x=sx*(hw+5);const g=ctx.createLinearGradient(x-6,0,x+6,0);g.addColorStop(0,'#5a3418');g.addColorStop(.5,'#9a6234');g.addColorStop(1,'#5a3418');ctx.fillStyle=g;ctx.fillRect(x-6,top-4,12,WT+6);ctx.strokeStyle='rgba(40,20,8,.6)';ctx.lineWidth=1;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(x-3+k*3,top);ctx.lineTo(x-3+k*3,WT/2);ctx.stroke()}}
  const g=ctx.createLinearGradient(0,top-12,0,top+2);g.addColorStop(0,'#a8703c');g.addColorStop(1,'#5a3418');ctx.fillStyle=g;rr(-hw-14,top-12,2*hw+28,12,3);ctx.fill();ctx.strokeStyle='#3a200c';ctx.lineWidth=1.5;rr(-hw-14,top-12,2*hw+28,12,3);ctx.stroke();
  ctx.fillStyle='#c8c0b0';for(const nx of[-hw-8,hw+8,-hw+6,hw-6]){ctx.beginPath();ctx.arc(nx,top-6,1.6,0,7);ctx.fill()}
  // lanterne
  const fl=.75+.25*Math.sin(time*7)*Math.sin(time*3.1);ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(hw+5,top+10,0,hw+5,top+10,26);lg.addColorStop(0,`rgba(255,200,110,${.5*fl})`);lg.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(hw+5,top+10,26,0,7);ctx.fill();ctx.restore();ctx.fillStyle='#ffd27a';ctx.fillRect(hw+2,top+6,6,8);ctx.strokeStyle='#3a200c';ctx.strokeRect(hw+2,top+6,6,8);
  icon(()=>{ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();ctx.strokeStyle='#9a6a10';ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle='#9a6a10';ctx.font=F(9,700);ctx.textAlign='center';ctx.fillText('$',0,3)});return true}
 if(kind==='tresor'){// arche dorée
  ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.2);lg.addColorStop(0,'rgba(255,220,90,.35)');lg.addColorStop(1,'rgba(255,220,90,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,WT/2,hw*1.2,Math.PI,0);ctx.fill();ctx.restore();
  for(let k=0;k<=10;k++){const a=Math.PI+k*Math.PI/10,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.95+(k===0||k===10?WT/2-4:-1);const g=ctx.createLinearGradient(x-6,y-6,x+6,y+6);g.addColorStop(0,'#fff3b0');g.addColorStop(.5,'#e8b830');g.addColorStop(1,'#8a6210');ctx.fillStyle=g;ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);rr(-7,-5,14,10,2);ctx.fill();ctx.strokeStyle='#6a4a08';ctx.lineWidth=1;ctx.stroke();ctx.restore()}
  for(const sx of[-1,1]){const g=ctx.createLinearGradient(0,0,0,WT/2);g.addColorStop(0,'#e8b830');g.addColorStop(1,'#8a6210');ctx.fillStyle=g;ctx.fillRect(sx*(hw+7)-6,-2,12,WT/2+4)}
  icon(()=>{ctx.fillStyle='#ff4d6a';ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(6,0);ctx.lineTo(0,7);ctx.lineTo(-6,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffe066';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-2,-4,2,3)});
  for(let k=0;k<3;k++){const ph=(time*.7+k*.33)%1,sx=Math.sin(k*2.3+time)*hw*.7,sy=WT/2-ph*WT;ctx.fillStyle=`rgba(255,240,170,${Math.sin(ph*Math.PI)})`;ctx.fillRect(sx,sy,2,2)}return true}
 if(kind==='boss'){// arche menaçante
  const pul=.6+.4*Math.sin(time*2.5);ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.3);lg.addColorStop(0,`rgba(255,40,30,${.45*pul})`);lg.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,WT/2,hw*1.3,Math.PI,0);ctx.fill();ctx.restore();
  for(let k=0;k<=12;k++){const a=Math.PI+k*Math.PI/12,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.9+(k===0||k===12?WT/2-4:-1),q=7+R0()*2;ctx.fillStyle='#2a1418';ctx.beginPath();ctx.ellipse(x+1,y+1.5,q,q*.8,0,0,7);ctx.fill();ctx.fillStyle='#4a2228';ctx.beginPath();ctx.ellipse(x,y,q,q*.78,R0(),0,7);ctx.fill();
   if(k%2===1){ctx.fillStyle='#e8dcc8';ctx.beginPath();const ox=Math.cos(a),oy=Math.sin(a);ctx.moveTo(x+ox*q*.6-oy*3,y+oy*q*.6+ox*3);ctx.lineTo(x+ox*(q+9),y+oy*(q+9));ctx.lineTo(x+ox*q*.6+oy*3,y+oy*q*.6-ox*3);ctx.closePath();ctx.fill()}}
  icon(()=>{ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.arc(0,-1,6,0,7);ctx.fill();ctx.fillRect(-3.5,3,7,4);ctx.fillStyle=`rgba(255,40,30,${.6+.4*pul})`;ctx.beginPath();ctx.arc(-2.2,-1,1.7,0,7);ctx.arc(2.2,-1,1.7,0,7);ctx.fill()});return true}
 if(kind==='capture'){// arche de lianes
  for(let k=0;k<=12;k++){const a=Math.PI+k*Math.PI/12,x=Math.cos(a)*(hw+7),y=Math.sin(a)*(WT/2+7)*.9+(k===0||k===12?WT/2-4:-1),q=6.5+R0()*2.5;ctx.fillStyle='#3a4a30';ctx.beginPath();ctx.ellipse(x+1,y+1.5,q,q*.8,0,0,7);ctx.fill();ctx.fillStyle='#5a6a48';ctx.beginPath();ctx.ellipse(x,y,q,q*.78,R0(),0,7);ctx.fill();ctx.fillStyle='#6fbf5a';ctx.beginPath();ctx.ellipse(x-q*.2,y-q*.45,q*.7,q*.3,R0(),0,7);ctx.fill()}
  ctx.strokeStyle='#3e8a3a';ctx.lineWidth=2;for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*(hw+4),top);for(let k=1;k<=5;k++)ctx.quadraticCurveTo(sx*(hw+(k%2?-2:6)),top+k*9-4,sx*(hw+2),top+k*9);ctx.stroke();for(let k=1;k<5;k++){ctx.fillStyle=k%2?'#7ad15a':'#5ccf63';ctx.beginPath();ctx.ellipse(sx*(hw+3+(k%2?-3:3)),top+k*9,3.5,2,sx*.6,0,7);ctx.fill()}}
  icon(()=>{drawBall(0,0,6.5,BK[0],0)});return true}
 return doorStyle2(kind,hw,time,R0,rot)}
function drawCaveDoor(r,cx,cy,rot,mark,time,seed,kind){const RK=BIO().rock,R0=mulberry(Math.abs(seed)*131+(r.gx*31+r.gy*17)|0);ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);
 const hw=DH,arch=()=>{ctx.beginPath();ctx.moveTo(-hw,WT/2+2);ctx.lineTo(-hw,-2);ctx.quadraticCurveTo(-hw,-WT/2-2,0,-WT/2-2);ctx.quadraticCurveTo(hw,-WT/2-2,hw,-2);ctx.lineTo(hw,WT/2+2);ctx.closePath()};
 // creux sombre
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,0,hw+16,WT/2+16,0,Math.PI,0);ctx.fill();drawTunnel(hw);
 // pierres du pourtour (ou cadre spécial)
 if(doorStyle(kind,hw,time,R0,rot))mark=null;else drawVoussoirs(hw,RK,R0);
 // repère de salle spéciale
 if(mark){const pul=.6+.4*Math.sin(time*3);ctx.fillStyle=mark;ctx.globalAlpha=.35*pul;ctx.beginPath();ctx.arc(0,-WT/2-5,8,0,7);ctx.fill();ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(0,-WT/2-10);ctx.lineTo(4,-WT/2-5);ctx.lineTo(0,-WT/2);ctx.lineTo(-4,-WT/2-5);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-1,-WT/2-8,1.5,2)}
 // éboulis qui bouchent l'entrée pendant le combat, puis s'écartent
 const open=r.cleared?Math.min(1,(performance.now()-(r.openT||0))/650):0;
 if(open<1){ctx.save();arch();ctx.clip();const bs=[[-18,8,13],[14,10,14],[-2,-6,12],[20,-8,9],[-22,-10,9],[0,16,10]];
  for(const[bx,by,q]of bs){const ox=bx*open*.8,oy=by+open*30,sc=1-open*.6;ctx.globalAlpha=1-open;ctx.fillStyle=RK[1];ctx.beginPath();ctx.ellipse(bx+ox+1,oy+2,q*sc,q*.82*sc,0,0,7);ctx.fill();ctx.fillStyle=RK[0];ctx.beginPath();ctx.ellipse(bx+ox,oy,q*sc,q*.8*sc,.3,0,7);ctx.fill();ctx.fillStyle=RK[2];ctx.beginPath();ctx.ellipse(bx+ox-q*.3*sc,oy-q*.35*sc,q*.35*sc,q*.2*sc,0,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(bx+ox-q*.2,oy-q*.1);ctx.lineTo(bx+ox+q*.15,oy+q*.25);ctx.stroke()}
  ctx.globalAlpha=1;ctx.restore()}
 ctx.restore()}
function drawPShot(b,t){const r=b.r||5,ty=b.type,col=(typeof b.col==='string'&&/^#[0-9a-f]{6}$/i.test(b.col))?b.col:(TD[ty]?TD[ty].c:'#ffffff'),ang=Math.atan2(b.vy,b.vx);ctx.save();if(b.ghost)ctx.globalAlpha=.7;
 if(b.added){ctx.strokeStyle=col;ctx.globalAlpha*=.55;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b.x,b.y,r+3+Math.sin(t*20)*.8,0,7);ctx.stroke();ctx.globalAlpha=b.ghost?.7:1}
 if(ty==='roche'||ty==='sol'){ctx.translate(b.x,b.y);ctx.rotate(t*8+b.x*.05);const dk=ty==='roche'?'#6b5a40':'#8a6a30',lt=ty==='roche'?'#c9b48a':'#e8c878';ctx.fillStyle=dk;ctx.beginPath();for(let k=0;k<7;k++){const an=k/7*Math.PI*2,rr=r*(1+.18*Math.sin(k*2.7));ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.fillStyle=lt;ctx.beginPath();for(let k=0;k<7;k++){const an=k/7*Math.PI*2,rr=r*.72*(1+.18*Math.sin(k*2.7));ctx.lineTo(Math.cos(an)*rr-r*.15,Math.sin(an)*rr-r*.15)}ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,40,20,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-r*.3,-r*.1);ctx.lineTo(r*.2,r*.3);ctx.stroke();ctx.restore();return}
 if(ty==='feu'){glowAt(b.x,b.y,r*2.6,'255,120,40',.45);trail(b,r*3,r*1.4,'255,110,30',.5);const g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,r);g.addColorStop(0,'#fff6c0');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'#ff5a1f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();ctx.restore();return}
 if(ty==='glace'){ctx.translate(b.x,b.y);ctx.rotate(ang);ctx.fillStyle='#dff6ff';ctx.strokeStyle='#6ab8dc';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(r*1.5,0);ctx.lineTo(0,-r*.8);ctx.lineTo(-r,0);ctx.lineTo(0,r*.8);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();return}
 if(ty==='elec'){glowAt(b.x,b.y,r*2.4,'255,224,102',.5);ctx.strokeStyle='#fff6a0';ctx.lineWidth=1.6;ctx.beginPath();for(let k=0;k<5;k++){const an=k*1.3+t*25;ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+Math.cos(an)*r*1.5,b.y+Math.sin(an)*r*1.5)}ctx.stroke();ctx.fillStyle='#ffe066';ctx.beginPath();ctx.arc(b.x,b.y,r*.8,0,7);ctx.fill();ctx.restore();return}
 if(ty==='plante'&&b.added){ctx.translate(b.x,b.y);ctx.rotate(t*14);ctx.fillStyle='#5ccf63';ctx.strokeStyle='#1f6b2a';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,r*1.3,r*.6,0,0,7);ctx.fill();ctx.stroke();ctx.restore();return}
 if(ty==='insecte'&&b.added){ctx.translate(b.x,b.y);ctx.rotate(ang);ctx.fillStyle='#a8c83a';ctx.beginPath();ctx.ellipse(0,0,r*1.2,r*.75,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-r*.3,-r*.7,r*.6,r*.35,-.5,0,7);ctx.ellipse(-r*.3,r*.7,r*.6,r*.35,.5,0,7);ctx.fill();ctx.restore();return}
 const rgb=hexRgb(col);glowAt(b.x,b.y,r*2,rgb,.3);const g=ctx.createRadialGradient(b.x-r*.3,b.y-r*.3,0,b.x,b.y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,col);g.addColorStop(1,col);ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();ctx.restore()}
/* ---- rendu des attaques ennemies ---- */
function glowAt(x,y,r,rgb,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore()}
function trail(b,len,w,rgb,a){const l=Math.hypot(b.vx,b.vy)||1,ux=b.vx/l,uy=b.vy/l,g=ctx.createLinearGradient(b.x,b.y,b.x-ux*len,b.y-uy*len);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.strokeStyle=g;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-ux*len,b.y-uy*len);ctx.stroke()}
const hexRgb=c=>{const h=(typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff').slice(1);return[0,2,4].map(i=>parseInt(h.substr(i,2),16)).join(',')};
function flameTongue(x,y,w,h,ph,t){const sway=Math.sin(t*9+ph)*w*.35,hh=h*(.85+.25*Math.sin(t*13+ph*1.7));
 for(const[k,c]of[[1,'rgba(200,40,20,.85)'],[.72,'rgba(255,120,30,.95)'],[.42,'rgba(255,220,90,1)']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w*k,y);ctx.bezierCurveTo(x-w*k*.9,y-hh*k*.5,x+sway*.6,y-hh*k*.75,x+sway,y-hh*k);ctx.bezierCurveTo(x+sway*.4,y-hh*k*.6,x+w*k*.9,y-hh*k*.4,x+w*k,y);ctx.closePath();ctx.fill()}}
function drawHazard(h,t){const a=Math.min(1,h.l*1.5);ctx.save();ctx.globalAlpha=a;
 if(h.ty==='poison'){const R=h.r;ctx.fillStyle='rgba(60,10,80,.35)';ctx.beginPath();ctx.ellipse(h.x,h.y+2,R+3,R*.62+2,0,0,7);ctx.fill();
  const g=ctx.createRadialGradient(h.x-R*.3,h.y-R*.25,2,h.x,h.y,R);g.addColorStop(0,'rgba(220,170,255,.85)');g.addColorStop(.45,'rgba(160,70,210,.75)');g.addColorStop(1,'rgba(90,30,130,.6)');ctx.fillStyle=g;ctx.beginPath();
  for(let k=0;k<=16;k++){const an=k/16*Math.PI*2,rr=R*(.86+.1*Math.sin(an*3+h.x)+.04*Math.sin(t*3+an*5));ctx.lineTo(h.x+Math.cos(an)*rr,h.y+Math.sin(an)*rr*.6)}ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(h.x-R*.35,h.y-R*.2,R*.3,R*.08,-.2,0,7);ctx.fill();
  for(let k=0;k<4;k++){const ph=(t*.8+k*.27+h.x*.01)%1,bx=h.x+Math.sin(k*2.3+h.y)*R*.5,by=h.y+Math.cos(k*1.7)*R*.25,br=1.5+ph*3.5;ctx.strokeStyle=`rgba(235,200,255,${.9*(1-ph)})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(bx,by-ph*4,br,0,7);ctx.stroke()}
  ctx.restore();return}
 ctx.fillStyle='rgba(30,10,5,.45)';ctx.beginPath();ctx.ellipse(h.x,h.y+3,h.r+2,h.r*.55,0,0,7);ctx.fill();
 glowAt(h.x,h.y,h.r*1.8,'255,110,30',.45);
 const g=ctx.createRadialGradient(h.x,h.y+2,1,h.x,h.y+2,h.r);g.addColorStop(0,'rgba(255,200,80,.9)');g.addColorStop(.5,'rgba(230,80,20,.6)');g.addColorStop(1,'rgba(120,20,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(h.x,h.y+2,h.r,h.r*.5,0,0,7);ctx.fill();
 const base=h.y+4,sc=h.r/22;for(let k=0;k<3;k++){const ph=(t*.55+k*.33+h.x*.011)%1,sx=h.x+Math.sin(k*2.1+t)*h.r*.3+ph*6,sy=base-22*sc-ph*34*sc;ctx.fillStyle=`rgba(60,50,50,${.22*Math.sin(ph*Math.PI)})`;ctx.beginPath();ctx.arc(sx,sy,(4+ph*9)*sc,0,7);ctx.fill()}
 const n=6;for(let k=0;k<n;k++){const off=(k-(n-1)/2)/((n-1)/2),fx=h.x+off*h.r*.62+Math.sin(t*3+k)*1.5,ph=k*1.9+h.x*.07,size=1-Math.abs(off)*.55;flameTongue(fx,base+Math.abs(off)*3,(4.5+size*3.5)*sc,(10+size*20)*sc,ph,t)}
 for(let k=0;k<5;k++){const ph=(t*1.2+k*.21+h.x*.013)%1,sx=h.x+Math.sin(k*3.1+t*2)*h.r*.6,sy=base-8-ph*28;ctx.fillStyle=`rgba(255,${200-ph*120|0},80,${1-ph})`;ctx.fillRect(sx,sy,1.8,1.8)}
 ctx.restore()}
function drawEShot(b,t){const l=Math.hypot(b.vx,b.vy)||1,ang=Math.atan2(b.vy,b.vx);
 switch(b.kind){
 case'beam':{const ux=b.vx/l,uy=b.vy/l;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.strokeStyle='rgba(255,230,170,.25)';ctx.lineWidth=20+Math.sin(t*40)*3;ctx.beginPath();ctx.moveTo(b.x-ux*40,b.y-uy*40);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.strokeStyle='rgba(255,245,210,.7)';ctx.lineWidth=9;ctx.stroke();ctx.strokeStyle='#ffffff';ctx.lineWidth=3.5;ctx.stroke();ctx.restore();return}
 case'leaf':{trail(b,16,4,'120,220,110',.35);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*18);const g=ctx.createLinearGradient(-11,0,11,0);g.addColorStop(0,'#2f9e44');g.addColorStop(.5,'#8ee07a');g.addColorStop(1,'#2f9e44');ctx.fillStyle=g;ctx.strokeStyle='#1a5a24';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-11,0);ctx.quadraticCurveTo(0,-7,11,0);ctx.quadraticCurveTo(0,7,-11,0);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(30,90,36,.8)';ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.stroke();ctx.restore();return}
 case'bubble':{const w=1+Math.sin(t*10+b.x*.1)*.06,r=b.r;ctx.save();ctx.translate(b.x,b.y);ctx.scale(w,2-w);const g=ctx.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.6,'rgba(110,190,255,.22)');g.addColorStop(1,'rgba(150,215,255,.55)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='rgba(210,240,255,.9)';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.ellipse(-r*.38,-r*.4,r*.22,r*.13,-.7,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r*.72,.3,1.3);ctx.stroke();ctx.restore();return}
 case'ice':{glowAt(b.x,b.y,14,'180,235,255',.35);trail(b,18,3,'200,240,255',.5);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(ang);const g=ctx.createLinearGradient(-8,-6,12,6);g.addColorStop(0,'#9ad8ec');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#7ac0de');ctx.fillStyle=g;ctx.strokeStyle='#4a90b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-7,-6);ctx.lineTo(-3,0);ctx.lineTo(-7,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();return}
 case'orb':{const pu=1+Math.sin(t*12)*.12;glowAt(b.x,b.y,(b.r+9)*pu,'255,111,168',.6);const g=ctx.createRadialGradient(b.x-2,b.y-2,1,b.x,b.y,b.r);g.addColorStop(0,'#ffffff');g.addColorStop(.4,'#ffb0d4');g.addColorStop(1,'#d8407e');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,230,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r+4,(b.r+4)*.35,t*3,0,7);ctx.stroke();return}
 case'sting':{const ux=b.vx/l,uy=b.vy/l;trail(b,18,4,'216,232,90',.35);ctx.strokeStyle='#e8f080';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x-ux*9,b.y-uy*9);ctx.lineTo(b.x+ux*3,b.y+uy*3);ctx.stroke();return}
 case'wave':{glowAt(b.x,b.y,b.r+12,'167,123,255',.55);ctx.save();ctx.globalAlpha=.85;const g=ctx.createRadialGradient(b.x,b.y,1,b.x,b.y,b.r+2);g.addColorStop(0,'#f0e6ff');g.addColorStop(.6,'#b48cff');g.addColorStop(1,'rgba(120,70,220,.2)');ctx.fillStyle=g;ctx.beginPath();for(let k=0;k<=12;k++){const an=k/12*Math.PI*2,rr=b.r+1+Math.sin(an*4+t*12)*1.6;ctx.lineTo(b.x+Math.cos(an)*rr,b.y+Math.sin(an)*rr)}ctx.fill();ctx.restore();return}
 case'ember':{const r=b.r*(.6+Math.min(b.l,.6));glowAt(b.x,b.y,r*3,'255,140,40',.5);ctx.fillStyle=Math.random()<.5?'#ffb347':'#ffe066';ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();return}
 case'star':{glowAt(b.x,b.y,16,'255,168,224',.45);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*6);const g=ctx.createRadialGradient(0,0,0,0,0,8);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ff8ccf');ctx.fillStyle=g;ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?3.2:8.5,an=k*Math.PI/5;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.restore();return}
 case'disc':{trail(b,20,b.r*1.4,'170,180,196',.25);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(t*20);const g=ctx.createLinearGradient(-b.r,-b.r,b.r,b.r);g.addColorStop(0,'#eef2f8');g.addColorStop(.5,'#9aa4b4');g.addColorStop(1,'#5a6272');ctx.fillStyle=g;ctx.strokeStyle='#3a4250';ctx.lineWidth=1.5;ctx.beginPath();for(let k=0;k<12;k++){const rr=k%2?b.r*.7:b.r,an=k*Math.PI/6;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#2a3038';ctx.beginPath();ctx.arc(0,0,b.r*.25,0,7);ctx.fill();ctx.restore();return}
 case'fire':{glowAt(b.x,b.y,b.r*3.2,'255,120,40',.55);trail(b,b.r*4.5,b.r*1.8,'255,110,30',.55);trail(b,b.r*2.6,b.r*1.1,'255,210,90',.7);const fl=1+Math.sin(t*30+b.x)*.12,g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r*fl);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#ffe066');g.addColorStop(.75,'#ff7a3d');g.addColorStop(1,'rgba(220,60,20,.8)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,b.r*fl,0,7);ctx.fill();return}
 default:{const rgb=hexRgb(b.c);glowAt(b.x,b.y,b.r*2.6,rgb,.45);trail(b,b.r*3.5,b.r*1.3,rgb,.4);const g=ctx.createRadialGradient(b.x-b.r*.35,b.y-b.r*.35,0,b.x,b.y,b.r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,b.c||'#ff6060');g.addColorStop(1,'#1a0a10');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.strokeStyle='rgba(20,5,10,.8)';ctx.lineWidth=1.5;ctx.stroke()}}}
function drawRoom(r){const time=performance.now()/1000;
 ctx.fillStyle='#07050a';ctx.fillRect(0,TOP,W,H-TOP);
 const BI=BIO();drawStoneWalls(BI);
 drawBiomeWalls(r,time);ctx.fillStyle=BI.floor;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);{const tint={capture:'rgba(60,120,160,.14)',shop:'rgba(150,100,40,.16)',boss:'rgba(150,40,40,.12)',tresor:'rgba(242,193,78,.07)'}[r.wild&&r.type==='combat'?'capture':r.type];if(tint){ctx.fillStyle=tint;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0)}}
 {const d=roomDeco(r);ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();for(const o of d.bl){ctx.fillStyle=o.l?`rgba(255,255,255,${o.a})`:`rgba(0,0,0,${o.a*1.6})`;ctx.beginPath();ctx.ellipse(o.x,o.y,o.rx,o.ry,o.r,0,7);ctx.fill()}for(const o of d.pb){ctx.fillStyle=`rgba(0,0,0,.22)`;ctx.beginPath();ctx.ellipse(o.x+1,o.y+1.5,o.s,o.s*.7,0,0,7);ctx.fill();ctx.fillStyle=`rgba(255,255,255,.09)`;ctx.beginPath();ctx.ellipse(o.x,o.y,o.s,o.s*.7,0,0,7);ctx.fill()}ctx.restore()}
 drawBiomeFloor(r,time);drawFloorShade();
 if(r.type==='capture'){ctx.strokeStyle='rgba(242,193,78,.18)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(CX,CY,130,0,7);ctx.stroke();ctx.beginPath();ctx.arc(CX,CY,36,0,7);ctx.stroke()}
 if(r.type==='shop'){[['BALLS',0,600,'#6fa6d6'],['SOINS & OBJETS',1,720,'#ff9ad5'],['RARETÉS',2,700,'#f2c14e']].forEach(([lab,i,w,c])=>{const y=(r.shopY||SHOPY)[i];ctx.fillStyle='rgba(0,0,0,.3)';rr(CX-w/2+4,y+10,w,26,8);ctx.fill();ctx.fillStyle='#5a3c26';rr(CX-w/2,y+6,w,24,8);ctx.fill();ctx.fillStyle='#7a5434';rr(CX-w/2,y+6,w,8,6);ctx.fill();ctx.strokeStyle='#2e1e12';ctx.lineWidth=2;rr(CX-w/2,y+6,w,24,8);ctx.stroke();
  ctx.font=F(12,700);const tw=ctx.measureText(lab).width+18;ctx.fillStyle='#1b1422';rr(CX-w/2+8,y+8,tw,20,6);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=c;ctx.textAlign='left';ctx.fillText(lab,CX-w/2+17,y+22)})}
 if(r.grid){const iceS=new Set((G.ice||[]).map(c=>c.i));drawPits(r,time);drawWater(r,time,iceS);for(const pass of[3,2,1])for(let i=0;i<COLS*ROWS;i++)if(r.grid[i]===pass){const x=IX0+(i%COLS)*TS,y=IY0+(i/COLS|0)*TS;if((pass===3&&!iceS.has(i))||pass===2)continue;if(iceS.has(i)){ctx.fillStyle='rgba(205,239,250,.85)';ctx.strokeStyle='#5aa9c8';ctx.lineWidth=3;rr(x+5,y+5,TS-10,TS-10,6);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x+10,y+10,10,4)}else drawTile(pass,x,y,time,i)}}
 const g=ctx.createLinearGradient(0,IY0,0,IY0+24);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(IX0,IY0,IX1-IX0,24);
 for(const[dx,dy]of DIRS){const hn=hiddenNb(r,dx,dy);if(hn){const cx=dx?(dx<0?IX0-WT/2:IX1+WT/2):CX,cy=dy?(dy<0?IY0-WT/2:IY1+WT/2):CY,rot=dy===-1?0:dy===1?Math.PI:dx===-1?-Math.PI/2:Math.PI/2;drawCrack(cx,cy,rot,hn.crack||0,PS().seek,time)}}
 for(const[dx,dy]of DIRS){const n=nb(r,dx,dy);if(!n)continue;const mark=n.type==='capture'?'#f2c14e':n.type==='shop'?'#6fdca0':n.type==='boss'?'#e0524a':n.type==='tresor'?'#ffd84a':null;
  const cx=dx?(dx<0?IX0-WT/2:IX1+WT/2):CX,cy=dy?(dy<0?IY0-WT/2:IY1+WT/2):CY,rot=dy===-1?0:dy===1?Math.PI:dx===-1?-Math.PI/2:Math.PI/2;
  const SPEC=['shop','tresor','boss','capture','prison','autel','pension','arene','secret'],kind=n.type==='final'||r.type==='final'?'boss':SPEC.includes(n.type)?n.type:SPEC.includes(r.type)?r.type:null;drawCaveDoor(r,cx,cy,rot,mark,time,dx*7+dy*13,kind);if(n.locked)drawPadlock(cx+(dx?-dx*6:0),cy+(dy?-dy*6:0),time)}
 if(r.type==='start'&&G.floor===1){ctx.fillStyle='rgba(255,255,255,.13)';ctx.font=F(18,600);ctx.textAlign='center';
  ['ZQSD : bouger    Flèches / clic : tirer','Espace + flèche : ball   A/E : capacités   B : Baie Boum   F : menu'].forEach((l,i)=>ctx.fillText(l,CX,CY-60+i*28))}
 if(r.type==='final')drawFinalDoor(r,performance.now()/1000);
 if(G.trap&&G.trap.k===G.cur)drawStairs(G.trap,performance.now()/1000);
}
function eyes(x,y,sp,c,a){ctx.fillStyle=c;for(const o of[-sp,sp]){ctx.beginPath();ctx.arc(x+o,y,2.6,0,7);ctx.fill()}}
function drawCorrupt(e){markSeen(e.id);const t=performance.now()/1000,d=sp(e.id),a=Math.atan2(P.y-e.y,P.x-e.x),s=e.r/14,fy=e.fly?-10:0,dP=dist(e.x,e.y,P.x,P.y);
 if(e.under){const p=e.atk==='emerge'?1-e.at/.55:0;ctx.fillStyle='#6b5232';ctx.beginPath();ctx.ellipse(e.x,e.y+6,16+p*6,8+p*3,0,0,7);ctx.fill();ctx.fillStyle='#8a6a42';for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(e.x+Math.sin(t*8+k*1.7)*12,e.y+4+Math.cos(t*7+k)*3,3,0,7);ctx.fill()}
  if(e.atk==='emerge'){ctx.strokeStyle='#3a2a18';ctx.lineWidth=2;for(let k=0;k<6;k++){const an=k*1.05;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(an)*(14+p*30),e.y+Math.sin(an)*(10+p*22));ctx.stroke()}}return}
 const g=ctx.createRadialGradient(e.x,e.y,3,e.x,e.y,e.r*2.1);g.addColorStop(0,'rgba(110,20,140,.55)');g.addColorStop(1,'rgba(110,20,140,0)');
 let al=1;if(e.ghost>0)al=.28;else if(e.gc!=null&&e.gc<.4)al=.5+.5*Math.sin(t*40);if(e.t1==='tenebres'||e.mt==='tenebres')al=Math.min(al,dP<120||e.atk||e.dive>0?1:.12);
 ctx.globalAlpha=al;ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,e.y,e.r*2.1,0,7);ctx.fill();ctx.globalAlpha=1;
 if(e.atk==='elec'){ctx.setLineDash([6,6]);ctx.strokeStyle=`rgba(255,220,60,${.25+.2*Math.sin(t*20)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,e.st>=3?165:125,0,7);ctx.stroke();ctx.setLineDash([])}
 if(e.atk==='sol'){ctx.strokeStyle='rgba(120,80,40,.8)';ctx.lineWidth=2;const p=1-e.at/.6;for(let k=0;k<6;k++){const an=k*1.05+.3;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(an)*(e.r+p*40),e.y+Math.sin(an)*(e.r+p*30));ctx.stroke()}ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(e.x,e.y,e.st>=3?110:85,0,7);ctx.stroke();ctx.setLineDash([])}
 if(e.atk==='normal'){const p=1-e.at,lock=e.at<=.3;ctx.strokeStyle=lock?'rgba(255,90,90,.85)':`rgba(255,255,255,${.25+.4*p})`;ctx.lineWidth=lock?3:2;if(!lock)ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.aim)*700,e.y+Math.sin(e.aim)*700);ctx.stroke();ctx.setLineDash([])}
 if(e.atk==='combat'){ctx.strokeStyle='rgba(255,80,60,.55)';ctx.lineWidth=e.r*1.6;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.cos(e.aim)*260,e.y+Math.sin(e.aim)*260);ctx.globalAlpha=.35;ctx.stroke();ctx.globalAlpha=1}
 if(e.atk==='poison'||e.atk==='roche'){const p=1-e.at/TELE[e.atk],rr=e.atk==='roche'?30:22;ctx.fillStyle=e.atk==='roche'?`rgba(0,0,0,${.2+.35*p})`:`rgba(150,60,200,${.15+.3*p})`;ctx.beginPath();ctx.ellipse(e.tgx,e.tgy,rr*(.5+.5*p),rr*(.5+.5*p)*.6,0,0,7);ctx.fill();
  if(e.atk==='roche'){const h=(1-p)*170;ctx.fillStyle='#8a7a5a';ctx.strokeStyle='#3a2f20';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.tgx,e.tgy-h,12,0,7);ctx.fill();ctx.stroke()}}
 if(e.atk==='tp'){const p=1-e.at/.6;ctx.strokeStyle=`rgba(255,111,168,${.3+.5*p})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.tpx,e.tpy,8+p*16,0,7);ctx.stroke();al=Math.min(al,1-p*.7)}
 if(e.t1==='acier'||e.mt==='acier')drawSteelShield(e,fy);
 let ox=0;if(e.atk==='dive'||e.atk==='elec'||e.atk==='insecte'||e.atk==='combat')ox=rnd(-2,2);
 ctx.globalAlpha=al;drawMon(ctx,d,e.x+ox,e.y+fy,s*SPR_K,{flash:e.flash>0,lx:Math.cos(a),ly:Math.sin(a),corrupt:true,angry:true,ent:e});
 for(let i=0;i<3;i++){const an=t*2+i*2.1,rr=e.r+4+Math.sin(t*3+i)*3;ctx.fillStyle='rgba(170,60,220,.7)';ctx.beginPath();ctx.arc(e.x+Math.cos(an)*rr,e.y+fy+Math.sin(an)*rr*.6,2.2,0,7);ctx.fill()}ctx.globalAlpha=1;
 if((e.t1==='tenebres'||e.mt==='tenebres')&&al<1){ctx.fillStyle=e.atk?'#ff2040':'rgba(255,40,70,.85)';for(const o of[-5,5]){ctx.beginPath();ctx.arc(e.x+o*s,e.y+fy-2*s,e.atk?3.5:2.2,0,7);ctx.fill()}}
 if(e.atk==='normal'){const p=1-e.at;ctx.fillStyle=`rgba(255,250,220,${.5+.4*p})`;ctx.beginPath();ctx.arc(e.x+Math.cos(e.aim)*(e.r+4),e.y+fy+Math.sin(e.aim)*(e.r+4),3+9*p,0,7);ctx.fill()}
 if(e.atk==='plante'){ctx.save();ctx.translate(e.x,e.y+fy-e.r-14);ctx.rotate(t*16);ctx.fillStyle='#5ccf63';ctx.beginPath();ctx.ellipse(0,0,10,4,0,0,7);ctx.fill();ctx.restore()}
 if(e.atk==='feu'){ctx.fillStyle=`rgba(255,140,40,${.35+.3*Math.sin(t*30)})`;ctx.beginPath();ctx.arc(e.x,e.y+fy,e.r+6,0,7);ctx.fill()}
 if(e.atk==='glace'){ctx.strokeStyle=`rgba(200,240,255,${.5+.4*Math.sin(t*25)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y+fy,e.r+5,0,7);ctx.stroke();for(let k=0;k<6;k++){const an=k*1.05+t;ctx.beginPath();ctx.moveTo(e.x+Math.cos(an)*(e.r+3),e.y+fy+Math.sin(an)*(e.r+3));ctx.lineTo(e.x+Math.cos(an)*(e.r+11),e.y+fy+Math.sin(an)*(e.r+11));ctx.stroke()}}
 if(e.atk==='combat'){ctx.fillStyle='#ff5040';for(const o of[-.5,.5]){ctx.beginPath();ctx.arc(e.x+Math.cos(e.aim+o)*(e.r+6),e.y+fy+Math.sin(e.aim+o)*(e.r+6),5,0,7);ctx.fill()}}
 if(e.atk==='dragon'||e.breath>0){for(let k=0;k<5;k++){const an=e.aim+rnd(-.35,.35),dd=e.r+rnd(2,e.breath>0?30:12);ctx.fillStyle=k%2?'#ffb347':'#ff5e3a';ctx.beginPath();ctx.arc(e.x+Math.cos(an)*dd,e.y+fy+Math.sin(an)*dd,rnd(2,4),0,7);ctx.fill()}}
 if(e.atk==='fee'||e.spiral>0){for(let k=0;k<5;k++){const an=t*4+k*1.26,rr=e.r+8;ctx.fillStyle='#ffd6f0';ctx.beginPath();ctx.arc(e.x+Math.cos(an)*rr,e.y+fy+Math.sin(an)*rr,2.5,0,7);ctx.fill()}}
 if(e.atk==='spectre'||e.atk==='psy'){ctx.strokeStyle=e.atk==='psy'?'rgba(255,111,168,.7)':'rgba(167,123,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y+fy,e.r+6+Math.sin(t*20)*3,0,7);ctx.stroke()}
 if(e.stun>0){ctx.fillStyle='#ffe066';ctx.font=F(14,700);ctx.textAlign='center';ctx.fillText('★',e.x+Math.cos(t*8)*10,e.y+fy-e.r-8)}
 if(e.atk==='dive'||e.atk==='tenebres'){ctx.fillStyle='#ff5050';ctx.font=F(18,700);ctx.textAlign='center';ctx.fillText('!',e.x,e.y+fy-e.r-12)}}
function drawEnemy(e){const t=performance.now()/1000;if(e.kind==='trainer'){drawTrainer(e);return}if(e.kind==='mon'){drawChampAura(e);if(e.boss){ctx.strokeStyle=`rgba(176,122,60,${.5+.3*Math.sin(t*6)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,e.r+8,0,7);ctx.stroke();if(e.bring>0){ctx.strokeStyle=TD[e.mt].c;ctx.globalAlpha=.8;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,e.r+8+(.7-e.bring)*50,0,7);ctx.stroke();ctx.globalAlpha=1}}drawCorrupt(e);enemyTags(e);drawChampTag(e);return}ctx.save();ctx.translate(e.x,e.y);
 if(!e.fly){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,e.r,e.r,4,0,0,7);ctx.fill()}else{ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,e.r+12,e.r*.8,3,0,0,7);ctx.fill()}
 const a=Math.atan2(P.y-e.y,P.x-e.x);ctx.lineWidth=2.5;
 switch(e.kind){
 case'chaser':{const s=1+Math.sin(t*10+e.x)*.06;ctx.scale(s,2-s);ctx.fillStyle='#c0392b';ctx.strokeStyle='#5c130d';ctx.beginPath();ctx.arc(0,0,e.r,0,7);ctx.fill();ctx.stroke();eyes(0,-2,5,'#ffd0c0');ctx.strokeStyle='#2b0a07';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-9,-8);ctx.lineTo(-2,-5);ctx.moveTo(9,-8);ctx.lineTo(2,-5);ctx.stroke();break}
 case'shooter':ctx.fillStyle='#6b2f8a';ctx.strokeStyle='#2a0f38';ctx.beginPath();ctx.arc(0,0,e.r,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#f4ecff';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.fillStyle='#1b0f22';ctx.beginPath();ctx.arc(Math.cos(a)*3.5,Math.sin(a)*3.5,3.5,0,7);ctx.fill();break;
 case'bat':{const f=Math.sin(t*22+e.x);ctx.fillStyle='#4a3a66';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*5,0);ctx.lineTo(s*20,-6-f*7);ctx.lineTo(s*14,4);ctx.lineTo(s*9,2);ctx.closePath();ctx.fill()}ctx.fillStyle='#2c2240';ctx.beginPath();ctx.arc(0,0,e.r*.8,0,7);ctx.fill();eyes(0,-1,3,'#ff4060');break}
 case'fly':{ctx.fillStyle='rgba(220,220,255,.5)';const f=Math.sin(t*40)*3;ctx.beginPath();ctx.ellipse(-5,-5,5,2.5+f*.3,-.5,0,7);ctx.ellipse(5,-5,5,2.5+f*.3,.5,0,7);ctx.fill();ctx.fillStyle='#1a1418';ctx.beginPath();ctx.arc(0,0,e.r,0,7);ctx.fill();ctx.fillStyle='#ff4060';ctx.fillRect(-3,-2,2,2);ctx.fillRect(1,-2,2,2);break}
 case'slime':case'slimelet':{const s=e.st==='jump'?.9:1+Math.sin(t*6+e.x)*.07,rr2=e.r;ctx.translate(0,-(e.z||0));ctx.scale(2-s,s);ctx.fillStyle='rgba(110,210,110,.85)';ctx.strokeStyle='#2c6b2c';ctx.beginPath();ctx.arc(0,2,rr2,Math.PI,0);ctx.lineTo(rr2,rr2*.6);ctx.quadraticCurveTo(0,rr2*.9,-rr2,rr2*.6);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(-rr2*.35,-rr2*.3,rr2*.25,rr2*.15,-.4,0,7);ctx.fill();eyes(0,0,rr2*.3,'#1b3a1b');break}
 case'charger':{if(e.st==='wind')ctx.translate(rnd(-2,2),0);ctx.fillStyle='#8a5a3c';ctx.strokeStyle='#3a2414';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-16,-13,32,28,8);else ctx.rect(-16,-13,32,28);ctx.fill();ctx.stroke();ctx.fillStyle='#f3ead2';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*10,-11);ctx.quadraticCurveTo(s*22,-20,s*18,-4);ctx.lineTo(s*13,-8);ctx.closePath();ctx.fill()}eyes(0,-2,6,e.st==='wind'||e.st==='run'?'#ff3030':'#1b1422');if(e.st==='stun'){ctx.fillStyle='#ffe066';ctx.font=F(14,700);ctx.textAlign='center';ctx.fillText('★',Math.cos(t*8)*10,-20)}break}
 case'turret':ctx.fillStyle='#6d7380';ctx.strokeStyle='#2a2d33';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-15,-15,30,30,5);else ctx.rect(-15,-15,30,30);ctx.fill();ctx.stroke();ctx.rotate(e.flip?Math.PI/4:0);ctx.fillStyle='#2a2d33';for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.fillRect(-3,-19,6,8)}ctx.fillStyle=`rgba(180,220,255,${.5+.5*Math.sin(t*4)})`;ctx.beginPath();ctx.arc(0,0,5,0,7);ctx.fill();break;
 case'nest':ctx.fillStyle='#6b4a2e';ctx.strokeStyle='#2e1e10';ctx.beginPath();ctx.arc(0,4,e.r,Math.PI,0);ctx.lineTo(e.r,8);ctx.lineTo(-e.r,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#1a1008';for(const[x,y]of[[-7,-2],[5,-6],[8,3],[-2,4]]){ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill()}break;
 case'spore':{const p=1+(e.puff||0);ctx.fillStyle='#e8d9b5';ctx.fillRect(-5,0,10,13);ctx.scale(p,p);ctx.fillStyle='#d23c4a';ctx.strokeStyle='#5a1018';ctx.beginPath();ctx.arc(0,2,15,Math.PI,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff';for(const[x,y]of[[-7,-4],[3,-9],[8,-2]]){ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill()}break}}
 ctx.restore();
 if(e.flash>0){ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(e.x,e.y,e.r+1,0,7);ctx.fill()}
 enemyTags(e)}
function enemyTags(e){
 const isMon=e.kind==='mon',d=isMon&&sp(e.id),top=isMon?e.y-e.r*1.75*SPR_K*((d.look&&d.look.size)||1)-(e.fly?10:0):e.y-e.r-5;
 if(e.max>=6&&e.hp<e.max){ctx.fillStyle='#000';ctx.fillRect(e.x-14,top-4,28,4);ctx.fillStyle='#e0524a';ctx.fillRect(e.x-14,top-4,28*e.hp/e.max,4)}
 if(e.elite){ctx.strokeStyle=`rgba(242,193,78,${.5+.3*Math.sin(performance.now()/200)})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(e.x,e.y,e.r+6,0,7);ctx.stroke()}
 ctx.textAlign='center';const lvTxt=(e.boss?'Garde · ':e.elite?'Élite · ':'')+'Nv '+e.lvl;
 const sh=(t,x,y,c)=>{ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(t,x+1,y+1);ctx.fillStyle=c;ctx.fillText(t,x,y)};
 if(!isMon){ctx.font=F(11,700);sh(lvTxt,e.x,e.y+e.r+(e.fly?24:15),lvCol(e.lvl));statusTags(e);return}
 ctx.font=F(11,700);sh(lvTxt,e.x,top-(e.max>=6&&e.hp<e.max?7:3),lvCol(e.lvl));
 const T=performance.now()/1000+(e.id%7)*.37,ph=T%4.4,showName=ph<2.2,f=Math.min(1,Math.min(ph%2.2,2.2-ph%2.2)/.25);
 ctx.globalAlpha=f;ctx.font=F(11,600);const by=e.y+e.r*1.2*SPR_K+(e.fly?18:10);
 if(showName)sh(d.name,e.x,by,'#efe9f7');else{const tt=d.type2?TD[d.type].n+' / '+TD[d.type2].n:TD[d.type].n;sh(tt,e.x,by,TD[d.type].c)}
 ctx.globalAlpha=1;statusTags(e)}
function statusTags(t){const tags=[];if(t.para>0)tags.push(['PAR','#ffd23f']);if(t.burn>0)tags.push(['BRÛ','#ff7a3d']);if(t.slow>0)tags.push(['LEN','#3fa7ff']);if(t.frz>0)tags.push(['GEL','#8fe3f0']);if(t.psn>0)tags.push(['PSN','#b05ad8']);
 ctx.font=F(12,700);ctx.textAlign='center';tags.forEach(([s,c],i)=>{const x=t.x+(i-(tags.length-1)/2)*34,y=t.y-t.r-16;ctx.fillStyle='rgba(10,6,16,.8)';rr(x-16,y-10,32,15,4);ctx.fill();ctx.fillStyle=c;ctx.fillText(s,x,y+2)})}
/* barre de la créature sauvage : dans le mur du bas, hors de la zone de jeu (les breloques du sac et les clés s'effacent pendant le combat) */
const wildBarOn=r=>!!(r&&r.wild&&!r.cleared);
function drawCapUI(r){const w=r.wild;if(!w)return;const d=sp(w.id),bw=500,bh=40,x=CX-bw/2,y=IY1+(WT-bh)/2,tc=TD[d.type].c,t=performance.now()/1000;
 ctx.fillStyle='rgba(10,6,16,.94)';rr(x,y,bw,bh,10);ctx.fill();ctx.strokeStyle=w.enr?'#ff6060':w.sh?`hsl(${(t*90)%360},85%,75%)`:tc+'aa';ctx.lineWidth=1.5;rr(x,y,bw,bh,10);ctx.stroke();
 drawMon(ctx,d,x+20,y+26,.55,{still:true,dir:'front',sh:w.sh,noShadow:true});
 const lx=x+40,tw=bw-40-50;ctx.textAlign='left';ctx.font=F(12,700);ctx.fillStyle=w.sh?'#fff6c8':'#fff';const wn=(w.sh?'✦ ':'')+d.name;ctx.fillText(wn,lx,y+14);let nx=lx+ctx.measureText(wn).width+7;
 ctx.font=F(11,700);ctx.fillStyle=lvCol(w.lvl);ctx.fillText(`Nv ${w.lvl}`,nx,y+14);nx+=ctx.measureText(`Nv ${w.lvl}`).width+7;ctx.fillStyle=w.enr?'#ff6060':TIERS[d.tier].c;ctx.fillText(w.enr?'ENRAGÉ':TIERS[d.tier].n,nx,y+14);
 ctx.textAlign='right';ctx.font=F(11,600);ctx.fillStyle='#b3a6c6';ctx.fillText(G.sel==='rapide'&&r.el<8?`${BALLS[G.sel].n} ${Math.round(chance(w,G.sel)*100)} % · bonus ${Math.ceil(8-r.el)} s`:`${BALLS[G.sel].n} : ${Math.round(chance(w,G.sel)*100)} % · ×${G.balls[G.sel]}`,lx+tw,y+14);
 const by=y+21,bh2=11,p=Math.max(0,w.hp/w.max);ctx.fillStyle='#000';rr(lx,by,tw,bh2,4);ctx.fill();ctx.fillStyle='rgba(90,220,120,.3)';rr(lx,by,tw*.25,bh2,4);ctx.fill();
 ctx.fillStyle=p<=.25?'#5adc78':p<.5?'#f2c14e':'#e0524a';rr(lx,by,Math.max(0,tw*p),bh2,4);ctx.fill();ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(lx+2,by+2,Math.max(0,tw*p-4),3);
 ctx.strokeStyle=p<=.25?`rgba(90,220,120,${.6+.4*Math.sin(t*8)})`:'#5adc78';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lx+tw*.25,by-2);ctx.lineTo(lx+tw*.25,by+bh2+2);ctx.stroke();
 const tx=x+bw-24,ty=y+bh/2,tt=Math.max(0,r.timer);ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(tx,ty,17,0,7);ctx.fill();ctx.strokeStyle='#2c2140';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(tx,ty,14,0,7);ctx.stroke();
 ctx.strokeStyle=tt<8?'#ff5050':'#f2c14e';ctx.beginPath();ctx.arc(tx,ty,14,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,tt/capTime()));ctx.stroke();ctx.fillStyle=tt<8?'#ff8080':'#fff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(Math.ceil(tt),tx,ty+4)}
function drawPlay(){const r=R(),t=performance.now()/1000;
 drawRoom(r);drawSpecial(r,t);drawGift(r,t);
 drawGrass(r,t);drawFires(r,t);
 for(const p of r.pick){const b=Math.sin(t*4+p.x)*2;if(p.k==='chest'){drawChest(p,t);continue}if(p.k==='bomb'){drawBomb(p.x,p.y+b*.5,1.25,false);continue}if(p.k==='pkey'){glowAt(p.x,p.y+b,16,'220,230,255',.35);drawPKey(p.x,p.y+b,1.5);continue}if(p.k==='candy'){glowAt(p.x,p.y+b,22,'255,214,245',.45);drawCandy(p.x,p.y+b,1.5);if(dist(p.x,p.y,P.x,P.y)<70){ctx.font=F(11,700);ctx.textAlign='center';ctx.fillStyle='#ffd6f5';ctx.fillText('Super Bonbon',p.x,p.y-18)}continue}if(p.k==='vit'){if(p.v==null)p.v=rollVit();drawVit(p.x,p.y+b,1.5,p.v,-.6+Math.sin(t*2+p.x)*.15);if(dist(p.x,p.y,P.x,P.y)<60){ctx.font=F(11,700);ctx.textAlign='center';ctx.fillStyle='#ffd6f5';ctx.fillText(vitName(p.v),p.x,p.y-16)}continue}if(p.k==='key'){const D=BOSSES[p.id];ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(p.x,p.y+14,10,3.5,0,0,7);ctx.fill();glowAt(p.x,p.y-6+b,34,'255,224,102',.45+.15*Math.sin(t*5));drawKey(p.x,p.y-6+b,1.8,D?D.c:'#f2c14e',t*2.2);ctx.font=F(12,700);ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.fillText('Clé de '+(D?D.n.split(' ')[0]:'boss'),p.x,p.y-40+b);continue}if(p.k==='ct'){const A=cardGet(p.id);if(p.ped){ctx.fillStyle='#3a2f48';rr(p.x-22,p.y+8,44,18,5);ctx.fill();ctx.fillStyle='#4a3d5c';rr(p.x-16,p.y+2,32,10,4);ctx.fill()}ctx.fillStyle=`rgba(155,231,255,${.16+.1*Math.sin(t*4)})`;ctx.beginPath();ctx.arc(p.x,p.y-10+b,24,0,7);ctx.fill();ctx.save();ctx.translate(p.x,p.y-10+b);ctx.rotate(t*1.5);drawCT(p.id,0,0,1.5);ctx.restore();ctx.font=F(12,600);ctx.textAlign='center';ctx.fillStyle='#9be7ff';ctx.fillText('CT : '+A.n,p.x,p.y-42+b);ctx.fillStyle=TD[A.ty].c;ctx.font=F(11,600);ctx.fillText(TD[A.ty].n+' · '+(A.pas?'passif':'capacité'),p.x,p.y-28+b);continue}if(p.k==='charm'){if(p.ped){ctx.fillStyle='#3a2f48';rr(p.x-22,p.y+8,44,18,5);ctx.fill();ctx.fillStyle='#4a3d5c';rr(p.x-16,p.y+2,32,10,4);ctx.fill()}ctx.fillStyle=`rgba(242,193,78,${.18+.1*Math.sin(t*4)})`;ctx.beginPath();ctx.arc(p.x,p.y-10+b,22,0,7);ctx.fill();drawCharm(p.id,p.x,p.y-10+b,1.4);ctx.font=F(12,600);ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.fillText(BRE[p.id][0],p.x,p.y-38+b);continue}const ground=p.k==='coin'||p.k==='coin5'||p.k==='heart'||p.k==='miniheart'||p.k==='ball'||p.k==='superball';let hop=0;
 if(ground){const u=p.t0?(performance.now()-p.t0)/1000:9;hop=u<.42?-Math.sin(u/.42*Math.PI)*16:u<.62?-Math.sin((u-.42)/.2*Math.PI)*4:0;const sw=hop<0?Math.max(.5,1+hop/30):1;ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(p.x,p.y+(p.k==='coin5'?10:8),(p.k==='coin5'?9:7)*sw,2.6*sw,0,0,7);ctx.fill()}
 if(p.k==='coin'||p.k==='coin5'){const R0=p.k==='coin5'?10:7,y=p.y+hop;coin(p.x,y,R0,p.k==='coin5');const ph=(t*.55+p.x*.013)%1;if(ph<.22){const q=ph/.22;ctx.save();ctx.beginPath();ctx.arc(p.x,y,R0-1,0,7);ctx.clip();ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();const gx=p.x-R0*1.6+q*R0*3.2;ctx.moveTo(gx,y-R0);ctx.lineTo(gx+4,y-R0);ctx.lineTo(gx-2,y+R0);ctx.lineTo(gx-6,y+R0);ctx.closePath();ctx.fill();ctx.restore()}
  if(ph>.2&&ph<.34){const k=1-Math.abs(ph-.27)/.07,sx=p.x+R0*.55,sy=y-R0*.6;ctx.fillStyle=`rgba(255,255,255,${k})`;ctx.fillRect(sx-.5,sy-3*k,1.5,6*k);ctx.fillRect(sx-3*k,sy-.5,6*k,1.5)}}
 else if(p.k==='ball'||p.k==='superball')drawBall(p.x,p.y+hop,9,p.k==='ball'?'basic':'super',t*2.4+p.x*.05);else if(p.k==='tir'){ctx.fillStyle=`rgba(255,159,104,${.25+.15*Math.sin(t*5)})`;ctx.beginPath();ctx.arc(p.x,p.y+b,18,0,7);ctx.fill();ctx.fillStyle='#ff9f68';ctx.beginPath();ctx.arc(p.x,p.y+b,10,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(p.x-5,p.y+b-5);ctx.lineTo(p.x+6,p.y+b);ctx.lineTo(p.x-5,p.y+b+5);ctx.closePath();ctx.fill();ctx.font=F(11,700);ctx.textAlign='center';ctx.fillStyle='#ff9f68';ctx.fillText('Tir modifié',p.x,p.y+b-22)}else{const ph=(t+p.x*.01)%1.3,beat=Math.max(0,Math.sin(Math.min(ph,.18)/.18*Math.PI))*.16+Math.max(0,ph>.24&&ph<.4?Math.sin((ph-.24)/.16*Math.PI):0)*.1;if(beat>.05){ctx.globalAlpha=Math.min(1,beat*3);const hs=p.k==='miniheart'?6:9;heart(p.x,p.y+hop,hs*(1+beat*2.2),'rgba(255,120,150,.35)');ctx.globalAlpha=1}const hs=p.k==='miniheart'?6:9;heart(p.x,p.y+hop,hs*(1+beat),'#ff4d6a');if(p.k==='miniheart'){ctx.fillStyle='#5ccf63';ctx.beginPath();ctx.ellipse(p.x+4,p.y+hop-7,3.5,1.6,-.6,0,7);ctx.fill()}}}
 for(const it of r.items){const bob=Math.sin(t*3+it.x)*2,rare=it.k==='charm'||it.k==='ct';
  if(it.k==='charm')drawCharm(it.id,it.x,it.y-4+bob,1.3);else if(it.k==='ct'){ctx.save();ctx.translate(it.x,it.y-4+bob);ctx.rotate(t*1.2);drawCT(it.id,0,0,1.3);ctx.restore()}else if(it.k==='vit')drawVit(it.x,it.y-4+bob,2,it.v);else itemIcon(it.k,it.x,it.y-4+bob);
  ctx.textAlign='center';ctx.font=F(13,600);const A=it.k==='ct'?cardGet(it.id):null;const nm=it.k==='charm'?BRE[it.id][0]:it.k==='ct'?'CT : '+A.n:it.k==='vit'?vitName(it.v):ITEMN[it.k];ctx.fillStyle=it.k==='charm'?'#f2c14e':it.k==='ct'?'#9be7ff':'#fff';ctx.fillText(nm,it.x,it.y-26);
  ctx.fillStyle='#ffd84a';ctx.font=F(12,700);ctx.fillText(price(it)+' pièces',it.x,it.y+25);
  if(rare){const ds=it.k==='charm'?BRE[it.id][1]:`${TD[A.ty].n} · ${A.pas?'passif':'capacité'} — ${A.desc}`;ctx.font=F(11);ctx.fillStyle='#c8bcd8';const words=ds.split(' ');let l1='',l2='';for(const w of words){if(!l2&&ctx.measureText(l1+w+' ').width<190)l1+=w+' ';else l2+=w+' '}if(ctx.measureText(l2).width>190){while(l2.length&&ctx.measureText(l2+'…').width>190)l2=l2.slice(0,-1);l2+='…'}ctx.fillText(l1.trim(),it.x,it.y+44);if(l2)ctx.fillText(l2.trim(),it.x,it.y+58)}}
 for(const h of G.haz)drawHazard(h,t);
 r.enemies.filter(e=>!e.fly).forEach(drawEnemy);
 const w=r.wild;if(w&&!r.cap){const a=Math.atan2(P.y-w.y,P.x-w.x);if(sp(w.id).tier==='legend'){ctx.strokeStyle=`rgba(242,193,78,${.4+.3*Math.sin(t*5)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(w.x,w.y,34,0,7);ctx.stroke()}markSeen(w.id);drawMon(ctx,sp(w.id),w.x,w.y,1.45*SPR_K,{sh:w.sh,flash:w.flash>0,lx:Math.cos(a),ly:Math.sin(a),angry:w.enr,ent:w});statusTags(w);if(w.sh)shinySparkle(w.x,w.y,1.4*SPR_K,performance.now()/1000)}
 if(r.cap){const c=r.cap;drawBall(c.x,c.y+6,12,c.k,c.wob>0?Math.sin(c.wob*30)*.5:0);for(let i=0;i<3;i++){ctx.fillStyle=i<c.sh?'#ffe27a':'rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(c.x-14+i*14,c.y-22,4,0,7);ctx.fill()}}
 G.team.forEach((f,i)=>{if(i!==G.act&&!f.ko)drawMon(ctx,sp(f.id),f.fx,f.fy,.72*SPR_K,{sh:f.shiny,lx:P.ax,ly:P.ay,ent:f})});
 ctx.strokeStyle='rgba(242,193,78,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y+17,17,6,0,0,7);ctx.stroke();
 if(PS().roomShield&&!G.roomShieldUsed&&r.enemies&&r.enemies.length&&!r.cleared){const pu=.5+.5*Math.sin(t*3);ctx.save();ctx.strokeStyle=`rgba(185,168,255,${.35+.25*pu})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-6,P.r+12+pu*2,0,7);ctx.stroke();ctx.fillStyle=`rgba(185,168,255,${.06+.04*pu})`;ctx.fill();ctx.restore()}
 if(!(P.inv>0&&Math.floor(t*18)%2)&&!(G.desc&&G.desc.hideP))drawMon(ctx,sp(act().id),P.x,P.y,1.1*SPR_K,{sh:act().shiny,lx:P.ax,ly:P.ay,ent:P});
 {const fight=(r.enemies&&r.enemies.some(e=>e.hp>0))||G.eb.length||(r.wild&&!r.cleared);G.hbA=clamp((G.hbA||0)+(fight?.06:-.06),0,1);if(G.hbA>0){const a=G.hbA,pu=.5+.5*Math.sin(t*5);ctx.save();ctx.strokeStyle=`rgba(255,255,255,${.38*a})`;ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.lineDashOffset=-t*12;ctx.beginPath();ctx.arc(P.x,P.y,P.r,0,7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=`rgba(255,80,110,${(.75+.25*pu)*a})`;ctx.strokeStyle=`rgba(255,255,255,${.9*a})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(P.x,P.y,3,0,7);ctx.fill();ctx.stroke();ctx.restore()}}
 if(G.hold){const by=P.y-38+Math.sin(t*6)*3;ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,by,15,0,7);ctx.stroke();drawBall(P.x,by,10,G.sel,Math.sin(t*4)*.3)}
 r.enemies.filter(e=>e.fly).forEach(drawEnemy);
 drawAbilityFx(t);
 if(r.type==='boss'||r.type==='final')drawBossBar(r);if(!wildBarOn(r))drawKeysHud(t);drawEggHud(t);
 {const h=act().held,cs=G.charms||[];let tip=null;const y=IY1+WT/2+1;
  if(h){const x=IX0+16;ctx.fillStyle='rgba(242,193,78,.18)';ctx.beginPath();ctx.arc(x,y+1,15,0,7);ctx.fill();drawCharm(h,x,y+2,1.05);if(Math.abs(mouse.x-x)<14&&Math.abs(mouse.y-y)<15)tip=[h,x,y]}
  if(h||cs.length){ctx.font=F(11,600);ctx.textAlign='right';ctx.fillStyle=h?'#f2c14e':'#5d5470';ctx.fillText(h?'Tenue':'Aucune',IX0-2,y+5)}
  ctx.globalAlpha=wildBarOn(r)?0:.55;if(!wildBarOn(r))cs.forEach((k,i)=>{const j=i<8?i:i+6,x=IX0+66+j*24;drawCharm(k,x,y+2,.75);if(Math.abs(mouse.x-x)<11&&Math.abs(mouse.y-y)<13)tip=[k,x,y]});ctx.globalAlpha=1;
  if(cs.length){ctx.font=F(10,600);ctx.textAlign='left';ctx.fillStyle='#7d7290';ctx.fillText('sac',IX0+34,y+4)}
  G.tip=tip}
 drawKeyFx();drawHatch();drawBombs(t);
 for(const a of G.arcs||[]){ctx.globalAlpha=a.l/.18;ctx.strokeStyle='#fff8c0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a.x1,a.y1);for(let k=1;k<5;k++)ctx.lineTo(a.x1+(a.x2-a.x1)*k/5+rnd(-8,8),a.y1+(a.y2-a.y1)*k/5+rnd(-8,8));ctx.lineTo(a.x2,a.y2);ctx.stroke();ctx.strokeStyle=a.c;ctx.lineWidth=1.5;ctx.stroke();ctx.globalAlpha=1}
 for(const b of G.pb)drawPShot(b,t);
 for(const b of G.eb)drawEShot(b,t);
 for(const L of G.lobs){const p=L.t/L.d,x=L.x0+(L.tx-L.x0)*p,y=L.y0+(L.ty-L.y0)*p-Math.sin(p*Math.PI)*70;ctx.fillStyle=`rgba(120,40,170,${.15+.25*p})`;ctx.beginPath();ctx.ellipse(L.tx,L.ty,22*p,12*p,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(200,140,255,${.5*p})`;ctx.lineWidth=1.5;ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(L.tx,L.ty,22,12,0,0,7);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,L.y0+(L.ty-L.y0)*p+6,6,2.5,0,0,7);ctx.fill();glowAt(x,y,14,'176,90,216',.5);const g=ctx.createRadialGradient(x-2,y-3,1,x,y,8);g.addColorStop(0,'#f0d0ff');g.addColorStop(.5,'#b05ad8');g.addColorStop(1,'#5a1c80');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill()}
 drawStrikes(t);
 for(const g of G.rings){const col=g.ty==='sol'?'200,160,96':'255,224,102',fade=1-g.R/g.max;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${col},${.25*fade+.1})`;ctx.lineWidth=12;ctx.beginPath();for(let k=0;k<=48;k++){const an=k/48*Math.PI*2,rr=g.R+Math.sin(an*7+t*20)*2.5;ctx.lineTo(g.x+Math.cos(an)*rr,g.y+Math.sin(an)*rr)}ctx.stroke();ctx.strokeStyle=`rgba(${col},${.9*fade+.1})`;ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.8*fade})`;ctx.lineWidth=1.5;ctx.stroke();ctx.restore()}
 for(const b of G.proj)drawBall(b.x,b.y,10,b.k,b.rot);
 for(const p of G.parts){ctx.globalAlpha=Math.min(1,p.l*2);ctx.fillStyle=p.c;ctx.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r)}ctx.globalAlpha=1;
 ctx.textAlign='center';for(const x of G.texts){ctx.globalAlpha=Math.min(1,x.l*2);ctx.font=F(15,700);ctx.fillStyle='#000';ctx.fillText(x.t,x.x+1,x.y+1);ctx.fillStyle=x.c;ctx.fillText(x.t,x.x,x.y)}ctx.globalAlpha=1;
 if(r.wild)drawCapUI(r);drawTestBadge();
 (R()&&R().type==='shop'?G.msgs.slice(-1):G.msgs).forEach((m,i,L)=>{const y=IY1-22-(L.length-1-i)*30;ctx.globalAlpha=Math.min(1,m.l*1.5);ctx.font=F(16,600);const tw=ctx.measureText(m.t).width;frame(CX-tw/2-16,y-21,tw+32,30,'#9be7ffaa',{r:9,lw:2,noRivets:true,top:'#251c38',bot:'#120d1a'});ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(m.t,CX,y)});ctx.globalAlpha=1}
function drawRoomMap(mx,my,mw,mh,cw,chh,gp,big){const c=R(),t=performance.now()/1000;ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
 const cmp=PS().compass,vis=r=>(!r.hidden||cmp)&&(r.visited||DIRS.some(([a,b])=>{const n=nbRaw(r,a,b);return n&&n.visited}));
 const rooms=Object.values(G.rooms).filter(vis);let ox=c.gx,oy=c.gy;
 if(big&&rooms.length){const xs=rooms.map(r=>r.gx),ys=rooms.map(r=>r.gy),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);ox=(x0+x1)/2;oy=(y0+y1)/2;const k=Math.min(1,(mw-20)/((x1-x0+1)*(cw+gp)),(mh-20)/((y1-y0+1)*(chh+gp)));cw*=k;chh*=k;gp*=k}
 const pos=r=>[mx+mw/2+(r.gx-ox)*(cw+gp)-cw/2,my+mh/2+(r.gy-oy)*(chh+gp)-chh/2];
 // couloirs entre salles connues
 ctx.lineWidth=big?4:2;for(const r of rooms){if(!r.visited)continue;const[x,y]=pos(r);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const n=nb(r,a,b);if(!n)continue;if(n.visited&&(a<0||b<0))continue;ctx.strokeStyle=n.visited?'#6d6380':'rgba(155,231,255,.55)';ctx.beginPath();ctx.moveTo(x+cw/2+a*cw/2,y+chh/2+b*chh/2);ctx.lineTo(x+cw/2+a*(cw/2+gp),y+chh/2+b*(chh/2+gp));ctx.stroke()}}
 for(const r of rooms){const[rx,ry]=pos(r),cur=r===c,rad=big?6:3;
  if(cur){ctx.fillStyle='#ffffff';rr(rx,ry,cw,chh,rad);ctx.fill();ctx.strokeStyle='#f2c14e';ctx.lineWidth=big?3:2;rr(rx-1,ry-1,cw+2,chh+2,rad);ctx.stroke()}
  else if(r.visited){ctx.fillStyle='#5c5272';rr(rx,ry,cw,chh,rad);ctx.fill();ctx.strokeStyle='#8a7da0';ctx.lineWidth=1;rr(rx,ry,cw,chh,rad);ctx.stroke()}
  else{const pu=.55+.45*Math.sin(t*3);ctx.fillStyle='rgba(60,50,95,.9)';rr(rx,ry,cw,chh,rad);ctx.fill();ctx.setLineDash(big?[6,4]:[3,2]);ctx.strokeStyle=`rgba(155,231,255,${.5+.4*pu})`;ctx.lineWidth=big?2:1.3;rr(rx,ry,cw,chh,rad);ctx.stroke();ctx.setLineDash([]);
   if(!['capture','boss','tresor','shop','final','secret','prison','autel','pension','arene'].includes(r.type)){ctx.fillStyle=`rgba(155,231,255,${.6+.3*pu})`;ctx.font=F(big?18:10,700);ctx.textAlign='center';ctx.fillText('?',rx+cw/2,ry+chh/2+(big?6:4))}}
  const ix=rx+cw/2,iy=ry+chh/2,sz=big?2.2:1,dim=r.cleared&&r.type!=='shop'?.5:1;ctx.globalAlpha=dim;
  if(r.type==='capture'){drawBall(ix,iy,4.5*sz,BK[0],0)}
  if(r.type==='boss'||r.type==='final'){ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.arc(ix,iy-1*sz,4*sz,0,7);ctx.fill();ctx.fillRect(ix-2.4*sz,iy+2*sz,4.8*sz,2.6*sz);ctx.fillStyle='#c0303a';ctx.beginPath();ctx.arc(ix-1.5*sz,iy-1*sz,1.2*sz,0,7);ctx.arc(ix+1.5*sz,iy-1*sz,1.2*sz,0,7);ctx.fill()}
  if(r.type==='tresor'){ctx.fillStyle='#f2c14e';ctx.font=F(big?24:12,700);ctx.textAlign='center';ctx.fillText('★',ix,iy+(big?8:4))}
  if(r.type==='shop'){ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(ix,iy,4.2*sz,0,7);ctx.fill();ctx.fillStyle='#8a5a10';ctx.font=F(big?13:7,700);ctx.textAlign='center';ctx.fillText('$',ix,iy+(big?4.5:2.5))}
  mapIcon(r,ix,iy,sz,big);
  if(r.type==='start'&&big){ctx.fillStyle=cur?'#5a4a78':'#9be7ff';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('départ',ix,iy+4)}
  ctx.globalAlpha=1;
  if(G.trap&&G.trap.k===r.gx+','+r.gy){ctx.fillStyle='#000';rr(ix-4*sz,iy-3*sz,8*sz,6*sz,2);ctx.fill();ctx.strokeStyle='#9be7ff';ctx.lineWidth=1;rr(ix-4*sz,iy-3*sz,8*sz,6*sz,2);ctx.stroke()}
  if(cur&&big){ctx.fillStyle=TD[sp(act().id).type].c;ctx.beginPath();ctx.arc(rx+cw-10,ry+10,5,0,7);ctx.fill()}}
 ctx.restore()}
function drawBigMap(){ctx.fillStyle='rgba(6,4,10,.86)';ctx.fillRect(0,0,W,H);const mx=60,my=70,mw=W-120,mh=H-160;ctx.fillStyle='rgba(28,21,40,.9)';rr(mx,my,mw,mh,16);ctx.fill();ctx.strokeStyle='#33284a';ctx.lineWidth=1.5;rr(mx,my,mw,mh,16);ctx.stroke();
 ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.font=F(28,700);ctx.fillText(`Carte · Couche ${G.floor}`,CX,50);
 drawRoomMap(mx+10,my+10,mw-20,mh-20,88,54,20,true);
 const vis=Object.values(G.rooms).filter(r=>!r.hidden),left=vis.filter(r=>!r.visited).length;
 const items=[['#ffffff','Salle actuelle'],['#5c5272','Visitée'],['?','Pas encore visitée'],['★','Trésor'],['$','Boutique'],['ball','Capture'],['skull','Boss']];
 ctx.font=F(13,600);let tw=0;for(const[,l]of items)tw+=50+ctx.measureText(l).width;let x=CX-tw/2+11;const y=H-46;ctx.font=F(13,600);ctx.textAlign='left';
 for(const[k,l]of items){if(k==='?'){ctx.setLineDash([4,3]);ctx.strokeStyle='#9be7ff';ctx.lineWidth=1.5;rr(x,y-12,22,16,3);ctx.stroke();ctx.setLineDash([])}else if(k==='★'){ctx.fillStyle='#f2c14e';ctx.font=F(16,700);ctx.fillText('★',x+4,y+3)}else if(k==='$'){ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(x+11,y-4,7,0,7);ctx.fill()}else if(k==='ball'){drawBall(x+11,y-4,7,BK[0],0)}else if(k==='skull'){ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.arc(x+11,y-5,6,0,7);ctx.fill()}else{ctx.fillStyle=k;rr(x,y-12,22,16,3);ctx.fill()}
  ctx.font=F(13,600);ctx.fillStyle='#d8cde8';ctx.fillText(l,x+28,y+1);x+=28+ctx.measureText(l).width+22}
 ctx.textAlign='center';ctx.fillStyle='#8a7da0';ctx.fillText(`${left} salle${left>1?'s':''} pas encore visitée${left>1?'s':''} · relâche Tab pour fermer`,CX,H-18)}
function drawHUD(){ctx.fillStyle='#0c0912';ctx.fillRect(0,0,W,TOP);ctx.fillStyle='#33284a';ctx.fillRect(0,TOP-2,W,2);
 for(let i=0;i<4;i++){const m=G.team[i],x=10+i*80,y=8;
  if(!m){ctx.strokeStyle='#33284a';ctx.setLineDash([5,4]);ctx.lineWidth=2;rr(x,y,72,68,8);ctx.stroke();ctx.setLineDash([]);continue}
  const a=i===G.act,d=sp(m.id),tc=TD[d.type].c,gr=ctx.createLinearGradient(0,y,0,y+68);gr.addColorStop(0,tc+'66');gr.addColorStop(.6,a?'#2c2140':'#1a1424');ctx.fillStyle=gr;rr(x,y,72,68,8);ctx.fill();
  ctx.strokeStyle=a?'#f2c14e':tc+'88';ctx.lineWidth=a?2.5:1.5;rr(x,y,72,68,8);ctx.stroke();
  ctx.globalAlpha=m.ko?.3:1;drawMon(ctx,d,x+36,y+29,.82,{still:true,sh:m.shiny});if(m.shiny){ctx.fillStyle='#fff6c8';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('✦',x+62,y+48)}ctx.globalAlpha=1;
  ctx.font=F(11,700);ctx.textAlign='left';ctx.fillStyle='#d8cde8';ctx.fillText(i+1,x+5,y+13);
  {const t=`Nv ${m.lvl}`;ctx.font=F(12,700);const w=ctx.measureText(t).width+10;ctx.fillStyle='rgba(12,9,18,.85)';rr(x+69-w,y+3,w,15,7);ctx.fill();ctx.fillStyle='#9be7ff';ctx.textAlign='center';ctx.fillText(t,x+69-w/2,y+14)}
  {const ks=[d.type,d.type2].filter(Boolean);ctx.font=F(10,700);const ws=ks.map(k=>ctx.measureText(TD[k].n.slice(0,3)).width+8),tw=ws.reduce((p,q)=>p+q,0)+(ks.length-1)*3;let bx=x+36-tw/2;ks.forEach((k,j)=>{ctx.fillStyle=TD[k].c;rr(bx,y+41,ws[j],12,5);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='center';ctx.fillText(TD[k].n.slice(0,3),bx+ws[j]/2,y+50);bx+=ws[j]+3})}
  ctx.fillStyle='#000';ctx.fillRect(x+6,y+56,60,6);const p=m.hp/m.max;ctx.fillStyle=p>.5?'#5adc78':p>.25?'#f2c14e':'#ff5050';ctx.fillRect(x+6,y+56,60*p,6);
  ctx.fillStyle='#000';ctx.fillRect(x+6,y+63,60,3);ctx.fillStyle=xpFull(m)?'#f2c14e':'#9be7ff';ctx.fillRect(x+6,y+63,60*Math.min(1,m.xp/xpNeed(m.lvl)),3);
  if(m.held)drawCharm(m.held,x+11,y+34,.55);
  if(m.ko){ctx.fillStyle='#ff6060';ctx.font=F(14,700);ctx.textAlign='center';ctx.fillText('K.O.',x+36,y+36)}
  if(m.offers&&m.offers.length){ctx.fillStyle='#9be7ff';ctx.beginPath();ctx.arc(x+10,y+30,9,0,7);ctx.fill();ctx.fillStyle='#1b1422';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText('★',x+10,y+34)}
  if(m.pts>0){ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(x+62,y+30,9,0,7);ctx.fill();ctx.fillStyle='#1b1422';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('+'+m.pts,x+62,y+34)}}
 const x=340;ctx.textAlign='left';ctx.fillStyle='#f2c14e';ctx.font=F(18,700);ctx.fillText(`Couche ${G.floor}`,x,28);const lw=ctx.measureText(`Couche ${G.floor}`).width;
 coin(x+lw+18,22,8);ctx.fillStyle='#fff';ctx.font=F(18,600);ctx.fillText(G.coins,x+lw+32,28);
 {const m=act();for(let k=0;k<2;k++){const bx=x+168+k*124,by=9,bw=118,bh=28,id=m.ab[k],A=id&&abGet(id),rc=isHealAb(A)&&m.rcd?m.rcd[k]||0:0,cd=rc?0:m.cds[k]||0;ctx.fillStyle='#1a1424';rr(bx,by,bw,bh,7);ctx.fill();
  if(A){ctx.fillStyle=TD[A.ty].c;rr(bx,by,5,bh,3);ctx.fill()}ctx.strokeStyle=A&&cd<=0?TD[A.ty].c:'#33284a';ctx.lineWidth=1.5;rr(bx,by,bw,bh,7);ctx.stroke();
  ctx.fillStyle='#0c0912';rr(bx+9,by+5,18,18,4);ctx.fill();ctx.fillStyle='#9be7ff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(k?'E':'A',bx+18,by+19);
  ctx.textAlign='left';ctx.font=F(12,600);ctx.fillStyle=A?'#fff':'#6d6380';let nm=A?A.n:'—';while(ctx.measureText(nm).width>bw-40&&nm.length>3)nm=nm.slice(0,-2)+'…';if(rc>0){ctx.fillStyle='#2c2140';rr(bx+30,by+5,(bw-36),bh-10,4);ctx.fill();const hr=healRooms(m,A);ctx.fillStyle=TD[A.ty].c+'99';rr(bx+30,by+5,(bw-36)*(1-rc/hr),bh-10,4);ctx.fill();ctx.fillStyle='#fff';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText(`${rc} salle${rc>1?'s':''}`,bx+30+(bw-36)/2,by+19);ctx.textAlign='left'}else if(!(A&&cd>0))ctx.fillText(nm,bx+32,by+19);
  else{ctx.fillStyle='#2c2140';rr(bx+30,by+5,(bw-36),bh-10,4);ctx.fill();ctx.fillStyle=TD[A.ty].c+'99';rr(bx+30,by+5,(bw-36)*Math.max(0,1-cd/abCd(act(),A)),bh-10,4);ctx.fill();ctx.fillStyle='#fff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(Math.ceil(cd)+' s',bx+30+(bw-36)/2,by+19)}}ctx.textAlign='left'}
 BK.forEach((k,i)=>{const bx=x+i*96,by=52;if(G.sel===k){ctx.strokeStyle='#f2c14e';ctx.lineWidth=2;rr(bx-14,by-14,92,28,7);ctx.stroke()}drawBall(bx,by,9,k);ctx.fillStyle='#fff';ctx.font=F(14,600);ctx.fillText(`${BALLS[k].n.replace(' Ball','')} ×${G.balls[k]}`,bx+14,by+5)});
 {const bx=x+290,by=52;drawBomb(bx,by,1.05,false);ctx.fillStyle='#fff';ctx.font=F(14,600);ctx.textAlign='left';ctx.fillText(`×${G.bombs||0}`,bx+12,by+5);drawPKey(bx+56,by,1.15);ctx.fillText(`×${G.pkeys||0}`,bx+68,by+5);
  const vx=bx+112,nv=(G.vits||[]).length;ctx.globalAlpha=nv?1:.35;drawVit(vx,by,1.05,nv?G.vits[nv-1]:0);ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.font=F(14,600);ctx.textAlign='left';ctx.fillText(`×${nv}`,vx+12,by+5)}
 ctx.fillStyle='#7d6f94';ctx.font=F(10);ctx.textAlign='left';ctx.fillText('C : changer de ball   ·   B : Baie Boum   ·   F : fiche et sac',x,78);
 const mx=772,my=6,mw=180,mh=72;ctx.fillStyle='#1a1424';rr(mx,my,mw,mh,8);ctx.fill();drawRoomMap(mx+2,my+17,mw-4,mh-19,20,12,4,false);{const fin=G.floor>=9,lb=fin?'Couche finale':`Couche ${G.floor} · ${BIO().n}`;ctx.fillStyle='#120d1a';rr(mx,my,mw,16,8);ctx.fill();ctx.fillStyle=fin?'#f2c14e':BIO().door;ctx.fillRect(mx+8,my+15,mw-16,1);ctx.font=F(10,700);ctx.textAlign='center';ctx.fillStyle=fin?'#f2c14e':'#e8dff5';let t=lb;while(ctx.measureText(t).width>mw-12&&t.length>4)t=t.slice(0,-2)+'…';ctx.fillText(t,mx+mw/2,my+12)}ctx.fillStyle='rgba(155,231,255,.55)';ctx.font=F(10,600);ctx.textAlign='right';ctx.fillText('Tab : carte',mx-8,my+mh-2);ctx.textAlign='left'}
function wrap(t,x,y,mw,lh){let line='',yy=y;for(const wd of t.split(' ')){const tst=line?line+' '+wd:wd;if(ctx.measureText(tst).width>mw&&line){ctx.fillText(line,x,yy);line=wd;yy+=lh}else line=tst}ctx.fillText(line,x,yy)}
function bg(){const g=ctx.createRadialGradient(CX,H/2,60,CX,H/2,600);g.addColorStop(0,'#2a2040');g.addColorStop(1,'#0c0912');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
const XSTART=[[25,'elec'],[74,'roche'],[147,'dragon'],[124,'glace'],[66,'combat'],[92,'spectre']];/* starters à débloquer (voir succes.js) */
const CARDS=[1,4,7].map((id,i)=>({id,x:130+i*250,y:186,w:200,h:228})),XCARDS=XSTART.map(([id,t],i)=>({id,t,x:CX-(6*148-8)/2+i*148,y:422,w:140,h:76,i})),SLR=n=>({x:CX-345+(n-1)*235,y:516,w:220,h:44});
function drawTitle(){for(const c of CARDS)markSeen(c.id);bg();ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.font=F(50,700);ctx.fillText('CAPTURE DONJON',CX,84);
 ctx.fillStyle='#d8cde8';ctx.font=F(16);ctx.fillText('La Team Croquette a envahi la grotte et corrompu ses créatures. Descends, couche après couche.',CX,116);ctx.fillStyle='#fff';ctx.font=F(18,600);ctx.fillText('Choisis ta créature de départ (touches 1 à 9 ou clic)',CX,160);
 CARDS.forEach((c,i)=>{const d=sp(c.id),hov=inR(mouse,c);ctx.fillStyle=hov?'#2f2445':'#1d1628';rr(c.x,c.y,c.w,c.h,14);ctx.fill();ctx.strokeStyle=hov?'#f2c14e':'#33284a';ctx.lineWidth=2;ctx.stroke();
  drawMon(ctx,d,c.x+c.w/2,c.y+70,2.2);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(21,700);ctx.fillText(d.name,c.x+c.w/2,c.y+138);ctx.fillStyle=TYPES[d.type].c;ctx.font=F(14,600);ctx.fillText(tname(d)+`  ·  ${d.st.hp} PV`,c.x+c.w/2,c.y+160);
  ctx.fillStyle='#b3a6c6';ctx.font=F(13);wrap(PLAY[d.type],c.x+c.w/2,c.y+182,c.w-30,17);ctx.fillStyle='#f2c14e';ctx.font=F(15,700);ctx.fillText(`[ ${i+1} ]`,c.x+c.w/2,c.y+c.h-12)});
 XCARDS.forEach(c=>{const d=sp(c.id),lk=isLockedU('starter',c.id),hov=!lk&&inR(mouse,c),A=achOf('starter',c.id);ctx.fillStyle=lk?'#120e1a':hov?'#2f2445':'#1d1628';rr(c.x,c.y,c.w,c.h,10);ctx.fill();ctx.strokeStyle=lk?'#2a2138':hov?'#f2c14e':TD[d.type].c+'88';ctx.lineWidth=1.5;rr(c.x,c.y,c.w,c.h,10);ctx.stroke();
  if(lk){ctx.save();try{ctx.filter='brightness(0)'}catch(_){}ctx.globalAlpha=.55;drawMon(ctx,d,c.x+30,c.y+44,1.05,{still:true});ctx.restore();ctx.textAlign='left';ctx.fillStyle='#6d6380';ctx.font=F(12,700);ctx.fillText('🔒 ???',c.x+56,c.y+26);ctx.font=F(10.5);ctx.fillStyle='#5a4d70';let s=A?A.d:'';const L=[];let ln='';for(const w of s.split(' ')){const tt=ln?ln+' '+w:w;if(ctx.measureText(tt).width>c.w-62&&ln){L.push(ln);ln=w}else ln=tt}if(ln)L.push(ln);L.slice(0,3).forEach((l,k)=>ctx.fillText(l,c.x+56,c.y+42+k*12));return}
  drawMon(ctx,d,c.x+30,c.y+44,1.1,{still:!hov});ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(13,700);let nm=d.name;while(ctx.measureText(nm).width>c.w-64&&nm.length>3)nm=nm.slice(0,-2)+'…';ctx.fillText(nm,c.x+58,c.y+26);ctx.fillStyle=TD[d.type].c;ctx.font=F(11,600);ctx.fillText(`${TD[d.type].n} · ${d.st.hp} PV`,c.x+58,c.y+43);ctx.fillStyle='#f2c14e';ctx.font=F(12,700);ctx.fillText(`[ ${c.i+4} ]`,c.x+58,c.y+62)});
 drawDiffPick();ctx.fillStyle='#8a7da0';ctx.font=F(14);ctx.textAlign='center';ctx.fillText(`Sauvegarde ${Store.slot}   ·   Échap : retour   ·   B : bestiaire`,CX,606)}
const RC=i=>({x:40+i*180,y:250,w:160,h:200});
function drawRelease(){ctx.fillStyle='rgba(8,5,12,.88)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.font=F(30,700);ctx.fillText('Équipe pleine : qui relâcher ?',CX,170);
 ctx.fillStyle='#d8cde8';ctx.font=F(16);ctx.fillText('Touche 1 à 5 ou clic. La créature choisie quitte l\'équipe.',CX,205);
 [...G.team,G.pending].forEach((m,i)=>{const c=RC(i),nw=i===4,d=sp(m.id);ctx.fillStyle='#1d1628';rr(c.x,c.y,c.w,c.h,12);ctx.fill();ctx.strokeStyle=nw?'#f2c14e':'#33284a';ctx.lineWidth=2;ctx.stroke();
  drawMon(ctx,d,c.x+c.w/2,c.y+66,1.9,{sh:m.shiny});ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(18,700);ctx.fillText(d.name,c.x+c.w/2,c.y+124);ctx.fillStyle='#b3a6c6';ctx.font=F(14);ctx.fillText(`Nv ${m.lvl} · ${m.ko?'K.O.':Math.ceil(m.hp)+'/'+m.max+' PV'}`,c.x+c.w/2,c.y+146);
  ctx.fillStyle=nw?'#f2c14e':'#8a7da0';ctx.font=F(15,700);ctx.fillText(nw?`[ ${i+1} ] nouveau`:`[ ${i+1} ]`,c.x+c.w/2,c.y+182)})}
