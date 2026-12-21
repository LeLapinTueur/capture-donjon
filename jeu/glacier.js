/* Capture Donjon — jeu/glacier.js */
/* ================= couche légendaire : Le Cœur du Glacier (quête de Quazuix, étape 3) =================
   Active quand G.leg = {k:'quazuix', st:'glacier'} et G.floor===8 (la couche 8 est remplacée, son boss aussi).
   · On y arrive par le passage gelé de la couche 7 : une glissade (non jouable) dans un tunnel de glace.
   · Plan court en chaîne : départ, 2 ou 3 salles de combat, salle de soin, salle de Quazuix (5 à 6 salles).
   · Décor : caverne de glace bleue et blanche, cristaux luisants dans les murs, reflets d'aurore. Pas de trous ni d'eau :
     des zones de glace qui glissent (r.iceZ, on y garde son élan : voir quazuix-gardien.js) et des rochers de glace.
   · Stalactites : elles tombent du plafond, annoncées par une ombre qui grossit (1 s).
   · Blizzard : toutes les 9 à 12 s (annoncé 1 s avant), la vue se réduit autour de toi pendant 4 s.
     Stalactites et blizzard sont actifs tant que la salle de combat n'est pas nettoyée.
   · Ennemis : Glace, Eau et Vol, jamais Feu ; 2 ou 3 par salle, un peu plus forts.
   · Salle de soin : soigne l'équipe et offre une Super Cupule.
   · Salle de Quazuix : un grand lac gelé au centre (combat : étape 4). */
const GLAF=8,GLP=3;
const glaOn=()=>!!(G&&G.leg&&G.leg.k==='quazuix'&&G.leg.st==='glacier'&&G.floor===GLAF);
BIOMES.glacier={n:'Cœur du Glacier',floor:'#5a6e88',wall:'#1a2a44',line:'rgba(220,240,255,.08)',rock:['#9ab8d8','#4a6080','#d8ecff'],pit:'rgba(160,210,255,.5)',door:'#9be7ff'};
{const o=biomeOf;biomeOf=function(f){return f===GLAF&&glaOn()?'glacier':o(f)}}
{const o=musicWant;musicWant=function(){const m=o();return m==='glacier'?'cristal':m}}
{const k0=COUCHES[GLAF-1];Object.defineProperty(COUCHES,GLAF-1,{get(){return glaOn()?LEGQ.quazuix.sky:k0},configurable:true})}
/* ---- plan de la couche ---- */
{const o=genFloor;genFloor=function(){if(!glaOn())return o();genGlacier()}}
function genGlacier(){const K=(x,y)=>x+','+y,nC=ri(2,3),seq=[...Array(nC).fill('combat'),'soin','legende'];let rooms=null;
 for(let att=0;att<200&&!rooms;att++){const rs={'0,0':{gx:0,gy:0,type:'start'}};let x=0,y=0,ok=true;
  for(const ty of seq){let done=false;for(let a=0;a<24&&!done;a++){const[dx,dy]=pick([[1,0],[1,0],[0,1],[0,1],[-1,0],[0,-1]]),nx=x+dx,ny=y+dy;if(rs[K(nx,ny)])continue;
    if(DIRS.some(([p,q])=>{const k=K(nx+p,ny+q);return rs[k]&&k!==K(x,y)}))continue;rs[K(nx,ny)]={gx:nx,gy:ny,type:ty};x=nx;y=ny;done=true}if(!done){ok=false;break}}
  if(ok)rooms=rs}
 for(const r of Object.values(rooms)){r.cleared=!['combat','legende'].includes(r.type);r.gla=true}
 G.rooms=rooms;G.roomsFloor=G.floor;G.trap=null;G.rumor=false;G.glaS=[];G.bliz=null;
 if(G.leg){G.leg.roll=Math.random();G.leg.clean=0;G.leg.nC=nC}}
