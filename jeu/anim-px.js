/* Capture Donjon — jeu/anim-px.js */
/* ================= animations façon Donjon Mystère pour les sprites pixel =================
   À partir des images de marche existantes (face, dos, profil), on fabrique au pixel près :
   - repos : la créature respire (le haut du corps descend d'un pixel, en rythme), avec des pauses ;
   - attaque : elle se ramasse puis se jette vers l'avant à chaque tir ;
   - coup reçu : elle recule, se tasse et rougit un instant, avec un petit tremblement.
   Tout reste sur la grille 32×32, donc le rendu garde son aspect pixel. */
const PXPAD=4,PXN=32+PXPAD*2,pxCache=new Map(),pxBox=new WeakMap();
function pxBounds(c){let b=pxBox.get(c);if(b)return b;const d=c.getContext('2d').getImageData(0,0,32,32).data;let t=32,bo=-1,l=32,r=-1;
 for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(d[(y*32+x)*4+3]>10){if(y<t)t=y;if(y>bo)bo=y;if(x<l)l=x;if(x>r)r=x}
 b=bo<0?{t:0,b:31,l:0,r:31}:{t,b:bo,l,r};pxBox.set(c,b);return b}
/* dessine le sprite en deux tranches : le haut (jusqu'à split) décalé de (ux,uy), le bas de (lx,ly) */
function pxSplit(g,src,split,ux,uy,lx,ly){g.drawImage(src,0,split,32,32-split,PXPAD+lx,PXPAD+split+ly,32,32-split);g.drawImage(src,0,0,32,split,PXPAD+ux,PXPAD+uy,32,split)}
function pxFrame(d,dir,kind,k,cor){const key=d.id+'|'+dir+'|'+kind+'|'+k+'|'+(cor?1:0);let c=pxCache.get(key);if(c)return c;
 const base=animSprite(d,dir,kind==='walk'?k:0,cor),B=pxBounds(base),split=B.t+Math.max(2,Math.floor((B.b-B.t)*.45));
 c=document.createElement('canvas');c.width=c.height=PXN;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const fx=dir==='side'?1:0,fy=dir==='front'?1:dir==='back'?-1:0;
 if(kind==='walk'||kind==='still')g.drawImage(base,PXPAD,PXPAD);
 else if(kind==='idle'){/* 0 : normal · 1 : inspire (haut abaissé d'1 px) */if(k===1)pxSplit(g,base,split,0,1,0,0);else g.drawImage(base,PXPAD,PXPAD)}
 else if(kind==='atk'){
  if(k===0)pxSplit(g,base,split,-fx,1,0,0);/* se ramasse, recule un peu la tête */
  else if(k===1){if(fy===1){/* de face : bond vers nous, légèrement plus grand */g.drawImage(base,PXPAD-1,PXPAD,34,34)}else if(fy===-1)g.drawImage(base,PXPAD,PXPAD-3);else pxSplit(g,base,split,fx*3,fy*3,fx*2,fy*2)}
  else pxSplit(g,base,split,fx,fy,fx,fy)}
 else if(kind==='hurt'){const bx=-fx*2,by=-fy*2;pxSplit(g,base,split,bx-fx,by-fy+1,bx,by);
  g.globalCompositeOperation='source-atop';g.fillStyle=k===0?'rgba(255,70,70,.55)':'rgba(255,70,70,.22)';g.fillRect(0,0,PXN,PXN);g.globalCompositeOperation='source-over'}
 pxCache.set(key,c);return c}
/* choisit l'animation selon ce que fait la créature */
function pxState(o,an,t,x){const now=performance.now(),en=o.ent;
 if(o.still)return{kind:'still',k:0};
 const hT=en&&en.hurtT?now-en.hurtT:1e9;if(o.flash||hT<320){const p=o.flash?.2:hT/320;return{kind:'hurt',k:p<.45?0:1,shake:p<.7?(Math.floor(now/45)%2?1:-1):0}}
 const aT=en&&en.atkT?now-en.atkT:1e9;if(aT<230){const p=aT/230;return{kind:'atk',k:p<.3?0:p<.7?1:2}}
 if(an.mv||o.walk)return{kind:'walk',k:an.i};
 /* respiration : 2 temps, avec une petite pause, décalée selon la position pour que tout le monde ne respire pas ensemble */
 const ph=(t*1.6+(x||0)*.013)%2;return{kind:'idle',k:ph>.55&&ph<1.25?1:0}}
