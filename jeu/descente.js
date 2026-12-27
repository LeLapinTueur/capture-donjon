/* Capture Donjon — jeu/descente.js */
/* ================= escalier et transition entre deux couches =================
   Après le boss, un escalier s'ouvre au centre de la salle (le plus loin du joueur).
   En y entrant : 0 → 1,1 s la créature descend les marches · 1,1 → 1,5 s fondu au noir (la couche suivante est générée)
   1,5 → 3,8 s écran de la couche de destination · 3,8 → 4,3 s fondu vers la nouvelle salle (Espace / Entrée : passer) */
const DESC_WALK=1.1,DESC_GEN=1.5,DESC_OPEN=3.8,DESC_END=4.3,DESC_MAX=9,STW=84,STH=68;
/* sortie d'étage : au centre de la salle (jamais sous la minimap en haut à droite) */
function trapSpot(r){const x=CX,y=CY;
 if(r&&r.grid){const c0=Math.floor((x-STW/2-IX0)/TS),c1=Math.floor((x+STW/2-IX0)/TS),w0=Math.floor((y-STH/2-IY0)/TS),w1=Math.floor((y+STH/2-IY0)/TS);for(let w=w0;w<=w1;w++)for(let c=c0;c<=c1;c++)if(c>=0&&c<COLS&&w>=0&&w<ROWS)r.grid[w*COLS+c]=0}
 return{x,y,side:P.x<x?1:-1}}
/* place libre pour un butin important, loin de l'escalier : on retire les rochers dessous */
function pickSpot(r,x,y){if(r&&r.grid)for(const[dx,dy]of[[0,0],[-20,0],[20,0],[0,-20],[0,20]]){const c=Math.floor((x+dx-IX0)/TS),w=Math.floor((y+dy-IY0)/TS);if(c>=0&&c<COLS&&w>=0&&w<ROWS)r.grid[w*COLS+c]=0}return{x,y}}
function openStairs(r,k){const s=trapSpot(r);G.trap={k,arm:1.4,...s,t0:performance.now()};G.shake=.35;atkSnd('thud');setTimeout(()=>{if(G.trap)burst(s.x,s.y,'#b8a890',26,170)},120);msg('La voie est libre : un escalier s\'ouvre au centre de la salle')}
function stairsFix(){const T=G.trap;if(T&&T.x==null){const r=G.rooms[T.k];Object.assign(T,trapSpot(r));T.t0=0}}
function stairsUpd(dt){const T=G.trap;if(!T||T.k!==G.cur)return;stairsFix();T.arm-=dt;const on=Math.abs(P.x-T.x)<STW/2-8&&Math.abs(P.y-T.y)<STH/2-6;if(!on)T.off=1;if(T.arm<=0&&on&&T.off)startDescend()}
function drawStairs(T,time){stairsFix();const RK=BIO().rock,ap=T.t0?Math.min(1,(performance.now()-T.t0)/900):1,e=1-Math.pow(1-ap,3),w=STW,h=STH*e,sd=T.side;if(h<2)return;
 ctx.save();ctx.translate(T.x,T.y);
 ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2-12,-h/2-8,w+24,h+22,10);ctx.fill();
 // cadre de pierres taillées
 ctx.fillStyle=shadeC(RK[0],-.1);rr(-w/2-9,-h/2-9,w+18,h+18,8);ctx.fill();
 const R0=mulberry(T.x*7+T.y*13|0);for(let k=0;k<10;k++){const tx=-w/2-9+k*(w+18)/10;ctx.fillStyle=shadeC(RK[0],(R0()-.5)*.3);ctx.fillRect(tx+1,-h/2-9+1,(w+18)/10-2,7);ctx.fillStyle=shadeC(RK[0],(R0()-.5)*.3-.1);ctx.fillRect(tx+1,h/2+2,(w+18)/10-2,7)}
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-w/2-8,-h/2-9,w+16,2);
 // ouverture et marches qui s'enfoncent vers le mur
 ctx.fillStyle='#040207';ctx.fillRect(-w/2,-h/2,w,h);const N=5,sw=w/N;
 for(let i=0;i<N;i++){const x=sd>0?-w/2+i*sw:w/2-(i+1)*sw,ins=i*3.2*e,lum=-.15-i*.17,y0=-h/2+ins,hh=h-2*ins;if(hh<=0)break;
  ctx.fillStyle=shadeC(RK[0],lum);ctx.fillRect(x,y0,sw,hh);ctx.fillStyle=`rgba(255,255,255,${.16-i*.03})`;ctx.fillRect(sd>0?x:x+sw-3,y0,3,hh);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(sd>0?x+sw-2:x,y0,2,hh)}
 {const g=ctx.createLinearGradient(sd>0?-w/2:w/2,0,sd>0?w/2:-w/2,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');ctx.fillStyle=g;ctx.fillRect(-w/2,-h/2,w,h)}
 ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2;ctx.strokeRect(-w/2,-h/2,w,h);
 // repère doré qui invite à descendre
 if(ap>=1){const b=Math.sin(time*4)*3;ctx.fillStyle='rgba(242,193,78,.9)';ctx.beginPath();ctx.moveTo(-8,-h/2-26+b);ctx.lineTo(8,-h/2-26+b);ctx.lineTo(0,-h/2-16+b);ctx.closePath();ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,0,4,0,0,w*.8);lg.addColorStop(0,`rgba(242,193,78,${.10+.05*Math.sin(time*3)})`);lg.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,0,w*.8,0,7);ctx.fill();ctx.restore()}
 ctx.restore()}
