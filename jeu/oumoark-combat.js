/* Capture Donjon — jeu/oumoark-combat.js */
/* ================= combat contre Oumoark (quête d'Oumoark, étape 4) =================
   Salle 'legende' du Cœur du Volcan : un lac de lave entouré d'un anneau de basalte. État dans G.oumF (non sauvegardé).
   · Prélude (3,2 s) : la musique se fige, la lave entre en éruption, puis sa musique rock démarre.
   · Apparition (3,8 s) : il sort du lac de lave, déploie ses ailes de feu, puis l'écran ALERTE.
   · Vie 1 : il plane au-dessus du lac. Rayons de soleil en spirale · charge annoncée par une ligne rouge, qui laisse
     une traînée de feu · cône de flammes de ses ailes (annoncé).
   · Renaissance : à 0 PV, il retombe en cendres ; 3 braises filent vers les coins puis reviennent lentement.
     Les toucher les éteint ; chaque braise qui revient lui rend 1/3 de ses PV (au moins 10 % s'il n'en revient aucune).
   · Vie 2 : plus rapide, + rayon solaire tournant (annoncé par une ligne rouge) + pluie de braises.
   · Assommé : règles communes des légendaires (3 essais, sans limite de temps). Un geyser jaillit à chaque secousse.
     Capturé : la lave du lac refroidit. Raté 3 fois : il s'envole.
   · Fin : une plume de feu descend et devient la Clé de braise (clé du boss de la couche 5 qu'on n'a pas croisé),
     plus 3 Super Bonbons s'il s'est échappé ; puis l'escalier s'ouvre.
   · Chromatique : comme Pétaix (jamais à la première rencontre ; 1/16 à 1/4 selon les salles vidées sans être touché ;
     Prisme ×2 ; tirage secret à la création de la couche).
   · Reprise : combat quitté → il recommence depuis la salle de soin ; capture quittée → ratée. */
const OUM_PRE=3.2,OUM_INTRO=3.8,OP=3;
const OUM_ID=()=>LEGQ.oumoark.id;
/* ---- tirage secret, salles vidées sans être touché ---- */
{const o=genVol;genVol=function(){o();if(G.leg){G.leg.roll=Math.random();G.leg.clean=0;G.leg.nC=Object.values(G.rooms).filter(r=>r.type==='combat').length}}}
{const o=clearRoom;clearRoom=function(r){const was=r.cleared;o(r);if(volOn()&&!was&&r.type==='combat'&&(G.bossHits||0)===G.leg.hits0)G.leg.clean=(G.leg.clean||0)+1}}
{const o=enter;enter=function(k,d){o(k,d);if(!volOn())return;G.leg.hits0=G.bossHits||0;const r=R();if(r.type==='legende'&&!r.cleared&&!(G.oumF&&G.oumF.r===r))oumStart(r)}}
function oumRoom(r){/* appelé par volcan.js à chaque image dans la salle */}
/* ---- démarrage ---- */
function oumStart(r){r.wild=null;r.cap=null;G.leg.fight='on';saveRun();G.oumF={r,ph:'intro',t0:performance.now(),life:1,cd:1.6,last:'',trail:[],rain:[],embers:[],erupt:[],rainT:2,hx:CX,hy:CY};G.noFire=true;atkSnd('rumble',null,null,1.6)}
function oumSpawn(){const F=G.oumF,r=F.r,caught=!!Store.caught[OUM_ID()];r.wsh=caught&&G.leg.roll<legShinyP();G.hint=false;spawnWild(r,OUM_ID());const w=r.wild;
 Object.assign(w,{leg:true,oum:true,x:CX,y:CY,tx:CX,ty:CY,r:30,cd:99,pers:'agressive'});w.max=w.hp=Math.round(w.max*1.5);r.timer=1e9;
 F.ph='fight';F.hx=CX;F.hy=CY;G.noFire=false;G.oumHits0=G.bossHits||0;r.encSeen=false;openEncounter(r,'capture')}
