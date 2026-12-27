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
function achvRewardIcon(u,x,y){if(u.k==='perm'||u.k==='mode'||u.k==='chro'){winIcon(u,x,y);return}if(u.k==='starter')drawMon(ctx,sp(u.id),x,y+14,.8*SPR_K,{still:true});else if(u.k==='bre')drawCharm(u.id,x,y,1.7);else if(u.k==='rel')relIcon(u.id,x,y,2);else if(u.k==='ct'||u.k==='tir')drawCT(u.id,x,y,1.7)}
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
const ACG={x:40,y:142,cols:4,gap:10};Object.defineProperty(ACG,'h',{get(){return Math.min(78,Math.floor(400/Math.ceil(achTabList().length/ACG.cols))-6)}});const ACR2_=0,ACR2=i0=>{const i=achTabList(achCat(ACH[i0])).indexOf(i0),w=(W-2*ACG.x-ACG.gap*(ACG.cols-1))/ACG.cols;return{x:ACG.x+(i%ACG.cols)*(w+ACG.gap),y:ACG.y+Math.floor(i/ACG.cols)*(ACG.h+6),w,h:ACG.h}};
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
 achDrawTabs(t);const TL=achTabList();if(!TL.includes(G.achSel))G.achSel=TL[0];TL.forEach(i=>{if(inR(mouse,ACR2(i))&&mouse.moved)G.achSel=i});
 TL.forEach(i=>{const a=ACH[i],c=ACR2(i),ok=!!Store.ach[a.id],sel=i===G.achSel;pxFramed(c.x,c.y,c.w,c.h,{fill:ok?'#241c2c':'#18131f',ring:sel?['#ffe9a0','#f2c14e','#8a6a20']:ok?['#c8a050','#8a6a30','#4a3418']:['#4a3d60','#33284a','#1d1628']});
  const sm=c.h<72,tiny=c.h<56;/* beaucoup de succès : une ligne sous le titre, la récompense reste dans le panneau du bas */achMedal(a,c.x+35,c.y+c.h/2,sm?Math.max(18,c.h/2-8):25,ok,t);const tx=c.x+68,tw=c.w-76;ctx.font=FF(14);const fs=ctx.measureText(a.n).width>tw?12:14;
  if(ok)goldTxt(a.n,tx,c.y+(sm?19:22),fs,'left');else{ctx.font=F(fs-1,700);ctx.fillStyle='#b3a6c6';ctx.textAlign='left';ctx.fillText(a.n,tx,c.y+(sm?19:22))}
  ctx.font=F(10.5);ctx.fillStyle=ok?'#d8cde8':'#7d7290';ctx.textAlign='left';const L=achWrap(a.d,tw),nl=sm?1:2;L.slice(0,nl).forEach((l,k)=>ctx.fillText(k===nl-1&&L.length>nl?l.replace(/.$/,'')+'…':l,tx,c.y+(tiny?c.h-8:sm?34:37)+k*12));if(tiny)return;
  ctx.font=F(10,700);ctx.fillStyle=ok?'#7dff8a':'#6d6380';let s=(ok?'✓ ':'')+unlockName(a.u);while(ctx.measureText(s).width>tw&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,tx,c.y+c.h-10)});
 /* détail */
 {const a=ACH[G.achSel],ok=!!Store.ach[a.id],x=40,y=H-90,w=W-80,h=56;pxFramed(x,y,w,h,{fill:'#1c1626',ring:['#c8a050','#8a6a30','#4a3418']});
  ctx.textAlign='left';if(ok)goldTxt(a.n,x+18,y+24,17,'left');else{ctx.font=F(16,700);ctx.fillStyle='#d8cde8';ctx.fillText(a.n,x+18,y+24)}ctx.font=F(12);ctx.fillStyle='#c8bcd8';{const pg=!ok&&achProg(a.id);ctx.fillText(a.d,x+18,y+44);if(pg){const dw=ctx.measureText(a.d).width;ctx.fillStyle='#f2c14e';ctx.font=F(12,700);ctx.fillText('  ·  '+pg,x+18+dw,y+44)}}
  ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x+w-250,y+h/2,20,0,7);ctx.fill();ctx.strokeStyle=ok?'#f2c14e':'#4a3d60';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x+w-250,y+h/2,19,0,7);ctx.clip();if(!ok){try{ctx.filter='grayscale(1) brightness(.6)'}catch(_){}}try{achvRewardIcon(a.u,x+w-250,y+h/2)}catch(_){}ctx.restore();
  ctx.font=F(10,700);ctx.fillStyle='#9be7ff';ctx.fillText(ok?'DÉBLOQUÉ':'À DÉBLOQUER',x+w-220,y+22);ctx.font=FF(15);ctx.fillStyle=ok?'#fff4e0':'#a898c0';let s=unlockName(a.u);while(ctx.measureText(s).width>200&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,x+w-220,y+42)}
 ctx.textAlign='center';ctx.fillStyle='#6d6380';ctx.font=F(12);ctx.fillText('Flèches ou souris : parcourir     Tab : rubrique suivante     Échap ou clic : retour',SCX,H-12)};
