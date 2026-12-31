/* Capture Donjon — jeu/accueil-menus.js */
/* ================= menus d'accueil : panneaux de bois, sauvegardes, plongée dans la grotte =================
   4) Accueil et menu de sauvegarde : chaque choix est un panneau de bois suspendu par deux chaînes à une tringle
      de fer ; il se balance quand on le choisit. Une Cupule roule jusqu'au choix, une torche s'allume à côté.
   5) Choix de la sauvegarde : créature de tête sur son socle avec l'équipe, couche atteinte et son nom,
      temps de jeu, chromatiques trouvés ; une sauvegarde vide est un œuf scellé qui remue.
   6) « Continuer » et « Nouvelle partie » : la caméra plonge dans la gueule de la grotte, noir, puis le jeu.
   Les menus de pause et d'options en jeu gardent leurs plaques de pierre. */

const WOOD_MODES=['home','slotmenu','pause','options'],WSW={};
/* ---------- panneau de bois ---------- */
function woodPlank(x,y,w,h,on,dis,seed,t){ctx.save();const R=k=>mHash(seed*31+k);
 roughPath(x+3,y+5,w,h,7,seed,1.8);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);if(dis){g.addColorStop(0,'#4a4038');g.addColorStop(1,'#2a241f')}else if(on){g.addColorStop(0,'#9a6a3c');g.addColorStop(1,'#5a361a')}else{g.addColorStop(0,'#6e4a2a');g.addColorStop(1,'#3e2814')}
 roughPath(x,y,w,h,7,seed,1.8);ctx.fillStyle=g;ctx.fill();
 ctx.save();roughPath(x,y,w,h,7,seed,1.8);ctx.clip();
 /* deux planches, veinage, nœuds */
 const by=y+Math.round(h*.52);ctx.fillStyle='rgba(20,10,4,.75)';ctx.fillRect(x,by-1,w,2);ctx.fillStyle='rgba(255,220,170,.08)';ctx.fillRect(x,by+1,w,1);
 ctx.strokeStyle=dis?'rgba(0,0,0,.18)':'rgba(30,14,4,.32)';ctx.lineWidth=1;
 for(let k=0;k<7;k++){const yy=y+4+k*(h-8)/6+(k>=3?2:0);if(Math.abs(yy-by)<3)continue;ctx.beginPath();for(let xx=x;xx<=x+w;xx+=8){const v=Math.sin(xx*.03+k*1.7+seed)*1.6+Math.sin(xx*.11+k)*.6;xx===x?ctx.moveTo(xx,yy+v):ctx.lineTo(xx,yy+v)}ctx.stroke()}
 for(let k=0;k<3;k++){const kx=x+40+R(k)*(w-80),ky=k%2?y+h*.28:y+h*.76;ctx.fillStyle='rgba(30,14,4,.45)';ctx.beginPath();ctx.ellipse(kx,ky,5+R(k+9)*4,2.2,0,0,7);ctx.fill();ctx.strokeStyle='rgba(30,14,4,.3)';ctx.beginPath();ctx.ellipse(kx,ky,9+R(k+9)*4,3.6,0,0,7);ctx.stroke()}
 /* lumière : biseau, et lueur de la torche quand il est choisi */
 ctx.fillStyle='rgba(255,226,170,.14)';ctx.fillRect(x,y,w,2);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x,y+h-3,w,3);
 if(on){const f=.9+.1*Math.sin(t*11),tg=ctx.createRadialGradient(x+w+20,y+h/2,4,x+w+20,y+h/2,w*.75);tg.addColorStop(0,`rgba(255,170,70,${.32*f})`);tg.addColorStop(1,'rgba(255,170,70,0)');ctx.fillStyle=tg;ctx.fillRect(x,y,w,h)}
 ctx.restore();
 /* ferrures aux deux bouts, clous */
 for(const fx of(w>=120?[x+12,x+w-22]:[])){ctx.fillStyle=dis?'#2e2a30':'#2a2630';ctx.fillRect(fx,y-1,10,h+2);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(fx,y-1,2,h+2);for(const ny of[y+6,y+h-7]){ctx.fillStyle='#14121a';ctx.beginPath();ctx.arc(fx+5,ny,2.6,0,7);ctx.fill();ctx.fillStyle='#8a8494';ctx.beginPath();ctx.arc(fx+4.4,ny-.6,1.1,0,7);ctx.fill()}}
 ctx.strokeStyle=on?'#e8b85a':'#1a0f06';ctx.lineWidth=on?2:1.6;roughPath(x,y,w,h,7,seed,1.8);ctx.stroke();
 ctx.restore()}
