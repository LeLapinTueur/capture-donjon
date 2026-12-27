/* Capture Donjon — jeu/croo-monde.js */
/* ================= quête de Croo (étape 3) : son monde, trois manches, la capture =================
   Actif quand G.lab.st==='croo' (G.floor===11), une seule salle. État du jeu dans G.crF (non sauvegardé), avancé par dt.
   Pas un combat : ni tirs ni capacités. Une erreur coûte des PV comme un coup normal.
   1. Chat perché : de planète en planète (marcher vers le bord fait sauter, on est intouchable en l'air) ; attraper Croo
      3 fois. Il sème des étoiles et en lance.
   2. La ronde : des anneaux d'étoiles partent du centre ; se placer dans l'ouverture.
   3. À toi de te cacher : un rayon tourne autour de Croo ; rester dans l'ombre des petites lunes, qui bougent et s'éteignent.
   Ensuite il pose sa couronne (écran ALERTE) : 3 essais, sans limite de temps. Il offre une Hyper Cupule, et chaque manche
   réussie sans être touché augmente la chance de capture de 35 % (F.pure = 0 à 3).
   Équipe K.O., échec ou capture : toujours l'écran de victoire. Quitter : on rejoue depuis le début ; pendant la capture,
   il est reparti. Chromatique : jamais la première fois, puis 1/16 à 1/4 selon les manches parfaites (×2 avec le Prisme). */
