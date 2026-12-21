/* Capture Donjon — jeu/quazuix-gardien.js */
/* ================= quête de Quazuix, étape 2 : le gardien Salzuor (couche 7) et le mur de glace =================
   · Si l'on arrive dans la salle du boss de la couche 7 avec l'Orbe de glace incomplète (G.leg quazuix 'orbe', porteur
     en vie), le boss habituel est remplacé par le gardien : Salzuor (Eau / Glace), géant et corrompu, l'autre moitié
     de l'orbe incrustée au front. On ne peut pas le capturer.
   · Apparition (3 s) : l'orbe vibre, le givre gagne le sol, Salzuor surgit de la glace en rugissant.
   · Attaques : vague qui traverse la salle avec une brèche pour passer · pics de glace en ligne (annoncés) ·
     bulles gelantes qui laissent des flaques glissantes. Sous 50 % : il plonge sous la glace (invulnérable) et
     ressurgit sous toi, annoncé par une ombre qui grossit.
   · Défaite : la corruption s'échappe en fumée, il redevient normal, l'éclat file compléter l'orbe (G.leg.full),
     il s'incline et s'en va ; il laisse la clé de la couche 7. Puis les murs gèlent et le pan de mur opposé à
     l'entrée s'ouvre (vers la couche de glace : étape 3) ; l'escalier normal reste au centre.
   · Flaques glissantes : on y garde son élan (G.sv), comme sur le sol de glace de la couche de Quazuix. */
const GUARD_ID=131,GUARD_F=7,GUARD_IN=3,GDP=3;
const guardOK=()=>quaOn()&&G.leg.st==='orbe'&&!!iceOrbCarrier()&&!iceOrbCarrier().ko;
/* ---- le boss remplacé par le gardien ---- */
{const o=initBoss;initBoss=function(r){if(G.floor===GUARD_F&&guardOK()){const bk=r.bk||bossOfFloor(G.floor);r.boss={ph:'wait',guard:true,bk,name:'Salzuor, le gardien',started:true};r.bkG=bk;return}o(r)}}
{const o=enter;enter=function(k,d){o(k,d);const r=R();if(!r||r.type!=='boss'||!r.boss||!r.boss.guard||r.cleared)return;if(!guardOK()){r.boss=null;r.enemies=[];initBoss(r);r.boss.started=true;bossTalk(r,r.boss.intro,()=>startBoss(r));return}if(r.boss.ph==='wait')guardIntro(r)}}
function guardIntro(r){r.boss.ph='intro';G.gdF={r,t0:performance.now(),waves:[],puddles:[],cd:1.4,last:'',shadow:null};G.noFire=true;atkSnd('rumble',null,null,1.4);msg('L\'Orbe de glace se met à vibrer…')}
function guardSpawn(r){const F=G.gdF,lv=lvlRef()+5,base=4*1.15*(1+.18*(lv-1)),hp=base*7*1.5*(1+.08*(G.floor-1))*1.35;
 const e={kind:'guard',id:GUARD_ID,x:CX,y:CY-50,r:44,hp,max:hp,lvl:lv,t:0,face:1,burn:0,psn:0,slow:0,para:0,frz:0,flash:0,sht:0,tx:CX,ty:CY-50};r.enemies.push(e);F.e=e;r.boss.ph='fight';G.noFire=false;G.bossHits=0;
 cry(sp(GUARD_ID),true,1.3);G.shake=.35;burst(e.x,e.y,'#bfe6ff',34,240);burst(e.x,e.y,'#3a2050',20,180);msg('Salzuor, le gardien corrompu, défend l\'autre moitié de l\'orbe !')}
