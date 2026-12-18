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

/* ================= attaques et K.O. propres à chaque famille (créatures redessinées) =================
   MFAM : numéro → famille ; FSTY : famille → [effet d'attaque, couleur 1, couleur 2, façon de tomber K.O.] */
const MFAM={};[[[1,2,3],'mandra'],[[4,5,6],'braise'],[[7,8,9],'goutte'],[[10,11,12],'luciole'],[[13,14,15],'mante'],[[16,17,18],'chouette'],[[19,20],'tatou'],[[21,22],'ecureuil'],[[23,24],'grenouille'],[[25,26],'escargot'],
 [[27,28],'bousier'],[[29,30,31],'gila'],[[32,33,34],'limace'],[[35,36],'poulain'],[[37,38],'brasero'],[[39,40],'alpaga'],[[41,42],'meduse'],[[43,44,45],'amanite'],[[46,47],'phasme'],[[48,49],'araignee'],[[50,51],'taupe'],[[52,53],'raton'],[[54,55],'lamantin'],[[56,57],'pangolin'],[[58,59],'bouquetin'],[[60,61,62],'crevette'],[[63,64,65],'poulpe'],[[66,67,68],'kangourou'],[[69,70,71],'chardon'],[[72,73],'rascasse'],[[74,75,76],'geode'],[[77,78],'caracal'],[[79,80],'nautile'],[[81,82],'ampoule'],[[83],'calao'],[[84,85],'coucou'],[[86,87],'narval'],[[88,89],'sangsue'],[[90,91],'oursin'],[[92,93,94],'bocal'],[[95],'stele'],[[96,97],'horloge'],[[98,99],'bernard'],[[100,101],'pile'],[[102,103],'bonsai'],[[104,105],'suricate'],[[106],'flamant'],[[107],'morse'],[[108],'paresseux'],[[109,110],'vesse'],[[111,112],'forteresse'],[[113],'lapine'],[[114],'mousse'],[[115],'hippo'],[[116,117],'anguille'],[[118,119],'baudroie'],[[120,121],'anemone'],[[122],'bulle'],[[123],'libellule'],[[124],'flocon'],[[125],'colibri'],[[126],'lanterne'],[[127],'fourmilion'],[[128],'yack'],[[129,130],'volant'],[[131],'baleine'],[[132],'cameleon'],[[133],'loir'],[[134],'loireau'],[[135],'loirelec'],[[136],'loirfeu'],[[137],'jouet'],[[138,139],'cuirasse'],[[140,141],'fossile'],[[142],'archeo'],[[143],'wombat'],[[144],'raie'],[[145],'cerfvolant'],[[146],'soleil'],[[147,148,149],'dragon'],[[150],'cerf'],[[151],'planete']].forEach(([L,f])=>L.forEach(i=>MFAM[i]=f));
