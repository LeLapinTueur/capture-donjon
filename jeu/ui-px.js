/* Capture Donjon — jeu/ui-px.js */
/* ================= cadres, plaques et jauges au pixel (charte, étapes 6 et 7) =================
   Remplace mPanel, menuPanel, frame, ficheTag, mBar, ornBar, foePlate et drawPlate (plaques de pierre)
   par des versions sur la grille de 3 px : fiches, sac, marchands, fenêtre de rencontre, pause, options,
   cartes de sauvegarde, bandeaux de boss et de capture, fenêtres de dialogue.
   Les boutons en bois (woodBtn) ne changent pas. */
const UP=3,ups=v=>Math.round(v/UP)*UP;
function uR(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
/* cadre : contour sombre, anneau de bronze en 3 tons, filet intérieur, fond (pierre ou couleur), coins rivetés */
function pxFramed(x,y,w,h,o={}){x=ups(x);y=ups(y);w=ups(w);h=ups(h);const p=UP,ring=o.ring||['#e8b85a','#a87a34','#5a3e18'],fill=o.fill||'#211a2e';ctx.save();if(o.alpha!=null)ctx.globalAlpha*=o.alpha;
 if(o.shadow!==false)uR(x+p,y+p*2,w,h,'rgba(0,0,0,.55)');
 uR(x+p,y,w-2*p,h,'#0b0810');uR(x,y+p,w,h-2*p,'#0b0810');
 /* anneau de bronze : clair en haut et à gauche, sombre en bas et à droite */
 uR(x+2*p,y+p,w-4*p,p,ring[0]);uR(x+p,y+2*p,p,h-4*p,ring[1]);uR(x+w-2*p,y+2*p,p,h-4*p,ring[2]);uR(x+2*p,y+h-2*p,w-4*p,p,ring[2]);
 const ix=x+2*p,iy=y+2*p,iw=w-4*p,ih=h-4*p;uR(ix,iy,iw,ih,'#0b0810');uR(ix+p,iy+p,iw-2*p,ih-2*p,fill);
 if(o.stone!==false){ctx.save();ctx.beginPath();ctx.rect(ix+p,iy+p,iw-2*p,ih-2*p);ctx.clip();ctx.globalAlpha*=.5;ctx.fillStyle=STONE();ctx.fillRect(ix,iy,iw,ih);ctx.restore()}
 uR(ix+p,iy+p,iw-2*p,p,'rgba(255,255,255,.07)');uR(ix+p,iy+ih-2*p,iw-2*p,p,'rgba(0,0,0,.3)');
 if(o.acc){ctx.globalAlpha*=.6;uR(ix+3*p,iy+2*p,iw-6*p,p,o.acc);ctx.globalAlpha/=.6}
 /* coins rivetés */
 if(w>=60&&h>=45)for(const[cx,cy]of[[x,y],[x+w-4*p,y],[x,y+h-4*p],[x+w-4*p,y+h-4*p]]){uR(cx,cy,4*p,4*p,'#0b0810');uR(cx+p,cy+p,2*p,2*p,ring[1]);uR(cx+p,cy+p,p,p,ring[0]);uR(cx+2*p,cy+2*p,p,p,ring[2])}
 ctx.restore();return{x,y,w,h}}
function mPanel(x,y,w,h,title,acc){pxFramed(x,y,w,h,{acc:acc||'#8a7da0'});if(title)ficheTag(x+18,y-9,title,acc)}
function menuPanel(x,y,w,h){pxFramed(x,y,w,h,{fill:'#191424'})}
function frame(x,y,w,h,acc,o={}){pxFramed(x,y,w,h,{acc:acc||'#7a6a9a',ring:acc&&acc[0]==='#'&&acc.length===7?[shade(acc,.4),acc,shade(acc,-.45)]:undefined})}
function foePlate(x,y,w,h,acc,seed){pxFramed(x,y,w,h,{fill:'#171222',acc})}
function ficheTag(x,y,txt,acc){ctx.save();ctx.font=FF(13.5);const tw=ctx.measureText(txt).width,w=ups(tw+42),h=24;x=ups(x);y=ups(y);const p=UP;
 uR(x+p,y+p*2,w,h,'rgba(0,0,0,.55)');uR(x+p,y,w-2*p,h,'#1a1008');uR(x,y+p,w,h-2*p,'#1a1008');
 uR(x+p,y+p,w-2*p,p*2,'#8a6630');uR(x+p,y+p*3,w-2*p,p*2,'#6a4e26');uR(x+p,y+p*5,w-2*p,p*2,'#4a3418');uR(x+p,y+p,w-2*p,p,'#d8a650');
 const a=acc&&acc[0]==='#'?acc:'#9be7ff',gx=x+12,gy=y+12;uR(gx-p,gy-p*2,p*3,p*5,'#1a1008');uR(gx-p*2,gy-p,p*5,p*3,'#1a1008');uR(gx,gy-p,p,p*3,a);uR(gx-p,gy,p*3,p,a);uR(gx,gy-p,p,p,'#ffffff');
 ctx.textAlign='left';ctx.fillStyle='#1a0f06';ctx.fillText(txt,x+25,y+17);ctx.fillStyle='#fff0c4';ctx.fillText(txt,x+25,y+16);ctx.restore();return w}
function mBar(x,y,w,h,f,c1,c2){pxBar(x,y,w,Math.max(6,h),f,c1,c2||shade(c1,.35),{seg:w>140?10:w>60?5:0})}
function ornBar(x,y,w,h,f,c1,c2,f0){f=clamp(f,0,1);const X=ups(x),Y=ups(y),Wd=ups(w),Hh=Math.max(6,ups(h));
 for(const[ex,s]of[[X-6,-1],[X+Wd+6,1]]){const cy=Y+Hh/2;uR(ups(ex-3),ups(cy-6),9,12,'#1a0f06');uR(ups(ex),ups(cy-3),3,6,'#e8b85a');uR(ups(ex)+s*3,ups(cy-3)+3,3,3,'#a87a34')}
 pxBar(X,Y,Wd,Hh,0,c1,c2);if(f0!=null&&f0>0){ctx.globalAlpha*=.4;uR(X,Y,ups(Wd*clamp(f0,0,1)),Hh,c1);ctx.globalAlpha/=.4}
 const fw=ups(Wd*f);if(fw>0){uR(X,Y,fw,Hh,c1);uR(X,Y,fw,UP,c2||shade(c1,.35))}
 if(Wd>60){ctx.fillStyle='rgba(0,0,0,.4)';const n=Wd>140?10:5;for(let k=1;k<n;k++)ctx.fillRect(ups(X+Wd*k/n),Y,UP,Hh)}}
function drawPlate(x,y,w,h,on,dis,t,rad=12,seed){pxFramed(x,y,w,h,{fill:dis?'#1a1620':on?'#2e2440':'#221b30',alpha:dis?.6:1,ring:on?['#ffe2a0','#e8b85a','#8a6a2a']:['#6a5a80','#4a3e5e','#2a2234'],shadow:true})}
function menuTitleBar(){}

/* ---------- fenêtres de dialogue : un cadre derrière le contenu ---------- */
{const o=drawConfirm;drawConfirm=function(){ctx.fillStyle='rgba(8,5,12,.88)';ctx.fillRect(0,0,W,H);menuPanel(SCX-360,192,720,248);const f=ctx.fillRect;ctx.fillRect=function(x,y,w,h){if(x===0&&y===0&&w===W&&h===H)return;return f.call(this,x,y,w,h)};try{o()}finally{ctx.fillRect=f}}}
{const o=drawRelease;drawRelease=function(){ctx.fillStyle='rgba(8,5,12,.88)';ctx.fillRect(0,0,W,H);menuPanel(40,120,W-80,H-190);const f=ctx.fillRect;ctx.fillRect=function(x,y,w,h){if(x===0&&y===0&&w===W&&h===H)return;return f.call(this,x,y,w,h)};try{o()}finally{ctx.fillRect=f}}}
{const o=drawPension;drawPension=function(){ctx.fillStyle='rgba(8,5,12,.9)';ctx.fillRect(0,0,W,H);menuPanel(40,66,W-80,H-110);const f=ctx.fillRect;ctx.fillRect=function(x,y,w,h){if(x===0&&y===0&&w===W&&h===H)return;return f.call(this,x,y,w,h)};try{o()}finally{ctx.fillRect=f}}}
