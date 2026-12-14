/* Capture Donjon — jeu/habillage.js */
/* ================= habillage visuel : cadres, murs de pierre, entrées de galerie =================
   - frame() : cadre de « boîte de dialogue » façon jeu de monstres (bord coloré épais, liseré clair, coins rivetés)
   - murs : vraies pierres taillées, rendues en basse résolution (léger effet pixel), mises en cache par décor
   - ombre portée des murs sur le sol, et profondeur des entrées de galerie */
function shadeC(c,a){return typeof shade==='function'?shade(c,a):c}
function frame(x,y,w,h,acc,o={}){const r=o.r??12,a=acc||'#7a6a9a';
 ctx.save();
 ctx.fillStyle='rgba(0,0,0,.35)';rr(x+2,y+4,w,h,r);ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.top||'#2b2142');g.addColorStop(1,o.bot||'#15101f');ctx.fillStyle=g;rr(x,y,w,h,r);ctx.fill();
 ctx.strokeStyle=a;ctx.lineWidth=o.lw||3;rr(x+1,y+1,w-2,h-2,r);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=1.2;rr(x+5,y+5,w-10,h-10,Math.max(2,r-4));ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.05)';rr(x+5,y+5,w-10,Math.min(18,h/3),Math.max(2,r-4));ctx.fill();
 if(!o.noRivets&&w>60&&h>40){ctx.fillStyle=a;for(const[px,py]of[[x+7,y+7],[x+w-11,y+7],[x+7,y+h-11],[x+w-11,y+h-11]]){ctx.fillRect(px,py,4,4)}ctx.fillStyle='rgba(255,255,255,.55)';for(const[px,py]of[[x+7,y+7],[x+w-11,y+7],[x+7,y+h-11],[x+w-11,y+h-11]])ctx.fillRect(px,py,2,2)}
 ctx.restore()}
/* étiquette de titre posée sur le cadre */
function frameTag(x,y,txt,acc){ctx.save();ctx.font=F(12,700);const w=ctx.measureText(txt).width+22;ctx.fillStyle=acc;rr(x,y,w,20,6);ctx.fill();ctx.fillStyle='rgba(255,255,255,.28)';rr(x+2,y+2,w-4,6,4);ctx.fill();ctx.fillStyle='#160f20';ctx.textAlign='left';ctx.fillText(txt,x+11,y+14.5);ctx.restore();return w}

/* ---------- murs en pierres taillées (cache par décor) ---------- */
const wallCache=new Map();
function wallLayer(BI){const key=BI.n+':'+COLS+'x'+ROWS;let c=wallCache.get(key);if(c)return c;
 const S=.5;c=document.createElement('canvas');c.width=worldW()*S;c.height=worldH()*S;const g=c.getContext('2d');g.scale(S,S);
 const R=mulberry(key.length*7919+key.charCodeAt(0)*131),X0=IX0-WT,Y0=IY0-WT,X1=IX1+WT,Y1=IY1+WT,base=BI.wall,RK=BI.rock;
 g.fillStyle=shadeC(base,-.5);g.fillRect(X0,Y0,X1-X0,Y1-Y0);
 const inInner=(x,y,w,h)=>x+w>IX0+2&&x<IX1-2&&y+h>IY0+2&&y<IY1-2;
 const RH=15;for(let y=Y0,row=0;y<Y1;y+=RH,row++){let x=X0-(row%2?14:0)-R()*10;while(x<X1){const w=20+R()*26,h=RH;if(!inInner(x,y,w,h)){
   const v=(R()-.5)*.22,col=R()<.14?shadeC(RK[0],-.25):shadeC(base,.14+v);g.fillStyle=col;rr2(g,x+1.5,y+1.5,w-3,h-3,3);g.fill();
   g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+3,y+2,w-7,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+3,y+h-4,w-6,2.2);
   if(R()<.12){g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+w*.3,y+3);g.lineTo(x+w*.45,y+h*.55);g.lineTo(x+w*.38,y+h-4);g.stroke()}
   if(R()<.08){g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.arc(x+w*.6,y+h*.45,2.2,0,7);g.fill()}}
  x+=w}}
 // arête intérieure du mur (rebord éclairé)
 g.fillStyle='rgba(255,255,255,.07)';g.fillRect(IX0-4,IY1,IX1-IX0+8,3);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(IX0-4,IY0-5,IX1-IX0+8,5);g.fillRect(IX0-5,IY0-4,5,IY1-IY0+8);g.fillRect(IX1,IY0-4,5,IY1-IY0+8);
 // assombrir vers l'extérieur
 const vg=g.createRadialGradient(CX,(Y0+Y1)/2,Math.min(IX1-IX0,IY1-IY0)*.45,CX,(Y0+Y1)/2,(X1-X0)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(X0,Y0,X1-X0,Y1-Y0);
 wallCache.set(key,c);return c}
