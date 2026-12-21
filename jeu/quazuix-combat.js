/* Capture Donjon — jeu/quazuix-combat.js */
/* ================= combat contre Quazuix (quête de Quazuix, étape 4) =================
   Salle 'legende' du Cœur du Glacier : un grand lac gelé (glissant) au centre, 4 piliers de glace aux coins.
   État dans G.quaF (non sauvegardé).
   · Prélude (3,2 s) : la musique se fige, le givre envahit les bords de l'écran, craquement ; puis sa valse glacée.
   · Apparition (3,8 s) : la neige s'épaissit, une aurore boréale se déploie au plafond, il descend à travers en
     déployant ses ailes ; les 4 piliers de glace jaillissent ; écran ALERTE.
   · Phase 1 (100–60 %) : éclats de glace en éventail · souffle glacé en ligne (annoncé) qui laisse une traînée de glace.
   · Phase 2 (60–30 %) : les miroirs. 3 reflets identiques devant les piliers ; seul le vrai prend des dégâts (indice :
     lui seul a une ombre au sol et une buée de souffle). Toucher un faux reflet le brise en éclats renvoyés vers toi.
     Les reflets se redistribuent toutes les 6 s.
   · Phase 3 (< 30 %) : blizzard (vue réduite), pluie de stalactites, piqués annoncés par une ombre.
   · Assommé : règles communes (3 essais, sans limite de temps), une gerbe de givre à chaque secousse. Capturé : l'aurore
     illumine la salle. Raté 3 fois : il s'envole. Ensuite, capturé ou enfui, la glace fond (salle praticable) ;
     une plume de givre devient la clé de la couche 8 (+ 3 Super Bonbons s'il s'enfuit) ; l'escalier s'ouvre au milieu.
   · Chromatique, reprise : comme Pétaix et Oumoark. */
const QUA_PRE=3.2,QUA_INTRO=3.8,QAP=3;
const QUA_ID=()=>LEGQ.quazuix.id;
{const o=clearRoom;clearRoom=function(r){const was=r.cleared;o(r);if(glaOn()&&!was&&r.type==='combat'&&(G.bossHits||0)===G.leg.hits0)G.leg.clean=(G.leg.clean||0)+1}}
{const o=enter;enter=function(k,d){o(k,d);if(!glaOn())return;G.leg.hits0=G.bossHits||0;const r=R();if(r.type==='legende'&&!r.cleared&&!(G.quaF&&G.quaF.r===r))quaStart(r)}}
function quaRoom(r){/* appelé par glacier.js à chaque image dans la salle */}
const pillarsOf=()=>[[2,1],[COLS-3,1],[2,ROWS-2],[COLS-3,ROWS-2]].map(([c,w])=>[IX0+(c+.5)*TS,IY0+(w+.5)*TS]);
const mirrorSlots=()=>pillarsOf().map(([x,y])=>[x+(x<CX?80:-80),y+(y<CY?60:-60)]);
/* ---- démarrage ---- */
function quaStart(r){r.wild=null;r.cap=null;G.leg.fight='on';saveRun();G.quaF={r,ph:'intro',t0:performance.now(),cd:1.6,last:'',fakes:[],hx:CX,hy:CY-20,bl:0};G.noFire=true;atkSnd('rumble',null,null,1.4)}
function quaSpawn(){const F=G.quaF,r=F.r,caught=!!Store.caught[QUA_ID()];r.wsh=caught&&G.leg.roll<legShinyP();G.hint=false;spawnWild(r,QUA_ID());const w=r.wild;
 Object.assign(w,{leg:true,qua:true,x:CX,y:CY-20,tx:CX,ty:CY-20,r:30,cd:99,pers:'agressive'});w.max=w.hp=Math.round(w.max*1.6);r.timer=1e9;F.ph='fight';G.noFire=false;G.quaHits0=G.bossHits||0;r.encSeen=false;openEncounter(r,'capture')}
