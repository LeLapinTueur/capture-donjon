/* Capture Donjon — jeu/lupior-combat.js */
/* ================= combat contre Lupior (quête de Lupior, étape 3) =================
   Salle 'legende' du Projet L, en un contre un. État dans G.lupF (non sauvegardé), avancé par le temps de jeu (dt).
   · Réveil (9 s) : ses yeux s'ouvrent, les néons éclatent un par un, le verre se fissure puis explose, silence, il flotte et
     te regarde, écran ALERTE.
   · Phase 1 (100–60 %), il observe : sphères psychiques en orbite puis lancées une à une · téléportation (annoncée) suivie
     d'un cercle de tirs · onde annoncée qui renvoie tes tirs, puis souffle autour de lui (s'éloigner).
   · Phase 2 (60–25 %), il copie : la forme de ta créature en violet, tes tirs avec leurs améliorations, tes deux capacités
     (annoncées) ; il se place en miroir de toi dans la salle.
   · Phase 3 (< 25 %), la corruption : attaques rapides et désordonnées, lasers, failles dans le sol.
   · À 0 PV la corruption s'échappe de lui : règles communes (3 essais, sans limite de temps), il ne se débat plus.
   · Ses PV suivent la force de ta créature (c'est un « égal »), à la puissance .75 : une créature forte reste avantagée.
     Réglés pour un combat de 2 à 3 minutes. Une phase ne peut pas être sautée.
   · Sauvegarde : G.lab.fight = 'on' (on recommence depuis la salle de soin) ou 'cap' (quitter pendant la capture : il se
     rendort). Chromatique : comme les autres légendaires, plus de chances avec des salles du labo nettoyées sans une plaie. */
