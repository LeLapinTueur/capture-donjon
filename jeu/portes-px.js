/* Capture Donjon — jeu/portes-px.js */
/* ================= portes spéciales en pixel art =================
   Même technique que les portes ordinaires (habillage.js, doorPix) : peintes pixel par pixel (1 pixel = 2 px),
   mises en cache, avec un calque de pixels lumineux qui pulse.
   - Boutique : cadre en bois arrondi (planches cintrées sur deux épaisseurs), abîmé (planche cassée, échardes,
     fissures), clous, enseigne à pièce suspendue, lanterne.
   - Arène : arche de donjon sombre, bannières rouges, épées croisées en clé de voûte, et une herse en fer
     baissée quand on ne peut pas entrer, qui remonte quand on peut (créature active à PV pleins ou défi fini).
   - Trésor : chambre forte en pierre sombre cerclée d'or, clous d'or, gemme taillée qui scintille, tas de pièces.
   - Autel (œuf mystère) : pierre d'ivoire aux runes pourpres, drapé à festons, œuf moucheté qui luit, deux bougies.
   - Capture : sanctuaire de pierre turquoise aux runes cyan, grande Cupule en clé de voûte, lierre ; pas de jaune. */
const PXD={};
function pxGrid(hw,M,below){const C=3,X0=-(hw+M),Y0=-(WT/2+M),GW=Math.ceil(2*(hw+M)/C),GH=Math.ceil((WT/2+M+WT/2+(below||6))/C);
 const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const em=document.createElement('canvas');em.width=GW;em.height=GH;
 const D={C,X0,Y0,GW,GH,cv,em,g:cv.getContext('2d'),ge:em.getContext('2d'),id:new Int16Array(GW*GH).fill(-1)};
 D.at=(i,j)=>i<0||j<0||i>=GW||j>=GH?-1:D.id[j*GW+i];D.set=(i,j,v)=>{if(i>=0&&j>=0&&i<GW&&j<GH)D.id[j*GW+i]=v};
 D.xy=(i,j)=>[X0+i*C+C/2,Y0+j*C+C/2];D.ij=(x,y)=>[Math.floor((x-X0)/C),Math.floor((y-Y0)/C)];
 D.P=(i,j,c,emi)=>{const g=emi?D.ge:D.g;g.fillStyle=c;g.fillRect(i,j,1,1)};return D}
/* anneau de l'arche découpé en segments ; renvoie [segment, rayon normalisé] ou null */
function ringAt(x,y,hw,bnd,th,lay){const rx=hw+1,ry=(WT/2+1)*.92;if(y>=-1)return null;const nx=x/rx,ny=(y+1)/ry,ri=Math.hypot(nx,ny);if(ri<1)return null;let a=Math.atan2(ny,nx);if(a<0)a+=Math.PI*2;if(a<Math.PI)return null;
 const N=bnd.length-1;let k=0;for(;k<N;k++){if(a<bnd[k+1]+.03*Math.sin(ri*9+k*2.3))break}k=Math.min(k,N-1);const t2=th[k],ro=Math.hypot(x/(rx+t2),(y+1)/(ry+t2*.92));if(ro>1)return null;return[k,ri,a]}
/* passe de modelé : contour, joints, reflet haut-gauche, ombre bas-droite ; grain() ajoute la matière */
function pxShade(D,base,R,grain){const OUT='#120c16';
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const v=D.at(i,j);
  if(v<0){let n=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]])if(D.at(i+di,j+dj)>=0)n++;if(n)D.P(i,j,OUT);continue}
  const b=base[v];if(!b)continue;const up=D.at(i,j-1),lf=D.at(i-1,j),dn=D.at(i,j+1),rt=D.at(i+1,j);
  if((rt>=0&&rt!==v)||(dn>=0&&dn!==v)){D.P(i,j,shadeC(b,-.55));continue}
  let c;if(up!==v||lf!==v)c=shadeC(b,.36);else if(dn!==v||rt!==v)c=shadeC(b,-.36);else if(D.at(i,j-2)!==v||D.at(i-2,j)!==v)c=shadeC(b,.15);else{c=grain?grain(i,j,v,b):b;const u=R();if(u<.07)c=shadeC(c,-.12);else if(u<.12)c=shadeC(c,.1)}
  D.P(i,j,c)}}
