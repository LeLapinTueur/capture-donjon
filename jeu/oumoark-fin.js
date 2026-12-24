/* Capture Donjon — jeu/oumoark-fin.js */
/* ================= quête d'Oumoark, étape 5 : comptines, aide, Renaissance, succès =================
   · Dame Brume : 4 comptines (la 4e, sur le chromatique, seulement une fois Oumoark capturé) et son aide,
     la « Bénédiction des braises » : en couche 2, une créature Feu à capturer surgit dans la première salle de
     combat nettoyée (ce qui garde l'équipe toute Feu).
   · Renaissance (attaque unique d'Oumoark, passive) : une fois par couche, la créature qui la porte et tombe K.O.
     revient avec 1/3 de ses PV. Appuyer sur sa touche ne fait que le rappeler. Le succès « Maître du soleil » la
     débloque en CT pour les créatures Feu.
   · Succès : Porteur de braise (obtenir l'Orbe de feu) → breloque Cœur de braise · Maître du soleil (capturer
     Oumoark) → CT Renaissance · Cendres froides (éteindre les 3 braises de sa renaissance) → Tir des cendres ·
     Soleil irisé (capturer Oumoark chromatique) → breloque Plume solaire. Rien ne compte en mode test. */
BRUME_C.oumoark=['Au deuxième palier, un gardien te défie ; / l\'oiseau-soleil observe, et juge ta compagnie.',
 'Que seules des flammes marchent à tes côtés ; / un cœur d\'une autre couleur, et l\'éclat est brisé.',
 'Porte la braise vive jusqu\'au quatrième gardien ; / qu\'un cœur sans flamme te rejoigne, et elle ne vaut plus rien.',
 'Traverse la fournaise sans qu\'une flamme t\'effleure, / ses ailes brilleront d\'une étrange couleur.'];
/* ---- l'aide : une créature Feu en couche 2 ---- */
function aidFireSpecies(){const pool=DEX.filter(d=>!isMythe(d)&&hasT(d,'feu')&&EVO[d.id].stage===1&&['commun','peu'].includes(d.tier));return pick(pool.length?pool:DEX.filter(d=>!isMythe(d)&&hasT(d,'feu'))).id}
{const o=clearRoom;clearRoom=function(r){if(G.team&&G.aid==='oumoark'&&G.floor===LEGQ.oumoark.orbF&&!G.aidC&&r.type==='combat'&&!r.cleared&&!r.wild&&R()===r){G.aidC=true;spawnWild(r,aidFireSpecies());r.wild.x=CX;r.wild.y=CY;
  burst(CX,CY,'#ff8a2a',22,160);burst(CX,CY,'#ffd060',12,120);msg('La bénédiction des braises : une créature Feu surgit !');if(G.mode==='play')openEncounter(r,'wild');saveRun();return}o(r)}}
/* ---- Renaissance ---- */
AB.feu.push(['Renaissance','reborn',{},0,'Passive : une fois par couche, la créature qui tombe K.O. revient avec 1/3 de ses PV']);
const SIG_OUM='feu:'+(AB.feu.length-1);KIND.reborn='Passive';
const hasReborn=m=>!!(m&&m.ab&&m.ab.includes(SIG_OUM));
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i];if(id===SIG_OUM){if(G.mode==='play'&&G.hintCd<=0){msg(m.reborn===G.floor?'Renaissance déjà utilisée sur cette couche':'Renaissance veille : si cette créature tombe K.O., elle renaîtra (une fois par couche)');G.hintCd=2}return}o(i)}}
let REBORN_ON=null;
{const o=PS;PS=function(m){const p=o(m);if(REBORN_ON&&(m||act())===REBORN_ON){p.endure=true}return p}}
{const o=hurt;hurt=function(ty,lv,src){const m=act();if(!hasReborn(m)||m.reborn===G.floor||G.mode!=='play'){o(ty,lv,src);return}
 const e0=m.endured;m.endured=false;REBORN_ON=m;try{o(ty,lv,src)}finally{REBORN_ON=null}
 if(m.endured&&m.hp===1&&!m.ko){m.reborn=G.floor;m.hp=Math.max(1,Math.ceil(m.max/3));m.endured=e0;txt(P.x,P.y-58,'Renaissance !','#ffd060');burst(P.x,P.y,'#ff8a2a',26,200);burst(P.x,P.y,'#ffd060',14,150);try{atkSnd('rise');atkSnd('souffle')}catch(_){}P.inv=Math.max(P.inv,1.4);msg(`${sp(m.id).name} renaît de ses cendres avec ${m.hp} PV`)}
 else m.endured=e0||m.endured}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&Array.isArray(x.team))r.team.forEach((m,i)=>{const v=x.team[i]&&x.team[i].reborn;if(Number.isInteger(v)&&v>=1&&v<=9)m.reborn=v});return r}}