/* ---- vie 1 terminée : les cendres ; vie 2 terminée : assommé ---- */
{const o=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild,F=G.oumF;if(!(w&&w.oum&&F)){return o()}
 if(F.life===1&&F.ph==='fight'){oumAsh(F,r,w);return}
 if(!w.dazed){G.leg.fight='cap';saveRun();w.dazed=true;w.daze={t:Infinity,tries:0};w.hp=1;w.dash=0;w.flash=.3;oumClear(F);w.x=F.hx;w.y=F.hy;
  burst(w.x,w.y,'#fff3a0',26,180);txt(w.x,w.y-50,'Assommé !','#ffe066');G.shake=.25;msg(`${sp(w.id).name} est assommé : lance tes Cupules (3 essais) !`);return}
 oumEscape(r,w)}}
{const o=dazeEnd;dazeEnd=function(r,w,why){if(w&&w.oum){w.daze=null;oumEscape(r,w);return}o(r,w,why)}}
{const o=finishCap;finishCap=function(r){const w=r.wild,oum=!!(w&&w.oum),x=w?w.x:CX,y=w?w.y:CY;o(r);if(oum&&G.oumF){G.oumF.cool=performance.now();atkSnd('souffle');oumEnd(r,'capture',x,y)}}}
function oumClear(F){F.trail=[];F.rain=[];F.beam=null;F.dash=null;F.cone=null;F.spiral=null;G.eb=[];G.strikes=[]}
function oumAsh(F,r,w){F.life=2;F.ph='ash';F.ax=clamp(w.x,IX0+4*TS,IX1-4*TS);F.ay=clamp(w.y,IY0+2.5*TS,IY1-2.5*TS);w.hp=1;w.dazed=false;oumClear(F);F.back=0;F.out=0;F.ashT0=performance.now();
 const cs=[[IX0+TS*1.5,IY0+TS*1.5],[IX1-TS*1.5,IY0+TS*1.5],[IX0+TS*1.5,IY1-TS*1.5],[IX1-TS*1.5,IY1-TS*1.5]].sort(()=>Math.random()-.5).slice(0,3),hp=Math.max(4,monDmg(act())*3);
 F.embers=cs.map(([tx,ty],i)=>({x:F.ax,y:F.ay,sx:F.ax,sy:F.ay,tx,ty,st:'out',t:-.6-i*.12,hp,max:hp,fl:0}));
 burst(w.x,w.y,'#8a8280',30,200);burst(w.x,w.y,'#ff8a2a',20,160);cry(sp(w.id),false,.8);atkSnd('thud');G.shake=.3;w.x=-9999;w.y=-9999;
 msg(`${sp(w.id).name} retombe en cendres… Éteins les braises avant qu'elles ne reviennent !`)}
function oumEscape(r,w){const F=G.oumF;F.flee={t0:performance.now(),x:w.x,y:w.y,id:w.id,sh:w.sh};r.wild=null;r.cap=null;cry(sp(w.id),false,1.2);atkSnd('whoosh');burst(w.x,w.y,'#ff8a2a',30,220);
 msg(`${sp(w.id).name} s'envole par la cheminée du volcan…`);clearRoom(r);oumEnd(r,'fuite',w.x,w.y)}
function oumEnd(r,how,x,y){const F=G.oumF;if(!F.cool)F.cool=performance.now();G.leg.fight='done';G.leg.how=how;saveRun();F.ph='fin';F.how=how;oumClear(F);F.embers=[];G.noFire=false;
 setTimeout(()=>{if(R()!==r||!G.oumF)return;F.plume={t0:performance.now(),x:clamp(x,IX0+3*TS,IX1-3*TS),y:IY1-TS*2.6};atkSnd('rise')},how==='capture'?1600:900)}
function oumPlume(){const F=G.oumF,p=F.plume,r=F.r;if(p.done)return;p.done=true;const kid=(G.bossOrder||BOSS_IDS)[VOLF-1];
 burst(p.x,p.y,'#ff8a2a',26,180);burst(p.x,p.y,'#ffd060',14,120);atkSnd('souffle');
 if(kid&&!(G.keys||[]).includes(kid))gainKey(kid,p.x,p.y);G.leg.keyGot=true;setTimeout(()=>msg('La plume de feu devient la Clé de braise !'),400);
 if(F.how==='fuite'){for(let i=0;i<3;i++)addPick(r,p.x-40+i*40,p.y+40,'candy');setTimeout(()=>msg('… et laisse 3 Super Bonbons en souvenir de ton effort'),2000)}
 setTimeout(()=>{if(R()===r&&!G.trap){G.trap={k:G.cur,arm:1.4,x:CX,y:CY,side:1,t0:performance.now()};atkSnd('thud');msg('Un escalier s\'ouvre au milieu de la salle')}},2600);saveRun()}
/* ---- la boucle du combat ---- */
{const o=update;update=function(dt){const F=G.oumF,r=F&&F.r;if(!F||R()!==r){if(F)G.oumF=null;o(dt);return}const w=r.wild;
 if(w&&!w.daze&&!r.cap&&(F.ph==='fight'||F.ph==='ash'||F.ph==='reborn')){r.timer=1e9;w.cd=99;w.dash=0}
 o(dt);try{oumUpd(F,r,dt)}catch(e){logErr('oumoark',e)}}}