/* ---- salles ---- */
{const o=initRoom;initRoom=function(r){if(!glaOn())return o(r);initGlaRoom(r)}}
function glaSpecies(){const pool=DEX.filter(d=>!isMythe(d)&&(hasT(d,'glace')||hasT(d,'eau')||hasT(d,'vol'))&&!hasT(d,'feu'));return pick(pool).id}
function initGlaRoom(r){r.init=true;r.enemies=[];r.pick=[];r.items=[];genGlaGrid(r,r.type);
 if(r.type==='combat'){const n=ri(2,3);for(let i=0;i<n;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>200),L=rollLvl();r.enemies.push(mkMonEnemy(glaSpecies(),x,y,L.l+2,L.elite||Math.random()<.15))}}
 if(r.type==='soin')r.pick.push({x:CX+90,y:CY+10,k:'superball',t0:performance.now()})}
/* grille : sol praticable, rochers de glace (1), zones de glace glissante (r.iceZ) ; ni trous ni eau */
function genGlaGrid(r,style){const N=COLS*ROWS,mc=(COLS-1)/2,mr=(ROWS-1)/2;r.iceZ=[];
 for(let tries=0;tries<50;tries++){const g=new Array(N).fill(0);r.grid=g;r.reach=null;const ice=new Set(),prot=new Set();
  for(let k=0;k<2;k++){prot.add(mr*COLS+k);prot.add(mr*COLS+COLS-1-k);prot.add(k*COLS+mc);prot.add((ROWS-1-k)*COLS+mc)}for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)prot.add((mr+b)*COLS+mc+a);
  const blob=(c,w,n)=>{for(let j=0;j<n;j++){if(c>=0&&w>=0&&c<COLS&&w<ROWS)ice.add(w*COLS+c);if(Math.random()<.5)c=clamp(c+pick([-1,1]),0,COLS-1);else w=clamp(w+pick([-1,1]),0,ROWS-1)}};
  if(style==='legende'){for(let w=2;w<ROWS-2;w++)for(let c=3;c<COLS-3;c++)ice.add(w*COLS+c);for(const[c,w]of[[2,1],[COLS-3,1],[2,ROWS-2],[COLS-3,ROWS-2]])g[w*COLS+c]=1}
  else if(style==='start'||style==='soin'){blob(ri(2,4),ri(1,3),10);blob(ri(COLS-5,COLS-3),ri(ROWS-4,ROWS-2),10)}
  else{const nb0=ri(3,4);for(let k=0;k<nb0;k++)blob(ri(1,COLS-2),ri(1,ROWS-2),ri(10,16));
   const rk=ri(3,6);for(let k=0;k<rk;k++){let c=ri(1,COLS-2),w=ri(1,ROWS-2);const len=ri(1,3);for(let j=0;j<len;j++){const i=w*COLS+c;if(!prot.has(i)){g[i]=1;g[(ROWS-1-w)*COLS+(COLS-1-c)]=prot.has((ROWS-1-w)*COLS+(COLS-1-c))?0:1}if(Math.random()<.5)c=clamp(c+pick([-1,1]),1,COLS-2);else w=clamp(w+pick([-1,1]),1,ROWS-2)}}}
  for(const i of[...ice])if(g[i]!==0)ice.delete(i);r.iceZ=[...ice];if(style==='legende'||connected(r))return}
 r.grid=new Array(N).fill(0);r.iceZ=[];connected(r)}
