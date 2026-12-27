/* Capture Donjon — jeu/legende.js */
/* ================= combat contre Pétaix (quête de Pétaix, étape 3) =================
   Salle 'legende' de la couche de l'orage. État du combat dans G.legF (non sauvegardé : en reprenant
   la partie dans cette salle, l'apparition recommence).
   · Apparition (4,4 s) : le ciel s'assombrit, Pétaix descend en tournoyant, plante 3 piquets d'un éclair
     chacun, les fils se tendent, une bulle cyan l'entoure (bouclier), puis l'écran ALERTE.
   · Combat : tant qu'un fil tient, il est protégé. On casse les piquets (tirs).
     3 fils : il plane, arcs électriques, piqués annoncés par une ombre · 2 fils : plus rapide, le vent entre
     dans la salle · 1 fil : il appelle les éclairs autour de toi · 0 fil : libre et vulnérable.
   · Capture : Cupule impossible tant qu'il n'est pas assommé ; assommé, 3 essais sans limite de temps.
     Chaque essai : éclair sur la Cupule, tonnerre et flash à chaque secousse ; raté : étincelles, cri, rafale ;
     réussi : silence, l'orage se calme, rayon de soleil.
   · Fin : une plume d'orage descend et devient la Clé d'orage (clé du boss de la couche 6 qu'on n'a pas croisé),
     plus 3 Super Bonbons s'il s'est échappé ; puis le trou dans les nuages s'ouvre.
   · Chromatique : jamais à la première rencontre ; ensuite 1/16, jusqu'à 1/4 si toutes les salles de combat de la
     couche ont été vidées sans être touché ; Prisme ×2 ; tirage secret fait à la création de la couche. */
const LEG_PRE=3.6,LEG_INTRO=4.4,POST_R=16;
/* ---- tirage secret et salles sans coup ---- */
{const o=genSky;genSky=function(){o();if(G.leg){G.leg.roll=Math.random();G.leg.clean=0;G.leg.nC=Object.values(G.rooms).filter(r=>r.type==='combat').length}}}
{const o=enter;enter=function(k,d){o(k,d);if(skyOn()){G.leg.hits0=G.bossHits||0;const r=R();if(r.type==='legende'&&!r.cleared&&!(G.legF&&G.legF.r===r))legStart(r)}}}
{const o=clearRoom;clearRoom=function(r){const was=r.cleared;o(r);if(skyOn()&&!was&&r.type==='combat'&&(G.bossHits||0)===G.leg.hits0)G.leg.clean=(G.leg.clean||0)+1}}
{const o=packLeg;packLeg=function(){const p=o();if(p&&G.leg){p.roll=G.leg.roll;p.clean=G.leg.clean||0;p.nC=G.leg.nC||5;p.fight=G.leg.fight||null;p.how=G.leg.how||null;p.keyGot=!!G.leg.keyGot}return p}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&r.leg&&x&&x.leg){const n=v=>Number.isFinite(+v)?+v:0;r.leg.roll=clamp(n(x.leg.roll),0,1);r.leg.clean=Math.round(clamp(n(x.leg.clean),0,9));r.leg.nC=Math.round(clamp(n(x.leg.nC)||5,1,9));r.leg.fight=['on','cap','done'].includes(x.leg.fight)?x.leg.fight:null;r.leg.how=['capture','fuite'].includes(x.leg.how)?x.leg.how:null;r.leg.keyGot=!!x.leg.keyGot}return r}}
function legShinyP(){const L=G.leg,base=1/16,top=1/4,f=clamp((L.clean||0)/Math.max(1,L.nC||5),0,1),pr=(G.team||[]).some(m=>m.held==='prisme')?2*dexMul():dexMul();return Math.min(1,(base+(top-base)*f)*pr)}
/* ---- démarrage ---- */
function legStart(r){r.wild=null;r.cap=null;G.leg.fight='on';saveRun();G.legF={r,ph:'intro',t0:performance.now(),posts:[],dive:null,cd:2,bolt:3,snap:[]};G.noFire=true;atkSnd('rumble',null,null,1.6)}
function legendRoom(r){/* appelé par ciel.js à chaque image dans la salle */}
function postSpots(){return[[IX0+70,IY0+70],[IX1-70,IY0+70],[CX,IY1-60]]}
function legSpawn(){const F=G.legF,r=F.r,Q=LEGQ.petaix,caught=!!Store.caught[Q.id];r.wsh=caught&&G.leg.roll<legShinyP();spawnWild(r,Q.id);const w=r.wild;
 Object.assign(w,{leg:true,x:CX,y:CY-40,tx:CX,ty:CY-40,r:28,shield:true,cd:99,pers:'agressive'});w.max=w.hp=Math.round(w.max*1.5);r.timer=1e9;
 F.posts=postSpots().map(([x,y])=>{const m=Math.max(6,monDmg(act())*5);return{x,y,hp:m,max:m}});F.ph='fight';F.hx=CX;F.hy=CY-40;G.noFire=false;
 r.encSeen=false;openEncounter(r,'capture')}