function chainSeg(x1,y1,x2,y2){const d=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(d/6)),a=Math.atan2(y2-y1,x2-x1);ctx.save();
 for(let i=0;i<n;i++){const k=(i+.5)/n,x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle='#1a161e';ctx.lineWidth=3.2;ctx.beginPath();ctx.ellipse(0,0,4,i%2?1.2:2.6,0,0,7);ctx.stroke();ctx.strokeStyle=i%2?'#6a6474':'#8a8494';ctx.lineWidth=1.5;ctx.stroke();ctx.restore()}ctx.restore()}
function wallTorch(x,y,L,t){ctx.save();/* manche */ctx.fillStyle='#1a0f06';ctx.fillRect(x-3.5,y-2,7,26);ctx.fillStyle='#5a3a22';ctx.fillRect(x-2.5,y-1,5,24);ctx.fillStyle='#2a2630';ctx.fillRect(x-5,y+8,10,4);
 ctx.fillStyle=L>.05?'#3a1a0a':'#20140c';ctx.fillRect(x-4,y-6,8,6);
 if(L>.02){const f=Math.sin(t*14+x)*1.6,h=(18+Math.sin(t*9)*2)*L;ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(x,y-10,2,x,y-10,70*L);gg.addColorStop(0,`rgba(255,160,60,${.45*L})`);gg.addColorStop(1,'rgba(255,160,60,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(x,y-10,70*L,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#ff6a2d';ctx.beginPath();ctx.moveTo(x-6,y-5);ctx.quadraticCurveTo(x+f,y-5-h*1.6,x+6,y-5);ctx.fill();ctx.fillStyle='#ffb040';ctx.beginPath();ctx.moveTo(x-4,y-5);ctx.quadraticCurveTo(x+f*.7,y-5-h*1.1,x+4,y-5);ctx.fill();ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.moveTo(x-2,y-5);ctx.quadraticCurveTo(x+f*.4,y-5-h*.55,x+2,y-5);ctx.fill();
  for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;ctx.globalAlpha=L*(1-ph);ctx.fillStyle='#ffd070';ctx.fillRect(x+Math.sin(t*3+k*2)*5,y-12-ph*30,2,2)}}
 else{for(let k=0;k<2;k++){const ph=(t*.5+k/2)%1;ctx.globalAlpha=.25*(1-ph);ctx.fillStyle='#8a8494';ctx.beginPath();ctx.arc(x+Math.sin(t+k*3)*4,y-8-ph*22,2+ph*3,0,7);ctx.fill()}}
 ctx.restore()}

