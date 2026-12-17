/* Capture Donjon — jeu/hud-px.js */
/* ================= HUD en jeu sur la grille de 3 px (charte §1, étape 4) =================
   Remplace hudBar, hudTeam, hudAbilities, hudDepth, hudInv, drawMinimap, drawRoomMap, lootIcon et roomIcon
   de hud.js par des versions au pixel : plaques à coins coupés, disques et anneaux en lignes de 3 px,
   jauges remplies par paliers, icônes de salles et d'objets dessinées pixel par pixel. */

/* ---------- petites icônes pixel (5×5) pour la carte ---------- */
const MPAL={'.':null,t:'#4fd8d0',T:'#c8fff8',r:'#e84444',R:'#ff9a8a',w:'#e8dcc8',y:'#ffd84a',Y:'#fff6b0',o:'#8a5a10',l:'#c8bce0',v:'#c49bff',g:'#b8b8c8',e:'#f4ead6',s:'#a87a48',G:'#7ad15a',O:'#ff9f68',b:'#8a5a2a',k:'#e0506a',K:'#ff9aae',S:'#dfe6f2',x:'#c0303a'};
const MICO={capture:['.ttt.','t...t','t.r.t','t...t','.ttt.'],boss:['.www.','wxwxw','wwwww','.w.w.','.....'],final:['.xxx.','xwxwx','xxxxx','.x.x.','.....'],
 tresor:['..y..','.yYy.','yyyyy','.y.y.','y...y'],shop:['.yyy.','yyoyy','yoooy','yyoyy','.yyy.'],start:['..l..','.l.l.','l...l','.l.l.','..l..'],secret:['..v..','..v..','vvvvv','..v..','..v..'],
 prison:['g.g.g','g.g.g','g.g.g','g.g.g','g.g.g'],autel:['.eee.','eesee','eeeee','eseee','.eee.'],pension:['..G..','.GGG.','GGGGG','.G.G.','.GGG.'],arene:['O...O','.O.O.','..O..','.O.O.','O...O'],
 coin:['.yyy.','yYYyy','yYyyy','yyyyy','.yyy.'],ball:['.bbb.','bbbbb','rrrrr','.rRr.','..r..'],heart:['.r.r.','rRrrr','rrrrr','.rrr.','..r..'],chest:['.....','bbbbb','yyyyy','bbybb','bbbbb'],
 bomb:['...y.','..b..','.kkk.','kKkkk','.kkk.'],pkey:['.SS..','S..S.','.SS..','..S..','..SS.'],key:['.....','yy...','y.yyy','yy..y','.....'],item:['..v..','.vvv.','vvvvv','.vvv.','..v..']};
const MICC={};
function micoCanvas(k){if(MICC[k])return MICC[k];const B=MICO[k];if(!B)return null;const c=document.createElement('canvas');c.width=c.height=7;const g=c.getContext('2d');
 const on=(x,y)=>y>=0&&y<5&&x>=0&&x<5&&B[y][x]!=='.';
 g.fillStyle='#0b0810';for(let y=-1;y<6;y++)for(let x=-1;x<6;x++){if(on(x,y))continue;let n=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(on(x+dx,y+dy))n=true;if(n)g.fillRect(x+1,y+1,1,1)}
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){const c2=MPAL[B[y][x]];if(c2){g.fillStyle=c2;g.fillRect(x+1,y+1,1,1)}}return MICC[k]=c}
function micoDraw(k,cx,cy,sz){const c=micoCanvas(k);if(!c)return;const s=PXU*(sz||1);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,pxs(cx-3.5*s),pxs(cy-3.5*s),7*s,7*s);ctx.restore()}
function lootIcon(cat,x,y,s){micoDraw(MICO[cat]?cat:'item',x,y,s>=1.5?2:1)}
function roomIcon(r,ix,iy,sz,big){if(MICO[r.type])micoDraw(r.type,ix,iy,big?2:1)}

