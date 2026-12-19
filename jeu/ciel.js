/* Capture Donjon — jeu/ciel.js */
/* ================= couche légendaire : Les Hauteurs de l'Orage (quête de Pétaix, étape 2) =================
   Active quand G.leg.st==='ciel' et G.floor===6 (la couche 6 est remplacée).
   · Plan court en chaîne : départ, 4 ou 5 salles de combat, salle de soin, salle de Pétaix.
   · Décor : plateformes de pierre au-dessus des nuages, vide (case 2) au lieu des murs et par endroits,
     nuages au sol (case 3) qui ralentissent, paratonnerres (case 1, comme des rochers).
   · Vide : une créature qui n'est pas de type Vol peut y marcher et tombe : −1 PV, retour à l'entrée de la salle.
   · Vent : rafales de 3 s au plus, annoncées 1 s avant, puis pauses calmes ; elles poussent la créature et tous les tirs.
   · Éclairs : cases signalées une demi-seconde avant l'impact ; ils touchent aussi les ennemis.
   · Ennemis : créatures Électrik et Vol (jamais Sol), plus fortes que d'habitude.
   · Salle de soin : soigne l'équipe et offre une Super Cupule. */
const SKYF=6,SKYP=3;
const skyOn=()=>!!(G&&G.leg&&G.leg.st==='ciel'&&G.floor===SKYF);
BIOMES.orage={n:'Hauteurs de l\'Orage',floor:'#666f84',wall:'#24304a',line:'rgba(190,220,255,.06)',rock:['#7a8296','#3a4256','#a8b2c6'],pit:'rgba(140,170,220,.5)',door:'#7af0ff'};
{const o=biomeOf;biomeOf=function(f){return f===SKYF&&skyOn()?'orage':o(f)}}
{const o=musicWant;musicWant=function(){const m=o();return m==='orage'?'cristal':m}}
{const k0=COUCHES[SKYF-1];Object.defineProperty(COUCHES,SKYF-1,{get(){return skyOn()?LEGQ.petaix.sky:k0},configurable:true})}
/* ---- plan de la couche ---- */
{const o=genFloor;genFloor=function(){if(!skyOn())return o();genSky()}}
function genSky(){const K=(x,y)=>x+','+y,nC=ri(4,5),seq=[...Array(nC).fill('combat'),'soin','legende'];let rooms=null;
 for(let att=0;att<200&&!rooms;att++){const rs={'0,0':{gx:0,gy:0,type:'start'}};let x=0,y=0,ok=true;
  for(const ty of seq){let done=false;for(let a=0;a<24&&!done;a++){const[dx,dy]=pick([[1,0],[1,0],[0,-1],[0,-1],[-1,0],[0,1]]),nx=x+dx,ny=y+dy;if(rs[K(nx,ny)])continue;
    if(DIRS.some(([p,q])=>{const k=K(nx+p,ny+q);return rs[k]&&k!==K(x,y)}))continue;rs[K(nx,ny)]={gx:nx,gy:ny,type:ty};x=nx;y=ny;done=true}if(!done){ok=false;break}}
  if(ok)rooms=rs}
 for(const r of Object.values(rooms)){r.cleared=!['combat','legende'].includes(r.type);r.sky=true}
 G.rooms=rooms;G.roomsFloor=G.floor;G.trap=null;G.rumor=false;G.wind=null}
/* ---- salles ---- */
{const o=initRoom;initRoom=function(r){if(!skyOn())return o(r);initSkyRoom(r)}}
function skySpecies(){const pool=DEX.filter(d=>!isMythe(d)&&(hasT(d,'elec')||hasT(d,'vol'))&&!hasT(d,'sol')&&(d.stage||1)<=3);return pick(pool).id}
function initSkyRoom(r){r.init=true;r.enemies=[];r.pick=[];r.items=[];genSkyGrid(r,r.type==='combat'?'normal':r.type==='start'?'light':'empty');
 if(r.type==='combat'){const n=ri(5,7);for(let i=0;i<n;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>200),L=rollLvl();r.enemies.push(mkMonEnemy(skySpecies(),x,y,L.l+2,L.elite||Math.random()<.15))}}
 if(r.type==='soin'){r.pick.push({x:CX+90,y:CY+10,k:'superball',t0:performance.now()})}}
