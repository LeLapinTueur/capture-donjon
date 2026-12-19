/* Capture Donjon — jeu/succes-ecran.js */
/* ================= écran « Succès débloqué » =================
   Remplace le petit bandeau : dès qu'on est en jeu (mode play), chaque succès en attente ouvre un écran qui met
   le jeu en pause : cadre doré, médaille qui apparaît avec des rayons qui tournent et des confettis, une
   illustration en pixel art propre au succès, son nom, sa condition, et la récompense débloquée avec son icône.
   Entrée, Espace, Échap ou clic : succès suivant ou retour au jeu. Hors partie (menus), l'ancien bandeau reste.
   (La page de test des tests automatiques met window.ACHV_OFF pour que les succès ne mettent pas le jeu en pause.) */
const ACHV_W=560,ACHV_H=404,ACHV_X=SCX-ACHV_W/2,ACHV_Y=Math.round((H-ACHV_H)/2)+8;
const ACHV_PAL={g:'#f2c14e',o:'#a87a34',k:'#2a1a10',w:'#fff6dc',c:'#7af0ff',C:'#2f8fb0',s:'#9a9ab2',S:'#4a4a62',r:'#ff5040',b:'#8a5a30',e:'#f0e6d0',v:'#7ad15a',y:'#ffd84a'};
const ACHV_MAP={
 stairs:['kkkk......','ggggk.....','ooook.....','....kkkk..','....ggggk.','....ooook.','........kk','........gg','........oo'],
 crown:['g...g...g','gg.ggg.gg','ggggggggg','gwgggggwg','ggggrgggg','ooooooooo'],
 book:['.www.www.','wwkwwwkww','wkkwwwkkw','wwwwkwwww','wkkw.wkkw','wwww.wwww','bbbbbbbbb'],
 shield:['sssssssss','swwwwwwws','swwgggwws','swgggggws','swwgggwws','.swwgwws.','..swwws..','...sws...','....s....'],
 swords:['w.......w','.w.....w.','..w...w..','...w.w...','....w....','...w.w...','..g...g..','.b.....b.','b.......b'],
 cage:['ooooooooo','s.s.s.s.s','s.s.s.s.s','s.scccs.s','s.ccccc.s','s.scccs.s','s.s.s.s.s','ooooooooo'],
 wall:['SsSsSsSsS','sSsk.sSsS','SsSkksSsS','sSs.kSsSs','SsSskkSsS','sSsSs.kSs','SsSsSsSkS'],
 star:['....g....','....g....','...ggg...','gggggwggg','.ggggggg.','..ggggg..','..gg.gg..','.gg...gg.','.g.....g.'],
 bolt:['.....yy','....yy.','...yy..','..yyyyy','....yy.','...yy..','..yy...','.yy....']};