/* ---------- barre du haut ---------- */
function hudBar(){ctx.save();const g=ctx.createLinearGradient(0,0,0,TOP);g.addColorStop(0,'#1c1526');g.addColorStop(1,'#100c17');ctx.fillStyle=g;ctx.fillRect(0,0,W,TOP);
 ctx.globalAlpha=.8;ctx.fillStyle=STONE();ctx.fillRect(0,0,W,TOP);ctx.globalAlpha=1;
 pxR(0,0,W,PXU,'#2e2440');pxR(0,TOP-9,W,PXU,'#07050b');
 for(let x=0;x<W;x+=PXU){const k=(x/PXU)%8;pxR(x,TOP-6,PXU,PXU,k<4?'#e8b84a':k<6?'#c98a2b':'#8a6a2a')}pxR(0,TOP-3,W,PXU,'#3a2a12');
 for(const x of[333,759]){pxR(x,9,PXU,TOP-24,'#07050b');pxR(x+PXU,9,PXU,TOP-24,'#2e2440');pxDiamond(x+1,TOP-18,'#8a6a42')}
 for(const[cx,sx]of[[3,1],[W-6,-1]]){pxR(cx,3,PXU,15,'#8a6a42');pxR(sx>0?cx:cx-12,3,15,PXU,'#8a6a42');pxR(sx>0?cx+3:cx-9,6,9,PXU,'#c9a060')}
 ctx.restore()}

/* ---------- cartes d'équipe ---------- */
const HCARD=i=>({x:9+i*81,y:6,w:75,h:69});
function hudTeam(t){for(let i=0;i<4;i++){const m=G.team[i],c=HCARD(i),x=c.x,y=c.y,w=c.w,h=c.h;
  if(!m){pxPlate(x,y,w,h,{fill:'#0d0a14',alpha:.6,lt:'#1e1828',dk:'#07050b',shadow:false});ctx.save();ctx.globalAlpha=.35;pxIconDraw(pxIcon('hud:egg',27,()=>drawIcon('egg',0,0,'#4a3d62',0)),x+w/2,y+h/2);ctx.restore();continue}
  const a=i===G.act,d=sp(m.id),tc=TD[d.type].c,P0=pxPlate(x,y,w,h,{gold:a,lt:a?'#5a4a2e':'#4a3e5e'});
  ctx.save();ctx.beginPath();ctx.rect(P0.x+6,P0.y+6,P0.w-12,P0.h-12);ctx.clip();const gl=ctx.createRadialGradient(x+w/2,y+28,2,x+w/2,y+28,34);gl.addColorStop(0,tc+'55');gl.addColorStop(1,tc+'00');ctx.fillStyle=gl;ctx.fillRect(x,y,w,h);ctx.restore();
  ctx.globalAlpha=m.ko?.3:1;drawMon(ctx,d,x+w/2,y+30,.8,{still:true,sh:m.shiny,noAura:true});ctx.globalAlpha=1;
  ctx.font=F(11,700);ctx.textAlign='left';ctx.fillStyle=a?'#ffd36b':'#8a7da0';ctx.fillText(i+1,x+8,y+16);
  {const s=`Nv ${m.lvl}`;ctx.font=F(11,700);const bw=ctx.measureText(s).width+12,pl=pxPill(x+w-bw/2-6,y+12,bw,'#8a6a42');ctx.fillStyle='#9be7ff';ctx.textAlign='center';ctx.fillText(s,pl.x+pl.w/2,pl.y+11)}
  [d.type,d.type2].filter(Boolean).forEach((k,j)=>{const bx=pxs(x+6+j*12),by=pxs(y+39);pxR(bx,by,12,12,'#0b0810');pxR(bx+PXU,by+PXU,6,6,TD[k].c);pxR(bx+PXU,by+PXU,PXU,PXU,shade(TD[k].c,.4))});
  {const bx=pxs(x+9),by=pxs(y+52),p=Math.max(0,m.hp/m.max),hc=p>.5?['#3fbf62','#8af0a0']:p>.25?['#d4a01a','#ffe080']:['#c83a3a','#ff8a8a'];pxBar(bx,by,pxs(w-18),6,p,hc[0],hc[1],{seg:5});
   pxR(bx,by+9,pxs(w-18),PXU,'#0b0810');pxR(bx,by+9,pxs((w-18)*Math.min(1,m.xp/xpNeed(m.lvl))),PXU,xpFull(m)?'#f2c14e':'#7ad0ff')}
  if(m.held)pxIconDraw(pxIcon('hud:ch:'+m.held,27,()=>drawCharm(m.held,0,0,.5)),x+13,y+31);
  if(m.ko){for(let k=0;k<7;k++){const ox=pxs(x+w/2-12+k*PXU*1.2),oy=pxs(y+18+k*PXU*1.2);pxR(pxs(x+w/2-10)+k*PXU,pxs(y+18)+k*PXU,PXU*2,PXU*2,'rgba(255,80,80,.9)');pxR(pxs(x+w/2+8)-k*PXU,pxs(y+18)+k*PXU,PXU*2,PXU*2,'rgba(255,80,80,.9)')}}
  if(m.offers&&m.offers.length){pxDisc(x+12,y+30,9,'#0b0810');pxDisc(x+12,y+30,6,'#9be7ff');ctx.fillStyle='#1b1422';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('★',pxs(x+12)+1,pxs(y+30)+4)}
  if(m.pts>0){const big=Math.sin(t*5)>0,bx=x+w-13,by=y+30;pxDisc(bx,by,big?13:12,'#0b0810');pxDisc(bx,by,big?10:9,'#f2c14e');pxR(pxs(bx)-6,pxs(by)-9,6,PXU,'#fff3c4');ctx.fillStyle='#1b1422';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('+'+m.pts,pxs(bx),pxs(by)+4)}}}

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
function hudDepth(t){const x0=766,cx=x0+93,fin=G.floor>=9,b=BIO(),nm=coucheNom(G.floor);
 ctx.save();ctx.textAlign='center';let fs=17,lines=[nm];ctx.font=F(fs,700);
 if(ctx.measureText(nm).width>176){const w=nm.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),d=Math.max(ctx.measureText(a).width,ctx.measureText(c).width);if(!best||d<best[0])best=[d,a,c]}lines=[best[1],best[2]];fs=16;ctx.font=F(fs,700)}
 const y0=lines.length>1?33:44;lines.forEach((l,i)=>goldTxt(l,cx,y0+i*19,fs,'center'));
 const ly=pxs(y0+(lines.length-1)*19+12),ac=fin?'#ff6a5a':b.door;
 for(let x=-69;x<=69;x+=PXU){if(Math.abs(x)<12)continue;ctx.globalAlpha=Math.abs(x)>57?.4:.8;pxR(pxs(cx+x),ly,PXU,PXU,ac)}ctx.globalAlpha=1;
 pxDiamond(cx,ly+1,ac,Math.sin(t*2)>0);ctx.restore()}