/* ---- pas de Cupule tant qu'il n'est pas assommé ---- */
function legNoBall(){const r=R(),w=r&&r.wild;if(w&&w.leg&&!w.daze){if(G.hintCd<=0){msg('Impossible de le capturer : il faut d\'abord l\'assommer !');G.hintCd=2}burst(P.x,P.y-30,'#9be7ff',8,80);return true}return false}
{const o=throwBall;throwBall=function(dx,dy){if(legNoBall()){G.hold=false;return}o(dx,dy)}}
{const o=toggleHold;toggleHold=function(){if(!G.hold&&legNoBall())return;o()}}
/* ---- assommé : sans limite de temps ; 3 essais ratés : il s'échappe ---- */
{const o=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild;if(w&&w.leg&&!w.oum&&!w.qua&&!w.dazed){G.leg.fight='cap';saveRun();w.dazed=true;w.daze={t:Infinity,tries:0};w.hp=1;w.dash=0;w.flash=.3;w.shield=false;G.legF.dive=null;
  burst(w.x,w.y,'#fff3a0',26,180);txt(w.x,w.y-50,'Assommé !','#ffe066');G.shake=.25;G.eb=[];G.strikes=[];msg(`${sp(w.id).name} est assommé : lance tes Cupules (3 essais) !`);return}
 if(w&&w.leg&&!w.oum&&!w.qua){legEscape(r,w);return}return o()}}
{const o=dazeEnd;dazeEnd=function(r,w,why){if(w&&w.leg&&!w.oum&&!w.qua){w.daze=null;legEscape(r,w);return}o(r,w,why)}}
function legEscape(r,w){const F=G.legF;F.flee={t0:performance.now(),x:w.x,y:w.y,id:w.id,sh:w.sh};r.wild=null;r.cap=null;cry(sp(w.id),false,1.2);atkSnd('whoosh');burst(w.x,w.y,'#7af0ff',30,220);
 msg(`${sp(w.id).name} s'échappe dans les nuages…`);clearRoom(r);legEnd(r,'fuite',w.x,w.y)}
{const o=finishCap;finishCap=function(r){const w=r.wild;const leg=!!(w&&w.leg&&!w.oum&&!w.qua),x=w?w.x:CX,y=w?w.y:CY;o(r);if(leg){G.legF.calm=performance.now();legEnd(r,'capture',x,y)}}}
function legEnd(r,how,x,y){const F=G.legF;G.leg.fight='done';G.leg.how=how;saveRun();F.ph='fin';F.how=how;F.posts=[];F.dive=null;G.wind=null;G.eb=[];G.strikes=[];G.noFire=false;
 setTimeout(()=>{if(R()!==r)return;F.plume={t0:performance.now(),x:clamp(x,IX0+60,IX1-60),y:clamp(y,IY0+80,IY1-60)};atkSnd('rise')},how==='capture'?1600:900)}
function plumeLand(){const F=G.legF,p=F.plume,r=F.r;if(p.done)return;p.done=true;const kid=(G.bossOrder||BOSS_IDS)[SKYF-1];
 burst(p.x,p.y,'#7af0ff',26,180);burst(p.x,p.y,'#ffffff',14,120);atkSnd('zap');
 if(kid&&!(G.keys||[]).includes(kid)){gainKey(kid,p.x,p.y);G.stormKey=kid}G.leg.keyGot=true;
 setTimeout(()=>msg('La plume d\'orage devient la Clé d\'orage !'),400);
 if(F.how==='fuite'){for(let i=0;i<3;i++)addPick(r,p.x-40+i*40,p.y+44,'candy');setTimeout(()=>msg('… et laisse 3 Super Bonbons en souvenir de ton effort'),2000)}
 setTimeout(()=>{if(R()===r&&!G.trap){openCloudHole(r);msg('Un trou s\'ouvre dans les nuages : la grotte t\'attend en dessous')}},2600);saveRun()}
/* ---- la boucle du combat ---- */
function legPh(F){const n=F.posts.filter(p=>p.hp>0).length;return n}
{const o=update;update=function(dt){const F=G.legF,r=F&&F.r;if(!F||R()!==r){if(F)G.legF=null;o(dt);return}const w=r.wild;
 if(F.ph==='fight'&&w&&!w.daze&&!r.cap){r.timer=1e9;w.cd=99;w.dash=0}
 o(dt);try{legFightUpd(F,r,dt)}catch(e){logErr('legende',e)}}}
