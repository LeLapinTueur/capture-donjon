/* Capture Donjon — jeu/geant-combat.js */
/* ================= combats de boss géants (route 2), accessibles seulement par le mode test, onglet « Boss » =================
   Une seule salle (la Forêt de nuit, jeu/foret.js), couche GTFL, active quand G.geant existe. Rien n'est sauvegardé : la partie
   en cours est mise de côté (GTB) et revient telle quelle à la sortie. État du combat dans G.geant, avancé par dt.
   Gloutombre, le crapaud qui avala la nuit :
   · Bond : il vise ta place (ombre au sol), retombe et fait jaillir un anneau de gouttes.
   · Avale : gueule ouverte, il aspire tout. Tes tirs vont droit dans sa gueule et ne le blessent pas, mais le nourrissent ;
     des débris traversent la salle et tu es attiré. Assez nourri : GAVÉ (assommé 4,5 s, dégâts ×2). Sinon il recrache.
   · Crache : éventails de gouttes, d'autant plus nombreux qu'il a mangé. · Pluie d'encre : zones annoncées au sol.
   · Sous la moitié de ses PV : colère, tout va plus vite, deux bonds de suite, recrache en spirale.
   Hors « gavé », ses dégâts reçus sont réduits (×0,75). PV et appétit suivent la force de la créature active à l'arrivée. */
let GTB=null,gtHurt=false;const GTFL=12,gtOn=()=>!!(G&&G.geant&&(G.floor===GTFL||gtHurt));
{const o=biomeOf;biomeOf=function(f){return f===GTFL?'foret':o(f)}}
{const o=genFloor;genFloor=function(){if(!gtOn())return o.apply(this,arguments);G.rooms={'0,0':{gx:0,gy:0,type:'geant',cleared:false,sz:'big'}};G.roomsFloor=G.floor;G.trap=null;G.rumor=false}}
{const o=initRoom;initRoom=function(r){if(!gtOn())return o(r);r.init=true;r.enemies=[];r.pick=[];r.items=[];r.grass=[];r.fires=[];r.gift=null;setGeo(r);r.grid=new Array(COLS*ROWS).fill(0);for(const i of foretMake().cells)if(i>=0&&i<r.grid.length)r.grid[i]=1;connected(r)}}
/* rien n'est enregistré ni effacé pendant ces combats */
{const o=saveRun;saveRun=function(){if(gtOn())return;o()}}
{const o=clearRun;clearRun=function(){if(gtOn())return;o()}}
{const o=jingle;jingle=function(k){if(k==='over'&&gtOn())return;o(k)}}
/* ---- images ---- */
const GTW=80,GTH=72,GTI={},GT_ROW={repos:0,avale:1,crache:2,gave:3};
for(const k in GEANT_PNG){const im=new Image();im.src=GEANT_PNG[k];GTI[k]={im,w:null}}
function gtWhite(k){const s=GTI[k];if(s.w)return s.w;if(!s.im.complete||!s.im.naturalWidth)return null;const c=document.createElement('canvas');c.width=s.im.naturalWidth;c.height=s.im.naturalHeight;const g=c.getContext('2d');g.drawImage(s.im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);return s.w=c}
/* ---- entrer, sortir ---- */
function gtEnter(id){if(!gtOn())GTB={floor:G.floor,rooms:G.rooms,roomsFloor:G.roomsFloor,cur:G.cur,trap:G.trap,x:P.x,y:P.y,hp:G.team.map(m=>[m,m.hp,m.ko]),act:G.act,mode:'play'};
 G.test=true;for(const m of G.team){m.ko=false;m.hp=m.max}G.geant={id,ph:'intro',t:0};G.floor=GTFL;genFloor();enter('0,0',null);
 const m=act(),s=mst(m),dps=s.dmg/Math.max(.08,s.rate)*(['duo','twin'].includes(s.shot)?2:1)*(1+.18*(G.team.length-1));
 const e={kind:'geant',boss:true,gid:id,x:CX,y:CY-70,r:62,hp:1,max:1,lvl:Math.max(8,m.lvl),t:0,flash:0,slow:0,para:0,under:true,t1:null};e.hp=e.max=Math.round(dps*52);
 Object.assign(G.geant,{e,z:900,need:dps*2.3,fill:0,pose:'repos',st:'repos',s:0,cd:1.4,n:0,last:'',rage:0,sq:0,fx:[],hits0:G.bossHits||0,T:0,gav:0});R().enemies=[e];
 P.x=CX;P.y=IY1-90;for(const f of G.team){f.fx=P.x;f.fy=P.y}updCam(true);resumePlay();try{closeLate()}catch(_){}}
