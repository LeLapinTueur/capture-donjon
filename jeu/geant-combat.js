/* Capture Donjon — jeu/geant-combat.js */
/* ================= combats de boss géants (route 2), accessibles seulement par le mode test, onglet « Boss » =================
   Une seule salle (la Forêt de nuit, jeu/foret.js), couche GTFL, active quand G.geant existe. Rien n'est sauvegardé : la partie
   en cours est mise de côté (GTB) et revient telle quelle à la sortie. État du combat dans G.geant, avancé par dt.
   Chaque boss est une fiche GTD.<id> dans son propre fichier (jeu/geant-<id>.js) :
     n, sub, ty (type des dégâts), fem, acc (couleur), eb (couleur des tirs), rows (pose → ligne d'image), poses (état → pose),
     weak (état « affaibli »), weakT (durée), weakMsg, hpK (PV = force de l'équipe × hpK), intro ('chute' | 'lueur' | 'vol'), hover,
     init(F,e), next(F) → nom de l'attaque suivante, ai{état(F,e,dt)}, hit(F,e,b) → multiplicateur ou null si le coup est absorbé,
     objHit(F,o,b), objDraw(o,t), under(F,e,t), over(F,e,t), step(F,e,dt), note(F), bar(F), lights(F), win, lose, port.
   tys = types de la famille : bon type ×1,5, mauvais type (même « sans effet ») ×0,75, jamais zéro (gtEff).
   Hors « affaibli », dégâts ×0,75 ; affaibli, ×2. Sous la moitié des PV : colère. */
const GTD={};
let GTB=null,gtHurt=false;const GTFL=12,gtOn=()=>!!(G&&G.geant&&(G.floor===GTFL||gtHurt||rtOn()));
{const o=biomeOf;biomeOf=function(f){return f===GTFL?'foret':o(f)}}
{const o=genFloor;genFloor=function(){if(!gtOn())return o.apply(this,arguments);G.rooms={'0,0':{gx:0,gy:0,type:'geant',cleared:false,sz:'big'}};G.roomsFloor=G.floor;G.trap=null;G.rumor=false}}
{const o=initRoom;initRoom=function(r){if(!gtOn())return o(r);r.init=true;r.enemies=[];r.pick=[];r.items=[];r.grass=[];r.fires=[];r.gift=null;setGeo(r);r.grid=new Array(COLS*ROWS).fill(0);for(const i of foretMake().cells)if(i>=0&&i<r.grid.length)r.grid[i]=1;connected(r)}}
/* rien n'est enregistré ni effacé pendant ces combats */
{const o=saveRun;saveRun=function(){if(gtOn())return;o()}}
{const o=clearRun;clearRun=function(){if(gtOn())return;o()}}
{const o=jingle;jingle=function(k){if(k==='over'&&gtOn())return;o(k)}}
/* ---- images ---- */
const GTW=80,GTH=72,GTI={};const gtD=()=>GTD[G.geant.id];
for(const k in GEANT_PNG){const im=new Image();im.src=GEANT_PNG[k];GTI[k]={im,w:null}}
function gtWhite(k){const s=GTI[k];if(s.w)return s.w;if(!s.im.complete||!s.im.naturalWidth)return null;const c=document.createElement('canvas');c.width=s.im.naturalWidth;c.height=s.im.naturalHeight;const g=c.getContext('2d');g.drawImage(s.im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);return s.w=c}
/* ---- entrer, sortir ---- */
function gtEnter(id){if(!gtOn())GTB={floor:G.floor,rooms:G.rooms,roomsFloor:G.roomsFloor,cur:G.cur,trap:G.trap,x:P.x,y:P.y,hp:G.team.map(m=>[m,m.hp,m.ko]),act:G.act,mode:'play'};
 G.test=true;for(const m of G.team){m.ko=false;m.hp=m.max}G.geant={id,ph:'intro',t:0};G.floor=GTFL;G.rt=null;FORMODE='geant';genFloor();enter('0,0',null);
 gtFoe(id);P.x=CX;P.y=IY1-90;for(const f of G.team){f.fx=P.x;f.fy=P.y}updCam(true);resumePlay();try{closeLate()}catch(_){}}