/* ================= succès agrandi (clic sur une carte, ou Entrée) =================
   La carte s'agrandit : grande médaille, ce qu'est le défi, comment l'obtenir, et ce qu'il débloque (avec la
   description de la récompense). ← → : succès voisin · Échap, Entrée ou clic à côté : fermer. */
const ACH_TIP={couche5:'Survis jusqu\'au bout de la couche 4 : vaincs son boss et descends.',
 couche8:'Tiens jusqu\'à la couche 8 : garde une équipe variée et des soins pour les combats de boss.',
 final:'Réunis les 8 clés des boss et ouvre la grande porte de la couche 9 pour affronter le Grand Croquetteur.',
 finalhard:'Le même défi que « Libératrice », mais en choisissant la difficulté Aguerrie au début de la partie.',
 dex10:'Chaque espèce capturée s\'ajoute au bestiaire, d\'une partie à l\'autre : capture, fais éclore des œufs, explore les salles de capture.',
 dex40:'Chaque espèce capturée s\'ajoute au bestiaire, d\'une partie à l\'autre : varie tes captures d\'une couche à l\'autre.',
 legend:'Les légendaires n\'apparaissent jamais par hasard : il faut remplir leur condition pendant une partie. Les comptines de Dame Brume te mettront sur la voie.',
 shiny:'Une créature sur 64 est chromatique (1 sur 32 avec la breloque Prisme). L\'alerte l\'annonce : ne la laisse pas filer !',
 champ10:'Les champions sont des ennemis d\'élite, plus forts que les autres. Le compte se cumule d\'une partie à l\'autre.',
 nohit:'Pendant un combat de boss, ne prends aucun coup, ni du dresseur ni de ses créatures. Le premier boss est le plus abordable.',
 secret3:'Les murs fissurés cachent des salles secrètes : ouvre-les avec une Baie Boum ou le Tir éboulis. Le compte se cumule.',
 prison:'Les prisons de la Team Croquette sont gardées : vaincs les gardes et leurs créatures enchaînées, et la cage s\'ouvrira.',
 arene:'Entre dans une arène et remporte ses 3 vagues d\'ennemis.',
 oeuf:'Prends l\'œuf posé sur l\'autel et garde-le avec toi : il éclot après quelques salles vidées.',
 orbe:'Un orage se prépare quand un certain gardien tombe sous la foudre… Les comptines de Dame Brume en disent plus.',
 petaix:'Pétaix, l\'oiseau de l\'orage, vit au-dessus des nuages. Remplis sa condition, traverse sa couche, puis assomme-le avant de lancer tes Cupules.',
 petaixnohit:'Pendant le combat contre Pétaix, de son apparition jusqu\'à ce qu\'il soit assommé, ne prends aucun coup.',
 petaixch:'Une fois Pétaix capturé, il peut revenir chromatique : vide les salles de sa couche sans être touché pour augmenter tes chances.'};