function closeLate(){G.msgs=[];G.texts=[]}
function gtLeave(){const B=GTB;GTB=null;G.geant=null;if(!B){G={mode:'home',msel:0};return}G.floor=B.floor;G.rooms=B.rooms;G.roomsFloor=B.roomsFloor;G.cur=B.cur;G.trap=B.trap;for(const[m,hp,ko]of B.hp){m.hp=Math.min(m.max,hp);m.ko=ko}G.act=B.act;
 G.pb=[];G.eb=[];G.strikes=[];G.haz=[];G.fxr=[];setGeo(R());P.x=B.x;P.y=B.y;P.dash=null;for(const f of G.team){f.fx=P.x;f.fy=P.y}P.trail=[];P.inv=1.5;updCam(true);resumePlay()}
/* ---- dégâts ---- */
{const o=hit;hit=function(t,b,w){if(!t||t.kind!=='geant'||!gtOn())return o(t,b,w);const F=G.geant,x=t.x,y=t.y;if(F.ph!=='fight'||F.st==='saut'&&F.air){if(b)b.l=0;return}
  if(F.st==='avale'){F.fill+=b.dmg||1;b.l=0;b.imp=1;F.gulp=.12;if(F.fill<F.need)atkSnd('blip',t.x,t.y,.12);return}
  const d=b.dmg,g=F.st==='gave';b.dmg=d*(g?2:.75);try{o(t,b,w)}finally{b.dmg=d;t.x=x;t.y=y}t.para=t.frz=t.slow=0;if(g&&Math.random()<.35)burst(b.x??t.x,b.y??t.y,'#c8fbff',4,110)}}
{const o=killEnemy;killEnemy=function(e){if(e&&e.kind==='geant'){gtDown(e);return}o(e)}}
{const o=hurt;hurt=function(ty,lv,src){if(!gtOn())return o(ty,lv,src);if(G.geant.ph!=='fight')return;const f=G.floor,GE=G.geant;G.floor=4;gtHurt=true;/* dégâts de la couche 4 */try{o(ty,lv,src)}finally{G.floor=f;gtHurt=false}if(G.mode==='over'){G.mode='play';GE.ph='ko';GE.t=0;gtClear();cryGt(.9)}}}
function gtClear(){G.eb=[];G.strikes=[];G.haz=[];if(G.geant)G.geant.fx=[]}
const cryGt=(k=1)=>{atkSnd('rumble',null,null,.9*k);atkSnd('warble')};
function gtDown(e){const F=G.geant;e.hp=1;e.dead=false;if(F.ph!=='fight')return;F.ph='mort';F.t=0;F.pose='gave';F.z=0;e.under=true;gtClear();G.shake=.6;cryGt(1.4);burst(e.x,e.y,'#c8fbff',40,300);burst(e.x,e.y,'#8678c8',30,220)}
/* ---- déroulé ---- */
function gtGo(st){const F=G.geant;F.st=st;F.s=0;F.k=0;F.air=false;F.pose={avale:'avale',crache:'crache',pluie:'crache',gave:'gave'}[st]||'repos'}
function gtNext(){const F=G.geant,L=F.last==='avale'?['saut','pluie']:F.n%3===2?['avale']:['saut','pluie','avale'].filter(k=>k!==F.last);const k=pick(L);F.n=k==='avale'?0:F.n+1;F.last=k;if(k==='saut')F.jumps=F.rage?2:1;if(k==='avale'){F.fill=0;F.deb=.2;cryGt(.8)}gtGo(k)}
function gtLand(e,F){F.z=0;F.sq=.28;G.shake=.4;atkSnd('thud',e.x,e.y);atkSnd('rumble',e.x,e.y,.5);burst(e.x,e.y+50,'#3b5a6a',26,220);(G.fxr=G.fxr||[]).push({x:e.x,y:e.y+20,R:30,max:150,l:.35,c:'#a99ce4'})}
function gtShot(e,a,v,r=8,l=5){eshot(e.x,e.y+4,a,v,'#8a5ae0',false,'tenebres',r);const b=G.eb[G.eb.length-1];b.l=l;b.lv=e.lvl;return b}
const GT_AI={
 repos(F,e,dt){F.pose='repos';F.cd-=dt;/* il se dandine vers toi */const d=dist(e.x,e.y,P.x,P.y)||1;if(d>150){e.x+=(P.x-e.x)/d*24*dt;e.y+=(P.y-e.y)/d*24*dt}if(F.cd<=0)gtNext()},
 saut(F,e){const W0=F.rage?.42:.6,D=F.rage?.62:.78;if(F.s<W0){F.sq=.22;return}
  if(!F.air){F.air=true;F.x0=e.x;F.y0=e.y;atkSnd('whoosh',e.x,e.y)}const u=(F.s-W0)/D;if(u<.55){F.tx=clamp(P.x,IX0+110,IX1-110);F.ty=clamp(P.y-24,IY0+70,IY1-90)}
  const q=Math.min(1,u);e.x+=(F.tx-e.x)*Math.min(1,.06+q*q*.5);e.y+=(F.ty-e.y)*Math.min(1,.06+q*q*.5);F.z=Math.sin(q*Math.PI)*210;e.under=F.z>40;
  if(u>=1){e.x=F.tx;e.y=F.ty;F.air=false;e.under=false;gtLand(e,F);if(dist(P.x,P.y,e.x,e.y+16)<98)hurt('tenebres',e.lvl,e);if(G.geant.ph!=='fight')return;const n=F.rage?14:10,o=Math.random();for(let i=0;i<n;i++)gtShot(e,o+i*2*Math.PI/n,F.rage?175:150);
   if(--F.jumps>0){F.s=W0-.3;return}gtRest(F,.95)}},
 avale(F,e,dt){const T=F.rage?3.4:3.8;if(F.s<.55)return;const mx=e.x,my=e.y+2,d=dist(P.x,P.y,mx,my)||1,k=Math.min(1,(F.s-.55)/.4),f=(F.rage?104:86)*k;if(!P.dash&&d>70)moveP((mx-P.x)/d*f*dt,(my-P.y)/d*f*dt);
  for(const b of G.pb){const q=dist(b.x,b.y,mx,my)||1;if(q>430)continue;b.l=Math.max(b.l,.3);b.ret=0;b.home=0;const s=Math.max(380,Math.hypot(b.vx,b.vy)),w=Math.min(1,dt*9);b.vx+=((mx-b.x)/q*s-b.vx)*w;b.vy+=((my-b.y)/q*s-b.vy)*w}
  F.deb-=dt;if(F.deb<=0){F.deb=F.rage?.26:.36;const a=rnd(0,6.283),R0=rnd(380,470),x=clamp(mx+Math.cos(a)*R0,IX0+10,IX1-10),y=clamp(my+Math.sin(a)*R0,IY0+10,IY1-10),h=Math.atan2(my-y,mx-x);if(dist(x,y,P.x,P.y)>110){eshot(x,y,h,F.rage?225:190,'#ffb060',false,null,7);const b=G.eb[G.eb.length-1];b.gd=1;b.lv=e.lvl;b.l=3}}
  for(const b of G.eb)if(b.gd&&dist(b.x,b.y,mx,my)<34){b.l=0;b.imp=1}
  if(F.fill>=F.need){F.gav++;G.eb=[];gtGo('gave');G.shake=.3;atkSnd('bulle',e.x,e.y,.8);atkSnd('thud');burst(e.x,e.y+30,'#c8fbff',34,240);txt(e.x,e.y-120,'Gavé ! Frappe !','#c8fbff');return}
  if(F.s>=.55+T){F.waves=2+Math.round(2*F.fill/F.need)+(F.rage?1:0);gtGo('crache')}},
 crache(F,e){const g=F.rage?.17:.52;if(F.s<.35)return;if(F.s-.35>F.k*g){const n=F.k++;if(F.rage){const a=Math.atan2(P.y-e.y,P.x-e.x)+n*.42;for(let i=0;i<4;i++)gtShot(e,a+i*Math.PI/2,185)}else{const a=Math.atan2(P.y-e.y,P.x-e.x);for(let i=0;i<7;i++)gtShot(e,a+(i-3)*.27+(n%2?.135:0),195)}F.gulp=.14;atkSnd('bulle',e.x,e.y,.25);if(F.k>=(F.rage?F.waves*4:F.waves))gtRest(F,1)}},
 pluie(F,e){if(F.s<.4)return;const N=F.rage?4:3;if(F.s-.4>F.k*.55){const n=F.k++;atkSnd('bulle',e.x,e.y,.3);F.gulp=.14;for(let i=0;i<8;i++)F.fx.push({x:e.x+rnd(-14,14),y:e.y-4,vx:rnd(-120,120),vy:rnd(-620,-460),t:.7});strike(P.x,P.y,58,1.15,'tenebres',e.lvl,'encre');for(let i=0;i<(F.rage?4:3);i++){const a=rnd(0,6.283),q=rnd(95,260);strike(P.x+Math.cos(a)*q,P.y+Math.sin(a)*q,52,rnd(1.1,1.5),'tenebres',e.lvl,'encre')}if(F.k>=N)gtRest(F,1.3)}},
 gave(F,e){if(F.s>4.5){burst(e.x,e.y,'#a99ce4',24,220);txt(e.x,e.y-120,'Il digère…','#c4b8ee');gtRest(F,.7)}}};