const LUPID=150,LUI=9,LU2=.6,LU3=.25;
/* le type de ses tirs : Psy, sauf contre une créature qui y est insensible */
const lupTy=()=>{const d=sp(act().id);return['psy','normal','combat','vol'].find(t=>effOn(t,d)>0)||null};
/* dégâts par seconde de la créature (tir de base, tous les tirs touchent) : sert à régler ses PV */
function lupDps(){const m=act(),ps=PS(m),s=mst(m),n=(s.shot==='spread'?3:1)*(s.shot==='duo'||s.shot==='twin'?2:1);return monDmg(m)*(n*(ps.tm.twin?1.4:1)+ps.extra*.5)*(1+ps.crit)*effOn(sp(m.id).type,sp(LUPID))/s.rate}
const LUP_HP=215;function lupHp(){return Math.round(LUP_HP*Math.pow(Math.max(2,lupDps()),.75)*({easy:.85,facile:.85,hard:1.1,difficile:1.1}[G.diff]||1))}
function lupShinyP(){const L=G.lab,f=clamp((L.clean||0)/4,0,1),pr=G.team.some(m=>m.held==='prisme')?2:1;return Math.min(1,(1/16+(1/4-1/16)*f)*pr)}
/* ---- démarrage ---- */
function lupRoom(r,dt){let F=G.lupF;if(r.cleared&&!F)return;if(!F||F.r!==r){F=G.lupF={r,ph:'intro',t:0,neon:0,crack:0,cd:1.4,last:'',hx:CX,hy:CY-30,al:1,orbs:[],fx:[],rifts:[],T:0};r.wild=null;r.cap=null;if(G.lab)G.lab.fight='on';saveRun();G.noFire=true}lupUpd(F,r,dt)}
function lupSpawn(F){const r=F.r;r.wsh=!!Store.caught[LUPID]&&(G.lab.roll||0)<lupShinyP();G.hint=false;spawnWild(r,LUPID);const w=r.wild;Object.assign(w,{lup:true,x:F.hx,y:F.hy,r:28,cd:99});w.pers=null;w.max=w.hp=lupHp();r.timer=1e9;F.ph='fight';F.mus=1;G.noFire=false;G.lupHits0=G.bossHits||0;r.encSeen=false;openEncounter(r,'capture')}
const lupPh=(F,w)=>F.p3?3:F.p2?2:1;
/* ---- assommé, capturé, rendormi ---- */
{const o=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild,F=G.lupF;if(!(w&&w.lup&&F))return o();
 if(!F.p3){w.hp=Math.max(1,w.max*(F.p2?LU3:LU2)-.01);return}
 if(!w.dazed){if(G.lab)G.lab.fight='cap';w.dazed=true;w.daze={t:Infinity,tries:0};w.hp=1;w.dash=0;w.flash=.3;lupClear(F);F.free=F.T;F.al=1;for(let k=0;k<4;k++)burst(w.x,w.y,k%2?'#1a0a2a':'#8a2ad0',26,120+k*70);G.shake=.45;atkSnd('breath',null,null,1.4);atkSnd('ring');saveRun();
  msg('La corruption s\'échappe de lui !');setTimeout(()=>{if(G.lupF===F&&G.mode==='play')msg('Lupior ne se débat plus : lance tes Cupules (3 essais)')},1500);return}
 lupSleep(r,w)}}
{const o=dazeEnd;dazeEnd=function(r,w,why){if(w&&w.lup){w.daze=null;lupSleep(r,w);return}o(r,w,why)}}
{const o=finishCap;finishCap=function(r){const w=r.wild,l=!!(w&&w.lup),x=w?w.x:CX,y=w?w.y:CY,sh=!!(w&&w.sh);o(r);if(l&&G.lupF)lupEnd('capture',x,y,sh)}}
{const o=legNoBall;legNoBall=function(){const r=R(),w=r&&r.wild,F=G.lupF;if(F&&F.r===r&&F.ph==='intro')return true;if(w&&w.lup&&!w.daze){if(G.hintCd<=0){msg('Impossible de le capturer : il faut d\'abord l\'assommer !');G.hintCd=2}burst(P.x,P.y-30,'#b79cff',8,80);return true}return o()}}
function lupClear(F){F.al=1;F.chain=0;F.orbs=[];F.fx=[];F.rifts=[];F.act=null;F.tp=null;F.wave=null;F.ab=null;F.rage=0;G.eb=[];G.rings=[];G.haz=[];G.strikes=[];F.r.lz=[]}
function lupSleep(r,w){const F=G.lupF;F.gone={x:w.x,y:w.y,id:w.id,sh:w.sh,T:F.T};r.wild=null;r.cap=null;cry(sp(LUPID),false,.7);atkSnd('warble');burst(w.x,w.y,'#d8ccff',30,200);clearRoom(r);lupEnd('fuite',w.x,w.y)}
function lupEnd(how,x,y,sh){const F=G.lupF;F.ph='fin';F.how=how;F.end=F.T;F.ex=x;F.ey=y;F.sh=sh;lupClear(F);if(G.lab){G.lab.fight='done';G.lab.how=how}saveRun();G.noFire=true;msg(how==='capture'?'Lupior t\'a reconnu comme son égal':'Lupior te regarde une dernière fois… et disparaît')}
/* ---- petites aides ---- */
const lupAim=w=>Math.atan2(P.y-w.y,P.x-w.x);
function lupShot(x,y,a,v,r,o){eshot(x,y,a,v,o&&o.c||'#c49bff',!!(o&&o.home),lupTy(),r||6);const b=G.eb[G.eb.length-1];if(o&&o.kind)b.kind=o.kind;if(o&&o.l)b.l=o.l;if(b.kind==='wave')b.t2=0;return b}
function lupHurt(){hurt(lupTy(),G.lupF.r.wild?G.lupF.r.wild.lvl:30,null)}
const segD=(px,py,x,y,a,L)=>{const c=Math.cos(a),s=Math.sin(a),u=clamp((px-x)*c+(py-y)*s,0,L);return Math.hypot(px-x-c*u,py-y-s*u)};
function lupTele(F,x,y){F.tp={t:0,x:clamp(x,IX0+50,IX1-50),y:clamp(y,IY0+60,IY1-50),d:.6};atkSnd('warble')}
/* ---- la boucle ---- */
function lupUpd(F,r,dt){F.T+=dt;F.t+=dt;const w=r.wild,once=(k,f)=>{if(!F['s'+k]&&F.t>=k){F['s'+k]=1;f()}};
 if(F.ph==='intro'){const d=dist(P.x,P.y,CX,CY),m=56+P.r;if(F.t<6&&d<m){const a=d>1?Math.atan2(P.y-CY,P.x-CX):Math.PI/2;P.x=CX+Math.cos(a)*m;P.y=CY+Math.sin(a)*m}G.noFire=true;G.pb=[];
  once(.8,()=>{F.eye=1;atkSnd('warble')});for(let k=0;k<neonXs().length;k++)once(1.9+k*.55,()=>{F.neon=k+1;const x=neonXs()[k]+36;burst(x,IY0-6,'#ffffff',18,190);burst(x,IY0,'#cbb8ff',10,120);atkSnd('tink');atkSnd('zap');G.shake=Math.max(G.shake||0,.1)});
  [[4,2],[4.7,4],[5.3,7]].forEach(([k,n])=>once(k,()=>{F.crack=n;atkSnd('tink');G.shake=Math.max(G.shake||0,.1+n*.02)}));
  once(6,()=>{F.boom=1;for(let k=0;k<5;k++)burst(CX+rnd(-40,40),CY-90+k*26,k%2?'#cbb8ff':'#ffffff',26,330);G.shake=.6;atkSnd('ring');atkSnd('thud');atkSnd('rumble',null,null,1.2);const a=Math.atan2(P.y-CY,P.x-CX);knock(P,Math.cos(a)*40,Math.sin(a)*40)});
  once(8,()=>cry(sp(LUPID),false,1.1));if(F.t>=LUI)lupSpawn(F);return}
 if(F.ph==='fin'){P.x=clamp(P.x,IX0+P.r,IX1-P.r);P.y=clamp(P.y,IY0+P.r,IY1-P.r);if(F.T-F.end>4.2)labOut(F.how==='capture'?'cap':'fuite');return}
 if(!w)return;w.cd=99;r.timer=1e9;w.dash=0;w.tt=9;w.tx=w.x;w.ty=w.y;
 if(w.daze||r.cap){F.hy+=(clamp(F.hy,IY0+80,IY1-60)-F.hy)*dt;w.x=F.hx;w.y=F.hy+Math.sin(F.T*1.6)*3;if(r.cap){r.cap.x=r.cap.x0??(r.cap.x0=r.cap.x)}return}
 shotLv=w.lvl;
 /* changements de phase : aucun ne peut être sauté */
 if(!F.p2&&w.hp<=w.max*LU2){w.hp=w.max*LU2-.01;F.p2=1;lupClear(F);F.morph=2.2;F.hits2=G.bossHits||0;w.shield=true;cry(sp(LUPID),false,1);atkSnd('warble');atkSnd('rise',null,null,1.6);msg('Lupior t\'observe… et prend la forme de ta créature !')}
 if(F.p2&&!F.p3&&!(F.morph>0)&&w.hp<=w.max*LU3){w.hp=w.max*LU3-.01;F.p3=1;F.pure2=(G.bossHits||0)===F.hits2;lupClear(F);F.morph=2.4;w.shield=true;cry(sp(LUPID),true,1.3);atkSnd('rumble',null,null,2.2);G.shake=.5;msg('La corruption le submerge ! Il ne contrôle plus rien !');if(F.pure2&&typeof lupMirrorWon==='function')lupMirrorWon()}
 if(F.morph>0){F.morph-=dt;F.hx+=(CX-F.hx)*Math.min(1,dt*3);F.hy+=(CY-20-F.hy)*Math.min(1,dt*3);w.x=F.hx;w.y=F.hy;if(Math.random()<dt*14)burst(w.x+rnd(-30,30),w.y+rnd(-30,30),F.p3?'#ff4060':'#b79cff',4,70);
  if(F.morph<=0){w.shield=false;F.cd=.8;F.ac=3.5;if(F.p3)r.lz=[{v:true,ph:0,off:0},{v:false,ph:.6,off:1.9}],r.lt=0}return}
 const ph=lupPh(F,w);lupEffects(F,r,w,dt,ph);
 /* téléportation : disparaît, réapparaît là où l'anneau l'annonce */
 if(F.tp){const T=F.tp;T.t+=dt;F.al=clamp(1-T.t/T.d,0,1);if(T.t>=T.d){burst(F.hx,F.hy,'#c49bff',14,130);F.hx=T.x;F.hy=T.y;F.al=1;F.tp=null;burst(F.hx,F.hy,'#ffffff',16,160);const n=ph===3?12:10,o0=lupAim({x:F.hx,y:F.hy});for(let i=0;i<n;i++)lupShot(F.hx,F.hy,o0+i*Math.PI*2/n,ph===3?200:170,6,{kind:'orb'});atkSnd('blip',F.hx,F.hy);if(F.chain>0){F.chain--;const a=rnd(0,6.28);lupTele(F,P.x+Math.cos(a)*170,P.y+Math.sin(a)*130);F.tp.d=.45}}}
 else if(!F.wave&&!(F.ab&&F.ab.hold))lupMove(F,w,dt,ph);
 F.hx=clamp(F.hx,IX0+34,IX1-34);F.hy=clamp(F.hy,IY0+44,IY1-34);w.x=F.hx;w.y=F.hy;
 F.cd-=dt;
 if(ph===2)lupCopy(F,r,w,dt);
 if(F.cd>0||F.tp||F.wave||F.orbs.length||F.ab||ph===2)return;
 const pool=(ph===1?['orbs','orbs','tp','wave']:['spiral','rift','rift','tp3','orbs','wave']).filter(k=>k!==F.last),k=window.ATK_FORCE||pick(pool);F.last=k;F.cd=ph===3?1.15:1.9;
 if(k==='orbs'){const n=ph===3?8:6;for(let i=0;i<n;i++)F.orbs.push({a:i*Math.PI*2/n,t:0,go:1.1+i*(ph===3?.11:.2)});atkSnd('rise',w.x,w.y,1)}
 if(k==='tp'){const a=rnd(0,6.28);lupTele(F,CX+Math.cos(a)*220,CY+Math.sin(a)*120)}
 if(k==='tp3'){F.chain=2;const a=rnd(0,6.28);lupTele(F,P.x+Math.cos(a)*170,P.y+Math.sin(a)*130)}
 if(k==='wave'){F.wave={t:0,d:ph===3?.8:1.1};atkSnd('rise',w.x,w.y,1)}
 if(k==='spiral')F.fx.push({k:'spiral',t:0,d:1.5,acc:0,a:rnd(0,6)});
 if(k==='rift'){const a=lupAim(w);for(const o of[-.35,0,.35])F.rifts.push({x:w.x,y:w.y,a:a+o,t:0,sd:Math.floor(rnd(1,999))});atkSnd('rumble',null,null,.9)}}