/* le boss lui-même : ses PV suivent la force de l'équipe */
function gtFoe(id){const m=act(),s=mst(m),dps=s.dmg/Math.max(.08,s.rate)*(['duo','twin'].includes(s.shot)?2:1)*(1+.18*(G.team.length-1));
 const D=GTD[id],e={kind:'geant',boss:true,gid:id,x:CX,y:CY-70,r:D.r||62,hp:1,max:1,lvl:Math.max(8,m.lvl),t:0,flash:0,slow:0,para:0,under:true,t1:null};e.hp=e.max=Math.round(dps*D.hpK);
 Object.assign(G.geant,{e,z:900,dps,pose:'repos',st:'repos',s:0,k:0,cd:1.4,n:0,last:'',rage:0,sq:0,fx:[],hits0:G.bossHits||0,T:0,gav:0});R().enemies=[e]}
function closeLate(){G.msgs=[];G.texts=[]}
function gtLeave(){const B=GTB;GTB=null;G.geant=null;if(!B){G={mode:'home',msel:0};return}G.floor=B.floor;G.rooms=B.rooms;G.roomsFloor=B.roomsFloor;G.cur=B.cur;G.trap=B.trap;for(const[m,hp,ko]of B.hp){m.hp=Math.min(m.max,hp);m.ko=ko}G.act=B.act;
 G.pb=[];G.eb=[];G.strikes=[];G.haz=[];G.fxr=[];setGeo(R());P.x=B.x;P.y=B.y;P.dash=null;for(const f of G.team){f.fx=P.x;f.fy=P.y}P.trail=[];P.inv=1.5;updCam(true);resumePlay()}
/* ---- dégâts ---- */
const gtEff=ty=>{if(!ty||!EFF[ty])return 1;const e=effOn(ty,{type:gtD().tys[0],type2:gtD().tys[1]});return e>1?1.5:e<1?.75:1};
/* le jeu l'écrit, sans noyer l'écran : au changement, puis toutes les 4 s */
function gtEffSay(k,x,y){const F=G.geant,n=performance.now();if(k===1||(F.efK===k&&n-F.efT<4000))return;F.efK=k;F.efT=n;txt(x,y-96,k>1?'Très efficace !':'Peu efficace…',k>1?'#7ad15a':'#b3a6c6')}
{const o=hit;hit=function(t,b,w){if(!t||t.kind!=='geant'||!gtOn())return o(t,b,w);const F=G.geant,x=t.x,y=t.y;if(F.ph!=='fight'||F.st==='saut'&&F.air){if(b)b.l=0;return}
  const D=gtD(),g=F.st===D.weak,m=D.hit?D.hit(F,t,b,g):g?2:.75;if(m===null)return;
  const d=b.dmg,k=b.own===false?1:gtEff(b.type);b.dmg=d*m*k;gtEffSay(k,x,y);try{o(t,b,w)}finally{b.dmg=d;t.x=x;t.y=y}t.para=t.frz=t.slow=0;if(g&&Math.random()<.35)burst(b.x??t.x,b.y??t.y,'#c8fbff',4,110)}}