const quaPh=w=>w.hp>w.max*.6?1:w.hp>w.max*.3?2:3;
/* ---- assommé, capturé, enfui ---- */
{const o=wildFaint;wildFaint=function(){const r=R(),w=r&&r.wild,F=G.quaF;if(!(w&&w.qua&&F))return o();
 if(!w.dazed){G.leg.fight='cap';saveRun();w.dazed=true;w.daze={t:Infinity,tries:0};w.hp=1;w.dash=0;w.flash=.3;quaClear(F);F.hx=w.x;F.hy=w.y;burst(w.x,w.y,'#e8fbff',26,180);txt(w.x,w.y-50,'Assommé !','#ffe066');G.shake=.25;msg(`${sp(w.id).name} est assommé : lance tes Cupules (3 essais) !`);return}
 quaEscape(r,w)}}
{const o=dazeEnd;dazeEnd=function(r,w,why){if(w&&w.qua){w.daze=null;quaEscape(r,w);return}o(r,w,why)}}
{const o=finishCap;finishCap=function(r){const w=r.wild,q=!!(w&&w.qua),x=w?w.x:CX,y=w?w.y:CY;o(r);if(q&&G.quaF){G.quaF.aur=performance.now();atkSnd('chime');quaEnd(r,'capture',x,y)}}}
function quaClear(F){F.fakes=[];F.breath=null;F.dive=null;F.bl=0;G.eb=[];G.strikes=[];G.glaS=[]}
function quaEscape(r,w){const F=G.quaF;F.flee={t0:performance.now(),x:w.x,y:w.y,id:w.id,sh:w.sh};r.wild=null;r.cap=null;cry(sp(w.id),false,1.2);atkSnd('whoosh');burst(w.x,w.y,'#e8fbff',30,220);msg(`${sp(w.id).name} s'envole dans l'aurore…`);clearRoom(r);quaEnd(r,'fuite',w.x,w.y)}
function quaEnd(r,how,x,y){const F=G.quaF;if(!F.melt)F.melt=performance.now();G.leg.fight='done';G.leg.how=how;saveRun();F.ph='fin';F.how=how;quaClear(F);G.noFire=false;
 setTimeout(()=>{if(R()!==r||!G.quaF)return;F.plume={t0:performance.now(),x:clamp(x,IX0+3*TS,IX1-3*TS),y:CY+60};atkSnd('rise')},how==='capture'?1600:900)}
function quaPlume(){const F=G.quaF,p=F.plume,r=F.r;if(p.done)return;p.done=true;const kid=(G.bossOrder||BOSS_IDS)[GLAF-1];burst(p.x,p.y,'#e8fbff',26,180);burst(p.x,p.y,'#9be7ff',14,120);atkSnd('chime');
 if(kid&&!(G.keys||[]).includes(kid))gainKey(kid,p.x,p.y);G.leg.keyGot=true;setTimeout(()=>msg('La plume de givre devient la Clé de givre !'),400);
 if(F.how==='fuite'){for(let i=0;i<3;i++)addPick(r,p.x-40+i*40,p.y+40,'candy');setTimeout(()=>msg('… et laisse 3 Super Bonbons en souvenir de ton effort'),2000)}
 setTimeout(()=>{if(R()===r&&!G.trap){G.trap={k:G.cur,arm:1.4,x:CX,y:CY,side:1,t0:performance.now()};atkSnd('thud');msg('Un escalier s\'ouvre au milieu de la salle')}},2600);saveRun()}
