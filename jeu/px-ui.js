/* Capture Donjon — jeu/px-ui.js */
/* ================= outils d'interface au pixel (charte §1 : grille de 3 px) =================
   pxPlate : plaque à coins coupés (pierre, bois sombre, puits), biseau clair en haut / sombre en bas.
   pxDisc / pxRing : disque et anneau dessinés en lignes de 3 px (pas de cercle lisse).
   pxBar : jauge cerclée de bronze, remplie par paliers de 3 px.
   pxKey : touche de clavier. pxDiamond : petite gemme.
   pxIcon : transforme n'importe quel dessin vectoriel (pièce, cupule, bombe…) en vraie icône pixel art,
   mise en cache : rendu à 1/3 de la taille, transparence tranchée, puis agrandi ×3 sans lissage. */
const PXU=3,pxs=v=>Math.round(v/PXU)*PXU;
function pxR(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
/* plaque : fill = couleur ou 'stone' ; lt/dk = biseau ; out = contour ; gold = contour doré (sélection) */
function pxPlate(x,y,w,h,o={}){x=pxs(x);y=pxs(y);w=pxs(w);h=pxs(h);const p=PXU,out=o.gold?'#e8b85a':o.out||'#0b0810';ctx.save();if(o.alpha!=null)ctx.globalAlpha*=o.alpha;
 if(o.shadow!==false)pxR(x+p,y+p*2,w,h,'rgba(0,0,0,.5)');
 pxR(x+p,y,w-2*p,h,out);pxR(x,y+p,w,h-2*p,out);
 const fx=x+p,fy=y+p,fw=w-2*p,fh=h-2*p;pxR(fx+p,fy,fw-2*p,fh,o.fill==='stone'||!o.fill?'#2a2034':o.fill);pxR(fx,fy+p,fw,fh-2*p,o.fill==='stone'||!o.fill?'#2a2034':o.fill);
 if(o.fill==='stone'||!o.fill){ctx.save();ctx.beginPath();ctx.rect(fx,fy,fw,fh);ctx.clip();ctx.globalAlpha*=.55;ctx.fillStyle=STONE();ctx.fillRect(fx,fy,fw,fh);ctx.restore()}
 const lt=o.lt||'#4a3e5e',dk=o.dk||'#17111f';pxR(fx+p,fy,fw-2*p,p,lt);pxR(fx,fy+p,p,fh-2*p,lt);pxR(fx+p,fy+fh-p,fw-2*p,p,dk);pxR(fx+fw-p,fy+p,p,fh-2*p,dk);
 if(o.gold){pxR(x+p*2,y,w-4*p,p,'#ffe2a0')}
 ctx.restore();return{x,y,w,h}}
function pxDisc(cx,cy,r,col){cx=pxs(cx);cy=pxs(cy);ctx.fillStyle=col;for(let yy=-r;yy<r;yy+=PXU){const dy=yy+PXU/2,q=r*r-dy*dy;if(q<=0)continue;const hw=pxs(Math.sqrt(q));if(hw>0)ctx.fillRect(cx-hw,pxs(cy+yy),hw*2,PXU)}}
/* anneau : fn(dx,dy,d) renvoie la couleur de chaque pixel (ou null) */
function pxRing(cx,cy,r0,r1,fn){cx=pxs(cx);cy=pxs(cy);const R=pxs(r1)+PXU;for(let yy=-R;yy<R;yy+=PXU)for(let xx=-R;xx<R;xx+=PXU){const dx=xx+PXU/2,dy=yy+PXU/2,d=Math.hypot(dx,dy);if(d<r0||d>=r1)continue;const c=fn(dx,dy,d);if(c){ctx.fillStyle=c;ctx.fillRect(cx+xx,cy+yy,PXU,PXU)}}}
const PXBRZ=(dx,dy,d)=>{const v=-dy/d*.8-dx/d*.25;return v>.55?'#ffe2a0':v>.15?'#d8a650':v>-.35?'#a87a34':'#5a3e18'};
function pxBar(x,y,w,h,f,c1,c2,o={}){x=pxs(x);y=pxs(y);w=pxs(w);h=pxs(h);const p=PXU;f=Math.max(0,Math.min(1,f));
 pxR(x-p,y-p,w+2*p,h+2*p,o.frame||'#8a6a42');pxR(x-p,y-p,w+2*p,p,o.frameL||'#c9a060');pxR(x,y,w,h,'#0b0810');
 const fw=pxs(w*f);if(fw>0){pxR(x,y,fw,h,c1);pxR(x,y,fw,p,c2);if(h>=9)pxR(x,y+h-p,fw,p,shade(c1,-.3))}
 if(o.seg){ctx.fillStyle='rgba(0,0,0,.4)';for(let k=1;k<o.seg;k++)ctx.fillRect(pxs(x+w*k/o.seg),y,p,h)}}
function pxKey(cx,cy,label,on){const x=pxs(cx-9),y=pxs(cy-9),p=PXU,s=18;pxR(x,y+p,s,s,'#05030a');pxR(x+p,y,s-2*p,s,on?'#c98a2b':'#4a3d62');pxR(x,y+p,s,s-2*p,on?'#c98a2b':'#4a3d62');pxR(x+p,y+p,s-2*p,s-3*p,'#2a2138');pxR(x+p,y+p,s-2*p,p,'#3e3352');
 ctx.font=F(11,700);ctx.textAlign='center';ctx.fillStyle='#e8def5';ctx.fillText(label,x+s/2,y+13)}
function pxDiamond(cx,cy,col,big){cx=pxs(cx);cy=pxs(cy);const p=PXU;pxR(cx-p,cy-p*2,p*3,p*5,'#0b0810');pxR(cx-p*2,cy-p,p*5,p*3,'#0b0810');pxR(cx,cy-p,p,p*3,col);pxR(cx-p,cy,p*3,p,col);if(big){pxR(cx,cy-p,p,p,'#ffffff')}}
/* pastille arrondie au pixel (compteurs, minuteries) */
function pxPill(cx,cy,w,border,fill){const p=PXU,h=15,x=pxs(cx-w/2),y=pxs(cy-h/2),ww=pxs(w);pxR(x+p,y,ww-2*p,h,border);pxR(x,y+p,ww,h-2*p,border);pxR(x+p,y+p,ww-2*p,h-2*p,fill||'#0b0810');return{x,y,w:ww,h}}

/* ---------- icônes vectorielles → pixel art (cache) ---------- */
const PXIC={};
/* la fabrication se fait au début de l'image suivante (hors de tout découpage ou caméra) : en attendant,
   l'appelant dessine la version vectorielle */
const PXQ=new Map();
function pxIcon(key,S,draw){const c=PXIC[key];if(c)return c;if(!PXQ.has(key))PXQ.set(key,[S,draw]);return null}
function pxFlush(){if(!PXQ.size)return;const L=[...PXQ];PXQ.clear();PXBUILD=true;try{for(const[k,[S,d]]of L)pxBuild(k,S,d)}finally{PXBUILD=false}}
var PXBUILD=false;
function pxBuild(key,S,draw){let c=PXIC[key];if(c)return c;const lw=Math.ceil(S/PXU),lh=lw;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);const keep=ctx.getImageData(0,0,lw,lh);ctx.clearRect(0,0,lw,lh);
 ctx.setTransform(1/PXU,0,0,1/PXU,lw/2,lh/2);ctx.globalAlpha=1;ctx.shadowBlur=0;try{draw()}catch(_){}
 ctx.setTransform(1,0,0,1,0,0);const d=ctx.getImageData(0,0,lw,lh);ctx.putImageData(keep,0,0);ctx.restore();
 const a=d.data;for(let i=0;i<a.length;i+=4){if(a[i+3]>=100){const k=255/a[i+3];a[i]=Math.min(255,a[i]*k);a[i+1]=Math.min(255,a[i+1]*k);a[i+2]=Math.min(255,a[i+2]*k);a[i+3]=255}else a[i+3]=0}
 c=document.createElement('canvas');c.width=lw;c.height=lh;c.getContext('2d').putImageData(d,0,0);return PXIC[key]=c}
function pxIconDraw(c,cx,cy){if(!c)return false;ctx.save();ctx.imageSmoothingEnabled=false;const w=c.width*PXU,h=c.height*PXU;ctx.drawImage(c,pxs(cx-w/2),pxs(cy-h/2),w,h);ctx.restore()}
/* icône pixel d'une image déjà dessinée (icônes de capacités peintes) */
function pxFromImg(key,img,S){let c=PXIC[key];if(c)return c;const lw=Math.ceil(S/PXU);c=document.createElement('canvas');c.width=c.height=lw;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(img,0,0,lw,lw);
 const d=g.getImageData(0,0,lw,lw),a=d.data;for(let i=0;i<a.length;i+=4){if(a[i+3]>=110){const k=255/a[i+3];a[i]=Math.min(255,a[i]*k);a[i+1]=Math.min(255,a[i+1]*k);a[i+2]=Math.min(255,a[i+2]*k);a[i+3]=255}else a[i+3]=0}g.putImageData(d,0,0);return PXIC[key]=c}

const _drawFramePx=draw;draw=function(){pxFlush();_drawFramePx()};