/* bouton de bois, même signature que drawPlate */
function woodBtn(x,y,w,h,on,dis,t,ch,seed){woodPlank(x,y,w,h,on,dis,seed||((x*7+y)|0),t);if(w<120){for(const[nx,ny]of[[x+7,y+7],[x+w-7,y+7],[x+7,y+h-7],[x+w-7,y+h-7]]){ctx.fillStyle='#14121a';ctx.beginPath();ctx.arc(nx,ny,2.4,0,7);ctx.fill();ctx.fillStyle='#8a8494';ctx.beginPath();ctx.arc(nx-.5,ny-.5,1,0,7);ctx.fill()}}}
/* ---------- liste en panneaux suspendus ---------- */
const _drawListStone=drawList;
drawList=function(mode){if(!WOOD_MODES.includes(mode))return _drawListStone(mode);
 const it=MENUS[mode](),now=performance.now(),t=now/1000;msTrack(mode);const S=WSW[mode]||(WSW[mode]={sw:it.map(()=>({a:0,v:0,L:0})),last:now,sel:-1});
 while(S.sw.length<it.length)S.sw.push({a:0,v:0,L:0});const dt=Math.min(.05,(now-S.last)/1000);S.last=now;
 it.forEach((o,i)=>{const c=LI(i,mode);if(inR(mouse,c)&&!o.dis&&mouse.moved)G.msel=i});const sel=G.msel||0;
 if(sel!==MS.lastSel){if(MS.lastSel>=0&&mode==='home'){MS.hop={i:MS.hopN++%3,at:now}}MS.lastSel=sel}
 if(sel!==S.sel){if(S.sel>=0&&S.sw[sel])S.sw[sel].v+=(S.sel<sel?.5:-.5);S.sel=sel}
 for(let i=0;i<S.sw.length;i++){const s=S.sw[i];s.v+=(-38*s.a-3.2*s.v)*dt;s.a+=s.v*dt;s.L+=((i===sel&&!(it[i]&&it[i].dis)?1:0)-s.L)*Math.min(1,dt*7)}
 const c0=LI(0,mode),rodY=c0.y-(mode==='options'?11:mode==='slotmenu'?16:mode==='pause'?14:24),cs=LI(sel,mode),ty=cs.y+cs.h/2;MS.curY=MS.curY==null?ty:MS.curY+(ty-MS.curY)*.2;
 const a0=msEase((now-MS.t0)/260);
 /* tringle de fer */
 ctx.save();ctx.globalAlpha=a0;const rx0=c0.x-26,rx1=c0.x+c0.w+26;ctx.fillStyle='#14121a';ctx.fillRect(rx0,rodY-4,rx1-rx0,8);ctx.fillStyle='#5a5464';ctx.fillRect(rx0,rodY-3,rx1-rx0,3);ctx.fillStyle='#8a8494';ctx.fillRect(rx0,rodY-3,rx1-rx0,1);
 for(const ex of[rx0,rx1]){ctx.fillStyle='#14121a';ctx.beginPath();ctx.arc(ex,rodY,7,0,7);ctx.fill();ctx.fillStyle='#6a6474';ctx.beginPath();ctx.arc(ex,rodY,5,0,7);ctx.fill();ctx.fillStyle='#2a2630';ctx.beginPath();ctx.arc(ex,rodY,2,0,7);ctx.fill()}ctx.restore();
 let prev=null;
 it.forEach((o,i)=>{const c=LI(i,mode),on=sel===i&&!o.dis,s=S.sw[i],ap=msEase((now-MS.t0-i*70)/380);if(ap<=0)return;
  const drop=(1-ap)*-60+Math.sin(Math.min(1,ap)*Math.PI)*(1-ap)*6,ang=s.a+Math.sin(t*1.1+i*1.7)*.004,px=c.x+c.w/2,py=c.y+drop,small=c.h<55;
  const att=[-c.w*.34,c.w*.34].map(dx=>[px+dx*Math.cos(ang),py+dx*Math.sin(ang)]);
  ctx.save();ctx.globalAlpha=ap;
  att.forEach(([ax,ay],k)=>{const top=prev?prev[k]:[px+(k?1:-1)*c.w*.34,rodY];chainSeg(top[0],top[1]+2,ax,ay+2)});
  ctx.translate(px,py);ctx.rotate(ang);ctx.translate(-px,-py);const x=c.x,y=py;
  woodPlank(x,y,c.w,c.h,on,o.dis,i*97+mode.length*13,t);
  for(const[ax]of[[-c.w*.34],[c.w*.34]]){ctx.fillStyle='#14121a';ctx.beginPath();ctx.arc(px+ax,y+2,3.6,0,7);ctx.fill();ctx.fillStyle='#8a8494';ctx.beginPath();ctx.arc(px+ax,y+2,2,0,7);ctx.fill()}
  /* alvéole brûlée + icône */
  const ix=x+46,iy=y+c.h/2,ik=iconFor(o.t),ir=small?15:17;ctx.fillStyle='#1a0f06';ctx.beginPath();ctx.arc(ix,iy,ir+2,0,7);ctx.fill();ctx.fillStyle=o.dis?'#221a14':'#120a04';ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.fill();ctx.strokeStyle=on?'#e8b85a':'#6a5a4a';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.stroke();
  drawIcon(ik,ix,iy+(on?-Math.abs(Math.sin(t*4))*2:0),o.dis?'#4a3e34':on?'#ffd36b':'#d8c0a0',on?t:0);
  /* texte gravé / doré */
  const hasBar=o.bar!=null,mw=hasBar?c.w-212:c.w-130;let fs=small?20:23;ctx.font=FF(fs);while(ctx.measureText(o.t).width>mw&&fs>13){fs--;ctx.font=FF(fs)}const tx0=hasBar?x+74+mw/2:SCX+14;
  const yy=y+(o.sub?(small?24:27):(small?34:38));
  if(on)goldTxt(o.t,tx0,yy,fs,'center');else{ctx.save();ctx.font=FF(fs);ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#120a04';ctx.lineJoin='round';ctx.strokeText(o.t,tx0,yy);ctx.fillStyle=o.dis?'#6a5c50':'#ecd9b8';ctx.fillText(o.t,tx0,yy);ctx.restore()}
  if(o.sub){ctx.save();let sf=13;ctx.font=FF(sf);while(ctx.measureText(o.sub).width>mw&&sf>10){sf-=.5;ctx.font=FF(sf)}ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#120a04';ctx.strokeText(o.sub,tx0,y+(small?42:47));ctx.fillStyle=o.dis?'#5a4e44':on?'#f6e2b8':'#c8b090';ctx.fillText(o.sub,tx0,y+(small?42:47));ctx.restore()}
  if(o.bar!=null){const bx=x+c.w-112,bby=y+c.h/2-4;ornBar(bx,bby,72,9,o.bar,'#c98a2b','#ffe08a');if(on){ctx.fillStyle='#ffd36b';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('◀',bx-14,bby+8);ctx.fillText('▶',bx+86,bby+8)}}
  ctx.restore();
  /* torche à droite du panneau */
  ctx.save();ctx.globalAlpha=ap;wallTorch(c.x+c.w+30,py+c.h/2-2,s.L,t);ctx.restore();
  prev=[-c.w*.34,c.w*.34].map(dx=>[px+dx*Math.cos(ang)-Math.sin(ang)*0,py+c.h+dx*Math.sin(ang)])});
 /* Cupule qui roule jusqu'au choix */
 const ca=msEase((now-MS.t0)/300);if(ca>0&&!(it[sel]&&it[sel].dis)){const bx=cs.x-30,vy=ty-MS.curY,sq=Math.min(.25,Math.abs(vy)*.01);ctx.save();ctx.globalAlpha=ca;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(bx,MS.curY+13,9,3,0,0,7);ctx.fill();ctx.translate(bx,MS.curY);ctx.scale(1-sq*.5,1+sq);drawCupule(ctx,0,-1,11,'basic',MS.curY/11+Math.sin(t*4)*.15,0);ctx.restore()}};

/* ---------- 5. choix de la sauvegarde ---------- */
function fmtTime(s){s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} h ${String(m).padStart(2,'0')}`:`${m} min`}
function sealedEgg(x,y,s,t,on){ctx.save();ctx.translate(x,y);const wob=Math.sin(t*(on?3.2:1.6))*(on?.09:.04)+(on&&Math.sin(t*.9)>.92?Math.sin(t*40)*.06:0);ctx.rotate(wob);ctx.scale(s,s);
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,26,20,5,0,0,7);ctx.fill();
 const g=ctx.createRadialGradient(-6,-10,2,0,0,30);g.addColorStop(0,on?'#fff6e0':'#a89cb8');g.addColorStop(1,on?'#d8c09a':'#5a4e6a');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,19,25,0,0,7);ctx.fill();ctx.strokeStyle='#1a1020';ctx.lineWidth=1.6;ctx.stroke();
 ctx.fillStyle=on?'rgba(120,80,40,.5)':'rgba(40,30,50,.5)';for(const[a,b,r]of[[-8,-12,2.4],[6,-4,1.8],[-4,8,2],[9,12,1.4],[2,-16,1.2]]){ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()}
 /* bande et sceau de cire */
 ctx.fillStyle=on?'#8a5a32':'#4a3e54';ctx.fillRect(-19,1,38,5);ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(-19,1,38,1);
 ctx.fillStyle='#1a0808';ctx.beginPath();ctx.arc(0,4,8,0,7);ctx.fill();const sg=ctx.createRadialGradient(-2,2,1,0,4,8);sg.addColorStop(0,on?'#ff6a5a':'#8a3a4a');sg.addColorStop(1,on?'#a01a1a':'#4a1a24');ctx.fillStyle=sg;ctx.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5,r=k%2?6.4:7.4;ctx.lineTo(Math.cos(a)*r,4+Math.sin(a)*r)}ctx.closePath();ctx.fill();
 ctx.strokeStyle=on?'#ffd0a0':'#c08a90';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2.5,1.5);ctx.lineTo(0,6.5);ctx.lineTo(2.5,1.5);ctx.moveTo(0,1);ctx.lineTo(0,3.5);ctx.stroke();
 ctx.restore()}
function drawSlotsFx(t){menuTitle('Choisis ta sauvegarde',122);msTrack('slots');const now=performance.now();
 for(let i=0;i<3;i++){const n=i+1,c=SC(i),on=G.msel===i,r=runOf(n),k=dexNb(Store.slots[n]),shn=Object.keys(Store.shinySlots[n]||{}).length;if(inR(mouse,c)&&mouse.moved)G.msel=i;
  const ap=msEase((now-MS.t0-i*80)/320);if(ap<=0)continue;ctx.save();ctx.globalAlpha=ap;ctx.translate(0,(1-ap)*26+(on?-4:0));
  const acc=on?'#f2c14e':r?'#7a6a9a':'#4a3e5c';mPanel(c.x,c.y,c.w,c.h,null,acc);if(on){ctx.strokeStyle='#e8b85a';ctx.lineWidth=2;roughPath(c.x,c.y,c.w,c.h,12,((c.x*13+c.y*7+c.w)|0)%997,1.4);ctx.stroke();plateSparkles(c.x,c.y,c.w,c.h,t)}
  {const s=`Sauvegarde ${n}`;ctx.font=FF(13.5);const tw=ctx.measureText(s).width+42;ficheTag(c.x+c.w/2-tw/2,c.y-10,s,on?'#f2c14e':'#9be7ff')}
  const mx=c.x+c.w/2;ctx.textAlign='center';
  if(r){const team=r.team||[],lead=team[r.act]||team[0],d=sp(lead.id);
   ctx.save();ctx.translate(mx,c.y+108);ctx.scale(.62,.62);fichePedestal(0,0,TD[d.type].c,on?t:0);ctx.restore();
   drawMon(ctx,d,mx,c.y+78,2.1,{still:!on,sh:lead.shiny,dir:'front'});if(lead.shiny)shinySparkle(mx,c.y+78,2,t);
   /* le reste de l'équipe, en petit */
   const others=team.filter(m=>m!==lead).slice(0,3);others.forEach((m,j)=>{const ox=mx+(j-(others.length-1)/2)*44,oy=c.y+134;drawMon(ctx,sp(m.id),ox,oy,.85,{still:!on,sh:m.shiny,dir:'front'})});
   goldTxt(`${d.name} · Nv ${lead.lvl}`,mx,c.y+(others.length?170:150),17,'center');
   ctx.font=FF(13);ctx.fillStyle='#9be7ff';ctx.fillText(runLieu(r)||`${r.floor>10?'Tout là-haut':r.floor>9?'Sous-sol':'Couche '+r.floor} · ${coucheNom(r.floor)}`,mx,c.y+(others.length?190:172));
   ctx.font=F(12,600);ctx.fillStyle='#b3a6c6';ctx.fillText(`⏱ ${fmtTime(r.time)}   ·   ✦ ${shn}   ·   ${k}/151`,mx,c.y+c.h-16)}
  else{sealedEgg(mx,c.y+96,1.6,t,on);ctx.font=FF(17);ctx.fillStyle=on?'#efe9f7':'#8a7da0';ctx.fillText(k?'Pas de partie en cours':'Nouvelle aventure',mx,c.y+168);
   ctx.font=FF(12.5);ctx.fillStyle='#7a6e90';ctx.fillText(k?'l\'œuf attend une nouvelle descente':'un œuf scellé attend son dresseur',mx,c.y+188);
   ctx.font=F(12,600);ctx.fillStyle='#b3a6c6';ctx.fillText(k?`✦ ${shn}   ·   ${k}/151 capturées`:'0/151 capturées',mx,c.y+c.h-16)}
  ctx.restore();if(on){const bx=c.x+c.w/2,by=c.y-34+Math.sin(t*5)*4;drawCupule(ctx,bx,by,11,'basic',Math.sin(t*4)*.3,0)}}
 keyHints(500,[['← →','choisir'],['Entrée','ouvrir'],['Échap','retour']])}

/* ---------- 6. plongée dans la grotte ---------- */
const DIVE_T=1.15;
function startDive(then){G={mode:'dive',dive:{t0:performance.now(),then,done:false}};try{encWhoosh()}catch(_){}}
function drawDive(){const D=G.dive,now=performance.now(),t=now/1000,k=Math.min(1,(now-D.t0)/1000/DIVE_T),e=k*k*k;
 const mxs=HL&&HS.off?(HL.mouth.cx+HS.off(.82))*3:SCX,mys=150*3,s=1+e*6.5,fx=mxs+(SCX-mxs)*k,fy=mys+(H/2-mys)*k;
 ctx.save();ctx.translate(fx,fy);ctx.scale(s,s);ctx.translate(-mxs,-mys);homeBg(t);homeDeco(t);ctx.restore();
 /* vitesse : traits qui filent vers les bords */
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const a=i*2.4,r0=60+((i*97)%140)+e*200,len=20+e*140;ctx.strokeStyle=`rgba(190,120,255,${.25*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(SCX+Math.cos(a)*r0,H/2+Math.sin(a)*r0);ctx.lineTo(SCX+Math.cos(a)*(r0+len),H/2+Math.sin(a)*(r0+len));ctx.stroke()}ctx.restore();
 const v=ctx.createRadialGradient(SCX,H/2,40,SCX,H/2,W*.7);v.addColorStop(0,`rgba(0,0,0,${Math.min(1,k*1.2)*.6})`);v.addColorStop(1,`rgba(0,0,0,${Math.min(1,.3+k)})`);ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 const b=Math.max(0,(k-.6)/.4);ctx.fillStyle=`rgba(0,0,0,${b})`;ctx.fillRect(0,0,W,H);
 if(k>=1&&!D.done){D.done=true;HS.fade=performance.now();D.then()}}
function hsFadeOver(){if(!HS.fade)return;const q=(performance.now()-HS.fade)/700;if(q>=1){HS.fade=0;return}ctx.fillStyle=`rgba(0,0,0,${1-q*q})`;ctx.fillRect(0,0,W,H)}
const _drawMenusBase=drawMenus;drawMenus=function(){if(G.mode==='dive'){drawDive();return}if(G.mode==='slots'){const t=performance.now()/1000;homeBg(t);ctx.fillStyle='rgba(8,5,12,.66)';ctx.fillRect(0,0,W,H);drawSlotsFx(t);return}_drawMenusBase()};
const _drawTitleBase=drawTitle;drawTitle=function(){_drawTitleBase();hsFadeOver()};
const _drawIntroBase=drawIntro;drawIntro=function(){_drawIntroBase();hsFadeOver()};
const _slotMenuBase=MENUS.slotmenu;MENUS.slotmenu=()=>{const it=_slotMenuBase();for(const o of it)if(o.t==='Continuer'||o.t==='Nouvelle partie'){const a=o.a;o.a=()=>startDive(a)}return it};