const FSTY={mandra:['spores','#b06ae0','#e0b0ff','fane'],braise:['braise','#ffd166','#ff8a3d','eteint'],goutte:['splash','#a8e4ff','#e8fbff','flaque'],luciole:['ring','#fff27a','#ffffe8','lumiere'],
 mante:['slash','#ffffff','#d8c8f0','tombe:#ff9ad5:#ffd0ea'],chouette:['gust','#ffffff','#d9b285','plumes:#d9b285:#f2dcb8'],tatou:['ball','',''],ecureuil:['throw','#a8703a','#4e2c12','tombe:#a8703a:gland'],grenouille:['tongue','#ff7aa8','#e8d0ff','dos'],escargot:['arcs','#7af0ff','#e8ffff','grisaille'],
 bousier:['dirt','#a8744a','#d4a070','dos'],gila:['spit','#a6e05a','#5aa02a','tombe'],limace:['spores','#3ad0c0','#b05ae8','flaque:#3ad0c0:#a0fff0'],poulain:['stars','#fff1a8','#ffc8e6','plumes:#fff6fb:#e6cfe6'],brasero:['braise','#ffd84a','#ff7a2a','eteint'],
 alpaga:['spit','#ffffff','#e8e8f0','tombe'],meduse:['spores','#a6e05a','#d8ffa0','flaque:#c07af0:#f0d0ff'],amanite:['spores','#d08af0','#ffe680','fane'],phasme:['slash','#b8f08a','#7acb4a','tombe:#7acb4a:#b8f08a'],araignee:['web','#e8e8f0','#a6e05a','dos'],taupe:['dirt','#a8744a','#7a4e2e','terre'],raton:['claws','#ffffff','#c8c8d4','tombe'],
 lamantin:['splash','#a8e4ff','#e8fbff','dos'],pangolin:['punch','#ffffff','#ffd84a','tombe:etoiles'],bouquetin:['braise','#ffd166','#ff8a3d','eteint'],crevette:['punch','#ffd84a','#ff5a5a','dos'],poulpe:['psy','#ff8ae0','#7af0ff','lumiere'],
 kangourou:['punch','#ffffff','#ff5a5a','tombe:etoiles'],chardon:['spores','#c07af0','#e8f0c8','fane'],rascasse:['spores','#a6e05a','#fff4ec','dos'],geode:['dirt','#b06aff','#8a7a66','tombe:#b06aff:#e8c8ff'],caracal:['braise','#ffd84a','#ff7a2a','eteint'],
 nautile:['psy','#ff8ae0','#c0b8f8','lumiere'],ampoule:['arcs','#fff6c0','#7af0ff','grisaille'],calao:['gust','#ffffff','#ffd84a','plumes:#3a3440:#f4ecd8'],coucou:['gust','#ffffff','#a8845a','plumes:#a8845a:#f0e0c8'],narval:['splash','#c8f0ff','#ffffff','dos'],sangsue:['spit','#c0f080','#8a4ab0','flaque:#6a8a4a:#c0f080'],oursin:['spores','#b08ae0','#c8f0ff','flaque:#7a4ab0:#b08ae0'],bocal:['psy','#b8f0d8','#e0a8ff','plumes:#b8f0d8:#e0a8ff'],stele:['dirt','#8a8a8a','#7af0ff','tombe:#8a8a8a:#7af0ff'],horloge:['psy','#ff8ae0','#ffd84a','tombe:etoiles'],bernard:['punch','#ffffff','#ff7a5a','dos'],pile:['arcs','#7af0ff','#ffd84a','grisaille'],bonsai:['psy','#a8ea80','#ff8ae0','fane'],suricate:['dirt','#e0c080','#b8984a','terre'],flamant:['punch','#ffffff','#ff8ab8','tombe:etoiles'],morse:['punch','#ffffff','#3a5aa8','dos'],paresseux:['claws','#e8e0d0','#9a8a70','tombe'],vesse:['spores','#a6e05a','#d8c8a0','fane'],forteresse:['dirt','#9a8a7a','#5a9a4a','tombe:#9a8a7a:#c8baa8'],lapine:['stars','#ff9ab0','#6abf5a','tombe:#ff9ab0:#fff4f0'],mousse:['spores','#ffd84a','#ff9ad5','fane'],hippo:['spit','#a8e4ff','#ffffff','tombe'],anguille:['splash','#ffe04a','#8ab0ff','tombe'],baudroie:['ring','#9affea','#e8fffa','dos'],anemone:['psy','#ff5aa8','#7af0ff','flaque:#ff5aa8:#ffb0d8'],bulle:['stars','#ff9ad5','#a8c8ff','plumes:#d8f0ff:#ff9ad5'],libellule:['gust','#d8f0ff','#2ab0c8','tombe'],flocon:['stars','#c8f0ff','#ffffff','plumes:#c8f0ff:#ffffff'],colibri:['arcs','#7af0ff','#4ae0a0','plumes:#4ae0a0:#a0f8d0'],lanterne:['braise','#ffd84a','#ff7a2a','eteint'],fourmilion:['dirt','#e0c080','#b8984a','dos'],yack:['dirt','#a8744a','#6a5444','tombe'],volant:['splash','#a8d0ff','#e8fbff','dos'],baleine:['splash','#e8f8ff','#a8d8f0','dos'],cameleon:['tongue','#ff7aa8','#b8f08a','tombe'],loir:['gust','#ffffff','#c8a888','tombe'],loireau:['splash','#a0fff0','#e8fbff','flaque:#7ab8e8:#a0fff0'],loirelec:['arcs','#7af0ff','#ffd84a','grisaille'],loirfeu:['braise','#ffd84a','#ff7a2a','eteint'],jouet:['punch','#ffffff','#ffd84a','tombe:etoiles'],cuirasse:['punch','#ffffff','#f4ecd8','dos'],fossile:['splash','#a0d0d0','#e8fbff','dos'],archeo:['gust','#ffffff','#c86a3a','plumes:#8a7a6a:#c86a3a'],wombat:['punch','#ffffff','#c8d8ff','tombe:etoiles'],raie:['stars','#c8f0ff','#7af0ff','plumes:#c8f0ff:#ffffff'],cerfvolant:['arcs','#7af0ff','#ffd84a','grisaille'],soleil:['braise','#fff4b0','#ff7a2a','eteint'],dragon:['psy','#7af0ff','#b8a0f8','tombe:#7af0ff:#e8ffff'],cerf:['stars','#fff4b0','#ff8ae0','lumiere'],planete:['stars','#ffd84a','#ff9ad5','lumiere']};
