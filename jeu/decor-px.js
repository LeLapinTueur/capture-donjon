/* Capture Donjon — jeu/decor-px.js */
/* ================= décor des salles en pixel art (grille de 3 px) =================
   Torches orientées selon leur mur : en haut, droites contre la paroi ; sur les côtés, penchées vers la salle
   depuis un support fixé au mur ; en bas, vues de dos, la flamme vers la salle. Flamme animée en 4 images.
   Eau : bassin aux coins arrondis, berge humide tramée, écume, profondeur tramée, vaguelettes qui glissent,
   éclats de lumière. Herbe : tapis tramé et brins de 1 pixel qui ondulent et s'écartent au passage.
   Rochers : générés pixel par pixel (forme, lumière en haut à gauche, contour, fissure, cailloux, ombre tramée),
   avec mousse ou cristal selon le biome. Remplace drawTorches, drawWater, drawGrass et la roche de drawTile. */
const DEP=3,DECC={};
const desn=v=>Math.round(v/DEP)*DEP;
function deR(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}

/* ---------- torches ---------- */
const TFLAME=[['..R..','.ROR.','.ROR.','ROYOR','ROYOR','OYWYO','.OYO.'],['.R...','..R..','.ROR.','ROOR.','ROYOR','OYWYO','.OYO.'],['...R.','..R..','.ROR.','.ROOR','ROYOR','OYWYO','.OYO.'],['.....','..R..','.ROR.','ROYOR','ROYOR','OYWYO','.OYO.']];
const TFLC={R:'#ff5a2d',O:'#ff9a3d',Y:'#ffe066',W:'#fff6c0'},TFLP={R:'#e0409c',O:'#ff6cc4',Y:'#ffa8e0',W:'#ffe6f6'};
function dFlame(x,y,f,a,C=TFLC){ctx.save();ctx.globalAlpha*=a;const F=TFLAME[f];for(let r=0;r<F.length;r++)for(let c=0;c<5;c++){const k=F[r][c];if(k!=='.')deR(x+(c-2)*DEP,y+(r-F.length)*DEP,DEP,DEP,C[k])}ctx.restore()}
/* pixels : o contour, I fer, W bois ; dessin relatif à l'ancre (support sur le mur) */
const TORCHP={top:{px:['oIIIo','.oWo.','.oWo.','oIIIo','.oWo.','..o..'],ax:2,ay:3,fx:0,fy:0},
 left:{px:['....oIIo','...oWo..','..oWo...','.oWo....','oIIo....','oIo.....'],ax:1,ay:4,fx:5.5,fy:0},
 bottom:{px:['oIIIo','.oWo.','.oWo.','.oWo.','oIIIo'],ax:2,ay:4,fx:0,fy:0}};
function torchCv(kind,lamp){const key='t:'+kind+(lamp?'L':'');if(DECC[key])return DECC[key];const T=TORCHP[kind],c=document.createElement('canvas');c.width=T.px[0].length;c.height=T.px.length;const g=c.getContext('2d');
 const P={o:'#141018',I:lamp?'#5a3a3a':'#4a4a58',W:'#6a4426'};T.px.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(P[r[x]]){g.fillStyle=P[r[x]];g.fillRect(x,y,1,1)}});return DECC[key]=c}
