/* Capture Donjon — jeu/fiche-style.js */
/* ================= habillage de la fiche (menu F) =================
   Même matière que le HUD et les menus : fond de mur de pierre à la torche, panneaux de pierre usée
   aux ferrures de bronze, plaques de titre en bronze gravé, barres cerclées de bronze,
   médaillons de capacité avec leur icône peinte, onglets en plaques avec icône. */
/* fond : mur de pierre sombre, halo de torche, poussière qui flotte */
function ficheBg(t){ctx.fillStyle='#09060d';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalAlpha=.55;ctx.fillStyle=STONE();ctx.fillRect(0,0,W,H);ctx.restore();
 for(const[x,ph]of[[70,0],[W-70,2.1]]){const f=.85+.15*Math.sin(t*9+ph)*Math.sin(t*3.7+ph);const g=ctx.createRadialGradient(x,40,4,x,40,330*f);g.addColorStop(0,'rgba(255,170,70,.16)');g.addColorStop(1,'rgba(255,170,70,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 const v=ctx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.7)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 for(let k=0;k<22;k++){const x=(k*173+t*(6+k%4))%W,y=(k*97+t*(9+k%5)*2)%H,a=.05+.06*Math.sin(t*1.3+k);ctx.fillStyle=`rgba(255,220,170,${Math.max(0,a)})`;ctx.fillRect(x,y,1.6,1.6)}
 /* liseré sous les onglets */
 const gg=ctx.createLinearGradient(0,0,W,0);gg.addColorStop(0,'rgba(201,138,43,0)');gg.addColorStop(.5,'rgba(232,184,74,.55)');gg.addColorStop(1,'rgba(201,138,43,0)');ctx.fillStyle=gg;ctx.fillRect(30,56,W-60,1.5)}
/* panneau de pierre ; acc = couleur d'accent (type, or, etc.) */
function mPanel(x,y,w,h,title,acc){const seed=((x*13+y*7+w)|0)%997,t=performance.now()/1000,a=acc||'#8a7da0';ctx.save();
 roughPath(x+2,y+6,w,h,12,seed,1.4);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#241a32');g.addColorStop(1,'#120d1a');roughPath(x,y,w,h,12,seed,1.4);ctx.fillStyle=g;ctx.fill();
 ctx.save();roughPath(x,y,w,h,12,seed,1.4);ctx.clip();ctx.globalAlpha=.85;ctx.fillStyle=STONE();ctx.translate(-(seed%80),-(seed%60));ctx.fillRect(x+(seed%80),y+(seed%60),w,h);ctx.translate(seed%80,seed%60);ctx.globalAlpha=1;
  const ag=ctx.createRadialGradient(x+w*.5,y,4,x+w*.5,y,Math.max(w,h)*.8);ag.addColorStop(0,a+'26');ag.addColorStop(1,a+'00');ctx.fillStyle=ag;ctx.fillRect(x,y,w,h);
  const sh=ctx.createLinearGradient(0,y+h-30,0,y+h);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=sh;ctx.fillRect(x,y+h-30,w,30);
  ctx.strokeStyle='rgba(255,240,220,.07)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y+h);ctx.lineTo(x,y+1);ctx.lineTo(x+w,y+1);ctx.stroke();ctx.restore();
 crack(x,y,w,h,seed);
 ctx.strokeStyle='#43355c';ctx.lineWidth=2;roughPath(x,y,w,h,12,seed,1.4);ctx.stroke();
 ctx.strokeStyle=a;ctx.globalAlpha=.45;ctx.lineWidth=1;roughPath(x+6,y+6,w-12,h-12,8,seed+3,.6);ctx.stroke();ctx.globalAlpha=1;
 const bc='#8a6a42';bracket(x-1,y-1,1,1,bc,16);bracket(x+w+1,y-1,-1,1,bc,16);bracket(x-1,y+h+1,1,-1,bc,16);bracket(x+w+1,y+h+1,-1,-1,bc,16);
 for(const[px,py]of[[x+9,y+9],[x+w-9,y+9],[x+9,y+h-9],[x+w-9,y+h-9]]){ctx.fillStyle='#3a2a14';ctx.beginPath();ctx.arc(px,py,2.6,0,7);ctx.fill();ctx.fillStyle='#c9a060';ctx.beginPath();ctx.arc(px-.6,py-.6,1.3,0,7);ctx.fill()}
 ctx.restore();if(title)ficheTag(x+16,y-9,title,a)}
/* plaque de titre en bronze, à cheval sur le bord du panneau */
function ficheTag(x,y,txt,acc){ctx.save();ctx.font=FF(13.5);const s=txt,tw=ctx.measureText(s).width,w=tw+42,h=22;
 ctx.fillStyle='rgba(0,0,0,.55)';rr(x+1,y+3,w,h,5);ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#6a4e26');g.addColorStop(.5,'#4a3418');g.addColorStop(1,'#2e200e');ctx.fillStyle=g;rr(x,y,w,h,5);ctx.fill();
 ctx.strokeStyle='#d8a650';ctx.lineWidth=1.2;rr(x+.5,y+.5,w-1,h-1,5);ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1;rr(x+3,y+3,w-6,h-6,3);ctx.stroke();
 /* gemme d'accent */
 const gx=x+13,gy=y+h/2;ctx.fillStyle='#1a1008';ctx.beginPath();ctx.moveTo(gx,gy-6);ctx.lineTo(gx+5,gy);ctx.lineTo(gx,gy+6);ctx.lineTo(gx-5,gy);ctx.closePath();ctx.fill();
 const gg=ctx.createLinearGradient(gx-4,gy-4,gx+4,gy+4);gg.addColorStop(0,'#fff');gg.addColorStop(.35,acc||'#9be7ff');gg.addColorStop(1,shade(acc&&acc[0]==='#'&&acc.length===7?acc:'#9be7ff',-.5));ctx.fillStyle=gg;ctx.beginPath();ctx.moveTo(gx,gy-4.5);ctx.lineTo(gx+3.8,gy);ctx.lineTo(gx,gy+4.5);ctx.lineTo(gx-3.8,gy);ctx.closePath();ctx.fill();
 ctx.textAlign='left';ctx.fillStyle='#1a0f06';ctx.fillText(s,x+25,y+16.5);const tg=ctx.createLinearGradient(0,y+5,0,y+16);tg.addColorStop(0,'#fff0c4');tg.addColorStop(1,'#e9b44e');ctx.fillStyle=tg;ctx.fillText(s,x+25,y+15.5);
 ctx.restore();return w}
/* barre cerclée de bronze, avec reflet et graduations */
function mBar(x,y,w,h,f,c1,c2){f=clamp(f,0,1);ctx.save();ctx.fillStyle='#07050b';rr(x-2,y-2,w+4,h+4,(h+4)/2);ctx.fill();
 ctx.fillStyle='#120d1a';rr(x,y,w,h,h/2);ctx.fill();
 if(f>0){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c2||c1);g.addColorStop(1,c1);ctx.fillStyle=g;rr(x,y,Math.max(h,w*f),h,h/2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.28)';rr(x+2,y+1,Math.max(0,w*f-4),Math.max(1.5,h*.32),h/3);ctx.fill()}
 if(w>60){ctx.fillStyle='rgba(0,0,0,.35)';const n=w>140?10:5;for(let k=1;k<n;k++)ctx.fillRect(x+w*k/n,y+1,1,h-2)}
 const bg=ctx.createLinearGradient(0,y-2,0,y+h+2);bg.addColorStop(0,'#d8a650');bg.addColorStop(1,'#5a3e18');ctx.strokeStyle=bg;ctx.lineWidth=1.2;rr(x-1.5,y-1.5,w+3,h+3,(h+3)/2);ctx.stroke();ctx.restore()}
/* médaillon de capacité (même dessin que le HUD, en petit) */
function abMedal(A,x,y,r,key,o={}){const tc=A?TD[A.ty].c:'#4a3d62';ctx.save();
 if(o.glow){const g=ctx.createRadialGradient(x,y,r-3,x,y,r+8);g.addColorStop(0,tc+'00');g.addColorStop(.4,tc+'77');g.addColorStop(1,tc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+8,0,7);ctx.fill()}
 const rg=ctx.createLinearGradient(x,y-r-3,x,y+r+3);rg.addColorStop(0,'#d8a650');rg.addColorStop(.5,'#7a5a22');rg.addColorStop(1,'#4a3414');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,r+2.5,0,7);ctx.fill();
 ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 if(A){const g2=ctx.createRadialGradient(x,y-3,1,x,y,r);g2.addColorStop(0,tc+'66');g2.addColorStop(1,tc+'10');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();abIcon(A,x,y-.5,r*1.72,!!o.dim)}
 else{ctx.strokeStyle='#3a2e4a';ctx.setLineDash([3,3]);ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,r-5,0,7);ctx.stroke();ctx.setLineDash([])}
 const hl=ctx.createLinearGradient(x,y-r,x,y);hl.addColorStop(0,'rgba(255,255,255,.16)');hl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=hl;ctx.beginPath();ctx.ellipse(x,y-r*.45,r*.7,r*.4,0,0,7);ctx.fill();
 if(key){const kx=x-r*.78,ky=y-r*.78;ctx.fillStyle='#0a070f';rr(kx-8,ky-7,16,16,4);ctx.fill();ctx.fillStyle='#2a2138';rr(kx-8,ky-8,16,15,4);ctx.fill();ctx.strokeStyle='#c98a2b';ctx.lineWidth=1;rr(kx-8,ky-8,16,15,4);ctx.stroke();ctx.fillStyle='#e8def5';ctx.font=F(10.5,700);ctx.textAlign='center';ctx.fillText(key,kx,ky+3.5)}
 ctx.restore()}