function legFightUpd(F,r,dt){const now=performance.now(),w=r.wild;
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-LEG_PRE,once=(k,f)=>{if(!F['s'+k]&&u>=k){F['s'+k]=1;f()}},Q=LEGQ.petaix;
  if(u0<LEG_PRE){const pre=(k,f)=>{if(!F['p'+k]&&u0>=k){F['p'+k]=1;f()}};
   pre(.9,()=>legBolt(CX-140+rnd(-40,40),CY+rnd(-60,40),1));pre(1.8,()=>legBolt(CX+150+rnd(-40,40),CY+rnd(-60,40),1.4));pre(2.3,()=>{F.mus=true});
   [2.55,2.75,2.95,3.1,3.25,3.4].forEach((k,i)=>pre(k,()=>{const[x,y]=freeCell(F.r);legBolt(x,y,.7)}));return}
  once(.35,()=>{atkSnd('wind',null,null,1.4);atkSnd('whoosh')});once(1.1,()=>atkSnd('rise',null,null,.6));once(1.6,()=>{atkSnd('thud',CX,CY);cry(sp(Q.id),false,1.1);G.shake=Math.max(G.shake||0,.2)});
  [1.7,2.15,2.6].forEach((k,i)=>once(k,()=>{atkSnd('zap');atkSnd('rumble',null,null,.6);G.shake=Math.max(G.shake||0,.15)}));
  [3.1,3.3,3.5].forEach(k=>once(k,()=>atkSnd('ring')));once(3.8,()=>{atkSnd('buzz',null,null,.7);atkSnd('rise',null,null,.5)});once(4.15,()=>cry(sp(Q.id),false,1.25));
  if(u>=LEG_INTRO)legSpawn();return}
 if(F.plume&&!F.plume.done&&(now-F.plume.t0)/1000>1.7)plumeLand();
 if(F.ph!=='fight'||!w)return;
 /* capture : effets des essais */
 const c=r.cap;if(c&&!F.capRef){F.capRef=c;F.capSh=0;G.skyFlash=1;atkSnd('zap',c.x,c.y);(G.bolts=G.bolts||[]).push({x1:c.x+rnd(-10,10),y1:CAM.y+TOP,x2:c.x,y2:c.y,l:.25,c:'#fff6a0'})}
 if(c&&c.sh>F.capSh){F.capSh=c.sh;G.skyFlash=.8;atkSnd('rumble',null,null,.8)}
 if(!c&&F.capRef){if(!F.capRef.ok){burst(w.x,w.y,'#fff6a0',26,200);burst(w.x,w.y,'#7af0ff',16,160);cry(sp(w.id),false,1.2);G.wind={ph:'gust',t:.9,gt:.9,...(([dx,dy])=>({dx,dy}))(pick(WIND_DIRS))}}F.capRef=null}
 if(w.daze){w.x=F.hx;w.y=F.hy;return}
 const n=legPh(F),fast=n===3?1:n===2?1.3:n===1?1.45:1.6;w.shield=n>0;
 /* les piquets : les tirs les abîment */
 for(const p of F.posts){if(p.hp<=0)continue;for(const b of G.pb){if(b.l<=0||dist(b.x,b.y,p.x,p.y)>POST_R+(b.r||4))continue;p.hp-=b.dmg||1;p.fl=.12;if(!b.pierce)b.l=0;burst(b.x,b.y,'#c8742a',5,80);
   if(p.hp<=0){F.snap.push({x:p.x,y:p.y,t0:now});burst(p.x,p.y,'#ffd84a',22,180);burst(p.x,p.y,'#7af0ff',14,140);atkSnd('thud',p.x,p.y);G.shake=Math.max(G.shake||0,.25);const left=legPh(F);
    msg(left?`Un fil se rompt ! Encore ${left} fil${left>1?'s':''}`:'Le dernier fil se rompt : Pétaix est libre et vulnérable !');if(left===0){w.shield=false;burst(w.x,w.y,'#7af0ff',30,220)}if(left===1)msg('Pétaix appelle les éclairs !');break}}p.fl=Math.max(0,(p.fl||0)-dt)}
 /* déplacement : il plane autour de son point d'ancrage, tenu par les fils */
 const t=now/1000,rad=n===3?80:n===2?120:n===1?150:190;
 if(F.dive){const D=F.dive;D.t+=dt;if(D.st==='aim'){if(D.t>=.8){D.st='go';D.t=0;D.sx=F.hx;D.sy=F.hy;atkSnd('whoosh',D.x,D.y)}}else if(D.st==='go'){const q=Math.min(1,D.t/.32);F.hx=D.sx+(D.x-D.sx)*q;F.hy=D.sy+(D.y-D.sy)*q;if(q>=1){D.st='back';D.t=0;burst(D.x,D.y,'#fff6a0',14,140);if(dist(P.x,P.y,D.x,D.y)<38)hurt('elec',w.lvl,w)}}else{const q=Math.min(1,D.t/.7);F.hx+=(CX-F.hx)*q*.12;F.hy+=(CY-40-F.hy)*q*.12;if(q>=1)F.dive=null}}
 else{const ax=CX+Math.sin(t*.9*fast)*rad,ay=CY-30+Math.sin(t*1.7*fast)*rad*.45;F.hx+=(ax-F.hx)*Math.min(1,dt*2.2*fast);F.hy+=(ay-F.hy)*Math.min(1,dt*2.2*fast)}
 F.hx=clamp(F.hx,IX0+30,IX1-30);F.hy=clamp(F.hy,IY0+30,IY1-30);w.x=F.hx;w.y=F.hy;
 /* attaques */
 F.cd-=dt*fast;if(F.cd<=0){shotLv=w.lvl;const a=Math.atan2(P.y-w.y,P.x-w.x),k=n>=3?3:5;for(let i=0;i<k;i++)eshot(w.x,w.y,a+(i-(k-1)/2)*.2,260,TD.elec.c,false,'elec');atkSnd('zap',w.x,w.y);F.cd=1.8;
  if(!F.dive&&Math.random()<.45){F.dive={st:'aim',t:0,x:clamp(P.x,IX0+30,IX1-30),y:clamp(P.y,IY0+30,IY1-30)}}}
 if(n<=1){F.bolt-=dt;if(F.bolt<=0){F.bolt=n===1?2.4:2;const k=n===1?3:4,o=rnd(0,6.28);for(let i=0;i<k;i++){const an=o+i*6.28/k,rr=i===0?0:rnd(55,85),x=clamp(P.x+Math.cos(an)*rr,IX0+20,IX1-20),y=clamp(P.y+Math.sin(an)*rr,IY0+20,IY1-20);(G.strikes=G.strikes||[]).push({x,y,r:28,t:.6,d:.6,kind:'bolt',ty:'elec',lv:w.lvl})}}}}