/* ---- récompenses ---- */
BRE.braise=['Cœur de braise','+30 % de dégâts quand il te reste la moitié de tes PV ou moins, et +8 % de cadence',{lowhp:1.3,rate:1.08},'#ff8a2a'];
BRE.solaire=['Plume solaire','Une fois par couche, survit à un coup fatal avec 1 PV, et +10 % de dégâts',{endure:1,dmg:1.1},'#ffd060'];
TIRX['T:sol:1']=['Tir des cendres','Tes tirs ondulent comme une fumée et explosent en cendres à l\'impact',{wave:1,boom:1}];
[{id:'oumorbe',n:'Porteur de braise',d:'Obtenir l\'Orbe de feu',u:{k:'bre',id:'braise'}},
 {id:'oumoark',n:'Maître du soleil',d:'Capturer Oumoark',u:{k:'ct',id:SIG_OUM}},
 {id:'oumcold',n:'Cendres froides',d:'Éteindre les trois braises de la renaissance d\'Oumoark',u:{k:'tir',id:'T:sol:1'}},
 {id:'oumch',n:'Soleil irisé',d:'Capturer Oumoark chromatique',u:{k:'bre',id:'solaire'}}].forEach(a=>{ACH.push(a);UNLOCK[a.u.k+':'+a.u.id]=a.id});
/* déclencheurs */
{const o=legBossWon;legBossWon=function(r,lh,tx,ty){const had=!!G.leg;o(r,lh,tx,ty);if(!had&&G.leg&&G.leg.k==='oumoark'&&G.leg.st==='orbe')ach('oumorbe')}}
{const o=oumEmbers;oumEmbers=function(F,r,dt){o(F,r,dt);if(F.out===3&&!F.coldA){F.coldA=1;ach('oumcold')}}}
{const o=finishCap;finishCap=function(r){const w=r.wild,oum=!!(w&&w.oum),sh=!!(w&&w.sh);o(r);if(!oum)return;ach('oumoark');if(sh)ach('oumch');
 const m=[...G.team,G.pending].filter(Boolean).reverse().find(m=>m.id===OUM_ID());if(m){m.ab=[SIG_OUM,...(m.ab||[]).filter(id=>id!==SIG_OUM)].slice(0,2);m.cds=[0,0];setTimeout(()=>msg(`${sp(m.id).name} connaît une attaque unique : Renaissance (passive)`),2600)}}}