/* ---- la boucle ---- */
{const o=update;update=function(dt){const p0x=P.x,p0y=P.y;o(dt);try{guardLoop(dt);slipUpd(p0x,p0y)}catch(e){logErr('gardien',e)}}}
{const o=killEnemy;killEnemy=function(e){if(e&&e.kind==='guard'){if(e.dead)return;e.dead=true;e.hp=0;guardDefeat(R(),e);return}o(e)}}
{const o=updEnemy;updEnemy=function(r,e,dt){if(e.kind==='guard'){guardAI(r,e,dt);return}o(r,e,dt)}}
function guardLoop(dt){const F=G.gdF,r=F&&F.r;if(!F)return;if(R()!==r){G.gdF=null;return}const now=performance.now();
 if(r.boss&&r.boss.ph==='intro'){const u=(now-F.t0)/1000,once=(k,f)=>{if(!F['s'+k]&&u>=k){F['s'+k]=1;f()}};once(.8,()=>{atkSnd('tink');atkSnd('rise',null,null,.8)});once(1.8,()=>{atkSnd('thud');G.shake=.3;burst(CX,CY-50,'#e8fbff',20,200)});if(u>=GUARD_IN)guardSpawn(r);return}
 if(F.e&&F.e.hp<=0&&!F.e.dead&&r.boss.ph==='fight'){killEnemy(F.e)}
 /* vagues, flaques, ombre de plongée */
 for(const w of F.waves){w.t+=dt;if(w.t<w.warn)continue;w.pos+=w.dir*w.v*dt;const inB=w.ax==='x'?Math.abs(P.x-w.pos)<22:Math.abs(P.y-w.pos)<22,lat=w.ax==='x'?P.y:P.x;if(inB&&!(lat>w.g0&&lat<w.g1)&&G.mode==='play')hurt('eau',w.lv)}
 F.waves=F.waves.filter(w=>w.ax==='x'?(w.pos>IX0-40&&w.pos<IX1+40):(w.pos>IY0-40&&w.pos<IY1+40));
 F.puddles=F.puddles.filter(q=>(q.l-=dt)>0);
 if(F.def)guardDefUpd(r,F,dt)}
function guardAI(r,e,dt){const F=G.gdF;if(!F||r.boss.ph!=='fight')return;e.t+=dt;e.flash=Math.max(0,e.flash-dt);const ph2=e.hp<e.max*.5,f=(e.frz>0?.4:e.slow>0?.6:1)*(e.para>0?.4:1);
 if(ph2&&!F.p2){F.p2=1;cry(sp(GUARD_ID),true,1.4);G.shake=.3;burst(e.x,e.y,'#bfe6ff',30,220);msg('Salzuor rugit : la glace se fissure sous tes pieds !')}
 /* plongée */
 if(F.dive){const D=F.dive;D.t+=dt;if(D.st==='down'){if(D.t>.5){D.st='hunt';D.t=0;e.under=true;e.x=-9999;e.y=-9999}}
  else if(D.st==='hunt'){D.x+=(P.x-D.x)*Math.min(1,dt*2.2);D.y+=(P.y-D.y)*Math.min(1,dt*2.2);if(D.t>1.7){D.st='up';D.t=0;e.x=clamp(D.x,IX0+40,IX1-40);e.y=clamp(D.y,IY0+40,IY1-40);e.under=false;G.shake=.4;atkSnd('thud',e.x,e.y);burst(e.x,e.y,'#e8fbff',30,240);
    if(dist(P.x,P.y,e.x,e.y)<60)hurt('glace',e.lvl);for(let i=0;i<8;i++){const a=i*Math.PI/4;strike(e.x+Math.cos(a)*90,e.y+Math.sin(a)*90,26,.45,'glace',e.lvl)}}}
  else if(D.t>1.1){F.dive=null}return}
 /* déplacement lent */
 const t=e.t,ax=CX+Math.sin(t*.35)*((IX1-IX0)/2-120),ay=CY-40+Math.sin(t*.6)*60;e.x+=(ax-e.x)*Math.min(1,dt*.8*f);e.y+=(ay-e.y)*Math.min(1,dt*.8*f);e.face=P.x<e.x?-1:1;
 if(dist(P.x,P.y,e.x,e.y)<e.r+P.r-6&&G.mode==='play')hurt('eau',e.lvl);
 F.cd-=dt*(ph2?1.25:1)*(e.para>0?.5:1);if(F.cd>0)return;const pool=['wave','spikes','bubbles'].concat(ph2?['dive','dive']:[]).filter(k=>k!==F.last),k=window.ATK_FORCE||pick(pool);F.last=k;F.cd=ph2?2:2.5;shotLv=e.lvl;
 if(k==='wave'){const ax2=Math.random()<.5?'x':'y',dir=pick([-1,1]),span=ax2==='x'?[IY0,IY1]:[IX0,IX1],g=rnd(span[0]+70,span[1]-70),gw=ph2?62:80;
  F.waves.push({ax:ax2,dir,pos:ax2==='x'?(dir>0?IX0-20:IX1+20):(dir>0?IY0-20:IY1+20),v:ph2?300:250,g0:g-gw/2,g1:g+gw/2,t:0,warn:.9,lv:e.lvl});atkSnd('souffle',null,null,1.2)}
 if(k==='spikes'){const a0=Math.atan2(P.y-e.y,P.x-e.x),n=ph2?3:2;for(let j=0;j<n;j++){const a=a0+(j-(n-1)/2)*.35;for(let i=1;i<=9;i++)strike(e.x+Math.cos(a)*i*46,e.y+Math.sin(a)*i*46,22,.65+i*.07,'glace',e.lvl)}atkSnd('tink',e.x,e.y)}
 if(k==='bubbles'){const a0=Math.atan2(P.y-e.y,P.x-e.x);for(let i=0;i<5;i++){const a=a0+(i-2)*.32,b={x:e.x,y:e.y,vx:Math.cos(a)*120,vy:Math.sin(a)*120,r:11,l:2.2,c:'#bfe6ff',home:false,ty:'glace',lv:e.lvl,kind:'bubble',gb:1};G.eb.push(b)}atkSnd('bulle',e.x,e.y)}
 if(k==='dive'){F.dive={st:'down',t:0,x:P.x,y:P.y};atkSnd('whoosh',e.x,e.y);burst(e.x,e.y,'#bfe6ff',20,160)}}