function pxErode(D,R,p2,p1){const cut=[];for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){if(D.at(i,j)<0)continue;let e=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]])if(D.at(i+di,j+dj)===-1)e++;if(e>=2&&R()<p2)cut.push([i,j]);else if(e===1&&R()<p1)cut.push([i,j])}for(const[i,j]of cut)D.set(i,j,-1)}
function pxDraw(D,pulse){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(D.cv,D.X0,D.Y0,D.GW*D.C,D.GH*D.C);
 if(D.hasEm){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.max(0,pulse);ctx.drawImage(D.em,D.X0,D.Y0,D.GW*D.C,D.GH*D.C);ctx.globalAlpha=Math.max(0,pulse)*.55;ctx.filter='blur(3px)';ctx.drawImage(D.em,D.X0,D.Y0,D.GW*D.C,D.GH*D.C);ctx.filter='none'}ctx.restore()}

/* ---------- boutique : bois arrondi et abîmé ---------- */
function shopPix(hw,sd){const key='shop|'+hw+'|'+sd;if(PXD[key])return PXD[key];const D=pxGrid(hw,26,6),R=mulberry(sd|0),WOOD=['#8a5a2e','#9a6834','#7a4e26','#a8743c'];
 /* deux épaisseurs de planches cintrées, joints décalés */
 const L1=[],L2=[];{let a=Math.PI;while(a<Math.PI*2-.01){L1.push(a);a+=.42+R()*.18}L1.push(Math.PI*2)}{let a=Math.PI+.2;L2.push(Math.PI);while(a<Math.PI*2-.15){L2.push(a);a+=.45+R()*.2}L2.push(Math.PI*2)}
 const th1=L1.map(()=>7),th2=L2.map(()=>13);
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j);const a=ringAt(x,y,hw,L1,th1);if(a){D.set(i,j,a[0]);continue}const b=ringAt(x,y,hw,L2,th2);if(b){D.set(i,j,20+b[0]);continue}
  /* poteaux */
  for(const sx of[-1,1]){const xa=sx>0?hw+1:-hw-13,xb=xa+12;if(y>=-2&&y<WT/2+3&&x>=xa&&x<xb)D.set(i,j,sx>0?41:40)}}
 /* une planche extérieure cassée : morceau arraché aux bords déchiquetés */
 const brk=20+1+Math.floor(R()*(L2.length-3));for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){if(D.at(i,j)!==brk)continue;const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,L2,th2);if(!a)continue;const u=(a[2]-L2[brk-20])/(L2[brk-19]-L2[brk-20]);if(u>.35+R()*.25&&a[1]>1.12+R()*.05)D.set(i,j,-1)}
 pxErode(D,R,.3,.03);
 const base={};for(let k=0;k<L1.length;k++)base[k]=WOOD[Math.floor(R()*4)];for(let k=0;k<L2.length;k++)base[20+k]=shadeC(WOOD[Math.floor(R()*4)],-.08);base[40]=base[41]=shadeC('#7a4e26',.02);
 /* fil du bois : lignes qui suivent la courbe (anneau) ou la hauteur (poteaux) */
 const grain=(i,j,v,b)=>{const[x,y]=D.xy(i,j);let s;if(v>=40){s=Math.floor((x+hw*2+(R()<.1?2:0))/2.5)}else{const r=Math.hypot(x/(hw+1),(y+1)/((WT/2+1)*.92));s=Math.floor(r*(hw+1)/2.4+(R()<.08?1:0))}return(s+v)%3===0?shadeC(b,-.2):b};
 pxShade(D,base,R,grain);
 /* échardes autour de la cassure */
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){if(D.at(i,j)!==-1)continue;let n=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]])if(D.at(i+di,j+dj)===brk)n++;if(n&&R()<.3)D.P(i,j,'#d8a868')}
 /* fissures */
 for(let q=0;q<2;q++){const v=Math.floor(R()*L1.length);let n=0;for(let j=2;j<D.GH-2&&n<6;j++)for(let i=2;i<D.GW-2&&n<6;i++)if(D.at(i,j)===v&&R()<.04){D.P(i,j,shadeC(base[v],-.5));n++}}
 /* clous aux extrémités des planches */
 const nail=(x,y)=>{const[i,j]=D.ij(x,y);if(D.at(i,j)<0)return;D.P(i,j,'#d8d8e0');D.P(i+1,j+1,'#3a3040')};
 const rx=hw+1,ry=(WT/2+1)*.92;for(const[L,r0]of[[L1,1.08],[L2,1.24]])for(let k=1;k<L.length-1;k++){for(const da of[-.07,.07]){const a=L[k]+da;nail(Math.cos(a)*rx*r0,Math.sin(a)*ry*r0-1)}}
 for(const sx of[-1,1])for(const y of[2,14]){nail(sx*(hw+7),y)}
 /* enseigne suspendue : planchette avec une pièce */
 {const sy=-WT/2+3,sw=11,sh=7,[ci,cj]=D.ij(0,sy);for(const sx of[-1,1])for(let k=0;k<3;k++)D.P(ci+sx*(sw-3),cj-3+k,k%2?'#6a6a78':'#9a9aa8');
  for(let dj=0;dj<sh;dj++)for(let di=-sw;di<=sw;di++){const edge=dj===0||dj===sh-1||Math.abs(di)===sw;D.P(ci+di,cj+dj,edge?'#120c16':dj===1?'#b07a40':(di+dj)%4===0?'#7a4e26':'#9a6834')}
  const cc=[[0,2],[-1,2],[1,2],[-2,3],[2,3],[-2,4],[2,4],[-1,5],[0,5],[1,5],[-1,3],[0,3],[1,3],[-1,4],[0,4],[1,4]];for(const[di,dj]of cc)D.P(ci+di,cj+dj,Math.abs(di)===2||dj===5?'#b8860b':'#ffd84a');D.P(ci,cj+3,'#fff6c0');D.P(ci,cj+4,'#b8860b')}
 /* lanterne sur le poteau droit */
 {const[ci,cj]=D.ij(hw+7,-6);for(let dj=-1;dj<=5;dj++)for(let di=-2;di<=2;di++){const fr=Math.abs(di)===2||dj===-1||dj===5;D.P(ci+di,cj+dj,fr?'#2a2030':'#ffcf6a');if(!fr)D.P(ci+di,cj+dj,'#ffcf6a',true)}D.P(ci,cj-2,'#2a2030');D.P(ci,cj-3,'#6a6a78');D.hasEm=true}
 return PXD[key]=D}
