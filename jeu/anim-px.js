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
 if(kind==='atk'&&MFAM[d.id])atkFx(g,MFAM[d.id],dir,k,base,d.pix.pal);
 pxCache.set(key,c);return c}
/* choisit l'animation selon ce que fait la créature */
function pxState(o,an,t,x){const now=performance.now(),en=o.ent;
 if(o.still)return{kind:'still',k:0};
 const hT=en&&en.hurtT?now-en.hurtT:1e9;if(o.flash||hT<320){const p=o.flash?.2:hT/320;return{kind:'hurt',k:p<.45?0:1,shake:p<.7?(Math.floor(now/45)%2?1:-1):0}}
 const aT=en&&en.atkT?now-en.atkT:1e9;if(aT<230){const p=aT/230;return{kind:'atk',k:p<.3?0:p<.7?1:2}}
 if(an.mv||o.walk)return{kind:'walk',k:an.i};
 /* respiration : 2 temps, avec une petite pause, décalée selon la position pour que tout le monde ne respire pas ensemble */
 const ph=(t*1.6+(x||0)*.013)%2;return{kind:'idle',k:ph>.55&&ph<1.25?1:0}}

/* ================= attaques et K.O. propres à chaque famille (créatures redessinées) ================= */
const MFAM={};[[[1,2,3],'mandra'],[[4,5,6],'braise'],[[7,8,9],'goutte'],[[10,11,12],'luciole'],[[13,14,15],'mante'],[[16,17,18],'chouette'],[[19,20],'tatou'],[[21,22],'ecureuil'],[[23,24],'grenouille'],[[25,26],'escargot']].forEach(([L,f])=>L.forEach(i=>MFAM[i]=f));
/* repères dans la grille 32×32 : vers où frappe la créature selon la vue */
const AIM={front:{x:16,y:29,fx:0,fy:1},side:{x:29,y:18,fx:1,fy:0},back:{x:16,y:3,fx:0,fy:-1}};
function atkFx(g,fam,dir,k,base,pal){const P=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(PXPAD+Math.round(x),PXPAD+Math.round(y),w,h)},A=AIM[dir],cx=16,cy=17;
 const ring=(x,y,r,c,n=16,a0=0,a1=6.283,th=1)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1||1);P(x+Math.cos(a)*r,y+Math.sin(a)*r,c,th,th)}};
 const recolor=(map)=>{const im=g.getImageData(0,0,PXN,PXN),D=im.data,M=map.map(([a,b])=>[a,b].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))));for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;for(const[a,b]of M)if(Math.abs(D[i]-a[0])<6&&Math.abs(D[i+1]-a[1])<6&&Math.abs(D[i+2]-a[2])<6){D[i]=b[0];D[i+1]=b[1];D[i+2]=b[2];break}}g.putImageData(im,0,0)};
 switch(fam){
  case'mandra':if(k===0)[[12,5],[20,4],[16,2]].forEach(([x,y])=>P(x,y,'#e0b0ff'));else{const n=k===1?7:4,d0=k===1?3:7;for(let i=0;i<n;i++){const a=i*2.4,r=d0+(i%3)*2;P(A.x+A.fx*r+Math.cos(a)*(3+i%3)-1,A.y+A.fy*r+Math.sin(a)*(2+i%2)-1,i%2?'#b06ae0':'#e0b0ff',2,2)}}break;
  case'braise':recolor([['#ff8a3d','#ffd166'],['#d4501f','#ff8a3d'],['#ffd166','#fff6d0']]);if(k>=1)for(let i=0;i<(k===1?9:5);i++){const a=-2.8+i*.7,r=(k===1?13:16)+(i%2)*2;P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,i%2?'#ffd166':'#ff8a3d')}break;
  case'goutte':if(k===0){P(A.x-A.fx*20+3,A.y-A.fy*20-6,'#e8fbff');P(A.x-A.fx*20+5,A.y-A.fy*20-8,'#a8e4ff')}else{const r=k===1?6:9;if(dir==='side')ring(A.x-4,A.y,r,'#a8e4ff',12,-1.3,1.3,2);else ring(A.x,A.y-(dir==='front'?4:-4),r,'#a8e4ff',12,dir==='front'?.3:3.44,dir==='front'?2.84:5.98,2);[[A.fx*r+2,A.fy*r-3],[A.fx*r-2,A.fy*r+2],[A.fx*(r+3),A.fy*(r+3)]].forEach(([x,y])=>P(A.x+x,A.y+y,'#e8fbff'))}break;
  case'luciole':{const r=k===0?9:k===1?14:17;ring(cx,cy,r,k===2?'#fff6c0':'#fff27a',k===1?24:16);if(k===1)for(let i=0;i<8;i++){const a=i*.785;P(cx+Math.cos(a)*17,cy+Math.sin(a)*17,'#ffffe8',1,1)}}break;
  case'mante':if(k===0){P(dir==='side'?25:9,12,'#ffffff');P(dir==='side'?26:23,11,'#ffffff')}else{const c=k===1?'#ffffff':'#d8c8f0',th=k===1?2:1;if(dir==='side')ring(18,16,12,c,14,-1.2,1.2,th);else if(dir==='front')ring(16,12,15,c,16,.5,2.64,th);else ring(16,20,15,c,16,3.64,5.78,th)}break;
  case'chouette':if(k===0){P(8,4,'#d9b285',2,1);P(24,6,'#f2dcb8',2,1)}else{const d0=k===1?2:6;for(let i=0;i<3;i++){const o=(i-1)*5;if(dir==='side')P(A.x-3+d0,A.y+o,'#ffffff',4,1);else P(A.x+o-1,A.y+(dir==='front'?-1:-2)+A.fy*d0,'#ffffff',1,3)}P(A.x+A.fx*(d0+3)+3,A.y+A.fy*(d0+3)-4,'#d9b285',2,1)}break;
  case'tatou':if(k<2){g.clearRect(0,0,PXN,PXN);const ox=AIM[dir].fx*(k===1?3:0),oy=AIM[dir].fy*(k===1?2:0),X=PXPAD+16+ox,Y=PXPAD+21+oy;
    const C=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(X,Y,r,0,7);g.fill()};C(9.5,pal[0]);C(8.5,pal[3]);g.fillStyle=pal[5];g.fillRect(X-5,Y-6,4,2);g.fillStyle=pal[4];for(let i=-1;i<=1;i++){const s=(i*3+k*2+30)%8-4;g.fillRect(X-8,Y+s,16,1)}g.fillRect(X+2,Y+3,5,3);
    if(k===1){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++)g.fillRect(dir==='side'?X-14-i*2:X-4+i*4,dir==='side'?Y-4+i*4:Y-14+(AIM[dir].fy<0?24:0),dir==='side'?4:1,dir==='side'?1:3)}}break;
  case'ecureuil':if(k===1||k===2){const d0=k===1?1:5,x=A.x+A.fx*d0-1,y=A.y+A.fy*d0-(dir==='front'?6:1);P(x,y,'#4e2c12',3,1);P(x,y+1,'#a8703a',3,2);P(x+1,y-1,'#4e2c12');if(dir==='side')P(x-4,y+1,'#ffffff',3,1)}break;
  case'grenouille':{const m=dir==='side'?{x:22,y:25}:{x:16,y:26};if(dir!=='back'&&k===0){g.fillStyle=pal[0];g.fillRect(PXPAD+m.x-4,PXPAD+m.y-1,8,5);g.fillStyle='#e8d0ff';g.fillRect(PXPAD+m.x-3,PXPAD+m.y,6,3)}if(k===1){const L=dir==='side'?8:5,ex=m.x+A.fx*L,ey=(dir==='back'?4:m.y)+A.fy*L;for(let i=0;i<=L;i++)P(m.x+A.fx*i,(dir==='back'?4:m.y)+A.fy*i,'#ff7aa8');P(ex-1,ey-1,'#ff7aa8',3,3);P(ex,ey,'#ffd0e0')}}break;
  case'escargot':if(k===0){P(14,4,'#7af0ff');P(19,6,'#e8ffff');P(9,9,'#7af0ff')}else{const L=k===1?9:5;[[-2.4],[-1.57],[-.7],[A.fy>0?1.57:A.fx>0?0:-1.57]].forEach(([a],j)=>{let x=cx,y=cy-3;for(let s=0;s<L;s++){x+=Math.cos(a)*1.6+(s%2?1:-1)*Math.sin(a)*1.2;y+=Math.sin(a)*1.6-(s%2?1:-1)*Math.cos(a)*1.2;P(x,y,s%3?'#7af0ff':'#e8ffff')}});if(k===1)P(cx-1,cy-4,'#ffffff',3,3)}break}}