/* grille : vide en bordure et par endroits, nuages, paratonnerres ; les portes et le centre restent praticables */
function genSkyGrid(r,style){genGrid(r,'empty');const g=r.grid,mc=(COLS-1)/2,mr=(ROWS-1)/2,prot=new Set();if(style==='empty'){connected(r);return}
 for(let k=0;k<3;k++){prot.add(mr*COLS+k);prot.add(mr*COLS+COLS-1-k);prot.add(k*COLS+mc);prot.add((ROWS-1-k)*COLS+mc)}for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)prot.add((mr+b)*COLS+mc+a);
 const set=(c,w,t)=>{for(const[a,b]of[[c,w],[COLS-1-c,w],[c,ROWS-1-w],[COLS-1-c,ROWS-1-w]]){const i=b*COLS+a;if(!prot.has(i)&&a>=0&&b>=0&&a<COLS&&b<ROWS)g[i]=t}};
 for(let tries=0;tries<60;tries++){g.fill(0);
  const cw=ri(1,3),ch=ri(1,2);for(let c=0;c<cw;c++)for(let w=0;w<ch;w++)if(c+w<Math.max(cw,ch)+1)set(c,w,2);
  if(Math.random()<.6){const c=ri(4,mc-2);set(c,0,2);if(Math.random()<.5)set(c+1,0,2)}if(Math.random()<.5){const w=ri(1,mr-2);set(0,w,2)}
  const holes=style==='light'?0:ri(1,3);for(let n=0;n<holes;n++){let c=ri(2,mc-1),w=ri(2,mr-1);const len=ri(1,3);for(let j=0;j<len;j++){set(c,w,2);if(Math.random()<.5)c=clamp(c+pick([-1,1]),2,mc-1);else w=clamp(w+pick([-1,1]),2,mr-1)}}
  const clouds=ri(1,3);for(let n=0;n<clouds;n++){let c=ri(1,mc),w=ri(1,mr);for(let j=0;j<ri(2,4);j++){const i=w*COLS+c;if(!g[i])set(c,w,3);if(Math.random()<.5)c=clamp(c+pick([-1,1]),0,mc);else w=clamp(w+pick([-1,1]),0,mr)}}
  const rods=style==='light'?1:ri(1,2);for(let n=0;n<rods;n++){const c=ri(2,mc-1),w=ri(1,mr-1);if(!g[w*COLS+c])set(c,w,1)}
  if(connected(r))return}
 g.fill(0);connected(r)}
/* ---- se déplacer : vide et nuages ---- */
{const o=playerMask;playerMask=function(){const m=o();return skyOn()?(m&(1<<1)):m}}
{const o=moveP;moveP=function(dx,dy){if(skyOn()&&!hasT(sp(act().id),'vol')&&cellAt(R(),P.x,P.y)===3){dx*=.55;dy*=.55}o(dx,dy)}}
{const o=enter;enter=function(k,d){o(k,d);if(skyOn()){G.skyIn={x:P.x,y:P.y};G.skyBoltT=1.6;G.fall=null;G.skyQ=[]}}}
function skyFall(){const m=act(),now=performance.now();G.fall={t0:now,x:P.x,y:P.y,id:m.id,sh:m.shiny};atkSnd('whoosh',P.x,P.y);
 m.hp=Math.max(0,m.hp-1);P.hurtT=now;G.bossHits=(G.bossHits||0)+1;
 if(m.hp<=0){m.ko=true;koAdd({id:m.id,x:P.x,y:P.y,s:1.1*SPR_K,lx:P.ax,ly:P.ay,sh:m.shiny});const n=G.team.findIndex(t=>!t.ko);if(n<0){G.mode='over';G.overT=now;clearRun();jingle('over');return}msg(`${sp(m.id).name} est tombé dans le vide ! ${sp(G.team[n].id).name} prend le relais`);G.act=n}
 else msg('Tu tombes dans le vide ! −1 PV');
 const s=G.skyIn||{x:CX,y:CY};P.x=s.x;P.y=s.y;P.inv=1.4;G.fallCd=1;P.dash=null;fixPos();burst(P.x,P.y,'#dfe8f6',14,120)}