/* médaillon de passif ou de tir modifié : symbole du type dans un cercle (anneau orange pour les tirs) */
function pasMedal(P2,x,y,r,key){const ty=P2.tir?P2.tt:P2.ty,tc=TD[ty]?TD[ty].c:'#f2c14e';ctx.save();
 ctx.fillStyle=P2.tir?'#ff9f68':'#c98a2b';ctx.beginPath();ctx.arc(x,y,r+2.5,0,7);ctx.fill();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 const g=ctx.createRadialGradient(x,y-3,1,x,y,r);g.addColorStop(0,tc+'55');g.addColorStop(1,tc+'08');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 if(typeof typeSym==='function'){ctx.save();ctx.translate(x,y);typeSym(ctx,ty,r*.6,'#fff');ctx.restore()}
 if(P2.tir){ctx.strokeStyle='#ff9f68';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+r*.35,y+r*.55);ctx.lineTo(x+r*.95,y+r*.95);ctx.stroke()}
 if(key){const kx=x-r*.78,ky=y-r*.78;ctx.fillStyle='#2a2138';rr(kx-8,ky-8,16,15,4);ctx.fill();ctx.strokeStyle='#c98a2b';ctx.lineWidth=1;rr(kx-8,ky-8,16,15,4);ctx.stroke();ctx.fillStyle='#e8def5';ctx.font=F(10.5,700);ctx.textAlign='center';ctx.fillText(key,kx,ky+3.5)}
 ctx.restore()}