function achRewardInfo(u){try{if(u.k==='perm'||u.k==='mode'||u.k==='chro')return winInfo(u);if(u.k==='starter'){const d=sp(u.id);return{t:`Nouveau starter : ${d.name}`,d:`Type ${TD[d.type].n}${d.type2?' / '+TD[d.type2].n:''}. Tu pourras le choisir comme créature de départ au début d'une partie.`}}
 if(u.k==='bre')return{t:`Breloque : ${BRE[u.id][0]}`,d:`${BRE[u.id][1]}. Elle pourra apparaître dans les récompenses et les boutiques de tes prochaines parties.`};
 if(u.k==='ct'){const A=abGet(u.id);return{t:`CT : ${A.n}`,d:`${A.desc}. Capacité de type ${TD[A.ty].n}, recharge ${A.cd} s. Elle pourra être proposée à tes créatures de ce type, en montée de niveau et en boutique.`}}
 if(u.k==='rel'){const E=RELS[u.id];return{t:`Objet de boss : ${E.n}`,d:`${E.u}, mais ${E.v}. Il pourra apparaître parmi les trois objets proposés après un boss.`}}
 if(u.k==='tir'){const T=pasGet(u.id);return{t:`Tir : ${T?T.n:'?'}`,d:`${T?T.desc:''}. Ce tir spécial pourra sortir en salle au trésor, et plus rarement en CT.`}}}catch(_){}return{t:unlockName(u),d:''}}
