/* Capture Donjon — jeu/details-px.js */
/* ================= petits détails en pixel art =================
   Compteur de clés : plaque de fer sur le mur du bas, « Clés n/8 » en bronze, 8 alvéoles rivetées.
   Avant-poste et repaires de la Team Croquette (couches 5 et 9) : caisses estampillées, tonneaux et bannières
   violettes à l'emblème de la croquette, posés le long des murs (décor, sans collision). */
const DTP=3,dtps=v=>Math.round(v/DTP)*DTP,DTC={};
function dtSpr(key,rows,pal){if(DTC[key])return DTC[key];const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const g=c.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const col=pal[r[x]];if(col){g.fillStyle=col;g.fillRect(x,y,1,1)}}});return DTC[key]=c}
function dtDraw(c,x,y,flip){ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(dtps(x),dtps(y));if(flip)ctx.scale(-1,1);ctx.drawImage(c,-Math.floor(c.width/2)*DTP,-c.height*DTP,c.width*DTP,c.height*DTP);ctx.restore()}

/* ---------- compteur de clés ---------- */
function drawKeysHud(t){const n=(G.keys||[]).length,[sx0,sy]=keySlot(0),x0=dtps(sx0-12-66),y0=dtps(sy-15),w=dtps(8*24+66+6),h=30,p=DTP;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x0+p,y0+p*2,w,h);ctx.fillStyle='#0b0810';ctx.fillRect(x0+p,y0,w-2*p,h);ctx.fillRect(x0,y0+p,w,h-2*p);
 ctx.fillStyle='#3e3e4e';ctx.fillRect(x0+p,y0+p,w-2*p,h-2*p);ctx.fillStyle='#5a5a6c';ctx.fillRect(x0+p*2,y0+p,w-4*p,p);ctx.fillStyle='#24242e';ctx.fillRect(x0+p*2,y0+h-2*p,w-4*p,p);
 for(const rx of[x0+p*2,x0+w-p*3])for(const ry of[y0+p*2,y0+h-p*3]){ctx.fillStyle='#14121a';ctx.fillRect(rx,ry,p,p);ctx.fillStyle='#b8b8c8';ctx.fillRect(rx,ry,1,1)}
 ctx.font=F(12,700);ctx.textAlign='left';ctx.lineWidth=3;ctx.strokeStyle='#0b0810';ctx.strokeText(`Clés ${n}/8`,x0+12,y0+20);ctx.fillStyle=n?'#f2c14e':'#8a8494';ctx.fillText(`Clés ${n}/8`,x0+12,y0+20);
 const fx=G.keyFx,ft=fx?(performance.now()-fx.t0)/1000:9;
 for(let i=0;i<8;i++){const[x,y]=keySlot(i),id=G.keys&&G.keys[i],bx=dtps(x-9),by=dtps(y-12);ctx.fillStyle='#0b0810';ctx.fillRect(bx,by,18,24);ctx.fillStyle=id?'#8a6a20':'#2a2632';ctx.fillRect(bx+p,by+p,12,18);ctx.fillStyle='#14121a';ctx.fillRect(bx+p*2,by+p*2,6,12);
  if(id&&!(fx&&fx.slot===i&&ft<1.5))drawKey(x,y+1,.75,BOSSES[id]?BOSSES[id].c:'#ff4d6a');else if(!id){ctx.globalAlpha=.25;drawKey(x,y+1,.75,'#000');ctx.globalAlpha=1}
  if(fx&&fx.slot===i&&ft>=1.5&&ft<2.3){const q=1-(ft-1.5)/.8;glowAt(x,y,26*q+8,'255,224,102',.8*q)}}
 ctx.restore()}

/* ---------- décor de la Team Croquette ---------- */
const CRATE=['oooooooooooo','obbbbbbbbbbo','oBlBBBBBBlBo','obbbbbbbbbbo','oddddddddddo','obbBbbbbBbbo','obbbbkkbbbbo','obbbbkkbbbbo','oBbbbbbbbbBo','oddddddddddo','oooooooooooo'];
const BARREL=['..ooooo..','.obBbbbo.','oIIIIIIIo','obBbbbbdo','obBbbbbdo','oIIIIIIIo','obBbbbbdo','obBbbbbdo','oIIIIIIIo','.obbbbdo.','..ooooo..'];
const BANNER=['ooooooooooo','.oPPPPPPPo.','.oPPPPPPPo.','.oPPyyyPPo.','.oPyYyyyPo.','.oPyyyyyPo.','.oPPyyyPPo.','.oPPPPPPPo.','.oppppppppo','.oPPPPPPPo.','.oPPPoPPPo.','.oPPo.oPPo.','.oPo...oPo.','..o.....o..'];
const CRP={o:'#1a1008',b:'#8a5a2e',B:'#a8743c',l:'#c89a5a',d:'#5a3a1a',k:'#a050e0'},BRP={o:'#1a1008',b:'#7a4a24',B:'#a8743c',d:'#4a2a10',I:'#4a4a58'},BNP={o:'#14081c',P:'#6a2a9a',p:'#4a1a6a',y:'#c88a3a',Y:'#f2c87a'};
function croquetteDeco(r){if(r.cdeco&&r.cdeco.f===G.floor)return r.cdeco;const R=mulberry((r.gx*31337+r.gy*7331+G.floor*97)|0),D={f:G.floor,items:[]};
 const okCell=(c,w)=>r.grid&&r.grid[w*COLS+c]===0&&Math.abs(IX0+(c+.5)*TS-CX)>DH+40&&Math.abs(IY0+(w+.5)*TS-CY)>DH+40;
 const edges=[];for(let c=0;c<COLS;c++){edges.push([c,0]);edges.push([c,ROWS-1])}for(let w=1;w<ROWS-1;w++){edges.push([0,w]);edges.push([COLS-1,w])}
 const n=3+Math.floor(R()*3);for(let k=0;k<n*3&&D.items.length<n;k++){const[c,w]=edges[Math.floor(R()*edges.length)];if(!okCell(c,w)||D.items.some(o=>o.c===c&&o.w===w))continue;D.items.push({c,w,k:R()<.6?'crate':'barrel',flip:R()<.5,x:IX0+(c+.5)*TS+(R()-.5)*8,y:IY0+(w+.5)*TS+16})}
 D.ban=[[CX-DH-96,IY0-WT+3],[CX+DH+96,IY0-WT+3]];return r.cdeco=D}
{const oF=drawBiomeFloor;drawBiomeFloor=function(r,time){oF(r,time);if(biomeOf(G.floor)!=='base'||!r.grid)return;const D=croquetteDeco(r);
 for(const o of D.items){ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(dtps(o.x-18),dtps(o.y-3),36,DTP*2);ctx.restore();dtDraw(o.k==='crate'?dtSpr('crate',CRATE,CRP):dtSpr('barrel',BARREL,BRP),o.x,o.y,o.flip)}}}
{const oW=drawBiomeWalls;drawBiomeWalls=function(r,time){oW(r,time);if(biomeOf(G.floor)!=='base')return;const D=croquetteDeco(r),c=dtSpr('banner',BANNER,BNP);
 for(const[x,y]of D.ban){const sw=Math.round(Math.sin(time*1.3+x)*.6);ctx.save();ctx.fillStyle='#4a4a58';ctx.fillRect(dtps(x-21),dtps(y),42,DTP);ctx.fillStyle='#8a8a9a';ctx.fillRect(dtps(x-21),dtps(y),42,1);ctx.restore();dtDraw(c,x+sw*DTP,y+DTP+c.height*DTP,false)}}}