/* onglets du haut : plaques avec icône */
const FTI={stats:'paw',pouv:'bolt',carac:'book',up:'burst',inv:'chest'};
function ficheTabs(mm){const t=performance.now()/1000;MTABS.forEach(([tk,n],i)=>{const c=TBR(i),on=G.menuTab===tk,hv=inR(mouse,c);woodBtn(c.x,c.y,c.w,c.h,on,false,t,10,300+i*17);
  if(hv&&!on){ctx.save();ctx.strokeStyle='rgba(155,231,255,.5)';ctx.lineWidth=1.2;rr(c.x+3,c.y+3,c.w-6,c.h-6,7);ctx.stroke();ctx.restore()}
  let fz=MTABS.length>4?15:18;ctx.font=FF(fz);while(TZK&&ctx.measureText(n).width>c.w-46&&fz>6){fz-=.5;ctx.font=FF(fz)}const tw=ctx.measureText(n).width,ix=c.x+c.w/2-tw/2-(fz<18?9:12);drawIcon(FTI[tk],ix,c.y+c.h/2,on?'#ffd36b':'#d8c0a0',t);
  if(on)goldTxt(n,ix+14,c.y+25,fz,'left');else{ctx.textAlign='left';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeStyle='#0b0810';ctx.strokeText(n,ix+14,c.y+25);ctx.fillStyle=hv?'#f6e2b8':'#ecd9b8';ctx.fillText(n,ix+14,c.y+25)}
  const nInv=(G.cts||[]).length+(G.vits||[]).length+(G.charms||[]).length+(G.candies||0),bad=tk==='inv'?(nInv?`${nInv}`:''):tk==='up'?(mm&&mm.offers.length?'★':mm&&mm.pts>0?`+${mm.pts}`:''):'';
  if(bad){ctx.font=F(11,700);const bw=Math.max(18,ctx.measureText(bad).width+10),bx=c.x+c.w-bw/2-4,by=c.y+2,pu=tk==='up'?.85+.15*Math.sin(t*5):1;ctx.save();ctx.translate(bx,by);ctx.scale(pu,pu);ctx.fillStyle='#f2c14e';rr(-bw/2,-9,bw,18,9);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1.5;rr(-bw/2,-9,bw,18,9);ctx.stroke();ctx.fillStyle='#1b1422';ctx.textAlign='center';ctx.fillText(bad,0,4);ctx.restore()}})}