/* objets du combat (ferraille, feux follets, reflets) : de vraies cibles, rangées avec les ennemis */
{const o=hit;hit=function(t,b,w){if(!t||t.kind!=='gtobj')return o(t,b,w);if(!gtOn())return;b.l=0;b.imp=1;t.flash=.1;if(G.geant.ph==='fight')gtD().objHit(G.geant,t,b)}}
const gtObj=(sub,x,y,rr,q)=>{const o={kind:'gtobj',sub,x,y,r:rr,hp:1,max:1,lvl:1,t:0,flash:0,slow:0,para:0,t1:null,...q};R().enemies.push(o);return o},gtObjs=sub=>R().enemies.filter(o=>o.kind==='gtobj'&&!o.gone&&(!sub||o.sub===sub)),gtDel=o=>{o.gone=true;o.hp=0;R().enemies=R().enemies.filter(q=>q!==o)};
{const o=killEnemy;killEnemy=function(e){if(e&&e.kind==='geant'){gtDown(e);return}if(e&&e.kind==='gtobj')return;o(e)}}
{const o=hurt;hurt=function(ty,lv,src){if(!gtOn())return o(ty,lv,src);if(G.geant.ph!=='fight'||ty==='rien')return;if(rtOn())return o(ty,lv,src);/* route 2 : dégâts de la couche, vraie défaite */const f=G.floor,GE=G.geant;G.floor=4;gtHurt=true;/* dégâts de la couche 4 */try{o(ty,lv,src)}finally{G.floor=f;gtHurt=false}if(G.mode==='over'){G.mode='play';GE.ph='ko';GE.t=0;gtClear();cryGt(.9)}}}
function gtClear(){G.eb=[];G.strikes=[];G.haz=[];if(G.geant)G.geant.fx=[]}
const cryGt=(k=1)=>{atkSnd('rumble',null,null,.9*k);atkSnd('warble')};
function gtDown(e){const F=G.geant;e.hp=1;e.dead=false;if(F.ph!=='fight')return;F.ph='mort';F.t=0;F.pose=gtD().rows[gtD().weak]!=null?gtD().weak:'repos';F.z=0;F.air=false;e.under=true;for(const o of gtObjs())gtDel(o);if(gtD().clear)gtD().clear(F);gtClear();G.shake=.6;cryGt(1.4);burst(e.x,e.y,'#c8fbff',40,300);burst(e.x,e.y,'#8678c8',30,220)}
/* ---- déroulé ---- */
function gtGo(st){const F=G.geant,D=gtD();F.st=st;F.s=0;F.k=0;F.air=false;F.pose=(D.poses&&D.poses[st])||(D.rows[st]!=null?st:'repos')}
function gtNext(){const F=G.geant,k=gtD().next(F);F.last=k;gtGo(k)}
/* affaibli : on vide la salle de ses tirs, on l'annonce */
function gtStun(F,e){const D=gtD();F.gav++;G.eb=[];gtGo(D.weak);G.shake=.35;atkSnd('thud');burst(e.x,e.y+30,'#c8fbff',34,240);txt(e.x,e.y-120,D.weakMsg,'#c8fbff')}
const gtSay=(e,t,c='#ffd98a')=>txt(e.x,e.y-120,t,c);
function gtLand(e,F){F.z=0;F.sq=.28;G.shake=.4;atkSnd('thud',e.x,e.y);atkSnd('rumble',e.x,e.y,.5);burst(e.x,e.y+50,'#3b5a6a',26,220);(G.fxr=G.fxr||[]).push({x:e.x,y:e.y+20,R:30,max:150,l:.35,c:'#a99ce4'})}
function gtShotAt(x,y,a,v,r=8,l=5,c){const D=gtD(),e=G.geant.e;eshot(x,y,a,v,c||D.eb,false,c?null:D.ty,r);const b=G.eb[G.eb.length-1];b.l=l;b.lv=e.lvl;return b}
const gtShot=(e,a,v,r,l,c)=>gtShotAt(e.x,e.y+4,a,v,r,l,c);
const gtAim=(x,y)=>Math.atan2(P.y-y,P.x-x);
function gtRest(F,k){gtGo('repos');F.cd=k*(F.rage?.72:1.1)}
function gtUpd(dt){const F=G.geant,e=F.e,D=gtD();F.t+=dt;F.gulp=Math.max(0,(F.gulp||0)-dt);F.sq=Math.max(0,F.sq-dt);const once=(k,f)=>{if(!F['o'+F.ph+k]&&F.t>=k){F['o'+F.ph+k]=1;f()}};
 for(const q of F.fx){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt}F.fx=F.fx.filter(q=>q.t>0);
 if(F.ph==='intro'){G.noFire=true;once(.6,()=>{atkSnd('rumble',null,null,1)});const u=clamp((F.t-1.1)/.75,0,1),land=D.intro==='chute';F.al=D.intro==='lueur'?u:1;F.z=land||D.intro==='vol'?(F.t<1.1?900:D.intro==='vol'?700*(1-clamp((F.t-1.1)/1.1,0,1))**2:900*(1-u*u)):0;
  once(1.85,()=>{if(land){gtLand(e,F);for(let i=0;i<3;i++)burst(e.x+rnd(-120,120),e.y+40,'#2b5a54',12,180)}else{burst(e.x,e.y,D.acc,40,260);burst(e.x,e.y,'#ffffff',16,180);atkSnd('chime')}});F.pose=F.t>2.3&&F.t<3.7?D.roar:'repos';once(2.3,()=>{cryGt(1.3);G.shake=.35});
  if(F.t>4.3){F.ph='fight';F.t=0;F.z=0;e.under=false;G.noFire=false;F.al=1;if(D.init)D.init(F,e);gtGo('repos');F.cd=.8}return}
 if(F.ph==='fight'){F.T+=dt;F.s+=dt;if(!F.rage&&e.hp<e.max/2&&F.st!==D.weak&&!(D.noRage||[]).includes(F.st)&&!F.air){F.rage=1;gtClear();gtRest(F,1.4);cryGt(1.5);G.shake=.5;if(D.onRage)D.onRage(F,e);gtSay(e,(D.fem?'Elle':'Il')+' se met en colère !','#ff5040');burst(e.x,e.y,'#ff5040',30,260);for(let i=0;i<16;i++)gtShot(e,i*Math.PI/8,140)}
  if(D.step)D.step(F,e,dt);if(F.ph!=='fight')return;if(F.st===D.weak){if(F.s>D.weakT){burst(e.x,e.y,D.acc,24,220);if(D.wake)D.wake(F,e);gtRest(F,.7)}}else if(F.st==='repos'&&!D.ai.repos){F.cd-=dt;const d=dist(e.x,e.y,P.x,P.y)||1;if(d>150){e.x+=(P.x-e.x)/d*24*dt;e.y+=(P.y-e.y)/d*24*dt}if(F.cd<=0)gtNext()}else D.ai[F.st](F,e,dt);if(F.ph!=='fight')return;e.x=clamp(e.x,IX0+100,IX1-100);e.y=clamp(e.y,IY0+60,IY1-80);if(!F.air&&!F.gone&&dist(e.x,e.y+16,P.x,P.y)<e.r+P.r-4){hurt(D.ty,e.lvl,e);if(F.ph!=='fight')return;const d=dist(P.x,P.y,e.x,e.y+16)||1;moveP((P.x-e.x)/d*260*dt,(P.y-e.y-16)/d*260*dt)}return}
 G.noFire=true;
 if(F.ph==='mort'){if(F.t<3.4&&Math.random()<dt*26)F.fx.push({x:e.x+rnd(-50,50),y:e.y+rnd(0,50),vx:rnd(-20,20),vy:rnd(-150,-70),t:1.8,st:1});if(F.t<2.6&&Math.random()<dt*5){burst(e.x+rnd(-70,70),e.y+rnd(-60,60),pick(['#c8fbff',D.acc,'#ffffff']),12,160);atkSnd('thud',e.x,e.y)}once(2.7,()=>{burst(e.x,e.y,'#ffffff',50,340);G.shake=.4;atkSnd('chime')});if(F.t>4.4)gtResult(true)}
 if(F.ph==='ko'){F.pose=F.t>1.2&&F.t<2.4?D.roar:'repos';if(F.t>2.8)gtResult(false)}}