/* ---------- arène : arche de donjon et herse ---------- */
function arenePix(hw,sd,RK){const key='arene|'+hw+'|'+sd+'|'+RK[0];if(PXD[key])return PXD[key];const D=pxGrid(hw,26,6),R=mulberry(sd|0),N=9,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.08:0));for(let k=0;k<N;k++)th.push(k===(N>>1)?20:13+Math.floor(R()*4));
 const jb=[];for(const sx of[-1,1]){const hs=[];let y=-2;while(y<WT/2+3){const h=Math.min(WT/2+3-y,7+Math.floor(R()*5));hs.push([y,y+h,15+Math.floor(R()*3)]);y+=h}jb.push(hs)}
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[0]);continue}
  for(let s2=0;s2<2;s2++){const sx=s2?1:-1;jb[s2].forEach(([y0,y1,w],q)=>{const xa=sx>0?hw+1:-hw-1-w;if(y>=y0&&y<y1&&x>=xa&&x<xa+w)D.set(i,j,10+s2*10+q)})}}
 pxErode(D,R,.35,.03);
 const stone=shadeC(RK[0],-.12),base={};for(let k=0;k<N;k++)base[k]=k===(N>>1)?shadeC(stone,.15):shadeC(stone,(R()-.5)*.3);for(let q=0;q<30;q++){base[10+q]=shadeC(stone,(R()-.5)*.3-.05);base[20+q]=shadeC(stone,(R()-.5)*.3-.05)}
 pxShade(D,base,R);
 /* épées croisées sur la clé de voûte */
 {const am=(bnd[4]+bnd[5])/2,mr=1.22,[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);for(let k=-3;k<=3;k++){D.P(ci+k,cj+k,'#e8eef8');D.P(ci+k,cj-k,'#e8eef8')}for(const s of[-1,1]){D.P(ci+s*4,cj+4,'#8a5a2e');D.P(ci+s*3,cj+2,'#c0a060');D.P(ci+s*2,cj+3,'#c0a060')}}
 /* bannières rouges sur les piédroits */
 for(const sx of[-1,1]){const[ci,cj]=D.ij(sx*(hw+9),-1);for(let dj=0;dj<12;dj++)for(let di=-3;di<=3;di++){if(dj>=9&&Math.abs(di)<dj-8)continue;const edge=Math.abs(di)===3||dj===0;D.P(ci+di,cj+dj,edge?'#5a1018':di===-2?'#d84a4a':'#a8202a')}D.P(ci,cj+4,'#ffd0a0');D.P(ci-1,cj+5,'#ffd0a0');D.P(ci+1,cj+5,'#ffd0a0');D.P(ci,cj+6,'#ffd0a0');for(let di=-4;di<=4;di++)D.P(ci+di,cj-1,'#3a2a20')}
 return PXD[key]=D}