function oumErupt(x,y,big){(G.oumF.erupt).push({x,y,t0:performance.now(),big});atkSnd('souffle',x,y,big?1:.7);G.shake=Math.max(G.shake||0,big?.3:.15);burst(x,y,'#ff8a2a',big?20:12,big?200:150);burst(x,y,'#ffd060',8,120)}
function lakePt(){const a=Math.random()*6.283;return[CX+Math.cos(a)*rnd(60,(IX1-IX0)/2-4.6*TS),CY+Math.sin(a)*rnd(10,(IY1-IY0)/2-2.8*TS)]}
function oumUpd(F,r,dt){const now=performance.now(),w=r.wild,Q=LEGQ.oumoark;F.erupt=F.erupt.filter(e=>now-e.t0<1100);
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-OUM_PRE,pre=(k,f)=>{if(!F['p'+k]&&u0>=k){F['p'+k]=1;f()}},once=(k,f)=>{if(!F['s'+k]&&u>=k){F['s'+k]=1;f()}};
  if(u0<OUM_PRE){pre(.7,()=>oumErupt(CX-120,CY+10,true));pre(1.5,()=>oumErupt(CX+130,CY-20,true));pre(2.2,()=>{F.mus=true});[2.4,2.6,2.8,2.95,3.1].forEach(k=>pre(k,()=>{const[x,y]=lakePt();oumErupt(x,y,false)}));return}
  once(.2,()=>{atkSnd('rumble',null,null,1.8);atkSnd('bulle',CX,CY,1.2)});once(.9,()=>{oumErupt(CX,CY,true);cry(sp(OUM_ID()),false,1)});once(2.1,()=>{atkSnd('souffle');atkSnd('whoosh');G.shake=Math.max(G.shake||0,.3);burst(CX,CY-20,'#ff8a2a',30,240);burst(CX,CY-20,'#ffd060',16,180)});
  once(3.3,()=>cry(sp(OUM_ID()),false,1.25));if(u>=OUM_INTRO)oumSpawn();return}
 if(F.plume&&!F.plume.done&&(now-F.plume.t0)/1000>1.7)oumPlume();
 if(F.cool&&!F.solid&&now-F.cool>3000){F.solid=1;oumSolidify(r,true)}
 oumHaz(F,dt);
 if(F.ph==='ash'){if(w){w.x=-9999;w.y=-9999}oumEmbers(F,r,dt);return}
 if(F.ph==='reborn'){if(w){w.x=-9999;w.y=-9999}F.rb-=dt;if(F.rb<=0&&w){F.ph='fight';F.hx=F.ax;F.hy=F.ay;w.x=F.ax;w.y=F.ay;F.cd=1.2;burst(w.x,w.y,'#ffd060',30,240);burst(w.x,w.y,'#ff8a2a',24,200);cry(sp(w.id),false,1.3);G.shake=.35;
  msg(`${sp(w.id).name} renaît de ses cendres !`)}return}
 if(F.ph!=='fight'||!w)return;
 /* capture : effets des essais */
 const c=r.cap;if(c&&!F.capRef){F.capRef=c;F.capSh=0;oumErupt(c.x,c.y,false)}
 if(c&&c.sh>F.capSh){F.capSh=c.sh;const[x,y]=lakePt();oumErupt(x,y,true)}
 if(!c&&F.capRef){if(!F.capRef.ok){burst(w.x,w.y,'#ffd060',26,200);burst(w.x,w.y,'#ff8a2a',20,180);cry(sp(w.id),false,1.2);for(let k=0;k<3;k++){const[x,y]=lakePt();oumErupt(x,y,false)}}F.capRef=null}
 if(w.daze){w.x=F.hx;w.y=F.hy;return}
 const fast=F.life===1?1:1.4,t=now/1000,rx=(IX1-IX0)/2-4.2*TS,ry=(IY1-IY0)/2-2.6*TS;
 /* déplacement : il plane au-dessus du lac ; la charge l'en fait sortir */
 if(F.dash){const D=F.dash;D.t+=dt;if(D.st==='aim'){if(D.t>=.7){D.st='go';D.t=0;D.sx=F.hx;D.sy=F.hy;atkSnd('whoosh',D.x,D.y);atkSnd('souffle',D.x,D.y,.5)}}
  else if(D.st==='go'){const q=Math.min(1,D.t/.35);F.hx=D.sx+(D.x-D.sx)*q;F.hy=D.sy+(D.y-D.sy)*q;const L=F.trail[F.trail.length-1];if(!L||dist(L.x,L.y,F.hx,F.hy)>14)F.trail.push({x:F.hx,y:F.hy,t:2.6});
   if(dist(P.x,P.y,F.hx,F.hy)<w.r+P.r)hurt('feu',w.lvl,w);if(q>=1){D.st='back';D.t=0;burst(D.x,D.y,'#ff8a2a',14,140)}}
  else{const q=Math.min(1,D.t/.8);F.hx+=(CX-F.hx)*q*.1;F.hy+=(CY-F.hy)*q*.1;if(q>=1)F.dash=null}}
 else{const ax=CX+Math.sin(t*.8*fast)*rx,ay=CY+Math.sin(t*1.5*fast)*ry;F.hx+=(ax-F.hx)*Math.min(1,dt*2*fast);F.hy+=(ay-F.hy)*Math.min(1,dt*2*fast)}
 F.hx=clamp(F.hx,IX0+30,IX1-30);F.hy=clamp(F.hy,IY0+30,IY1-30);w.x=F.hx;w.y=F.hy;shotLv=w.lvl;
 /* attaques en cours */
 if(F.spiral){const S=F.spiral;S.t-=dt;S.acc+=dt;const n=F.life===1?2:3;while(S.acc>=.085){S.acc-=.085;for(let k=0;k<n;k++)eshot(w.x,w.y,S.a+k*6.283/n,200,'#fff6d0',false,'feu',6);S.a+=.3*S.dir}if(S.t<=0)F.spiral=null}
 if(F.cone){const C=F.cone;C.t+=dt;if(C.t>=.55&&C.n<2&&C.t>=.55+C.n*.28){C.n++;for(let i=0;i<7;i++)eshot(w.x,w.y,C.a+(i-3)*.15,300,'#ffffff',false,'feu',7);atkSnd('souffle',w.x,w.y,.6)}if(C.n>=2&&C.t>1.2)F.cone=null}
 if(F.beam){const B=F.beam;B.t+=dt;if(B.st==='aim'&&B.t>=1){B.st='on';B.t=0;atkSnd('breath',null,null,2.2)}
  if(B.st==='on'){B.a+=B.dir*1.7/2.2*dt;const dx=P.x-w.x,dy=P.y-w.y,along=dx*Math.cos(B.a)+dy*Math.sin(B.a),side=Math.abs(-dx*Math.sin(B.a)+dy*Math.cos(B.a));if(along>0&&side<18+P.r*.5)hurt(null,w.lvl,w);if(B.t>=2.2)F.beam=null}}
 /* nouvelle attaque */
 const busy=F.spiral||F.cone||F.beam||F.dash;F.cd-=dt*fast;
 if(F.cd<=0&&!busy){const pool=['spiral','dash','cone'].concat(F.life===2?['beam','beam']:[]).filter(k=>k!==F.last),k=pick(pool);F.last=k;const a=Math.atan2(P.y-w.y,P.x-w.x);
  if(k==='spiral'){F.spiral={t:F.life===1?2:2.4,acc:0,a:rnd(0,6.28),dir:pick([-1,1])};atkSnd('rise',w.x,w.y,.6)}
  if(k==='dash')F.dash={st:'aim',t:0,x:clamp(P.x,IX0+30,IX1-30),y:clamp(P.y,IY0+30,IY1-30)};
  if(k==='cone'){F.cone={t:0,a,n:0};atkSnd('breath',w.x,w.y,.5)}
  if(k==='beam'){const dir=pick([-1,1]);F.beam={st:'aim',t:0,a:a-dir*.85,dir}}
  F.cd=F.life===1?2.1:1.6}
 /* vie 2 : pluie de braises */
 if(F.life===2){F.rainT-=dt;if(F.rainT<=0){F.rainT=1.7;for(let k=0;k<3;k++){const near=k===0,x=near?clamp(P.x+rnd(-40,40),IX0+20,IX1-20):rnd(IX0+30,IX1-30),y=near?clamp(P.y+rnd(-30,30),IY0+20,IY1-20):rnd(IY0+30,IY1-30);F.rain.push({x,y,t:.9,d:.9})}}}}