/* les bulles gelantes : en éclatant (fin de vie), elles laissent une flaque glissante */
{const o=update;update=function(dt){const F=G.gdF,before=F?G.eb.filter(b=>b.gb):[];o(dt);if(!F||!F.puddles)return;for(const b of before)if((b.l<=0||!G.eb.includes(b))&&!b.pud){b.pud=1;F.puddles.push({x:clamp(b.x,IX0+20,IX1-20),y:clamp(b.y,IY0+20,IY1-20),r:36,l:9});burst(b.x,b.y,'#e8fbff',8,80)}}}
/* ---- glisser : flaques du gardien (et sol de glace de la couche de Quazuix, étape 3) ---- */
const SLIP_K=.86;
function onIce(x,y){const F=G.gdF;if(F&&F.r===R()&&F.puddles&&F.puddles.some(q=>dist(x,y,q.x,q.y)<q.r))return true;return typeof iceFloorAt==='function'&&iceFloorAt(x,y)}
{const o=moveP;moveP=function(dx,dy){if(!G.slipRaw&&onIce(P.x,P.y)&&!hasT(sp(act().id),'vol')){dx*=1-SLIP_K;dy*=1-SLIP_K}o(dx,dy)}}
function slipUpd(p0x,p0y){if(G.mode!=='play'){G.sv=null;return}const ice=onIce(P.x,P.y)&&!hasT(sp(act().id),'vol');if(ice&&G.sv){G.slipRaw=1;moveP(G.sv.x*SLIP_K,G.sv.y*SLIP_K);G.slipRaw=0}G.sv={x:P.x-p0x,y:P.y-p0y};if(Math.hypot(G.sv.x,G.sv.y)>30)G.sv=null}
{const o=enter;enter=function(k,d){o(k,d);G.sv=null}}
/* ---- défaite : purification, orbe complétée, salle gelée, mur ouvert ---- */
function guardDefeat(r,e){const F=G.gdF;r.boss.ph='done';G.eb=[];G.strikes=[];F.waves=[];F.dive=null;F.def={t:0,x:e.x>0?e.x:CX,y:e.y>0?e.y:CY-50};G.bWon=(G.bWon||0)+1;
 cry(sp(GUARD_ID),true,.9);G.shake=.4;burst(F.def.x,F.def.y,'#3a2050',30,200);msg('La corruption quitte Salzuor…')}