/* repères dans la grille 32×32 : vers où frappe la créature selon la vue */
const AIM={front:{x:16,y:29,fx:0,fy:1},side:{x:29,y:18,fx:1,fy:0},back:{x:16,y:3,fx:0,fy:-1}};
function atkFx(g,fam,dir,k,base,pal){const S=FSTY[fam];if(!S)return;const[sty,c1,c2]=S,P=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(PXPAD+Math.round(x),PXPAD+Math.round(y),w,h)},A=AIM[dir],cx=16,cy=17;
 const ring=(x,y,r,c,n=16,a0=0,a1=6.283,th=1)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1||1);P(x+Math.cos(a)*r,y+Math.sin(a)*r,c,th,th)}};
 const recolor=(map)=>{const im=g.getImageData(0,0,PXN,PXN),D=im.data,M=map.map(([a,b])=>[a,b].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))));for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;for(const[a,b]of M)if(Math.abs(D[i]-a[0])<6&&Math.abs(D[i+1]-a[1])<6&&Math.abs(D[i+2]-a[2])<6){D[i]=b[0];D[i+1]=b[1];D[i+2]=b[2];break}}g.putImageData(im,0,0)};
 const front=(d0)=>({x:A.x+A.fx*d0,y:A.y+A.fy*d0-(dir==='front'?4:0)});
 switch(sty){
  case'spores':if(k===0)[[12,5],[20,4],[16,2]].forEach(([x,y])=>P(x,y,c2));else{const n=k===1?7:4,d0=k===1?3:7;for(let i=0;i<n;i++){const a=i*2.4,r=d0+(i%3)*2;P(A.x+A.fx*r+Math.cos(a)*(3+i%3)-1,A.y+A.fy*r+Math.sin(a)*(2+i%2)-1,i%2?c1:c2,2,2)}}break;
  case'braise':recolor([['#ff8a3d','#ffd166'],['#d4501f','#ff8a3d'],['#ffd166','#fff6d0'],['#ff7a2a','#ffd84a'],['#d4401a','#ff7a2a']]);if(k>=1)for(let i=0;i<(k===1?9:5);i++){const a=-2.8+i*.7,r=(k===1?13:16)+(i%2)*2;P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,i%2?c1:c2)}break;
  case'splash':if(k===0){P(A.x-A.fx*20+3,A.y-A.fy*20-6,c2);P(A.x-A.fx*20+5,A.y-A.fy*20-8,c1)}else{const r=k===1?6:9;if(dir==='side')ring(A.x-4,A.y,r,c1,12,-1.3,1.3,2);else ring(A.x,A.y-(dir==='front'?4:-4),r,c1,12,dir==='front'?.3:3.44,dir==='front'?2.84:5.98,2);[[A.fx*r+2,A.fy*r-3],[A.fx*r-2,A.fy*r+2],[A.fx*(r+3),A.fy*(r+3)]].forEach(([x,y])=>P(A.x+x,A.y+y,c2))}break;
  case'ring':{const r=k===0?9:k===1?14:17;ring(cx,cy,r,k===2?c2:c1,k===1?24:16);if(k===1)for(let i=0;i<8;i++){const a=i*.785;P(cx+Math.cos(a)*17,cy+Math.sin(a)*17,c2)}}break;
  case'slash':if(k===0){P(dir==='side'?25:9,12,c1);P(dir==='side'?26:23,11,c1)}else{const c=k===1?c1:c2,th=k===1?2:1;if(dir==='side')ring(18,16,12,c,14,-1.2,1.2,th);else if(dir==='front')ring(16,12,15,c,16,.5,2.64,th);else ring(16,20,15,c,16,3.64,5.78,th)}break;
  case'gust':if(k===0){P(8,4,c2,2,1);P(24,6,c2,2,1)}else{const d0=k===1?2:6;for(let i=0;i<3;i++){const o=(i-1)*5;if(dir==='side')P(A.x-3+d0,A.y+o,c1,4,1);else P(A.x+o-1,A.y+(dir==='front'?-1:-2)+A.fy*d0,c1,1,3)}P(A.x+A.fx*(d0+3)+3,A.y+A.fy*(d0+3)-4,c2,2,1)}break;
  case'ball':if(k<2){g.clearRect(0,0,PXN,PXN);const ox=A.fx*(k===1?3:0),oy=A.fy*(k===1?2:0),X=PXPAD+16+ox,Y=PXPAD+21+oy;
    const C=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(X,Y,r,0,7);g.fill()};C(9.5,pal[0]);C(8.5,pal[3]);g.fillStyle=pal[5];g.fillRect(X-5,Y-6,4,2);g.fillStyle=pal[4];for(let i=-1;i<=1;i++){const s=(i*3+k*2+30)%8-4;g.fillRect(X-8,Y+s,16,1)}g.fillRect(X+2,Y+3,5,3);
    if(k===1){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++)g.fillRect(dir==='side'?X-14-i*2:X-4+i*4,dir==='side'?Y-4+i*4:Y-14+(A.fy<0?24:0),dir==='side'?4:1,dir==='side'?1:3)}}break;
  case'throw':if(k===1||k===2){const d0=k===1?1:5,x=A.x+A.fx*d0-1,y=A.y+A.fy*d0-(dir==='front'?6:1);P(x,y,c2,3,1);P(x,y+1,c1,3,2);P(x+1,y-1,c2);if(dir==='side')P(x-4,y+1,'#ffffff',3,1)}break;
  case'tongue':{const m=dir==='side'?{x:22,y:25}:{x:16,y:26};if(dir!=='back'&&k===0){g.fillStyle=pal[0];g.fillRect(PXPAD+m.x-4,PXPAD+m.y-1,8,5);g.fillStyle=c2;g.fillRect(PXPAD+m.x-3,PXPAD+m.y,6,3)}if(k===1){const L=dir==='side'?8:5,y0=dir==='back'?4:m.y,ex=m.x+A.fx*L,ey=y0+A.fy*L;for(let i=0;i<=L;i++)P(m.x+A.fx*i,y0+A.fy*i,c1);P(ex-1,ey-1,c1,3,3);P(ex,ey,'#ffd0e0')}}break;
  case'arcs':if(k===0){P(14,4,c1);P(19,6,c2);P(9,9,c1)}else{const L=k===1?9:5;[-2.4,-1.57,-.7,A.fy>0?1.57:A.fx>0?0:-1.57].forEach(a=>{let x=cx,y=cy-3;for(let s=0;s<L;s++){x+=Math.cos(a)*1.6+(s%2?1:-1)*Math.sin(a)*1.2;y+=Math.sin(a)*1.6-(s%2?1:-1)*Math.cos(a)*1.2;P(x,y,s%3?c1:c2)}});if(k===1)P(cx-1,cy-4,'#ffffff',3,3)}break;
  case'dirt':{const n=k===0?3:k===1?7:5,sp=k===0?2:k===1?6:10;for(let i=0;i<n;i++){const a=-1.57+(i-(n-1)/2)*.45,r=sp+(i%2)*2;const o=front(2);P(o.x+Math.cos(a)*r*(dir==='side'?.6:1)+(dir==='side'?r*.6:0)-1,o.y+Math.sin(a)*r*.8-(k===2?2:0),i%2?c1:c2,2,2)}}break;
  case'spit':if(k>=1){const d0=k===1?3:8,o=front(d0);P(o.x-1,o.y-1,c1,3,3);P(o.x,o.y-2,c2);if(dir==='side')P(o.x-5,o.y,c1,2,1);else P(o.x,o.y-A.fy*4,c1,1,2)}else{const o=front(-1);P(o.x,o.y,c1)}break;
  case'stars':{const r=k===0?8:k===1?13:16,n=k===1?6:4;for(let i=0;i<n;i++){const a=i*6.283/n+k*.4,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;P(x,y,c1);if(k===1){P(x-1,y,c1);P(x+1,y,c1);P(x,y-1,c1);P(x,y+1,c1);P(x,y,'#ffffff')}else P(x+1,y,c2)}}break;
  case'claws':if(k>=1){const o=front(k===1?1:4);for(let i=0;i<3;i++){const ox=(i-1)*3;for(let s=0;s<5;s++)P(o.x+ox+(dir==='side'?s-2:s-2)*.6+(dir==='side'?-2:0),o.y-4+s+(dir==='side'?ox*.3:0),k===1?c1:c2)}}break;
  case'punch':if(k===0){const o=front(-2);P(o.x,o.y,c2)}else{const o=front(k===1?2:5),r=k===1?4:6;for(let i=0;i<8;i++){const a=i*.785+(k===2?.39:0),L=i%2?r:r*.55;P(o.x+Math.cos(a)*L,o.y+Math.sin(a)*L,i%2?c1:c2)}if(k===1){P(o.x-1,o.y-1,c1,3,3);if(dir==='side')for(let i=0;i<3;i++)P(o.x-9,o.y-3+i*3,c1,3,1)}}break;
  case'psy':{const r=k===0?7:k===1?11:15;for(let w=0;w<(k===1?2:1);w++)ring(cx,cy-2,r-w*4,w?c2:c1,18+w*4);if(k>0)P(cx-1,cy-12,c2,3,2)}break;
  case'web':if(k>=1){const o=front(k===1?2:6),L=k===1?6:9;for(let i=-2;i<=2;i++){const a=(dir==='side'?0:dir==='front'?1.57:-1.57)+i*.35;for(let s=1;s<=L;s++)if(s%2||k===1)P(o.x+Math.cos(a)*s-(dir==='side'?4:0),o.y+Math.sin(a)*s,c1)}ring(o.x-(dir==='side'?4:0)+Math.cos(dir==='side'?0:dir==='front'?1.57:-1.57)*L*.6,o.y+(dir==='side'?0:A.fy*L*.6),L*.4,c1,10,0,6.28)}else P(16,24,c2)}}