/* ---- vent ---- */
const WIND_DIRS=[[1,0],[-1,0],[0,1],[0,-1],[.71,.71],[-.71,.71],[.71,-.71],[-.71,-.71]];
function windOn(r){return r&&(r.type==='combat'||r.type==='start')}
function updWind(dt){const r=R();let w=G.wind;if(!w)w=G.wind={ph:'calm',t:rnd(2,3),dx:1,dy:0,gt:0};w.t-=dt;
 if(w.t<=0){if(w.ph==='calm'){w.ph='warn';w.t=1;[w.dx,w.dy]=pick(WIND_DIRS);if(windOn(r))atkSnd('wind',null,null,1)}else if(w.ph==='warn'){w.ph='gust';w.t=rnd(2.2,3);w.gt=w.t;if(windOn(r))atkSnd('wind',null,null,w.t)}else{w.ph='calm';w.t=rnd(3,4.5)}}
 if(w.ph==='gust'&&windOn(r)&&G.mode==='play'){const k=Math.min(1,(w.gt-w.t)/.4,w.t/.4),f=72*k*dt;if(!G.fall)moveP(w.dx*f,w.dy*f);for(const b of G.pb){b.x+=w.dx*f*1.6;b.y+=w.dy*f*1.6}for(const b of G.eb){b.x+=w.dx*f*1.6;b.y+=w.dy*f*1.6}}}
/* ---- éclairs ---- */
function updBolts(dt){const r=R();if(r.type!=='combat'||r.cleared)return;G.skyBoltT=(G.skyBoltT||0)-dt;
 if(G.skyBoltT<=0){G.skyBoltT=rnd(2.2,3.6);const n=Math.random()<.3?2:1;for(let k=0;k<n;k++){let x,y;if(k===0&&Math.random()<.55){[x,y]=[clamp(P.x+rnd(-60,60),IX0+20,IX1-20),clamp(P.y+rnd(-50,50),IY0+20,IY1-20)]}else[x,y]=freeCell(r);
   const s={x,y,r:30,t:.55,d:.55,kind:'bolt',ty:'elec',lv:lvlRef()+2,sky:true};(G.strikes=G.strikes||[]).push(s);(G.skyQ=G.skyQ||[]).push(s)}}
 if(G.skyQ)for(const s of G.skyQ)if(s.done&&!s.hitE){s.hitE=true;G.skyFlash=1;for(const e of r.enemies)if(e.hp>0&&dist(e.x,e.y,s.x,s.y)<s.r+e.r)hit(e,{dmg:2.5+.3*G.floor,type:'elec',vx:0,vy:0},false);(G.scorch=G.scorch||[]).push({x:s.x,y:s.y,t0:performance.now(),k:G.cur})}
 if(G.skyQ)G.skyQ=G.skyQ.filter(s=>!s.hitE)}
/* ---- salle de soin et salle de Pétaix ---- */
function skyRoomEvents(){const r=R();if(r.type==='soin'&&!r.healed){r.healed=true;let n=0;for(const m of G.team)if(!m.ko&&m.hp<m.max){m.hp=m.max;n++}burst(P.x,P.y,'#7ad15a',22,160);jingle('level');msg(n?'Une brise d\'altitude soigne ton équipe':'Une brise d\'altitude souffle doucement');setTimeout(()=>{if(R()===r)msg('Une Super Cupule t\'attend : la salle suivante est celle de Pétaix')},1800)}
 if(r.type==='legende'&&!r.cleared&&typeof legendRoom!=='function'){r.cleared=true;msg('Le ciel gronde… (le combat contre Pétaix arrive bientôt)');openCloudHole(r)}
 if(r.type==='legende'&&typeof legendRoom==='function')legendRoom(r)}
function openCloudHole(r){G.trap={k:G.cur,arm:1.4,x:CX,y:CY+30,side:1,t0:performance.now(),cloud:true};atkSnd('wind');burst(CX,CY+30,'#ffffff',20,140)}
{const o=update;update=function(dt){o(dt);if(!skyOn())return;try{
 G.fallCd=Math.max(0,(G.fallCd||0)-dt);if(G.mode==='play'&&!G.fall&&!P.dash&&!(G.fallCd>0)&&!hasT(sp(act().id),'vol')&&cellAt(R(),P.x,P.y)===2)skyFall();
 if(G.fall&&performance.now()-G.fall.t0>600)G.fall=null;updWind(dt);updBolts(dt);skyRoomEvents();if(G.skyFlash>0)G.skyFlash=Math.max(0,G.skyFlash-dt*3)}catch(e){logErr('ciel',e)}}}