function achvMap(name,cx,cy,size,pal){const M=ACHV_MAP[name],h=M.length,w=M[0].length,p=Math.max(3,Math.floor(size/Math.max(w,h))),x0=Math.round(cx-w*p/2),y0=Math.round(cy-h*p/2);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=M[j][i];if(ch==='.')continue;ctx.fillStyle=(pal&&pal[ch])||ACHV_PAL[ch];ctx.fillRect(x0+i*p,y0+j*p,p,p)}}
function achvLegId(){const own=[145,150,144,146,151].find(id=>Store.caught&&Store.caught[id]);return own||145}
/* illustration de chaque succès */
const ACHV_ART={
 couche2:(x,y,t)=>{achvMap('stairs',x,y,84);goldTxt('2',x+30,y-18,22,'center')},
 couche5:(x,y,t)=>{achvMap('stairs',x,y,84);goldTxt('5',x+30,y-18,22,'center')},
 couche8:(x,y,t)=>{achvMap('stairs',x,y,84,{g:'#c8a0ff',o:'#6a4aa0'});goldTxt('8',x+30,y-18,22,'center')},
 final:(x,y)=>achvMap('crown',x,y,84),
 finalhard:(x,y)=>{achvMap('crown',x,y+6,78,{r:'#7af0ff'});achvMap('star',x+30,y-28,30)},
 dex10:(x,y)=>{achvMap('book',x,y,84);goldTxt('50',x,y+44,15,'center')},
 dex40:(x,y)=>{achvMap('book',x,y,84);goldTxt('40',x,y+44,15,'center')},
 legend:(x,y,t)=>{drawMon(ctx,sp(achvLegId()),x,y+24,1.25*SPR_K,{lx:Math.cos(t),ly:.3})},
 shiny:(x,y,t)=>{const h=(t*90)%360;achvMap('star',x,y,84,{g:`hsl(${h},90%,65%)`,w:'#ffffff'});for(let k=0;k<5;k++){const a=t*2+k*1.26;ctx.fillStyle=`hsl(${(h+k*60)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*44),Math.round(y+Math.sin(a)*44),4,4)}},
 champ10:(x,y)=>{achvMap('swords',x,y+4,80);achvMap('crown',x,y-30,34)},
 nohit:(x,y)=>achvMap('shield',x,y,86),
 secret3:(x,y)=>achvMap('wall',x,y,86),
 prison:(x,y)=>achvMap('cage',x,y,86),
 arene:(x,y)=>achvMap('swords',x,y,86),
 oeuf:(x,y,t)=>{ctx.save();ctx.translate(x,y+6);ctx.scale(2.6,2.6);drawEgg(0,0,1,.4,t);ctx.restore()},
 orbe:(x,y,t)=>{ctx.save();ctx.translate(x,y);ctx.scale(2.6,2.6);drawOrbPx(0,0,1.7,t,1);ctx.restore()},
 petaix:(x,y,t)=>drawMon(ctx,sp(145),x,y+26,1.3*SPR_K,{lx:Math.cos(t),ly:.3}),
 petaixnohit:(x,y,t)=>{achvMap('shield',x,y,86,{g:'#7af0ff'});achvMap('bolt',x+2,y-4,36)},
 petaixch:(x,y,t)=>{drawMon(ctx,sp(145),x,y+26,1.3*SPR_K,{sh:true,lx:Math.cos(t),ly:.3});const h=(t*90)%360;for(let k=0;k<4;k++){const a=t*2.4+k*1.57;ctx.fillStyle=`hsl(${(h+k*90)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*46),Math.round(y+Math.sin(a)*40),4,4)}}};
function achvRewardIcon(u,x,y){if(u.k==='starter')drawMon(ctx,sp(u.id),x,y+14,.8*SPR_K,{still:true});else if(u.k==='bre')drawCharm(u.id,x,y,1.7);else if(u.k==='ct'||u.k==='tir')drawCT(u.id,x,y,1.7)}
/* ouverture, suite, fermeture */
function achvOpen(){const q=ACH_Q.shift();if(!q)return;G.achvPrev='play';G.mode='achv';G.achv={a:q.a,t0:performance.now(),parts:Array.from({length:70},()=>({x:SCX+rnd(-40,40),y:ACHV_Y+140,vx:rnd(-260,260),vy:rnd(-420,-120),c:pick(['#f2c14e','#fff6dc','#7af0ff','#ff7ad8','#7ad15a']),r:pick([3,3,4,6])}))};
 for(const k in keys)keys[k]=false;mouse.down=false;try{jingle('level');setTimeout(()=>{try{atkSnd('ring')}catch(_){}},250)}catch(_){}}