function gtResult(win){const F=G.geant;F.win=win;F.res=performance.now();G.mode='geant';for(const k in keys)keys[k]=false;mouse.down=false;if(win)jingle('capture')}
{const o=update;update=function(dt){if(!G.team||!gtOn()){o(dt);return}o(dt);if(G.mode!=='play'||!gtOn())return;try{gtUpd(dt)}catch(e){logErr('boss géant',e)}}}
{const o=updEnemy;updEnemy=function(r,e,dt){if(e.kind==='geant'||e.kind==='gtobj'){e.t+=dt;return}o(r,e,dt)}}
/* ni Cupule ni capture ici */
{const o=canThrow;canThrow=function(){if(gtOn()){if(G.hintCd<=0){msg('On ne capture pas un boss géant');G.hintCd=2}return false}return o()}}
/* la caméra garde le boss et le joueur à l'écran */
{const o=updCam;updCam=function(snap){if(!gtOn()||!G.geant.e){o(snap);return}const e=G.geant.e,x=P.x,y=P.y,vh=H-TOP,D=gtD(),C=D.cam&&G.geant.ph==='fight'&&D.cam(G.geant),K=D.camK||1,cx=C?x+clamp(C[0]-x,-330,330):x+clamp((e.x-x)*.42*K,-300,300),cy=C?y+clamp(C[1]-y,-205,205):y+clamp((e.y-30-y)*.5*K,-170,170);P.x=cx;P.y=cy;try{o(snap)}finally{P.x=x;P.y=y}}}
/* ---- dessin ---- */
/* pluie d'encre : une goutte tombe dans un cercle violet */
{const o=drawStrikes;drawStrikes=function(t){if(!gtOn()){o(t);return}for(const s of G.strikes||[]){const p=1-s.t/s.d,q=GR(s.r*p);const enc=s.kind==='encre';ctx.fillStyle=enc?`rgba(138,90,224,${.12+.12*p})`:`rgba(255,122,74,${.1+.14*p})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();ctx.fillStyle=`rgba(26,15,48,${.35+.3*p})`;ctx.beginPath();ctx.arc(s.x,s.y,q,0,7);ctx.fill();ctx.strokeStyle=p>.7&&Math.sin(t*30)>0?'#ff5040':enc?'#b79cff':'#ffb07a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.stroke();if(s.kind!=='encre'){if(gtD().strike)gtD().strike(s,p,t);continue}const y=s.y-(1-p)*(1-p)*520;ctx.fillStyle='#0e0b1c';ctx.fillRect(GR(s.x)-9,GR(y)-15,21,24);ctx.fillRect(GR(s.x)-3,GR(y)-24,9,9);ctx.fillStyle='#8a5ae0';ctx.fillRect(GR(s.x)-6,GR(y)-12,15,18);ctx.fillRect(GR(s.x),GR(y)-21,3,9);ctx.fillStyle='#cdb4ff';ctx.fillRect(GR(s.x)-3,GR(y)-9,3,6)}}}
{const o=drawRoom;drawRoom=function(r){if(!gtOn()){o(r);return}ctx.fillStyle='#070a14';ctx.fillRect(-200,0,worldW()+400,worldH()+200);foretRoom()}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!gtOn()){o(r,t);return}const F=G.geant,e=F.e;foretDark([[P.x/3,P.y/3,82,1],[e.x/3,(e.y-10)/3,70,F.gone?0:F.st===gtD().weak||F.ph==='mort'?1.2:F.ph==='intro'&&F.t<1.8?0:.9],...(gtD().lights&&F.ph==='fight'?gtD().lights(F):[])],t)}}
{const o=drawMinimap;drawMinimap=function(){if(!gtOn()||rtOn())o()}}
{const o=drawKeysHud;drawKeysHud=function(t){if(!gtOn())o(t)}}
{const o=drawEnemy;drawEnemy=function(e){if(e.kind==='gtobj'){if(gtOn())gtD().objDraw(e,performance.now()/1000,G.geant);return}if(e.kind!=='geant'){o(e);return}gtDraw(e)}}
const GR=v=>Math.round(v/3)*3;
/* ombre, en paliers de 3 px */
function gtShade(x,y,k,a){ctx.fillStyle=`rgba(3,4,14,${(.2+.35*k)*a})`;const om=(G.geant&&gtD().om)||1/* petit boss : petite ombre */,rx=(54+48*k)*om,ry=(12+10*k)*(om<1?.6:1);for(let j=-Math.floor(ry/3);j<=ry/3;j++){const w=GR(rx*Math.sqrt(Math.max(0,1-(j*3/ry)**2)));ctx.fillRect(GR(x)-w,GR(y)+j*3,2*w,3)}}
function gtSprite(id,pose,x,y,q){const S=GTI[id],D=GTD[id];if(!S||!S.im.complete||!S.im.naturalWidth)return 0;const f=q.f,row=D.rows[pose]||0,sq=q.sq||0,w=GR(240*(1+sq)),h=GR(216*(1-sq)),X=GR(x-w/2),Y=GR(y+102-h);
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=q.a;ctx.drawImage(S.im,f*GTW,row*GTH,GTW,GTH,X,Y,w,h);const wt=q.wh>0&&gtWhite(id);if(wt){ctx.globalAlpha=q.a*q.wh;ctx.drawImage(wt,f*GTW,row*GTH,GTW,GTH,X,Y,w,h)}ctx.restore();return Y}
function gtDraw(e){const F=G.geant,D=gtD(),t=performance.now()/1000;if(D.under&&F.ph==='fight')D.under(F,e,t);if(F.gone)return;const k=1-Math.min(1,F.z/420),fade=(F.ph==='mort'?clamp((3.4-F.t)/.7,0,1):1)*(F.al??1),wk=F.st===D.weak;if(fade<=0)return;
 gtShade(e.x,e.y+88,k,fade);
 if(F.air&&F.z>30){ctx.strokeStyle=`rgba(255,80,64,${.5+.35*Math.sin(t*22)})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+80,104,34,0,0,7);ctx.stroke()}
 if(F.ph==='intro'&&F.t<1.1)return;const hv=D.hover&&!wk&&F.ph!=='mort'?D.hover+Math.sin(t*2.6)*6:0;
 const y=gtSprite(D.id,F.pose,e.x+(F.ph==='mort'?rnd(-3,3):0),e.y-F.z-hv,{f:Math.floor(t*(F.ph==='mort'||(D.fast||[]).includes(F.st)?9:F.rage?7:5))%4,a:fade*(D.ghost&&D.ghost(F)?.62:1),sq:Math.sin(Math.min(1,F.sq/.28)*Math.PI)*.13+(F.gulp>0?-.03:0),wh:e.flash>0||F.ph==='mort'&&Math.sin(t*30)>.6?(wk?.55:.32):0});
 if(F.rage&&F.ph==='fight'&&!wk&&F.st!=='reflets')for(const s of[-1,1])for(let i=0;i<2;i++){const u=(t*1.6+i*.5+(s>0?.25:0))%1;ctx.fillStyle=`rgba(255,120,90,${.7*(1-u)})`;ctx.fillRect(GR(e.x+s*(60+u*18)),GR(y+18-u*42),9,9)}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);if(!gtOn())return;try{gtFx(t)}catch(e){logErr('boss géantD',e)}}}