/* la glace fond : toute la salle devient praticable */
function quaMelt(r,fx){if(!r.grid)return;r.iceZ=[];r.iceSet=null;for(let i=0;i<r.grid.length;i++)if(r.grid[i]===1)r.grid[i]=0;connected(r);if(fx){G.shake=Math.max(G.shake||0,.2);atkSnd('bulle');msg('La glace fond : tu peux marcher partout')}saveRun()}
/* ---- la boucle ---- */
{const o=update;update=function(dt){const F=G.quaF,r=F&&F.r;if(!F||R()!==r){if(F)G.quaF=null;o(dt);return}const w=r.wild;if(w&&!w.daze&&!r.cap&&F.ph==='fight'){r.timer=1e9;w.cd=99;w.dash=0}o(dt);try{quaUpd(F,r,dt)}catch(e){logErr('quazuix',e)}}}
function quaUpd(F,r,dt){const now=performance.now(),w=r.wild;
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-QUA_PRE,pre=(k,f)=>{if(!F['p'+k]&&u0>=k){F['p'+k]=1;f()}},once=(k,f)=>{if(!F['s'+k]&&u>=k){F['s'+k]=1;f()}};
  if(u0<QUA_PRE){pre(.6,()=>{atkSnd('tink');atkSnd('ring')});pre(1.6,()=>{atkSnd('thud');G.shake=.2;atkSnd('tink')});pre(2.3,()=>{F.mus=true});return}
  once(.3,()=>atkSnd('wind',null,null,2));once(1.2,()=>{cry(sp(QUA_ID()),false,1);atkSnd('chime')});[2.2,2.4,2.6,2.8].forEach((k,i)=>once(k,()=>{const[x,y]=pillarsOf()[i];burst(x,y,'#e8fbff',18,160);atkSnd('tink',x,y);G.shake=Math.max(G.shake||0,.12)}));
  once(3.3,()=>cry(sp(QUA_ID()),false,1.25));if(u>=QUA_INTRO)quaSpawn();return}
 if(F.plume&&!F.plume.done&&(now-F.plume.t0)/1000>1.7)quaPlume();
 if(F.melt&&!F.molten&&now-F.melt>3000){F.molten=1;quaMelt(r,true)}
 if(F.ph!=='fight'||!w)return;
 /* capture : une gerbe de givre à chaque secousse */
 const c=r.cap;if(c&&!F.capRef){F.capRef=c;F.capSh=0;burst(c.x,c.y,'#e8fbff',16,140)}
 if(c&&c.sh>F.capSh){F.capSh=c.sh;burst(c.x,c.y,'#e8fbff',22,190);burst(c.x,c.y,'#9be7ff',12,150);atkSnd('tink',c.x,c.y);G.shake=Math.max(G.shake||0,.1)}
 if(!c&&F.capRef){if(!F.capRef.ok){burst(w.x,w.y,'#e8fbff',26,200);cry(sp(w.id),false,1.2);shotLv=w.lvl;for(let i=0;i<8;i++)eshot(w.x,w.y,i*Math.PI/4,200,'#cfefff',false,'glace',6)}F.capRef=null}
 if(w.daze){w.x=F.hx;w.y=F.hy;return}
 const ph=quaPh(w),t=now/1000;shotLv=w.lvl;
 if(ph>=2&&!F.p2){F.p2=1;quaMirrors(F);cry(sp(w.id),false,1.2);msg('Quazuix se reflète dans les piliers… Lequel est le vrai ?')}
 if(ph>=3&&!F.p3){F.p3=1;F.fakes=[];msg('Le blizzard se lève ! Des stalactites tombent du plafond !');atkSnd('wind',null,null,3)}
 /* phase 2 : les miroirs */
 if(ph===2){F.mt=(F.mt??6)-dt;if(F.mt<=0)quaMirrors(F);const S=mirrorSlots()[F.real],bob=Math.sin(t*2)*6;F.hx+=(S[0]-F.hx)*Math.min(1,dt*6);F.hy+=(S[1]+bob-F.hy)*Math.min(1,dt*6);w.x=F.hx;w.y=F.hy;
  for(const f of F.fakes){if(!f.alive)continue;for(const b of G.pb){if(b.l<=0||dist(b.x,b.y,f.x,f.y)>w.r+(b.r||4))continue;b.l=0;f.alive=false;F.fakeHit=true;burst(f.x,f.y,'#e8fbff',24,200);burst(f.x,f.y,'#9be7ff',12,160);atkSnd('tink',f.x,f.y);atkSnd('ring');
    const a=Math.atan2(P.y-f.y,P.x-f.x);for(let i=-1;i<=1;i++)eshot(f.x,f.y,a+i*.25,240,'#cfefff',false,'glace',6);break}}
  F.cd-=dt;if(F.cd<=0){F.cd=1.6;for(const[x,y]of[[w.x,w.y],...F.fakes.filter(f=>f.alive).map(f=>[f.x,f.y])]){const a=Math.atan2(P.y-y,P.x-x);G.eb.push({x,y:y-6,vx:Math.cos(a)*230,vy:Math.sin(a)*230,r:6,l:4,c:'#cfefff',home:false,ty:'glace',lv:w.lvl})}atkSnd('tink',w.x,w.y,.5)}return}
 /* phase 3 : blizzard, stalactites, piqués */
 if(ph===3){F.bl=Math.min(1,F.bl+dt*.8);F.st=(F.st||1)-dt;if(F.st<=0){F.st=rnd(.7,1.1);const near=Math.random()<.6,x=near?clamp(P.x+rnd(-50,50),IX0+20,IX1-20):rnd(IX0+30,IX1-30),y=near?clamp(P.y+rnd(-40,40),IY0+20,IY1-20):rnd(IY0+30,IY1-30);(G.glaS=G.glaS||[]).push({x,y,t:0,k:G.cur})}}
 if(F.dive){const D=F.dive;D.t+=dt;if(D.st==='aim'){if(D.t>=.8){D.st='go';D.t=0;D.sx=F.hx;D.sy=F.hy;atkSnd('whoosh',D.x,D.y)}}else if(D.st==='go'){const q=Math.min(1,D.t/.32);F.hx=D.sx+(D.x-D.sx)*q;F.hy=D.sy+(D.y-D.sy)*q;if(q>=1){D.st='back';D.t=0;burst(D.x,D.y,'#e8fbff',14,140);if(dist(P.x,P.y,D.x,D.y)<38)hurt('glace',w.lvl,w)}}else{const q=Math.min(1,D.t/.7);F.hx+=(CX-F.hx)*q*.12;F.hy+=(CY-20-F.hy)*q*.12;if(q>=1)F.dive=null}}
 else{const rx=(IX1-IX0)/2-4*TS,ry=(IY1-IY0)/2-2.6*TS,ax=CX+Math.sin(t*.8*(ph===3?1.3:1))*rx,ay=CY+Math.sin(t*1.5)*ry;F.hx+=(ax-F.hx)*Math.min(1,dt*2);F.hy+=(ay-F.hy)*Math.min(1,dt*2)}
 F.hx=clamp(F.hx,IX0+30,IX1-30);F.hy=clamp(F.hy,IY0+30,IY1-30);w.x=F.hx;w.y=F.hy;
 if(F.breath){const B=F.breath;B.t+=dt;if(B.t>=.7&&!B.on){B.on=1;atkSnd('breath',w.x,w.y,1.2)}if(B.on){B.acc=(B.acc||0)+dt;while(B.acc>=.06){B.acc-=.06;eshot(w.x,w.y,B.a+rnd(-.06,.06),320,'#e8fbff',false,'glace',6)}
   if(!B.iced){B.iced=1;const ice=new Set(r.iceZ);for(let s=0;s<520;s+=24){const x=w.x+Math.cos(B.a)*s,y=w.y+Math.sin(B.a)*s,cc=Math.floor((x-IX0)/TS),ww=Math.floor((y-IY0)/TS);if(cc<0||ww<0||cc>=COLS||ww>=ROWS)break;const i=ww*COLS+cc;if(r.grid[i]===0)ice.add(i)}r.iceZ=[...ice];r.iceSet=null}}
  if(B.t>=1.9)F.breath=null}
 F.cd-=dt*(ph===3?1.3:1);if(F.cd>0||F.breath||F.dive)return;const pool=(ph===3?['fan','dive','dive','breath']:['fan','breath']).filter(k=>k!==F.last),k=window.ATK_FORCE||pick(pool);F.last=k;F.cd=ph===3?1.6:2;const a=Math.atan2(P.y-w.y,P.x-w.x);
 if(k==='fan'){for(let i=0;i<7;i++)eshot(w.x,w.y,a+(i-3)*.15,260,'#cfefff',false,'glace',6);atkSnd('tink',w.x,w.y)}
 if(k==='breath')F.breath={t:0,a};
 if(k==='dive')F.dive={st:'aim',t:0,x:clamp(P.x,IX0+30,IX1-30),y:clamp(P.y,IY0+30,IY1-30)}}