function achvNext(){const A=G.achv;if(!A||performance.now()-A.t0<700)return;try{uiSnd('ok')}catch(_){}if(ACH_Q.length){achvOpen();return}G.achv=null;resumePlay()}
{const o=drawAchToast;drawAchToast=function(){if(!G.team||G.mode==='title'){o();return}if(window.ACHV_OFF){if(ACH_Q.length)ACH_Q.length=0;return}if(G.mode==='play'&&ACH_Q.length&&!G.achv)achvOpen();if(G.mode==='achv')drawAchv()}}
function drawAchv(){const A=G.achv;if(!A)return;const now=performance.now(),u=(now-A.t0)/1000,t=now/1000,a=A.a,back=q=>{const c1=1.70158;return 1+(c1+1)*Math.pow(q-1,3)+c1*Math.pow(q-1,2)};
 ctx.save();ctx.fillStyle=`rgba(6,4,10,${Math.min(.78,u*3)})`;ctx.fillRect(0,0,W,H);
 {const g=ctx.createRadialGradient(SCX,ACHV_Y+140,10,SCX,ACHV_Y+140,360);g.addColorStop(0,`rgba(242,193,78,${.18*Math.min(1,u*2)})`);g.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 const sc=back(Math.min(1,u/.35));ctx.translate(SCX,ACHV_Y+ACHV_H/2);ctx.scale(sc,sc);ctx.translate(-SCX,-(ACHV_Y+ACHV_H/2));
 pxFramed(ACHV_X,ACHV_Y,ACHV_W,ACHV_H,{acc:'#f2c14e'});
 ficheTag(SCX-92,ACHV_Y-12,'Succès débloqué','#f2c14e');
 /* médaille */
 const mx=SCX,my=ACHV_Y+128,ms=back(clamp((u-.15)/.4,0,1));if(ms>0){ctx.save();ctx.translate(mx,my);ctx.scale(ms,ms);
  ctx.save();ctx.rotate(t*.6);for(let k=0;k<16;k++){ctx.rotate(Math.PI/8);ctx.fillStyle=k%2?'rgba(242,193,78,.16)':'rgba(255,246,220,.08)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-14,-118);ctx.lineTo(14,-118);ctx.closePath();ctx.fill()}ctx.restore();
  const p=4;for(let k=0;k<72;k++){const an=k/72*6.283,R0=70;ctx.fillStyle=k%6<3?'#f2c14e':'#a87a34';ctx.fillRect(Math.round(Math.cos(an)*R0/p)*p-p/2,Math.round(Math.sin(an)*R0/p)*p-p/2,p,p)}
  ctx.fillStyle='#1a1420';ctx.beginPath();ctx.arc(0,0,64,0,7);ctx.fill();ctx.strokeStyle='#5a3e18';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,61,0,7);ctx.stroke();
  const gl=ctx.createRadialGradient(0,-10,4,0,0,62);gl.addColorStop(0,'rgba(242,193,78,.22)');gl.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,60,0,7);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.clip();try{(ACHV_ART[a.id]||((x,y)=>achvMap('star',x,y,84)))(0,0,t)}catch(_){achvMap('star',0,0,84)}ctx.restore();ctx.restore()}
 /* textes */
 const ta=clamp((u-.35)/.3,0,1);ctx.globalAlpha=ta;goldTxt(a.n,SCX,ACHV_Y+236,28,'center');ctx.font=F(14);ctx.fillStyle='#d8cde8';ctx.textAlign='center';ctx.fillText(a.d,SCX,ACHV_Y+260);
 ctx.fillStyle='#5a3e18';for(let x=ACHV_X+60;x<ACHV_X+ACHV_W-60;x+=8)ctx.fillRect(x,ACHV_Y+278,4,3);
 ctx.font=F(11,700);ctx.fillStyle='#9be7ff';ctx.fillText('DÉBLOQUÉ POUR TES PROCHAINES PARTIES',SCX,ACHV_Y+300);
 {const nm=unlockName(a.u)||'—';ctx.font=FF(18);const tw=ctx.measureText(nm).width,bx=SCX-(tw+64)/2;ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(bx+22,ACHV_Y+333,22,0,7);ctx.fill();ctx.strokeStyle='#f2c14e';ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.arc(bx+22,ACHV_Y+333,21,0,7);ctx.clip();try{achvRewardIcon(a.u,bx+22,ACHV_Y+333)}catch(_){}ctx.restore();goldTxt(nm,bx+56,ACHV_Y+339,18,'left','#fff4e0')}
 ctx.globalAlpha=1;ctx.restore();
 /* confettis */
 const dt=Math.min(.05,(now-(A.last||now))/1000);A.last=now;for(const q of A.parts){q.vy+=520*dt;q.vx*=.99;q.x+=q.vx*dt;q.y+=q.vy*dt;if(u>.15&&q.y<H+10){ctx.fillStyle=q.c;ctx.fillRect(Math.round(q.x),Math.round(q.y),q.r,q.r)}}
 if(u>.7){ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.font=F(13);ctx.fillStyle='#b3a6c6';ctx.textAlign='center';ctx.fillText(ACH_Q.length?`Entrée / clic : succès suivant (${ACH_Q.length} de plus)`:'Entrée / clic : continuer',SCX,ACHV_Y+ACHV_H-14);ctx.globalAlpha=1}}