function iceFloorAt(x,y){if(!glaOn())return false;const r=R();if(!r||!r.iceZ)return false;const c=Math.floor((x-IX0)/TS),w=Math.floor((y-IY0)/TS);if(c<0||w<0||c>=COLS||w>=ROWS)return false;if(!r.iceSet||r.iceSetN!==r.iceZ.length){r.iceSet=new Set(r.iceZ);r.iceSetN=r.iceZ.length}return r.iceSet.has(w*COLS+c)}
/* ---- stalactites et blizzard ---- */
const glaHot=r=>r&&r.type==='combat'&&!r.cleared;
function glaUpd(dt){const r=R();if(!r)return;const hot=glaHot(r);
 G.glaT=(G.glaT||1.5)-dt;if(hot&&G.glaT<=0){G.glaT=rnd(1.4,2.4);const n=Math.random()<.35?2:1;for(let k=0;k<n;k++){let x,y;if(k===0&&Math.random()<.55){x=clamp(P.x+rnd(-50,50),IX0+20,IX1-20);y=clamp(P.y+rnd(-40,40),IY0+20,IY1-20)}else[x,y]=freeCell(r);(G.glaS=G.glaS||[]).push({x,y,t:0,k:G.cur})}}
 for(const s of G.glaS||[]){s.t+=dt;if(s.t>=1&&!s.hit){s.hit=1;burst(s.x,s.y,'#e8fbff',14,150);burst(s.x,s.y,'#9be7ff',8,110);atkSnd('tink',s.x,s.y);G.shake=Math.max(G.shake||0,.1);if(G.mode==='play'&&s.k===G.cur&&dist(P.x,P.y,s.x,s.y)<24+P.r*.5)hurt(null,lvlRef()+2)}}
 G.glaS=(G.glaS||[]).filter(s=>s.t<1.6&&s.k===G.cur);
 let b=G.bliz;if(!b)b=G.bliz={ph:'calm',t:rnd(9,12)};b.t-=dt;
 if(b.t<=0){if(b.ph==='calm'){b.ph='warn';b.t=1;if(hot)atkSnd('wind',null,null,1.2)}else if(b.ph==='warn'){b.ph='storm';b.t=4;if(hot){atkSnd('wind',null,null,4);msg('Le blizzard se lève : on n\'y voit plus rien !')}}else{b.ph='calm';b.t=rnd(9,12)}}}
function glaRoomEvents(){const r=R();
 if(r.type==='soin'&&!r.healed){r.healed=true;let n=0;for(const m of G.team)if(!m.ko&&m.hp<m.max){m.hp=m.max;n++}burst(P.x,P.y,'#7ad15a',22,160);jingle('level');msg(n?'Une source tiède soigne ton équipe':'Une source tiède fume doucement dans le froid');setTimeout(()=>{if(R()===r)msg('Une Super Cupule t\'attend : la salle suivante est celle de Quazuix')},1800)}
 if(r.type==='legende'&&!r.cleared&&typeof quaRoom!=='function'){r.cleared=true;const kid=(G.bossOrder||BOSS_IDS)[GLAF-1];if(kid&&!(G.keys||[]).includes(kid))gainKey(kid,CX,IY0+TS*2);
  msg('Le lac gelé scintille sous l\'aurore… (le combat contre Quazuix arrive bientôt)');setTimeout(()=>{if(R()===r&&!G.trap){G.trap={k:G.cur,arm:1.4,x:CX,y:CY,side:1,t0:performance.now()};atkSnd('thud')}},1600)}
 if(r.type==='legende'&&typeof quaRoom==='function')quaRoom(r)}
{const o=update;update=function(dt){o(dt);if(!glaOn())return;try{glaUpd(dt);glaRoomEvents()}catch(e){logErr('glacier',e)}}}
{const o=nextFloor;nextFloor=function(){const L=G.leg;if(L&&L.k==='quazuix'&&L.st==='glacier'&&G.floor===GLAF)L.st='fini';o()}}
{const o=enter;enter=function(k,d){o(k,d);if(glaOn()){G.glaS=[];G.glaT=1.5}}}
/* ---- dessin : sol de caverne gelée, glace luisante, rochers de cristal ---- */
const GLAC={};
function glaCanvas(r){const key=r.gx+','+r.gy+':'+r.grid.join('')+':'+r.iceZ.length;if(GLAC[key])return GLAC[key];const B=TS/GLP,cv=document.createElement('canvas');cv.width=COLS*TS;cv.height=ROWS*TS;const g=cv.getContext('2d'),sd=(r.gx*37+r.gy*11+9)&1023,ice=new Set(r.iceZ);
 const px=(x,y,c)=>{g.fillStyle=c;g.fillRect(x*GLP,y*GLP,GLP,GLP)},PAL=['#5a6e88','#62778f','#6a8098','#566a82'];
 for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++){const i=w*COLS+c,ox=c*B,oy=w*B,isI=ice.has(i);
  for(let y=0;y<B;y++)for(let x=0;x<B;x++){const gx=ox+x,gy=oy+y,n=volNoise(gx>>1,gy>>1,sd);let col;
   if(isI){col=n<.06?'#ffffff':n<.45?'#cfeafa':n<.85?'#b4dcf2':'#a2d0ec';if(((gx+gy)%23)===0)col='#ffffff';const L=!ice.has(i-1)||c===0,Rr=!ice.has(i+1)||c===COLS-1,U=!ice.has(i-COLS)||w===0,D=!ice.has(i+COLS)||w===ROWS-1;if((x===0&&L)||(x===B-1&&Rr)||(y===0&&U)||(y===B-1&&D))col='#8cbcdc'}
   else{col=PAL[Math.floor(n*4)];if((gx%7===0&&gy%5===0))col='#e8f4ff';else if(volNoise(gx,gy,sd+3)<.03)col='#3e5068'}px(gx,gy,col)}
  if(r.grid[i]===1){const bx=ox+2,by=oy+2;for(let y=0;y<12;y++)for(let x=0;x<12;x++){const d=Math.hypot(x-5.5,(y-6)*1.1);if(d>6)continue;const facet=(x+y)%5===0;px(bx+x,by+y,d>5.1?'#2e4a6a':(x<5&&y<5)?'#ffffff':facet?'#d8ecff':x>y?'#7aa8d0':'#9ac4e8')}for(let x=2;x<10;x++)px(bx+x,by+12,'rgba(0,0,0,.3)')}}
 return GLAC[key]=cv}