function gtRest(F,k){gtGo('repos');F.cd=k*(F.rage?.72:1.1)}
function gtUpd(dt){const F=G.geant,e=F.e,r=R();F.t+=dt;F.gulp=Math.max(0,(F.gulp||0)-dt);F.sq=Math.max(0,F.sq-dt);const once=(k,f)=>{if(!F['o'+F.ph+k]&&F.t>=k){F['o'+F.ph+k]=1;f()}};
 for(const q of F.fx){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt}F.fx=F.fx.filter(q=>q.t>0);
 if(F.ph==='intro'){G.noFire=true;once(.6,()=>{atkSnd('rumble',null,null,1)});const u=clamp((F.t-1.1)/.75,0,1);F.z=900*(1-u*u);if(F.t<1.1)F.z=900;once(1.85,()=>{gtLand(e,F);for(let i=0;i<3;i++)burst(e.x+rnd(-120,120),e.y+40,'#2b5a54',12,180)});if(F.t>2.3&&F.t<3.7)F.pose='avale';else F.pose='repos';once(2.3,()=>{cryGt(1.3);G.shake=.35});
  if(F.t>4.3){F.ph='fight';F.t=0;F.z=0;e.under=false;G.noFire=false;gtGo('repos');F.cd=.8}return}
 if(F.ph==='fight'){F.T+=dt;F.s+=dt;if(!F.rage&&e.hp<e.max/2&&!['gave','avale'].includes(F.st)&&!F.air){F.rage=1;gtClear();gtRest(F,1.4);cryGt(1.5);G.shake=.5;txt(e.x,e.y-120,'Il se met en colère !','#ff5040');burst(e.x,e.y,'#ff5040',30,260);for(let i=0;i<16;i++)gtShot(e,i*Math.PI/8,140)}
  GT_AI[F.st](F,e,dt);if(F.ph!=='fight')return;e.x=clamp(e.x,IX0+100,IX1-100);e.y=clamp(e.y,IY0+60,IY1-80);if(!F.air&&dist(e.x,e.y+16,P.x,P.y)<e.r+P.r-4){hurt('tenebres',e.lvl,e);if(F.ph!=='fight')return;const d=dist(P.x,P.y,e.x,e.y+16)||1;moveP((P.x-e.x)/d*260*dt,(P.y-e.y-16)/d*260*dt)}return}
 G.noFire=true;
 if(F.ph==='mort'){if(F.t<3.4&&Math.random()<dt*26)F.fx.push({x:e.x+rnd(-50,50),y:e.y+rnd(0,50),vx:rnd(-20,20),vy:rnd(-150,-70),t:1.8,st:1});if(F.t<2.6&&Math.random()<dt*5){burst(e.x+rnd(-70,70),e.y+rnd(-60,60),pick(['#c8fbff','#a99ce4','#ffffff']),12,160);atkSnd('thud',e.x,e.y)}once(2.7,()=>{burst(e.x,e.y,'#ffffff',50,340);G.shake=.4;atkSnd('chime')});if(F.t>4.4)gtResult(true)}
 if(F.ph==='ko'){F.pose=F.t>1.2&&F.t<2.4?'avale':'repos';if(F.t>2.8)gtResult(false)}}