/* K.O. : chaque famille s'écroule à sa façon ; les autres créatures tombent sur le côté */
function koDraw(g,d,o,z){const p=Math.min(1,o.ko.p),an=animPick(o,0,0,0),u=1.25*z,G0=13.5*z,side=an.flip?-1:1,fam=MFAM[d.id]||'tombe';
 const fr=(kind,k)=>{let c=pxFrame(d,an.dir,kind,k,o.corrupt);if(o.sh)c=shinyCv(c,d);return c},dr=c=>g.drawImage(c,-25*z,-29*z,50*z,50*z),R=(x,y,w,h,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.fillRect(x*u,y*u,w*u,h*u)};
 if(an.flip)g.scale(-1,1);
 if(p<.18){g.translate((Math.floor(p*60)%2?1:-1)*u,0);dr(fr('hurt',0));return}
 const q=(p-.18)/.82,fade=q<.55?1:Math.max(0,1-(q-.55)/.45),A0=g.globalAlpha;g.globalAlpha=A0*fade;
 const around=(x,y,fn)=>{g.save();g.translate(x,y);fn();g.translate(-x,-y);g.restore()};
 switch(fam){
  case'fane':case'mandra':around(0,G0,()=>g.scale(1+q*.2,1-q*.65));g.filter=`sepia(${q}) brightness(${1-q*.3})`;g.save();g.translate(0,G0);g.scale(1+q*.2,1-q*.65);g.translate(0,-G0);dr(fr('still',0));g.restore();g.filter='none';
   for(let i=0;i<5;i++){const a=i*1.3;R(Math.cos(a)*(6+q*12),-14+q*22+i*2,2,1,i%2?'#5cc45a':'#a8ea80',A0*(1-q))}break;
  case'braise':g.filter=`grayscale(${Math.min(1,q*1.8)}) brightness(${1-q*.35})`;g.save();g.translate(0,G0);g.scale(1,1-q*.25);g.translate(0,-G0);dr(fr('still',0));g.restore();g.filter='none';
   for(let i=0;i<4;i++){const t=(q*1.4+i*.25)%1,r=(2+t*4)*u;g.globalAlpha=A0*(1-t)*.6;g.fillStyle='#8a8090';g.beginPath();g.arc((i-1.5)*5*u+Math.sin(t*6+i)*2*u,(-14-t*18)*u,r,0,7);g.fill()}break;
  case'goutte':g.save();g.translate(0,G0);g.scale(1+q*.7,Math.max(.18,1-q*.85));g.translate(0,-G0);dr(fr('still',0));g.restore();
   for(let i=0;i<5;i++){const a=-2.6+i*.55,t=Math.min(1,q*1.6);R(Math.cos(a)*(4+t*14),10+Math.sin(a)*(t*12)+t*t*10,1,1,i%2?'#a8e4ff':'#e8fbff',A0*(1-q))}break;
  case'luciole':g.filter=`brightness(${1-q*.55}) grayscale(${q*.6})`;g.save();if(q>.25){g.translate(0,-4*z+q*6*z);g.scale(1,-1);g.translate(0,4*z)}dr(fr('still',0));g.restore();g.filter='none';break;
  case'chouette':g.save();g.translate(0,-4*z);g.scale(1-q*.55,1-q*.55);g.translate(0,4*z);dr(fr('still',0));g.restore();
   for(let i=0;i<9;i++){const a=i*.698+.2,t=Math.min(1,q*1.3),r=4+t*18;R(Math.cos(a)*r,-4+Math.sin(a)*r+t*t*8,2,1,i%3?'#d9b285':'#f2dcb8',A0*(1-q*.8))}break;
  case'tatou':g.save();g.translate(side*q*40*z,0);const rot=Math.floor(q*10)%4;g.translate(0,2.25*z);g.rotate(rot*Math.PI/2);g.translate(0,-2.25*z);dr(fr('atk',0));g.restore();break;
  case'grenouille':g.save();if(q>.12){g.translate(0,6*z);g.scale(1+q*.15,-(1-q*.25));g.translate(0,-6*z)}dr(fr('still',0));g.restore();break;
  case'escargot':g.filter=`grayscale(${Math.min(1,q*1.5)})`;g.save();g.translate(-6*z,G0);g.scale(1-q*.35,1-q*.1);g.translate(6*z,-G0);dr(fr('still',0));g.restore();g.filter='none';
   if(q<.7)for(let i=0;i<4;i++){const a=i*1.7+Math.floor(q*20);R(Math.cos(a)*9,-8+Math.sin(a)*9,1,1,i%2?'#7af0ff':'#e8ffff',A0)}break;
  default:/* tombe sur le côté (mantes, écureuils et toutes les autres) */g.save();g.translate(0,G0);g.rotate(side*Math.PI/2*Math.min(1,q/.22));g.translate(0,-G0);dr(fr('still',0));g.restore();
   if(fam==='mante')for(let i=0;i<5;i++){const t=Math.min(1,q*1.2);R(-8+i*4+Math.sin(t*5+i)*2,-16+t*26+(i%2)*3,2,1,i%2?'#ff9ad5':'#ffd0ea',A0*(1-q))}
   if(fam==='ecureuil'){const t=Math.min(1,q*1.5);R(side*(4+t*14),-10+t*t*22,3,2,'#a8703a',A0);R(side*(4+t*14),-11+t*t*22,3,1,'#4e2c12',A0)}}
 g.globalAlpha=A0}