function startDescend(){if(G.mode!=='play'||G.desc)return;const T=G.trap||{x:P.x,y:P.y,side:1};G.mode='descend';
 G.desc={t:0,from:G.floor,to:G.floor+1,gen:false,hideP:true,px:P.x,py:P.y,tx:T.x+T.side*STW*.32,ty:T.y+4,step:-1,id:act().id,sh:act().shiny,streaks:Array.from({length:46},()=>({x:Math.random()*W,y:Math.random()*H,v:rnd(500,1300),l:rnd(20,70)}))};for(const k in keys)keys[k]=false;mouse.down=false}
function updDescend(dt){const d=G.desc;if(!d){G.mode='play';return}d.t+=dt;
 if(d.t<DESC_WALK){const st=Math.floor(d.t/DESC_WALK*5);if(st!==d.step){d.step=st;if(st>0)uiSnd('tap')}}
 if(!d.gen&&d.t>=DESC_GEN){d.gen=true;d.hideP=false;G.mode='play';nextFloor();G.mode='descend';d.bio=G.floor>=DESC_MAX?null:BIO()}
 for(const s of d.streaks){s.y-=s.v*dt;if(s.y<-s.l){s.y=H+rnd(0,60);s.x=Math.random()*W}}
 if(d.t>=DESC_END){G.desc=null;resumePlay()}}
