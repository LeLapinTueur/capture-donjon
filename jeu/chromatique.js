/* Capture Donjon — jeu/chromatique.js */
/* ================= créatures chromatiques ✦ =================
   1 chance sur 64 (sur 32 avec le Prisme) pour chaque créature sauvage ou prisonnière.
   Palette propre à chaque espèce (rotation de teinte fixe), étincelles et son à l'apparition.
   Une fois capturée, elle reçoit un bonus chromatique tiré au hasard (voir CHROMA). */
const SHINY_P=1/64;
const CHROMA={tir:{n:'Tir chromatique',d:'+1 projectile à chaque tir'},dmg:{n:'Force chromatique',d:'+25 % de dégâts',e:{dmg:1.25}},spd:{n:'Vitesse chromatique',d:'+25 % de vitesse de déplacement',e:{spd:1.25}},ss:{n:'Tirs chromatiques',d:'+25 % de vitesse des tirs',e:{ss:1.25}}};
/* bestiaire complet (151) : chances doublées, pour toujours */
const dexMul=()=>(Store.ach||{}).dex151?2:1;
const rollShiny=()=>!!G.forceShiny||Math.random()<SHINY_P*((G.team||[]).some(m=>m.held==='prisme')?2*dexMul():dexMul());
const rollChroma=()=>pick(Object.keys(CHROMA));
const shinyHue=id=>70+((id*97)%220);
function hsl2rgb(h,s,l){const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return[f(0)*255,f(8)*255,f(4)*255]}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;if(mx===mn)return[0,0,l];const d=mx-mn,s=l>.5?d/(2-mx-mn):d/(mx+mn);let h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;return[h*60,s,l]}
function shiftPx(r,g,b,H){const[h,s,l]=rgb2hsl(r,g,b);if(l<.07||l>.97)return null;if(s<.14){if(l<.16)return null;return hsl2rgb(H%360,.42,l)}return hsl2rgb((h+H)%360,Math.min(1,s*1.12),l)}
const shinyCache=new WeakMap();
function shinyCv(cv,d){if(!cv||!cv.width)return cv;let c=shinyCache.get(cv);if(c)return c;const H=shinyHue(d.id||1);
 c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.drawImage(cv,0,0);
 try{const im=g.getImageData(0,0,c.width,c.height),p=im.data;const leg=isMythe(d)&&!isFus(d);for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;if(leg){const[h,s2,l]=rgb2hsl(p[i],p[i+1],p[i+2]);if(h>=36&&h<=58&&s2>.55&&l>.4)continue}const q=shiftPx(p[i],p[i+1],p[i+2],H);if(q){p[i]=q[0];p[i+1]=q[1];p[i+2]=q[2]}}g.putImageData(im,0,0)}catch(e){}
 shinyCache.set(cv,c);return c}
function hueHex(hex,H){if(typeof hex!=='string'||hex[0]!=='#'||hex.length<7)return hex;const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16),q=shiftPx(r,g,b,H);return q?'#'+q.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''):hex}
const shinyLooks=new Map();
function shinyLook(d){const k=d.id+':'+(d.look&&d.look.c1);let L=shinyLooks.get(k);if(!L){const H=shinyHue(d.id||1);L={...d.look,c1:hueHex(d.look.c1,H),c2:hueHex(d.look.c2,H)};shinyLooks.set(k,L)}return L}
/* étincelles autour d'une créature chromatique */
function shinySparkle(x,y,s,t,g){const ctx=g||window.ctx||cv.getContext('2d');ctx.save();for(let k=0;k<3;k++){const ph=(t*.9+k/3)%1,a=k*2.1+Math.floor(t*.9+k/3)*1.7,rad=(14+8*k)*s,px=x+Math.cos(a)*rad,py=y-10*s+Math.sin(a)*rad*.8,z=Math.sin(ph*Math.PI)*3.2*s;if(z<=0)continue;
  ctx.fillStyle='#fff6c8';ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(px,py-z*1.6);ctx.lineTo(px+z*.35,py-z*.35);ctx.lineTo(px+z*1.6,py);ctx.lineTo(px+z*.35,py+z*.35);ctx.lineTo(px,py+z*1.6);ctx.lineTo(px-z*.35,py+z*.35);ctx.lineTo(px-z*1.6,py);ctx.lineTo(px-z*.35,py-z*.35);ctx.fill()}ctx.restore()}
function shinyFx(x,y){burst(x,y,'#fff6c8',26,200);burst(x,y,'#ffd6f5',14,140);jingle('chroma')}
const chromaTag=m=>m&&m.shiny?' ✦':'';