function gtResult(win){const F=G.geant;F.win=win;F.res=performance.now();G.mode='geant';for(const k in keys)keys[k]=false;mouse.down=false;if(win)jingle('capture')}
{const o=update;update=function(dt){if(!G.team||!gtOn()){o(dt);return}o(dt);if(G.mode!=='play'||!gtOn())return;try{gtUpd(dt)}catch(e){logErr('boss géant',e)}}}
{const o=updEnemy;updEnemy=function(r,e,dt){if(e.kind==='geant'){e.t+=dt;return}o(r,e,dt)}}
/* ni Cupule ni capture ici */
{const o=canThrow;canThrow=function(){if(gtOn()){if(G.hintCd<=0){msg('On ne capture pas un boss géant');G.hintCd=2}return false}return o()}}
/* la caméra garde le boss et le joueur à l'écran */
{const o=updCam;updCam=function(snap){if(!gtOn()||!G.geant.e){o(snap);return}const e=G.geant.e,x=P.x,y=P.y,vh=H-TOP,cx=x+clamp((e.x-x)*.42,-300,300),cy=y+clamp((e.y-30-y)*.5,-170,170);P.x=cx;P.y=cy;try{o(snap)}finally{P.x=x;P.y=y}}}
/* ---- dessin ---- */
/* pluie d'encre : une goutte tombe dans un cercle violet */
{const o=drawStrikes;drawStrikes=function(t){if(!gtOn()){o(t);return}for(const s of G.strikes||[]){const p=1-s.t/s.d,q=GR(s.r*p);ctx.fillStyle=`rgba(138,90,224,${.12+.12*p})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();ctx.fillStyle=`rgba(26,15,48,${.35+.3*p})`;ctx.beginPath();ctx.arc(s.x,s.y,q,0,7);ctx.fill();ctx.strokeStyle=p>.7&&Math.sin(t*30)>0?'#ff5040':'#b79cff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.stroke();const y=s.y-(1-p)*(1-p)*520;ctx.fillStyle='#0e0b1c';ctx.fillRect(GR(s.x)-9,GR(y)-15,21,24);ctx.fillRect(GR(s.x)-3,GR(y)-24,9,9);ctx.fillStyle='#8a5ae0';ctx.fillRect(GR(s.x)-6,GR(y)-12,15,18);ctx.fillRect(GR(s.x),GR(y)-21,3,9);ctx.fillStyle='#cdb4ff';ctx.fillRect(GR(s.x)-3,GR(y)-9,3,6)}}}
{const o=drawRoom;drawRoom=function(r){if(!gtOn()){o(r);return}ctx.fillStyle='#070a14';ctx.fillRect(-200,0,worldW()+400,worldH()+200);foretRoom()}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!gtOn()){o(r,t);return}const F=G.geant,e=F.e;foretDark([[P.x/3,P.y/3,82,1],[e.x/3,(e.y-10)/3,70,F.st==='gave'||F.ph==='mort'?1.2:F.ph==='intro'&&F.t<1.8?0:.9]],t)}}
{const o=drawMinimap;drawMinimap=function(){if(!gtOn())o()}}
{const o=drawKeysHud;drawKeysHud=function(t){if(!gtOn())o(t)}}
{const o=drawEnemy;drawEnemy=function(e){if(e.kind!=='geant'){o(e);return}gtDraw(e)}}
const GR=v=>Math.round(v/3)*3;
function gtDraw(e){const F=G.geant,t=performance.now()/1000,S=GTI[e.gid];if(!S)return;const k=1-Math.min(1,F.z/420),fade=F.ph==='mort'?clamp((3.4-F.t)/.7,0,1):1;
 /* ombre, en paliers de 3 px */ctx.fillStyle=`rgba(3,4,14,${(.2+.35*k)*fade})`;{const rx=54+48*k,ry=12+10*k,y0=e.y+88;for(let j=-Math.floor(ry/3);j<=ry/3;j++){const w=GR(rx*Math.sqrt(Math.max(0,1-(j*3/ry)**2)));ctx.fillRect(GR(e.x)-w,GR(y0)+j*3,2*w,3)}}
 if(F.air&&F.z>30){ctx.strokeStyle=`rgba(255,80,64,${.5+.35*Math.sin(t*22)})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+80,104,34,0,0,7);ctx.stroke()}
 if(F.ph==='intro'&&F.t<1.1||fade<=0||!S.im.complete||!S.im.naturalWidth)return;
 const f=Math.floor(t*(F.st==='avale'||F.ph==='mort'?9:F.rage?7:5))%4,row=GT_ROW[F.pose]||0,sq=Math.sin(Math.min(1,F.sq/.28)*Math.PI)*.13+(F.gulp>0?-.03:0),w=GR(240*(1+sq)),h=GR(216*(1-sq)),x=GR(e.x-w/2+(F.ph==='mort'?rnd(-3,3):0)),y=GR(e.y+102-h-F.z);
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=fade;ctx.drawImage(S.im,f*GTW,row*GTH,GTW,GTH,x,y,w,h);const wt=(e.flash>0||F.ph==='mort'&&Math.sin(t*30)>.6)&&gtWhite(e.gid);if(wt){ctx.globalAlpha=fade*(F.st==='gave'?.55:.32);ctx.drawImage(wt,f*GTW,row*GTH,GTW,GTH,x,y,w,h)}
 if(F.rage&&F.ph==='fight'&&F.st!=='gave'){ctx.globalAlpha=1;for(const s of[-1,1])for(let i=0;i<2;i++){const u=(t*1.6+i*.5+(s>0?.25:0))%1;ctx.fillStyle=`rgba(255,120,90,${.7*(1-u)})`;ctx.fillRect(GR(e.x+s*(60+u*18)),GR(y+18-u*42),9,9)}}ctx.restore()}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);if(!gtOn())return;try{gtFx(t)}catch(e){logErr('boss géantD',e)}}}