function rr2(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function drawStoneWalls(BI){const c=wallLayer(BI);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,0,0,worldW(),worldH());ctx.restore()}
/* ombre des murs sur le sol */
function drawFloorShade(){ctx.save();let g=ctx.createLinearGradient(0,IY0,0,IY0+34);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(IX0,IY0,IX1-IX0,34);
 g=ctx.createLinearGradient(IX0,0,IX0+20,0);g.addColorStop(0,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(IX0,IY0,20,IY1-IY0);
 g=ctx.createLinearGradient(IX1,0,IX1-20,0);g.addColorStop(0,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(IX1-20,IY0,20,IY1-IY0);
 g=ctx.createLinearGradient(0,IY1,0,IY1-14);g.addColorStop(0,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(IX0,IY1-14,IX1-IX0,14);ctx.restore()}

/* ---------- entrée de galerie : tunnel en profondeur + voussoirs taillés ---------- */
function drawTunnel(hw){const arch=(s,dy)=>{ctx.beginPath();ctx.moveTo(-hw*s,WT/2+2);ctx.lineTo(-hw*s,-2+dy);ctx.quadraticCurveTo(-hw*s,-WT/2*s-2+dy,0,-WT/2*s-2+dy);ctx.quadraticCurveTo(hw*s,-WT/2*s-2+dy,hw*s,-2+dy);ctx.lineTo(hw*s,WT/2+2);ctx.closePath()};
 ctx.fillStyle='#0d0a14';arch(1,0);ctx.fill();ctx.fillStyle='#07050b';arch(.78,4);ctx.fill();ctx.fillStyle='#030206';arch(.56,8);ctx.fill();
 // sol du couloir qui reçoit un peu de lumière
 const g=ctx.createLinearGradient(0,WT/2+2,0,-4);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-hw,WT/2+2);ctx.lineTo(-hw*.56,6);ctx.lineTo(hw*.56,6);ctx.lineTo(hw,WT/2+2);ctx.closePath();ctx.fill()}
function drawVoussoirs(hw,RK,R0){const N=9,bio=biomeOf(G.floor||1),acc=BIO().door,t=performance.now()/1000,
  pt=(a,rx,ry)=>[Math.cos(a)*rx,Math.sin(a)*ry*.92-1];
 /* contour d'une pierre : bords subdivisés et cabossés, coins ébréchés */
 const stone=(P,jit)=>{const out=[];for(let i=0;i<P.length;i++){const[x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length];out.push([x0+(R0()-.5)*jit,y0+(R0()-.5)*jit]);const n=2;for(let k=1;k<=n;k++){const u=k/(n+1);out.push([x0+(x1-x0)*u+(R0()-.5)*jit*1.4,y0+(y1-y0)*u+(R0()-.5)*jit*1.4])}}return out};
 const poly=(Q,dx,dy)=>{ctx.beginPath();Q.forEach(([x,y],i)=>i?ctx.lineTo(x+dx,y+dy):ctx.moveTo(x+dx,y+dy));ctx.closePath()};
 const paint=(Q,col,cx,cy,big)=>{ctx.fillStyle='rgba(0,0,0,.55)';poly(Q,1.5,2.5);ctx.fill();
  const g=ctx.createLinearGradient(cx-8,cy-8,cx+8,cy+8);g.addColorStop(0,shadeC(col,.18));g.addColorStop(1,shadeC(col,-.22));ctx.fillStyle=g;poly(Q,0,0);ctx.fill();
  ctx.save();poly(Q,0,0);ctx.clip();for(let k=0;k<5;k++){ctx.fillStyle=R0()<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.08)';ctx.fillRect(cx+(R0()-.5)*14,cy+(R0()-.5)*10,1.5,1.5)}
   if(R0()<.45){ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=.9;ctx.beginPath();const sx=cx+(R0()-.5)*8,sy=cy+(R0()-.5)*6;ctx.moveTo(sx,sy);ctx.lineTo(sx+(R0()-.5)*8,sy+(R0()-.5)*8);ctx.lineTo(sx+(R0()-.5)*10,sy+(R0()-.5)*10);ctx.stroke()}ctx.restore();
  ctx.strokeStyle='rgba(255,240,220,.16)';ctx.lineWidth=1;ctx.beginPath();Q.slice(0,Math.ceil(Q.length/2)).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=1.1;poly(Q,0,0);ctx.stroke()};
 /* voussoirs */
 for(let k=0;k<N;k++){const key=k===(N>>1),gap=.03,a0=Math.PI+k*Math.PI/N+gap,a1=Math.PI+(k+1)*Math.PI/N-gap,th=12+R0()*5+(key?6:0),ri=[hw+1,WT/2+1],ro=[hw+th,WT/2+th];
  const P=[pt(a0,ri[0],ri[1]),pt(a1,ri[0],ri[1]),pt(a1,ro[0],ro[1]),pt(a0,ro[0],ro[1])];
  if(key){const am=(a0+a1)/2;P[2]=pt(a1+.04,ro[0]+2,ro[1]+2);P[3]=pt(a0-.04,ro[0]+2,ro[1]+2)}
  const Q=stone(P,key?1.2:2.2),[cx,cy]=pt((a0+a1)/2,(ri[0]+ro[0])/2,(ri[1]+ro[1])/2),col=key?shadeC(RK[0],.22):shadeC(RK[0],(R0()-.5)*.3);paint(Q,col,cx,cy,key);
  if(key){/* rune gravée qui luit doucement, couleur du décor */const pu=.55+.45*Math.sin(t*2+hw);if(typeof glowAt==='function')glowAt(cx,cy+1,13,hexRgb(acc),.35*pu);ctx.save();ctx.translate(cx,cy+1);ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2.4;ctx.lineCap='round';const rune=()=>{ctx.beginPath();ctx.moveTo(0,-4.5);ctx.lineTo(0,4.5);ctx.moveTo(0,-1.5);ctx.lineTo(-3,-4);ctx.moveTo(0,-1.5);ctx.lineTo(3,-4);ctx.moveTo(-2.5,2.5);ctx.lineTo(2.5,2.5);ctx.stroke()};rune();ctx.strokeStyle=acc;ctx.globalAlpha=pu;ctx.lineWidth=1.2;ctx.shadowColor=acc;ctx.shadowBlur=6;rune();ctx.restore()}}
 /* piédroits : blocs inégaux empilés */
 for(const sx of[-1,1]){let y=-3;const hs=[9+R0()*4,8+R0()*4];hs.push(Math.max(6,WT/2+2-(-3+hs[0]+hs[1])+3));for(let k=0;k<3;k++){const h=hs[k],w=13+R0()*4+(k===2?2:0),x=sx>0?hw+1+R0()*1.5:-hw-1-w-R0()*1.5;const P=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],Q=stone(P,1.8);paint(Q,shadeC(RK[0],(R0()-.5)*.3-.05),x+w/2,y+h/2);y+=h+.5}}
 /* habillage selon le décor */
 const top=-WT/2-14;
 if(bio==='grotte'||bio==='mousse'){const n=bio==='mousse'?6:3;for(let k=0;k<n;k++){const a=Math.PI*1.12+R0()*Math.PI*.76,[x,y]=pt(a,hw+8+R0()*6,WT/2+8+R0()*6),L=4+R0()*(bio==='mousse'?14:7),sw=Math.sin(t*1.3+k)*1.2;
   ctx.strokeStyle=bio==='mousse'?'#3e7a34':'#5a4a3a';ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+sw,y+L*.5,x+sw*1.6,y+L);ctx.stroke();
   if(bio==='mousse'){ctx.fillStyle='#5aa848';for(let j=1;j<3;j++){ctx.beginPath();ctx.ellipse(x+sw*j*.6+(j%2?2:-2),y+L*j/3,2.2,1.2,j%2?.6:-.6,0,7);ctx.fill()}ctx.fillStyle='rgba(90,168,72,.55)';ctx.beginPath();ctx.ellipse(x,y-1,4,2.2,0,0,7);ctx.fill()}}}
 if(bio==='cristal'){for(let k=0;k<4;k++){const a=Math.PI*1.08+R0()*Math.PI*.84,[x,y]=pt(a,hw+12+R0()*5,WT/2+12+R0()*5),h=5+R0()*6,rot=(a-Math.PI*1.5)*.9;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const g=ctx.createLinearGradient(-2,-h,2,0);g.addColorStop(0,'#e8f8ff');g.addColorStop(1,'#4a8ac8');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(2.4,-h*.35);ctx.lineTo(1.6,1);ctx.lineTo(-1.6,1);ctx.lineTo(-2.4,-h*.35);ctx.closePath();ctx.fill();ctx.globalAlpha=.4+.3*Math.sin(t*3+k);ctx.fillStyle='#fff';ctx.fillRect(-.5,-h*.8,1,h*.5);ctx.restore()}}
 if(bio==='volcan'){ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const a=Math.PI*1.15+R0()*Math.PI*.7,[x,y]=pt(a,hw+7,WT/2+7),pu=.5+.5*Math.sin(t*2.5+k*2);ctx.strokeStyle=`rgba(255,${110+60*pu|0},40,${.55+.35*pu})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(R0()-.5)*8,y-4-R0()*4);ctx.lineTo(x+(R0()-.5)*10,y-8-R0()*4);ctx.stroke()}ctx.restore()}
 if(bio==='base'){for(const sx of[-1,1]){const x=sx*(hw+9);ctx.fillStyle='#3a3a44';ctx.fillRect(x-8,6,16,3.5);ctx.fillStyle='#8a8a98';for(const ox of[-5,5]){ctx.beginPath();ctx.arc(x+ox,7.7,1.2,0,7);ctx.fill()}}
  ctx.fillStyle='#b07a3c';ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(-4,top+2);ctx.lineTo(4,top+2);ctx.lineTo(4,top+10);ctx.lineTo(0,top+13);ctx.lineTo(-4,top+10);ctx.closePath();ctx.fill();ctx.globalAlpha=1}
 /* éboulis au pied */
 for(const sx of[-1,1])for(let k=0;k<3;k++){const x=sx*(hw+6+R0()*14),y=WT/2-2+R0()*3,r=1.6+R0()*2.4;ctx.fillStyle=RK[1];ctx.beginPath();ctx.ellipse(x+.6,y+1,r,r*.75,0,0,7);ctx.fill();ctx.fillStyle=shadeC(RK[0],(R0()-.5)*.3);ctx.beginPath();ctx.ellipse(x,y,r,r*.75,R0(),0,7);ctx.fill()}}

/* ---------- bouclier frontal des créatures Acier : ne protège que la face, tourne lentement avec elles ---------- */
const STEEL_ARC=.85,STEEL_TURN=1.1;
function drawSteelShield(e,fy){if(!Number.isFinite(e.face))e.face=Math.atan2(P.y-e.y,P.x-e.x)||0;if(!Number.isFinite(e.x+e.y+e.r))return;const x=e.x,y=e.y+fy,r0=e.r+3,r1=e.r+11,a0=e.face-STEEL_ARC,a1=e.face+STEEL_ARC,gl=e.shT?Math.max(0,1-(performance.now()-e.shT)/220):0,hot=e.atk==='acier';
 ctx.save();ctx.beginPath();ctx.arc(x,y,r1,a0,a1);ctx.arc(x,y,r0,a1,a0,true);ctx.closePath();
 const g=ctx.createLinearGradient(x+Math.cos(e.face-1.2)*r1,y+Math.sin(e.face-1.2)*r1,x+Math.cos(e.face+1.2)*r1,y+Math.sin(e.face+1.2)*r1);g.addColorStop(0,'#6f7a8a');g.addColorStop(.45,hot?'#ffffff':'#e6ecf4');g.addColorStop(1,'#596272');
 ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#363c48';ctx.lineWidth=1.6;ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,r1-1.5,a0+.08,a1-.08);ctx.stroke();
 ctx.fillStyle='#363c48';for(const k of[-.55,0,.55]){const a=e.face+k*STEEL_ARC,rr=(r0+r1)/2;ctx.beginPath();ctx.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,1.6,0,7);ctx.fill()}
 if(gl>0){ctx.globalAlpha=gl;ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r1+2,a0,a1);ctx.stroke()}
 ctx.restore()}