const GATES={};
function drawPortcullis(hw,open){/* herse : barreaux de fer en pixels de 3 px, glissant vers le haut dans l'arche */
 ctx.save();ctx.beginPath();ctx.moveTo(-hw,WT/2+3);ctx.lineTo(-hw,-3);ctx.quadraticCurveTo(-hw,-WT/2-3,0,-WT/2-3);ctx.quadraticCurveTo(hw,-WT/2-3,hw,-3);ctx.lineTo(hw,WT/2+3);ctx.closePath();ctx.clip();
 const p=3,oy=-Math.round(open*(WT+9)/p)*p,top=-WT/2-6+oy,bot=WT/2+3+oy,x0=-Math.floor(hw/12)*12;
 for(let y=top+9;y<bot-3;y+=12){ctx.fillStyle='#120c16';ctx.fillRect(-hw,y-p,2*hw,p*3);ctx.fillStyle='#4a4a58';ctx.fillRect(-hw,y,2*hw,p);ctx.fillStyle='#7a7a8a';ctx.fillRect(-hw,y-p+p,2*hw,1)}
 for(let x=x0;x<hw;x+=12){ctx.fillStyle='#120c16';ctx.fillRect(x-p,top,p*3,bot-top+p*2);ctx.fillStyle='#4a4a58';ctx.fillRect(x,top,p,bot-top);ctx.fillStyle='#9a9aaa';ctx.fillRect(x,top,1,bot-top);
  ctx.fillStyle='#8a8a9a';ctx.fillRect(x,bot,p,p);ctx.fillStyle='#120c16';ctx.fillRect(x,bot+p,p,p);
  for(let y=top+9;y<bot-3;y+=12){ctx.fillStyle='#c8c8d8';ctx.fillRect(x,y,p,p)}}
 ctx.restore()}
