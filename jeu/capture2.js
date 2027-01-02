/* Capture Donjon — jeu/capture2.js */
/* ================= capture : épuisement, étourdissement, caractères =================
   Épuisée : sous 25 % de PV, la créature halète (gouttes de sueur), ralentit et attaque moins ; chance ×1,2.
   Étourdie : le coup qui devrait la mettre K.O. la laisse à 1 PV, étourdie (étoiles, elle ne bouge plus,
   les tirs ne lui font plus rien, le chrono de fuite s'arrête). On a 3 essais de Cupule (chance ×1,5), sans
   limite de temps. Si elle se libère, elle reste étourdie (pas d'enragement). Après 3 essais ratés, ou si l'on
   n'a plus aucune Cupule (jeu/croo-monde.js), elle s'évanouit : capture ratée. Les portes s'ouvrent dès qu'il
   n'y a plus d'ennemi : partir, c'est renoncer.
   Caractères (fixés à la création de la couche pour les salles de capture) :
   Calme (comportement de base) · Fuyarde (garde ses distances, file quand on approche, attaque peu) ·
   Agressive (fonce sur toi, charge, puis s'essouffle un instant) · Timide (se cache en devenant presque
   invisible et change de place ; un tir la débusque) · Grégaire (appelle 2 alliés au début et à mi-vie).
   Battre un accompagnant pendant une capture rend 15 s au chrono (demandé par l'auteur). */
const PERS={calme:{n:'Calme',c:'#b3a6c6',d:'se promène tranquillement'},fuyarde:{n:'Fuyarde',c:'#9be7ff',d:'garde ses distances et file quand tu approches'},
 agressive:{n:'Agressive',c:'#ff8a6a',d:'fonce sur toi, puis s\'essouffle'},timide:{n:'Timide',c:'#c8a8ff',d:'se cache et change de place'},gregaire:{n:'Grégaire',c:'#7ad15a',d:'appelle des alliés (+15 s chacun)'}};
const DAZE_TRIES=3;
function rollPers(d){const R0=Math.random();if(isMythe(d))return R0<.5?'agressive':'calme';return R0<.24?'calme':R0<.43?'fuyarde':R0<.62?'agressive':R0<.81?'timide':'gregaire'}
function persOf(w){return PERS[w&&w.pers]||PERS.calme}

/* caractère fixé à la création de la couche (anti-rechargement), sinon tiré à l'apparition */
{const oGen=genFloor;genFloor=function(...a){const res=oGen.apply(this,a);for(const r of Object.values(G.rooms||{}))if(r.type==='capture'&&!r.wpers)r.wpers=rollPers(r.wid?sp(r.wid):null);return res}}
{const oS=spawnWild;spawnWild=function(r,fid){oS(r,fid);const w=r.wild;if(w&&!w.pers){w.pers=(r.type==='capture'&&r.wpers)||rollPers(sp(w.id));w.allyN=0}}}

/* ---------- étourdissement ---------- */
{const oF=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild;if(w&&!w.dazed){w.dazed=true;w.daze={t:Infinity,tries:0};w.hp=1;w.dash=0;w.flash=.25;w.hide=0;burst(w.x,w.y,'#fff3a0',18,140);txt(w.x,w.y-46,'Étourdie !','#ffe066');G.shake=.15;
  msg(`${sp(w.id).name} est étourdie : 3 essais de Cupule, prends ton temps`);if(dazeOut(r,true))txt(P.x,P.y-40,'Portes ouvertes','#7af0e0');if(!w.leg&&!w.lup&&!w.croo)setTimeout(()=>{if(G.team&&R()===r&&r.wild===w&&w.daze)msg((r.enemies||[]).some(e=>e.hp>0)?'Tu n\'en veux pas ? Bats ses alliés, puis pars par une porte':'Tu n\'en veux pas ? Les portes sont ouvertes, tu peux partir')},1200);try{atkSnd('blip',w.x,w.y)}catch(_){}return}
 if(w)w.daze=null;return oF()}}