function drawTorches(t){const f=G.floor||1,b=biomeOf(f),lamp=b==='base',broken=f>=8&&!lamp;
 for(const[i,[x,y,side]]of torchSpots().entries()){const fl=broken&&i===1?(Math.sin(t*23)>.3?1:.15):1;
  const kind=side===0?'top':side===2?'bottom':'left',flip=side===1&&x>CX,T=TORCHP[kind],/* la torche où Croo se cache : même flamme, en rose */pk=typeof crooTorch==='function'&&crooTorch(x,y),cv=torchCv(kind,lamp),ax=desn(x),ay=desn(y);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(ax,ay);if(flip)ctx.scale(-1,1);
  ctx.drawImage(cv,-T.ax*DEP,-T.ay*DEP,cv.width*DEP,cv.height*DEP);
  const hx=(kind==='left'?T.fx-T.ax:0)*DEP,hy=-T.ay*DEP;
  if(lamp){const v=.5+.4*Math.sin(t*3+i);ctx.globalAlpha=.6+.4*v;deR(hx-DEP,hy-DEP*3,DEP*3,DEP*3,pk?'#d8449c':'#c83a2a');deR(hx,hy-DEP*2,DEP,DEP,'#ffd0c8');ctx.globalAlpha=1}
  else dFlame(hx,hy,Math.floor(t*9+i*1.7)%4,fl,pk?TFLP:TFLC);
  ctx.restore();
  /* halo doux */
  const gx=ax+(flip?-hx:hx),gy=ay+hy-DEP*4;ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(gx,gy,2,gx,gy,34);gl.addColorStop(0,pk?`rgba(255,120,205,${.3*fl})`:lamp?`rgba(255,80,60,${.3*fl})`:`rgba(255,160,70,${.3*fl})`);gl.addColorStop(1,pk?'rgba(255,120,205,0)':'rgba(255,140,60,0)');ctx.fillStyle=gl;ctx.fillRect(gx-34,gy-34,68,68);ctx.restore()}}

/* ---------- eau ---------- */
function waterLayer(r,cells){const key='w:'+G.floor+':'+r.gx+','+r.gy+':'+cells.join(',');if(DECC[key])return DECC[key];
 const N=TS/DEP,LW=COLS*N+4,LH=ROWS*N+4,M=new Uint8Array(LW*LH),set=new Set(cells),at=(c,w)=>c>=0&&c<COLS&&w>=0&&w<ROWS&&set.has(w*COLS+c);
 for(const i of cells){const c=i%COLS,w=i/COLS|0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let inside=true;const rad=5;
   for(const[dx,dy,cx2,cy2]of[[-1,-1,rad,rad],[1,-1,N-rad,rad],[-1,1,rad,N-rad],[1,1,N-rad,N-rad]]){if(at(c+dx,w)||at(c,w+dy))continue;const qx=dx<0?x<cx2:x>=cx2,qy=dy<0?y<cy2:y>=cy2;if(qx&&qy&&Math.hypot(x+.5-cx2,y+.5-cy2)>rad)inside=false}
   if(inside)M[(w*N+y+2)*LW+c*N+x+2]=1}}
 const cv=document.createElement('canvas');cv.width=LW;cv.height=LH;const g=cv.getContext('2d'),dist=new Float32Array(LW*LH).fill(99);
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){if(!M[y*LW+x])continue;let d=99;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=LW||yy>=LH||!M[yy*LW+xx])d=Math.min(d,Math.hypot(dx,dy))}dist[y*LW+x]=d}
 const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const i=y*LW+x;
  if(!M[i]){let near=false;for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<LW&&yy<LH&&M[yy*LW+xx]&&Math.abs(dx)+Math.abs(dy)<=3){near=true;break}}
   if(near){g.fillStyle=(B[y%4][x%4]<8)?'rgba(10,14,24,.55)':'rgba(30,50,70,.45)';g.fillRect(x,y,1,1)}continue}
  const d=dist[i],up=y>0&&!M[i-LW];let col;
  if(d<1.5)col=up?'#2a3a4a':'#a8e0ff';else if(d<2.5)col='#5aa8dc';else if(d<4.5)col='#2a6a9e';else col=(B[y%4][x%4]<6)?'#1a4a7a':'#1f5684';
  if(up&&d<1.5)col='#14202c';g.fillStyle=col;g.fillRect(x,y,1,1)}
 return DECC[key]={cv,M,LW,LH,N}}