/* ================= écran des succès (menu d'accueil) =================
   4 colonnes de cartes de pierre ; médaille illustrée (en silhouette tant que le succès n'est pas obtenu) ;
   jauge de progression en bronze ; panneau de détail du succès survolé ou choisi aux flèches. */
const ACG={x:40,y:106,cols:4,gap:10,h:78},ACR2=i=>{const w=(W-2*ACG.x-ACG.gap*(ACG.cols-1))/ACG.cols;return{x:ACG.x+(i%ACG.cols)*(w+ACG.gap),y:ACG.y+Math.floor(i/ACG.cols)*(ACG.h+6),w,h:ACG.h}};
function achMedal(a,cx,cy,R0,ok,t){const p=3;ctx.save();ctx.fillStyle=ok?'#1a1420':'#141018';ctx.beginPath();ctx.arc(cx,cy,R0,0,7);ctx.fill();
 for(let k=0;k<40;k++){const an=k/40*6.283;ctx.fillStyle=ok?(k%4<2?'#f2c14e':'#a87a34'):'#3a3048';ctx.fillRect(Math.round((cx+Math.cos(an)*R0)/p)*p-1,Math.round((cy+Math.sin(an)*R0)/p)*p-1,p,p)}
 ctx.beginPath();ctx.arc(cx,cy,R0-3,0,7);ctx.clip();ctx.translate(cx,cy);ctx.scale(R0/64,R0/64);if(!ok){try{ctx.filter='brightness(0) invert(.28)'}catch(_){}ctx.globalAlpha=.8}
 try{(ACHV_ART[a.id]||((x,y)=>achvMap('star',x,y,84)))(0,0,ok?t:0)}catch(_){}ctx.restore();
 if(!ok){const lx=cx+R0*.55,ly=cy+R0*.5;ctx.fillStyle='#2a2236';ctx.fillRect(lx-7,ly-4,14,11);ctx.fillStyle='#8a7da0';ctx.fillRect(lx-5,ly-2,10,7);ctx.fillStyle='#2a2236';ctx.fillRect(lx-1,ly,2,3);ctx.strokeStyle='#8a7da0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(lx,ly-4,4,Math.PI,0);ctx.stroke()}}
function achWrap(s,w){const out=[];let l='';for(const word of s.split(' ')){const tt=l?l+' '+word:word;if(ctx.measureText(tt).width>w&&l){out.push(l);l=word}else l=tt}if(l)out.push(l);return out}
drawAchScreen=function(){const t=performance.now()/1000;homeBg(t);ctx.fillStyle='rgba(8,5,12,.82)';ctx.fillRect(0,0,W,H);const got=ACH.filter(a=>Store.ach[a.id]).length,n=ACH.length;
 goldTxt('Succès',SCX,50,32,'center');
 {const bw=360,bx=SCX-bw/2,by=64,f=got/n;ctx.fillStyle='#120d1a';ctx.fillRect(bx,by,bw,14);ctx.fillStyle='#5a3e18';ctx.fillRect(bx-3,by-3,bw+6,3);ctx.fillRect(bx-3,by+14,bw+6,3);ctx.fillRect(bx-3,by,3,14);ctx.fillRect(bx+bw,by,3,14);
  for(let x=0;x<bw*f;x+=3){ctx.fillStyle=(x/3)%2?'#f2c14e':'#e0a83e';ctx.fillRect(bx+x,by,3,14)}ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(bx,by,bw*f,3);
  ctx.font=F(12,700);ctx.fillStyle='#fff4e0';ctx.textAlign='center';ctx.fillText(`${got} / ${n}`,SCX,by+11.5);ctx.font=F(12);ctx.fillStyle='#b3a6c6';ctx.fillText(`Sauvegarde ${Store.slot} · chaque succès débloque un ajout pour tes prochaines parties`,SCX,by+34)}
 if(G.achSel==null||G.achSel>=n)G.achSel=0;ACH.forEach((a,i)=>{if(inR(mouse,ACR2(i))&&mouse.moved)G.achSel=i});
 ACH.forEach((a,i)=>{const c=ACR2(i),ok=!!Store.ach[a.id],sel=i===G.achSel;pxFramed(c.x,c.y,c.w,c.h,{fill:ok?'#241c2c':'#18131f',ring:sel?['#ffe9a0','#f2c14e','#8a6a20']:ok?['#c8a050','#8a6a30','#4a3418']:['#4a3d60','#33284a','#1d1628']});
  achMedal(a,c.x+35,c.y+c.h/2,25,ok,t);const tx=c.x+68,tw=c.w-76;ctx.font=FF(14);const fs=ctx.measureText(a.n).width>tw?12:14;
  if(ok)goldTxt(a.n,tx,c.y+22,fs,'left');else{ctx.font=F(fs-1,700);ctx.fillStyle='#b3a6c6';ctx.textAlign='left';ctx.fillText(a.n,tx,c.y+22)}
  ctx.font=F(10.5);ctx.fillStyle=ok?'#d8cde8':'#7d7290';ctx.textAlign='left';const L=achWrap(a.d,tw);L.slice(0,2).forEach((l,k)=>ctx.fillText(k===1&&L.length>2?l+'…':l,tx,c.y+37+k*12));
  ctx.font=F(10,700);ctx.fillStyle=ok?'#7dff8a':'#6d6380';let s=(ok?'✓ ':'')+unlockName(a.u);while(ctx.measureText(s).width>tw&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,tx,c.y+c.h-10)});
 /* détail */
 {const a=ACH[G.achSel],ok=!!Store.ach[a.id],x=40,y=H-90,w=W-80,h=56;pxFramed(x,y,w,h,{fill:'#1c1626',ring:['#c8a050','#8a6a30','#4a3418']});
  ctx.textAlign='left';if(ok)goldTxt(a.n,x+18,y+24,17,'left');else{ctx.font=F(16,700);ctx.fillStyle='#d8cde8';ctx.fillText(a.n,x+18,y+24)}ctx.font=F(12);ctx.fillStyle='#c8bcd8';ctx.fillText(a.d,x+18,y+44);
  ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x+w-250,y+h/2,20,0,7);ctx.fill();ctx.strokeStyle=ok?'#f2c14e':'#4a3d60';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x+w-250,y+h/2,19,0,7);ctx.clip();if(!ok){try{ctx.filter='grayscale(1) brightness(.6)'}catch(_){}}try{achvRewardIcon(a.u,x+w-250,y+h/2)}catch(_){}ctx.restore();
  ctx.font=F(10,700);ctx.fillStyle='#9be7ff';ctx.fillText(ok?'DÉBLOQUÉ':'À DÉBLOQUER',x+w-220,y+22);ctx.font=FF(15);ctx.fillStyle=ok?'#fff4e0':'#a898c0';let s=unlockName(a.u);while(ctx.measureText(s).width>200&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,x+w-220,y+42)}
 ctx.textAlign='center';ctx.fillStyle='#6d6380';ctx.font=F(12);ctx.fillText('Flèches ou souris : parcourir     Échap ou clic : retour',SCX,H-12)};