function gtFx(t){const F=G.geant,e=F.e;if(F.ph==='fight'&&F.st==='avale'&&F.s>.45){/* le souffle : traits qui filent vers la gueule */for(let i=0;i<40;i++){const a=i*2.399,u=1-((t*1.3+i*.137)%1),R0=50+u*390,A=a+u*.9,x=e.x+Math.cos(A)*R0,y=e.y+2+Math.sin(A)*R0*.82;if(x<IX0||x>IX1||y<IY0||y>IY1)continue;ctx.fillStyle=`rgba(${i%3?'200,190,255':'122,224,240'},${.55*(1-u*.7)})`;const n=2+Math.round(3*(1-u));for(let k=0;k<n;k++)ctx.fillRect(GR(x+Math.cos(A)*k*6),GR(y+Math.sin(A)*k*5),3,3)}}
 for(const q of F.fx){const a=Math.min(1,q.t*2);ctx.globalAlpha=a;if(q.st){ctx.fillStyle='#fff0a8';ctx.fillRect(GR(q.x)-3,GR(q.y),9,3);ctx.fillRect(GR(q.x),GR(q.y)-3,3,9)}else{ctx.fillStyle='#1a0f30';ctx.fillRect(GR(q.x)-6,GR(q.y)-6,15,18);ctx.fillStyle='#8a5ae0';ctx.fillRect(GR(q.x)-3,GR(q.y)-3,9,12)}}ctx.globalAlpha=1}
