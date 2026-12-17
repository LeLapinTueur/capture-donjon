/* Capture Donjon — jeu/rencontre-fx.js */
/* ================= apparition d'une créature : intro, carte, entrée en combat =================
   1) Intro : ALERTE plein écran pour une créature rare, légendaire ou chromatique ;
      sinon un simple bandeau « CAPTURE » (ou « PRISON ») qui traverse l'écran.
   2) Carte de la créature, dans le style pierre du donjon : silhouette, puis révélation.
   3) En fermant : le voile se lève doucement et un anneau s'ouvre sous la créature.
   Espace, Entrée ou un clic pendant l'intro passent directement à la carte.
   Remplace openEncounter / closeEncounter / drawEncounter / encClick de rencontre.js. */

const ENC_ALERT=2.05,ENC_BAN=1.25,ENC_REV=.55;
function encAlertKind(d,sh){return sh?'chroma':d.tier==='legend'?'legend':d.tier==='rare'?'rare':null}
function encPhase(e){const t=(performance.now()-e.t0)/1000;return{t,ct:t-e.intro}}

/* --- sons --- */
function encAlarm(k){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const hi=k!=='rare';
 for(let i=0;i<3;i++){const t=a.currentTime+.03+i*.44,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='square';f.type='lowpass';f.frequency.value=2400;
  o.frequency.setValueAtTime(hi?620:520,t);o.frequency.setValueAtTime(hi?830:690,t+.15);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.02);g.gain.setValueAtTime(.045,t+.27);g.gain.exponentialRampToValueAtTime(.001,t+.34);
  o.connect(f);f.connect(g);g.connect(SND.fx||SND.master);o.start(t);o.stop(t+.36)}}
function encWhoosh(){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on||!SND.noise)return;const t=a.currentTime+.01,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
 s.buffer=SND.noise;s.loop=true;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(1800,t+.28);f.frequency.exponentialRampToValueAtTime(500,t+.5);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.12);g.gain.exponentialRampToValueAtTime(.001,t+.5);s.connect(f);f.connect(g);g.connect(SND.fx||SND.master);s.start(t);s.stop(t+.52)}

function openEncounter(r,kind){const id=kind==='prison'?r.wid:r.wild&&r.wild.id;if(!id||r.encSeen)return;
 const sh=kind==='prison'?!!r.wsh:!!r.wild.sh,d=sp(id),ak=encAlertKind(d,sh);
 G.enc={r,id,kind,sh,ak,intro:ak?ENC_ALERT:ENC_BAN,lvl:kind==='prison'?null:r.wild.lvl,caught:!!Store.caught[id],seen:!!Store.seen[id],shc:!!Store.shiny[id],t0:performance.now(),rev:false};markSeen(id);
 G.mode='encounter';for(const k in keys)keys[k]=false;mouse.down=false;G.noFire=true;
 if(ak)encAlarm(ak);else encWhoosh()}
function encSkipIntro(e){const{t}=encPhase(e);if(t<e.intro){e.t0=performance.now()-e.intro*1000;return true}return false}
function closeEncounter(){const e=G.enc;if(!e)return;if(encSkipIntro(e))return;const{ct}=encPhase(e);if(ct<.35)return;
 e.r.encSeen=true;G.enc=null;resumePlay();
 const w=e.r.wild,d=sp(e.id);G.encOut={t0:performance.now(),x:w?w.x:CX,y:w?w.y:CY,c:e.sh?'#fff3a0':TD[d.type].c};
 if(w){e.r.timer=capTime();e.r.el=0;w.cd=Math.max(w.cd||0,1.3);cry(d,false,1.1)}}
function encCard(){const w=470,h=G.enc&&G.enc.sh?410:384;return{x:SCX-w/2,y:TOP+(H-TOP-h)/2+6,w,h}}
function encBtn(c){return{x:SCX-118,y:c.y+c.h-70,w:236,h:44}}
function encClick(p){const e=G.enc;if(!e)return;if(encSkipIntro(e))return;if(inR(p,encBtn(encCard())))closeEncounter()}

