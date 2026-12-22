/* Capture Donjon — jeu/hud-px.js */
/* ================= HUD en jeu sur la grille de 3 px (charte §1, étape 4) =================
   Remplace hudBar, hudTeam, hudAbilities, hudDepth, hudInv, drawMinimap, drawRoomMap, lootIcon et roomIcon
   de hud.js par des versions au pixel : plaques à coins coupés, disques et anneaux en lignes de 3 px,
   jauges remplies par paliers, icônes de salles et d'objets dessinées pixel par pixel. */

/* ---------- barre du haut ---------- */
function hudBar(){ctx.save();const g=ctx.createLinearGradient(0,0,0,TOP);g.addColorStop(0,'#1c1526');g.addColorStop(1,'#100c17');ctx.fillStyle=g;ctx.fillRect(0,0,W,TOP);
 ctx.globalAlpha=.8;ctx.fillStyle=STONE();ctx.fillRect(0,0,W,TOP);ctx.globalAlpha=1;
 pxR(0,0,W,PXU,'#2e2440');pxR(0,TOP-9,W,PXU,'#07050b');
 for(let x=0;x<W;x+=PXU){const k=(x/PXU)%8;pxR(x,TOP-6,PXU,PXU,k<4?'#e8b84a':k<6?'#c98a2b':'#8a6a2a')}pxR(0,TOP-3,W,PXU,'#3a2a12');
 for(const x of[333,759]){pxR(x,9,PXU,TOP-24,'#07050b');pxR(x+PXU,9,PXU,TOP-24,'#2e2440');pxDiamond(x+1,TOP-18,'#8a6a42')}
 for(const[cx,sx]of[[3,1],[W-6,-1]]){pxR(cx,3,PXU,15,'#8a6a42');pxR(sx>0?cx:cx-12,3,15,PXU,'#8a6a42');pxR(sx>0?cx+3:cx-9,6,9,PXU,'#c9a060')}
 ctx.restore()}

/* ---------- capacités A / E ---------- */
function hudAbilities(t){const m=act(),cx0=552,cy=39,R0=30;
 pxPlate(cx0-117,cy-15,234,30,{fill:'#120d1a',alpha:.85,lt:'#3a2e4a',dk:'#07050b',shadow:false});
 pxDiamond(cx0,cy,'#8a6a42');for(const sx of[-1,1])pxDiamond(cx0+sx*105,cy,'#8a6a42');
 for(let k=0;k<2;k++){const x=cx0+(k?57:-57),y=cy,id=m.ab[k],A=id&&abGet(id),heal=isHealAb(A),rc=heal&&m.rcd?m.rcd[k]||0:0,cd=rc?0:m.cds[k]||0,ready=A&&cd<=0&&rc<=0,tc=A?TD[A.ty].c:'#4a3d62';
  const fr=!A?0:rc>0?1-rc/healRooms(m,A):cd>0?Math.max(0,1-cd/abCd(m,A)):1;
  if(ready){const pu=.5+.5*Math.sin(t*3+k);pxRing(x,y,R0+4,R0+10,(dx,dy,d)=>{const q=(d-R0-4)/6;return ((Math.floor(dx/3)+Math.floor(dy/3))&1)&&q<pu?tc:null})}
  pxRing(x,y,R0,R0+5,PXBRZ);pxDisc(x,y,R0,'#07050b');pxDisc(x,y,R0-3,'#120d1a');
  if(A&&ready){pxDisc(x,y,R0-3,tc+'38')}
  if(A&&fr>0&&!ready){const top=y+R0-3-(2*R0-6)*fr,cX=pxs(x),cY=pxs(y),RR=R0-3;
   for(let yy=-RR;yy<RR;yy+=PXU)for(let xx=-RR;xx<RR;xx+=PXU){const dx=xx+1.5,dy=yy+1.5;if(dx*dx+dy*dy>=RR*RR)continue;const col=Math.floor(xx/PXU),wv=Math.sin(col*.8+t*4)>0?0:PXU,py=cY+yy;if(py<top+wv)continue;
    ctx.fillStyle=py<top+wv+PXU?shade(tc,.35):py<cY+RR*.2?tc:shade(tc,-.35);ctx.globalAlpha=.75;ctx.fillRect(cX+xx,py,PXU,PXU)}ctx.globalAlpha=1;
   const bubbles=Math.floor(t*6)%3;pxR(pxs(x-6+bubbles*6),pxs(y+R0-9-((t*12)%Math.max(3,(2*R0-6)*fr))),PXU,PXU,'rgba(255,255,255,.5)')}
  pxRing(x,y,R0-12,R0-6,(dx,dy)=>dy<-6&&dx<-3?'rgba(255,255,255,.13)':null);
  if(A){const im=pxFromImg('ab:'+A.id+(ready?'':':g'),abIconImg(A,!ready),48);pxIconDraw(im,x,y-1)}
  else{ctx.fillStyle='#4a3d62';ctx.font=F(16,700);ctx.textAlign='center';ctx.fillText('—',x,y+5)}
  if(ready)pxRing(x,y,R0-1,R0+1,(dx,dy)=>dy<0?'#f2c14e':'#c98a2b');
  pxKey(x+(k?R0+3:-R0-3),y-R0+9,k?'E':'A',ready);
  if(A&&!ready){const s=rc>0?`${rc} salle${rc>1?'s':''}`:Math.ceil(cd)+' s';ctx.font=F(11,700);const bw=ctx.measureText(s).width+14,pl=pxPill(x,y+R0-3,bw,rc>0?'#5fbf7a':tc);ctx.fillStyle=rc>0?'#bdf5c8':'#fff';ctx.textAlign='center';ctx.fillText(s,pl.x+pl.w/2,pl.y+11)}}}