function drawWater(r,time,iceS){const cells=[];for(let i=0;i<COLS*ROWS;i++)if(r.grid[i]===3)cells.push(i);if(!cells.length)return;const L=waterLayer(r,cells),ox=IX0-2*DEP,oy=IY0-2*DEP;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(L.cv,ox,oy,L.LW*DEP,L.LH*DEP);
 /* vaguelettes : petits traits clairs qui glissent ; éclats */
 const inM=(x,y)=>x>=0&&y>=0&&x<L.LW&&y<L.LH&&L.M[y*L.LW+x]===1;
 for(const i of cells){const c=i%COLS,w=i/COLS|0,bx=c*L.N+2,by=w*L.N+2;
  for(let k=0;k<2;k++){const yy=by+4+k*7+((i+k)%2),len=3+((i*7+k)%2),xx=bx+Math.floor((time*3+i*5+k*7)%(L.N+4))-2;for(let q=0;q<len;q++){const px=xx+q,py=yy+(q===0||q===len-1?1:0);if(inM(px,py)&&inM(px,py+1))deR(ox+px*DEP,oy+py*DEP,DEP,DEP,q===1?'#8ad0ff':'#5aa8dc')}}
  const sp=(time*.7+i*.37)%3;if(sp<.4){const sx=bx+3+(i*17)%9,sy=by+3+(i*29)%9;if(inM(sx,sy)){deR(ox+sx*DEP,oy+sy*DEP,DEP,DEP,'#ffffff');if(sp>.1&&sp<.3){deR(ox+(sx-1)*DEP,oy+sy*DEP,DEP,DEP,'#c8ecff');deR(ox+(sx+1)*DEP,oy+sy*DEP,DEP,DEP,'#c8ecff');deR(ox+sx*DEP,oy+(sy-1)*DEP,DEP,DEP,'#c8ecff');deR(ox+sx*DEP,oy+(sy+1)*DEP,DEP,DEP,'#c8ecff')}}}}
 ctx.restore()}

/* ---------- herbe ---------- */
function grassBase(i){const key='g:'+i;if(DECC[key])return DECC[key];const N=TS/DEP+4,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),R0=mulberry(i*131+7),B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(x+.5-N/2)/(N/2),dy=(y+.5-N/2-1)/(N/2-1),d=Math.max(Math.abs(dx),Math.abs(dy))*.85+Math.hypot(dx,dy)*.2+(R0()-.5)*.14;if(d>1.04)continue;const edge=d>.9;if(edge&&B[y%4][x%4]<8)continue;
  g.fillStyle=edge?'#1e3a1e':d>.6?'#244a22':(B[y%4][x%4]<4?'#2e5a28':'#28502a');g.fillRect(x,y,1,1)}return DECC[key]=c}
function drawGrass(r,t){if(!r.grass||!r.grass.length)return;const pin=inGrassAt(r,P.x,P.y);
 for(const i of r.grass){const x0=IX0+(i%COLS)*TS,y0=IY0+(i/COLS|0)*TS,R0=mulberry(i*131+7),bc=grassBase(i);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(bc,x0-2*DEP,y0-2*DEP+3,bc.width*DEP,bc.height*DEP);ctx.restore();
  for(let k=0;k<22;k++){const bx=x0+DEP+Math.floor(R0()*(TS/DEP-2))*DEP,by=y0+TS-Math.floor(R0()*(TS/DEP-5))*DEP,h=5+Math.floor(R0()*5),near=dist(bx,by,P.x,P.y)<28,
    lean=Math.round(Math.sin(t*2+bx*.1)*1.2+(near?(bx<P.x?-2.5:2.5):0)),col=[k%3?'#4a8a32':'#5aa03a','#7ac04a','#a8e070'];
   deR(bx,by,DEP,DEP,'#1a3418');for(let s=0;s<h;s++){const q=s/h,ox=Math.round(lean*q*q);deR(bx+ox*DEP,by-(s+1)*DEP,DEP,DEP,s>=h-1?col[2]:s>=h-3?col[1]:s<2?'#2e5a24':col[0])}}}
 if(pin&&Math.random()<.15)burst(P.x+rnd(-10,10),P.y+8,'#7ac04a',2,50)}