const CRWF=11,CRWP=3;let CRWL=null;
const crwOn=()=>{const L=G&&(G.lab||CRWL);return!!(L&&L.st==='croo'&&G.floor===CRWF)};
BIOMES.croo={n:'Chez Croo',floor:'#5a2a7a',wall:'#2a1240',line:'rgba(255,200,240,.06)',rock:['#e070b8','#8a306e','#ffd8f4'],pit:'rgba(255,140,220,.5)',door:'#ff9ee2'};
{const o=biomeOf;biomeOf=function(f){return f===CRWF&&crwOn()?'croo':o(f)}}
{const o=genFloor;genFloor=function(){if(!crwOn())return o.apply(this,arguments);G.rooms={'0,0':{gx:0,gy:0,type:'legende',cleared:false}};G.roomsFloor=G.floor;G.trap=null;G.rumor=false}}
{const o=initRoom;initRoom=function(r){if(!crwOn())return o(r);r.init=true;r.enemies=[];r.pick=[];r.items=[];r.grid=new Array(COLS*ROWS).fill(0);connected(r)}}
function enterCroo(){G.lab={st:'croo',roll:Math.random(),fight:'on',how:null};G.desc=null;G.mode='play';G.floor=CRWF;G.won=true;G.trap=null;G.crF=null;for(const m of G.team){m.endured=false;m.berried=false;m.ups=0;m.capMsg=false;if(!m.ko)m.hp=Math.min(m.max,m.hp+2)}genFloor();enter('0,0',null);resumePlay();saveRun()}
/* ---- les planètes ---- */
const CRW_PL=[[-285,-105,46],[-130,-140,42],[20,-126,46],[172,-138,42],[292,-84,46],[-214,22,42],[-60,6,52],[98,12,46],[238,44,48],[-288,132,44],[-126,140,44],[38,140,48],[182,152,42],[306,152,40]];
const crwBig=()=>[{x:CX,y:CY,r:206,k:0,big:1}],crwMany=()=>CRW_PL.map(([x,y,r],i)=>({x:CX+x,y:CY+y,r,k:i}));
const adif=(a,b)=>{let d=(a-b)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
function crwMove(dx,dy){const F=G.crF;if(!F||P.hop||F.lock)return;const D=F.pl[F.cur]||F.pl[0];let x=P.x+dx,y=P.y+dy;const d=dist(x,y,D.x,D.y),lim=D.r-10;
 if(F.inner&&d<F.inner){const a=Math.atan2(y-D.y,x-D.x);P.x=D.x+Math.cos(a)*F.inner;P.y=D.y+Math.sin(a)*F.inner;return}
 if(d<=lim){P.x=x;P.y=y;return}const l=Math.hypot(dx,dy)||1,nx=(x-D.x)/d,ny=(y-D.y)/d;
 if(F.pl.length>1&&(dx*nx+dy*ny)/l>.55){const a=Math.atan2(dy,dx);let best=-1,bs=1e9;F.pl.forEach((q,i)=>{if(i===F.cur)return;const g=dist(q.x,q.y,D.x,D.y),f=Math.abs(adif(Math.atan2(q.y-P.y,q.x-P.x),a));if(g>225||f>.85)return;const s=g+f*150;if(s<bs){bs=s;best=i}});if(best>=0){crwHop(best);return}}
 P.x=D.x+nx*lim;P.y=D.y+ny*lim}
function crwHop(j){const F=G.crF,q=F.pl[j],a=Math.atan2(P.y-q.y,P.x-q.x);P.hop={x0:P.x,y0:P.y,x1:q.x+Math.cos(a)*(q.r-18),y1:q.y+Math.sin(a)*(q.r-18),t:0,d:.34,j};atkSnd('whoosh',P.x,P.y);burst(P.x,P.y+10,'#ffd8f4',6,70)}
{const o=moveP;moveP=function(dx,dy){if(crwOn()){crwMove(dx,dy);return}o(dx,dy)}}
{const o=useAbility;useAbility=function(i){if(crwOn())return;o(i)}}
/* ---- déroulé ---- */
const CRW_T={r1:['1 · Chat perché','Attrape Croo trois fois, de planète en planète'],r2:['2 · La ronde','Passe par l\'ouverture de chaque anneau'],r3:['3 · À toi de te cacher','Reste dans l\'ombre des lunes']};
const CRW_END={r1:'Déjà ?! Tu cours vite !',r2:'Ohhh, tu danses bien !',r3:'…Je ne t\'ai pas trouvé !'};
function crwStart(ph){const r=R();G.crF={r,ph,t:0,T:0,pl:crwBig(),cur:0,inner:0,lock:false,c:{x:CX+70,y:CY-6},st:[],mines:[],rings:[],bl:[],hits:0,pure:0,say:null,done:0};r.wild=null;r.cap=null;P.hop=null;P.x=CX-70;P.y=CY+10;return G.crF}
function crwCard(F,ph){F.ph='card';F.next=ph;F.t=0;F.lock=true;F.st=[];F.mines=[];F.rings=[];F.bl=[];F.inner=0;F.pl=ph==='r1'?crwMany():crwBig();F.cur=ph==='r1'?6:0;F.px=P.x;F.py=P.y;F.cx0=F.c.x;F.cy0=F.c.y;F.tx=ph==='r1'?CX-60:CX;F.ty=ph==='r1'?CY+6:CY+(ph==='r3'?166:140);F.ctx=ph==='r1'?F.pl[4].x:CX;F.cty=ph==='r1'?F.pl[4].y:CY;P.hop=null;F.say=null;atkSnd('ring');for(let k=0;k<6;k++)burst(CX+rnd(-280,280),CY+rnd(-160,160),k%2?'#ffe066':'#ff9ee2',10,120)}
function crwBegin(F,ph){F.ph=ph;F.t=0;F.lock=false;F.hits=0;atkSnd('chime');
 if(ph==='r1'){F.ci=4;F.catch=0;F.rest=.8;F.nh=0;F.diz=0;F.fan=2.4;F.react=0;F.ch=null}
 if(ph==='r2'){F.inner=50;F.n=0;F.next2=.4;F.ga=Math.PI/2}
 if(ph==='r3'){F.inner=128;F.b=-Math.PI/2;F.dir=Math.random()<.5?1:-1;F.w=clamp(1.15*crooSpd()/135,1.55,2.3);F.rev=3.4;F.bl=[0,1,2,3].map(i=>({a:Math.PI/2+i*Math.PI/2,al:1,st:'on',t:0}));F.od=.32;F.sw=3.4;F.dim=0}}
function crwWin(F){const ph=F.ph;F.ph='won';F.t=0;F.done++;F.last=ph;F.clean=F.hits===0;if(F.clean)F.pure++;F.st=[];F.mines=[];F.rings=[];F.lock=false;F.say=CRW_END[ph];crooLaugh(.09);try{jingle('level')}catch(_){}burst(F.c.x,F.c.y,'#ff9ee2',30,220);if(F.clean)txt(P.x,P.y-44,'Sans une égratignure !','#ffe066')}
function crwHit(F){const h=G.bossHits||0;hurt(null,1);if((G.bossHits||0)>h)F.hits++}
const CRW_SEQ=['r1','r2','r3'];
function crwUpd(dt){const r=R();if(!r)return;let F=G.crF;if(!F){if(r.cleared)return;F=crwStart('hello')}F.t+=dt;F.T+=dt;G.noFire=true;P.dash=null;G.pb=[];const once=(k,f)=>{if(!F['s'+F.ph+k]&&F.t>=k){F['s'+F.ph+k]=1;f()}};
 if(P.hop){const H=P.hop;H.t+=dt;const u=Math.min(1,H.t/H.d);P.x=H.x0+(H.x1-H.x0)*u;P.y=H.y0+(H.y1-H.y0)*u-Math.sin(u*Math.PI)*34;if(u>=1){F.cur=H.j;P.hop=null;P.x=H.x1;P.y=H.y1;atkSnd('tap');burst(P.x,P.y+10,'#ffb8ea',6,60)}}
 if(F.ph==='hello'){once(.5,()=>{F.say='Bienvenue chez moi !';crooLaugh(.08)});once(2.7,()=>{F.say='On joue ? Trois jeux, et je suis à toi !'});if(F.t>5.4)crwCard(F,'r1');return}
 if(F.ph==='card'){const u=clamp(F.t/1.1,0,1),e=u*u*(3-2*u);P.x=F.px+(F.tx-F.px)*e;P.y=F.py+(F.ty-F.py)*e-Math.sin(u*Math.PI)*60;F.c.x=F.cx0+(F.ctx-F.cx0)*e;F.c.y=F.cy0+(F.cty-F.cy0)*e-Math.sin(u*Math.PI)*90;if(F.t>3)crwBegin(F,F.next);return}
 if(F.ph==='won'){if(F.t>2.6){const i=CRW_SEQ.indexOf(F.last);if(i<2)crwCard(F,CRW_SEQ[i+1]);else{F.ph='bow';F.t=0;F.inner=0;F.say=null;F.pl=crwBig();F.cur=0;F.lock=false}}return}
 if(F.ph==='bow'){F.c.x+=(CX-F.c.x)*Math.min(1,dt*3);F.c.y+=(CY-24-F.c.y)*Math.min(1,dt*3);once(.3,()=>{F.say='Tu as gagné… Promis, c\'est promis !'});once(2.4,()=>{F.crown=1;F.say=null;atkSnd('chime');burst(F.c.x+46,F.c.y+26,'#ffe066',16,120)});once(3.4,()=>crwSpawn(F));return}
 if(F.ph==='fin'){if(F.t>3.8)crwOut(F.how==='capture'?'cap':'fuite');return}
 if(F.ph==='cap'){const w=r.wild;if(w){w.cd=99;w.dash=0;w.tt=9;w.tx=w.x=F.c.x;w.ty=w.y=F.c.y;r.timer=1e9}return}
 CRW_GO[F.ph](F,dt)}
const CRW_GO={
 r1(F,dt){const c=F.c,near=i=>F.pl.map((q,j)=>j).filter(j=>j!==i&&dist(F.pl[j].x,F.pl[j].y,F.pl[i].x,F.pl[i].y)<225);
  const go=(j,d,caught)=>{const q=F.pl[j];if(!caught)F.mines.push({x:c.x,y:c.y+8,l:5.5,t:0});/* pas d'étoile sous les pieds de qui vient de l'attraper */F.ch={x0:c.x,y0:c.y,x1:q.x,y1:q.y,t:0,d,j};atkSnd('blip',c.x,c.y)};
  if(F.ch){const H=F.ch;H.t+=dt;const u=Math.min(1,H.t/H.d);c.x=H.x0+(H.x1-H.x0)*u;c.y=H.y0+(H.y1-H.y0)*u-Math.sin(u*Math.PI)*(H.d>.5?110:42);if(u>=1){F.ci=H.j;F.ch=null;F.nh++;F.react=0;if(F.nh>=5-Math.min(2,F.catch)*0){F.nh=0;F.diz=.95}else F.rest=rnd(.5,.85)-.08*F.catch}}
  else{const same=(P.hop?P.hop.j:F.cur)===F.ci;if(F.diz>0)F.diz-=dt;else{F.rest-=dt;if(same)F.react+=dt;if(F.rest<=0||F.react>.27-.03*F.catch){const L=near(F.ci).map(j=>[j,dist(F.pl[j].x,F.pl[j].y,P.x,P.y)+rnd(0,90)]).sort((a,b)=>b[1]-a[1]);go(L[0][0],.36)}}
   if(!P.hop&&!F.ch&&dist(P.x,P.y,c.x,c.y)<P.r+22){F.catch++;burst(c.x,c.y,'#ff7ad8',26,210);atkSnd('chime');crooLaugh(.08);txt(c.x,c.y-40,['Un !','Deux !','Trois !'][F.catch-1],'#ffe066');if(F.catch>=3){crwWin(F);return}F.nh=0;F.diz=0;F.react=0;const L=F.pl.map((q,j)=>[j,dist(q.x,q.y,P.x,P.y)]).sort((a,b)=>b[1]-a[1]);go(L[ri(0,2)][0],.75,true)}}
  F.fan-=dt;if(F.fan<=0&&!F.ch){F.fan=2.3-.35*F.catch;const a=Math.atan2(P.y-c.y,P.x-c.x),n=3+F.catch;for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*.34;F.st.push({x:c.x,y:c.y,vx:Math.cos(q)*(125+15*F.catch),vy:Math.sin(q)*(125+15*F.catch),l:6})}atkSnd('chime',c.x,c.y,.4)}
  for(const m of F.mines){m.t+=dt;m.l-=dt;if(!P.hop&&m.t>.5&&dist(P.x,P.y+6,m.x,m.y)<P.r+7){m.l=0;burst(m.x,m.y,'#ffe066',14,130);crwHit(F);if(G.mode!=='play')return}}F.mines=F.mines.filter(m=>m.l>0);
  for(const s of F.st){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;if(!P.hop&&dist(P.x,P.y,s.x,s.y)<P.r+6){s.l=0;burst(s.x,s.y,'#ffe066',10,110);crwHit(F);if(G.mode!=='play')return}}F.st=F.st.filter(s=>s.l>0&&s.x>IX0-40&&s.x<IX1+40&&s.y>IY0-30&&s.y<IY1+30)},
 r2(F,dt){const N=13;F.c.y=CY-Math.abs(Math.sin(F.T*4.2))*8;F.next2-=dt;if(F.next2<=0&&F.n<N){const k=F.n/N;F.n++;F.next2=1.72-.5*k;const two=F.n>6&&F.n%3===0;F.ga+=(Math.random()<.5?-1:1)*rnd(.7,1.25+.45*k)*clamp(crooSpd()/240,.68,1.1);F.rings.push({R:26,v:96+34*k,g:two?[F.ga,F.ga+Math.PI]:[F.ga],w:.46-.1*k,rot:F.n>4?(Math.random()<.5?-1:1)*rnd(.1,.32):0,hit:0});atkSnd(F.n%2?'blip':'tink',CX,CY)}
  const d=dist(P.x,P.y,CX,CY),a=Math.atan2(P.y-CY,P.x-CX);for(const q of F.rings){q.R+=q.v*dt;q.g=q.g.map(g=>g+q.rot*dt);if(!q.hit&&Math.abs(q.R-d)<P.r*.55+4&&!q.g.some(g=>Math.abs(adif(a,g))<q.w)){q.hit=1;burst(P.x,P.y,'#ffe066',14,140);crwHit(F);if(G.mode!=='play')return}}F.rings=F.rings.filter(q=>q.R<222);if(F.n>=N&&!F.rings.length)crwWin(F)},
 r3(F,dt){const T=21;F.dim=Math.max(0,F.dim-dt);F.rev-=dt;if(F.rev<=.55&&!F.rv){F.rv=1;atkSnd('rise',CX,CY,.5)}if(F.rev<=0){F.rv=0;F.rev=rnd(3,4.6);F.dir*=-1;if(Math.random()<.5)F.od*=-1}
  const warm=clamp((F.t-1.4)/.6,0,1),slow=F.rev<.55?.25:1;F.b+=F.dir*F.w*slow*warm*dt;for(const b of F.bl){b.a+=F.od*dt;b.t+=dt;if(b.st==='blink'&&b.t>1.25){b.st='off';b.t=0;b.al=0}else if(b.st==='off'&&b.t>.35){let na=rnd(0,6.28);for(let k=0;k<20&&F.bl.some(q=>q!==b&&Math.abs(adif(q.a,na))<.75);k++)na=rnd(0,6.28);b.a=na;b.st='in';b.t=0}else if(b.st==='in'){b.al=Math.min(1,b.t/.4);if(b.al>=1)b.st='on'}}
  F.sw-=dt;if(F.sw<=0&&F.t<T-1.5){F.sw=2.9-.9*F.t/T;const on=F.bl.filter(b=>b.st==='on'),pa=Math.atan2(P.y-CY,P.x-CX);if(on.length){on.sort((x,y)=>Math.abs(adif(x.a,pa))-Math.abs(adif(y.a,pa)));const b=Math.random()<.6?on[0]:pick(on);b.st='blink';b.t=0;atkSnd('tap')}}
  F.two=F.t>T*.6;if(F.two&&!F.tw1){F.tw1=1;atkSnd('ring')}
  if(warm>=1){const a=Math.atan2(P.y-CY,P.x-CX);for(const o of F.two?[0,Math.PI]:[0])if(Math.abs(adif(a,F.b+o))<.085&&!crwShade(F,a)){crwHit(F);if(G.mode!=='play')return}}
  if(F.t>=T)crwWin(F)}};