/* bandeau : PV, et appétit pendant qu'il avale */
{const o=drawHUD;drawHUD=function(){o();if(gtOn()&&G.mode!=='geant')try{gtHud()}catch(e){logErr('boss géantH',e)}}}
const GTN={gloutombre:['Gloutombre','Le crapaud qui avala la nuit','tenebres']};
function gtHud(){const F=G.geant,e=F.e,N=GTN[F.id],t=performance.now()/1000;
 if(F.ph==='intro'){if(F.t<2.1)return;const a=clamp(Math.min((F.t-2.1)/.25,(4.3-F.t)/.3),0,1),y=H*.66;ctx.save();ctx.globalAlpha=a*.82;ctx.fillStyle='#120d20';ctx.fillRect(0,y-46,W,92);ctx.fillStyle='#8678c8';ctx.fillRect(0,y-46,W,3);ctx.fillRect(0,y+43,W,3);ctx.globalAlpha=a;goldTxt(N[0],SCX,y+4,40,'center','#fff4e0');ctx.font=F_(16);ctx.textAlign='center';ctx.fillStyle='#cdc4fa';ctx.fillText(N[1],SCX,y+30);ctx.restore();return}
 if(F.ph!=='fight')return;const x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,acc=F.st==='gave'?'#7ae0f0':F.rage?'#ff5040':'#8678c8',S=GTI[F.id];foePlate(x,y,bw,bh,acc,517);
 portraitMedal(x+34,y+bh/2,22,acc,()=>{ctx.imageSmoothingEnabled=false;ctx.drawImage(S.im,12,0,56,44,x+8,y+bh/2-20,54,42)},{pulse:F.st==='gave'});
 const lx=x+68,tw=bw-88;goldTxt(N[0],lx,y+20,16,'left','#fff4e0');ctx.textAlign='right';ctx.font=FF(12.5,400);const av=F.st==='avale';ctx.fillStyle=F.st==='gave'?'#c8fbff':av?'#ffd98a':F.rage?'#ff9a86':'#b3a6c6';ctx.fillText(F.st==='gave'?'gavé : dégâts doublés !':av?'nourris-le de tes tirs !':F.rage?'en colère':'',lx+tw,y+19.5);
 ornBar(lx+6,y+31,tw-12,11,clamp(e.hp/e.max,0,1),F.st==='gave'?'#3a9ac0':'#6a4ab8',F.st==='gave'?'#c8fbff':'#b79cff');
 if(av){const q=clamp(F.fill/F.need,0,1),X=SCX-105,Y=y-24;ctx.fillStyle='#120d20';ctx.fillRect(X-6,Y-6,222,21);ctx.fillStyle='#8a5a2a';ctx.fillRect(X-3,Y-3,216,15);ctx.fillStyle='#2a1c30';ctx.fillRect(X,Y,210,9);ctx.fillStyle=q>.75?'#fff0a8':'#f2c14e';ctx.fillRect(X,Y,GR(210*q),9);ctx.font=F_(12);ctx.textAlign='center';ctx.fillStyle='#ffe8b8';ctx.strokeStyle='#120d20';ctx.lineWidth=4;ctx.strokeText('Appétit',SCX,Y-11);ctx.fillText('Appétit',SCX,Y-11)}}