/* ---- médailles et conseils ---- */
Object.assign(ACHV_ART,{
 oumorbe:(x,y,t)=>{ctx.save();ctx.translate(x,y);ctx.scale(2.6,2.6);drawOrbPx(0,0,1.7,t,1,'feu');ctx.restore()},
 oumoark:(x,y,t)=>drawMon(ctx,sp(146),x,y+26,1.3*SPR_K,{lx:Math.cos(t),ly:.3}),
 oumcold:(x,y,t)=>{const p=3;for(let k=0;k<3;k++){const a=-1.57+(k-1)*1.2,ex=x+Math.cos(a)*30,ey=y+8+Math.sin(a)*24;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=Math.hypot(i,j);if(d>3.2)continue;ctx.fillStyle=d>2.4?'#2a2422':d>1.3?'#5a5450':'#8a8480';ctx.fillRect(Math.round(ex/p)*p+i*p,Math.round(ey/p)*p+j*p,p,p)}
   for(let s=0;s<3;s++){const u=(t*.6+s/3+k*.2)%1;ctx.globalAlpha=(1-u)*.7;ctx.fillStyle='#b8b0ac';ctx.fillRect(Math.round((ex+Math.sin(t*2+s+k)*4)/p)*p,Math.round((ey-12-u*20)/p)*p,p*2,p)}ctx.globalAlpha=1}
  for(let j=0;j<5;j++)for(let i=-7+j;i<=7-j;i++){ctx.fillStyle=(i+j)%3?'#6e6864':'#5a5450';ctx.fillRect(Math.round(x/p)*p+i*p,Math.round((y+38)/p)*p-j*p,p,p)}},
 oumch:(x,y,t)=>{drawMon(ctx,sp(146),x,y+26,1.3*SPR_K,{sh:true,lx:Math.cos(t),ly:.3});const h=(t*90)%360;for(let k=0;k<4;k++){const a=t*2.4+k*1.57;ctx.fillStyle=`hsl(${(h+k*90)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*46),Math.round(y+Math.sin(a)*40),4,4)}}});
Object.assign(ACH_TIP,{
 oumorbe:'Un gardien observe ta compagnie au deuxième palier… Les comptines de Dame Brume en disent plus.',
 oumoark:'Oumoark, l\'oiseau-soleil, vit au cœur du volcan. Remplis sa condition, traverse sa couche, puis assomme-le deux fois avant de lancer tes Cupules.',
 oumcold:'Quand Oumoark retombe en cendres, trois braises s\'échappent puis reviennent : éteins-les toutes les trois par tes tirs avant qu\'elles ne le rejoignent.',
 oumch:'Une fois Oumoark capturé, il peut revenir chromatique : vide les salles de sa couche sans être touché pour augmenter tes chances.'});
/* ---- icônes des nouvelles breloques ---- */
{const o=charmIcon;charmIcon=function(k,r){const g=ctx;
 if(k==='braise'){g.save();const gr=g.createRadialGradient(0,r*.1,1,0,r*.1,r);gr.addColorStop(0,'#fff0b0');gr.addColorStop(.45,'#ff8a2a');gr.addColorStop(1,'#8a1e08');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,r*.9);g.bezierCurveTo(-r*1.1,r*.1,-r*.7,-r*.7,0,-r*.25);g.bezierCurveTo(r*.7,-r*.7,r*1.1,r*.1,0,r*.9);g.fill();
  g.fillStyle='#ffd060';g.beginPath();g.moveTo(-r*.1,-r*.35);g.quadraticCurveTo(-r*.3,-r*.8,0,-r*1);g.quadraticCurveTo(r*.05,-r*.65,r*.25,-r*.75);g.quadraticCurveTo(r*.2,-r*.45,r*.05,-r*.3);g.fill();g.restore();return}
 if(k==='solaire'){g.save();const gr=g.createLinearGradient(-r,r,r,-r);gr.addColorStop(0,'#e8501a');gr.addColorStop(.5,'#ffd060');gr.addColorStop(1,'#fff6d0');g.fillStyle=gr;
  g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(-r*.6,-r*.4,r*.75,-r*.9);g.quadraticCurveTo(r*.6,r*.3,-r*.7,r*.85);g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=r*.1;g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(0,0,r*.6,-r*.75);g.stroke();
  for(let i=0;i<6;i++){const a=i*1.047+.3;g.fillStyle='#ffd060';g.fillRect(r*.45+Math.cos(a)*r*.42-1,-r*.45+Math.sin(a)*r*.42-1,2.4,2.4)}g.restore();return}
 return o(k,r)}}
/* verrou des trois victoires (legOpen, brume.js) : aucun orbe tant qu'il est fermé ; une quête en cours continue */
{const o=legBossWon;legBossWon=function(r,lh,tx,ty){if(!G.leg&&!legOpen())return;o(r,lh,tx,ty)}}