/* traînées de feu et pluie de braises */
function oumHaz(F,dt){for(const q of F.trail){q.t-=dt;if(q.t>0&&G.mode==='play'&&dist(P.x,P.y,q.x,q.y)<16+P.r*.6)hurt(null,lvlRef()+2)}F.trail=F.trail.filter(q=>q.t>0);
 for(const q of F.rain){q.t-=dt;if(q.t<=0&&!q.hit){q.hit=true;burst(q.x,q.y,'#ff8a2a',12,140);burst(q.x,q.y,'#ffd060',6,100);atkSnd('thud',q.x,q.y);if(dist(P.x,P.y,q.x,q.y)<26+P.r*.5)hurt(null,lvlRef()+2)}}F.rain=F.rain.filter(q=>q.t>-.4)}
/* les braises : elles filent vers les coins, puis reviennent lentement vers les cendres */
function oumEmbers(F,r,dt){const now=performance.now();
 for(const e of F.embers){if(e.st==='dead'||e.st==='in')continue;e.t+=dt;e.fl=Math.max(0,e.fl-dt);
  if(e.st==='out'){const q=clamp(e.t/1,0,1),k=q*q*(3-2*q);e.x=e.sx+(e.tx-e.sx)*k;e.y=e.sy+(e.ty-e.sy)*k-Math.sin(q*Math.PI)*60;if(e.t>=1.5){e.st='back';e.t=0}}
  else if(e.st==='back'){const d=dist(e.x,e.y,F.ax,F.ay),sp0=30+e.t*2;if(d<10){e.st='in';F.back++;burst(F.ax,F.ay,'#ff8a2a',18,160);atkSnd('rise',F.ax,F.ay,.5);msg(`Une braise rejoint les cendres (${F.back}/3)`)}else{e.x+=(F.ax-e.x)/d*sp0*dt;e.y+=(F.ay-e.y)/d*sp0*dt}}
  if(e.st==='out'&&e.t<.2)continue;
  for(const b of G.pb){if(b.l<=0||dist(b.x,b.y,e.x,e.y)>14+(b.r||4))continue;e.hp-=b.dmg||1;e.fl=.12;if(!b.pierce)b.l=0;burst(b.x,b.y,'#ffd060',5,80);
   if(e.hp<=0){e.st='dead';F.out++;burst(e.x,e.y,'#8a8280',18,140);burst(e.x,e.y,'#ff8a2a',8,100);atkSnd('souffle',e.x,e.y,.4);msg(`Braise éteinte ! (${F.out}/3)`)}break}}
 if(F.embers.every(e=>e.st==='dead'||e.st==='in')&&!F.rb0){F.rb0=1;const w=r.wild;F.ph='reborn';F.rb=1.5;if(w)w.hp=Math.max(1,Math.round(w.max*Math.max(.1,F.back/3)));if(F.out===3)G.leg.cold=true;
  atkSnd('breath',F.ax,F.ay,1.4);if(F.out===3)msg('Les trois braises sont éteintes : sa flamme vacille…')}}