/* --- 1a. ALERTE --- */
function encAlertCols(k,t){if(k==='chroma'){const h=(t*120)%360;return{a:`hsl(${h},90%,62%)`,b:`hsl(${(h+180)%360},80%,55%)`,txt:'#fff6c8'}}
 return k==='legend'?{a:'#ff3b2f',b:'#f2c14e',txt:'#f2c14e'}:{a:'#ff3b2f',b:'#8a1a1a',txt:'#7fc0ff'}}
function drawEncAlert(e,t){const k=e.ak,D=e.intro,ain=Math.min(1,t/.18),aout=t>D-.3?Math.max(0,(D-t)/.3):1,A=ain*aout,C=encAlertCols(k,t),pu=.5+.5*Math.sin(t*Math.PI*2/.44);
 ctx.save();ctx.globalAlpha=A;
 ctx.fillStyle='rgba(12,2,6,.72)';ctx.fillRect(0,0,W,H);
 /* vignette rouge qui bat au rythme de l'alarme */
 const vg=ctx.createRadialGradient(SCX,H/2,H*.25,SCX,H/2,W*.68);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,k==='chroma'?`rgba(255,255,255,${.08+.1*pu})`:`rgba(200,20,20,${.22+.28*pu})`);ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 /* deux bandes de pierre à chevrons, qui glissent en sens contraire */
 const cy=H/2+8,bands=[[cy-118,1],[cy+92,-1]];
 bands.forEach(([by,dir],i)=>{const sl=Math.min(1,Math.max(0,(t-.04*i)/.28)),ex=1-Math.pow(1-sl,3),off=(1-ex)*W*dir*-1,bh=28;
  ctx.save();ctx.translate(off,0);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,by+3,W,bh);
  ctx.fillStyle='#1a1018';ctx.fillRect(0,by,W,bh);ctx.save();ctx.beginPath();ctx.rect(0,by,W,bh);ctx.clip();
  ctx.globalAlpha=A*.5;ctx.fillStyle=STONE();ctx.fillRect(0,by,W,bh);ctx.globalAlpha=A;
  const step=34,sh=(t*60*dir)%step;for(let x=-step*2+sh;x<W+step;x+=step){ctx.fillStyle=C.a;ctx.beginPath();ctx.moveTo(x,by+4);ctx.lineTo(x+12,by+4);ctx.lineTo(x+22,by+bh/2);ctx.lineTo(x+12,by+bh-4);ctx.lineTo(x,by+bh-4);ctx.lineTo(x+10,by+bh/2);ctx.closePath();ctx.globalAlpha=A*(.55+.35*pu);ctx.fill()}
  ctx.globalAlpha=A;ctx.restore();
  const g=ctx.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,'#e8b85a');g.addColorStop(1,'#5a3e18');ctx.fillStyle=g;ctx.fillRect(0,by-2,W,2);ctx.fillRect(0,by+bh,W,2);
  ctx.restore()});
 /* emblème : losange de pierre avec un « ! » qui pulse */
 const pop=Math.min(1,t/.3),sc=pop<1?.4+.6*(1-Math.pow(1-pop,3))+Math.sin(pop*Math.PI)*.12:1+.03*pu,ey=cy-34;
 ctx.save();ctx.translate(SCX,ey);ctx.scale(sc,sc);
 const gl=ctx.createRadialGradient(0,0,8,0,0,78);gl.addColorStop(0,C.a.startsWith('hsl')?'rgba(255,255,255,.35)':C.a+'66');gl.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,78,0,7);ctx.fill();
 const dm=(r,fill)=>{ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r,0);ctx.lineTo(0,r);ctx.lineTo(-r,0);ctx.closePath();ctx.fillStyle=fill;ctx.fill()};
 ctx.fillStyle='rgba(0,0,0,.6)';ctx.save();ctx.translate(2,4);dm(44,'rgba(0,0,0,.6)');ctx.restore();
 const bz=ctx.createLinearGradient(0,-46,0,46);bz.addColorStop(0,'#ffe2a0');bz.addColorStop(.5,'#c98a2b');bz.addColorStop(1,'#4a3414');dm(46,bz);
 dm(39,'#1a1018');ctx.save();ctx.beginPath();ctx.moveTo(0,-39);ctx.lineTo(39,0);ctx.lineTo(0,39);ctx.lineTo(-39,0);ctx.closePath();ctx.clip();ctx.globalAlpha=A*.6;ctx.fillStyle=STONE();ctx.fillRect(-40,-40,80,80);ctx.globalAlpha=A;
 const ig=ctx.createRadialGradient(0,0,2,0,0,40);ig.addColorStop(0,C.a.startsWith('hsl')?'rgba(255,240,200,.5)':C.a+'88');ig.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=ig;ctx.fillRect(-40,-40,80,80);ctx.restore();
 /* le « ! » en pixels */
 const px=4;ctx.fillStyle='#120a04';ctx.fillRect(-px*1.5-1,-px*6-1,px*3+2,px*8+2);ctx.fillRect(-px*1.5-1,px*3-1,px*3+2,px*3+2);
 ctx.fillStyle=k==='chroma'?C.txt:'#fff0c4';ctx.fillRect(-px*1.5,-px*6,px*3,px*8);ctx.fillRect(-px*1.5,px*3,px*3,px*3);
 ctx.fillStyle=k==='chroma'?C.a:'#ff5040';ctx.globalAlpha=A*(.35+.5*pu);ctx.fillRect(-px*1.5,-px*6,px*3,px*8);ctx.fillRect(-px*1.5,px*3,px*3,px*3);ctx.globalAlpha=A;
 ctx.restore();
 /* textes */
 const tin=Math.min(1,Math.max(0,(t-.18)/.25));ctx.globalAlpha=A*tin;
 goldTxt('ALERTE',SCX,cy+40,40,'center');
 const sub=k==='chroma'?(sp(e.id).tier==='legend'?'Légendaire chromatique !':'Créature chromatique !'):k==='legend'?'Créature légendaire':'Créature rare';
 goldTxt(sub,SCX,cy+72,21,'center',C.txt);
 /* braises qui montent */
 for(let i=0;i<18;i++){const ph=(t*.55+i*.137)%1,x=(i*97.3)%W,y=H-ph*(H-TOP);ctx.globalAlpha=A*.6*(1-ph);ctx.fillStyle=i%3?C.a:C.b;ctx.fillRect(x+Math.sin(t*2+i)*8,y,2,2)}
 ctx.restore()}

