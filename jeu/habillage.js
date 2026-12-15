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
/* ---------- encadrement de porte en pixel art ----------
   Peint pixel par pixel (1 pixel = 2 px d'écran) puis mis en cache : pierres taillées irrégulières (joints ondulés,
   reflet en haut à gauche, ombre en bas à droite, contour sombre, grain, fissures, coins ébréchés), clé de voûte
   saillante avec une rune gravée qui luit, piédroits en blocs inégaux, éboulis, et l'habillage du décor
   (racines, mousse et lianes, cristaux, veines de lave, ferrures). Les pixels lumineux (rune, lave, cristaux)
   sont sur un calque à part qui pulse. */
const DPX={};
function doorPix(hw,RK,sd,bio,acc){const key=hw+'|'+bio+'|'+sd+'|'+RK[0]+'|'+acc;if(DPX[key])return DPX[key];
 const C=2,M=24,X0=-(hw+M),Y0=-(WT/2+M),GW=Math.ceil(2*(hw+M)/C),GH=Math.ceil((WT/2+M+WT/2+6)/C),R=mulberry(sd|0),N=9;
 const id=new Int16Array(GW*GH).fill(-1),at=(i,j)=>i<0||j<0||i>=GW||j>=GH?-1:id[j*GW+i];
 const rx=hw+1,ry=(WT/2+1)*.92,cyc=-1,th=[],bnd=[];for(let k=0;k<N;k++)th.push(k===(N>>1)?19:12+Math.floor(R()*5));for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.09:0));
 const jb=[];for(const sx of[-1,1]){const hs=[],w=[];let y=-2;while(y<WT/2+3){const h=Math.min(WT/2+3-y,7+Math.floor(R()*6));hs.push([y,y+h,14+Math.floor(R()*4)]);y+=h}jb.push(hs)}
 /* 1. qui est où */
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=X0+i*C+C/2,y=Y0+j*C+C/2;
  if(y<cyc){const nx=x/rx,ny=(y-cyc)/ry,ri=Math.hypot(nx,ny);if(ri<1)continue;let a=Math.atan2(ny,nx);if(a<0)a+=Math.PI*2;if(a<Math.PI)continue;
   let k=0;for(;k<N;k++){const wob=.035*Math.sin(ri*9+k*2.3);if(a<bnd[k+1]+wob)break}k=Math.min(k,N-1);const t2=th[k],ro=Math.hypot(x/(rx+t2),(y-cyc)/(ry+t2*.92));if(ro<=1)id[j*GW+i]=k}
  else{for(let s2=0;s2<2;s2++){const sx=s2?1:-1;for(let q=0;q<jb[s2].length;q++){const[y0,y1,w]=jb[s2][q],xa=sx>0?rx:-rx-w,xb=sx>0?rx+w:-rx;if(y>=y0&&y<y1&&x>=xa&&x<xb)id[j*GW+i]=10+s2*10+q}}}}
 /* 2. coins ébréchés : on ronge quelques pixels du bord */
 const cut=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const v=at(i,j);if(v<0)continue;let e=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(i+di,j+dj)===-1)e++;if(e>=2&&R()<.4)cut.push(j*GW+i);else if(e===1&&R()<.035)cut.push(j*GW+i)}for(const q of cut)id[q]=-1;
 /* 3. teintes */
 const base={},sh=(c,a2)=>shadeC(c,a2);for(let k=0;k<N;k++)base[k]=k===(N>>1)?sh(RK[0],.26):sh(RK[0],(R()-.5)*.4+.04);for(let s2=0;s2<2;s2++)for(let q=0;q<jb[s2].length;q++)base[10+s2*10+q]=sh(RK[0],(R()-.5)*.3-.06);
 const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const g=cv.getContext('2d'),em=document.createElement('canvas');em.width=GW;em.height=GH;const ge=em.getContext('2d');
 const P=(i,j,c,gg)=>{(gg||g).fillStyle=c;(gg||g).fillRect(i,j,1,1)},OUT='#120c16',JOINT=sh(RK[1],-.25);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const v=at(i,j);
  if(v<0){/* contour d'un pixel autour de la pierre */let n=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(i+di,j+dj)>=0)n++;if(n)P(i,j,OUT);continue}
  const b=base[v],up=at(i,j-1),lf=at(i-1,j),dn=at(i,j+1),rt=at(i+1,j);let c=b;
  if((rt>=0&&rt!==v)||(dn>=0&&dn!==v)){P(i,j,JOINT);continue}
  if(up!==v||lf!==v)c=sh(b,.38);else if(dn!==v||rt!==v)c=sh(b,-.38);else if(at(i,j-2)!==v||at(i-2,j)!==v)c=sh(b,.16);else if(at(i,j+2)!==v||at(i+2,j)!==v)c=sh(b,-.16);else{const u=R();c=u<.09?sh(b,-.14):u<.15?sh(b,.1):b}
  P(i,j,c)}
 /* 4. fissures */
 for(const v of Object.keys(base).map(Number)){if(R()>.5)continue;const cells=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)if(at(i,j)===v&&at(i,j-1)===v&&at(i,j+1)===v&&at(i-1,j)===v&&at(i+1,j)===v)cells.push([i,j]);if(cells.length<6)continue;
  let[ci,cj]=cells[Math.floor(R()*cells.length)];const L=3+Math.floor(R()*4);for(let s3=0;s3<L;s3++){if(at(ci,cj)!==v)break;P(ci,cj,sh(base[v],-.42));if(R()<.5)P(ci+1,cj,sh(base[v],.18));ci+=R()<.5?1:-1;cj+=R()<.6?1:0}}
 /* 5. clé de voûte : rune gravée */
 {const k=N>>1,am=(bnd[k]+bnd[k+1])/2,mr=(1+(1+th[k]/rx))/2,kx=Math.cos(am)*rx*mr,ky=cyc+Math.sin(am)*ry*mr+1,ci=Math.round((kx-X0)/C-.5),cj=Math.round((ky-Y0)/C-.5);
  const rune=[[0,-3],[0,-2],[0,-1],[0,0],[0,1],[0,2],[-1,-2],[1,-2],[-2,-3],[2,-3],[-1,2],[1,2]];
  for(const[di,dj]of rune){P(ci+di,cj+dj,sh(base[k],-.5));P(ci+di,cj+dj,acc,ge)}for(const[di,dj]of[[-2,1],[2,1],[-2,-1],[2,-1]])P(ci+di,cj+dj,sh(base[k],-.2))}
 /* 6. éboulis au pied */
 for(const sx of[-1,1])for(let q=0;q<3;q++){const x=sx*(rx+16+R()*14),y=WT/2-1+R()*3,ci=Math.round((x-X0)/C),cj=Math.round((y-Y0)/C),w=1+Math.floor(R()*2),b=sh(RK[0],(R()-.5)*.25);
  for(let di=-w;di<=w;di++){P(ci+di,cj-1,OUT);P(ci+di,cj,sh(b,di<0?.2:0));P(ci+di,cj+1,sh(b,-.3))}P(ci-w-1,cj,OUT);P(ci+w+1,cj,OUT)}
 /* 7. habillage du décor */
 const tops=[];for(let i=0;i<GW;i++)for(let j=0;j<GH;j++){if(at(i,j)>=0&&at(i,j)<N&&at(i,j-1)<0){tops.push([i,j]);break}}
 if(bio==='grotte'||bio==='mousse'){const moss=bio==='mousse',G1=moss?'#3e8a34':'#5a4632',G2=moss?'#7ad15a':'#7a6248';
  for(const[i,j]of tops){if(moss&&R()<.75){P(i,j,G1);if(R()<.6)P(i,j-1,G2);if(R()<.4)P(i,j+1,G1)}}
  const nv=moss?5:3;for(let q=0;q<nv;q++){const[i,j]=tops[Math.floor(R()*tops.length)]||[0,0];const L=moss?3+Math.floor(R()*7):2+Math.floor(R()*4);let ci=i;for(let s3=1;s3<=L;s3++){if(s3>2&&R()<.3)ci+=R()<.5?1:-1;P(ci,j+s3,s3===L?G2:G1);if(moss&&s3%3===2){P(ci+1,j+s3,G2);P(ci-1,j+s3-1,G2)}}}}
 if(bio==='cristal'){for(let q=0;q<4;q++){const[i,j]=tops[Math.floor(R()*tops.length)]||[0,0],h=2+Math.floor(R()*3);for(let s3=0;s3<h;s3++){P(i,j-s3,s3===h-1?'#ffffff':'#7ac8ff');if(s3<h-1){P(i-1,j-s3,'#3a6ab8');P(i+1,j-s3,'#a8e0ff')}P(i,j-s3,s3===h-1?'#ffffff':'#9ad8ff',ge)}P(i,j-h,OUT)}}
 if(bio==='volcan'){for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const v=at(i,j),rt=at(i+1,j),dn=at(i,j+1);if(v>=0&&((rt>=0&&rt!==v)||(dn>=0&&dn!==v))&&R()<.5){const c=R()<.5?'#ff7a2a':'#ffb347';P(i,j,c);P(i,j,c,ge)}}}
 if(bio==='base'){for(let s2=0;s2<2;s2++){const sx=s2?1:-1,x=sx*(rx+8),ci=Math.round((x-X0)/C),cj=Math.round((4-Y0)/C);for(let di=-4;di<=4;di++){P(ci+di,cj-1,OUT);P(ci+di,cj,'#8a8a98');P(ci+di,cj+1,'#4a4a56');P(ci+di,cj+2,OUT)}P(ci-3,cj,'#d8d8e4');P(ci+3,cj,'#d8d8e4')}}
 return DPX[key]={cv,em,X0,Y0,C}}
function drawVoussoirs(hw,RK,R0){const bio=biomeOf(G.floor||1),acc=BIO().door,sd=Math.floor(R0()*1e6),D=doorPix(hw,RK,sd,bio,typeof acc==='string'?acc:'#9be7ff'),t=performance.now()/1000;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(D.cv,D.X0,D.Y0,D.cv.width*D.C,D.cv.height*D.C);
 const pu=bio==='volcan'?.55+.45*Math.sin(t*2.6+hw):.45+.4*Math.sin(t*2+sd);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.max(0,pu);ctx.drawImage(D.em,D.X0,D.Y0,D.em.width*D.C,D.em.height*D.C);
 ctx.globalAlpha=Math.max(0,pu)*.5;ctx.filter='blur(3px)';ctx.drawImage(D.em,D.X0,D.Y0,D.em.width*D.C,D.em.height*D.C);ctx.filter='none';ctx.restore()}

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