/* le vent entre dans la salle à partir de 2 fils */
{const o=windOn;windOn=function(r){if(r&&r.type==='legende'){const F=G.legF;return!!(F&&F.r===r&&F.ph==='fight'&&r.wild&&!r.wild.daze&&legPh(F)<=2)}return o(r)}}
/* ---- dessin ---- */
function drawPost(p,t){const P2=SKYP,x=Math.round(p.x/P2)*P2,y=Math.round(p.y/P2)*P2,dead=p.hp<=0;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-15,y+9,30,6);
 for(let j=0;j<4;j++)for(let i=-4;i<4;i++){ctx.fillStyle=j===0?'#a8b2c6':i===-4||i===3?'#4a5266':'#6d768c';ctx.fillRect(x+i*P2,y+j*P2,P2,P2)}
 if(dead){ctx.fillStyle='#5a3a1a';ctx.fillRect(x-P2,y-P2*2,P2*2,P2*2);return}
 const fl=p.fl>0;for(let j=1;j<=9;j++){ctx.fillStyle=fl?'#ffffff':j%3===0?'#f0a050':'#c8742a';ctx.fillRect(x-P2,y-j*P2,P2,P2);ctx.fillStyle=fl?'#ffffff':'#a85a20';ctx.fillRect(x,y-j*P2,P2,P2)}
 const pu=.5+.5*Math.sin(t*8+p.x),g=ctx.createRadialGradient(x,y-30,1,x,y-30,16);g.addColorStop(0,`rgba(122,240,255,${.5+.3*pu})`);g.addColorStop(1,'rgba(122,240,255,0)');ctx.fillStyle=g;ctx.fillRect(x-16,y-46,32,32);
 ctx.fillStyle='#fff6c0';ctx.fillRect(x-P2,y-11*P2,P2*2,P2*2);
 const k=Math.ceil(p.hp/p.max*4);for(let i=0;i<4;i++){ctx.fillStyle=i<k?'#7af0ff':'#2a3348';ctx.fillRect(x-11+i*6,y+16,4,3)}}