const crwShade=(F,a)=>F.bl.some(b=>b.al>.5&&Math.abs(adif(b.a,a))<.225);
{const o=update;update=function(dt){o(dt);if(!G.team||!crwOn())return;try{if(G.mode==='play')crwUpd(dt)}catch(e){logErr('chez Croo',e)}if(G.mode==='over')crwOut('ko')}}
{const o=hurt;hurt=function(...q){const x=o(...q);if(G.mode==='over'&&crwOn())crwOut('ko');return x}}
{const o=jingle;jingle=function(k){if(k==='over'&&crwOn())return;o(k)}}
/* ---- la capture ---- */
function crwShinyP(n){const pr=G.team.some(m=>m.held==='prisme')?2*dexMul():dexMul();return Math.min(1,(1/16+(1/4-1/16)*clamp(n/3,0,1))*pr)}
function crwSpawn(F){const r=F.r;r.wsh=!!Store.caught[CROO_ID]&&(G.lab.roll||0)<crwShinyP(F.pure);G.hint=false;spawnWild(r,CROO_ID);const w=r.wild;Object.assign(w,{croo:true,x:F.c.x,y:F.c.y,r:26,cd:99,hp:1,dazed:true,daze:{t:Infinity,tries:0}});w.pers=null;r.timer=1e9;F.ph='cap';F.t=0;G.lab.fight='cap';G.balls.hyper++;r.encSeen=false;saveRun();openEncounter(r,'capture');
 setTimeout(()=>{if(G.crF===F)msg('Croo t\'offre une Hyper Cupule : tu as 3 essais, prends ton temps')},300)}
{const o=chance;chance=function(w,k){const c=o(w,k);return w&&w.croo&&G.crF?Math.min(1,c*(1+.35*G.crF.pure)):c}}
{const o=wildFaint;wildFaint=function(){const w=R()&&R().wild;if(w&&w.croo)return;return o()}}
{const o=dazeEnd;dazeEnd=function(r,w,why){if(w&&w.croo){w.daze=null;r.wild=null;r.cap=null;crwEnd('fuite');return}o(r,w,why)}}
{const o=finishCap;finishCap=function(r){const w=r.wild;if(!(w&&w.croo))return o(r);const sh=w.sh;o(r);G.pending=null;if(G.mode==='release')G.mode='play';crwEnd('capture',sh)}}
function crwEnd(how,sh){const F=G.crF;if(!F)return;F.ph='fin';F.t=0;F.how=how;F.shC=sh;F.crown=how==='capture'?1:0;F.say=how==='capture'?null:'Hi hi ! On rejouera !';if(G.lab){G.lab.fight='done';G.lab.how=how}F.r.cleared=true;saveRun();crooLaugh(.09);burst(F.c.x,F.c.y,'#ff9ee2',36,240);msg(how==='capture'?'Croo part à l\'aventure avec toi !':'Croo remet sa couronne et te fait un clin d\'œil')}
/* plus aucune Cupule face à une créature assommée sans limite de temps (tous les légendaires) : elle repart */
{const o=update;update=function(dt){o(dt);if(!G.team||!G.rooms||G.mode!=='play')return;const r=R(),w=r&&r.wild;if(!w||!w.daze||w.daze.t!==Infinity||r.cap||(G.proj&&G.proj.length)||BK.some(k=>G.balls[k]>0)||(r.pick||[]).some(p=>!p.dead&&/ball/.test(p.k))){G.noBall=0;return}G.noBall=(G.noBall||0)+dt;if(G.noBall>2.2){G.noBall=0;msg('Tu n\'as plus aucune Cupule…');dazeEnd(r,w,'tries')}}}
/* ---- retour en bas : jamais une défaite ---- */
const CRW_OUT=6.4;
function crwOut(why){if(G.desc&&G.desc.crw)return;const ko=G.team.every(m=>m.ko);if(ko)for(const m of G.team){m.ko=false;m.hp=1}const m=act();G.mode='descend';G.desc={crw:why,t:0,id:m.id===CROO_ID&&G.team.length>1?G.team[0].id:m.id,sh:m.shiny,csh:!!(G.crF&&G.crF.shC),hideP:true};G.noFire=false;P.hop=null;for(const k in keys)keys[k]=false;mouse.down=false;atkSnd('warble');clearRun()}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.crw){o(dt);return}d.t+=dt;if(d.t>=CRW_OUT)winNow()}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.crw){if(d.t>1)d.t=CRW_OUT;return}o()}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.crw){o();return}const t=d.t,k=Math.min(1,t/1.1),C=crooSkyCv();ctx.globalAlpha=k;ctx.imageSmoothingEnabled=false;ctx.drawImage(C,0,Math.round(330+t*30),CR_W,CR_V,0,0,CR_W*3,CR_V*3);ctx.globalAlpha=1;if(t<.9)return;const a=clamp(Math.min((t-.9)/.6,(CRW_OUT-t)/.5),0,1),y=H*.42+Math.sin(t*1.8)*9+(t-1)*7;ctx.save();ctx.globalAlpha=a;
 for(let i=0;i<24;i++){const v=(t*.7+i/24)%1;ctx.globalAlpha=a*(1-v);crooStar(SCX+Math.sin(i*2.3)*(40+v*90),y+30-v*190,i%5===0?2:1,i%3===0?'#ffffff':i%3===1?'#ffe066':'#ff9ee2')}ctx.globalAlpha=a;
 const cap=d.crw==='cap';drawMon(ctx,sp(d.id),SCX-(cap?52:0),y,2*SPR_K,{sh:d.sh,still:true,dir:'front',noShadow:true,hurt:d.crw==='ko'});if(cap)drawCroo(SCX+56,y-8-Math.abs(Math.sin(t*5))*9,1.9,{still:true,noShadow:true,sh:d.csh});
 const L={cap:['Croo redescend avec toi, et rit tout le long du chemin.','Ce matin-là, le ciel est resté rose jusqu\'à midi.'],fuite:['Les étoiles te déposent tout doucement devant la grotte.','Quelque part là-haut, quelqu\'un cherche déjà une nouvelle cachette.'],ko:['Croo te rattrape au vol, et te repose doucement en bas.','« On rejouera ! »']}[d.crw];ctx.textAlign='center';const tx=(s,yy,f,c)=>{ctx.font=F(f,600);ctx.strokeStyle='rgba(42,18,64,.85)';ctx.lineWidth=5;ctx.strokeText(s,SCX,yy);ctx.fillStyle=c;ctx.fillText(s,SCX,yy)};tx(L[0],H*.42+150,18,'#fff0fa');ctx.globalAlpha=Math.min(a,clamp((t-2.4)/.6,0,1));tx(L[1],H*.42+182,15,'#ffb8ea');ctx.restore()}}