/* déplacements : il flotte (1), se place en miroir de toi (2), tremble et fonce de travers (3) */
function lupMove(F,w,dt,ph){let tx,ty,v=2;
 if(ph===2){tx=2*CX-P.x;ty=2*CY-P.y;const d=dist(tx,ty,P.x,P.y);if(d<150){const a=d>4?Math.atan2(ty-P.y,tx-P.x):F.T;tx=P.x+Math.cos(a)*150;ty=P.y+Math.sin(a)*150}v=3.2}
 else{const s=ph===3?1.9:.7;tx=CX+Math.sin(F.T*s)*230;ty=CY-10+Math.sin(F.T*s*1.7+1)*110;v=ph===3?3:1.7;const d=dist(tx,ty,P.x,P.y);if(d<120){const a=Math.atan2(ty-P.y,tx-P.x);tx=P.x+Math.cos(a)*120;ty=P.y+Math.sin(a)*120}}
 {let dx=(tx-F.hx)*Math.min(1,dt*v),dy=(ty-F.hy)*Math.min(1,dt*v);const l=Math.hypot(dx,dy),mx=[0,120,115,230][ph]*dt;/* vitesse plafonnée : il doit rester touchable */if(l>mx){dx*=mx/l;dy*=mx/l}F.hx+=dx;F.hy+=dy}if(ph===3){F.hx+=rnd(-2,2);F.hy+=rnd(-2,2)}}