function legFloorFx(r,t){const F=G.legF;if(!F||F.r!==r)return;const now=performance.now();
 if(F.ph==='intro'){const u=(now-F.t0)/1000-LEG_PRE;postSpots().forEach(([x,y],i)=>{const at=1.7+i*.45;if(u>=at)drawPost({x,y,hp:1,max:1},t)})}
 for(const p of F.posts)drawPost(p,t);
 if(F.dive&&F.dive.st==='aim'){const D=F.dive,q=D.t/.8;ctx.fillStyle=`rgba(10,14,30,${.2+.35*q})`;ctx.beginPath();ctx.ellipse(D.x,D.y,14+22*q,6+9*q,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,80,64,${.4+.5*q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(D.x,D.y,36,15,0,0,7);ctx.stroke()}}
function drawString(x1,y1,x2,y2,t,a){const sag=Math.min(40,dist(x1,y1,x2,y2)*.12);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#d8e6ff';ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<=12;k++){const q=k/12,x=x1+(x2-x1)*q,y=y1+(y2-y1)*q+Math.sin(q*Math.PI)*sag;ctx.lineTo(x,y)}ctx.stroke();
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(122,240,255,.5)';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<=12;k++){const q=k/12,x=x1+(x2-x1)*q,y=y1+(y2-y1)*q+Math.sin(q*Math.PI)*sag+(k%12?Math.sin(t*30+k*1.7)*2.5:0);ctx.lineTo(x,y)}ctx.stroke();ctx.restore()}
function drawShieldBubble(x,y,R0,t,a){const p=SKYP;ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(x,y,R0*.4,x,y,R0);g.addColorStop(0,'rgba(122,240,255,0)');g.addColorStop(1,'rgba(122,240,255,.22)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.fill();
 for(let k=0;k<64;k++){const an=k/64*6.283,wob=Math.sin(an*5+t*4)*2,xx=Math.round((x+Math.cos(an)*(R0+wob))/p)*p,yy=Math.round((y+Math.sin(an)*(R0+wob))/p)*p;ctx.fillStyle=(k+Math.floor(t*12))%8<2?'#ffffff':'#7af0ff';ctx.fillRect(xx,yy,p,p)}ctx.restore()}
function legOverFx(t){const F=G.legF,r=R();if(!F||F.r!==r)return;const now=performance.now(),Q=LEGQ.petaix;
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-LEG_PRE,ww=worldW(),wh=worldH(),dk=Math.min(1,u0/1.2)*(u>LEG_INTRO-.4?Math.max(0,(LEG_INTRO-u)/.4):1);ctx.fillStyle=`rgba(6,8,20,${.6*dk})`;ctx.fillRect(-200,0,ww+400,wh+200);
  const q=clamp((u-.4)/1.2,0,1),e=1-Math.pow(1-q,3),ang=(1-e)*12,hx=CX+Math.cos(ang)*(1-e)*120,hy=CY-40-(1-e)*260;if(u<0)return;if(u>.4)drawMon(ctx,sp(Q.id),hx,hy,1.45*SPR_K,{lx:Math.cos(ang),ly:Math.sin(ang)});
  postSpots().forEach(([x,y],i)=>{const at=1.7+i*.45,v=u-at;if(v>=0&&v<.22){ctx.save();ctx.strokeStyle='#fff6c0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(CX,CY-40);for(let k=1;k<6;k++)ctx.lineTo(CX+(x-CX)*k/6+rnd(-10,10),CY-40+(y-30-CY+40)*k/6+rnd(-10,10));ctx.lineTo(x,y-30);ctx.stroke();ctx.restore();if(!F['b'+i]){F['b'+i]=1;burst(x,y,'#fff6a0',16,160);G.skyFlash=.6}}
   const s0=3.1+i*.2;if(u>s0)drawString(x,y-33,CX,CY-40,t,Math.min(1,(u-s0)/.2))});
  if(u>3.8)drawShieldBubble(CX,CY-40,40,t,Math.min(1,(u-3.8)/.3));if(u>3.8&&!F.msgd){F.msgd=1;msg(`${Q.n||'Pétaix'} · Légendaire`)}return}
 const w=r.wild;
 if(F.ph==='fight'&&w&&!w.daze){for(const p of F.posts)if(p.hp>0)drawString(p.x,p.y-33,w.x,w.y,t,1);if(w.shield)drawShieldBubble(w.x,w.y,w.r+12,t,1)}
 for(const s of F.snap){const u=(now-s.t0)/1000;if(u>.6)continue;ctx.save();ctx.globalAlpha=1-u/.6;ctx.strokeStyle='#d8e6ff';ctx.lineWidth=2;const hx=w?w.x:CX,hy=w?w.y:CY,mx=s.x+(hx-s.x)*.5*(1-u),my=s.y-33+(hy-s.y+33)*.5*(1-u)+u*60;ctx.beginPath();ctx.moveTo(s.x,s.y-33);ctx.lineTo(mx,my);ctx.stroke();ctx.restore()}
 if(F.flee){const u=(now-F.flee.t0)/1000;if(u<1.2){const e=u/1.2;ctx.save();ctx.globalAlpha=1-e;drawMon(ctx,sp(F.flee.id),F.flee.x+e*40,F.flee.y-e*e*340,1.45*SPR_K*(1-e*.5),{sh:F.flee.sh,lx:1,ly:-1});ctx.restore()}}
 if(F.calm){const u=(now-F.calm)/1000;if(u<5){const a=Math.min(1,u/.8)*Math.min(1,(5-u)/1.2),x=F.plume?F.plume.x:CX,top=CAM.y+TOP;const g=ctx.createLinearGradient(0,top,0,CY+60);g.addColorStop(0,`rgba(255,236,170,${.35*a})`);g.addColorStop(1,`rgba(255,236,170,${.08*a})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-30,top);ctx.lineTo(x+30,top);ctx.lineTo(x+80,CY+60);ctx.lineTo(x-80,CY+60);ctx.closePath();ctx.fill()}}
 if(F.plume&&!F.plume.done){const p=F.plume,u=(now-p.t0)/1000,q=Math.min(1,u/1.7),y=p.y-220*(1-q),x=p.x+Math.sin(u*5)*24*(1-q),rot=Math.sin(u*4)*.6;drawPlume(x,y,rot,t)}}
function drawPlume(x,y,rot,t){const p=SKYP;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const g=ctx.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(122,240,255,.45)');g.addColorStop(1,'rgba(122,240,255,0)');ctx.fillStyle=g;ctx.fillRect(-26,-26,52,52);
 for(let j=-6;j<=6;j++){const wd=Math.round((6-Math.abs(j))*.6+1);for(let i=-wd;i<=wd;i++){ctx.fillStyle=i===0?'#ffd84a':Math.abs(i)===wd?'#3d8ab0':(i+j)%3===0?'#c8f6ff':'#7af0ff';ctx.fillRect(i*p,j*p,p,p)}}ctx.fillStyle='#c8901a';ctx.fillRect(0,7*p,p,p*3);ctx.restore()}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);try{legFloorFx(r,t)}catch(e){logErr('legFF',e)}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{legOverFx(t)}catch(e){logErr('legOF',e)}}}
/* pluie et vent s'arrêtent quand il est capturé */
{const o=drawAmbiance;drawAmbiance=function(r,t){const F=G.legF;if(F&&F.r===r&&F.calm&&skyOn()){const ww=worldW(),wh=worldH();ctx.fillStyle='rgba(255,240,200,.05)';ctx.fillRect(-200,0,ww+400,wh+200);return}o(r,t)}}

/* ---- prélude : éclairs et musique ---- */
function legBolt(x,y,k){(G.bolts=G.bolts||[]).push({x,y,l:k>=1?.55:.3,c:'#fff6a0'});if(k>=1)(G.bolts).push({x:x+rnd(-16,16),y,l:.4,c:'#7af0ff'});burst(x,y,'#fff6a0',Math.round(14*k),160*k);burst(x,y,'#7af0ff',Math.round(8*k),120*k);
 G.skyFlash=Math.min(1,.6*k+.2);G.shake=Math.max(G.shake||0,.12*k);(G.scorch=G.scorch||[]).push({x,y,t0:performance.now(),k:G.cur});atkSnd('zap',x,y);if(k>=1){SND['asrumble']=0;atkSnd('rumble',null,null,.9*k)}}
TRK.petaix={bpm:128,drum:'electro',lead:.125,echo:true,arp:'sparkle',bass:'drive',gain:.62,bars:[
 ['Dm','D5 . . . F5 . A5 . . . G5 . F5 . E5 .'],['Bb','F5 . . . D5 . . . F5 . G5 . A5 . . .'],['Gm','G5 . . . A#5 . D6 . . . C6 . A#5 . A5 .'],['A','A5 . . . C#6 . . . E6 . . . - - - -'],
 ['Dm','D6 . . . C6 . A5 . . . F5 . A5 . D6 .'],['Bb','D6 . . . A#5 . F5 . . . D5 . F5 . . .'],['C','E5 . G5 . C6 . E6 . D6 . C6 . A#5 . G5 .'],['A','A5 . . . E5 . . . C#5 . . . - - - -']].map(([c,l])=>({c,t:l.split(' '),cm:null}))};
{const o=drums;drums=function(kind,i,t,v){if(kind!=='electro')return o(kind,i,t,v);if(i%4===0)kick(t,.62*v);if(i===14)kick(t,.3*v);if(i===4||i===12){noise(t,.1,.24*v);noise(t+.012,.06,.12*v)}if(i%4===2)noise(t,.06,.09*v,true);else if(i%2)noise(t,.02,.035*v,true)}}
{const o=musicWant;musicWant=function(){const F=G.legF;if(F&&G.rooms&&F.r===R()&&G.team){if(F.ph==='intro')return F.mus?'petaix':null;if(F.ph==='fight')return'petaix'}return o()}}

/* ---- reprise d'une partie quittée dans la salle de Pétaix ----
   · pendant l'apparition ou le combat : tout reprend comme avant le combat, dans la salle d'avant (la salle de soin) ;
   · pendant la capture (assommé) : la capture est ratée, il s'échappe (Clé d'orage + 3 Super Bonbons) ;
   · après le combat : la récompense est donnée si elle ne l'était pas, et le trou dans les nuages est rouvert. */
function legResume(){const L=G.leg;if(!L||!skyOn()||!G.rooms)return;const lk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');if(!lk)return;const r=G.rooms[lk];
 if(L.fight==='on'){r.cleared=false;r.wild=null;r.cap=null;r.init=true;r.enemies=[];if(!r.grid)genSkyGrid(r,'empty');G.legF=null;L.fight=null;
  const sk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='soin'),s0=G.rooms[sk];if(s0)enter(sk,[s0.gx-r.gx,s0.gy-r.gy]);msg('Le combat contre Pétaix reprendra depuis le début');saveRun();return}
 const kid=(G.bossOrder||BOSS_IDS)[SKYF-1];
 if(L.fight==='cap'){L.fight='done';L.how='fuite';msg('Pétaix s\'est échappé dans les nuages pendant ton absence…')}
 if(L.fight==='done'){r.cleared=true;r.wild=null;r.cap=null;r.init=true;r.enemies=r.enemies||[];r.pick=r.pick||[];
  if(!L.keyGot){if(kid&&!(G.keys||[]).includes(kid)){(G.keys=G.keys||[]).push(kid)}L.keyGot=true;if(L.how==='fuite')for(let i=0;i<3;i++)r.pick.push({x:CX-40+i*40,y:CY+70,k:'candy',t0:performance.now()});setTimeout(()=>msg('La plume d\'orage est devenue la Clé d\'orage'),1200)}
  G.trap={k:lk,arm:1.4,x:CX,y:CY+30,side:1,t0:0,cloud:true};saveRun()}}
/* boss quitté en plein combat : on reprend dans la salle d'avant, le combat recommencera en entrant */
function bossResume(){const r=R();if(!r||r.type!=='boss'||r.cleared)return;for(const[dx,dy]of DIRS){const n=nb(r,dx,dy);if(n){enter((r.gx+dx)+','+(r.gy+dy),[dx,dy]);msg('Le combat contre le boss reprendra depuis le début');return}}}
{const o=newGame;newGame=function(id,snap){o(id,snap);if(snap)try{legResume();bossResume()}catch(e){logErr('legResume',e)}}}
/* ================= attaque signature et succès de Pétaix =================
   · Cerf-volant d'orage : attaque unique de Pétaix (il la connaît dès sa capture). Un cerf-volant d'orage te suit
     5 s et foudroie l'ennemi le plus proche toutes les 0,55 s (peut paralyser). Verrouillée pour les autres créatures :
     le succès « Maître de l'orage » la débloque en CT (offres de niveau et boutiques pour les types Électrik).
   · Succès : Porteur d'orage (obtenir l'Orbe d'orage) → breloque Paratonnerre · Maître de l'orage (capturer Pétaix)
     → CT Cerf-volant d'orage · Calme dans la tempête (vaincre Pétaix sans être touché pendant le combat) → Tir tempête ·
     Foudre irisée (capturer Pétaix chromatique) → breloque Plume irisée. Rien ne compte en mode test. */
AB.elec.push(['Cerf-volant d\'orage','kite',{m:1.1,dur:5,every:.55,fx:'para',pc:.35,range:260},14,'Un cerf-volant d\'orage te suit 5 s et foudroie les ennemis proches']);
const SIG_PETAIX='elec:'+(AB.elec.length-1);KIND.kite='Cerf-volant';
BRE.paratonnerre=['Paratonnerre','+10 % de cadence et 8 % de coups critiques',{rate:1.1,crit:.08},'#c8742a'];
BRE.irisee=['Plume irisée','+10 % de dégâts et +10 % de vitesse',{dmg:1.1,spd:1.1},'#7af0ff'];
TIRX['T:vol:1']=['Tir tempête','Tes tirs se dédoublent et un arc électrique saute vers un ennemi proche',{twin:1,chain:1}];
[{id:'orbe',n:'Porteur d\'orage',d:'Obtenir l\'Orbe d\'orage',u:{k:'bre',id:'paratonnerre'}},
 {id:'petaix',n:'Maître de l\'orage',d:'Capturer Pétaix',u:{k:'ct',id:SIG_PETAIX}},
 {id:'petaixnohit',n:'Calme dans la tempête',d:'Vaincre Pétaix sans être touché pendant le combat',u:{k:'tir',id:'T:vol:1'}},
 {id:'petaixch',n:'Foudre irisée',d:'Capturer Pétaix chromatique',u:{k:'bre',id:'irisee'}}].forEach(a=>{ACH.push(a);UNLOCK[a.u.k+':'+a.u.id]=a.id});
/* déclencheurs */
{const o=legBossWon;legBossWon=function(r,lh,tx,ty){const had=!!G.leg;o(r,lh,tx,ty);if(!had&&G.leg&&G.leg.k==='petaix'&&G.leg.st==='orbe')ach('orbe')}}
{const o=legSpawn;legSpawn=function(){o();G.legHits0=G.bossHits||0}}
{const o=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild,first=!!(w&&w.leg&&!w.oum&&!w.qua&&!w.dazed);o();if(first&&(G.bossHits||0)===G.legHits0)ach('petaixnohit')}}
{const o=finishCap;finishCap=function(r){const w=r.wild,leg=!!(w&&w.leg&&!w.oum&&!w.qua),sh=!!(w&&w.sh);o(r);if(!leg)return;ach('petaix');if(sh)ach('petaixch');
 const m=[...G.team,G.pending].filter(Boolean).reverse().find(m=>m.id===LEGQ.petaix.id);if(m){m.ab=[SIG_PETAIX,...(m.ab||[]).filter(id=>id!==SIG_PETAIX)].slice(0,2);m.cds=[0,0];setTimeout(()=>msg(`${sp(m.id).name} connaît une attaque unique : ${abGet(SIG_PETAIX).n} (touche A)`),2600)}}}
/* le cerf-volant d'orage */
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),before=m&&m.cds?m.cds[i]:1;o(i);if(A&&A.k==='kite'&&before<=0&&m.cds[i]>0)startKite(m,A)}}
function startKite(m,A){const base=monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*(offType(m,'elec')?OFF_DMG:1);G.kite={t:A.p.dur,acc:0,dmg:base*A.p.m,p:A.p,x:P.x,y:P.y-50};atkSnd('rise');atkSnd('wind',null,null,.6);burst(P.x,P.y-30,'#7af0ff',14,120)}
{const o=enter;enter=function(k,d){o(k,d);G.kite=null}}
{const o=update;update=function(dt){o(dt);const K=G.kite;if(!K||G.mode!=='play')return;K.t-=dt;K.acc+=dt;const tx=P.x+22,ty=P.y-58;K.x+=(tx-K.x)*Math.min(1,dt*5);K.y+=(ty-K.y)*Math.min(1,dt*5);
 if(K.acc>=K.p.every){K.acc=0;let best=null,bd=K.p.range;for(const e of foes()){const dd=dist(K.x,K.y,e.x,e.y);if(dd<bd){bd=dd;best=e}}if(best){(G.bolts=G.bolts||[]).push({x:best.x,y:best.y,l:.3,c:'#7af0ff'});abHit(best,K.dmg,'elec',K.p);atkSnd('zap',best.x,best.y);K.fl=.15}}
 if(K.fl>0)K.fl-=dt;if(K.t<=0){burst(K.x,K.y,'#7af0ff',10,90);G.kite=null}}}
function drawKite(t){const K=G.kite;if(!K)return;const p=3,a=Math.min(1,K.t/.4);ctx.save();ctx.globalAlpha=a;
 ctx.strokeStyle='rgba(216,230,255,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(P.x,P.y-10);ctx.quadraticCurveTo((P.x+K.x)/2+8,(P.y+K.y)/2+14,K.x,K.y+12);ctx.stroke();
 for(let k=0;k<4;k++){const y=K.y+14+k*7,x=K.x+Math.sin(t*7+k)*4-k*2;ctx.fillStyle=k%2?'#ffd84a':'#7af0ff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*2,p)}
 const x0=Math.round(K.x/p)*p,y0=Math.round(K.y/p)*p,fl=K.fl>0;for(let j=-4;j<=4;j++){const w=4-Math.abs(j);for(let i=-w;i<=w;i++){const edge=Math.abs(i)===w||Math.abs(j)===4;ctx.fillStyle=fl?'#ffffff':edge?'#c8901a':(j<0&&i<0)?'#c8f6ff':j===0?'#ffd84a':'#7af0ff';ctx.fillRect(x0+i*p,y0+j*p,p,p)}}
 if(Math.sin(t*12)>.4){ctx.fillStyle='#fff6c0';ctx.fillRect(x0+5*p,y0-2*p,p,p);ctx.fillRect(x0-6*p,y0+p,p,p)}ctx.restore()}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawKite(t)}catch(e){logErr('kite',e)}}}
/* icônes des nouvelles breloques */
{const o=charmIcon;charmIcon=function(k,r){const g=ctx;if(k==='paratonnerre'){g.save();g.fillStyle='#6d768c';g.fillRect(-r*.6,r*.55,r*1.2,r*.35);g.fillStyle='#a8b2c6';g.fillRect(-r*.6,r*.55,r*1.2,r*.1);
  g.strokeStyle='#a85a20';g.lineWidth=r*.3;g.lineCap='round';g.beginPath();g.moveTo(0,r*.6);g.lineTo(0,-r*.5);g.stroke();g.strokeStyle='#f0a050';g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.05,r*.5);g.lineTo(-r*.05,-r*.45);g.stroke();
  g.fillStyle='#ffd84a';g.beginPath();g.arc(0,-r*.62,r*.24,0,7);g.fill();g.strokeStyle='#fff6c0';g.lineWidth=r*.1;g.beginPath();g.moveTo(r*.3,-r*.95);g.lineTo(r*.55,-r*.6);g.lineTo(r*.38,-r*.55);g.lineTo(r*.7,-r*.2);g.stroke();g.restore();return}
 if(k==='irisee'){g.save();const gr=g.createLinearGradient(-r,r,r,-r);['#ff7ad8','#ffd84a','#7ad15a','#7af0ff','#a050e0'].forEach((c,i)=>gr.addColorStop(i/4,c));g.fillStyle=gr;g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(-r*.6,-r*.4,r*.75,-r*.9);g.quadraticCurveTo(r*.6,r*.3,-r*.7,r*.85);g.fill();
  g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=r*.1;g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(0,0,r*.6,-r*.75);g.stroke();g.restore();return}
 return o(k,r)}}