const AZ={w:700,h:464};
function achZoomOpen(i){G.achZoom=i;G.achSel=i;G.achZt=performance.now();try{uiSnd('open')}catch(_){}}
function achZoomClose(){G.achZoom=null;try{uiSnd('back')}catch(_){}}
function achClick(p){if(G.achZoom!=null){const x=SCX-AZ.w/2,y=(H-AZ.h)/2;if(!inR(p,{x,y,w:AZ.w,h:AZ.h}))achZoomClose();return}for(let k=0;k<ACH_TABS.length;k++)if(inR(p,ATB(k))){achSetTab(k);return}for(const i of achTabList())if(inR(p,ACR2(i))){achZoomOpen(i);return}G={mode:'slotmenu',msel:4}}
function achKey(e){const n=ACH.length;if(G.achZoom!=null){if(e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='KeyQ'){achZoomOpen(achStep(G.achZoom,-1));return}if(e.code==='ArrowRight'||e.code==='KeyD'){achZoomOpen(achStep(G.achZoom,1));return}if(['Escape','Enter','Space','NumpadEnter','Backspace'].includes(e.code))achZoomClose();return}
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4,KeyA:-1,KeyQ:-1,KeyD:1,KeyW:-4,KeyZ:-4,KeyS:4}[e.code];if(e.code==='Tab'){achSetTab(((G.achTab||0)+1)%ACH_TABS.length);return}if(d){const TL=achTabList(),k=clamp(Math.max(0,TL.indexOf(G.achSel))+d,0,TL.length-1);G.achSel=TL[k];try{uiSnd('move')}catch(_){}return}
 if(['Enter','Space','NumpadEnter'].includes(e.code)){achZoomOpen(G.achSel||0);return}if(e.code==='Escape')G={mode:'slotmenu',msel:4}}
{const o=drawAchScreen;drawAchScreen=function(){const z=G.achZoom;if(z!=null)mouse.moved=false;o();if(z!=null)drawAchZoom()}}
function drawAchZoom(){const i=G.achZoom,a=ACH[i];if(!a)return;const ok=!!Store.ach[a.id],now=performance.now(),t=now/1000,u=Math.min(1,(now-G.achZt)/240),e=1-Math.pow(1-u,3),c=ACR2(i),
 tx=SCX-AZ.w/2,ty=(H-AZ.h)/2,x=c.x+(tx-c.x)*e,y=c.y+(ty-c.y)*e,w=c.w+(AZ.w-c.w)*e,h=c.h+(AZ.h-c.h)*e;
 ctx.save();ctx.fillStyle=`rgba(6,4,10,${.7*e})`;ctx.fillRect(0,0,W,H);pxFramed(x,y,w,h,{fill:ok?'#221a2a':'#17121e',ring:ok?['#ffe9a0','#f2c14e','#8a6a20']:['#6a5d80','#4a3d60','#241c30']});
 if(u<1){ctx.restore();return}
 /* médaille */
 const mx=tx+150,my=ty+128;if(ok){ctx.save();ctx.translate(mx,my);ctx.rotate(t*.4);for(let k=0;k<12;k++){ctx.rotate(Math.PI/6);ctx.fillStyle=k%2?'rgba(242,193,78,.14)':'rgba(255,246,220,.06)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-12,-110);ctx.lineTo(12,-110);ctx.closePath();ctx.fill()}ctx.restore()}
 achMedal(a,mx,my,72,ok,t);
 {const lab=ok?'OBTENU':'À DÉBLOQUER';ctx.font=F(13,700);const lw=ctx.measureText(lab).width+28;ctx.fillStyle=ok?'#5a3e18':'#2a2236';ctx.fillRect(mx-lw/2,my+84,lw,24);ctx.fillStyle=ok?'#f2c14e':'#4a3d60';ctx.fillRect(mx-lw/2,my+84,lw,3);ctx.fillRect(mx-lw/2,my+105,lw,3);ctx.fillStyle=ok?'#fff4e0':'#a898c0';ctx.textAlign='center';ctx.fillText(lab,mx,my+101)}
 ctx.font=F(11);ctx.fillStyle='#7d7290';ctx.textAlign='center';ctx.fillText(`${ACH_TABS[G.achTab||0][1]} : ${achTabList().indexOf(i)+1} sur ${achTabList().length}`,mx,my+128);
 /* textes */
 const rx=tx+290,rw=AZ.w-320;ctx.textAlign='left';if(ok)goldTxt(a.n,rx,ty+50,26,'left');else{ctx.font=F(24,700);ctx.fillStyle='#e6dcf2';ctx.fillText(a.n,rx,ty+50)}
 ctx.font=F(11,700);ctx.fillStyle='#9be7ff';ctx.fillText('LE DÉFI',rx,ty+80);ctx.font=FF(16);ctx.fillStyle='#fff4e0';achWrap(a.d,rw).forEach((l,k)=>ctx.fillText(l,rx,ty+100+k*20));
 let yy=ty+100+achWrap(a.d,rw).length*20+14;ctx.font=F(11,700);ctx.fillStyle='#9be7ff';ctx.fillText('COMMENT L\'OBTENIR',rx,yy);yy+=20;ctx.font=F(13);ctx.fillStyle='#d8cde8';for(const l of achWrap(ACH_TIP[a.id]||a.d,rw)){ctx.fillText(l,rx,yy);yy+=18}{const pg=!ok&&achProg(a.id);if(pg){ctx.fillStyle='#f2c14e';ctx.font=F(13,700);ctx.fillText(pg,rx,yy+4)}}
 /* récompense */
 const by=ty+AZ.h-158;ctx.fillStyle='#5a3e18';for(let xx=tx+30;xx<tx+AZ.w-30;xx+=8)ctx.fillRect(xx,by-14,4,3);
 const R=achRewardInfo(a.u),R2=a.u2&&achRewardInfo(a.u2),ix=tx+70,iy=by+46;ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(ix,iy,36,0,7);ctx.fill();ctx.strokeStyle=ok?'#f2c14e':'#4a3d60';ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.arc(ix,iy,34,0,7);ctx.clip();
  ctx.translate(ix,iy);ctx.scale(1.55,1.55);if(!ok){try{ctx.filter='grayscale(1) brightness(.7)'}catch(_){}}try{achvRewardIcon(a.u,0,0)}catch(_){}ctx.restore();
 ctx.font=F(11,700);ctx.fillStyle='#9be7ff';ctx.textAlign='left';ctx.fillText(ok?'CE QU\'IL A DÉBLOQUÉ':'CE QU\'IL DÉBLOQUE',tx+124,by+12);goldTxt(R.t,tx+124,by+36,19,'left',ok?null:'#c8bcd8');
 ctx.font=F(12.5);ctx.fillStyle='#c8bcd8';if(R2){achWrap(R.d.split('. ')[0]+'.',AZ.w-160).slice(0,1).forEach(l=>ctx.fillText(l,tx+124,by+54));goldTxt(R2.t,tx+124,by+78,19,'left',ok?null:'#c8bcd8');ctx.font=F(12.5);ctx.fillStyle='#c8bcd8';ctx.textAlign='left';achWrap(R2.d.split('. ')[0]+'.',AZ.w-160).slice(0,2).forEach((l,k)=>ctx.fillText(l,tx+124,by+96+k*16))}else achWrap(R.d,AZ.w-160).slice(0,4).forEach((l,k)=>ctx.fillText(l,tx+124,by+58+k*17));if(CLANS[a.id])drawCarnet(tx+290,ty+232,376,!0);
 ctx.font=F(12);ctx.fillStyle='#6d6380';ctx.textAlign='center';ctx.fillText('← → : succès voisin     Échap / clic à côté : fermer',SCX,ty+AZ.h-16);ctx.restore()}