/* cartes d'équipe : plaques avec portrait et PV */
function ficheTeam(){const t=performance.now()/1000;G.team.forEach((m,i)=>{const c=MT(i),sel=i===G.menuSel,d=sp(m.id),tc=TD[d.type].c,hv=inR(mouse,c);
  drawPlate(c.x,c.y,c.w,c.h,sel,false,t,10,500+i*31);
  ctx.save();rr(c.x+3,c.y+3,c.w-6,c.h-6,8);ctx.clip();const gl=ctx.createRadialGradient(c.x+32,c.y+c.h/2,2,c.x+32,c.y+c.h/2,40);gl.addColorStop(0,tc+(sel?'66':'40'));gl.addColorStop(1,tc+'00');ctx.fillStyle=gl;ctx.fillRect(c.x,c.y,c.w,c.h);ctx.restore();
  if(hv&&!sel){ctx.save();ctx.strokeStyle='rgba(155,231,255,.45)';ctx.lineWidth=1.2;rr(c.x+3,c.y+3,c.w-6,c.h-6,7);ctx.stroke();ctx.restore()}
  ctx.globalAlpha=m.ko?.35:1;drawMon(ctx,d,c.x+32,c.y+38,.9,{still:!sel,sh:m.shiny,noAura:true});ctx.globalAlpha=1;
  ctx.textAlign='left';ctx.fillStyle=sel?'#fff4d6':'#efe9f7';ctx.font=F(14,700);let nm=(m.shiny?'✦ ':'')+d.name;while(ctx.measureText(nm).width>c.w-120&&nm.length>3)nm=nm.slice(0,-2)+'…';ctx.fillText(nm,c.x+62,c.y+22);
  {const s=`Nv ${m.lvl}`;ctx.font=F(10.5,700);const bw=ctx.measureText(s).width+10;ctx.fillStyle='#0b0810';rr(c.x+60,c.y+32,bw,14,7);ctx.fill();ctx.strokeStyle='#8a6a42';ctx.lineWidth=1;rr(c.x+60,c.y+32,bw,14,7);ctx.stroke();ctx.fillStyle='#9be7ff';ctx.textAlign='center';ctx.fillText(s,c.x+60+bw/2,c.y+42.5);
   const p=m.hp/m.max;mBar(c.x+68+bw,c.y+35,c.w-84-bw,7,p,p>.5?'#3fbf62':p>.25?'#d4a01a':'#c83a3a',p>.5?'#8af0a0':p>.25?'#ffe080':'#ff8a8a')}
  ctx.textAlign='right';ctx.font=F(10.5,700);if(i===G.act){ctx.fillStyle='#f2c14e';ctx.fillText('JOUÉE',c.x+c.w-10,c.y+18)}else if(m.ko){ctx.fillStyle='#ff6a6a';ctx.fillText('K.O.',c.x+c.w-10,c.y+18)}
  if(m.offers.length||m.pts>0){const pu=.85+.15*Math.sin(t*5);ctx.save();ctx.translate(c.x+c.w-4,c.y+c.h-6);ctx.scale(pu,pu);ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.strokeStyle='#0b0810';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#1b1422';ctx.font=F(10,700);ctx.textAlign='center';ctx.fillText(m.offers.length?'★':'+'+m.pts,0,3.5);ctx.restore()}})}
/* socle de pierre sous le portrait */
function fichePedestal(x,y,tc,t){ctx.save();ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.ellipse(x,y+16,96,20,0,0,7);ctx.fill();
 const sg=ctx.createLinearGradient(0,y,0,y+14);sg.addColorStop(0,'#3a2e4a');sg.addColorStop(1,'#1c1526');ctx.fillStyle=sg;ctx.fillRect(x-84,y,168,11);ctx.beginPath();ctx.ellipse(x,y+11,84,16,0,0,Math.PI);ctx.fill();
 ctx.fillStyle='#2e2440';ctx.beginPath();ctx.ellipse(x,y,84,16,0,0,7);ctx.fill();ctx.save();ctx.beginPath();ctx.ellipse(x,y,84,16,0,0,7);ctx.clip();ctx.globalAlpha=.7;ctx.fillStyle=STONE();ctx.fillRect(x-90,y-20,180,40);ctx.restore();
 ctx.strokeStyle='#8a6a42';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,y,84,16,0,0,7);ctx.stroke();
 ctx.strokeStyle=tc;ctx.globalAlpha=.55+.25*Math.sin(t*2);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,64,11.5,0,0,7);ctx.stroke();ctx.globalAlpha=1;
 for(let k=0;k<6;k++){const a=t*.7+k*Math.PI/3,px=x+Math.cos(a)*64,py=y+Math.sin(a)*11.5;ctx.fillStyle=tc;ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(px,py,1.6,0,7);ctx.fill()}ctx.globalAlpha=1;
 for(let k=0;k<5;k++){const ph=(t*.35+k*.2)%1,px=x-50+k*25+Math.sin(t+k)*6;ctx.fillStyle=tc;ctx.globalAlpha=.5*(1-ph);ctx.beginPath();ctx.arc(px,y-ph*120,1.8,0,7);ctx.fill()}
 ctx.restore()}
/* barre ornée : cadre de bronze avec fleurons en losange aux deux bouts ; f0 = part « de base » plus pâle */
function ornBar(x,y,w,h,f,c1,c2,f0){f=clamp(f,0,1);ctx.save();
 for(const[ex,s]of[[x-3,-1],[x+w+3,1]]){const cy=y+h/2,r=h*.55+2;ctx.fillStyle='#1a0f06';ctx.beginPath();ctx.moveTo(ex+s*r*1.5,cy);ctx.lineTo(ex,cy-r);ctx.lineTo(ex-s*r*.5,cy);ctx.lineTo(ex,cy+r);ctx.closePath();ctx.fill();
  const g=ctx.createLinearGradient(0,cy-r,0,cy+r);g.addColorStop(0,'#ffe2a0');g.addColorStop(.5,'#c98a2b');g.addColorStop(1,'#5a3a10');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(ex+s*(r*1.5-1.5),cy);ctx.lineTo(ex,cy-r+1.5);ctx.lineTo(ex-s*(r*.5-1),cy);ctx.lineTo(ex,cy+r-1.5);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1a0f06';ctx.beginPath();ctx.arc(ex+s*r*.35,cy,1.3,0,7);ctx.fill()}
 ctx.fillStyle='#07050b';rr(x-2,y-2,w+4,h+4,3);ctx.fill();ctx.fillStyle='#120d1a';rr(x,y,w,h,2);ctx.fill();
 if(f0!=null&&f0>0){ctx.fillStyle=c1+'55';rr(x,y,w*clamp(f0,0,1),h,2);ctx.fill()}
 if(f>0){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c2||c1);g.addColorStop(1,c1);ctx.fillStyle=g;const x0=f0!=null?x+w*clamp(Math.min(f0,f),0,1)-(f0>0?1:0):x,w0=f0!=null?w*f-(x0-x):w*f;if(w0>0){rr(x0,y,Math.max(2,w0),h,2);ctx.fill()}
  ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+1,y+1,Math.max(0,w*f-2),Math.max(1.4,h*.3))}
 if(w>60){ctx.fillStyle='rgba(0,0,0,.4)';const n=w>140?10:5;for(let k=1;k<n;k++)ctx.fillRect(x+w*k/n,y+1,1,h-2)}
 const bg=ctx.createLinearGradient(0,y-2,0,y+h+2);bg.addColorStop(0,'#e8b85a');bg.addColorStop(1,'#5a3e18');ctx.strokeStyle=bg;ctx.lineWidth=1.4;rr(x-1.5,y-1.5,w+3,h+3,3);ctx.stroke();ctx.restore()}
/* médaillon rond en bronze avec un texte « grimoire » (niveau…) */
function ringMedal(x,y,r,txt,col){ctx.save();const g=ctx.createLinearGradient(0,y-r,0,y+r);g.addColorStop(0,'#ffe2a0');g.addColorStop(.5,'#c98a2b');g.addColorStop(1,'#5a3a10');ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.arc(x,y+1.5,r+2.5,0,7);ctx.fill();ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+2,0,7);ctx.fill();
 for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.fillStyle='#5a3a10';ctx.beginPath();ctx.arc(x+Math.cos(a)*(r+1),y+Math.sin(a)*(r+1),.9,0,7);ctx.fill()}
 ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x,y,r-1,0,7);ctx.fill();const ig=ctx.createRadialGradient(x,y-r*.3,1,x,y,r);ig.addColorStop(0,(col||'#9be7ff')+'44');ig.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(x,y,r-1,0,7);ctx.fill();
 ctx.font=FF(r>12?15:12);ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#0b0810';ctx.strokeText(txt,x,y+r*.36);ctx.fillStyle=col||'#9be7ff';ctx.fillText(txt,x,y+r*.36);ctx.restore()}
/* texte « grimoire » doré avec contour */
function goldTxt(t,x,y,s,al,col){ctx.save();ctx.font=FF(s);ctx.textAlign=al||'left';ctx.lineWidth=Math.max(2.5,s*.2);ctx.strokeStyle='#120a04';ctx.lineJoin='round';ctx.strokeText(t,x,y);if(col)ctx.fillStyle=col;else{const g=ctx.createLinearGradient(0,y-s*.8,0,y);g.addColorStop(0,'#fff3cc');g.addColorStop(1,'#e9b44e');ctx.fillStyle=g}ctx.fillText(t,x,y);ctx.restore()}