function quaMirrors(F){const w=F.r.wild;F.real=Math.floor(Math.random()*4);F.mt=6;const S=mirrorSlots();F.fakes=S.map((s,i)=>i===F.real?null:{x:s[0],y:s[1],alive:true}).filter(Boolean);F.hx=S[F.real][0];F.hy=S[F.real][1];if(w){w.x=F.hx;w.y=F.hy}F.flash=performance.now();atkSnd('chime')}
/* ---- reprise d'une partie quittée dans la salle de Quazuix ---- */
function quaResume(){const L=G.leg;if(!L||!glaOn()||!G.rooms)return;const lk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');if(!lk)return;const r=G.rooms[lk];
 if(L.fight==='on'){r.cleared=false;r.wild=null;r.cap=null;G.quaF=null;L.fight=null;const sk=Object.keys(G.rooms).find(k=>G.rooms[k].type==='soin'),s0=G.rooms[sk];if(s0&&G.cur===lk)enter(sk,[s0.gx-r.gx,s0.gy-r.gy]);msg('Le combat contre Quazuix reprendra depuis le début');saveRun();return}
 const kid=(G.bossOrder||BOSS_IDS)[GLAF-1];if(L.fight==='cap'){L.fight='done';L.how='fuite';msg('Quazuix s\'est envolé dans l\'aurore pendant ton absence…')}
 if(L.fight==='done'){r.cleared=true;r.wild=null;r.cap=null;r.pick=r.pick||[];G.quaF=null;if(!L.keyGot){if(kid&&!(G.keys||[]).includes(kid))(G.keys=G.keys||[]).push(kid);L.keyGot=true;if(L.how==='fuite')for(let i=0;i<3;i++)r.pick.push({x:CX-40+i*40,y:CY+60,k:'candy',t0:performance.now()});setTimeout(()=>msg('La plume de givre est devenue la Clé de givre'),1200)}
  quaMelt(r,false);G.trap={k:lk,arm:1.4,x:CX,y:CY,side:1,t0:0};saveRun()}}
{const o=newGame;newGame=function(id,snap){o(id,snap);if(snap)try{quaResume()}catch(e){logErr('quaResume',e)}}}
{const o=legNoBall;legNoBall=function(){const F=G.quaF;if(F&&F.r===R()&&F.ph==='intro')return true;return o()}}
/* ---- musique : valse glacée (3/4) ---- */
TRK.quazuix={bpm:150,steps:12,style:'valse',lead:'triangle',echo:true,gain:.7,bars:[
 ['Am','E5 . . A5 . . C6 . B5 A5 . .'],['Dm','F5 . . A5 . . D6 . C6 B5 . .'],['E','G#5 . . B5 . . E6 . D6 B5 . .'],['Am','A5 . . . . . E5 . . - . .'],
 ['F','A5 . . C6 . . F6 . E6 D6 . .'],['Dm','D6 . . F6 . . A6 . G6 F6 . .'],['E','E6 . . D6 . . B5 . G#5 E5 . .'],['Am','A5 . . . . . - . . . . .']].map(([c,l])=>({c,t:l.split(' '),cm:null}))};
{const o=drums;drums=function(kind,i,t,v){if(kind!=='valse')return o(kind,i,t,v);if(i===0)kick(t,.4*v);if(i===4||i===8)noise(t,.05,.06*v,true)}}
TRK.quazuix.drum='valse';
{const o=musicWant;musicWant=function(){const F=G.quaF;if(F&&G.rooms&&F.r===R()&&G.team){if(F.ph==='intro')return F.mus?'quazuix':null;if(F.ph!=='fin')return'quazuix'}return o()}}
/* ---- dessin ---- */
function iceWings(x,y,s,t,a){const p=QAP;ctx.save();ctx.globalAlpha=a;for(const sd of[-1,1])for(let j=0;j<12;j++){const len=Math.round((22+j*3.4)*s/p),ang=-.25-j*.1;for(let k=6;k<len;k++){const xx=x+sd*Math.cos(ang)*k*p,yy=y-12+Math.sin(ang)*k*p*.8,v=k/len;if((k+j)%2&&v<.9)continue;ctx.fillStyle=v>.85?'#8ccff0':v>.55?'#cfefff':'#ffffff';ctx.fillRect(Math.round(xx/p)*p,Math.round(yy/p)*p,p,p)}}ctx.restore()}
function drawPillar(x,y,h,t){const p=QAP,H=Math.round(h/p);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+10,16,5,0,0,7);ctx.fill();for(let j=0;j<H;j++){const w=5-(j>H-3?H-j:0);for(let i=-w;i<=w;i++){const e=Math.abs(i)===w;ctx.fillStyle=e?'#6aa8d0':i<0?'#ffffff':(j+i)%4===0?'#e8fbff':'#bfe6fa';ctx.fillRect(Math.round(x/p)*p+i*p,Math.round((y+6)/p)*p-j*p,p,p)}}
 if(Math.sin(t*3+x)>.85){ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(x/p)*p-p*2,Math.round((y-h*.6)/p)*p,p,p*3)}}