/* --- 1b. bandeau CAPTURE / PRISON --- */
function drawEncBanner(e,t){const D=e.intro,pris=e.kind==='prison',tc=pris?'#b8b8c8':'#4fd8d0';
 const din=Math.min(1,t/.2),dout=t>D-.25?Math.max(0,(D-t)/.25):1;ctx.save();ctx.fillStyle=`rgba(5,3,10,${.4*din*dout})`;ctx.fillRect(0,0,W,H);
 const ki=Math.min(1,t/.32),ko=t>D-.3?(t-(D-.3))/.3:0,x=-(1-(1-Math.pow(1-ki,3)))*W+Math.pow(ko,2)*W,bw=620,bh=78,bx=SCX-bw/2+x,by=H/2-bh/2+4;
 /* traînée de poussière derrière le bandeau */
 if(ki<1||ko>0){ctx.globalAlpha=.35;for(let i=0;i<14;i++){const px=bx-(ko>0?-bw-10:20)-i*14*(ko>0?-1:1),py=by+8+((i*37)%(bh-16));ctx.fillStyle='#b8a890';ctx.fillRect(px,py,3,2)}ctx.globalAlpha=1}
 foePlate(bx,by,bw,bh,tc,7);
 /* médaillon gauche : Cupule qui tourne / barreaux de prison */
 const mx=bx+52,my=by+bh/2;portraitMedal(mx,my,26,tc,()=>{if(pris){ctx.strokeStyle='#c9c3d8';ctx.lineWidth=3;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(mx+k*9,my-24);ctx.lineTo(mx+k*9,my+24);ctx.stroke()}}else drawCupule(ctx,mx,my+1,15,'basic',Math.sin(t*6)*.35,0)});
 portraitMedal(bx+bw-52,my,26,tc,()=>{const c=encSil(sp(e.id),e.sh),s=.3,X=bx+bw-52,Y=my+6;ctx.drawImage(c,X-150*s,Y-160*s,300*s,300*s);ctx.fillStyle='#e9b44e';ctx.font=FF(18);ctx.textAlign='center';ctx.fillText('?',X+15,my-8)});
 goldTxt(pris?'PRISON':'CAPTURE',SCX+x,by+bh/2+8,40,'center');
 ctx.font=FF(13.5);ctx.textAlign='center';ctx.fillStyle='#b3a6c6';ctx.fillText(pris?'des gardes de la Team Croquette surveillent une créature':'une créature sauvage rôde dans la salle',SCX+x,by+bh/2+28);
 ctx.restore()}