/* ---------- rochers ---------- */
function rockCv(i){const bio=biomeOf(G.floor),key='r:'+bio+':'+G.floor+':'+i;if(DECC[key])return DECC[key];const RK=BIO().rock,R0=mulberry(i*7919+G.floor*31),N=18,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
 const cx=9+(R0()-.5),cy=9.8,rx=7.2+R0()*.8,ry=6.3+R0()*.8,bump=[];for(let k=0;k<10;k++)bump.push((R0()-.5)*.28);
 const IN=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,a=Math.atan2(dy,dx),bi=Math.floor((a+Math.PI)/(Math.PI*2)*10)%10,d=Math.hypot(dx,dy)+bump[bi]*.5+(dy>.55?(dy-.55)*.9:0);if(d<1)IN[y*N+x]=1}
 const at=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&IN[y*N+x];const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
 /* ombre tramée */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(x+.5-cx-1)/(rx+1),dy=(y+.5-(cy+ry*.75))/2.2;if(dx*dx+dy*dy<1&&!IN[y*N+x]&&B[y%4][x%4]<10){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x,y,1,1)}}
 const dark2=shade(RK[0],-.3),hi2=shade(RK[2],.25),fx=(R0()-.5)*.6;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!IN[y*N+x])continue;const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry,l=-(nx*.62+ny*.78)+(nx>fx&&ny>-.2?-.25:0);let col;
  if(!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1))col='#0e0a14';
  else{if(l>.42)col=hi2;else if(l>.1)col=RK[2];else if(l>-.3)col=RK[0];else if(l>-.62)col=dark2;else col=RK[1];
   if(!at(x,y-2)&&l>-.1)col=hi2}
  g.fillStyle=col;g.fillRect(x,y,1,1)}
 /* fissure */
 let px=Math.round(cx+(R0()-.3)*3),py=Math.round(cy-ry*.5);for(let k=0;k<4;k++){if(at(px,py)&&at(px+1,py)&&at(px-1,py)){g.fillStyle='rgba(10,6,16,.75)';g.fillRect(px,py,1,1)}py++;px+=R0()<.5?0:1}
 /* cailloux */
 for(const s of[-1,1]){const bx=Math.round(cx+s*(rx+.5)),by=Math.round(cy+ry*.7);if(!at(bx,by)){g.fillStyle='#0e0a14';g.fillRect(bx-1,by,3,2);g.fillStyle=RK[0];g.fillRect(bx,by,1,1)}}
 if(bio==='mousse'){for(let x=0;x<N;x++)for(let y=0;y<N;y++){if(at(x,y)&&!at(x,y-1)&&R0()<.7){g.fillStyle=R0()<.5?'#4f8a4a':'#7ac04a';g.fillRect(x,y,1,1);if(R0()<.4&&at(x,y+1)){g.fillStyle='#3a6a3c';g.fillRect(x,y+1,1,1)}break}}}
 if(bio==='cristal'&&i%3===0){const sx=Math.round(cx+1);for(let k=0;k<5;k++){g.fillStyle=k<1?'#ffffff':k<3?'#bfe4ff':'#8fb4e0';g.fillRect(sx,Math.round(cy-ry)-4+k,2,1)}g.fillStyle='#4a6a9a';g.fillRect(sx+2,Math.round(cy-ry)-2,1,3)}
 return DECC[key]=c}
{const oTile=drawTile;drawTile=function(t,x,y,time,i){if(t!==1)return oTile(t,x,y,time,i);const c=rockCv(i);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x-DEP,y-DEP,c.width*DEP,c.height*DEP);ctx.restore()}}