/* ================= dessin ================= */
const CRWC={};
function crwBack(){const key='b'+worldW()+'x'+worldH();if(CRWC[key])return CRWC[key];const w=Math.ceil(worldW()/3),h=Math.ceil(worldH()/3),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),RN=mulberry(77151),px=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),a,b)};const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2e1450');gr.addColorStop(.5,'#5a2478');gr.addColorStop(1,'#8a3a8e');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let k=0;k<13;k++){const cx=RN()*w,cy=RN()*h,rx=26+RN()*50,ry=8+RN()*15,tl=(RN()-.5)*.6,c2=k%3===2?'rgba(140,150,255,.10)':'rgba(255,130,215,.10)';for(let y=-ry-20;y<=ry+20;y++)for(let x=-rx;x<=rx;x++){const d=Math.hypot(x/rx,(y-x*tl)/ry)+Math.sin(x*.21+k)*.1+Math.sin(x*.09+y*.3+k*2)*.1;if(d>1)continue;const X=Math.round(cx+x),Y=Math.round(cy+y);if(d>.7&&(X+Y)%2)continue;px(X,Y,1,1,c2)}}
 for(let k=0;k<260;k++){const x=RN()*w,y=RN()*h,b=RN();px(x,y,1,1,b<.5?'#ffffff':b<.75?'#ffe8a0':'#ffb8ea');if(b>.93){px(x-1,y,3,1,'#fff0fa');px(x,y-1,1,3,'#fff0fa')}}return CRWC[key]=c}