/* effets en cours : sphères, onde, failles, spirale, rayon… */
function lupEffects(F,r,w,dt,ph){
 for(const o of F.orbs){o.t+=dt;o.a+=dt*3.4;const R0=26+Math.min(1,o.t/.6)*28;o.x=w.x+Math.cos(o.a)*R0;o.y=w.y+Math.sin(o.a)*R0*.8;if(o.t>=o.go){o.done=1;lupShot(o.x,o.y,Math.atan2(P.y-o.y,P.x-o.x),ph===3?300:255,8,{kind:'orb'});atkSnd('blip',o.x,o.y)}}
 F.orbs=F.orbs.filter(o=>!o.done);
 if(F.wave){const W0=F.wave;W0.t+=dt;for(const b of G.pb)if(!b.lupB&&dist(b.x,b.y,w.x,w.y)<92){b.lupB=1;b.home=0;b.boomer=false;b.dmg=0;const a=Math.atan2(b.y-w.y,b.x-w.x),s=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;b.hit.add(w);atkSnd('tink',b.x,b.y)}
  if(W0.t>=W0.d){F.wave=null;G.rings.push({x:w.x,y:w.y,R:30,max:200,lv:w.lvl,ty:lupTy()||'normal',c:'#c49bff'});atkSnd('ring',w.x,w.y);G.shake=Math.max(G.shake||0,.18);for(const b of G.pb)if(dist(b.x,b.y,w.x,w.y)<200)b.l=0}}
 for(const q of F.rifts){q.t+=dt;if(q.t>=.85&&!q.on){q.on=1;atkSnd('thud');G.shake=Math.max(G.shake||0,.15)}if(q.on&&q.t<1.35&&segD(P.x,P.y+6,q.x,q.y,q.a,900)<15)lupHurt()}
 F.rifts=F.rifts.filter(q=>q.t<1.8);
 for(const f of F.fx){f.t+=dt;
  if(f.k==='spiral'){f.acc+=dt;while(f.acc>.075){f.acc-=.075;f.a+=.5+rnd(-.12,.12);for(const o of[0,Math.PI])lupShot(w.x,w.y,f.a+o,rnd(165,215),6,{c:'#ff5a8a'})}}
  if(f.k==='beam'&&f.t>=f.tl&&segD(P.x,P.y,w.x,w.y,f.a,900)<14+P.r*.5)lupHurt();
  if(f.k==='stream'&&f.t>=f.tl){f.acc=(f.acc||0)+dt;while(f.acc>.07){f.acc-=.07;lupShot(w.x,w.y,f.a+rnd(-.22,.22),rnd(250,310),6,{c:f.c,l:1.8})}}
  if(f.k==='dash'&&f.t>=f.tl){F.hx+=Math.cos(f.a)*620*dt;F.hy+=Math.sin(f.a)*620*dt;if(dist(P.x,P.y,F.hx,F.hy)<P.r+24)lupHurt()}
  if(f.k==='orbit'){const R0=70+Math.sin(f.t*2)*36;for(let i=0;i<4;i++){const a=f.t*2.6+i*Math.PI/2,x=w.x+Math.cos(a)*R0,y=w.y+Math.sin(a)*R0;if(f.t>.6&&dist(P.x,P.y,x,y)<P.r+7)lupHurt()}}
  if(f.k==='spot'&&f.t>=f.tl&&!f.hit){f.hit=1;burst(f.x,f.y,f.c,16,150);atkSnd('thud',f.x,f.y);if(dist(P.x,P.y,f.x,f.y)<f.R+P.r*.4)lupHurt()}
  if(f.k==='zone'&&f.t>=f.tl&&dist(P.x,P.y,f.x,f.y)<f.R)lupHurt()}
 F.fx=F.fx.filter(f=>f.t<f.d)}