function drawAurora(t,k){const ww=worldW();ctx.save();ctx.globalCompositeOperation='lighter';for(let b=0;b<3;b++){const c=b===1?'170,120,255':'90,255,190';for(let x=-200;x<ww+200;x+=6){const y=IY0-30+Math.sin(x*.012+t*.8+b*2)*24+b*16,h=50+Math.sin(x*.03+t*1.3+b)*20;const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.5,`rgba(${c},${.07*k})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(x,y,6,h)}}ctx.restore()}
function quaFloorFx(r,t){const F=G.quaF;const fin=G.leg&&G.leg.fight==='done';if(!F&&!fin)return;const now=performance.now();
 /* les piliers (tant que la glace n'a pas fondu) */
 if(F&&!F.molten&&r.grid.includes(1)){const u=F.ph==='intro'?(now-F.t0)/1000-QUA_PRE:99;pillarsOf().forEach(([x,y],i)=>{const q=clamp((u-2.2-i*.2)/.35,0,1);if(q>0)drawPillar(x,y,58*q,t)})}
 if(F&&F.dive&&F.dive.st==='aim'){const D=F.dive,q=D.t/.8;ctx.fillStyle=`rgba(10,20,40,${.2+.35*q})`;ctx.beginPath();ctx.ellipse(D.x,D.y,14+22*q,6+9*q,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,80,64,${.4+.5*q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(D.x,D.y,36,15,0,0,7);ctx.stroke()}
 if(F&&F.breath&&!F.breath.on){const w=r.wild,B=F.breath;if(w){ctx.strokeStyle=`rgba(255,80,64,${.4+.4*Math.sin(t*20)})`;ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(w.x+Math.cos(B.a)*520,w.y+Math.sin(B.a)*520);ctx.stroke();ctx.setLineDash([])}}
 /* phase 2 : l'ombre du vrai Quazuix */
 if(F&&F.ph==='fight'&&r.wild&&!r.wild.daze&&F.fakes.length){const w=r.wild;ctx.fillStyle='rgba(10,20,40,.4)';ctx.beginPath();ctx.ellipse(w.x,w.y+34,20,6,0,0,7);ctx.fill()}}
function quaOverFx(t){const F=G.quaF,r=R();if(!F||F.r!==r)return;const now=performance.now(),ww=worldW(),wh=worldH(),w=r.wild;
 if(F.ph==='intro'){const u0=(now-F.t0)/1000,u=u0-QUA_PRE,fr=Math.min(1,u0/1.4)*(u>QUA_INTRO-.4?Math.max(0,(QUA_INTRO-u)/.4):1);
  /* le givre envahit les bords */
  ctx.save();ctx.globalAlpha=.85*fr;const R0=mulberry(5);for(let k=0;k<140;k++){const side=k%4,s=R0(),L=(20+R0()*90)*Math.min(1,u0/1.4);let x=CAM.x,y=CAM.y,dx=0,dy=0;if(side===0){x+=s*W;y+=TOP;dy=1}else if(side===1){x+=s*W;y+=H;dy=-1}else if(side===2){y+=TOP+s*(H-TOP);dx=1}else{x+=W;y+=TOP+s*(H-TOP);dx=-1}
   for(let l=0;l<L;l+=QAP){ctx.fillStyle=l<L*.4?'#ffffff':'#bfe6fa';ctx.fillRect(Math.round((x+dx*l+(dy?Math.sin(l*.2+k)*3:0))/QAP)*QAP,Math.round((y+dy*l+(dx?Math.sin(l*.2+k)*3:0))/QAP)*QAP,QAP,QAP)}}ctx.restore();
  if(u0<QUA_PRE)return;drawAurora(t,Math.min(1,u/1.2));
  for(let k=0;k<70;k++){const s=(k*.137+t*.25)%1,x=((k*97.3)%(ww+100))-50+Math.sin(t+k)*16,y=TOP-20+s*(wh-TOP+40);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(Math.round(x/QAP)*QAP,Math.round(y/QAP)*QAP,QAP,QAP)}
  if(u>.5){const q=clamp((u-.5)/1.4,0,1),e=1-Math.pow(1-q,3),y=CY-20-(1-e)*300;drawMon(ctx,sp(QUA_ID()),CX,y,1.45*SPR_K,{lx:0,ly:1});if(u>1.6)iceWings(CX,y,1.4*Math.min(1,(u-1.6)/.5),t,Math.min(1,(u-1.6)/.3))}
  if(u>2.6&&!F.msgd){F.msgd=1;msg('Quazuix · Légendaire')}return}
 drawAurora(t,F.aur?Math.min(4,1+(now-F.aur)/600):.6);
 if(F.ph==='fight'&&w&&!w.daze){iceWings(w.x,w.y,quaPh(w)===3?1.15:1,t,.85);
  /* la buée du vrai */
  if(F.fakes.length)for(let k=0;k<3;k++){const q=(t*1.4+k/3)%1;ctx.globalAlpha=(1-q)*.6;ctx.fillStyle='#ffffff';ctx.fillRect(Math.round((w.x+10+q*12)/QAP)*QAP,Math.round((w.y-6-q*10)/QAP)*QAP,QAP*2,QAP*2)}ctx.globalAlpha=1;
  /* les faux reflets : sans ombre ni buée */
  for(const f of F.fakes){if(!f.alive)continue;ctx.save();ctx.globalAlpha=.9+.06*Math.sin(t*9+f.x);drawMon(ctx,sp(QUA_ID()),f.x,f.y+Math.sin(t*2+f.x)*6,1.45*SPR_K,{sh:w.sh,lx:Math.cos(t),ly:.3,noAura:true});iceWings(f.x,f.y,1,t,.8);if(Math.sin(t*3+f.y)>.7){ctx.fillStyle='rgba(230,250,255,.7)';ctx.fillRect(Math.round((f.x-14)/QAP)*QAP,Math.round((f.y-20)/QAP)*QAP,QAP,QAP*4)}ctx.restore()}
  if(F.flash&&now-F.flash<400){ctx.fillStyle=`rgba(230,248,255,${.5*(1-(now-F.flash)/400)})`;ctx.fillRect(-200,0,ww+400,wh+200)}}
 /* blizzard de la phase 3 */
 if(F.bl>0){const k=F.bl*(.75+.25*Math.sin(t*1.7)),g=ctx.createRadialGradient(P.x,P.y,100,P.x,P.y,260);g.addColorStop(0,'rgba(220,235,250,0)');g.addColorStop(1,`rgba(220,235,250,${.9*k})`);ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh+200);
  ctx.fillStyle=`rgba(255,255,255,${.6*k})`;for(let i=0;i<80;i++){const ph=(i*.173+t*1.6)%1,x=((i*131.7)%(ww+300))-150+ph*500,y=TOP+(i*71.3)%(wh-TOP)+ph*140;ctx.fillRect(Math.round(x/QAP)*QAP,Math.round(y/QAP)*QAP,QAP*3,QAP)}}
 if(F.flee){const u=(now-F.flee.t0)/1000;if(u<1.2){const e=u/1.2;ctx.save();ctx.globalAlpha=1-e;drawMon(ctx,sp(F.flee.id),F.flee.x,F.flee.y-e*e*360,1.45*SPR_K*(1-e*.4),{sh:F.flee.sh,lx:0,ly:-1});iceWings(F.flee.x,F.flee.y-e*e*360,1,t,1-e);ctx.restore()}}
 if(F.plume&&!F.plume.done){const p=F.plume,u=(now-p.t0)/1000,q=Math.min(1,u/1.7),y=p.y-220*(1-q),x=p.x+Math.sin(u*5)*24*(1-q);drawIcePlume(x,y,Math.sin(u*4)*.6,t)}}
function drawIcePlume(x,y,rot,t){const p=QAP;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const g=ctx.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(190,240,255,.5)');g.addColorStop(1,'rgba(190,240,255,0)');ctx.fillStyle=g;ctx.fillRect(-26,-26,52,52);
 for(let j=-6;j<=6;j++){const wd=Math.round((6-Math.abs(j))*.6+1);for(let i=-wd;i<=wd;i++){ctx.fillStyle=i===0?'#ffffff':Math.abs(i)===wd?'#6aa8d0':(i+j)%3===0?'#e8fbff':'#bfe6fa';ctx.fillRect(i*p,j*p,p,p)}}ctx.fillStyle='#9ab8d8';ctx.fillRect(0,7*p,p,p*3);ctx.restore()}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);try{if(glaOn()&&r.type==='legende')quaFloorFx(r,t)}catch(e){logErr('quaF',e)}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{quaOverFx(t)}catch(e){logErr('quaO',e)}}}
/* ---- mode test (en attendant la colonne de l'étape 5) ---- */
function tstQuaFight(){if(!glaOn()){G.test=true;G.leg={k:'quazuix',st:'glacier',full:true};G.floor=GLAF-1;G.mode='play';nextFloor()}const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');G.rooms[k].cleared=false;G.quaF=null;G.leg.fight=null;enter(k,[1,0])}