/* K.O. : chaque famille s'écroule à sa façon ; les autres créatures tombent sur le côté */
function koDraw(g,d,o,z){const p=Math.min(1,o.ko.p),an=animPick(o,0,0,0),u=1.25*z,G0=13.5*z,side=an.flip?-1:1,fam=MFAM[d.id],spec=((FSTY[fam]||[])[3]||'tombe').split(':'),ko=spec[0],k1=spec[1],k2=spec[2];
 const fr=(kind,k)=>{let c=pxFrame(d,an.dir,kind,k,o.corrupt);if(o.sh)c=shinyCv(c,d);return c},dr=c=>g.drawImage(c,-25*z,-29*z,50*z,50*z),R=(x,y,w,h,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.fillRect(x*u,y*u,w*u,h*u)};
 if(an.flip)g.scale(-1,1);
 if(p<.18){g.translate((Math.floor(p*60)%2?1:-1)*u,0);dr(fr('hurt',0));return}
 const q=(p-.18)/.82,fade=q<.55?1:Math.max(0,1-(q-.55)/.45),A0=g.globalAlpha;g.globalAlpha=A0*fade;
 const squash=(sx,sy,ay=G0)=>{g.save();g.translate(0,ay);g.scale(sx,sy);g.translate(0,-ay)};
 switch(ko){
  case'fane':g.filter=`sepia(${q}) brightness(${1-q*.3})`;squash(1+q*.2,1-q*.65);dr(fr('still',0));g.restore();g.filter='none';
   for(let i=0;i<5;i++){const a=i*1.3;R(Math.cos(a)*(6+q*12),-14+q*22+i*2,2,1,i%2?'#5cc45a':'#a8ea80',A0*(1-q))}break;
  case'eteint':g.filter=`grayscale(${Math.min(1,q*1.8)}) brightness(${1-q*.35})`;squash(1,1-q*.25);dr(fr('still',0));g.restore();g.filter='none';
   for(let i=0;i<4;i++){const t=(q*1.4+i*.25)%1,r=(2+t*4)*u;g.globalAlpha=A0*(1-t)*.6;g.fillStyle='#8a8090';g.beginPath();g.arc((i-1.5)*5*u+Math.sin(t*6+i)*2*u,(-14-t*18)*u,r,0,7);g.fill()}break;
  case'flaque':squash(1+q*.7,Math.max(.18,1-q*.85));dr(fr('still',0));g.restore();
   for(let i=0;i<5;i++){const a=-2.6+i*.55,t=Math.min(1,q*1.6);R(Math.cos(a)*(4+t*14),10+Math.sin(a)*(t*12)+t*t*10,1,1,i%2?(k1||'#a8e4ff'):(k2||'#e8fbff'),A0*(1-q))}break;
  case'lumiere':g.filter=`brightness(${1-q*.55}) grayscale(${q*.6})`;g.save();if(q>.25){g.translate(0,-4*z+q*6*z);g.scale(1,-1);g.translate(0,4*z)}dr(fr('still',0));g.restore();g.filter='none';break;
  case'plumes':squash(1-q*.55,1-q*.55,-4*z);dr(fr('still',0));g.restore();
   for(let i=0;i<9;i++){const a=i*.698+.2,t=Math.min(1,q*1.3),r=4+t*18;R(Math.cos(a)*r,-4+Math.sin(a)*r+t*t*8,2,1,i%3?(k1||'#d9b285'):(k2||'#f2dcb8'),A0*(1-q*.8))}break;
  case'tatou':default:if(ko==='tatou'||fam==='tatou'){g.save();g.translate(side*q*40*z,0);const rot=Math.floor(q*10)%4;g.translate(0,2.25*z);g.rotate(rot*Math.PI/2);g.translate(0,-2.25*z);dr(fr('atk',0));g.restore();break}
   if(ko==='dos'){g.save();if(q>.12){g.translate(0,6*z);g.scale(1+q*.15,-(1-q*.25));g.translate(0,-6*z)}dr(fr('still',0));g.restore();
    if(q>.12&&q<.8)for(let i=0;i<4;i++)R(-6+i*4,8+(Math.floor(q*16)+i)%2,1,2,'#3a3440',A0);break}
   if(ko==='grisaille'){g.filter=`grayscale(${Math.min(1,q*1.5)})`;g.save();g.translate(-6*z,G0);g.scale(1-q*.35,1-q*.1);g.translate(6*z,-G0);dr(fr('still',0));g.restore();g.filter='none';
    if(q<.7)for(let i=0;i<4;i++){const a=i*1.7+Math.floor(q*20);R(Math.cos(a)*9,-8+Math.sin(a)*9,1,1,i%2?'#7af0ff':'#e8ffff',A0)}break}
   if(ko==='terre'){const sink=Math.min(1,q*1.3);g.save();g.beginPath();g.rect(-30*z,-40*z,60*z,(40+13.5)*z);g.clip();g.translate(0,sink*30*z);dr(fr('still',0));g.restore();
    for(let i=0;i<6;i++){const t=Math.min(1,q*1.6),a=-2.8+i*.5;R(Math.cos(a)*(5+t*10),10+Math.sin(a)*t*8+t*t*6,2,2,i%2?'#a8744a':'#7a4e2e',A0*(1-q*.6))}break}
   /* tombe sur le côté */
   g.save();g.translate(0,G0);if(an.dir==='side'){const t=Math.min(1,q/.25);g.rotate(-.4*t);g.scale(1+.08*t,1-.3*t)}else g.rotate(side*Math.PI/2*Math.min(1,q/.22));g.translate(0,-G0);dr(fr('still',0));g.restore();
   if(k2==='gland'){const t=Math.min(1,q*1.5);R(side*(4+t*14),-10+t*t*22,3,2,k1,A0);R(side*(4+t*14),-11+t*t*22,3,1,'#4e2c12',A0)}
   else if(k1==='etoiles'){for(let i=0;i<3;i++){const a=q*9+i*2.09;R(Math.cos(a)*7-side*6,-18+Math.sin(a)*2.5,2,2,'#ffd84a',A0)}}
   else if(k1)for(let i=0;i<5;i++){const t=Math.min(1,q*1.2);R(-8+i*4+Math.sin(t*5+i)*2,-16+t*26+(i%2)*3,2,1,i%2?k1:k2,A0*(1-q))}}
 g.globalAlpha=A0}