/* ---------- ressources ---------- */
function hudInv(t){if(!G.team||keys.Tab)return;const y=TOP+24,x0=12,E=[];
 E.push({ic:pxIcon('hud:coin',27,()=>coin(0,-2,9)),n:G.coins,c:'#ffe08a'});
 for(const k of BK)E.push({ic:pxIcon('hud:ball:'+k,27,()=>drawBall(0,0,10,k)),n:G.balls[k],on:G.sel===k});
 E.push({ic:pxIcon('hud:bomb',30,()=>drawBomb(0,1,1.15,false)),n:G.bombs||0});E.push({ic:pxIcon('hud:pkey',30,()=>drawPKey(0,0,1.25)),n:G.pkeys||0});
 const nv=(G.vits||[]).length,vv=nv?G.vits[nv-1]:0;E.push({ic:pxIcon('hud:vit:'+vv,30,()=>drawVit(0,0,1.1,vv)),n:nv,dim:!nv});
 ctx.save();ctx.font=F(17,700);let w=12;for(const e of E){e.w=27+ctx.measureText(e.n+'').width+15;w+=e.w}
 const px=P.x-CAM.x,py=P.y-CAM.y,under=px<x0+w+40&&py<y+60;invA+=((under?.3:1)-invA)*.12;
 ctx.globalAlpha=invA;pxPlate(x0-6,y-18,w,36,{fill:'#0d0a14',alpha:.8,lt:'#2e2440',dk:'#05030a',shadow:false});
 let x=x0+12;for(const e of E){if(e.on)pxRing(x,y,12,15,(dx,dy)=>dy<0?'#ffe08a':'#c98a2b');ctx.save();if(e.dim)ctx.globalAlpha*=.4;pxIconDraw(e.ic,x,y);ctx.restore();HUDF.num(e.n+'',x+15,y+6,e.on?'#ffd36b':e.c||'#efe9f7',17);x+=e.w}
 ctx.restore()}