function dazeEnd(r,w,why){w.daze=null;msg(why==='tries'?`${sp(w.id).name} s'est libérée 3 fois et s'évanouit : capture ratée`:why==='left'?`${sp(w.id).name} s'évanouit derrière toi…`:`${sp(w.id).name} s'évanouit avant d'être capturée…`);
 /* oF : on passe par la version d'origine en marquant qu'elle a déjà été étourdie */w.dazed=true;wildFaint()}
{const oH=hit;hit=function(t,b,wild){if(wild&&t.daze){if(!(t.sht>0)){txt(t.x,t.y-40,'Étourdie','#ffe066');t.sht=1.2}return}return oH(t,b,wild)}}
{const oC=chance;chance=function(w,k){let c=oC(w,k);if(w.daze)c*=1.5;else if(w.hp/w.max<.25)c*=1.2;return Math.min(1,c)}}
function wildDazeUpd(r,w,dt){w.flash=Math.max(0,w.flash-dt)}
/* étourdie et plus d'ennemi : on peut sortir (pas face à un légendaire ni à Croo) */
function dazeOut(r,look){const w=r&&r.wild;if(!w||!w.daze||w.leg||w.lup||w.croo||r.cleared||(r.enemies||[]).some(e=>e.hp>0)||(!look&&(r.cap||(G.proj&&G.proj.length))))return false;if(!G.dzO||G.dzO.r!==r)G.dzO={r,t:performance.now()};return true}
{const o=enter;enter=function(k,d){const r=G.rooms&&G.cur!==k&&G.rooms[G.cur];if(r&&dazeOut(r,true)){r.cap=null;dazeEnd(r,r.wild,'left')}o(k,d)}}
/* une Cupule ratée pendant l'étourdissement : elle reste étourdie, un essai de moins */
function dazeBreak(r,w,c){w.daze.tries++;burst(c.x,c.y,'#fff',14);const left=DAZE_TRIES-w.daze.tries;if(left<=0){dazeEnd(r,w,'tries');return}
 txt(w.x,w.y-46,`Encore ${left} essai${left>1?'s':''}`,'#ffe066');msg(`Elle s'est libérée après ${c.sh} secousse${c.sh>1?'s':''}, mais reste étourdie`)}

/* ---------- caractères : comportement ---------- */
function wildPersonality(r,w,dt,f){const pe=w.pers||'calme',dP=dist(w.x,w.y,P.x,P.y);w.pt=(w.pt||0)-dt;
 if(pe==='fuyarde'){if(w.tt<=0||dist(w.x,w.y,w.tx,w.ty)<10){let best=null,bd=-1;for(let k=0;k<8;k++){const c=freeCell(r),d=dist(c[0],c[1],P.x,P.y);if(d>bd){bd=d;best=c}}[w.tx,w.ty]=best;w.tt=1.6}
  if(dP<120&&w.pt<=0&&w.dash<=0){const a=Math.atan2(w.y-P.y,w.x-P.x)+rnd(-.5,.5);w.dvx=Math.cos(a)*270;w.dvy=Math.sin(a)*270;w.dash=.28;w.pt=2.2;txt(w.x,w.y-40,'!','#9be7ff')}
  return{spd:1.15,atk:.65}}
 if(pe==='agressive'){if(w.tired>0){w.tired-=dt;w.tx=w.x;w.ty=w.y;return{spd:0,atk:0}}
  w.tx=P.x;w.ty=P.y;w.tt=.5;if(w.pt<=0&&dP<260&&w.dash<=0){const a=Math.atan2(P.y-w.y,P.x-w.x);w.dvx=Math.cos(a)*330;w.dvy=Math.sin(a)*330;w.dash=.38;w.pt=4;w.chg=1}
  if(w.chg&&w.dash<=0){w.chg=0;w.tired=1.2;txt(w.x,w.y-40,'Essoufflée','#ff8a6a')}
  return{spd:1.2,atk:1.3}}
 if(pe==='timide'){if(w.hide>0){w.hide-=dt;if(w.hide<=0)txt(w.x,w.y-40,'…','#c8a8ff')}
  else if(w.pt<=0){w.pt=rnd(4,6);w.hide=2.5;burst(w.x,w.y,'#c8a8ff',10,80);const c=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>150);w.x=c[0];w.y=c[1];w.tx=w.x;w.ty=w.y}
  return{spd:w.hide>0?.5:1,atk:w.hide>0?.3:1}}
 if(pe==='gregaire'){if(!w.allyN||(w.allyN===1&&w.hp/w.max<.5)){w.allyN=(w.allyN||0)+1;for(let k=0;k<2&&(G.floor>1||r.enemies.filter(e=>e.hp>0).length<2);k++){const c=freeCell(r,(x,y)=>dist(x,y,w.x,w.y)<160&&dist(x,y,P.x,P.y)>120),m=mkMonEnemy(enemySpecies(),c[0],c[1],Math.max(1,w.lvl-2),false);m.ally=true;r.enemies.push(m);burst(c[0],c[1],'#7ad15a',12,90)}
   txt(w.x,w.y-44,'Appelle à l\'aide !','#7ad15a');msg(`${sp(w.id).name} appelle des alliés à l'aide !`)}return{spd:1,atk:1}}
 return{spd:1,atk:1}}