/* ---- la descente par les nuages ---- */
{const o=startDescend;startDescend=function(){const T=G.trap;o();if(G.desc&&T&&T.cloud){G.desc.fall=true;G.desc.clouds=Array.from({length:16},(_,i)=>({x:Math.random()*W,y:Math.random()*H,v:rnd(260,620),s:rnd(.6,1.5),k:i%4}))}}}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(d&&d.fall&&d.clouds)for(const c of d.clouds){c.y-=c.v*dt;if(c.y<-80){c.y=H+80+rnd(0,60);c.x=Math.random()*W}}o(dt)}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.fall||d.t<DESC_GEN||d.t>=DESC_OPEN){o();return}const q=(d.t-DESC_GEN)/(DESC_OPEN-DESC_GEN),a=Math.min(1,q*5,(1-q)*6);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fb0d8');g.addColorStop(.55,'#3d5a8a');g.addColorStop(1,'#120c1c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const C=cloudCvs();for(const c of d.clouds){const cv=C[c.k],w=cv.width*c.s,h=cv.height*c.s;ctx.globalAlpha=(.4+.35*(c.s-.6))*Math.max(.2,1-c.y/H*.6);ctx.drawImage(cv,Math.round(c.x-w/2),Math.round(c.y-h/2),w,h)}ctx.globalAlpha=1;
 {const x=SCX+Math.sin(d.t*3)*10,y=200+Math.sin(d.t*5)*4;drawMon(ctx,sp(d.id),x,y,.8*SPR_K,{sh:d.sh,lx:0,ly:1})}
 ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle='#e6eeff';ctx.font=F(15,600);ctx.fillText('Tu plonges à travers les nuages…',SCX,290);
 ctx.fillStyle=BIO().door||'#9be7ff';ctx.font=F(16,700);ctx.fillText(`COUCHE ${d.to}`,SCX,340);ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(coucheNom(d.to),SCX,388);
 ctx.fillStyle='#c8d0e0';ctx.font=F(14);ctx.fillText('Retour dans les profondeurs de la grotte',SCX,420);
 if(d.t>1.3){ctx.fillStyle='#8a94b0';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-40)}ctx.globalAlpha=1}}
{const o=drawStairs;drawStairs=function(T,time){if(!T.cloud){o(T,time);return}const ap=T.t0?Math.min(1,(performance.now()-T.t0)/900):1,e=1-Math.pow(1-ap,3),R0=46*e,p=SKYP;if(R0<3)return;
 ctx.save();for(let j=-R0;j<=R0;j+=p)for(let i=-R0*1.5;i<=R0*1.5;i+=p){const d=Math.hypot(i/1.5,j)/R0;if(d>1)continue;const sw=Math.sin(Math.atan2(j,i/1.5)*3+d*6-time*3);ctx.fillStyle=d>.86?'#dfe8f6':d>.7?(sw>0?'#b4c4dc':'#8ea2c2'):d>.45?(sw>.2?'#5a78a8':'#3d5a8a'):'#1a2a4a';ctx.fillRect(Math.round((T.x+i)/p)*p,Math.round((T.y+j)/p)*p,p,p)}
 if(ap>=1){const b=Math.sin(time*4)*3;ctx.fillStyle='rgba(242,193,78,.9)';ctx.beginPath();ctx.moveTo(T.x-8,T.y-R0-24+b);ctx.lineTo(T.x+8,T.y-R0-24+b);ctx.lineTo(T.x,T.y-R0-14+b);ctx.closePath();ctx.fill()}ctx.restore()}}