/* ---------- nom de la couche ---------- */
function hudDepth(t){const x0=766,cx=x0+93,fin=G.floor===9,b=BIO(),nm=coucheNom(G.floor);
 ctx.save();ctx.textAlign='center';let fs=17,lines=[nm];ctx.font=F(fs,700);
 if(ctx.measureText(nm).width>176){const w=nm.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),d=Math.max(ctx.measureText(a).width,ctx.measureText(c).width);if(!best||d<best[0])best=[d,a,c]}lines=[best[1],best[2]];fs=16;ctx.font=F(fs,700)}
 const y0=lines.length>1?33:44;lines.forEach((l,i)=>goldTxt(l,cx,y0+i*19,fs,'center'));
 const ly=pxs(y0+(lines.length-1)*19+12),ac=fin?'#ff6a5a':b.door;
 for(let x=-69;x<=69;x+=PXU){if(Math.abs(x)<12)continue;ctx.globalAlpha=Math.abs(x)>57?.4:.8;pxR(pxs(cx+x),ly,PXU,PXU,ac)}ctx.globalAlpha=1;
 pxDiamond(cx,ly+1,ac,Math.sin(t*2)>0);ctx.restore()}

/* ---------- ressources ---------- */
function hudInv(t){if(!G.team||keys.Tab)return;const y=TOP+24,x0=12,E=[];
 E.push({d:x=>coin(x,y,9,true),n:G.coins,c:'#ffe08a'});
 for(const k of BK)E.push({d:x=>drawBall(x,y,14,k),n:G.balls[k],on:G.sel===k,fine:true});
 E.push({d:x=>drawBomb(x,y+1,1.15,false),n:G.bombs||0});E.push({d:x=>drawPKey(x,y,1.25),n:G.pkeys||0});
 const nv=(G.vits||[]).length,vv=nv?G.vits[nv-1]:0;E.push({d:x=>drawVit(x,y,1.1,vv),n:nv,dim:!nv});
 ctx.save();ctx.font=F(17,700);let w=12;for(const e of E){e.w=33+ctx.measureText(e.n+'').width+15;w+=e.w}
 const px=P.x-CAM.x,py=P.y-CAM.y,under=px<x0+w+40&&py<y+60;invA+=((under?.3:1)-invA)*.12;
 ctx.globalAlpha=invA;pxPlate(x0-6,y-18,w,36,{fill:'#0d0a14',alpha:.8,lt:'#2e2440',dk:'#05030a',shadow:false});
 let x=x0+12;for(const e of E){if(e.on)pxRing(x,y,15,18,(dx,dy)=>dy<0?'#ffe08a':'#c98a2b');ctx.save();if(e.dim)ctx.globalAlpha*=.4;PXFINE=!!e.fine;try{e.d(x)}finally{PXFINE=false}ctx.restore();HUDF.num(e.n+'',x+21,y+6,e.on?'#ffd36b':e.c||'#efe9f7',17);x+=e.w}
 ctx.restore()}

/* ---------- cartes d'équipe, mini-carte, grande carte : dessin fin d'origine (hud.js), pour la lisibilité ----------
   les objets y sont dessinés avec leur version vectorielle (PXVEC) */
for(const n of['hudTeam','drawMinimap','drawBigMap']){const o=window[n];window[n]=function(...a){PXVEC=true;try{return o.apply(this,a)}finally{PXVEC=false}}}