/* ---------- mini-carte ---------- */
function drawRoomMap(mx,my,mw,mh,cw,chh,gp,big){const c=R(),t=performance.now()/1000;ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
 const cmp=PS().compass,vis=r=>(!r.hidden||cmp)&&(r.visited||DIRS.some(([a,b])=>{const n=nbRaw(r,a,b);return n&&n.visited}));
 const rooms=Object.values(G.rooms).filter(vis);let ox=c.gx,oy=c.gy;
 if(big&&rooms.length){const xs=rooms.map(r=>r.gx),ys=rooms.map(r=>r.gy),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);ox=(x0+x1)/2;oy=(y0+y1)/2;const k=Math.min(1,(mw-20)/((x1-x0+1)*(cw+gp)),(mh-20)/((y1-y0+1)*(chh+gp)));cw*=k;chh*=k;gp*=k}
 const sw=cw+gp,sh=chh+gp,ctr=r=>[pxs(mx+mw/2+(r.gx-ox)*sw),pxs(my+mh/2+(r.gy-oy)*sh)];
 const dims=r=>{const wd=r.sz==='wide'||r.sz==='big',tl=r.sz==='tall'||r.sz==='big';return[pxs(wd?sw-gp*.25:cw*.82),pxs(tl?sh-gp*.25:chh*.8)]};
 const lw=big?6:PXU;
 for(const r of rooms){if(!r.visited)continue;const[x,y]=ctr(r);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const n=nb(r,a,b);if(!n||!vis(n))continue;if(n.visited&&(a<0||b<0))continue;const col=n.visited?'rgba(138,125,160,.85)':'rgba(155,231,255,.6)';
  if(a)pxR(Math.min(x,x+a*sw),y-lw/2|0,Math.abs(a*sw),lw,col);else pxR(x-lw/2|0,Math.min(y,y+b*sh),lw,Math.abs(b*sh),col)}}
 for(const r of rooms){const[cx,cy]=ctr(r),[w,h]=dims(r),rx=pxs(cx-w/2),ry=pxs(cy-h/2),cur=r===c,sz=big?2:1,p=PXU;
  if(r.visited){const col=MAPC[r.type]||MAPC.combat,edge=cur?'#f2c14e':r.sz?'#c8a8ff':'#0b0810';
   pxR(rx+p,ry+p,w,h,'rgba(0,0,0,.5)');pxR(rx,ry,w,h,edge);pxR(rx+p,ry+p,w-2*p,h-2*p,col);pxR(rx+p,ry+p,w-2*p,p,shade(col,.3));pxR(rx+p,ry+h-2*p,w-2*p,p,shade(col,-.3));
   if(cur&&big){pxR(rx+p,ry+p,w-2*p,p,'#ffe2a0')}
   if(r.cleared&&!['shop','start'].includes(r.type)){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(rx+p,ry+p,w-2*p,h-2*p)}}
  else{const on=Math.sin(t*3)>-.3;pxR(rx,ry,w,h,'rgba(40,32,62,.8)');ctx.fillStyle=on?'rgba(155,231,255,.75)':'rgba(155,231,255,.35)';for(let k=0;k<w;k+=p*2){ctx.fillRect(rx+k,ry,p,p);ctx.fillRect(rx+k,ry+h-p,p,p)}for(let k=0;k<h;k+=p*2){ctx.fillRect(rx,ry+k,p,p);ctx.fillRect(rx+w-p,ry+k,p,p)}
   if(!MAPC[r.type]||r.type==='combat'){ctx.fillStyle='rgba(155,231,255,.85)';ctx.font=F(big?18:10,700);ctx.textAlign='center';ctx.fillText('?',cx,cy+(big?6:4))}}
  ctx.globalAlpha=r.cleared&&r.type!=='shop'?.65:1;roomIcon(r,cx,cy,sz,big);ctx.globalAlpha=1;
  if(G.trap&&G.trap.k===r.gx+','+r.gy){pxR(cx-6*sz,cy-3*sz,12*sz,6*sz,'#9be7ff');pxR(cx-3*sz,cy,6*sz,3*sz,'#000')}
  if(r.visited&&!cur){const cats=[...new Set(leftovers(r).map(LCAT))].slice(0,3);cats.forEach((k,j)=>lootIcon(k,rx+w-6*sz-j*12*sz,ry+h-5*sz,sz))}
  if(cur){const s2=Math.sin(t*4)>0?(big?12:6):(big?9:6),ccx=cx+(r.sz?((P.x-IX0)/(IX1-IX0)-.5)*w*.7:0),ccy=cy+(r.sz?((P.y-IY0)/(IY1-IY0)-.5)*h*.6:0);pxDisc(ccx,ccy,s2+PXU,'#ffffff');pxDisc(ccx,ccy,s2,TD[sp(act().id).type].c)}}
 ctx.restore()}