/* ---------- capture : sanctuaire turquoise et ball ---------- */
function capPix(hw,sd){const key='cap|'+hw+'|'+sd;if(PXD[key])return PXD[key];const D=pxGrid(hw,30,6),R=mulberry(sd|0),N=9,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.08:0));for(let k=0;k<N;k++)th.push(k===(N>>1)?14:12+Math.floor(R()*4));
 const jb=[];for(const sx of[-1,1]){const hs=[];let y=-2;while(y<WT/2+3){const h=Math.min(WT/2+3-y,7+Math.floor(R()*5));hs.push([y,y+h,14+Math.floor(R()*3)]);y+=h}jb.push(hs)}
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[0]);continue}
  for(let s2=0;s2<2;s2++){const sx=s2?1:-1;jb[s2].forEach(([y0,y1,w],q)=>{const xa=sx>0?hw+1:-hw-1-w;if(y>=y0&&y<y1&&x>=xa&&x<xa+w)D.set(i,j,10+s2*10+q)})}}
 pxErode(D,R,.3,.03);
 const ST=['#3a7a84','#2e6a76','#467f8a','#336e7c'],base={};for(let k=0;k<N;k++)base[k]=ST[Math.floor(R()*4)];for(let q=0;q<30;q++){base[10+q]=shadeC(ST[Math.floor(R()*4)],-.08);base[20+q]=shadeC(ST[Math.floor(R()*4)],-.08)}
 pxShade(D,base,R);
 /* runes cyan dans quelques pierres (calque lumineux) */
 const runes=[[[0,-2],[0,-1],[0,0],[0,1],[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1],[1,-1],[-1,1]],[[0,-2],[-1,-1],[1,-1],[0,0],[0,1],[0,2]]];
 for(const k of[1,3,5,7]){const am=(bnd[k]+bnd[k+1])/2,mr=1+th[k]/2/(hw+1),[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);for(const[di,dj]of runes[k%3]){D.P(ci+di,cj+dj,'#0e3a44');D.P(ci+di,cj+dj,'#6af0ff',true)}}
 for(const sx of[-1,1]){const[ci,cj]=D.ij(sx*(hw+8),10);for(const[di,dj]of runes[1]){D.P(ci+di,cj+dj,'#0e3a44');D.P(ci+di,cj+dj,'#6af0ff',true)}}
 /* lierre sur les piédroits */
 for(const sx of[-1,1]){const[ci,cj]=D.ij(sx*(hw+2),-6);let i2=ci;for(let k=0;k<16;k++){if(k%3===0)i2+=R()<.5?1:-1;D.P(i2,cj+k,'#2e7a34');if(k%3===1){D.P(i2+1,cj+k,'#6fcf5a');D.P(i2+2,cj+k,'#4aa848');D.P(i2-1,cj+k-1,'#6fcf5a')}}}
 /* grande Cupule en clé de voûte : dessinée en petit puis recopiée pixel par pixel (gemme lumineuse) */
 {const mr=1+th[4]/(hw+1),[ci,cj]=D.ij(0,-(WT/2+1)*.92*mr-1+1),S=8,tc=document.createElement('canvas');tc.width=tc.height=S;const tg=tc.getContext('2d');if(typeof sprC==='function'){const PP=cupPal('basic'),cp=sprC('cup:S:basic:c',CUPS.S.cap,PP),bd=sprC('cup:S:basic:b',CUPS.S.body,PP);tg.drawImage(cp,0,0);tg.drawImage(bd,0,cp.height)}else drawCupule(tg,S/2,S/2+1,5,'basic',0,0);
  const im=tg.getImageData(0,0,S,S).data;for(let py=0;py<S;py++)for(let px=0;px<S;px++){const o=(py*S+px)*4;if(im[o+3]<120)continue;const col=`rgb(${im[o]},${im[o+1]},${im[o+2]})`;D.P(ci-S/2+px,cj-S/2+py,col);if(im[o+2]>200&&im[o+1]>190&&im[o]<190)D.P(ci-S/2+px,cj-S/2+py,'#7af4ff',true)}
  for(let py=0;py<S;py++)for(let px=0;px<S;px++){const o=(py*S+px)*4;if(im[o+3]>=120)continue;let n=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=((py+dy)*S+(px+dx))*4;if(px+dx>=0&&px+dx<S&&py+dy>=0&&py+dy<S&&im[q+3]>=120)n++}if(n)D.P(ci-S/2+px,cj-S/2+py,'#120c16')}}
 D.hasEm=true;return PXD[key]=D}


