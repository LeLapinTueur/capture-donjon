/* Capture Donjon — jeu/moments.js */
/* ================= moments forts en pixel art =================
   Escalier de sortie : cadre de pierres taillées et marches qui s'enfoncent, dessinés pixel par pixel ;
   il s'ouvre en se creusant (poussière) et une flèche dorée en pixels invite à descendre.
   Descente entre deux couches : puits en briques de pixels qui défilent, chute de la créature au centre,
   traînées et poussière en pixels, nom de la couche en doré, jauge de profondeur en gemmes.
   Fin de partie : titre qui tombe, panneau qui glisse, équipe qui apparaît une à une sur des socles ;
   cendres qui tombent après un K.O., confettis en pixels après une victoire.
   Remplace drawStairs, drawDescend et drawEnd. */
const MOMP=3,momps=v=>Math.round(v/MOMP)*MOMP;
function moR(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}

/* ---------- escalier ---------- */
const STAIRC={};
function stairsCv(sd){const bio=biomeOf(G.floor),key=bio+'|'+G.floor+'|'+sd;if(STAIRC[key])return STAIRC[key];const RK=BIO().rock,R0=mulberry(G.floor*977+sd*13),cw=Math.round(STW/MOMP),ch=Math.round(STH/MOMP),F=3,W2=cw+2*F,H2=ch+2*F;
 const c=document.createElement('canvas');c.width=W2;c.height=H2+2;const g=c.getContext('2d'),P=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
 /* cadre de blocs */
 const blocks=[];let x=0;while(x<W2){const w=3+Math.floor(R0()*3);blocks.push([x,0,Math.min(w,W2-x),F]);blocks.push([x,H2-F,Math.min(w,W2-x),F]);x+=w}
 let y=F;while(y<H2-F){const h=3+Math.floor(R0()*3);blocks.push([0,y,F,Math.min(h,H2-F-y)]);blocks.push([W2-F,y,F,Math.min(h,H2-F-y)]);y+=h}
 for(const[bx,by,bw,bh]of blocks){const b=shade(RK[0],(R0()-.5)*.3);for(let j=0;j<bh;j++)for(let i=0;i<bw;i++){let col=b;if(j===0||i===0)col=shade(b,.3);if(j===bh-1||i===bw-1)col=shade(b,-.45);P(bx+i,by+j,col)}}
 /* marches : bandes verticales qui s'assombrissent et rétrécissent vers le fond */
 const N=5,sw=cw/N;for(let k=0;k<N;k++){const ins=Math.round(k*1.1),x0=F+(sd>0?Math.round(k*sw):Math.round(cw-(k+1)*sw)),x1=F+(sd>0?Math.round((k+1)*sw):Math.round(cw-k*sw)),lum=-.1-k*.18;
  for(let j=F+ins;j<H2-F-ins;j++)for(let i=x0;i<x1;i++){let col=shade(RK[0],lum);const edge=sd>0?i===x0:i===x1-1;if(edge)col=shade(RK[0],lum+.32);else if(sd>0?i===x1-1:i===x0)col=shade(RK[0],lum-.25);if(j===F+ins)col=shade(col,-.2);P(i,j,col)}
  for(let j=F;j<F+ins;j++)for(let i=x0;i<x1;i++)P(i,j,'#05030a');for(let j=H2-F-ins;j<H2-F;j++)for(let i=x0;i<x1;i++)P(i,j,'#05030a')}
 /* ombre au fond, en trame */
 const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];for(let j=F;j<H2-F;j++)for(let i=F;i<W2-F;i++){const q=sd>0?(i-F)/cw:1-(i-F)/cw;if(q*16>B[j%4][i%4]+6){g.fillStyle='rgba(4,2,8,.55)';g.fillRect(i,j,1,1)}}
 /* contour et ombre portée */
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(1,H2,W2,2);return STAIRC[key]=c}
function drawStairs(T,time){stairsFix();const ap=T.t0?Math.min(1,(performance.now()-T.t0)/900):1,e=1-Math.pow(1-ap,3),c=stairsCv(T.side),w=c.width*MOMP,h=c.height*MOMP,vis=Math.max(MOMP,momps(h*e));
 const x0=momps(T.x-w/2),y0=momps(T.y-h/2+(h-vis)/2);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,0,Math.round((c.height-vis/MOMP)/2),c.width,vis/MOMP,x0,y0,w,vis);
 if(ap<1){for(let k=0;k<6;k++){const a=k*1.05+time*3,rr2=w*.5+Math.sin(time*9+k)*6;moR(momps(T.x+Math.cos(a)*rr2),momps(T.y+Math.sin(a)*rr2*.5),MOMP,MOMP,'#b8a890')}}
 else{const b=Math.round(Math.sin(time*4)*1.5)*MOMP,ax=momps(T.x),ay=momps(y0-24+b);for(let r=0;r<4;r++){moR(ax-(3-r)*MOMP,ay+r*MOMP,(7-2*r)*MOMP,MOMP,r===0?'#ffe2a0':'#f2c14e')}moR(ax-4*MOMP,ay-MOMP,9*MOMP,MOMP,'#3a2a10');
  ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(T.x,T.y,4,T.x,T.y,w*.7);lg.addColorStop(0,`rgba(242,193,78,${.1+.05*Math.sin(time*3)})`);lg.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=lg;ctx.fillRect(T.x-w,T.y-w,w*2,w*2)}
 ctx.restore()}