/* ================= aura des légendaires : anneau de runes dorées qui tourne, halo et étincelles qui montent ================= */
function legendAura(g,z,cor,fab){const t=performance.now()/1000,R=27*z,cy=-4*z,gold=cor?'200,90,255':fab?'255,122,216':'232,140,50';g.save();
 const hg=g.createRadialGradient(0,cy,R*.2,0,cy,R*1.25);hg.addColorStop(0,`rgba(${gold},.22)`);hg.addColorStop(1,`rgba(${gold},0)`);g.fillStyle=hg;g.beginPath();g.arc(0,cy,R*1.25,0,7);g.fill();
 g.strokeStyle=`rgba(${gold},${.35+.15*Math.sin(t*2)})`;g.lineWidth=1.2;g.beginPath();g.ellipse(0,cy,R,R*.92,0,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=t*.35+i*Math.PI/6,x=Math.cos(a)*R,y=cy+Math.sin(a)*R*.92;g.fillStyle=`rgba(${gold},.9)`;g.save();g.translate(x,y);g.rotate(a);
  if(i%3===0){g.fillRect(-1.6,-1.6,3.2,3.2)}else{g.fillRect(-1.6,-.5,3.2,1);g.fillRect(-.5,-1.6,1,3.2)}g.restore()}
 for(let i=0;i<6;i++){const ph=(t*.45+i/6)%1,x=Math.sin(i*2.3+t*.7)*R*.7,y=14*z-ph*R*1.8;g.globalAlpha=Math.sin(ph*Math.PI)*.9;g.fillStyle=i%2?'#fff4b0':`rgb(${gold})`;g.fillRect(x-1,y-1,2,2)}
 g.restore()}