/* silhouette noire d'une créature (mise en cache) */
const ENC_SIL={};
function encSil(d,sh){const k=d.id+(sh?'s':'');if(ENC_SIL[k])return ENC_SIL[k];const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d');
 try{drawMon(g,d,150,160,3.1,{dir:'front',sh})}catch(_){}g.globalCompositeOperation='source-in';g.fillStyle='#07040c';g.fillRect(0,0,300,300);return ENC_SIL[k]=c}

/* --- 2. carte de la créature --- */
function encStatusPill(e,y){const txt=e.sh?(e.shc?'✦ Déjà capturé en chromatique':e.caught?'✓ Espèce capturée · ✦ jamais en chromatique !':'★ Jamais vu, et chromatique !'):e.caught?'✓ Déjà capturé · dans ton bestiaire':e.seen?'Déjà croisé, jamais capturé':'★ Jamais vu : nouveau pour ton bestiaire !',col=e.sh?'#fff6c8':e.caught?'#7dff8a':e.seen?'#b3a6c6':'#f2c14e';
 ctx.save();ctx.font=FF(15);const w=ctx.measureText(txt).width+34,x=SCX-w/2,h=28;roughPath(x,y,w,h,8,31,.8);ctx.fillStyle='rgba(10,6,16,.75)';ctx.fill();ctx.strokeStyle=col+'aa';ctx.lineWidth=1.3;roughPath(x,y,w,h,8,31,.8);ctx.stroke();
 ctx.fillStyle=col;ctx.textAlign='center';ctx.fillText(txt,SCX,y+19);ctx.restore()}
function encButton(b,label,hv,ok,t){ctx.save();const pu=.5+.5*Math.sin(t*4);ctx.globalAlpha=ok?1:.45;
 ctx.fillStyle='rgba(0,0,0,.6)';roughPath(b.x+2,b.y+4,b.w,b.h,9,77,1);ctx.fill();
 const g=ctx.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,hv?'#8a6630':'#6a4e26');g.addColorStop(.5,hv?'#5e4220':'#4a3418');g.addColorStop(1,'#2e200e');ctx.fillStyle=g;roughPath(b.x,b.y,b.w,b.h,9,77,1);ctx.fill();
 ctx.strokeStyle=hv?'#ffe2a0':`rgba(216,166,80,${.75+.25*pu})`;ctx.lineWidth=1.6;roughPath(b.x,b.y,b.w,b.h,9,77,1);ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1;roughPath(b.x+4,b.y+4,b.w-8,b.h-8,6,78,.6);ctx.stroke();
 for(const sx of[b.x+16,b.x+b.w-16]){ctx.fillStyle='#1a0f06';ctx.beginPath();ctx.moveTo(sx,b.y+b.h/2-6);ctx.lineTo(sx+5,b.y+b.h/2);ctx.lineTo(sx,b.y+b.h/2+6);ctx.lineTo(sx-5,b.y+b.h/2);ctx.closePath();ctx.fill();ctx.fillStyle='#e9b44e';ctx.beginPath();ctx.moveTo(sx,b.y+b.h/2-4);ctx.lineTo(sx+3.4,b.y+b.h/2);ctx.lineTo(sx,b.y+b.h/2+4);ctx.lineTo(sx-3.4,b.y+b.h/2);ctx.closePath();ctx.fill()}
 goldTxt(label,SCX,b.y+29,20,'center');ctx.restore()}