function guardDefUpd(r,F,dt){const D=F.def;D.t+=dt;const once=(k,f)=>{if(!D['s'+k]&&D.t>=k){D['s'+k]=1;f()}};
 once(1.6,()=>{cry(sp(GUARD_ID),false,1.1);burst(D.x,D.y,'#e8fbff',20,160);msg('Libéré, Salzuor retrouve son calme')});
 once(2.4,()=>{D.shard={t0:performance.now()};atkSnd('rise')});
 once(3.3,()=>{G.leg.full=true;burst(P.x,P.y,'#e8fbff',30,220);burst(P.x,P.y,'#9be7ff',20,180);atkSnd('chime');atkSnd('ring');try{jingle('level')}catch(_){}msg('L\'éclat rejoint ton orbe : l\'Orbe de glace est complète !')});
 once(4.4,()=>{const kid=r.bkG;if(kid&&!(G.keys||[]).includes(kid))gainKey(kid,D.x,D.y+20);gainXp(45,lvlRef()+5,D.x,D.y)});
 once(5.4,()=>{D.gone=1;burst(D.x,D.y,'#bfe6ff',14,120)});
 once(5.8,()=>{iceDoorOpen(r)});
 once(9.2,()=>{clearRoom(r);openStairs(r,G.cur);saveRun()})}
/* le mur opposé à l'entrée gèle puis s'ouvre */
function iceDoorOpen(r){const L=G.leg,d=lavaSide(r),c=iceOrbCarrier();Object.assign(L,{st:'porte',tk:G.cur,dx:d[0],dy:d[1],t0:performance.now()});if(c)c.orb=null;G.shake=.3;atkSnd('rumble',null,null,1.6);atkSnd('tink');msg('Un froid intense envahit la salle… les murs gèlent !');
 setTimeout(()=>{if(R()===r){atkSnd('ring');G.shake=.35;msg('La glace se fend : un passage s\'ouvre dans le mur !')}},2200);saveRun()}
const ICE_T={frost:2.2,open:3.2};
function iceDoorPt(){const L=G.leg,dx=L.dx||0,dy=L.dy||(dx?0:-1);return dx===1?[IX1,CY]:dx===-1?[IX0,CY]:dy===1?[CX,IY1]:[CX,IY0]}
function iceDoorUpd(){const L=G.leg;if(!quaOn()||L.st!=='porte'||G.cur!==L.tk||G.mode!=='play')return;if(performance.now()-(L.t0||0)<ICE_T.open*1000)return;const[x,y]=iceDoorPt();if(dist(P.x,P.y,x,y)<P.r+20)startGlacier()}
{const o=update;update=function(dt){o(dt);try{iceDoorUpd()}catch(e){logErr('porteGlace',e)}}}
/* le passage mène à la couche de glace (étape 3 : toboggan et Cœur du Glacier) */
function startGlacier(){const L=G.leg;if(G.mode!=='play'||G.desc)return;L.st='glacier';const[x,y]=iceDoorPt();G.trap={x,y,side:1};saveRun();startDescend()}
{const o=newGame;newGame=function(id,snap){o(id,snap);G.gdF=null;G.sv=null;const L=G.leg;if(L&&L.k==='quazuix'&&L.st==='porte'){if(!L.tk||!G.rooms[L.tk])L.st='passe';else L.t0=performance.now()-ICE_T.open*1000-100}
 if(G.rooms)for(const r of Object.values(G.rooms))if(r.type==='boss'&&r.init&&!r.cleared&&r.boss){if(r.boss.guard){r.boss.ph='wait';r.enemies=[]}else if(G.floor===GUARD_F&&guardOK()){const bk=r.bk||r.boss.bk||bossOfFloor(G.floor);r.enemies=[];r.boss={ph:'wait',guard:true,bk,name:'Salzuor, le gardien',started:true};r.bkG=bk}}}}
{const o=packLeg;packLeg=function(){const p=o();if(p&&G.leg)p.full=!!G.leg.full;return p}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&r.leg&&x&&x.leg){r.leg.full=!!x.leg.full;if(x.leg.st==='glacier')r.leg.st='glacier'}return r}}
/* ---- dessin ---- */
function drawGuardBody(x,y,s,t,corr,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+30*s,48*s,14*s,0,0,7);ctx.fill();
 if(corr>0){const g=ctx.createRadialGradient(x,y,10,x,y,80*s);g.addColorStop(0,`rgba(70,20,100,${.45*corr})`);g.addColorStop(1,'rgba(70,20,100,0)');ctx.fillStyle=g;ctx.fillRect(x-80*s,y-80*s,160*s,160*s)}
 drawMon(ctx,sp(GUARD_ID),x,y+30*s,2.8*s*SPR_K,{corrupt:corr>.5,lx:Math.sin(t*.7)*.5,ly:.5});
 if(corr>0)for(let k=0;k<6;k++){const q=(t*.7+k/6)%1;ctx.globalAlpha=a*(1-q)*.6*corr;ctx.fillStyle=k%2?'#5a2a80':'#3a1a5a';ctx.fillRect(Math.round((x-30+k*12+Math.sin(t*2+k)*5)/GDP)*GDP,Math.round((y-20-q*60)/GDP)*GDP,GDP*2,GDP*2)}
 ctx.restore()}