/* ---------- trésor : chambre forte cerclée d'or, gemme, pièces ---------- */
function tresorPix(hw,sd){const key='tres|'+hw+'|'+sd;if(PXD[key])return PXD[key];const D=pxGrid(hw,28,8),R=mulberry(sd|0),N=9,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.06:0));for(let k=0;k<N;k++)th.push(k===(N>>1)?20:15);
 const rx=hw+1;
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[1]<1+3.2/rx?30:a[0]);continue}
  for(const sx of[-1,1]){const xa=sx>0?hw+1:-hw-16;if(y>=-2&&y<WT/2+3&&x>=xa&&x<xa+15){const q=Math.floor((y+2)/9);D.set(i,j,x-xa<3.2&&sx>0||xa+15-x<3.2&&sx<0?31:10+(sx>0?10:0)+q)}}}
 pxErode(D,R,.18,.01);
 const ST=['#3e3848','#36303f','#463f52','#3a3444'],base={30:'#e8b830',31:'#e8b830'};for(let k=0;k<N;k++)base[k]=k===(N>>1)?'#f2c14e':ST[Math.floor(R()*4)];for(let q=0;q<10;q++){base[10+q]=ST[Math.floor(R()*4)];base[20+q]=ST[Math.floor(R()*4)]}
 const grain=(i,j,v,b)=>v===30||v===31?((i+j)%4===0?'#fff0a0':b):b;pxShade(D,base,R,grain);
 /* clous d'or au centre de chaque pierre */
 for(let k=0;k<N;k++){if(k===(N>>1))continue;const am=(bnd[k]+bnd[k+1])/2,mr=1+(th[k]*.62)/rx,[ci,cj]=D.ij(Math.cos(am)*rx*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);D.P(ci,cj,'#ffe27a');D.P(ci+1,cj+1,'#8a6210');D.P(ci,cj,'#ffe27a',true)}
 for(const sx of[-1,1])for(const y of[4,13,22]){const[ci,cj]=D.ij(sx*(hw+9),y);D.P(ci,cj,'#ffe27a');D.P(ci+1,cj+1,'#8a6210')}
 /* gemme taillée sur la clé de voûte */
 {const mr=1+(th[4]*.55)/rx,[ci,cj]=D.ij(0,-(WT/2+1)*.92*mr-1);const gem=[[0,-3,'#ffffff'],[-1,-2,'#ff8aa0'],[0,-2,'#ffd0dc'],[1,-2,'#ff5a7a'],[-2,-1,'#ff5a7a'],[-1,-1,'#ff8aa0'],[0,-1,'#ffffff'],[1,-1,'#e8304a'],[2,-1,'#b81a34'],[-2,0,'#e8304a'],[-1,0,'#ff5a7a'],[0,0,'#e8304a'],[1,0,'#b81a34'],[2,0,'#8a1024'],[-1,1,'#b81a34'],[0,1,'#8a1024'],[1,1,'#8a1024'],[0,2,'#5a0a18']];
  for(const[di,dj]of[[0,-4],[-1,-3],[1,-3],[-2,-2],[2,-2],[-3,-1],[3,-1],[-3,0],[3,0],[-2,1],[2,1],[-1,2],[1,2],[0,3]])D.P(ci+di,cj+dj,'#120c16');for(const[di,dj,c]of gem){D.P(ci+di,cj+dj,c);if(c==='#ffffff'||c==='#ffd0dc')D.P(ci+di,cj+dj,'#ffe0ea',true)}}
 /* tas de pièces au pied */
 for(const sx of[-1,1]){const[ci,cj]=D.ij(sx*(hw+20),WT/2+1);const pile=[[0,0],[2,0],[-2,0],[4,0],[-1,-1],[1,-1],[3,-1],[0,-2],[2,-2],[1,-3]];for(const[di,dj]of pile){const x=ci+di*sx,y=cj+dj;D.P(x-1,y,'#120c16');D.P(x,y,'#e8b830');D.P(x+1,y,'#8a6210');D.P(x,y-1,'#fff0a0');D.P(x,y+1,'#120c16')}D.P(ci+sx,cj-3,'#ffffff',true)}
 D.hasEm=true;return PXD[key]=D}
/* ---------- autel de l'œuf : pierre d'ivoire gravée, drapé pourpre, œuf, bougies ---------- */
function autelPix(hw,sd){const key='aut|'+hw+'|'+sd;if(PXD[key])return PXD[key];const D=pxGrid(hw,28,6),R=mulberry(sd|0),N=7,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.08:0));for(let k=0;k<N;k++)th.push(k===(N>>1)?17:13+Math.floor(R()*3));
 const jb=[];for(const sx of[-1,1]){const hs=[];let y=-2;while(y<WT/2+3){const h=Math.min(WT/2+3-y,8+Math.floor(R()*5));hs.push([y,y+h,14]);y+=h}jb.push(hs)}
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[0]);continue}
  for(let s2=0;s2<2;s2++){const sx=s2?1:-1;jb[s2].forEach(([y0,y1,w],q)=>{const xa=sx>0?hw+1:-hw-1-w;if(y>=y0&&y<y1&&x>=xa&&x<xa+w)D.set(i,j,10+s2*10+q)})}}
 pxErode(D,R,.3,.03);
 const IV=['#d8ccb0','#cfc2a4','#e2d8bf','#c8baa0'],base={};for(let k=0;k<N;k++)base[k]=IV[Math.floor(R()*4)];for(let q=0;q<10;q++){base[10+q]=shadeC(IV[Math.floor(R()*4)],-.06);base[20+q]=shadeC(IV[Math.floor(R()*4)],-.06)}
 pxShade(D,base,R);
 /* runes gravées */
 const runes=[[[0,-1],[0,0],[0,1],[-1,-1],[1,-1]],[[-1,0],[0,-1],[1,0],[0,1]],[[0,-1],[0,0],[0,1],[1,1],[-1,1]]];
 for(const k of[1,2,4,5]){const am=(bnd[k]+bnd[k+1])/2,mr=1+(th[k]*.55)/(hw+1),[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);for(const[di,dj]of runes[k%3]){D.P(ci+di,cj+dj,'#7a2030');D.P(ci+di,cj+dj,'#ff6a7a',true)}}
 /* drapé pourpre sous l'arche, à festons */
 {const rx=hw+1,ry=(WT/2+1)*.92;for(let i=0;i<D.GW;i++){const[x]=D.xy(i,0);if(Math.abs(x)>hw-2)continue;const yTop=-1-ry*Math.sqrt(Math.max(0,1-(x/rx)**2))+1,fest=4+2.5*Math.abs(Math.sin(x/7)),[,j0]=D.ij(0,yTop),[,j1]=D.ij(0,yTop+fest);for(let j=j0;j<=j1;j++){if(D.at(i,j)>=0)continue;D.P(i,j,j===j1?'#120c16':j===j1-1?'#5a0e1e':(i%3===0?'#8a1a30':'#a8243c'))}}}
 /* œuf moucheté en clé de voûte, qui luit */
 {const mr=1+(th[3]*.5)/(hw+1),[ci,cj]=D.ij(0,-(WT/2+1)*.92*mr-2);for(let dj=-6;dj<=6;dj++)for(let di=-5;di<=5;di++){const e=Math.hypot(di/4.2,(dj-(dj<0?0:0))/(dj<0?5.6:4.6));if(e>1.22)continue;let c;if(e>1)c='#120c16';else{const l=(-di-dj*.8)/6;c=l>.5?'#fffaf0':l>0?'#f4ead6':l>-.5?'#e0d2b4':'#c4b090';if(((di+6)*7+(dj+6)*13)%9===0&&e<.85)c='#9a6a3a'}D.P(ci+di,cj+dj,c);if(e>.95&&e<=1)D.P(ci+di,cj+dj,'#ffb860',true);else if(e<.35&&di<0)D.P(ci+di,cj+dj,'#a07850',true)}}
 D.hasEm=true;return PXD[key]=D}