function gtFx(t){const F=G.geant,e=F.e,D=gtD();if(D.over&&F.ph==='fight')D.over(F,e,t);
 for(const q of F.fx){const a=Math.min(1,q.t*2);ctx.globalAlpha=a;if(q.st){ctx.fillStyle='#fff0a8';ctx.fillRect(GR(q.x)-3,GR(q.y),9,3);ctx.fillRect(GR(q.x),GR(q.y)-3,3,9)}else if(q.c){ctx.fillStyle=q.c;ctx.fillRect(GR(q.x)-3,GR(q.y)-3,q.w||6,q.w||6)}else{ctx.fillStyle='#1a0f30';ctx.fillRect(GR(q.x)-6,GR(q.y)-6,15,18);ctx.fillStyle='#8a5ae0';ctx.fillRect(GR(q.x)-3,GR(q.y)-3,9,12)}}ctx.globalAlpha=1}
/* bandeau : PV, et appétit pendant qu'il avale */
{const o=drawHUD;drawHUD=function(){o();if(gtOn()&&G.mode!=='geant')try{gtHud()}catch(e){logErr('boss géantH',e)}}}
function gtHud(){const F=G.geant,e=F.e,D=gtD(),N=[D.n,D.sub],wk=F.st===D.weak,t=performance.now()/1000;
 if(F.ph==='intro'){if(F.t<2.1)return;const a=clamp(Math.min((F.t-2.1)/.25,(4.3-F.t)/.3),0,1),y=H*.66;ctx.save();ctx.globalAlpha=a*.82;ctx.fillStyle='#120d20';ctx.fillRect(0,y-46,W,92);ctx.fillStyle=D.acc;ctx.fillRect(0,y-46,W,3);ctx.fillRect(0,y+43,W,3);ctx.globalAlpha=a;goldTxt(N[0],SCX,y+4,40,'center','#fff4e0');ctx.font=F_(16);ctx.textAlign='center';ctx.fillStyle='#cdc4fa';ctx.fillText(N[1],SCX,y+30);ctx.font=F_(13);{const w=D.tys.map(k=>ctx.measureText(TD[k].n).width+14);let bx=SCX-(w.reduce((a,b)=>a+b,0)+(w.length-1)*8)/2;for(const k of D.tys)bx+=badge(bx,y+66,k,true,13)+8}ctx.restore();return}
 if(F.ph!=='fight')return;const x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,acc=wk?'#7ae0f0':F.rage?'#ff5040':D.acc,S=GTI[F.id];foePlate(x,y,bw,bh,acc,517);
 portraitMedal(x+34,y+bh/2,22,acc,()=>{ctx.imageSmoothingEnabled=false;ctx.drawImage(S.im,...D.port,x+8,y+bh/2-20,54,42)},{pulse:wk});
 const lx=x+68,tw=bw-88;goldTxt(N[0],lx,y+20,16,'left','#fff4e0');ctx.font=FF(16);{let bx=lx+ctx.measureText(N[0]).width+12;for(const k of D.tys)bx+=badge(bx,y+19,k,true,11)+5}ctx.textAlign='right';ctx.font=FF(12.5,400);const nt=wk?'dégâts doublés !':(D.note&&D.note(F))||(F.rage?'en colère':'');ctx.fillStyle=wk?'#c8fbff':D.note&&D.note(F)?'#ffd98a':'#ff9a86';ctx.fillText(nt,lx+tw,y+19.5);
 ornBar(lx+6,y+31,tw-12,11,clamp(e.hp/e.max,0,1),wk?'#3a9ac0':'#6a4ab8',wk?'#c8fbff':'#b79cff');
 if(D.edge)for(const[ox,oy]of D.edge(F)){const sx=ox-CAM.x,sy=oy-CAM.y,X=clamp(sx,26,W-26),Y=clamp(sy,TOP+58,H-90);if(Math.abs(X-sx)+Math.abs(Y-sy)>30){gtFlame(X,Y,2.6,t,false,false);const a=Math.atan2(sy-Y,sx-X);ctx.fillStyle='#c8fbff';for(let k=0;k<3;k++)ctx.fillRect(GR(X+Math.cos(a)*(18+k*4))-(2-k)*1.5,GR(Y+Math.sin(a)*(18+k*4))-(2-k)*1.5,(3-k)*3,(3-k)*3)}}
 const br=D.bar&&!wk&&D.bar(F);if(br){const q=clamp(br.q,0,1),X=SCX-105,Y=y-24;ctx.fillStyle='#120d20';ctx.fillRect(X-6,Y-6,222,21);ctx.fillStyle='#8a5a2a';ctx.fillRect(X-3,Y-3,216,15);ctx.fillStyle='#2a1c30';ctx.fillRect(X,Y,210,9);ctx.fillStyle=q>.75?'#fff0a8':'#f2c14e';ctx.fillRect(X,Y,GR(210*q),9);ctx.font=F_(12);ctx.textAlign='center';ctx.fillStyle='#ffe8b8';ctx.strokeStyle='#120d20';ctx.lineWidth=4;ctx.strokeText(br.l,SCX,Y-11);ctx.fillText(br.l,SCX,Y-11)}}