/* un tir débusque une créature timide */
{const oH2=hit;hit=function(t,b,wild){if(wild&&t.hide>0){t.hide=0;txt(t.x,t.y-44,'Trouvée !','#c8a8ff');burst(t.x,t.y,'#c8a8ff',10,90)}return oH2(t,b,wild)}}

/* ---------- dessin : sueur, étoiles, essais, discrétion ---------- */
function wildFx(w,t){if(w.daze){const D=w.daze,n=5;for(let k=0;k<n;k++){const a=t*3.2+k*Math.PI*2/n,x=w.x+Math.cos(a)*24,y=w.y-36+Math.sin(a)*7,fr=Math.sin(a)>0;ctx.fillStyle=fr?'#ffe066':'#c8a040';ctx.fillRect(Math.round(x/3)*3-3,Math.round(y/3)*3,9,3);ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3-3,3,9)}
  /* essais restants */
  const cx=w.x,cy=w.y+18;
  for(let k=0;k<DAZE_TRIES;k++){const on=k>=D.tries,x=cx-15+k*15;ctx.fillStyle='#0b0810';ctx.fillRect(x-6,cy+18,12,9);ctx.fillStyle=on?'#e94444':'#3a3048';ctx.fillRect(x-3,cy+21,6,3)}
  ctx.font=F(11,700);ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#0b0810';ctx.strokeText('ÉTOURDIE',w.x,w.y-54);ctx.fillStyle='#ffe066';ctx.fillText('ÉTOURDIE',w.x,w.y-54);return}
 if(w.hp/w.max<.25){for(let k=0;k<2;k++){const ph=(t*1.4+k*.5)%1,x=w.x+(k?16:-16)+(k?1:-1)*ph*6,y=w.y-24+ph*14;ctx.globalAlpha=1-ph;ctx.fillStyle='#9be7ff';ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,6);ctx.fillStyle='#e8f8ff';ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)}ctx.globalAlpha=1}
 if(w.tired>0){ctx.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<3;k++){const ph=(t*2+k/3)%1;ctx.globalAlpha=1-ph;ctx.fillRect(Math.round((w.x+20+ph*10)/3)*3,Math.round((w.y-10-ph*12)/3)*3,3,3)}ctx.globalAlpha=1}}
/* accompagnant vaincu : 15 s de plus pour capturer. Rien pour les légendaires ni une créature étourdie : leur temps n'est pas compté */
const CAP_BONUS=15;
{const o=killEnemy;killEnemy=function(e){const r=R(),w=r&&r.wild,was=!e||e.dead;o(e);if(was||!e.dead||!w||r.wild!==w||w.daze||w.leg||w.lup||w.croo||!(r.timer>0&&r.timer<1e6))return;
 r.timer+=CAP_BONUS;G.capBon=performance.now();txt(e.x,e.y-e.r-26,`+${CAP_BONUS} s`,'#7af0e0');sfx('level')}}