/* ---- reprise d'une partie quittée dans la salle d'Oumoark ---- */
function oumResume(){const L=G.leg;if(!L||!volOn()||!G.rooms)return;const lk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');if(!lk)return;const r=G.rooms[lk];
 if(L.fight==='on'){r.cleared=false;r.wild=null;r.cap=null;G.oumF=null;L.fight=null;const sk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='soin'),s0=G.rooms[sk];if(s0&&G.cur===lk)enter(sk,[s0.gx-r.gx,s0.gy-r.gy]);
  msg('Le combat contre Oumoark reprendra depuis le début');saveRun();return}
 const kid=(G.bossOrder||BOSS_IDS)[VOLF-1];
 if(L.fight==='cap'){L.fight='done';L.how='fuite';msg('Oumoark s\'est envolé par la cheminée du volcan pendant ton absence…')}
 if(L.fight==='done'){r.cleared=true;r.wild=null;r.cap=null;r.pick=r.pick||[];G.oumF=null;
  if(!L.keyGot){if(kid&&!(G.keys||[]).includes(kid))(G.keys=G.keys||[]).push(kid);L.keyGot=true;if(L.how==='fuite')for(let i=0;i<3;i++)r.pick.push({x:CX-40+i*40,y:IY1-TS*2,k:'candy',t0:performance.now()});setTimeout(()=>msg('La plume de feu est devenue la Clé de braise'),1200)}
  oumSolidify(r,false);G.trap={k:lk,arm:1.4,x:CX,y:CY,side:1,t0:0};saveRun()}}
{const o=newGame;newGame=function(id,snap){o(id,snap);if(snap)try{oumResume()}catch(e){logErr('oumResume',e)}}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&r.leg&&x&&x.leg)r.leg.cold=!!x.leg.cold;return r}}
{const o=packLeg;packLeg=function(){const p=o();if(p&&G.leg)p.cold=!!G.leg.cold;return p}}
/* ---- pas de Cupule pendant les cendres ---- */
{const o=legNoBall;legNoBall=function(){const F=G.oumF;if(F&&F.r===R()&&(F.ph==='ash'||F.ph==='reborn'||F.ph==='intro')){if(G.hintCd<=0){msg('Il n\'y a que des cendres… attends qu\'il renaisse !');G.hintCd=2}return true}return o()}}
/* ---- musique : rock énergique ---- */
TRK.oumoark={bpm:152,drum:'drive',lead:.2,arp:'std',bass:'drive',gain:.66,bars:[
 ['Em','E5 . E5 . G5 . A5 . B5 . . . A5 . G5 .'],['C','G5 . E5 . . . G5 . C6 . B5 . G5 . . .'],['D','A5 . F#5 . A5 . D6 . . . C6 . B5 . A5 .'],['B','B5 . . . D#6 . . . F#6 . . . - - - -'],
 ['Em','E6 . D6 . B5 . . . G5 . A5 . B5 . E6 .'],['C','E6 . D6 . C6 . G5 . . . E5 . G5 . . .'],['D','F#5 . A5 . D6 . F#6 . E6 . D6 . C6 . A5 .'],['B','B5 . . . F#5 . . . D#5 . . . - - - -']].map(([c,l])=>({c,t:l.split(' '),cm:null}))};
{const o=musicWant;musicWant=function(){const F=G.oumF;if(F&&G.rooms&&F.r===R()&&G.team){if(F.ph==='intro')return F.mus?'oumoark':null;if(F.ph!=='fin')return'oumoark'}return o()}}
/* ---- dessin ---- */
function fireCol(x,y,u,hmax,wd0){const p=OP,hgt=hmax*Math.min(1,u*4)*(u>.75?(1-u)*4:1);for(let yy=0;yy<hgt;yy+=p){const wd=Math.round((wd0+yy*.1+Math.sin(performance.now()/50+yy*.2)*3)/p)*p,v=yy/Math.max(1,hgt);for(let xx=-wd;xx<wd;xx+=p){const e=Math.abs(xx)/wd;ctx.fillStyle=e>.75?'#b8320e':e>.45?(v>.7?'#e8501a':'#ff8a2a'):(v<.5?'#fff0b0':'#ffd060');ctx.globalAlpha=1-v*.6;ctx.fillRect(Math.round(x/p)*p+xx,Math.round((y-yy)/p)*p,p,p)}}ctx.globalAlpha=1}
function fireWings(x,y,s,t,a){const p=OP;ctx.save();ctx.globalAlpha=a;for(const sd of[-1,1])for(let j=0;j<14;j++){const len=Math.round((24+j*3.2)*s/p),ang=-.2-j*.09;for(let k=6;k<len;k++){const xx=x+sd*Math.cos(ang)*k*p,yy=y-10+Math.sin(ang)*k*p*.8+Math.sin(t*10+j+k*.3)*2,v=k/len;ctx.fillStyle=v>.8?'#b8320e':v>.55?'#ff8a2a':'#ffd060';ctx.fillRect(Math.round(xx/p)*p,Math.round(yy/p)*p,p,p)}}ctx.restore()}
function drawEmber(e,t){const p=OP,x=Math.round(e.x/p)*p,y=Math.round(e.y/p)*p,pu=.5+.5*Math.sin(t*10+e.tx);
 ctx.fillStyle='rgba(20,4,2,.75)';ctx.beginPath();ctx.arc(x,y,19,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,240,200,${.5+.4*pu})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,19+pu*3,0,7);ctx.stroke();
 for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j*1.1);if(d>4.2)continue;ctx.fillStyle=e.fl>0?'#ffffff':d>3.4?'#3a0c06':d>2.5?'#e8501a':d>1.4?'#ffd060':'#ffffff';ctx.fillRect(x+i*p,y+j*p,p,p)}
 for(let k=0;k<4;k++){const u=(t*2+k/4)%1;ctx.globalAlpha=1-u;ctx.fillStyle=k%2?'#ffd060':'#fff6d0';ctx.fillRect(Math.round((x+Math.sin(t*5+k*2)*6)/p)*p,Math.round((y-16-u*18)/p)*p,p,p)}ctx.globalAlpha=1;
 const k=Math.ceil(e.hp/e.max*3);for(let i=0;i<3;i++){ctx.fillStyle='#1a0604';ctx.fillRect(x-11+i*8,y+23,7,5);ctx.fillStyle=i<k?'#ffd060':'#4a1a10';ctx.fillRect(x-10+i*8,y+24,5,3)}}