/* ---- dessin de la salle ---- */
const SKYC={};
function skyNoise(x,y,s){let h=Math.imul(x*374761393+y*668265263+s*982451653|0,1274126177);h=Math.imul(h^(h>>>13),1103515245);return((h^(h>>>16))>>>0)/4294967296}
function skyPlat(r){const key=G.floor+':'+r.gx+','+r.gy+':'+r.grid.join('');if(SKYC[key])return SKYC[key];const p=SKYP,CW=COLS*TS,CH=ROWS*TS+24,cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const g=cv.getContext('2d'),sd=(r.gx*31+r.gy*17+7)&1023;
 const at=(c,w)=>c<0||w<0||c>=COLS||w>=ROWS?2:r.grid[w*COLS+c],B=TS/p,PAL=['#596175','#626b80','#6d768c','#78829a'];
 const px=(x,y,c)=>{g.fillStyle=c;g.fillRect(x*p,y*p,p,p)};
 for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++){const t=at(c,w);if(t===2)continue;const ox=c*B,oy=w*B;
  for(let y=0;y<B;y++)for(let x=0;x<B;x++){const gx=ox+x,gy=oy+y,tx=gx%8,ty=gy%8,joint=(tx===0||ty===0),n=skyNoise(gx>>1,gy>>1,sd);let col=PAL[Math.min(3,Math.floor(n*4))];if(joint)col='#454c5e';else if(tx===1||ty===1)col=n>.5?'#8a94aa':col;px(gx,gy,col)}
  if(skyNoise(c,w,sd+3)<.25){let x=ox+3+Math.floor(skyNoise(c,w,sd+4)*8),y=oy+3;for(let k=0;k<7;k++){px(x,y,'#3a4052');y++;x+=skyNoise(c+k,w,sd+5)<.5?-1:1;x=clamp(x,ox+1,ox+B-2)}}
  if(at(c,w-1)===2)for(let x=0;x<B;x++){px(ox+x,oy,'#b8c4da');px(ox+x,oy+1,'#96a2ba')}
  if(at(c-1,w)===2)for(let y=0;y<B;y++)px(ox,oy+y,'#3e4558');if(at(c+1,w)===2)for(let y=0;y<B;y++)px(ox+B-1,oy+y,'#3e4558');
  if(at(c,w+1)===2){for(let x=0;x<B;x++){const dep=5+Math.floor(skyNoise(ox+x>>1,w,sd+9)*3);for(let y=0;y<dep;y++)px(ox+x,oy+B+y,y===0?'#2a2f3e':((x+y)%5===0?'#262b38':y<3?'#3a4052':'#30364a'))}}
  if(t===3){const L=at(c-1,w)===3,Rr=at(c+1,w)===3,U=at(c,w-1)===3,D=at(c,w+1)===3;for(let y=0;y<B;y++)for(let x=0;x<B;x++){let dx=(x-B/2+.5)/(B/2),dy=(y-B/2+.5)/(B/2);if((dx<0&&L)||(dx>0&&Rr))dx*=.25;if((dy<0&&U)||(dy>0&&D))dy*=.25;const wob=.16*Math.sin((ox+x)*.7)+.12*Math.cos((oy+y)*.9),d=Math.hypot(dx,dy*1.15)+wob;if(d>1.05)continue;px(ox+x,oy+y,d>.85?'#a6b6d2':d>.6?'#cfdaec':(dx<-.2&&dy<-.2)?'#ffffff':'#e8eef8')}}
  if(t===1){const bx=ox+4,by=oy+7,bw=8,bh=8;for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)px(bx+x,by+y,y===0?'#a8b2c6':x===0?'#8a94a8':x===bw-1||y===bh-1?'#3a4256':'#6a7286');for(let x=0;x<bw;x++)px(bx+x,by+bh,'rgba(0,0,0,.35)');
   for(let y=-8;y<1;y++){px(ox+7,by+y,'#c8742a');px(ox+8,by+y,y%3===0?'#f0a050':'#a85a20')}px(ox+7,by-9,'#ffd84a');px(ox+8,by-9,'#ffd84a');px(ox+7,by-10,'#fff6c0');px(ox+8,by-10,'#ffe58a')}}
 SKYC[key]=cv;return cv}