function drawCandles(hw,time){for(const sx of[-1,1]){const x=Math.round((sx*(hw+8))/3)*3,y=-9;ctx.fillStyle='#120c16';ctx.fillRect(x-4,y-1,8,12);ctx.fillStyle='#f4ead6';ctx.fillRect(x-2,y,4,10);ctx.fillStyle='#fffaf0';ctx.fillRect(x-2,y,2,10);ctx.fillStyle='#e0d2b4';ctx.fillRect(x+2,y+2,2,4);
  const fl=Math.sin(time*13+sx*2)>0?0:2;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y-5,0,x,y-5,18);g.addColorStop(0,'rgba(255,190,90,.45)');g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-5,18,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='#ff8a2a';ctx.fillRect(x-2,y-6+fl/2,4,6-fl/2);ctx.fillStyle='#ffe27a';ctx.fillRect(x-1+(fl?1:0),y-8+fl,2,6-fl);ctx.fillStyle='#ffffff';ctx.fillRect(x,y-4,1,2)}}
/* ---------- machine de fusion : arche d'acier rivetée, deux ampoules (orange, bleue) et un cœur qui bat ---------- */
function fusionPix(hw,sd){const key='fus|'+hw+'|'+sd;if(PXD[key])return PXD[key];const D=pxGrid(hw,28,6),R=mulberry(sd|0),N=7,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N);for(let k=0;k<N;k++)th.push(k===3?17:14);
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[0]);continue}
  for(let s2=0;s2<2;s2++){const sx=s2?1:-1,xa=sx>0?hw+1:-hw-1-14;if(y>=-2&&y<WT/2+3&&x>=xa&&x<xa+14)D.set(i,j,10+s2*10+Math.floor((y+2)/12))}}
 const base={};for(let k=0;k<N;k++)base[k]=k===3?'#a87a34':['#5a6a82','#4e5e76'][k%2];for(let q=0;q<10;q++){base[10+q]=q%2?'#46566c':'#54647c';base[20+q]=base[10+q]}
 pxShade(D,base,R);
 const blob=(ci,cj,rr,c,l)=>{for(let dj=-rr;dj<=rr;dj++)for(let di=-rr;di<=rr;di++){const e=Math.hypot(di,dj);if(e>rr+.3)continue;D.P(ci+di,cj+dj,e>rr-.8?'#10121e':di+dj<-1?l:c);if(e<rr-1.8)D.P(ci+di,cj+dj,di+dj<-1?l:c,true)}};
 for(const k of[0,1,2,4,5,6]){const am=(bnd[k]+bnd[k+1])/2,mr=1+(th[k]*.55)/(hw+1),[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);if(k===1)blob(ci,cj,3,'#ff9f5a','#ffd8b0');else if(k===5)blob(ci,cj,3,'#7ad3ff','#d8f4ff');else{D.P(ci,cj,'#e8b85a');D.P(ci+1,cj+1,'#5a3e18')}}
 {const mr=1+(th[3]*.55)/(hw+1),[ci,cj]=D.ij(0,-(WT/2+1)*.92*mr-1);blob(ci,cj,4,'#7af0e0','#e8fffb')}
 D.hasEm=true;return PXD[key]=D}