function drawMinimap(){if(!G.team||!G.rooms||keys.Tab)return;const mw=243,mh=150,x=W-mw-9,y=TOP+9,t=performance.now()/1000;
 const px=P.x-CAM.x,py=P.y-CAM.y,under=(px>x-40&&py<y+mh+70)||(R()&&R().type==='shop');mmA+=((under?.32:1)-mmA)*.12;
 ctx.save();ctx.globalAlpha=mmA;pxPlate(x,y,mw,mh,{fill:'#0d0a14',alpha:.82,lt:'#2e2440',dk:'#05030a',shadow:false});
 for(const[a,b,sx,sy]of[[x,y,1,1],[x+mw,y,-1,1],[x,y+mh,1,-1],[x+mw,y+mh,-1,-1]]){pxR(sx>0?a:a-12,sy>0?b:b-PXU,12,PXU,'#8a6a42');pxR(sx>0?a:a-PXU,sy>0?b:b-12,PXU,12,'#8a6a42')}
 drawRoomMap(x+6,y+6,mw-12,mh-30,30,21,9,false);
 const cnt={};for(const r of Object.values(G.rooms))if(r.visited&&r!==R())for(const k of leftovers(r)){const c=LCAT(k);cnt[c]=(cnt[c]||0)+1}
 const ks=Object.keys(cnt);pxR(x+9,y+mh-24,mw-18,18,'rgba(0,0,0,.4)');
 if(!ks.length){ctx.fillStyle='rgba(168,155,192,.85)';ctx.font=F(10,600);ctx.textAlign='center';ctx.fillText('Rien d\'oublié derrière toi',x+mw/2,y+mh-11)}
 else{let cx2=x+18;ctx.font=F(11,700);for(const k of ks){lootIcon(k,cx2,y+mh-15,1);ctx.fillStyle='#efe9f7';ctx.textAlign='left';ctx.fillText('×'+cnt[k],cx2+9,y+mh-10);cx2+=ctx.measureText('×'+cnt[k]).width+24;if(cx2>x+mw-20)break}}
 ctx.fillStyle='rgba(155,231,255,.6)';ctx.font=F(9,600);ctx.textAlign='right';ctx.fillText('Tab',x+mw-9,y+15);
 ctx.restore()}

/* ---------- grande carte (Tab) ---------- */
function drawBigMap(){ctx.fillStyle='rgba(6,4,10,.86)';ctx.fillRect(0,0,W,H);const mx=60,my=72,mw=840,mh=480;
 pxPlate(mx,my,mw,mh,{fill:'#1c1528',lt:'#3a2e4a',dk:'#07050b'});goldTxt(`Carte · Couche ${G.floor}`,SCX,52,28,'center');
 drawRoomMap(mx+12,my+12,mw-24,mh-24,88,54,20,true);
 const vis=Object.values(G.rooms).filter(r=>!r.hidden),left=vis.filter(r=>!r.visited).length;
 const items=[['cur','Actuelle'],['vis','Visitée'],['?','Inconnue'],['big','Grande salle'],['tresor','Trésor'],['shop','Boutique'],['capture','Capture'],['boss','Boss'],['item','Objet oublié']];
 ctx.font=F(13,600);let tw=0;for(const[,l]of items)tw+=50+ctx.measureText(l).width;let x=pxs(SCX-tw/2+11);const y=H-46,p=PXU;
 for(const[k,l]of items){const sx=x,sy=y-12;
  if(k==='cur'||k==='vis'||k==='big'){pxR(sx,sy,24,15,k==='cur'?'#f2c14e':k==='big'?'#c8a8ff':'#0b0810');pxR(sx+p,sy+p,18,9,'#463c58');pxR(sx+p,sy+p,18,p,'#5e5272')}
  else if(k==='?'){ctx.fillStyle='#9be7ff';for(let i=0;i<24;i+=6){ctx.fillRect(sx+i,sy,p,p);ctx.fillRect(sx+i,sy+12,p,p)}for(let i=0;i<15;i+=6){ctx.fillRect(sx,sy+i,p,p);ctx.fillRect(sx+21,sy+i,p,p)}}
  else micoDraw(k,sx+12,y-4,1);
  ctx.font=F(13,600);ctx.textAlign='left';ctx.fillStyle='#d8cde8';ctx.fillText(l,x+30,y+1);x=pxs(x+30+ctx.measureText(l).width+21)}
 ctx.textAlign='center';ctx.fillStyle='#8a7da0';ctx.font=F(13,600);ctx.fillText(`${left} salle${left>1?'s':''} pas encore visitée${left>1?'s':''} · relâche Tab pour fermer`,SCX,H-18)}