/* ---- phase 2 : tes tirs, tes capacités ---- */
function lupCopy(F,r,w,dt){const m=act(),ps=PS(m),tm=ps.tm,s=mst(m),c=TD[sp(m.id).type].c;F.rage=Math.max(0,(F.rage||0)-dt);
 if(!F.tp&&F.cd<=0&&!(F.ab&&F.ab.hold)){F.cd=clamp(s.rate*2.1,.55,1.25)/(F.rage>0?1.7:1);const a=lupAim(w),v=clamp(s.ss*.58,190,310),big=(s.shot==='big'?11:s.shot==='punch'?12:6)+(tm.big?3:0),off=s.shot==='spread'?[-.22,0,.22]:s.shot==='rapid'?[rnd(-.1,.1)]:[0],par=(s.shot==='duo'||s.shot==='twin'?[-8,8]:[0]).concat(tm.twin?[-16,16]:[]);
  for(let k=0;k<Math.min(4,ps.extra);k++)off.push((k%2?-1:1)*(.3+.1*(k>>1)));if(tm.fan)off.push(-.5,.5);
  for(const o of off)for(const q of par){const b=lupShot(w.x-Math.sin(a)*q,w.y+Math.cos(a)*q,a+o,v,big,{c,home:ps.home>0||s.shot==='home',kind:tm.wave?'wave':null});if(tm.bnc||s.shot==='bounce'){b.kind='disc';b.bnc=2}}
  shotSnd(sp(m.id).type,big>8)}
 /* capacités */
 if(F.ab){F.ab.t+=dt;if(F.ab.t>=F.ab.d)F.ab=null}
 F.ac-=dt;if(F.ac<=0&&!F.tp&&!F.ab){F.ac=rnd(4.2,5.4);const L=(m.ab||[]).filter(Boolean).map(abGet).filter(A=>A&&KIND[A.k]);F.ai=((F.ai??-1)+1)%Math.max(2,L.length);const A=L[F.ai]||null,k=window.ATK_FORCE||(A?A.k:['proj','nova'][F.ai]);lupAbility(F,w,k,A?TD[A.ty].c:c);txt(w.x,w.y-52,A?`${A.n} !`:'Copie !','#d8ccff')}}
function lupAbility(F,w,k,c){const a=lupAim(w),add=(o,hold)=>{F.fx.push({t:0,c,...o});F.ab={t:0,d:o.d,hold:!!hold}};atkSnd('rise',w.x,w.y,.6);
 if(k==='dash'){const L=clamp(dist(w.x,w.y,P.x,P.y)+70,200,560);add({k:'dash',a,tl:.65,d:.65+L/620,L},true)}
 else if(k==='beam')add({k:'beam',a,tl:.8,d:1.45},true);
 else if(k==='stream')add({k:'stream',a,tl:.55,d:1.6},true);
 else if(k==='orbit')add({k:'orbit',d:4});
 else if(k==='strike'){for(let i=0;i<6;i++)F.fx.push({k:'spot',t:-i*.16,c,tl:.85,d:1.15,R:32,x:clamp(i?P.x+rnd(-140,140):P.x,IX0+30,IX1-30),y:clamp(i?P.y+rnd(-110,110):P.y,IY0+30,IY1-30)});F.ab={t:0,d:1.8}}
 else if(k==='zone')add({k:'zone',tl:.85,d:4,R:62,x:P.x,y:P.y});
 else if(k==='buff'){F.rage=4;F.ab={t:0,d:.6};burst(w.x,w.y,c,24,170)}
 else if(k==='blink'){const q=rnd(0,6.28);lupTele(F,P.x+Math.cos(q)*140,P.y+Math.sin(q)*140);F.ab={t:0,d:.8}}
 else if(k==='nova'||k==='blast'){F.wave={t:0,d:.9};F.ab={t:0,d:1.1}}
 else{for(let i=0;i<5;i++)lupShot(w.x,w.y,a+(i-2)*.32,185,8,{c,home:true,l:3});F.ab={t:0,d:.6};atkSnd('chime',w.x,w.y)}}
{const o=enter;enter=function(k,d){o(k,d);if(G.lupF&&G.lupF.r!==R())G.lupF=null}}
/* ================= dessin ================= */
let lupCv=null;
function lupTint(g,d,x,y,s,o){if(!lupCv){lupCv=document.createElement('canvas');lupCv.width=lupCv.height=260}const h=lupCv.getContext('2d');h.globalCompositeOperation='source-over';h.clearRect(0,0,260,260);drawMon(h,d,130,150,s,{...o,ent:P.ent0||(P.ent0={}),noShadow:true,noAura:true,sh:false});h.globalCompositeOperation='source-atop';h.fillStyle='rgba(120,60,230,.58)';h.fillRect(0,0,260,260);h.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;g.drawImage(lupCv,Math.round(x-130),Math.round(y-150))}
/* lévitation, transparence des téléportations, forme copiée, tremblement de la corruption */
{const o=drawMon;drawMon=function(g,d,x,y,s,q={}){const F=G&&G.lupF,w=F&&F.r&&F.r.wild;if(!w||!q||q.ent!==w){o(g,d,x,y,s,q);return}const t=performance.now()/1000,z=-14+Math.sin(t*2)*4,sc=s*1.2;g.save();
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x,y+26,22,6,0,0,7);g.fill();g.globalAlpha*=Math.max(.04,F.al);const sw=F.morph>0&&Math.floor(t*12)%2,copy=F.p2&&!F.p3?!(F.morph>1.1||(F.morph>0&&sw)):F.p3&&F.morph>1.2&&sw;
 if(copy)lupTint(g,sp(act().id),x,y+z*.4,s*.95,q);
 else{const c=F.p3&&!w.daze;if(c)for(const e of[-1,1]){g.save();g.globalAlpha*=.35;o(g,d,x+e*(4+Math.random()*5),y+z,sc,{...q,corrupt:true,noShadow:true,noAura:true});g.restore()}o(g,d,x+(c?rnd(-1.5,1.5):0),y+z,sc,{...q,noShadow:true,corrupt:c})}
 g.restore()}}