function drawGlaRoom(r){const t=performance.now()/1000;ctx.drawImage(glaCanvas(r),IX0,IY0);
 /* reflets d'aurore sur la glace */
 ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const y=IY0+40+k*70+Math.sin(t*.4+k)*20,g=ctx.createLinearGradient(0,y-30,0,y+30);const c=k===1?'160,120,255':'90,255,190';g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.5,`rgba(${c},${.05+.03*Math.sin(t+k)})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(IX0,y-30,IX1-IX0,60)}ctx.restore();
 /* cristaux luisants dans les murs */
 const R0=mulberry(r.gx*13+r.gy*7+3);for(let k=0;k<14;k++){const side=k%4,s=R0(),x=side<2?IX0+s*(IX1-IX0):side===2?IX0-WT*.5:IX1+WT*.5,y=side===0?IY0-WT*.5:side===1?IY1+WT*.4:IY0+s*(IY1-IY0),pu=.5+.5*Math.sin(t*2+k);
  ctx.fillStyle=`rgba(155,231,255,${.25*pu})`;ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();for(let j=-2;j<=2;j++){const w=2-Math.abs(j);for(let i=-w;i<=w;i++){ctx.fillStyle=i===0?'#ffffff':'#9be7ff';ctx.fillRect(Math.round(x/GLP)*GLP+i*GLP,Math.round(y/GLP)*GLP+j*GLP,GLP,GLP)}}}
 if(r.type==='soin')drawVolSpring(r,t);
 if(G.trap&&G.trap.k===G.cur)drawStairs(G.trap,t)}
{const o=drawRoom;drawRoom=function(r){o(r);if(glaOn())try{drawGlaRoom(r)}catch(e){logErr('glaD',e)}}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!glaOn()){o(r,t);return}const p=GLP,ww=worldW(),wh=worldH();
 /* stalactites : ombre qui grossit, puis la chute */
 for(const s of G.glaS||[]){if(s.k!==G.cur)continue;if(s.t<1){const q=s.t;ctx.fillStyle=`rgba(20,30,60,${.15+.35*q})`;ctx.beginPath();ctx.ellipse(s.x,s.y,8+16*q,4+7*q,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(255,80,64,${.3+.5*q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(s.x,s.y,26,11,0,0,7);ctx.stroke();
   if(q>.55){const fy=s.y-(1-q)/.45*260;for(let j=0;j<8;j++){const w=Math.max(0,3-Math.floor(j/3));for(let i=-w;i<=w;i++){ctx.fillStyle=i===0?'#ffffff':'#9be7ff';ctx.fillRect(Math.round(s.x/p)*p+i*p,Math.round((fy-24+j*p)/p)*p,p,p)}}}}
  else{const q=(s.t-1)/.6;ctx.globalAlpha=1-q;for(let k=0;k<6;k++){const a=k*1.05;ctx.fillStyle='#e8fbff';ctx.fillRect(Math.round((s.x+Math.cos(a)*(6+q*18))/p)*p,Math.round((s.y+Math.sin(a)*(3+q*8))/p)*p,p*2,p)}ctx.globalAlpha=1}}
 /* neige qui tombe */
 for(let k=0;k<50;k++){const s=(k*.137+t*.18)%1,x=((k*97.3)%(ww+100))-50+Math.sin(t+k)*16,y=TOP-20+s*(wh-TOP+40);ctx.fillStyle='rgba(240,248,255,.6)';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p)}
 /* blizzard : la vue se réduit */
 const b=G.bliz;if(glaHot(r)&&b&&b.ph!=='calm'){const k=b.ph==='warn'?(1-b.t)*.35:Math.min(1,(4-b.t)/.5,b.t/.5);const px0=P.x,py0=P.y,g=ctx.createRadialGradient(px0,py0,90,px0,py0,250);g.addColorStop(0,'rgba(220,235,250,0)');g.addColorStop(1,`rgba(220,235,250,${.94*k})`);ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh+200);
  ctx.fillStyle=`rgba(255,255,255,${.7*k})`;for(let i=0;i<90;i++){const ph=(i*.173+t*1.6)%1,x=((i*131.7)%(ww+300))-150+ph*500,y=TOP+(i*71.3)%(wh-TOP)+ph*140;ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*3,p)}}
 ctx.fillStyle='rgba(180,210,255,.05)';ctx.fillRect(-200,0,ww+400,wh+200)}}
/* ---- la glissade : le toboggan de glace (non jouable) ---- */
const TB_IN=1,TB_GEN=1.3,TB_OPEN=5.4,TB_END=6;
{const o=startGlacier;startGlacier=function(){const L=G.leg;if(G.mode!=='play'||G.desc)return;const[x,y]=iceDoorPt();G.mode='descend';atkSnd('whoosh');atkSnd('wind',null,null,1.4);
 G.desc={tobo:true,t:0,from:G.floor,to:G.floor+1,gen:false,hideP:true,px:P.x,py:P.y,tx:x,ty:y,id:act().id,sh:act().shiny,sp:Array.from({length:40},()=>({a:Math.random()*6.283,z:Math.random(),c:Math.random()}))};for(const k in keys)keys[k]=false;mouse.down=false}}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.tobo){o(dt);return}d.t+=dt;
 if(!d.gen&&d.t>=TB_GEN){d.gen=true;d.hideP=false;G.leg.st='glacier';G.mode='play';nextFloor();G.mode='descend'}
 for(const s of d.sp){s.z+=dt*.9;if(s.z>1){s.z-=1;s.a=Math.random()*6.283}}if(d.gen&&Math.random()<dt*1.5)atkSnd('tink',null,null,.5);
 if(d.t>=TB_END){G.desc=null;resumePlay();msg(`${LEGQ.quazuix.sky} : le froid mord, la glace glisse…`)}}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.tobo){if(d.gen&&d.t<TB_OPEN)d.t=TB_OPEN;return}o()}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.tobo){o();return}const t=d.t,ease=q=>q*q*(3-2*q),Q=LEGQ.quazuix,p=GLP;
 if(t<TB_GEN){const q=Math.min(1,t/TB_IN),e=ease(q),x=d.px+(d.tx-d.px)*e-CAM.x,y=d.py+(d.ty-d.py)*e-CAM.y,lx=d.tx-d.px,ly=d.ty-d.py,ln=Math.hypot(lx,ly)||1;
  if(q<1)drawMon(ctx,sp(d.id),x,y,1.1*SPR_K*(1-.3*e),{sh:d.sh,lx:lx/ln,ly:ly/ln,walk:true});const f=Math.max(0,(t-TB_IN*.5)/(TB_GEN-TB_IN*.5));ctx.fillStyle=`rgba(200,230,250,${Math.min(1,f)})`;ctx.fillRect(0,0,W,H);return}
 if(t>=TB_OPEN){ctx.fillStyle=`rgba(230,245,255,${1-ease(Math.min(1,(t-TB_OPEN)/(TB_END-TB_OPEN)))})`;ctx.fillRect(0,0,W,H);return}
 const u=t-TB_GEN,q=u/(TB_OPEN-TB_GEN),a=Math.min(1,q*5,(1-q)*6),cx=SCX+Math.sin(u*1.3)*60,cy=H*.5+Math.cos(u*1.1)*30;
 /* le tunnel : des anneaux qui défilent vers toi */
 ctx.fillStyle='#0a1830';ctx.fillRect(0,0,W,H);const N=22;
 const RG=[];for(let k=0;k<N;k++)RG.push({k,z:((k/N)+u*.9)%1});RG.sort((A,B)=>B.z-A.z);
 for(const{k,z}of RG){const s=Math.pow(z,2.2),rw=40+s*900,rh=30+s*640,x=cx+(SCX-cx)*s,y=cy+(H*.5-cy)*s,lum=Math.floor(30+z*60);
  ctx.fillStyle=`rgb(${lum},${lum+60},${lum+110})`;ctx.beginPath();ctx.ellipse(x,y,rw,rh,0,0,7);ctx.fill();ctx.fillStyle=`rgb(${lum-10},${lum+40},${lum+85})`;ctx.beginPath();ctx.ellipse(x,y,rw*.93,rh*.93,0,0,7);ctx.fill();
  if(k%2===0)for(let i=0;i<7;i++){const an=Math.PI+i*.45-1.35,sx=x+Math.cos(an)*rw*.95,sy=y+Math.sin(an)*rh*.95,L=8+s*40;ctx.fillStyle=`rgba(230,248,255,${.5+.4*z})`;ctx.beginPath();ctx.moveTo(sx-L*.25,sy);ctx.lineTo(sx+L*.25,sy);ctx.lineTo(sx,sy+L);ctx.closePath();ctx.fill()}}
 ctx.fillStyle='#e8fbff';ctx.beginPath();ctx.ellipse(cx,cy,28,20,0,0,7);ctx.fill();
 /* éclats de givre qui filent */
 for(const s of d.sp){const r0=20+Math.pow(s.z,2)*600,x=SCX+Math.cos(s.a)*r0,y=H*.5+Math.sin(s.a)*r0*.7;ctx.fillStyle=s.c<.5?'#ffffff':'#9be7ff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*(1+s.z*2),p)}
 /* la créature glisse au fond de la pente */
 {const x=SCX+Math.sin(u*2.1)*50,y=H*.68+Math.sin(u*4)*4;ctx.fillStyle='rgba(0,20,40,.35)';ctx.beginPath();ctx.ellipse(x,y+8,26,7,0,0,7);ctx.fill();drawMon(ctx,sp(d.id),x,y,.95*SPR_K,{sh:d.sh,lx:Math.sin(u*2.1)*.6,ly:-1});
  for(let k=0;k<6;k++){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(Math.round((x-30+k*12)/p)*p,Math.round((y+14+((u*200+k*13)%30))/p)*p,p*2,p)}}
 ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle='#e8f6ff';ctx.font=F(15,600);ctx.fillText('Tu glisses à toute vitesse dans un tunnel de glace…',SCX,120);
 ctx.fillStyle=Q.c;ctx.font=F(16,700);ctx.fillText(`COUCHE ${d.to}`,SCX,180);ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(Q.sky,SCX,228);
 ctx.fillStyle='#c8e4f8';ctx.font=F(14);ctx.fillText('Le royaume de l\'hiver : glace, stalactites et blizzard',SCX,260);
 if(u>1.2){ctx.fillStyle='#8ab0d0';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-40)}ctx.globalAlpha=1}}