function drawShard(x,y,t,s){const p=GDP,g=ctx.createRadialGradient(x,y,1,x,y,18*s);g.addColorStop(0,'rgba(200,245,255,.8)');g.addColorStop(1,'rgba(200,245,255,0)');ctx.fillStyle=g;ctx.fillRect(x-18*s,y-18*s,36*s,36*s);
 for(let j=-3;j<=3;j++){const w=3-Math.abs(j);for(let i=0;i<=w;i++){ctx.fillStyle=i===0?'#ffffff':(j<0?'#cfefff':'#9be7ff');ctx.fillRect(Math.round(x/p)*p+i*p,Math.round(y/p)*p+j*p,p,p)}}}
{const o=drawEnemy;drawEnemy=function(e){if(e.kind!=='guard'){o(e);return}if(e.under)return;const t=performance.now()/1000;drawGuardBody(e.x,e.y,1,t,1,1);if(e.flash>0){ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();ctx.restore()}drawShard(e.x+e.face*6,e.y-52,t,1)}}
function guardFx(t){const F=G.gdF,r=R(),L=G.leg;if(F&&F.r===r){const now=performance.now();
  if(r.boss&&r.boss.ph==='intro'){const u=(now-F.t0)/1000,fr=Math.min(1,u/1.6);ctx.save();ctx.globalAlpha=.5*fr;for(let k=0;k<60;k++){const a=k*.105,rr=(30+((k*37)%40))+fr*300;ctx.fillStyle=k%2?'#e8fbff':'#bfe6ff';ctx.fillRect(Math.round((P.x+Math.cos(a)*rr)/GDP)*GDP,Math.round((P.y+Math.sin(a)*rr*.6)/GDP)*GDP,GDP*2,GDP)}ctx.restore();
   if(u>1.8){const q=Math.min(1,(u-1.8)/1),e2=1-Math.pow(1-q,3);ctx.save();ctx.beginPath();ctx.rect(-200,0,worldW()+400,CY-50+40);ctx.clip();drawGuardBody(CX,CY-50+60*(1-e2),1,t,1,1);ctx.restore();drawShard(CX+6,CY-90+60*(1-e2),t,1)}}
  for(const q of F.puddles||[]){const a=Math.min(1,q.l/1.2);ctx.save();ctx.globalAlpha=a*.85;for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i/6,j/4);if(d>1)continue;ctx.fillStyle=d>.8?'#8ccff0':(i+j)%4===0?'#ffffff':'#cfefff';ctx.fillRect(Math.round(q.x/GDP)*GDP+i*GDP*2,Math.round(q.y/GDP)*GDP+j*GDP*2,GDP*2,GDP*2)}ctx.restore()}
  for(const w of F.waves){const warn=w.t<w.warn,a=warn?.35+.3*Math.sin(t*20):1;ctx.save();ctx.globalAlpha=a;const len=w.ax==='x'?[IY0,IY1]:[IX0,IX1];
   for(let s=len[0];s<len[1];s+=GDP*2){if(s>w.g0&&s<w.g1)continue;for(let k=-3;k<=3;k++){const pos=w.pos+k*GDP*2,c=Math.abs(k)===3?'#e8fbff':k%2?'#5ab0e4':'#8fd4f6';ctx.fillStyle=warn?'rgba(255,80,64,.6)':c;if(w.ax==='x')ctx.fillRect(Math.round((warn?(w.dir>0?IX0+6:IX1-12):pos)/GDP)*GDP,s,GDP*2,GDP*2);else ctx.fillRect(s,Math.round((warn?(w.dir>0?IY0+6:IY1-12):pos)/GDP)*GDP,GDP*2,GDP*2)}}
   ctx.strokeStyle='rgba(180,255,180,.9)';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();if(w.ax==='x'){const x0=warn?(w.dir>0?IX0+10:IX1-10):w.pos;ctx.moveTo(x0,w.g0);ctx.lineTo(x0,w.g1)}else{const y0=warn?(w.dir>0?IY0+10:IY1-10):w.pos;ctx.moveTo(w.g0,y0);ctx.lineTo(w.g1,y0)}ctx.stroke();ctx.setLineDash([]);ctx.restore()}
  if(F.dive&&F.dive.st==='hunt'){const D=F.dive,q=D.t/1.7;ctx.fillStyle=`rgba(10,20,40,${.2+.4*q})`;ctx.beginPath();ctx.ellipse(D.x,D.y,20+40*q,8+16*q,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,80,64,${.4+.5*q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(D.x,D.y,60,24,0,0,7);ctx.stroke()}
  if(F.def){const D=F.def,u=D.t;if(!D.gone){const corr=Math.max(0,1-u/1.6),sc=1-.35*Math.min(1,u/2),bow=u>4.6?Math.sin((u-4.6)*3)*4:0,a=u>5?Math.max(0,1-(u-5)/.4):1;drawGuardBody(D.x,D.y+bow,sc,t,corr,a);
    if(u<2){for(let k=0;k<10;k++){const q=(u*1.5+k/10)%1;ctx.globalAlpha=(1-q)*.7;ctx.fillStyle=k%2?'#3a2050':'#5a3a70';ctx.fillRect(Math.round((D.x-30+k*7+Math.sin(t*3+k)*6)/GDP)*GDP,Math.round((D.y-20-q*90)/GDP)*GDP,GDP*3,GDP*2)}ctx.globalAlpha=1}
    if(!D.shard)drawShard(D.x+6,D.y-40*sc,t,1)}
   if(D.shard){const q=Math.min(1,(now-D.shard.t0)/900),c=iceOrbCarrier(),tx=c&&G.team[G.act]===c?P.x:c?c.fx:P.x,ty=c&&G.team[G.act]===c?P.y:c?c.fy:P.y;if(q<1){const x=D.x+(tx-D.x)*q,y=D.y-40+(ty-D.y+40)*q-Math.sin(q*Math.PI)*80;for(let k=1;k<5;k++){const qq=Math.max(0,q-k*.04);ctx.globalAlpha=.5-k*.1;drawShard(D.x+(tx-D.x)*qq,D.y-40+(ty-D.y+40)*qq-Math.sin(qq*Math.PI)*80,t,.8)}ctx.globalAlpha=1;drawShard(x,y,t,1.2)}}}}
 /* la salle gèle, le mur s'ouvre */
 if(quaOn()&&(L.st==='porte'||L.st==='glacier')&&G.cur===L.tk)drawIceDoor(t)}