/* ================= chromatiques : de temps en temps, une petite étoile brille sur la créature ================= */
function shinyTwinkle(g,d,x,y,s,o){const t=performance.now()/1000,per=2.4,ph=(d.id*.37)%per,cyc=Math.floor((t+ph)/per),u=((t+ph)%per)/.5;if(u>=1)return;
 const z=((d.look&&d.look.size)||1)*s,h=n=>{const v=Math.sin((d.id*12.9898+cyc*78.233+n*37.7)*1)*43758.5453;return v-Math.floor(v)};
 const px=x+(h(1)-.5)*28*z,py=y+(-6-h(2)*16)*z,k=Math.sin(u*Math.PI),r=(4+7*k)*Math.max(.7,s*.6);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=k;g.translate(px,py);g.rotate(u*.6);
 const star=(R,w,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?R*w:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill()};
 star(r,.22,'rgba(255,236,150,.85)');star(r*.55,.3,'#ffffff');
 g.globalAlpha=k*.8;g.fillStyle='#fff6c8';const q=r*1.6;g.fillRect(q*.9-1,-q*.7-1,2,2);g.restore()}
{const drawMonBase=drawMon;drawMon=function(g,d,x,y,s,o={}){drawMonBase(g,d,x,y,s,o);if(o&&o.sh&&!o.ko)shinyTwinkle(g,d,x,y,s,o)}}
