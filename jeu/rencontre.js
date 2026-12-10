/* Capture Donjon — jeu/rencontre.js */
/* ================= fenêtre « une créature apparaît » =================
   S'ouvre en entrant dans une salle de capture ou une prison, et quand une créature sauvage surgit
   dans une salle de combat. Le jeu est en pause ; le combat commence quand on ferme la fenêtre. */
const ENC_BTN={x:CX-120,y:0,w:240,h:44};
function openEncounter(r,kind){const id=kind==='prison'?r.wid:r.wild&&r.wild.id;if(!id||r.encSeen)return;
 const sh=kind==='prison'?!!r.wsh:!!r.wild.sh;G.enc={r,id,kind,sh,lvl:kind==='prison'?null:r.wild.lvl,caught:!!Store.caught[id],seen:!!Store.seen[id],shc:!!Store.shiny[id],t0:performance.now()};markSeen(id);
 G.mode='encounter';for(const k in keys)keys[k]=false;mouse.down=false;G.noFire=true;if(sh){const c=encCard();burst(CX,c.y+124,'#fff6c8',30,220);jingle('chroma')}else sfx('blip')}
function closeEncounter(){const e=G.enc;if(!e||performance.now()-e.t0<350)return;e.r.encSeen=true;G.enc=null;resumePlay();if(e.r.wild){e.r.timer=30;e.r.el=0;cry(sp(e.id),false,1.1)}}
function encCard(){const w=460,h=G.enc&&G.enc.sh?398:372;return{x:CX-w/2,y:TOP+(H-TOP-h)/2,w,h}}
function drawEncounter(){const e=G.enc;if(!e)return;const d=sp(e.id),t=(performance.now()-e.t0)/1000,ap=Math.min(1,t/.35),ea=1-Math.pow(1-ap,3),c=encCard(),tc=TD[d.type].c,ti=TIERS[d.tier],pris=e.kind==='prison';
 ctx.fillStyle=`rgba(5,3,10,${.62*ea})`;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalAlpha=ea;ctx.translate(CX,c.y+c.h/2);ctx.scale(.85+.15*ea,.85+.15*ea);ctx.translate(-CX,-(c.y+c.h/2));
 // carte
 {const g=ctx.createLinearGradient(0,c.y,0,c.y+c.h);g.addColorStop(0,'#241a36');g.addColorStop(1,'#110c19');ctx.fillStyle=g;rr(c.x,c.y,c.w,c.h,18);ctx.fill();ctx.strokeStyle=e.sh?`hsl(${(t*90)%360},85%,75%)`:pris?'#b8b8c8':tc;ctx.lineWidth=e.sh?3.5:2.5;rr(c.x,c.y,c.w,c.h,18);ctx.stroke()}
 ctx.textAlign='center';ctx.fillStyle=e.sh?'#fff6c8':pris?'#c9c3d8':d.tier==='legend'?'#f2c14e':'#9be7ff';ctx.font=F(14,700);
 ctx.fillText(e.sh?(pris?'✦ UN PRISONNIER CHROMATIQUE ! ✦':'✦ UNE CRÉATURE CHROMATIQUE APPARAÎT ! ✦'):pris?'PRISONNIER DE LA TEAM CROQUETTE':d.tier==='legend'?'UNE CRÉATURE LÉGENDAIRE APPARAÎT !':'UNE CRÉATURE SAUVAGE APPARAÎT !',CX,c.y+32);
 // portrait sur halo du type
 const py=c.y+124;{const hc=e.sh?'#ffe9a8':tc,g=ctx.createRadialGradient(CX,py,6,CX,py,92);g.addColorStop(0,hc+'77');g.addColorStop(1,hc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(CX,py,92,0,7);ctx.fill();
  ctx.strokeStyle=tc+'55';ctx.lineWidth=1.5;ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(CX,py,72,t*.6,t*.6+7);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(CX,py+52,46,10,0,0,7);ctx.fill();
  drawMon(ctx,d,CX,py+8+Math.sin(t*3)*3,3.1,{dir:'front',sh:e.sh});if(e.sh)shinySparkle(CX,py+8,3,t);
  if(pris){ctx.strokeStyle='rgba(200,200,215,.75)';ctx.lineWidth=4;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(CX+k*20,py-66);ctx.lineTo(CX+k*20,py+56);ctx.stroke()}}}
 // identité
 ctx.fillStyle=e.sh?'#fff6c8':'#fff';ctx.font=F(28,700);ctx.fillText((e.sh?'✦ ':'')+d.name,CX,c.y+226);
 {ctx.font=F(12,700);const tl=[d.type,d.type2].filter(Boolean),ws=tl.map(k=>ctx.measureText(TD[k].n).width+16),lv=e.lvl?`Nv ${e.lvl}`:'Nv ?',tw=ctx.measureText(ti.n).width+16,lw=ctx.measureText(lv).width+16,tot=ws.reduce((a,b)=>a+b+6,0)+tw+6+lw;let x=CX-tot/2;
  tl.forEach((k,i)=>{badge(x,c.y+250,k,true,12);x+=ws[i]+6});ctx.fillStyle='#120d1a';rr(x,c.y+237,tw,19,6);ctx.fill();ctx.strokeStyle=ti.c;ctx.lineWidth=1.2;rr(x,c.y+237,tw,19,6);ctx.stroke();ctx.fillStyle=ti.c;ctx.textAlign='center';ctx.fillText(ti.n,x+tw/2,c.y+251);x+=tw+6;
  ctx.fillStyle='#120d1a';rr(x,c.y+237,lw,19,6);ctx.fill();ctx.fillStyle=e.lvl?lvCol(e.lvl):'#8a7da0';ctx.fillText(lv,x+lw/2,c.y+251)}
 // déjà capturé ?
 {const y=c.y+268,txt=e.sh?(e.shc?'✦ Déjà capturé en chromatique':e.caught?'✓ Espèce capturée · ✦ jamais en chromatique !':'★ Jamais vu, et chromatique !'):e.caught?'✓ Déjà capturé · dans ton bestiaire':e.seen?'Déjà croisé, jamais capturé':'★ Jamais vu : nouveau pour ton bestiaire !',col=e.sh?'#fff6c8':e.caught?'#7dff8a':e.seen?'#b3a6c6':'#f2c14e';
  ctx.font=F(14,700);const w=ctx.measureText(txt).width+28;ctx.fillStyle=col+'1f';rr(CX-w/2,y,w,28,14);ctx.fill();ctx.strokeStyle=col+'99';ctx.lineWidth=1.3;rr(CX-w/2,y,w,28,14);ctx.stroke();ctx.fillStyle=col;ctx.textAlign='center';ctx.fillText(txt,CX,y+19);if(e.sh){ctx.fillStyle='#d8cde8';ctx.font=F(12,600);ctx.fillText('Capturée, elle recevra un bonus chromatique tiré au hasard',CX,y+48)}}
 // bouton
 {const b={...ENC_BTN,y:c.y+c.h-74},hv=inR(mouse,b),ok=t>.35,pu=.5+.5*Math.sin(t*5);ctx.fillStyle=hv?'#f2c14e':`rgba(242,193,78,${ok?.82+.18*pu:.4})`;rr(b.x,b.y,b.w,b.h,12);ctx.fill();
  ctx.fillStyle='#1b1422';ctx.font=F(17,700);ctx.fillText(pris?'Affronter les gardes !':'Combattre !',CX,b.y+28);ctx.fillStyle='#6d6380';ctx.font=F(11,600);ctx.fillText('Espace · Entrée · clic',CX,b.y+b.h+14)}
 ctx.restore()}
function encClick(p){const c=encCard();if(inR(p,{...ENC_BTN,y:c.y+c.h-74}))closeEncounter()}