function drawEncCard(e,ct,t){const d=sp(e.id),ap=Math.min(1,ct/.35),ea=1-Math.pow(1-ap,3),c=encCard(),tc=TD[d.type].c,ti=TIERS[d.tier],pris=e.kind==='prison',acc=e.sh?`hsl(${(t*90)%360},85%,72%)`:pris?'#b8b8c8':d.tier==='legend'?'#f2c14e':tc;
 ctx.fillStyle=`rgba(5,3,10,${.62*(e.intro?1:ea)})`;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalAlpha=ea;ctx.translate(SCX,c.y+c.h/2);ctx.scale(.9+.1*ea,.9+.1*ea);ctx.translate(-SCX,-(c.y+c.h/2));ctx.translate(0,(1-ea)*18);
 mPanel(c.x,c.y,c.w,c.h,null,e.sh?'#fff3a0':pris?'#b8b8c8':tc);
 /* plaque de titre centrée, à cheval sur le bord */
 {const s=e.sh?(pris?'Prisonnier chromatique':'Créature chromatique'):pris?'Prisonnier de la Team Croquette':d.tier==='legend'?'Créature légendaire':'Créature sauvage';ctx.font=FF(13.5);const tw=ctx.measureText(s).width+42;ficheTag(SCX-tw/2,c.y-10,s,acc)}
 /* socle + créature : silhouette, puis révélation */
 const py=c.y+132,rv=ct>=ENC_REV;
 {const g=ctx.createRadialGradient(SCX,py,6,SCX,py,110);const hc=e.sh?'#ffe9a8':tc;g.addColorStop(0,hc+(rv?'55':'22'));g.addColorStop(1,hc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(SCX,py,110,0,7);ctx.fill()}
 fichePedestal(SCX,py+56,e.sh?'#fff3a0':tc,t);
 const bob=Math.sin(t*3)*3;
 if(!rv){const s=encSil(d,e.sh),k=Math.min(1,ct/ENC_REV);ctx.save();ctx.globalAlpha*=.4+.6*k;ctx.drawImage(s,SCX-150,py+bob-152);ctx.restore();
  ctx.strokeStyle=acc;ctx.globalAlpha=ea*.5*k;ctx.lineWidth=1.5;ctx.setLineDash([3,7]);ctx.beginPath();ctx.arc(SCX,py,62+(1-k)*30,t,t+7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=ea}
 else{if(!e.rev){e.rev=true;burst(SCX,py,e.sh?'#fff6c8':tc,e.sh?30:16,e.sh?220:150);if(e.sh)jingle('chroma');else cry(d,false,1.15)}
  drawMon(ctx,d,SCX,py+8+bob,3.1,{dir:'front',sh:e.sh});if(e.sh)shinySparkle(SCX,py+8,3,t);
  const fl=ct-ENC_REV;if(fl<.35){ctx.save();ctx.globalCompositeOperation='lighter';const f=1-fl/.35,g=ctx.createRadialGradient(SCX,py,4,SCX,py,90+fl*120);g.addColorStop(0,`rgba(255,255,255,${.7*f})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(SCX,py,90+fl*120,0,7);ctx.fill();ctx.restore()}}
 if(pris){ctx.save();for(let k=-3;k<=3;k++){const bx=SCX+k*20;ctx.fillStyle='#1a1420';ctx.fillRect(bx-2.5,py-70,5,128);const g=ctx.createLinearGradient(bx-2,0,bx+2,0);g.addColorStop(0,'#5a5468');g.addColorStop(.5,'#c9c3d8');g.addColorStop(1,'#4a4458');ctx.fillStyle=g;ctx.fillRect(bx-1.5,py-70,3,128)}ctx.fillStyle='#3a3448';ctx.fillRect(SCX-74,py-74,148,6);ctx.fillRect(SCX-74,py+56,148,6);ctx.restore()}
 /* identité */
 const ny=c.y+240;goldTxt(rv?(e.sh?'✦ ':'')+d.name:'? ? ?',SCX,ny,30,'center',e.sh&&rv?'#fff6c8':null);
 if(rv){ctx.font=F(12,700);const tl=[d.type,d.type2].filter(Boolean),ws=tl.map(k=>ctx.measureText(TD[k].n).width+16),lv=e.lvl?`Nv ${e.lvl}`:'Nv ?',tw=ctx.measureText(ti.n).width+16,lw=ctx.measureText(lv).width+16,tot=ws.reduce((a,b)=>a+b+6,0)+tw+6+lw;let x=SCX-tot/2;const by=ny+12;
  tl.forEach((k,i)=>{badge(x,by+13,k,true,12);x+=ws[i]+6});ctx.fillStyle='#120d1a';rr(x,by,tw,19,6);ctx.fill();ctx.strokeStyle=ti.c;ctx.lineWidth=1.2;rr(x,by,tw,19,6);ctx.stroke();ctx.fillStyle=ti.c;ctx.textAlign='center';ctx.fillText(ti.n,x+tw/2,by+14);x+=tw+6;
  ctx.fillStyle='#120d1a';rr(x,by,lw,19,6);ctx.fill();ctx.fillStyle=e.lvl?lvCol(e.lvl):'#8a7da0';ctx.fillText(lv,x+lw/2,by+14);
  encStatusPill(e,ny+42);if(e.sh){ctx.fillStyle='#d8cde8';ctx.font=F(12,600);ctx.textAlign='center';ctx.fillText('Capturée, elle recevra un bonus chromatique tiré au hasard',SCX,ny+88)}}
 /* bouton */
 const b=encBtn(c),ok=ct>.35;encButton(b,pris?'Affronter les gardes !':'Combattre !',inR(mouse,b),ok,t);
 ctx.fillStyle='#6d6380';ctx.font=F(11,600);ctx.textAlign='center';ctx.fillText('Espace · Entrée · clic',SCX,b.y+b.h+15);
 ctx.restore()}

function drawEncounter(){const e=G.enc;if(!e)return;const{t,ct}=encPhase(e);
 if(t<e.intro){if(e.ak)drawEncAlert(e,t);else drawEncBanner(e,t);return}
 drawEncCard(e,ct,t)}

/* --- 3. entrée en combat : le voile se lève, un anneau s'ouvre sous la créature --- */
function drawEncOut(){const o=G.encOut;if(!o)return;const t=(performance.now()-o.t0)/1000;if(t>.9||G.mode!=='play'){G.encOut=null;return}
 const k=t/.9;ctx.save();ctx.fillStyle=`rgba(5,3,10,${.62*Math.max(0,1-t/.45)})`;ctx.fillRect(0,TOP,W,H-TOP);
 ctx.beginPath();ctx.rect(0,TOP,W,H-TOP);ctx.clip();const x=o.x-Math.round(CAM.x),y=o.y-Math.round(CAM.y);
 for(let i=0;i<2;i++){const kk=Math.max(0,k-i*.18)/(1-i*.18);if(kk<=0)continue;const rr2=22+kk*70;ctx.globalAlpha=(1-kk)*.7;ctx.strokeStyle=o.c;ctx.lineWidth=2.5-i;ctx.beginPath();ctx.ellipse(x,y+16,rr2,rr2*.38,0,0,7);ctx.stroke()}
 for(let i=0;i<10;i++){const a=i*Math.PI/5+.3,dd=18+k*50;ctx.globalAlpha=(1-k)*.8;ctx.fillStyle=o.c;ctx.fillRect(x+Math.cos(a)*dd,y+16+Math.sin(a)*dd*.38-k*26,2,2)}
 ctx.restore()}