const CRW_COL=[['#e070b8','#a8408a','#ffd8f4'],['#7ac8e8','#4a86b8','#e0f8ff'],['#f0b868','#b87a38','#fff0c8'],['#8ad890','#4e9a62','#e8ffe0'],['#c89af0','#8a5ac0','#f4e4ff'],['#f09a9a','#b85a70','#ffe4e0']];
function crwPlanet(q){const key='p'+q.r+':'+q.k;if(CRWC[key])return CRWC[key];const p=3,r=Math.round(q.r/p),m=r+4,c=document.createElement('canvas');c.width=c.height=m*2+1;const g=c.getContext('2d'),C=q.big?CRW_COL[0]:CRW_COL[(q.k*5+1)%6],RN=mulberry(q.k*31+7),px=(x,y,col,w,h)=>{g.fillStyle=col;g.fillRect(m+x,m+y,w||1,h||1)};
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r+.2)continue;const lit=Math.hypot(i+r*.35,j+r*.45),n=volNoise((i+99)>>1,(j+99)>>1,q.k+3);px(i,j,d>r-1?'#3a1444':d>r-2.4?(j<0?C[2]:C[1]):lit>r*1.22?C[1]:!q.big&&n>.93?C[2]:C[0])}
 if(q.big){/* grandes taches douces */for(let k=0;k<16;k++){const a=RN()*6.28,d=RN()*r*.8,cx=Math.cos(a)*d,cy=Math.sin(a)*d,s=5+RN()*9;for(let j=-s;j<=s;j++)for(let i=-s*1.5;i<=s*1.5;i++){const e=Math.hypot(i/s/1.5,j/s)+Math.sin(i*.6+k)*.08;const X=Math.round(cx+i),Y=Math.round(cy+j);if(e<1&&Math.hypot(X,Y)<r-3&&Math.hypot(X+r*.35,Y+r*.45)<r*1.2)px(X,Y,k%2?'#d966b0':'#e87ec2')}}}
 const N=q.big?15:3;for(let k=0;k<N;k++){const a=RN()*6.28,d=RN()*r*.72,x=Math.round(Math.cos(a)*d),y=Math.round(Math.sin(a)*d),s=2+RN()*(q.big?4:2);for(let j=-s*.7;j<=s*.7;j++)for(let i=-s;i<=s;i++)if((i/s)**2+(j/s/.7)**2<1)px(Math.round(x+i),Math.round(y+j),j<0?C[1]:C[0])}
 const fl=q.big?26:3;for(let k=0;k<fl;k++){const a=RN()*6.28,d=r*(.55+RN()*.36),x=Math.round(Math.cos(a)*d),y=Math.round(Math.sin(a)*d),f=['#ffffff','#ffe066','#ff7ad8'][k%3];px(x,y,'#5aa860',1,2);px(x-1,y-1,f,3,1);px(x,y-2,f,1,3);px(x,y-1,'#ffb030')}
 return CRWC[key]=c}