function lupNeon(k,t){const F=G.lupF;if(!F)return R().cleared?0:neonLit(k+21,t);return k<F.neon?(k%2&&Math.sin(t*23+k*9)>.93?1:0):1}
/* au sol : cuve, annonces, failles */
function lupFloor(r,t){const F=G.lupF,p=LBP,q=v=>Math.round(v/p)*p;
 if(!F||F.ph==='intro'&&!F.boom){drawBigVat(CX,CY,{id:LUPID,w:120,h:186,sz:220,s:2.6,al:.93,eyes:F&&F.eye?clamp((F.t-.8)/.5,0,1):0,ex:12,ey:-24,n:F?F.crack:0});return}
 drawBigVat(CX,CY,{open:true,w:120});const w=r.wild;if(!w)return;
 const ell=(x,y,R0,c,a,f)=>{ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.stroke();if(f){ctx.globalAlpha=a*f;ctx.fillStyle=c;ctx.fill()}ctx.globalAlpha=1};
 if(F.tp){const u=F.tp.t/F.tp.d;ell(F.tp.x,F.tp.y,40-22*u,'#d8b8ff',.4+.5*u,.2);ell(F.tp.x,F.tp.y,16+10*Math.sin(t*20),'#ffffff',.5)}
 if(F.wave){const u=F.wave.t/F.wave.d;ell(w.x,w.y,200,'#ff5a8a',.25+.35*u,.12);ell(w.x,w.y,92,'#e0d0ff',.8,.18);for(let k=0;k<14;k++){const a=k/14*6.283+t*3,R0=92-((t*90+k*17)%60);ctx.fillStyle='#e8dcff';ctx.fillRect(q(w.x+Math.cos(a)*R0),q(w.y+Math.sin(a)*R0),p,p)}}
 for(const f of F.fx){if(f.t<0)continue;if(f.k==='spot'){const u=Math.min(1,f.t/f.tl);ell(f.x,f.y,f.R,f.c,f.hit?.3:.4+.5*u,.12+.3*u);if(!f.hit)ell(f.x,f.y,f.R*u,'#ffffff',.6)}if(f.k==='zone'){const on=f.t>=f.tl;ell(f.x,f.y,f.R,f.c,on?.8:.35+.3*Math.sin(t*16),on?.45:.12)}
  if((f.k==='beam'||f.k==='dash'||f.k==='stream')&&f.t<f.tl){ctx.globalAlpha=.25+.35*(f.t/f.tl);ctx.strokeStyle=f.c;ctx.lineWidth=f.k==='stream'?54:f.k==='dash'?40:26;ctx.beginPath();ctx.moveTo(w.x,w.y);const L=f.k==='beam'?900:f.k==='dash'?f.L:480;ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(w.x+Math.cos(f.a)*L,w.y+Math.sin(f.a)*L);ctx.stroke();ctx.restore();ctx.globalAlpha=1}}
 /* failles : la fissure court dans le carrelage, puis la lumière jaillit */
 ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();for(const f of F.rifts){const c=Math.cos(f.a),s=Math.sin(f.a),L=Math.min(900,f.t*1600),on=f.t>=.85&&f.t<1.35;for(let k=0;k<L;k+=9){const j=(mHash(f.sd+k)-.5)*12,x=q(f.x+c*k-s*j),y=q(f.y+s*k+c*j);ctx.fillStyle='#160a24';ctx.fillRect(x-p,y-p,p*4,p*3);if(on){ctx.fillStyle=k%2?'#ff5a8a':'#ffd0ff';ctx.fillRect(x,y-12-((k*7)%18),p*2,18+((k*7)%18))}else{ctx.fillStyle=Math.sin(t*20+k)>0?'#c04ad0':'#6a2a9a';ctx.fillRect(x,y,p*2,p)}}}ctx.restore()}