function drawSkyRoom(r){const t=performance.now()/1000,ww=worldW(),wh=worldH(),R0=mulberry((r.gx*977+r.gy*331+11)|0);
 {const g=ctx.createLinearGradient(0,0,0,wh);g.addColorStop(0,'#1a2440');g.addColorStop(.5,'#2e4470');g.addColorStop(1,'#5f7fae');ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh+200)}
 const C=cloudCvs();for(let k=0;k<12;k++){const cv=C[k%4],s=.7+R0()*.9,bx=R0()*(ww+300)-150,by=TOP+R0()*(wh-TOP),x=((bx+t*(6+k%3*4))%(ww+400))-200;ctx.globalAlpha=.28+.2*(k%3)/2;ctx.drawImage(cv,Math.round(x),Math.round(by),cv.width*s,cv.height*s)}ctx.globalAlpha=1;
 ctx.fillStyle='rgba(8,12,26,.35)';ctx.fillRect(IX0+10,IY0+26,IX1-IX0,IY1-IY0);
 for(const[dx,dy]of DIRS){const n=nb(r,dx,dy);if(!n)continue;drawSkyBridge(r,dx,dy,t)}
 ctx.drawImage(skyPlat(r),IX0,IY0);
 for(let i=0;i<COLS*ROWS;i++){if(r.grid[i]!==1)continue;const x=IX0+(i%COLS)*TS+24,y=IY0+(i/COLS|0)*TS+5;if(Math.sin(t*7+i)>.75){ctx.fillStyle='#fff6c0';ctx.fillRect(x-6+Math.round(rnd(-1,1))*3,y-6,3,3);ctx.fillRect(x+3,y-3+Math.round(rnd(-1,1))*3,3,3)}const gl=ctx.createRadialGradient(x,y,1,x,y,14);gl.addColorStop(0,'rgba(255,216,74,.35)');gl.addColorStop(1,'rgba(255,216,74,0)');ctx.fillStyle=gl;ctx.fillRect(x-14,y-14,28,28)}
 for(const s of G.scorch||[]){if(s.k!==G.cur)continue;const u=(performance.now()-s.t0)/1000;if(u>4)continue;ctx.globalAlpha=Math.max(0,1-u/4)*.6;ctx.fillStyle='#1c1c26';for(let k=0;k<7;k++){const an=k*.9,rr=6+k%3*5;ctx.fillRect(Math.round((s.x+Math.cos(an)*rr)/3)*3,Math.round((s.y+Math.sin(an)*rr*.6)/3)*3,6,3)}ctx.globalAlpha=1}
 if(r.type==='soin')drawSkyAltar(r,t);
 if(G.trap&&G.trap.k===G.cur)drawStairs(G.trap,t)}
function drawSkyBridge(r,dx,dy,t){const p=SKYP,open=r.cleared,hw=DH-2;let x0,y0,x1,y1;
 if(dx){y0=CY-hw;y1=CY+hw;if(dx<0){x0=-60;x1=IX0}else{x0=IX1;x1=worldW()+60}}else{x0=CX-hw;x1=CX+hw;if(dy<0){y0=TOP-40;y1=IY0}else{y0=IY1;y1=worldH()+60}}
 for(let y=Math.floor(y0/p)*p;y<y1;y+=p)for(let x=Math.floor(x0/p)*p;x<x1;x+=p){const along=dx?x:y,across=dx?y-y0:x-x0,plank=Math.floor(along/18),edge=across<p*2||across>(dx?y1-y0:x1-x0)-p*3;const n=skyNoise(plank,Math.floor(across/6),5);ctx.fillStyle=edge?'#3e4558':(((along%18)+18)%18<p?'#454c5e':n<.33?'#5d6578':n<.66?'#666f84':'#717a90');ctx.fillRect(x,y,p,p)}
 if(dx){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x0,y1,x1-x0,9)}else if(dy<0){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x1,y0,6,y1-y0)}
 if(!open){const L=dx?{a:[dx<0?IX0-6:IX1+6,CY-hw],b:[dx<0?IX0-6:IX1+6,CY+hw]}:{a:[CX-hw,dy<0?IY0-6:IY1+6],b:[CX+hw,dy<0?IY0-6:IY1+6]};ctx.save();ctx.globalCompositeOperation='lighter';for(const[c,lw]of[['rgba(122,240,255,.35)',7],['#fff6c0',2]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(let k=0;k<=8;k++){const q=k/8,x=L.a[0]+(L.b[0]-L.a[0])*q,y=L.a[1]+(L.b[1]-L.a[1])*q,j=k%8?Math.sin(t*40+k*2.3)*6:0;ctx.lineTo(x+(dx?j:0),y+(dx?0:j))}ctx.stroke()}ctx.restore()}}
