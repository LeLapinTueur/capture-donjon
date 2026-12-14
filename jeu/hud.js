/* Capture Donjon — jeu/hud.js */
/* ================= HUD et mini-carte =================
   HUD : barre de pierre bordée d'or, au style des menus. Quatre alvéoles d'équipe (plaques usées, portrait,
   PV en barre cerclée de bronze, XP), au centre pièces + capacités A/E + inventaire en alvéoles,
   à droite la couche et la « jauge de descente » (9 paliers du clair vers le sombre).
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
function hudCenter(t){const x0=344;
 /* pièces */
 HUDF.sock(x0+12,21,12,false);coin(x0+12,19,7);HUDF.num(G.coins,x0+28,26,'#ffe08a',16);
 /* capacités A / E : tablettes de pierre */
 const m=act();for(let k=0;k<2;k++){const bx=x0+78+k*162,by=6,bw=156,bh=31,id=m.ab[k],A=id&&abGet(id),rc=isHealAb(A)&&m.rcd?m.rcd[k]||0:0,cd=rc?0:m.cds[k]||0,ready=A&&cd<=0&&rc<=0;
  drawPlate(bx,by,bw,bh,false,!A,t,8,900+k);if(ready){ctx.save();ctx.strokeStyle=TD[A.ty].c;ctx.globalAlpha=.55+.25*Math.sin(t*3);ctx.lineWidth=1.5;rr(bx+3,by+3,bw-6,bh-6,6);ctx.stroke();ctx.restore()}
  ctx.fillStyle='#0a070f';rr(bx+7,by+6,19,19,4);ctx.fill();ctx.fillStyle='#2a2138';rr(bx+7,by+5,19,18,4);ctx.fill();ctx.strokeStyle='#4a3d62';ctx.lineWidth=1;rr(bx+7,by+5,19,18,4);ctx.stroke();ctx.fillStyle='#e8def5';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(k?'E':'A',bx+16.5,by+18.5);
  if(A){ctx.fillStyle=TD[A.ty].c;ctx.beginPath();ctx.arc(bx+35,by+15.5,3.5,0,7);ctx.fill()}
  const tx=bx+43,tw=bw-50;ctx.textAlign='left';ctx.font=F(12,600);
  if(rc>0||(A&&cd>0)){const fr=rc>0?1-rc/healRooms(m,A):Math.max(0,1-cd/abCd(act(),A));ctx.fillStyle='#0b0810';rr(tx,by+8,tw,15,5);ctx.fill();ctx.fillStyle=TD[A.ty].c+'aa';rr(tx,by+8,Math.max(3,tw*fr),15,5);ctx.fill();ctx.fillStyle='#fff';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText(rc>0?`${rc} salle${rc>1?'s':''}`:Math.ceil(cd)+' s',tx+tw/2,by+19.5)}
  else{let nm=A?A.n:'—';while(ctx.measureText(nm).width>tw&&nm.length>3)nm=nm.slice(0,-2)+'…';ctx.fillStyle=A?'#efe9f7':'#5a5068';ctx.fillText(nm,tx,by+20)}}
 /* inventaire : balls puis objets, en alvéoles */
 const iy=57;BK.forEach((k,i)=>{const bx=x0+12+i*62,on=G.sel===k;HUDF.sock(bx,iy,11,on);drawBall(bx,iy,7.5,k);HUDF.num('×'+G.balls[k],bx+15,iy+5,on?'#ffd36b':'#efe9f7')});
 {const bx=x0+206;HUDF.sock(bx,iy,11,false);drawBomb(bx,iy+1,.85,false);HUDF.num('×'+(G.bombs||0),bx+15,iy+5);
  HUDF.sock(bx+60,iy,11,false);drawPKey(bx+60,iy,.95);HUDF.num('×'+(G.pkeys||0),bx+75,iy+5);
  const nv=(G.vits||[]).length;HUDF.sock(bx+120,iy,11,false);ctx.globalAlpha=nv?1:.35;drawVit(bx+120,iy,.85,nv?G.vits[nv-1]:0);ctx.globalAlpha=1;HUDF.num('×'+nv,bx+135,iy+5)}
}
function hudDepth(t){const x0=766,fin=G.floor>=9,b=BIO();
 ctx.textAlign='center';ctx.font=F(16,700);ctx.lineWidth=4;ctx.strokeStyle='#1a0f08';const lb=fin?'Couche finale':`Couche ${G.floor}`;ctx.strokeText(lb,x0+92,23);const tg=ctx.createLinearGradient(0,10,0,24);tg.addColorStop(0,'#ffe9a8');tg.addColorStop(1,'#e9a93a');ctx.fillStyle=tg;ctx.fillText(lb,x0+92,23);
 ctx.font=F(10.5,600);ctx.fillStyle=fin?'#ff8a7a':b.door;let s=fin?'Base de la Team Croquette':b.n;while(ctx.measureText(s).width>176&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,x0+92,38);
 /* jauge de descente : 9 paliers, du clair au sombre */
 const y=56,n=9,gx=x0+14,gw=156;ctx.fillStyle='#0b0810';rr(gx-6,y-7,gw+12,14,7);ctx.fill();ctx.strokeStyle='#4a3d62';ctx.lineWidth=1;rr(gx-6,y-7,gw+12,14,7);ctx.stroke();
 for(let i=0;i<n;i++){const px=gx+i*gw/(n-1),k=i/(n-1),done=i+1<G.floor,cur=i+1===Math.min(G.floor,9);const c=`rgb(${Math.round(240-k*170)},${Math.round(220-k*170)},${Math.round(170-k*110)})`;
  if(i<n-1){ctx.fillStyle=done?'#8a6a42':'#2a2138';ctx.fillRect(px+3,y-1,gw/(n-1)-6,2)}
  ctx.fillStyle=done||cur?c:'#1c1526';ctx.beginPath();ctx.arc(px,y,cur?5:3.4,0,7);ctx.fill();ctx.strokeStyle=cur?'#f2c14e':'#4a3d62';ctx.lineWidth=cur?1.6:1;ctx.stroke();
  if(cur){const pu=.5+.5*Math.sin(t*3);ctx.strokeStyle=`rgba(242,193,78,${.3+.4*pu})`;ctx.beginPath();ctx.arc(px,y,8+pu*2,0,7);ctx.stroke()}}
 ctx.fillStyle='#8a7da0';ctx.font=F(9.5);ctx.textAlign='left';ctx.fillText('surface',gx-6,y+17);ctx.textAlign='right';ctx.fillText('profondeurs',gx+gw+6,y+17)}
function drawHUD(){const t=performance.now()/1000;hudBar();hudTeam(t);hudCenter(t);hudDepth(t)}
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