/* ---- résultat ---- */
const GTR=i=>({x:SCX-250+i*260,y:404,w:240,h:54});let gtSel=0;
function gtPick(i){uiSnd('ok');if(i===0)gtEnter(G.geant.id);else gtLeave()}
function gtClick(p){if(performance.now()-G.geant.res<350)return;for(let i=0;i<2;i++)if(inR(p,GTR(i))){gtPick(i);return}}
function gtKey(e){if(performance.now()-G.geant.res<350)return;if(['ArrowLeft','ArrowRight','KeyA','KeyD','Tab'].includes(e.code)){gtSel^=1;uiSnd('tab')}else if(['Enter','NumpadEnter','Space'].includes(e.code))gtPick(gtSel);else if(e.code==='Escape')gtPick(1)}
function gtPanel(){const F=G.geant,D=gtD(),t=performance.now()/1000,s=Math.floor(F.T),n=(G.bossHits||0)-F.hits0,pc=Math.max(1,Math.ceil(100*F.e.hp/F.e.max));ctx.fillStyle='rgba(6,6,18,.66)';ctx.fillRect(0,0,W,H);frame(SCX-290,176,580,310,F.win?'#f2c14e':D.acc,{r:16,lw:4});ctx.textAlign='center';
 goldTxt(F.win?`${D.n} est vaincu${D.fem?'e':''} !`:D.lose,SCX,232,30,'center',F.win?'#fff4e0':'#cdc4fa');ctx.font=F_(16);ctx.fillStyle='#e8dff5';ctx.fillText(F.win?D.win:`Il lui restait ${pc} % de ses PV.`,SCX,268);
 ctx.fillStyle='#b3a6c6';ctx.font=F_(15);ctx.fillText(`Temps : ${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')} s   ·   Coups reçus : ${n}   ·   ${D.count} : ${F.gav} fois`,SCX,308);ctx.fillStyle='#8a7da0';ctx.font=F_(13);ctx.fillText('Combat d\'essai : rien n\'est compté, ta partie reprend où tu l\'avais laissée.',SCX,346);
 ['Rejouer','Retour au donjon'].forEach((l,i)=>{const b=GTR(i),on=inR(mouse,b)||(!TC.on&&gtSel===i&&!inR(mouse,GTR(1-i)));woodBtn(b.x,b.y,b.w,b.h,on,false,t);ctx.font=F_(18);ctx.textAlign='center';ctx.fillStyle=on?'#fff4e0':'#f0dcc0';ctx.fillText(l,b.x+b.w/2,b.y+34)})}
{const o=draw;draw=function(){o();if(G.mode==='geant'&&gtOn())gtPanel()}}
/* ---- musique ---- */
{const o=musicWant;musicWant=function(){const F=G.geant;if(!G.team||!gtOn()||['win','quit','title'].includes(G.mode))return o();SND.bpmK=F.rage?1.08:1;SND.intense=false;return F.ph==='intro'?(F.t<1.9?null:'arene'):F.ph==='fight'?'arene':null}}
/* ---- nouvelle partie : on oublie le combat ---- */
{const o=newGame;newGame=function(...a){GTB=null;if(G)G.geant=null;o(...a);G.geant=null}}
/* ---- mode test : onglet « Boss » ---- */
TST_TABS.push('Boss');
let gtLv=1;const tstGt=id=>()=>{G.tstGt=[id,gtLv];tstSay('Le combat commence en fermant ce menu')};
const TST_GT=[["Niveau de l'équipe",[1,5,12,20].map(l=>[l>1?`Montée au Nv ${l}`:'Comme elle est',()=>{gtLv=l;if(G.tstGt)G.tstGt[1]=l},()=>gtLv===l?'  ✔':''])],['Boss géants',[]],['Boss géants (suite)',[]]];
function gtMenu(){Object.values(GTD).forEach((D,i)=>TST_GT[i<5?1:2][1].push([D.n,tstGt(D.id),()=>G.tstGt&&G.tstGt[0]===D.id?'  ✔':'']))}
{const o=tstCols;tstCols=function(){if(!TST_GT[1][1].length)gtMenu();return tstTab===TST_TABS.indexOf('Boss')?TST_GT:o()}}
{const o=closeTest;closeTest=function(){const L=G.tstGt;G.tstGt=null;o();if(L){if(L[1]>1)for(const m of G.team)while(m.lvl<L[1]){levelUp(m);m.xp=0}gtEnter(L[0])}}}
/* changer de couche depuis le mode test quitte l'arène */
{const o=tstFloor;tstFloor=function(f){if(gtOn()){G.geant=null;GTB=null}o(f)}}