function drawAshPile(x,y,t,glow){const p=OP,R0=mulberry(9);ctx.fillStyle='rgba(20,6,4,.55)';ctx.beginPath();ctx.ellipse(x,y+2,40,12,0,0,7);ctx.fill();for(let j=0;j<9;j++)for(let i=-12+j;i<=12-j;i++){const n=R0();ctx.fillStyle=n<.12+glow*.2?(Math.sin(t*6+i+j)>0?'#ff8a2a':'#b8320e'):n<.5?'#5a5450':n<.8?'#6e6864':'#8a8480';ctx.fillRect(Math.round(x/p)*p+i*p,Math.round(y/p)*p-j*p,p,p)}
 const g=ctx.createRadialGradient(x,y-6,2,x,y-6,34);g.addColorStop(0,`rgba(255,110,30,${.15+.35*glow})`);g.addColorStop(1,'rgba(255,110,30,0)');ctx.fillStyle=g;ctx.fillRect(x-34,y-40,68,68)}
/* la lave du lac a refroidi : toute la salle devient praticable */
function oumSolidify(r,fx){if(!r.grid)return;let n=0;for(let i=0;i<r.grid.length;i++)if(r.grid[i]===2){r.grid[i]=0;n++}r.edge=null;connected(r);if(fx&&n){G.shake=Math.max(G.shake||0,.2);atkSnd('thud');burst(CX,CY,'#5a5450',24,180);msg('La lave a refroidi : tu peux marcher partout')}saveRun()}
function oumCool(r,a){const p=OP;ctx.save();ctx.globalAlpha=Math.min(1,a);for(let i=0;i<r.grid.length;i++){if(r.grid[i]!==2)continue;const x0=IX0+(i%COLS)*TS,y0=IY0+(i/COLS|0)*TS;for(let y=0;y<TS;y+=p*2)for(let x=0;x<TS;x+=p*2){const n=volNoise((x0+x)>>2,(y0+y)>>2,5);ctx.fillStyle=n<.08?'#8a2a10':n<.5?'#2a1a16':'#201412';ctx.fillRect(x0+x,y0+y,p*2,p*2)}}ctx.restore()}
/* au sol : traînées, ombres de la pluie, cendres, lac qui refroidit */
function oumFloorFx(r,t){const F=G.oumF;if(!F||F.r!==r)return;const now=performance.now(),p=OP;
 if(F.cool)oumCool(r,Math.min(1,(now-F.cool)/3000));else if(G.leg.fight==='done')oumCool(r,1);
 for(const q of F.trail){const a=Math.min(1,q.t/.6);ctx.globalAlpha=a;for(let k=0;k<4;k++){const ox=Math.sin(t*12+q.x+k*2)*5,oy=-((t*40+k*7+q.y)%14);ctx.fillStyle=k%2?'#ff8a2a':'#ffd060';ctx.fillRect(Math.round((q.x+ox)/p)*p,Math.round((q.y+oy)/p)*p,p*2,p*2)}ctx.fillStyle='rgba(30,10,4,.5)';ctx.fillRect(Math.round(q.x/p)*p-6,Math.round(q.y/p)*p+2,12,4)}ctx.globalAlpha=1;
 for(const q of F.rain){if(q.t<=0)continue;const k=1-q.t/q.d;ctx.fillStyle=`rgba(255,80,64,${.15+.3*k})`;ctx.beginPath();ctx.ellipse(q.x,q.y,26,13,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,80,64,${.5+.4*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x,q.y,26*(1-k*.5)+4,13*(1-k*.5)+2,0,0,7);ctx.stroke()}
 if(F.ph==='ash'||F.ph==='reborn'){drawAshPile(F.ax,F.ay+10,t,F.ph==='reborn'?1:F.back/3);for(const e of F.embers)if(e.st==='back'){ctx.strokeStyle='rgba(255,138,42,.25)';ctx.setLineDash([3,6]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(F.ax,F.ay);ctx.stroke();ctx.setLineDash([])}}
 if(F.dash&&F.dash.st==='aim'){const D=F.dash,q=D.t/.7;ctx.strokeStyle=`rgba(255,80,64,${.35+.5*q})`;ctx.lineWidth=3+3*q;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(F.hx,F.hy);ctx.lineTo(D.x,D.y);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.ellipse(D.x,D.y,30,14,0,0,7);ctx.stroke()}}
/* par-dessus : prélude, apparition, rayon, cône, braises, éruptions, plume, fuite */
function oumOverFx(t){const F=G.oumF,r=R();if(!F||F.r!==r)return;const now=performance.now(),ww=worldW(),wh=worldH(),w=r.wild;
 for(const e of F.erupt){const u=(now-e.t0)/1100;fireCol(e.x,e.y,u,e.big?190:120,e.big?14:9)}
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-OUM_PRE,dk=Math.min(1,u0/1)*(u>OUM_INTRO-.4?Math.max(0,(OUM_INTRO-u)/.4):1);ctx.fillStyle=`rgba(20,4,2,${.45*dk})`;ctx.fillRect(-200,0,ww+400,wh+200);
  if(u0<OUM_PRE)return;
  {const q=clamp(u/.9,0,1),rr=20+q*60;ctx.strokeStyle=`rgba(255,200,90,${.6*(1-q*.5)})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(CX,CY+20,rr,rr*.4,0,0,7);ctx.stroke();for(let k=0;k<10;k++){const an=k/10*6.28+u*2,ra=rr*(.6+.4*Math.sin(t*9+k));ctx.fillStyle=k%2?'#ffd060':'#ff8a2a';ctx.fillRect(Math.round((CX+Math.cos(an)*ra)/OP)*OP,Math.round((CY+20+Math.sin(an)*ra*.4)/OP)*OP,OP*2,OP*2)}}
  if(u>.9){const q=clamp((u-.9)/1.1,0,1),e=1-Math.pow(1-q,3),y=CY+30-e*50,surf=CY+22;ctx.save();ctx.beginPath();ctx.rect(-200,0,ww+400,surf);ctx.clip();drawMon(ctx,sp(OUM_ID()),CX,y,1.5*SPR_K,{lx:0,ly:1});ctx.restore();
   if(q<1)for(let k=0;k<6;k++){const an=k*1.05+u*3;ctx.fillStyle='#ffd060';ctx.fillRect(Math.round((CX+Math.cos(an)*28)/OP)*OP,Math.round((surf-Math.abs(Math.sin(t*8+k))*20)/OP)*OP,OP*2,OP*2)}}
  if(u>2.1)fireWings(CX,CY-20,1.5*Math.min(1,(u-2.1)/.5),t,Math.min(1,(u-2.1)/.3));
  if(u>2.1&&u<2.5){ctx.fillStyle=`rgba(255,230,160,${.5*(1-(u-2.1)/.4)})`;ctx.fillRect(-200,0,ww+400,wh+200)}
  if(u>2.6&&!F.msgd){F.msgd=1;msg('Oumoark · Légendaire')}return}
 if(F.ph==='fight'&&w&&!w.daze){fireWings(w.x,w.y,F.life===2?1.15:1,t,.85);
  if(F.beam){const B=F.beam,L=900,x2=w.x+Math.cos(B.a)*L,y2=w.y+Math.sin(B.a)*L;if(B.st==='aim'){ctx.strokeStyle=`rgba(255,64,48,${.4+.4*Math.sin(t*20)})`;ctx.lineWidth=2;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])}
   else{ctx.save();ctx.globalCompositeOperation='lighter';for(const[c,lw]of[['rgba(255,110,30,.35)',34],['rgba(255,200,90,.7)',16],['#fff6d0',6]]){ctx.strokeStyle=c;ctx.lineWidth=lw+Math.sin(t*30)*2;ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(x2,y2);ctx.stroke()}ctx.restore()}}
  if(F.cone&&F.cone.t<.55){const C=F.cone,q=C.t/.55;ctx.fillStyle=`rgba(255,64,48,${.12+.18*q})`;ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.arc(w.x,w.y,260,C.a-.5,C.a+.5);ctx.closePath();ctx.fill()}
  if(F.spiral){const g=ctx.createRadialGradient(w.x,w.y,4,w.x,w.y,60);g.addColorStop(0,'rgba(255,230,140,.4)');g.addColorStop(1,'rgba(255,230,140,0)');ctx.fillStyle=g;ctx.fillRect(w.x-60,w.y-60,120,120)}}
 if(F.ph==='ash')for(const e of F.embers)if(e.st==='out'||e.st==='back')drawEmber(e,t);
 if(F.ph==='reborn'){const q=1-F.rb/1.5;fireCol(F.ax,F.ay+10,Math.min(.74,q),200,16);if(q>.55){ctx.globalAlpha=Math.min(1,(q-.55)/.45);drawMon(ctx,sp(OUM_ID()),F.ax,F.ay,1.45*SPR_K*(.7+.3*q),{sh:w&&w.sh,lx:0,ly:1});ctx.globalAlpha=1}}
 for(const q of F.rain){if(q.t<=0)continue;const k=1-q.t/q.d,y=q.y-(1-k)*260;ctx.fillStyle='#ff8a2a';ctx.fillRect(Math.round(q.x/OP)*OP-3,Math.round(y/OP)*OP-3,OP*2,OP*2);ctx.fillStyle='#ffd060';ctx.fillRect(Math.round(q.x/OP)*OP-3,Math.round((y-9)/OP)*OP,OP,OP*2)}
 if(F.flee){const u=(now-F.flee.t0)/1000;if(u<1.2){const e=u/1.2;ctx.save();ctx.globalAlpha=1-e;drawMon(ctx,sp(F.flee.id),F.flee.x,F.flee.y-e*e*360,1.45*SPR_K*(1-e*.4),{sh:F.flee.sh,lx:0,ly:-1});fireWings(F.flee.x,F.flee.y-e*e*360,1,t,1-e);ctx.restore()}}
 if(F.plume&&!F.plume.done){const p=F.plume,u=(now-p.t0)/1000,q=Math.min(1,u/1.7),y=p.y-220*(1-q),x=p.x+Math.sin(u*5)*24*(1-q);drawFirePlume(x,y,Math.sin(u*4)*.6,t)}}
function drawFirePlume(x,y,rot,t){const p=OP;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const g=ctx.createRadialGradient(0,0,2,0,0,28);g.addColorStop(0,'rgba(255,150,40,.5)');g.addColorStop(1,'rgba(255,150,40,0)');ctx.fillStyle=g;ctx.fillRect(-28,-28,56,56);
 for(let j=-6;j<=6;j++){const wd=Math.round((6-Math.abs(j))*.6+1);for(let i=-wd;i<=wd;i++){ctx.fillStyle=i===0?'#fff0b0':Math.abs(i)===wd?'#b8320e':(i+j)%3===0?'#ffd060':'#ff8a2a';ctx.fillRect(i*p,j*p,p,p)}}ctx.fillStyle='#c8901a';ctx.fillRect(0,7*p,p,p*3);
 if(Math.sin(t*10)>.3){ctx.fillStyle='#ffd060';ctx.fillRect(3*p,-8*p,p,p);ctx.fillRect(-4*p,-5*p,p,p)}ctx.restore()}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);try{oumFloorFx(r,t)}catch(e){logErr('oumF',e)}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{oumOverFx(t)}catch(e){logErr('oumO',e)}}}
/* une fois capturé, le lac reste refroidi (même après une reprise) */
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);if(!G.oumF&&volOn()&&r.type==='legende'&&G.leg.fight==='done')try{oumCool(r,1)}catch(e){}}}
/* ---- mode test ---- */
TST_OUM.push(['Combat contre Oumoark',()=>{G.tstOum='combat';tstSay('Oumoark arrive en fermant ce menu')}]);
{const o=closeTest;closeTest=function(){const L=G.tstOum;if(L!=='combat'){o();return}G.tstOum=null;o();if(!volOn())tstVolcan();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');G.rooms[k].cleared=false;G.oumF=null;G.leg.fight=null;enter(k,[1,0]);saveRun()}}