function drawIceDoor(t){const L=G.leg,u=(performance.now()-(L.t0||0))/1000,fr=Math.min(1,u/ICE_T.frost),op=clamp((u-ICE_T.frost)/(ICE_T.open-ICE_T.frost),0,1),p=GDP;
 /* givre sur tous les murs */
 ctx.save();ctx.globalAlpha=.75*fr;const R0=mulberry(77);for(let k=0;k<160;k++){const side=k%4,s=R0(),dep=R0()*WT*fr;let x,y;if(side===0){x=IX0+s*(IX1-IX0);y=IY0-dep}else if(side===1){x=IX0+s*(IX1-IX0);y=IY1+dep}else if(side===2){x=IX0-dep;y=IY0+s*(IY1-IY0)}else{x=IX1+dep;y=IY0+s*(IY1-IY0)}ctx.fillStyle=k%3?'#e8fbff':'#9be7ff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*2,p*2)}ctx.restore();
 /* le passage dans le mur */
 if(op>0){const[x,y]=iceDoorPt(),dx=L.dx||0,dy=L.dy||(dx?0:-1),vert=dx!==0,hw=36;
  /* l'ouverture sombre, en forme d'arche, puis l'arche de glace autour (même dessin que la cascade figée) */
  for(let a=-42;a<42;a+=p)for(let s=0;s<48;s+=p){if(Math.pow(Math.abs(a+p/2)/(42*op+1),2.7)+Math.pow((s+p/2)/(48*op+1),2.7)>1)continue;ctx.fillStyle=s<15?'#1a3a5a':s<33?'#0e2238':'#08121e';if(vert)ctx.fillRect(x+(dx>0?s:-s-p),y+a,p,p);else ctx.fillRect(x+a,y+(dy>0?s:-s-p),p,p)}
  drawIceArch(x,y,[dx,dy],t,op);
  for(let k=0;k<10;k++){const q=(t*.5+k/10)%1;ctx.globalAlpha=(1-q)*.5;ctx.fillStyle='#e8f6ff';const xx=x-(dx*q*40)+(vert?0:Math.sin(k*2)*hw*.8),yy=y-(dy*q*40)+(vert?Math.sin(k*2)*hw*.8:0);ctx.fillRect(Math.round(xx/p)*p,Math.round(yy/p)*p,p*2,p)}ctx.globalAlpha=1;
  if(op>=1&&L.st==='porte'&&dist(P.x,P.y,x,y)<170){ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.fillStyle='#e8fbff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText('Entrer dans le passage gelé',x-dx*80,y-dy*60+(dx?-46:0));ctx.globalAlpha=1}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{guardFx(t)}catch(e){logErr('gardienD',e)}}}
/* bandeau du gardien (remplace celui du boss) */
{const o=drawBossBanner;drawBossBanner=function(r){const b=r.boss;if(!b||!b.guard){o(r);return}const F=G.gdF,e=F&&F.e;if(b.ph!=='fight'||!e||e.dead)return;const acc='#9be7ff',x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,t=performance.now()/1000;
 foePlate(x,y,bw,bh,acc,731);portraitMedal(x+34,y+bh/2,22,acc,()=>{drawMon(ctx,sp(GUARD_ID),x+34,y+bh/2+16,.8*SPR_K,{corrupt:true,still:true})},{pulse:true});
 const lx=x+68,tw=bw-68-20;goldTxt(b.name,lx,y+20,16,'left','#e8fbff');ctx.font=FF(12.5,400);ctx.textAlign='right';ctx.fillStyle='#9ab0d8';ctx.fillText(e.under?'sous la glace…':e.hp<e.max*.5?'gardien · enragé':'gardien corrompu',lx+tw,y+19.5);
 const by=y+bh-18;ctx.fillStyle='#0b0810';ctx.fillRect(lx,by,tw,9);const f=Math.max(0,e.hp/e.max);for(let q=0;q<tw*f;q+=3){ctx.fillStyle=(q/3)%2?'#6ac8f0':'#8fd8f8';ctx.fillRect(lx+q,by,3,9)}ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(lx,by,tw*f,2)}}
/* musique de boss pendant le combat */
{const o=musicWant;musicWant=function(){const F=G.gdF;if(F&&G.team&&F.r===R()&&F.r.boss){if(F.r.boss.ph==='intro')return null;if(F.r.boss.ph==='fight')return'boss'}return o()}}
