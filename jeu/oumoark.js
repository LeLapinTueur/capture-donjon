/* Capture Donjon — jeu/oumoark.js */
/* ================= légendaires : la quête d'Oumoark (étape 2 : l'orbe de feu et la porte de lave) =================
   Voir LEGENDAIRES.md. G.leg = {k:'oumoark', st, tk, dx, dy} :
   · Couche 2 : si l'équipe n'a que des créatures de type Feu en entrant dans la salle du boss (G.fireOK) et que le boss
     est vaincu, l'Orbe de feu se fixe sur la créature qui a porté le dernier coup (de n'importe quel type d'attaque).
   · 'orbe'  : l'orbe s'éteint si sa créature est K.O. ou si une créature non Feu entre dans l'équipe, par n'importe
               quel moyen (capture, œuf, échange, retour de pension…). Tant qu'il brille, une rencontre sur deux est Feu.
   · 'porte' : le boss de la couche 4 est vaincu avec l'orbe intact : l'orbe vole jusqu'au mur opposé à l'entrée,
               s'incruste dans la roche, l'encadrement fond en lave et ouvre un passage (G.leg.tk, dx, dy).
               L'escalier normal reste au centre ; le prendre laisse la lave se refiger ('passe').
   · 'volcan': le passage a été pris (la couche du volcan remplace la couche 5 : étape 3).
   La première épreuve réussie fixe le légendaire de la partie : réussir celle d'Oumoark ferme celle de Pétaix. */