function drawSkyAltar(r,t){const x=CX,y=CY-30,p=SKYP;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-30,y+24,60,8);
 const blk=(x0,y0,w,h,c1,c2,c3)=>{for(let j=0;j<h;j+=p)for(let i=0;i<w;i+=p){ctx.fillStyle=j===0?c1:i===0||i>=w-p?c3:c2;ctx.fillRect(x0+i,y0+j,p,p)}};
 blk(x-27,y+6,54,18,'#a8b2c6','#6d768c','#4a5266');blk(x-18,y-6,36,12,'#b8c4da','#78829a','#4a5266');
 const pu=.5+.5*Math.sin(t*3),gl=ctx.createRadialGradient(x,y-24,2,x,y-24,40);gl.addColorStop(0,`rgba(122,209,90,${.35+.2*pu})`);gl.addColorStop(1,'rgba(122,209,90,0)');ctx.fillStyle=gl;ctx.fillRect(x-40,y-64,80,80);
 const cy=y-24+Math.sin(t*2)*3;for(let j=-4;j<=4;j++)for(let i=-3;i<=3;i++){if(Math.abs(i)*1.6+Math.abs(j)>5)continue;ctx.fillStyle=i<0&&j<0?'#e8fff0':Math.abs(i)*1.6+Math.abs(j)>4?'#3a8a4a':'#7ad15a';ctx.fillRect(x+i*p,cy+j*p,p,p)}
 if(!r.healed||true){for(let k=0;k<5;k++){const u=(t*.6+k*.2)%1;ctx.globalAlpha=1-u;ctx.fillStyle='#bff0a8';ctx.fillRect(Math.round((x+Math.sin(k*2.1+t)*18)/p)*p,Math.round((cy-u*40)/p)*p,p,p)}ctx.globalAlpha=1}}
{const o=drawRoom;drawRoom=function(r){if(!skyOn()){o(r);return}drawSkyRoom(r)}}
/* ---- ambiance : pluie, vent, éclairs, chute ---- */
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!skyOn()){o(r,t);return}const p=SKYP,ww=worldW(),wh=worldH();
 ctx.fillStyle='rgba(20,30,60,.14)';ctx.fillRect(-200,0,ww+400,wh+200);
 ctx.fillStyle='rgba(210,228,255,.35)';for(let k=0;k<70;k++){const s=(k*.0137+t*1.6+k*.37)%1,x=((k*97.3)%(ww+100))-50+s*30,y=TOP-20+s*(wh-TOP+40);ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p*3)}
 const w=G.wind;if(w&&windOn(r)&&w.ph!=='calm'){const k=w.ph==='warn'?(1-w.t)*.4:1,n=Math.round(46*k);ctx.fillStyle=`rgba(255,255,255,${w.ph==='warn'?.35:.6})`;for(let i=0;i<n;i++){const ph=(i*.173+t*(w.ph==='warn'?.6:1.4))%1,bx=(i*131.7)%(ww+200)-100,by=TOP+(i*71.3)%(wh-TOP),x=bx+w.dx*ph*420,y=by+w.dy*ph*420,L=18+(i%4)*8;for(let j=0;j<L;j+=p*2)ctx.fillRect(Math.round((x-w.dx*j)/p)*p,Math.round((y-w.dy*j)/p)*p,p,p)}
  if(w.ph==='gust')for(let i=0;i<8;i++){const ph=(i*.29+t*1.1)%1,x=(i*211)%ww+w.dx*ph*500,y=TOP+60+(i*97)%(wh-160)+w.dy*ph*500+Math.sin(t*6+i)*8;ctx.fillStyle=i%2?'#7ad15a':'#a8d870';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*2,p)}}
 if(G.fall){const u=(performance.now()-G.fall.t0)/600;if(u<1){ctx.save();ctx.globalAlpha=1-u;drawMon(ctx,sp(G.fall.id),G.fall.x,G.fall.y+u*20,1.1*SPR_K*(1-u*.8),{sh:G.fall.sh,still:true});ctx.restore()}}
 if(G.skyFlash>0){ctx.fillStyle=`rgba(235,245,255,${.35*G.skyFlash})`;ctx.fillRect(-200,0,ww+400,wh+200)}}}