function drawCrwPlanet(q,t,on){const C=crwPlanet(q),s=C.width*3,bob=q.big?0:Math.round(Math.sin(t*1.3+q.k*1.7)*1)*0;ctx.imageSmoothingEnabled=false;if(on){const g=ctx.createRadialGradient(q.x,q.y,q.r*.7,q.x,q.y,q.r*1.45);g.addColorStop(0,'rgba(255,230,150,.35)');g.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=g;ctx.fillRect(q.x-q.r*1.5,q.y-q.r*1.5,q.r*3,q.r*3)}ctx.drawImage(C,Math.round((q.x-s/2)/3)*3,Math.round((q.y-s/2)/3)*3+bob,s,s)}
function drawCrwRoom(r){const t=performance.now()/1000,F=G.crF,B=crwBack();ctx.imageSmoothingEnabled=false;ctx.drawImage(B,0,0,B.width*3,B.height*3);for(let k=0;k<30;k++){ctx.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.7+k));crooStar((k*331)%worldW(),TOP+(k*173)%(worldH()-TOP),1,k%3?'#ffffff':'#ffb8ea')}ctx.globalAlpha=1;
 const pl=F?F.pl:crwBig(),a=F&&F.ph==='card'?clamp((F.t-.1)/.7,0,1):1;ctx.globalAlpha=a;pl.forEach((q,i)=>drawCrwPlanet(q,t,F&&pl.length>1&&i===F.cur&&!P.hop));ctx.globalAlpha=1;if(!F)return;
 if(['r2','r3','card'].includes(F.ph)&&pl.length===1){const u=F.ph==='card'?(F.next==='r1'?0:clamp((F.t-.4)/1.2,0,1)):1;ctx.fillStyle=`rgba(38,8,62,${.62*u})`;ctx.beginPath();ctx.arc(CX,CY,203,0,7);ctx.fill()}
 for(const m of F.mines){const b=m.l<1.2?Math.sin(t*20)>0:1;if(!b)continue;const s=m.t<.5?1:2;ctx.fillStyle='rgba(60,10,60,.35)';ctx.fillRect(Math.round(m.x/3)*3-9,Math.round(m.y/3)*3+9,21,3);crooStar(m.x,m.y,s+1,'#c8781a');crooStar(m.x,m.y+Math.sin(t*6+m.x)*1.5,s,'#ffe066')}
 if(F.ph==='r3'){/* le rayon et les ombres des lunes */const w1=clamp((F.t-.3)/1.6,0,1),ray=(a)=>{const sh=F.bl.find(b=>b.al>.5&&Math.abs(adif(b.a,a))<.225);return sh?86:204};for(const o of F.two?[0,Math.PI]:[0]){const turn=F.rev<.55&&Math.sin(t*36)>0;for(const[hw,c]of[[.15,`rgba(255,120,215,${.16*w1})`],[.09,`rgba(255,170,230,${(turn?.75:.42)*w1})`],[.035,`rgba(255,250,255,${.7*w1})`]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(CX,CY);for(let q=-hw;q<=hw+.001;q+=hw/5){const a=F.b+o+q,L=ray(a);ctx.lineTo(CX+Math.cos(a)*L,CY+Math.sin(a)*L)}ctx.closePath();ctx.fill()}}
  for(const b of F.bl){if(b.al<=.05)continue;const vis=b.st==='blink'?(Math.sin(t*26)>0?1:.35):b.al;ctx.globalAlpha=vis*.3;ctx.fillStyle='#1a0a3a';ctx.beginPath();ctx.arc(CX,CY,204,b.a-.225,b.a+.225);ctx.arc(CX,CY,118,b.a+.225,b.a-.225,true);ctx.closePath();ctx.fill();ctx.globalAlpha=vis;drawCrwPlanet({x:CX+Math.cos(b.a)*93,y:CY+Math.sin(b.a)*93,r:21,k:4},t);ctx.globalAlpha=1}
  ctx.strokeStyle='rgba(255,216,244,.35)';ctx.lineWidth=3;ctx.setLineDash([6,9]);ctx.beginPath();ctx.arc(CX,CY,F.inner-P.r+2,0,7);ctx.stroke();ctx.setLineDash([])}
 for(const q of F.rings){const n=Math.max(12,Math.round(q.R*2*Math.PI/15)),fade=Math.min(1,(222-q.R)/14);for(let k=0;k<n;k++){const a=k/n*6.283+q.R*.004;if(q.g.some(g=>Math.abs(adif(a,g))<q.w-.03))continue;ctx.globalAlpha=fade;crooStar(CX+Math.cos(a)*q.R,CY+Math.sin(a)*q.R,k%4===0?2:1,k%2?'#ffe066':'#ffffff')}for(const g of q.g)for(const e of[-1,1]){const a=g+e*q.w;ctx.globalAlpha=fade;crooStar(CX+Math.cos(a)*q.R,CY+Math.sin(a)*q.R,3,'#ff7ad8');crooStar(CX+Math.cos(a)*q.R,CY+Math.sin(a)*q.R,1,'#ffffff')}}ctx.globalAlpha=1}
{const o=drawRoom;drawRoom=function(r){if(!crwOn()){o(r);return}try{drawCrwRoom(r)}catch(e){logErr('chez CrooD',e)}}}
/* ni mini-carte ni clés ici : elles cacheraient des planètes */
{const o=drawMinimap;drawMinimap=function(){if(!crwOn())o()}}
{const o=drawKeysHud;drawKeysHud=function(t){if(!crwOn())o(t)}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!crwOn())o(r,t)}}
/* la couronne posée par terre, et Croo sans elle */
function drawCrown(x,y,t){const p=3,X=Math.round(x/p)*p,Y=Math.round(y/p)*p,f=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(X+a*p,Y+b*p,w*p,h*p)};f(-6,-1,13,6,'#2a1030');f(-6,-4,3,4,'#2a1030');f(-1,-5,3,5,'#2a1030');f(4,-4,3,4,'#2a1030');f(-5,0,11,4,'#ffd040');f(-5,3,11,1,'#c8901a');f(-5,-3,1,3,'#ffe890');f(0,-4,1,4,'#ffe890');f(5,-3,1,3,'#ffe890');f(-1,1,3,2,'#5ce1ff');f(-4,1,1,1,'#fff');if(Math.sin(t*3)>.6)crooStar(X+15,Y-9,1,'#ffffff')}
let crwCv=null;
{const o=drawMon;drawMon=function(g,d,x,y,s,q={}){const F=G&&G.crF,w=F&&F.r&&F.r.wild;if(!w||!w.croo||!q||q.ent!==w){o(g,d,x,y,s,q);return}if(!crwCv){crwCv=document.createElement('canvas');crwCv.width=crwCv.height=200}const h=crwCv.getContext('2d'),z=Math.abs(Math.sin(performance.now()/260))*5;g.fillStyle='rgba(60,10,60,.35)';g.beginPath();g.ellipse(x,y+20,22,6,0,0,7);g.fill();h.clearRect(0,0,200,200);o(h,d,100,120,s,{sh:q.sh,still:true,dir:'front',noShadow:true,noAura:true,flash:q.flash});h.clearRect(100-9.4*s,120-26*s,18.8*s,9.6*s);h.fillStyle='#1a1030';h.fillRect(100-7.6*s,120-16.9*s,15.2*s,1.4*s);g.imageSmoothingEnabled=false;g.drawImage(crwCv,Math.round(x-100),Math.round(y-120-z))}}
const F_=n=>F(n,700);
function crwTitle(f,t){const F=f;const T=CRW_T[F.next];if(!T||F.ph!=='card'||F.t<.7)return;const a=clamp(Math.min((F.t-.7)/.3,(3-F.t)/.3),0,1),x=CAM.x+SCX,y=CY-34;ctx.save();ctx.globalAlpha=a*.72;ctx.fillStyle='#2a1040';ctx.fillRect(CAM.x,y-46,W,104);ctx.fillStyle='#ff9ee2';ctx.fillRect(CAM.x,y-46,W,3);ctx.fillRect(CAM.x,y+55,W,3);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font=F_(40);ctx.fillStyle='#ffffff';ctx.fillText(T[0],x,y+6);ctx.font=F_(17);ctx.fillStyle='#ffd0f0';ctx.fillText(T[1],x,y+36);ctx.restore()}
function drawCrwOver(t){const f=G.crF;if(!f||!crwOn())return;const c=f.c,hop=f.ph==='r1'&&!f.ch?0:0,bob=Math.sin(t*4)*3;
 for(const s of f.st){crooStar(s.x,s.y,3,'rgba(255,120,215,.45)');crooStar(s.x,s.y,2,'#ffe066');crooStar(s.x,s.y,1,'#ffffff')}
 const inTeam=f.ph==='fin'&&f.how==='capture'&&G.team.some(m=>m.id===CROO_ID);if(f.crown&&f.ph!=='card'&&!inTeam)drawCrown(c.x+48,c.y+26,t);
 if(f.ph!=='cap'){if(!inTeam){ctx.save();if(f.ph==='fin'&&f.how==='fuite')ctx.globalAlpha=clamp((3.2-f.t)/.6,0,1);drawCroo(c.x,c.y+bob-(f.ph==='fin'||f.ph==='won'?Math.abs(Math.sin(t*6))*12:0),f.ph==='r3'||f.ph==='r2'?1.25:1.15,{still:true,sh:f.ph==='fin'&&f.shC});ctx.restore()}}
 if(f.ph==='r1'&&f.diz>0&&!f.ch)for(let k=0;k<3;k++){const a=t*6+k*2.09;crooStar(c.x+Math.cos(a)*22,c.y-36+Math.sin(a)*6,1,'#ffe066')}
 if(f.ph==='r3'){/* il cherche : une main en visière, un « ? » */if(Math.floor(t*1.2)%3===0){ctx.font=F_(18);ctx.textAlign='center';ctx.fillStyle='#ffe066';ctx.fillText('?',c.x+26,c.y-28)}}
 const bar=(n,k)=>{for(let i=0;i<n;i++){const x=CX-(n-1)*13+i*26,y=IY0-14;crooStar(x,y,3,'#2a1030');crooStar(x,y,2,i<k?'#ffe066':'#6a4a80');if(i<k)crooStar(x,y,1,'#fff')}};
 if(f.ph==='r1')bar(3,f.catch);if(f.ph==='r2'||f.ph==='r3'){const k=f.ph==='r2'?(f.n-Math.min(f.n,f.rings.length))/13:f.t/21,w=180;ctx.fillStyle='#2a1030';ctx.fillRect(CX-w/2-3,IY0-20,w+6,12);ctx.fillStyle='#6a4a80';ctx.fillRect(CX-w/2,IY0-17,w,6);ctx.fillStyle='#ff9ee2';ctx.fillRect(CX-w/2,IY0-17,Math.round(w*clamp(k,0,1)/3)*3,6)}
 if(f.say&&f.ph!=='card')crooBubble(c.x,c.y-80<IY0-20?c.y+48:c.y-80,f.say);crwTitle(f,t)}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawCrwOver(t)}catch(e){logErr('chez CrooO',e)}}}