/* ---------- descente ---------- */
function drawDescend(){const d=G.desc;if(!d)return;const t=d.t,ease=q=>q*q*(3-2*q);
 if(t<DESC_GEN){if(t<DESC_WALK){const q=t/DESC_WALK,e=ease(q),x=d.px+(d.tx-d.px)*e,st=Math.min(4,Math.floor(q*5)),y=d.py+(d.ty-d.py)*e+st*MOMP+Math.abs(Math.sin(q*5*Math.PI))*-3,sc=1.1*SPR_K*(1-.42*e);
   ctx.save();try{ctx.filter=`brightness(${1-.7*e})`}catch(_){}ctx.globalAlpha=q<.65?1:Math.max(0,1-(q-.65)/.35);drawMon(ctx,sp(d.id),x,y,sc,{sh:d.sh,lx:d.tx-d.px,ly:0,walk:true});ctx.restore()}
  const f=Math.max(0,(t-DESC_WALK*.75)/(DESC_GEN-DESC_WALK*.75));ctx.fillStyle=`rgba(5,3,10,${Math.min(1,f)})`;ctx.fillRect(0,0,W,H);return}
 if(t>=DESC_OPEN){ctx.fillStyle=`rgba(5,3,10,${1-ease((t-DESC_OPEN)/(DESC_END-DESC_OPEN))})`;ctx.fillRect(0,0,W,H);return}
 const q=(t-DESC_GEN)/(DESC_OPEN-DESC_GEN),a=Math.min(1,q*5,(1-q)*6),fin=d.to>=DESC_MAX,bio=d.bio,acc=fin?'#f2c14e':bio?bio.door:'#9be7ff',RK=bio?bio.rock:['#5a5068','#2a2333','#7a7090'];
 moR(0,0,W,H,'#05030a');
 /* parois du puits : briques de pixels qui défilent vers le haut */
 const off=Math.floor((t*520)%48);for(const sd of[-1,1]){const xa=sd<0?0:SCX+252,xb=sd<0?SCX-252:W;for(let y=-48;y<H+48;y+=24){const row=Math.floor((y-off)/24),yy=y-off+48*0;const sh2=((row%2)+2)%2?24:0;for(let x=xa-48+sh2;x<xb;x+=48){const R0=((x*7+row*13)%5+5)%5,b=shade(RK[1],-.25+R0*.05);moR(x,yy,45,21,b);moR(x,yy,45,MOMP,shade(b,.25));moR(x,yy+18,45,MOMP,shade(b,-.4))}}
  const ex=sd<0?xb-MOMP*2:xa;moR(ex,0,MOMP*2,H,'#0b0810');ctx.save();ctx.globalAlpha=.5;moR(sd<0?ex-MOMP:ex+MOMP*2,0,MOMP,H,acc);ctx.restore()}
 {const v=ctx.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(5,3,10,.75)');v.addColorStop(.5,'rgba(5,3,10,.2)');v.addColorStop(1,'rgba(5,3,10,.75)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
 /* traînées de chute en pixels */
 for(const s of d.streaks){if(Math.abs(s.x-SCX)>250)continue;ctx.globalAlpha=.15+.2*(s.v/1300);moR(momps(s.x),momps(s.y),MOMP,momps(s.l),acc)}ctx.globalAlpha=1;
 /* la créature tombe en tournoyant doucement au centre */
 {const fy=210+Math.sin(t*3)*8;ctx.save();ctx.translate(SCX,fy);ctx.rotate(Math.sin(t*2.4)*.25);drawMon(ctx,sp(d.id),0,0,2.2*SPR_K/1.2,{sh:d.sh,dir:'front',hurt:false});ctx.restore();
  for(let k=0;k<5;k++){const ph=(t*1.8+k*.2)%1;ctx.globalAlpha=.6*(1-ph);moR(momps(SCX-30+k*15),momps(fy+30+ph*60),MOMP,MOMP,'#d8cde8')}ctx.globalAlpha=1}
 ctx.globalAlpha=a;ctx.textAlign='center';
 ctx.fillStyle='#8a7da0';ctx.font=F(15,600);ctx.fillText(fin?'Tout au fond du donjon…':d.rt?'Tu te laisses glisser dans le gouffre…':'Tu descends l\'escalier…',SCX,310);
 ctx.fillStyle=acc;ctx.font=F(16,700);ctx.fillText(d.rt?`ROUTE 2 · COUCHE ${G.rt.i+1}`:fin?'COUCHE FINALE':`COUCHE ${d.to}`,SCX,344);
 goldTxt(fin?'La Grande Porte':coucheNom(d.to),SCX,388,38,'center');
 ctx.fillStyle='#b3a6c6';ctx.font=F(14);const nk=(G.keys||[]).length;ctx.fillText(fin?`${nk} clé${nk>1?'s':''} sur 8 · la Team Croquette t'attend derrière`:biomeOf(d.from)!==biomeOf(d.to)?'Un nouveau décor : les créatures du coin changent':'Le même décor, mais des créatures plus coriaces',SCX,420);
 /* jauge de profondeur en gemmes (pas sur la route 2) */
 if(!d.rt){const y0=486,x0=SCX-204,w=408,cur=d.from+ease(Math.min(1,q*1.6))*(d.to-d.from);moR(x0,y0-MOMP,w,MOMP*2,'#2a2138');moR(x0,y0-MOMP,momps(w*(cur-1)/(DESC_MAX-1)),MOMP*2,acc);
  for(let f=1;f<=DESC_MAX;f++){const x=x0+w*(f-1)/(DESC_MAX-1),done=f<=d.from,dest=f===d.to,col=dest?acc:done?'#8a7da0':'#2a2138';pxDiamond(x,y0,col,dest&&Math.sin(t*6)>0);if(dest){pxDiamond(x,y0-1,col,true)}
   ctx.fillStyle=dest?'#fff':'#6d6380';ctx.font=F(11,700);ctx.fillText(f===DESC_MAX?'★':f,x,y0+24)}}
 ctx.globalAlpha=1;ctx.fillStyle='#6d6380';ctx.font=F(12,600);ctx.fillText('Espace / Entrée : passer',SCX,H-18)}

/* ---------- fin de partie ---------- */
function drawEnd(win){const now=performance.now();if(!G.endT0)G.endT0=now;const t=(now-G.endT0)/1000,T=now/1000,ease=q=>1-Math.pow(1-Math.max(0,Math.min(1,q)),3);
 moR(0,0,W,H,win?'#0e0a04':'#08050c');
 /* cendres (K.O.) ou confettis (victoire) */
 for(let k=0;k<60;k++){const sp2=win?1:.35,x=momps(((k*137.3)+Math.sin(T*.7+k)*30*(win?1:.4)+W)%W),y=momps(((k*71+T*60*sp2*(1+k%3))%(H+20))-10);ctx.globalAlpha=win?.8:.25+.2*(k%3);moR(x,y,MOMP,win&&k%2?MOMP*2:MOMP,win?['#f2c14e','#ff6fa8','#9be7ff','#7ad15a'][k%4]:['#6a5a78','#8a7a90','#3e3448'][k%3])}ctx.globalAlpha=1;
 {const v=ctx.createRadialGradient(SCX,H/2,120,SCX,H/2,W*.7);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
 if(win)glowAt(SCX,110,220,'242,193,78',.22);
 /* titre qui tombe */
 {const k=ease(t/.5),y=110-(1-k)*60;ctx.save();ctx.globalAlpha=k;if(win)goldTxt('Victoire !',SCX,y,48,'center');else{ctx.textAlign='center';ctx.font=F(46,700);ctx.lineWidth=5;ctx.strokeStyle='#1a0608';ctx.strokeText('Toute l\'équipe est K.O.',SCX,y);ctx.fillStyle='#ff5a4a';ctx.fillText('Toute l\'équipe est K.O.',SCX,y);ctx.fillStyle='#ff9a8a';ctx.fillRect(SCX-200,y+8,400,MOMP)}
  ctx.fillStyle='#d8cde8';ctx.font=F(17);ctx.textAlign='center';ctx.fillText(win?'La Team Croquette est vaincue : la grotte et ses créatures sont libérées !':'La Team Croquette garde la grotte… pour cette fois.',SCX,y+40);ctx.restore()}
 /* panneau de statistiques qui glisse */
 const x0=SCX-300,y0=176,w=600,h=200,kp=ease((t-.35)/.5);ctx.save();ctx.globalAlpha=kp;ctx.translate(0,(1-kp)*30);mPanel(x0,y0,w,h,null,win?'#f2c14e':'#8a7da0');
 const tm=Math.floor(G.time||0),stats=[['Couche atteinte',win?'9 · fin':String(G.floor)],['Temps de jeu',`${Math.floor(tm/60)} min ${String(tm%60).padStart(2,'0')} s`],['Clés réunies',`${(G.keys||[]).length} / 8`],['Créatures capturées',String(G.captures||0)],['Ennemis vaincus',String(G.kills||0)],['Chefs vaincus / en fuite',`${G.bWon||0} / ${G.bFled||0}`]];
 stats.forEach(([l,v],i)=>{const cx=x0+36+(i%2)*290,cy=y0+46+Math.floor(i/2)*54;ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=F(12,600);ctx.fillText(l.toUpperCase(),cx,cy);ctx.fillStyle='#fff';ctx.font=F(22,700);ctx.fillText(v,cx,cy+25)});
 for(let i=0;i<8;i++){const id=G.keys&&G.keys[i],x=SCX-4*30+15+i*30,y=y0+h+30;if(id)drawKey(x,y,1,BOSSES[id].c);else{ctx.globalAlpha=kp*.15;drawKey(x,y,1,'#000');ctx.globalAlpha=kp}}ctx.restore();
 /* équipe sur des socles, une à une */
 const n=G.team.length;G.team.forEach((m,i)=>{const k=ease((t-.8-i*.18)/.4);if(k<=0)return;const x=SCX-(n-1)*70+i*140,y=y0+h+128;ctx.save();ctx.globalAlpha=k;ctx.translate(0,(1-k)*20);
  ctx.save();ctx.translate(x,y+26);ctx.scale(.55,.55);fichePedestal(0,0,TD[sp(m.id).type].c,win?T:0);ctx.restore();
  ctx.globalAlpha=k*(m.ko?.5:1);drawMon(ctx,sp(m.id),x,y,1.7,{dir:'front',walk:win,still:!win,sh:m.shiny});ctx.globalAlpha=k;
  if(m.ko&&!win){for(let q=0;q<3;q++){const ph=(T*.5+q/3)%1;ctx.globalAlpha=k*(1-ph);ctx.fillStyle='#c8d8ff';ctx.font=F(10+q*3,700);ctx.fillText('z',x+14+ph*12,y-26-ph*22)}ctx.globalAlpha=k}
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(14,700);ctx.fillText(sp(m.id).name,x,y+50);ctx.fillStyle='#b3a6c6';ctx.font=F(12,600);ctx.fillText(`Nv ${m.lvl}`,x,y+66);ctx.restore()});
 if(t>1.4){ctx.globalAlpha=.6+.4*Math.sin(T*3);ctx.fillStyle='#9be7ff';ctx.font=F(16,700);ctx.textAlign='center';ctx.fillText('Clic ou Entrée : menu principal',SCX,H-20);ctx.globalAlpha=1}}