/* ---------- gouffres ---------- */
function pitLayer(r,cells){const bio=biomeOf(G.floor),key='p:'+G.floor+':'+r.gx+','+r.gy+':'+cells.join(',');if(DECC[key])return DECC[key];const RK=BIO().rock,volc=bio==='volcan';
 const N=TS/DEP,PAD=3,LW=COLS*N+2*PAD,LH=ROWS*N+2*PAD,M=new Uint8Array(LW*LH),set=new Set(cells),at=(c,w)=>c>=0&&c<COLS&&w>=0&&w<ROWS&&set.has(w*COLS+c);
 for(const i of cells){const c=i%COLS,w=i/COLS|0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let inside=true;const rad=4;
   for(const[dx,dy,cx2,cy2]of[[-1,-1,rad,rad],[1,-1,N-rad,rad],[-1,1,rad,N-rad],[1,1,N-rad,N-rad]]){if(at(c+dx,w)||at(c,w+dy))continue;const qx=dx<0?x<cx2:x>=cx2,qy=dy<0?y<cy2:y>=cy2;if(qx&&qy&&Math.hypot(x+.5-cx2,y+.5-cy2)>rad)inside=false}
   if(inside)M[(w*N+y+PAD)*LW+c*N+x+PAD]=1}}
 const m=(x,y)=>x>=0&&y>=0&&x<LW&&y<LH&&M[y*LW+x]===1;const cv=document.createElement('canvas');cv.width=LW;cv.height=LH;const g=cv.getContext('2d'),gl=document.createElement('canvas');gl.width=LW;gl.height=LH;const gg=gl.getContext('2d');
 const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],R0=mulberry(cells.length*131+G.floor*7);
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){
  if(!m(x,y)){/* lèvre de pierre (2 pixels) puis contour */let d=9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(m(x+dx,y+dy))d=Math.min(d,Math.max(Math.abs(dx),Math.abs(dy)));
   if(d<=2){const up=m(x,y+1)||m(x,y+2),dn=m(x,y-1)||m(x,y-2);let col=d===1?(dn?shade(RK[1],-.2):up?shade(RK[0],.25):RK[0]):(dn?RK[1]:shade(RK[0],up?.1:-.1));if(d===2&&B[y%4][x%4]<3)col=shade(col,-.2);g.fillStyle=col;g.fillRect(x,y,1,1)}
   else if(d===3){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x,y,1,1)}continue}
  /* profondeur depuis le bord haut : paroi visible, puis noir */
  let k=0;while(k<8&&m(x,y-k-1))k++;const sideL=!m(x-1,y),sideR=!m(x+1,y);let col;
  if(k===0)col='#0b0810';else if(k===1)col=shade(RK[0],-.25);else if(k===2)col=shade(RK[0],-.42);else if(k===3)col=shade(RK[1],-.2);else if(k<=5)col=(B[y%4][x%4]<(6-k)*5)?shade(RK[1],-.45):volc?'#1a0603':'#08050c';else col=volc?'#1a0603':'#030205';
  if((sideL||sideR)&&k>0)col=shade(col,-.3);g.fillStyle=col;g.fillRect(x,y,1,1);
  if(volc&&k>=6){const h=(((Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(x*y+7,83492791))>>>0)%997)/997;if(h<.22){gg.fillStyle=h<.05?'#ffb040':'#a8300c';gg.fillRect(x,y,1,1)}}}
 /* cailloux sur la lèvre */
 for(let q=0;q<cells.length*3;q++){const x=Math.floor(R0()*LW),y=Math.floor(R0()*LH);if(m(x,y)||!(m(x+2,y)||m(x-2,y)||m(x,y+2)||m(x,y-2)))continue;g.fillStyle='#0b0810';g.fillRect(x-1,y,3,2);g.fillStyle=RK[2];g.fillRect(x,y,1,1)}
 return DECC[key]={cv,gl,LW,LH,PAD}}
function drawPits(r,time){const cells=[];for(let i=0;i<COLS*ROWS;i++)if(r.grid[i]===2)cells.push(i);if(!cells.length)return;const L=pitLayer(r,cells),ox=IX0-L.PAD*DEP,oy=IY0-L.PAD*DEP;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(L.cv,ox,oy,L.LW*DEP,L.LH*DEP);
 if(biomeOf(G.floor)==='volcan'){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.45+.3*Math.sin(time*2);ctx.drawImage(L.gl,ox,oy,L.LW*DEP,L.LH*DEP)}
 ctx.restore()}