/* essais restants, sans « étourdie » : il attend sagement */
{const o=wildFx;wildFx=function(w,t){if(!w.croo){o(w,t);return}if(!w.daze)return;for(let k=0;k<3;k++){const on=k>=w.daze.tries,x=w.x-15+k*15,y=w.y+48;ctx.fillStyle='#2a1030';ctx.fillRect(x-6,y,12,9);ctx.fillStyle=on?'#ff7ad8':'#5a3a68';ctx.fillRect(x-3,y+3,6,3)}}}
/* ---- musique ---- */
{const o=musicWant;musicWant=function(){const F=G.crF;if(!G.team||!crwOn()||['win','quit','title'].includes(G.mode))return o();return F&&['card','r1','r2','r3'].includes(F.ph)?'croo':'crooRise'}}
/* ---- reprise ---- */
{const o=newGame;newGame=function(id,snap){if(G)G.crF=null;P.hop=null;const L=snap&&snap.lab&&snap.lab.st==='croo'?{...snap.lab}:null;CRWL=L;try{o(id,snap)}finally{CRWL=null}G.crF=null;G.crwBack=null;if(!L)return;G.lab=L;G.won=true;const r=G.rooms['0,0'];if(L.fight==='cap'||L.fight==='done'){L.how=L.fight==='done'?L.how:'fuite';L.fight='done';r.cleared=true;G.crwBack=L.how==='capture'?'cap':'fuite'}else{r.cleared=false;r.wild=null}saveRun()}}
{const o=update;update=function(dt){if(G.crwBack&&crwOn()&&G.mode==='play'){const h=G.crwBack;G.crwBack=null;crwOut(h);return}o(dt)}}
/* ---- mode test ---- */
function tstCrw(ph){G.test=true;G.leg=null;G.pension=null;enterCroo();if(!ph)return;const F=crwStart('hello');if(ph==='cap'){F.ph='won';F.last='r3';F.t=2.7;F.pure=2;F.done=3}else crwCard(F,ph)}
TST_ACTS[TST_ACTS.length-1][1].push(['Son monde (début)',()=>{G.tstCw='0';tstSay('Tu arrives chez Croo en fermant ce menu')}],['1 · Chat perché',()=>{G.tstCw='r1';tstSay('La manche commence en fermant ce menu')}],['2 · La ronde',()=>{G.tstCw='r2';tstSay('La manche commence en fermant ce menu')}],['3 · Se cacher',()=>{G.tstCw='r3';tstSay('La manche commence en fermant ce menu')}],['La capture de Croo',()=>{G.tstCw='cap';tstSay('Croo pose sa couronne en fermant ce menu')}]);
{const o=closeTest;closeTest=function(){const L=G.tstCw;G.tstCw=null;o();if(L)tstCrw(L==='0'?null:L)}}