/* branchement : remplace les dessins de porte de la boutique, de l'arène et de la capture */
{const ds=doorStyle;doorStyle=function(kind,hw,time,R0,rot){if(!['shop','arene','capture','tresor','autel','fusion'].includes(kind))return ds(kind,hw,time,R0,rot);const sd=Math.floor(R0()*1e6);
 if(kind==='tresor'){ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.2);lg.addColorStop(0,'rgba(255,210,90,.28)');lg.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.2,WT*.75,0,Math.PI,0);ctx.fill();ctx.restore();pxDraw(tresorPix(hw,sd),.55+.45*Math.sin(time*3));return true}
 if(kind==='autel'){ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.1);lg.addColorStop(0,'rgba(255,170,120,.2)');lg.addColorStop(1,'rgba(255,170,120,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.1,WT*.7,0,Math.PI,0);ctx.fill();ctx.restore();pxDraw(autelPix(hw,sd),.5+.35*Math.sin(time*1.6));drawCandles(hw,time);return true}
 if(kind==='fusion'){ctx.save();ctx.globalCompositeOperation='lighter';const pu=.6+.4*Math.sin(time*3),lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.1);lg.addColorStop(0,`rgba(90,230,215,${.22*pu})`);lg.addColorStop(1,'rgba(90,230,215,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.1,WT*.7,0,Math.PI,0);ctx.fill();ctx.restore();pxDraw(fusionPix(hw,sd),pu);return true}
 if(kind==='shop'){ctx.save();ctx.globalCompositeOperation='lighter';const fl=.8+.2*Math.sin(time*7)*Math.sin(time*3.1),lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.1);lg.addColorStop(0,`rgba(255,180,90,${.22*fl})`);lg.addColorStop(1,'rgba(255,180,90,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.1,WT*.7,0,Math.PI,0);ctx.fill();
  const l2=ctx.createRadialGradient(hw+7,-4,0,hw+7,-4,24);l2.addColorStop(0,`rgba(255,200,110,${.45*fl})`);l2.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=l2;ctx.beginPath();ctx.arc(hw+7,-4,24,0,7);ctx.fill();ctx.restore();
  pxDraw(shopPix(hw,sd),.7+.3*fl);return true}
 if(kind==='arene'){const n=G.doorN,r=R(),inA=r&&r.type==='arene';let open;
  if(inA)open=!(r.ar&&r.ar.ph&&r.ar.ph!=='idle'&&r.ar.ph!=='done');else{const a=act();open=!!(n&&((n.ar&&n.ar.ph==='done')||(a&&a.hp>=a.max)))}
  const gk=(G.floor||0)+'|'+(r?r.gx+','+r.gy:'')+'|'+Math.round(rot*100);let g=GATES[gk];if(g==null)g=GATES[gk]=open?1:0;const tg=open?1:0;g+=(tg-g)*.08;if(Math.abs(tg-g)<.01)g=tg;GATES[gk]=g;
  drawPortcullis(hw,g);pxDraw(arenePix(hw,sd,BIO().rock),0);return true}
 if(kind==='capture'){ctx.save();ctx.globalCompositeOperation='lighter';const pu=.6+.4*Math.sin(time*2),lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.15);lg.addColorStop(0,`rgba(90,230,255,${.22*pu})`);lg.addColorStop(1,'rgba(90,230,255,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.15,WT*.7,0,Math.PI,0);ctx.fill();ctx.restore();
  pxDraw(capPix(hw,sd),pu);
  for(let k=0;k<4;k++){const ph=(time*.5+k*.25)%1,x=Math.sin(k*2.1+time*.8)*hw*.6,y=WT/2-ph*WT*.9;ctx.fillStyle=`rgba(150,245,255,${Math.sin(ph*Math.PI)*.8})`;ctx.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,2,2)}return true}}}