/* ---- résultat ---- */
const GTR=i=>({x:SCX-250+i*260,y:404,w:240,h:54});let gtSel=0;
function gtPick(i){uiSnd('ok');if(i===0)gtEnter(G.geant.id);else gtLeave()}
function gtClick(p){if(performance.now()-G.geant.res<350)return;for(let i=0;i<2;i++)if(inR(p,GTR(i))){gtPick(i);return}}
function gtKey(e){if(performance.now()-G.geant.res<350)return;if(['ArrowLeft','ArrowRight','KeyA','KeyD','Tab'].includes(e.code)){gtSel^=1;uiSnd('tab')}else if(['Enter','NumpadEnter','Space'].includes(e.code))gtPick(gtSel);else if(e.code==='Escape')gtPick(1)}
function gtPanel(){const F=G.geant,t=performance.now()/1000,s=Math.floor(F.T),n=(G.bossHits||0)-F.hits0,pc=Math.max(1,Math.ceil(100*F.e.hp/F.e.max));ctx.fillStyle='rgba(6,6,18,.66)';ctx.fillRect(0,0,W,H);frame(SCX-290,176,580,310,F.win?'#f2c14e':'#8678c8',{r:16,lw:4});ctx.textAlign='center';
 goldTxt(F.win?'Gloutombre est vaincu !':'Gloutombre t\'a avalé…',SCX,232,30,'center',F.win?'#fff4e0':'#cdc4fa');ctx.font=F_(16);ctx.fillStyle='#e8dff5';ctx.fillText(F.win?'La nuit s\'échappe de son ventre et remonte vers le ciel.':`Il lui restait ${pc} % de ses PV.`,SCX,268);
 ctx.fillStyle='#b3a6c6';ctx.font=F_(15);ctx.fillText(`Temps : ${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')} s   ·   Coups reçus : ${n}   ·   Gavé : ${F.gav} fois`,SCX,308);ctx.fillStyle='#8a7da0';ctx.font=F_(13);ctx.fillText('Combat d\'essai : rien n\'est compté, ta partie reprend où tu l\'avais laissée.',SCX,346);
 ['Rejouer','Retour au donjon'].forEach((l,i)=>{const b=GTR(i),on=inR(mouse,b)||(!TC.on&&gtSel===i&&!inR(mouse,GTR(1-i)));woodBtn(b.x,b.y,b.w,b.h,on,false,t);ctx.font=F_(18);ctx.textAlign='center';ctx.fillStyle=on?'#fff4e0':'#f0dcc0';ctx.fillText(l,b.x+b.w/2,b.y+34)})}
{const o=draw;draw=function(){o();if(G.mode==='geant'&&gtOn())gtPanel()}}
/* ---- musique ---- */
{const o=musicWant;musicWant=function(){const F=G.geant;if(!G.team||!gtOn()||['win','quit','title'].includes(G.mode))return o();SND.bpmK=F.rage?1.08:1;SND.intense=false;return F.ph==='intro'?(F.t<1.9?null:'arene'):F.ph==='fight'?'arene':null}}
/* ---- nouvelle partie : on oublie le combat ---- */
{const o=newGame;newGame=function(...a){GTB=null;if(G)G.geant=null;o(...a);G.geant=null}}
/* ---- mode test : onglet « Boss » ---- */
TST_TABS.push('Boss');
const tstGt=lv=>()=>{G.tstGt=lv||1;tstSay('Le combat commence en fermant ce menu')};
const TST_GT=[['Route 2 : boss géants',[['Gloutombre',tstGt()],['Gloutombre, équipe Nv 12',tstGt(12)],['Gloutombre, équipe Nv 20',tstGt(20)]]]];
{const o=tstCols;tstCols=function(){return tstTab===TST_TABS.indexOf('Boss')?TST_GT:o()}}
{const o=closeTest;closeTest=function(){const L=G.tstGt;G.tstGt=null;o();if(L){if(L>1)for(const m of G.team)while(m.lvl<L){levelUp(m);m.xp=0}gtEnter('gloutombre')}}}
/* changer de couche depuis le mode test quitte l'arène */
{const o=tstFloor;tstFloor=function(f){if(gtOn()){G.geant=null;GTB=null}o(f)}}