/* par-dessus : sphères, rayon, lasers, pénombre rouge, disparition */
function lupOver(t){const F=G.lupF,r=R();if(!F||F.r!==r||!labOn())return;const w=r.wild,p=LBP,q=v=>Math.round(v/p)*p,ww=worldW(),wh=worldH();
 if(F.ph==='intro'){const k=F.neon/Math.max(1,neonXs().length);ctx.fillStyle=`rgba(8,3,22,${.55*k})`;ctx.fillRect(-200,0,ww+400,wh+200);if(F.boom){const u=F.t-6;if(u<.35){ctx.fillStyle=`rgba(240,232,255,${1-u/.35})`;ctx.fillRect(-200,0,ww+400,wh+200)}
   const y=CY-6-Math.min(1,u/1.6)*24,g=ctx.createRadialGradient(CX,y,10,CX,y,150);g.addColorStop(0,'rgba(190,150,255,.5)');g.addColorStop(1,'rgba(190,150,255,0)');ctx.fillStyle=g;ctx.fillRect(CX-150,y-150,300,300);const a=Math.atan2(P.y-y,P.x-CX);drawMon(ctx,sp(LUPID),CX,y-14+Math.sin(t*2)*4,1.45*SPR_K*1.2,{lx:Math.cos(a),ly:Math.sin(a),noShadow:true,still:u<1.6});
   for(let k=0;k<12;k++){const an=k*2.1+t*.5,R0=60+(k*13)%60;ctx.fillStyle=k%2?'#cbb8ff':'#ffffff';ctx.fillRect(q(CX+Math.cos(an)*R0),q(y+Math.sin(an)*R0*.7),p*(1+k%2),p)}}return}
 if(F.ph==='fin'){const u=F.T-F.end;if(F.gone&&u<1.4){ctx.globalAlpha=1-u/1.4;const G0=F.gone;drawMon(ctx,sp(LUPID),G0.x,G0.y-20-u*30,1.45*SPR_K*1.2,{sh:G0.sh,still:true,dir:'front',noShadow:true});ctx.globalAlpha=1}
  if(F.how==='capture'){const g=ctx.createLinearGradient(0,IY0,0,IY1);g.addColorStop(0,`rgba(255,244,220,${Math.min(.5,u*.2)})`);g.addColorStop(1,'rgba(255,244,220,0)');ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh)}return}
 if(!w)return;
 if(F.p3&&!w.daze){const pu=.5+.5*Math.sin(t*5);ctx.fillStyle=`rgba(150,0,40,${.10+.08*pu})`;ctx.fillRect(-200,0,ww+400,wh+200);for(const l of r.lz||[])drawLaser(r,l)}
 if(w.daze&&F.free!=null){const u=F.T-F.free;if(u<2.4)for(let k=0;k<26;k++){const v=(u*.7+k*.05),an=k*2.4;if(v>1.4)continue;ctx.globalAlpha=Math.max(0,1-v/1.4);ctx.fillStyle=k%3?'#1a0a2a':'#8a2ad0';ctx.fillRect(q(w.x+Math.cos(an)*(14+v*46)),q(w.y-20-v*190),p*3,p*3)}ctx.globalAlpha=1}
 for(const o of F.orbs)if(o.x!=null){const u=Math.min(1,o.t/.5);drawEShot({x:o.x,y:o.y,vx:1,vy:0,r:3+5*u,kind:'orb',c:'#c49bff'},t)}
 for(const f of F.fx){if(f.t<0)continue;if(f.k==='orbit'){const R0=70+Math.sin(f.t*2)*36;for(let i=0;i<4;i++){const a=f.t*2.6+i*Math.PI/2;ctx.globalAlpha=f.t<.6?.45:1;drawEShot({x:w.x+Math.cos(a)*R0,y:w.y+Math.sin(a)*R0,vx:1,vy:0,r:8,c:f.c},t);ctx.globalAlpha=1}}
  if(f.k==='beam'&&f.t>=f.tl){ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();for(const[wd,c]of[[34,'rgba(183,120,255,.3)'],[20,f.c],[9,'#ffffff']]){ctx.strokeStyle=c;ctx.lineWidth=wd+Math.sin(t*40)*2;ctx.beginPath();ctx.moveTo(w.x,w.y-8);ctx.lineTo(w.x+Math.cos(f.a)*900,w.y-8+Math.sin(f.a)*900);ctx.stroke()}ctx.restore()}}
 if(F.rage>0){ctx.strokeStyle='rgba(255,120,160,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(w.x,w.y-8,32+Math.sin(t*18)*4,0,7);ctx.stroke()}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{lupOver(t)}catch(e){logErr('lupO',e)}}}
/* ---- musiques : piano lent, puis électronique nerveux, puis chaos ; le même thème, déformé ---- */
Object.assign(TRK,{lupior:{bpm:76,style:'organ',drum:'none',lead:'triangle',echo:true,gain:.85,bars:[
 ['Em','B4 . . . E5 . . . G5 . . . F#5 . . .'],['C','E5 . . . . . . . C5 . . . B4 . . .'],['Am','C5 . . . E5 . . . A5 . . . G5 . . .'],['B','F#5 . . . . . . . D#5 . . . . . . .'],
 ['Em','G5 . . . B5 . . . E6 . . . D6 . . .'],['C','C6 . . . B5 . . . G5 . . . . . . .'],['Am','A5 . . . C6 . . . B5 . . . A5 . . .'],['B','B5 . . . . . . . . . . . - - - -']]},
 lupior2:{bpm:142,drum:'electro',lead:.125,echo:true,arp:'sparkle',bass:'drive',gain:.62,bars:[
 ['Em','B4 . E5 . G5 . F#5 . E5 . . B4 E5 . G5 .','E4 . . . . . . . B4 . . . . . . .'],['C','E5 . . E5 C5 . B4 . C5 . E5 . G5 . . .','C4 . . . . . . . G4 . . . . . . .'],['Am','C5 . E5 . A5 . G5 . E5 . . C5 E5 . A5 .','A3 . . . . . . . E4 . . . . . . .'],['B','F#5 . . F#5 D#5 . F#5 . B5 . A5 . F#5 . D#5 .','B3 . . . . . . . F#4 . . . . . . .'],
 ['Em','G5 . B5 . E6 . D6 . B5 . . G5 B5 . E6 .','E4 . . . . . . . G4 . . . . . . .'],['C','C6 . B5 . G5 . E5 . G5 . . . C6 . B5 .','C4 . . . . . . . E4 . . . . . . .'],['Am','A5 . C6 . B5 . A5 . E5 . A5 . C6 . E6 .','A3 . . . . . . . C4 . . . . . . .'],['B','D#6 . B5 . F#5 . D#5 . B4 . D#5 . F#5 . B5 .','B3 . . . . . . . D#4 . . . . . . .']]},
 lupior3:{bpm:176,drum:'heavy',lead:.5,arp:'std',bass:'drive',gain:.66,bars:[
 ['Em','E6 . D#6 . E6 . B5 . G5 . F#5 . G5 . E5 .','E5 . . . F5 . . . E5 . . . D#5 . . .'],['F','F5 . A5 . C6 . F6 . E6 . C6 . A5 . F5 .','F4 . . . . . . . F#4 . . . . . . .'],['Em','B5 . E6 . G6 . F#6 . F6 . E6 . D#6 . B5 .','E5 . . . G5 . . . Bb5 . . . B5 . . .'],['B','D#6 . D#6 . F#6 . D#6 . B5 . A5 . F#5 . D#5 .','B4 . . . C5 . . . B4 . . . A4 . . .'],
 ['C','G6 . E6 . C6 . E6 . G6 . F#6 . E6 . C6 .','C5 . . . . . . . C#5 . . . . . . .'],['Am','A5 . C6 . E6 . A6 . G#6 . E6 . C6 . A5 .','A4 . . . . . . . G#4 . . . . . . .'],['F','F6 . E6 . F6 . C6 . A5 . G#5 . A5 . F5 .','F4 . . . . . . . F4 . . . . . . .'],['B','F#6 . F6 . F#6 . D#6 . B5 . C6 . B5 . . .','B4 . . . . . . . D#5 . . . . . . .']]}});
for(const k of['lupior','lupior2','lupior3'])TRK[k].bars=TRK[k].bars.map(([c,l,m])=>({c,t:l.split(' '),cm:m?m.split(' '):null}));
{const o=musicWant;musicWant=function(){const F=G.lupF;if(!F||!G.team||!G.rooms||F.r!==R()||!labOn()||['win','over','quit'].includes(G.mode))return o();const w=F.r.wild;if(F.ph==='intro'||F.morph>0)return null;if(F.ph==='fin'||(w&&w.daze))return'lupior';return F.p3?'lupior3':F.p2?'lupior2':'lupior'}}
/* ---- reprise ---- */
{const o=newGame;newGame=function(id,snap){G&&(G.lupF=null);o(id,snap);const L=G.lab;if(!snap||!L||L.st!=='lab'||!L.fight)return;try{const lk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende'),r=G.rooms[lk];if(!r)return;
 if(L.fight==='on'){L.fight=null;r.cleared=false;r.init=false;const s=Object.values(G.rooms).find(q=>q.type==='soin');if(s&&G.cur===lk)enter(s.gx+','+s.gy,[s.gx-r.gx,s.gy-r.gy]);msg('Le combat contre Lupior reprendra depuis le début');saveRun()}
 else{if(L.fight==='cap')L.how='fuite';L.fight='done';r.cleared=true;G.lupOut=L.how==='capture'?'cap':'fuite'}}catch(e){logErr('lupResume',e)}}}
{const o=update;update=function(dt){if(G.lupOut&&labOn()&&G.mode==='play'){const h=G.lupOut;G.lupOut=null;labOut(h);return}o(dt)}}
/* ---- mode test ---- */
TST_ACTS[2][1][TST_ACTS[2][1].length-1]=['Salle des cuves',TST_ACTS[2][1][TST_ACTS[2][1].length-1][1]];
TST_ACTS[3][1].push(['Combat contre Lupior',()=>{G.tstLup='combat';tstSay('Il se réveille en fermant ce menu')}]);
{const o=closeTest;closeTest=function(){if(G.tstLup!=='combat'){o();return}G.tstLup=null;o();tstLab('legende')}}
