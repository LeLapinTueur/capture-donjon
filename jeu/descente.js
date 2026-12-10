/* Capture Donjon — jeu/descente.js */
/* ================= transition entre deux couches =================
   0 → 0,7 s : le cercle se referme sur le joueur · la couche suivante est générée dans le noir
   0,7 → 3,0 s : chute, avec la couche de destination, son décor et la profondeur
   3,0 → 3,6 s : le cercle se rouvre sur la nouvelle salle de départ (Espace / Entrée : passer) */
const DESC_CLOSE=.7,DESC_OPEN=3,DESC_END=3.6,DESC_MAX=9;
function startDescend(){if(G.mode!=='play'||G.desc)return;G.mode='descend';G.desc={t:0,from:G.floor,to:G.floor+1,gen:false,px:P.x,py:P.y,streaks:Array.from({length:46},()=>({x:Math.random()*W,y:Math.random()*H,v:rnd(500,1300),l:rnd(20,70)}))};for(const k in keys)keys[k]=false;mouse.down=false;atkSnd('whoosh')}
function updDescend(dt){const d=G.desc;if(!d){G.mode='play';return}d.t+=dt;
 if(!d.gen&&d.t>=DESC_CLOSE){d.gen=true;G.mode='play';nextFloor();G.mode='descend';d.bio=G.floor>=DESC_MAX?null:BIO();d.px=P.x;d.py=P.y}
 for(const s of d.streaks){s.y-=s.v*dt;if(s.y<-s.l){s.y=H+rnd(0,60);s.x=Math.random()*W}}
 if(d.t>=DESC_END){G.desc=null;resumePlay()}}
function skipDescend(){const d=G.desc;if(d&&d.gen&&d.t<DESC_OPEN)d.t=DESC_OPEN}
function irisMask(x,y,r){ctx.save();ctx.fillStyle='#05030a';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(x,y,Math.max(0,r),0,7,true);ctx.fill('evenodd');ctx.restore()}
function drawDescend(){const d=G.desc;if(!d)return;const t=d.t,ease=q=>q*q*(3-2*q);
 if(t<DESC_CLOSE){irisMask(d.px,d.py,(1-ease(t/DESC_CLOSE))*760);return}
 if(t>=DESC_OPEN){irisMask(d.px,d.py,ease((t-DESC_OPEN)/(DESC_END-DESC_OPEN))*760);return}
 const q=(t-DESC_CLOSE)/(DESC_OPEN-DESC_CLOSE),a=Math.min(1,q*5,(1-q)*6),fin=d.to>=DESC_MAX,bio=d.bio,acc=fin?'#f2c14e':bio?bio.door:'#9be7ff';
 // fond : puits et traînées de chute
 {const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05030a');g.addColorStop(1,bio?bio.wall:'#1a1206');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 ctx.strokeStyle=acc;ctx.lineCap='round';for(const s of d.streaks){ctx.globalAlpha=.08+.12*(s.v/1300);ctx.lineWidth=s.v>1000?2:1;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x,s.y+s.l);ctx.stroke()}ctx.globalAlpha=1;ctx.lineCap='butt';
 // parois du puits
 for(const sd of[-1,1]){const x=CX+sd*300;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(sd<0?0:x,0,sd<0?x:W-x,H);ctx.strokeStyle=acc+'55';ctx.lineWidth=2;ctx.beginPath();for(let y=-40;y<H+40;y+=40){const o=((y+t*900)%80+80)%80<40?6:-6;ctx.lineTo(x+sd*o,y+((t*900)%40))}ctx.stroke()}
 ctx.globalAlpha=a;ctx.textAlign='center';
 ctx.fillStyle='#8a7da0';ctx.font=F(15,600);ctx.fillText(fin?'Tout au fond du donjon…':'Tu descends dans la trappe…',CX,190);
 ctx.fillStyle=acc;ctx.font=F(16,700);ctx.fillText(fin?'COUCHE FINALE':`COUCHE ${d.to}`,CX,250);
 ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(fin?'La Grande Porte':bio.n,CX,298);
 ctx.fillStyle='#b3a6c6';ctx.font=F(14);const nk=(G.keys||[]).length;ctx.fillText(fin?`${nk} clé${nk>1?'s':''} sur 8 · la Team Croquette t'attend derrière`:biomeOf(d.from)!==biomeOf(d.to)?'Un nouveau décor : les créatures du coin changent':'Le même décor, mais des créatures plus coriaces',CX,330);
 // jauge de profondeur
 {const y0=400,x0=CX-200,w=400,cur=d.from+ease(Math.min(1,q*1.6))*(d.to-d.from);ctx.strokeStyle='#33284a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w,y0);ctx.stroke();
  ctx.strokeStyle=acc;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w*(cur-1)/(DESC_MAX-1),y0);ctx.stroke();
  for(let f=1;f<=DESC_MAX;f++){const x=x0+w*(f-1)/(DESC_MAX-1),done=f<=d.from,dest=f===d.to;ctx.fillStyle=dest?acc:done?'#8a7da0':'#1d1628';ctx.beginPath();ctx.arc(x,y0,dest?8:6,0,7);ctx.fill();ctx.strokeStyle=done||dest?'#d8cde8':'#4a3d60';ctx.lineWidth=1.5;ctx.stroke();
   ctx.fillStyle=dest?'#fff':'#6d6380';ctx.font=F(11,700);ctx.fillText(f===DESC_MAX?'★':f,x,y0+26)}
  const mx=x0+w*(cur-1)/(DESC_MAX-1);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(mx,y0-12);ctx.lineTo(mx-7,y0-22);ctx.lineTo(mx+7,y0-22);ctx.fill()}
 if(t>1.3){ctx.fillStyle='#5a4d70';ctx.font=F(12);ctx.fillText('Espace : passer',CX,H-40)}
 ctx.globalAlpha=1}