const LAVA_T={fly:1,melt:2.8,open:3.4};
const allFire=()=>!!(G.team&&G.team.length&&G.team.every(m=>hasT(sp(m.id),'feu')));
/* ---- couche 2 : l'équipe devant le boss ---- */
{const o=nextFloor;nextFloor=function(){o();G.fireOK=false}}
{const o=newGame;newGame=function(id,snap){o(id,snap);G.fireOK=snap?!!snap.fireOK:false;G.lavaFx=null}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.fireOK=!!G.fireOK;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object')r.fireOK=!!x.fireOK;return r}}
/* seule compte l'équipe présente devant le boss : suivie dans sa salle, tant qu'il n'est pas vaincu */
function fireUpd(){const r0=G.rooms&&R();if(G.team)G.fireOK=!!(G.floor===LEGQ.oumoark.orbF&&!G.leg&&r0&&r0.type==='boss'&&!r0.cleared&&allFire());const L=G.leg;
 if(L&&L.k==='oumoark'&&L.st==='orbe'&&G.team&&!allFire()){const c=orbCarrier();breakOrb(c,'Un cœur d\'une autre couleur a rejoint l\'équipe… L\'Orbe de feu s\'éteint')}
 if(L&&L.k==='oumoark'&&L.st==='porte'&&G.cur===L.tk&&G.mode==='play'&&performance.now()-(L.t0||0)>LAVA_T.open*1000){const[x,y]=lavaDoorPt();if(dist(P.x,P.y,x,y)<P.r+20)startVolcano()}}
{const o=update;update=function(dt){o(dt);try{fireUpd()}catch(e){logErr('feu',e)}}}
/* ---- les boss des couches 2 et 4 ---- */
{const o=legBossWon;legBossWon=function(r,lh,tx,ty){const Q=LEGQ.oumoark,now=performance.now(),L=G.leg;
 if(G.floor===Q.orbF&&!L&&allFire()){const i=lh&&now-lh.t<400&&G.team[lh.i]&&!G.team[lh.i].ko?lh.i:G.act,m=G.team[i];if(!m||m.ko)return;
  G.leg={k:'oumoark',st:'orbe'};m.orb='feu';G.fireOK=false;G.legFx={k:'pose',t0:now,x:tx,y:ty,i};
  setTimeout(()=>{if(G.leg&&G.leg.st==='orbe'){msg('Une chaleur étrange monte du sol…');atkSnd('rumble',null,null,1)}},900);
  setTimeout(()=>{if(G.leg&&G.leg.st==='orbe')msg(`${Q.orb} se fixe sur ${sp(m.id).name} : seules des flammes doivent l'accompagner`)},2400);saveRun();return}
 if(G.floor===Q.doorF&&L&&L.k==='oumoark'&&L.st==='orbe'){const c=orbCarrier();if(!c||c.ko||!G.team.includes(c))return;const d=lavaSide(r);
  Object.assign(L,{st:'porte',tk:G.cur,dx:d[0],dy:d[1],t0:now+1500});G.lavaFx={t0:now+1500,ci:G.team.indexOf(c)};
  setTimeout(()=>{if(G.leg&&G.leg.st==='porte'){msg('L\'Orbe de feu s\'embrase…');atkSnd('breath',null,null,1)}},1300);c.orb=null;saveRun();return}
 o(r,lh,tx,ty)}}
/* le mur d'entrée de chaque salle : la porte de lave s'ouvre en face */
{const o=enter;enter=function(k,d){o(k,d);const r=R();if(r&&r.type==='boss'&&!r.inD)r.inD=d?[d[0],d[1]]:[0,-1]}}
/* le mur opposé à l'entrée ; s'il porte déjà une porte, un autre mur libre (jamais celui de l'entrée) */
function lavaSide(r){const d=r.inD||[0,-1],c=[d,[d[1],d[0]],[-d[1],-d[0]]];for(const q of c)if(!nb(r,q[0],q[1]))return q;return d}
function lavaDoorPt(){const L=G.leg,dx=L.dx||0,dy=L.dy||(dx?0:-1);return dx===1?[IX1,CY]:dx===-1?[IX0,CY]:dy===1?[CX,IY1]:[CX,IY0]}
/* ---- encore une chaleur dans l'air : une rencontre sur deux est Feu ---- */
{const o=pickSpecies;pickSpecies=function(){const id=o(),L=G.leg;if(!L||L.k!=='oumoark'||L.st!=='orbe'||hasT(sp(id),'feu')||Math.random()>=.5)return id;
 const t=sp(id).tier,pool=DEX.filter(d=>hasT(d,'feu')&&!isMythe(d)&&d.tier===t),any=DEX.filter(d=>hasT(d,'feu')&&!isMythe(d));return pick(pool.length?pool:any).id}}
/* ---- on emprunte le passage (étape 3 : le chemin de cendre et la couche du volcan) ---- */
function startVolcano(){const L=G.leg;if(G.mode!=='play'||G.desc)return;L.st='volcan';const[x,y]=lavaDoorPt();G.trap={x,y,side:1};saveRun();startDescend()}
/* ---- dessin : l'orbe vole, s'incruste, la roche fond ---- */
const LP=3,LAVAC=['#5a1008','#a82a10','#e8501a','#ff8a2a','#ffd060'];
function lavaCell(u,v,c){const L=G.leg,dx=L.dx||0,dy=L.dy||(dx?0:-1),[x0,y0]=lavaDoorPt();let x,y;
 if(dx===1){x=x0+v*LP;y=y0+u*LP}else if(dx===-1){x=x0-LP-v*LP;y=y0+u*LP}else if(dy===1){x=x0+u*LP;y=y0+v*LP}else{x=x0+u*LP;y=y0-LP-v*LP}ctx.fillStyle=c;ctx.fillRect(x,y,LP,LP)}
function lavaWorld(u,v){const L=G.leg,dx=L.dx||0,dy=L.dy||(dx?0:-1),[x0,y0]=lavaDoorPt();return dx===1?[x0+v*LP,y0+u*LP]:dx===-1?[x0-v*LP,y0+u*LP]:dy===1?[x0+u*LP,y0+v*LP]:[x0+u*LP,y0-v*LP]}
function drawLavaDoor(t){const L=G.leg;if(!L||L.k!=='oumoark'||!['porte','volcan'].includes(L.st)||G.cur!==L.tk)return;const now=performance.now(),u0=(now-(L.t0||0))/1000,F0=G.lavaFx;
 const melt=clamp((u0-LAVA_T.fly)/(LAVA_T.melt-LAVA_T.fly),0,1),open=clamp((u0-LAVA_T.melt)/(LAVA_T.open-LAVA_T.melt),0,1),OU=11,ou=[0,18];/* l'orbe s'incruste à la clé de voûte, au sommet de l'arche */
 /* l'orbe vole depuis sa créature */
 if(F0&&u0<LAVA_T.fly+.05){if(u0>0){const m=G.team[F0.ci],cx=m&&G.act===F0.ci?P.x:m?m.fx:P.x,cy=m&&G.act===F0.ci?P.y:m?m.fy:P.y,[ex,ey]=lavaWorld(...ou),q=clamp(u0/LAVA_T.fly,0,1),e=q*q*(3-2*q);
   for(let k=1;k<6;k++){const qq=Math.max(0,q-k*.035),ee=qq*qq*(3-2*qq);drawOrbPx(cx+(ex-cx)*ee,cy+(ey-cy)*ee-Math.sin(qq*Math.PI)*110,1.5-k*.2,t,.5-k*.08,'feu')}drawOrbPx(cx+(ex-cx)*e,cy+(ey-cy)*e-Math.sin(q*Math.PI)*110,1.8,t,1,'feu')}
  else{const m=G.team[F0.ci];if(m&&!m.ko){const me=G.act===F0.ci;drawOrbPx((me?P.x:m.fx)+Math.cos(t*2.6)*20,(me?P.y:m.fy)-6+Math.sin(t*2.6)*9,1.2,t,1,'feu')}}return}
 if(F0&&!F0.hit){F0.hit=1;const[ex,ey]=lavaWorld(...ou);atkSnd('thud');atkSnd('rumble',null,null,1.4);G.shake=Math.max(G.shake||0,.4);burst(ex,ey,'#ff8a2a',26,200);burst(ex,ey,'#ffd060',12,140);burst(ex,ey,'#4a3a30',14,120);
  setTimeout(()=>{if(G.leg&&G.leg.st==='porte')msg('La roche fond… un passage s\'ouvre dans le mur !')},900)}
 if(F0&&F0.hit&&!F0.op&&open>=1){F0.op=1;atkSnd('souffle');G.shake=Math.max(G.shake||0,.25);G.lavaFx=null}
 /* la roche rougit puis fond en partant de l'orbe : une arche de lave (montants et cintre sur le mur), rien au sol */
 ctx.save();const R0=mulberry(31),glow=.5+.5*Math.sin(t*2.2),E=2.6;
 {const[gx,gy]=lavaWorld(0,-2),rad=70+50*melt;const g=ctx.createRadialGradient(gx,gy,4,gx,gy,rad);g.addColorStop(0,`rgba(255,110,30,${(.18+.22*open)*melt*(.85+.15*glow)})`);g.addColorStop(1,'rgba(255,110,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(gx,gy,rad,0,7);ctx.fill()}
 if(melt>0)for(let v=0;v<23;v++)for(let uu=-21;uu<=20;uu++){const j=R0(),n=.5+.5*Math.sin(uu*1.9+v*2.7+j*2),X=Math.abs(uu+.5)*LP,Y=(v+.5)*LP;
  const fo=Math.pow(X/(54+n*5),E)+Math.pow(Y/(60+n*5),E),fi=Math.pow(X/(37+n*4),E)+Math.pow(Y/(43+n*4),E);if(fo>1.25)continue;
  const dd=Math.hypot(uu,(v-ou[1])*1.1)/29;if(melt<dd)continue;const fade=Math.min(1,(melt-dd)*5),hole=fi<1;
  if(fo>1){if(j<.45){ctx.globalAlpha=fade*.75;lavaCell(uu,v,'#3a1a10')}continue}
  if(hole&&open>0&&open>=X/42*.95){ctx.globalAlpha=1;lavaCell(uu,v,Y<12?'#4a1208':Y<24?'#260806':Y<36?'#140404':'#080202');continue}
  /* la lave coule du sommet vers les pieds ; croûte sombre au bord extérieur */
  const fl=.5+.5*Math.sin(t*3.4+Math.atan2(v,Math.abs(uu)+.1)*9+j*3),crust=!hole&&(fo>.86?j<.5:j<.1),k=Math.min(4,Math.floor(1+fl*2.3+(fo>.8?-.5:.5)+(hole?.6:0)));
  ctx.globalAlpha=fade;lavaCell(uu,v,crust?'#2a1410':LAVAC[Math.max(1,k)])}
 ctx.globalAlpha=1;
 /* gouttes de lave qui tombent du cintre */
 if(open>=1)for(let k=0;k<4;k++){const q=(t*.7+k*.27)%1,uu=[-7,-2,4,8][k],L=G.leg;if(L.dx){const[ex,ey]=lavaWorld(-9,4+k*2);ctx.fillStyle=k%2?'#ffd060':'#ff8a2a';ctx.globalAlpha=1-q*.6;ctx.fillRect(Math.round(ex/LP)*LP,Math.round((ey+q*48)/LP)*LP,LP,LP*2)}else if(L.dy<0){ctx.globalAlpha=1-q*.6;const v=Math.round(13*(1-q));lavaCell(uu,v,k%2?'#ffd060':'#ff8a2a');lavaCell(uu,v+1,'#e8501a')}}
 ctx.globalAlpha=1;
 /* une langue de lave coule dans la salle au pied du passage */
 if(open>0){const R1=mulberry(77);for(let v=-1;v>=-5;v--){const w=Math.round((OU+3)*(1+v*.16)*Math.min(1,open*1.4));for(let uu=-w;uu<=w;uu++){if(R1()<.25*(-v)/5)continue;const lv=.5+.5*Math.sin(t*2.6+uu*.9-v*1.3);ctx.globalAlpha=Math.min(1,open*2)*(1+v*.12);lavaCell(uu,v,LAVAC[Math.min(4,1+Math.floor(lv*2.6))])}}
  ctx.globalAlpha=1;const L2=G.leg,dxv=L2.dx||0,dyv=L2.dy||(dxv?0:-1);for(let k=0;k<9;k++){const s=(t*.55+k*.31)%1,uu=Math.round(((k*7)%(2*OU+1))-OU),[ex,ey]=lavaWorld(uu,-2);
   ctx.fillStyle=k%3?'#ffd060':'#ff8a2a';ctx.globalAlpha=(1-s)*.9;ctx.fillRect(Math.round((ex-dxv*s*26+Math.sin(k*3+t*2)*5)/LP)*LP,Math.round((ey-dyv*s*26-s*30)/LP)*LP,LP,LP)}ctx.globalAlpha=1}
 /* l'orbe incrusté dans la roche */
 if(u0>=LAVA_T.fly){const[ex,ey]=lavaWorld(...ou);drawOrbPx(ex,ey,1.4+.1*Math.sin(t*4),t,1,'feu')}
 if(open>=1&&L.st==='porte'){const[x,y]=lavaDoorPt();if(dist(P.x,P.y,x,y)<170){ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.fillStyle='#ffd8a0';ctx.font=F(12,700);ctx.textAlign='center';
  const L2=G.leg,tx=x-(L2.dx||0)*70,ty=y-(L2.dy||(L2.dx?0:-1))*60+(L2.dx?-46:0);ctx.fillText('Entrer dans le passage',tx,ty);ctx.globalAlpha=1}}
 ctx.restore()}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawLavaDoor(t)}catch(e){logErr('lave',e)}}}
/* à la reprise, la porte déjà ouverte reste ouverte */
{const o=newGame;newGame=function(id,snap){o(id,snap);const L=G.leg;if(L&&L.k==='oumoark'&&L.st==='porte'){if(!L.tk||!G.rooms[L.tk])L.st='passe';else L.t0=performance.now()-LAVA_T.open*1000-100}}}
