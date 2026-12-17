/* Capture Donjon — jeu/creature3d.js */
/* ================= créatures pré-rendues en 3D (essai : Feuillon) =================
   Les images viennent de outils/rendu3d.py (modèle 3D en champs de distance, ombrage « toon », palette, contour)
   et sont rangées dans data/creature3d.js. Elles remplacent le sprite dessiné à la main pour les créatures listées
   dans C3D, sauf en chromatique, en corrompu (ennemi) et pour l'animation de K.O., qui gardent l'ancien sprite.
   OPT.c3d = false revient aux sprites d'origine. */
const C3DI={};
function c3dFrame(id,dir,kind,k){const C=C3D[id];if(!C)return null;let I=C3DI[id];if(!I){I=C3DI[id]={img:new Image(),ok:false,cv:{}};I.img.onload=()=>{I.ok=true};I.img.src=C.src}if(!I.ok)return null;
 let key=`${dir}|${kind}|${k}`;if(C.f[key]==null)key=`${dir}|idle|0`;if(C.f[key]==null)return null;if(I.cv[key])return I.cv[key];
 const i=C.f[key],c=document.createElement('canvas');c.width=c.height=C.n;c.getContext('2d').drawImage(I.img,(i%C.cols)*C.n,Math.floor(i/C.cols)*C.n,C.n,C.n,0,0,C.n,C.n);return I.cv[key]=c}
const _drawMon2D=drawMon;
drawMon=function(g,d,x,y,s,o={}){
 if(!d||!C3D[d.id]||o.sh||o.corrupt||o.ko||(typeof OPT!=='undefined'&&OPT.c3d===false))return _drawMon2D(g,d,x,y,s,o);
 const t=performance.now()/1000,an=animPick(o,x,y,t),st=pxState(o,an,t,x),kind=st.kind==='still'?'idle':st.kind,k=st.kind==='still'?0:st.k,F=c3dFrame(d.id,an.dir,kind,k);
 if(!F)return _drawMon2D(g,d,x,y,s,o);
 const z=(d.look&&d.look.size)||1;g.save();g.translate(x,y);g.scale(s,s);
 if(!o.noShadow){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,16,14*z,5,0,0,7);g.fill()}
 g.imageSmoothingEnabled=false;if(an.flip)g.scale(-1,1);if(st.shake)g.translate(st.shake*1.25*z,0);
 g.drawImage(F,-25*z,-29*z,50*z,50*z);if(o.flash){g.globalCompositeOperation='lighter';g.globalAlpha*=.6;g.drawImage(F,-25*z,-29*z,50*z,50*z)}
 g.restore()};