function skipDescend(){const d=G.desc;if(d&&d.gen&&d.t<DESC_OPEN)d.t=DESC_OPEN}
function drawDescend(){const d=G.desc;if(!d)return;const t=d.t,ease=q=>q*q*(3-2*q);
 if(t<DESC_GEN){// la créature descend les marches, puis fondu au noir
  if(t<DESC_WALK){const q=t/DESC_WALK,e=ease(q),x=d.px+(d.tx-d.px)*e,st=Math.min(4,Math.floor(q*5)),y=d.py+(d.ty-d.py)*e+st*4+Math.abs(Math.sin(q*5*Math.PI))*-3,sc=1.1*SPR_K*(1-.42*e);
   ctx.save();try{ctx.filter=`brightness(${1-.7*e})`}catch(_){}ctx.globalAlpha=q<.65?1:Math.max(0,1-(q-.65)/.35);drawMon(ctx,sp(d.id),x,y,sc,{sh:d.sh,lx:d.tx-d.px,ly:0,walk:true});ctx.restore()}
  const f=Math.max(0,(t-DESC_WALK*.75)/(DESC_GEN-DESC_WALK*.75));ctx.fillStyle=`rgba(5,3,10,${Math.min(1,f)})`;ctx.fillRect(0,0,W,H);return}
 if(t>=DESC_OPEN){ctx.fillStyle=`rgba(5,3,10,${1-ease((t-DESC_OPEN)/(DESC_END-DESC_OPEN))})`;ctx.fillRect(0,0,W,H);return}
 const q=(t-DESC_GEN)/(DESC_OPEN-DESC_GEN),a=Math.min(1,q*5,(1-q)*6),fin=d.to>=DESC_MAX,bio=d.bio,acc=fin?'#f2c14e':bio?bio.door:'#9be7ff';
 // fond : puits et traînées de chute
 {const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05030a');g.addColorStop(1,bio?bio.wall:'#1a1206');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 ctx.strokeStyle=acc;ctx.lineCap='round';for(const s of d.streaks){ctx.globalAlpha=.08+.12*(s.v/1300);ctx.lineWidth=s.v>1000?2:1;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x,s.y+s.l);ctx.stroke()}ctx.globalAlpha=1;ctx.lineCap='butt';
 // parois du puits
 for(const sd of[-1,1]){const x=SCX+sd*300;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(sd<0?0:x,0,sd<0?x:W-x,H);ctx.strokeStyle=acc+'55';ctx.lineWidth=2;ctx.beginPath();for(let y=-40;y<H+40;y+=40){const o=((y+t*900)%80+80)%80<40?6:-6;ctx.lineTo(x+sd*o,y+((t*900)%40))}ctx.stroke()}
 ctx.globalAlpha=a;ctx.textAlign='center';
 ctx.fillStyle='#8a7da0';ctx.font=F(15,600);ctx.fillText(fin?'Tout au fond du donjon…':'Tu descends l\'escalier…',SCX,190);
 ctx.fillStyle=acc;ctx.font=F(16,700);ctx.fillText(fin?'COUCHE FINALE':`COUCHE ${d.to}`,SCX,250);
 ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(fin?'La Grande Porte':coucheNom(d.to),SCX,298);
 ctx.fillStyle='#b3a6c6';ctx.font=F(14);const nk=(G.keys||[]).length;ctx.fillText(fin?`${nk} clé${nk>1?'s':''} sur 8 · la Team Croquette t'attend derrière`:biomeOf(d.from)!==biomeOf(d.to)?'Un nouveau décor : les créatures du coin changent':'Le même décor, mais des créatures plus coriaces',SCX,330);
 // jauge de profondeur
 {const y0=400,x0=SCX-200,w=400,cur=d.from+ease(Math.min(1,q*1.6))*(d.to-d.from);ctx.strokeStyle='#33284a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w,y0);ctx.stroke();
  ctx.strokeStyle=acc;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w*(cur-1)/(DESC_MAX-1),y0);ctx.stroke();
  for(let f=1;f<=DESC_MAX;f++){const x=x0+w*(f-1)/(DESC_MAX-1),done=f<=d.from,dest=f===d.to;ctx.fillStyle=dest?acc:done?'#8a7da0':'#1d1628';ctx.beginPath();ctx.arc(x,y0,dest?8:6,0,7);ctx.fill();ctx.strokeStyle=done||dest?'#d8cde8':'#4a3d60';ctx.lineWidth=1.5;ctx.stroke();
   ctx.fillStyle=dest?'#fff':'#6d6380';ctx.font=F(11,700);ctx.fillText(f===DESC_MAX?'★':f,x,y0+26)}
  const mx=x0+w*(cur-1)/(DESC_MAX-1);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(mx,y0-12);ctx.lineTo(mx-7,y0-22);ctx.lineTo(mx+7,y0-22);ctx.fill()}
 if(t>1.3){ctx.fillStyle='#5a4d70';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-40)}
 ctx.globalAlpha=1}
