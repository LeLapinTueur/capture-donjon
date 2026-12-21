/* Capture Donjon — jeu/volcan.js */
/* ================= couche légendaire : Le Cœur du Volcan (quête d'Oumoark, étape 3) =================
   Active quand G.leg = {k:'oumoark', st:'volcan'} et G.floor===5 (la couche 5 est remplacée, son boss aussi).
   · On y arrive par le passage de lave de la couche 4 : une animation (non jouable) sur un chemin de cendre.
   · Plan court en chaîne : départ, 2 ou 3 salles de combat, salle de soin, salle d'Oumoark (5 à 6 salles).
   · Décor : chemins de basalte noir praticables, lave tout autour (case 2 : infranchissable sauf pour un type Vol ;
     les créatures Feu n'y marchent pas non plus), rochers d'obsidienne (case 1). Pas d'eau.
   · Geysers : bouillonnement 1 s, puis colonne de feu ; ils blessent qui se tient dessus ou juste à côté.
   · Souffle du volcan : toutes les 8 à 10 s (annoncé 1 s avant), la lave déborde 3 s sur le bord des chemins.
   · Ennemis : Feu, Roche et Sol uniquement (jamais Eau), 2 ou 3 par salle, un peu plus forts.
   · Salle de soin : soigne l'équipe et offre une Super Cupule.
   · Salle d'Oumoark : un lac de lave entouré d'un anneau de basalte (combat : étape 4). */
const VOLF=5,VP=3;
const volOn=()=>!!(G&&G.leg&&G.leg.k==='oumoark'&&G.leg.st==='volcan'&&G.floor===VOLF);
BIOMES.coeur={n:'Cœur du Volcan',floor:'#1a1210',wall:'#2a120c',line:'rgba(255,120,40,.05)',rock:['#3a2a26','#1a1010','#5a4038'],pit:'rgba(255,90,20,.6)',door:'#ff8a2a'};
{const o=biomeOf;biomeOf=function(f){return f===VOLF&&volOn()?'coeur':o(f)}}
{const o=musicWant;musicWant=function(){const m=o();return m==='coeur'?'volcan':m}}
{const k0=COUCHES[VOLF-1];Object.defineProperty(COUCHES,VOLF-1,{get(){return volOn()?LEGQ.oumoark.sky:k0},configurable:true})}
/* ---- plan de la couche ---- */
{const o=genFloor;genFloor=function(){if(!volOn())return o();genVol()}}
function genVol(){const K=(x,y)=>x+','+y,nC=ri(2,3),seq=[...Array(nC).fill('combat'),'soin','legende'];let rooms=null;
 for(let att=0;att<200&&!rooms;att++){const rs={'0,0':{gx:0,gy:0,type:'start'}};let x=0,y=0,ok=true;
  for(const ty of seq){let done=false;for(let a=0;a<24&&!done;a++){const[dx,dy]=pick([[1,0],[1,0],[0,1],[0,1],[-1,0],[0,-1]]),nx=x+dx,ny=y+dy;if(rs[K(nx,ny)])continue;
    if(DIRS.some(([p,q])=>{const k=K(nx+p,ny+q);return rs[k]&&k!==K(x,y)}))continue;rs[K(nx,ny)]={gx:nx,gy:ny,type:ty};x=nx;y=ny;done=true}if(!done){ok=false;break}}
  if(ok)rooms=rs}
 for(const r of Object.values(rooms)){r.cleared=!['combat','legende'].includes(r.type);r.vol=true}
 G.rooms=rooms;G.roomsFloor=G.floor;G.trap=null;G.rumor=false;G.volB=null}
/* ---- salles ---- */
{const o=initRoom;initRoom=function(r){if(!volOn())return o(r);initVolRoom(r)}}
function volSpecies(){const pool=DEX.filter(d=>!isMythe(d)&&(hasT(d,'feu')||hasT(d,'roche')||hasT(d,'sol'))&&!hasT(d,'eau'));return pick(pool).id}
function initVolRoom(r){r.init=true;r.enemies=[];r.pick=[];r.items=[];genVolGrid(r,r.type);
 if(r.type==='combat'){const n=ri(2,3);for(let i=0;i<n;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>200),L=rollLvl();r.enemies.push(mkMonEnemy(volSpecies(),x,y,L.l+2,L.elite||Math.random()<.15))}volGeysers(r)}
 if(r.type==='soin'){r.pick.push({x:CX+90,y:CY+10,k:'superball',t0:performance.now()})}}
/* la grille : tout en lave (2), puis on creuse les chemins de basalte (0) */
function genVolGrid(r,style){const N=COLS*ROWS,g=new Array(N).fill(2);r.grid=g;r.reach=null;const mc=(COLS-1)/2,mr=(ROWS-1)/2;
 const cut=(c,w)=>{if(c>=0&&w>=0&&c<COLS&&w<ROWS)g[w*COLS+c]=0},box=(c0,w0,c1,w1)=>{for(let w=w0;w<=w1;w++)for(let c=c0;c<=c1;c++)cut(c,w)};
 const arm=(dx,dy,wd,wob)=>{let c=dx?(dx<0?0:COLS-1):mc,w=dy?(dy<0?0:ROWS-1):mr,off=0;const len=dx?mc:mr;for(let s=0;s<=len;s++){if(s>1&&s<len-1&&Math.random()<wob)off=clamp(off+pick([-1,1]),-1,1);const oc=dx?0:off,ow=dx?off:0;
   for(let k=0;k<wd;k++){if(dx)cut(c,w+ow+(k-(wd>2?1:0)));else cut(c+oc+(k-(wd>2?1:0)),w)}c-=dx;w-=dy}};
 for(let tries=0;tries<50;tries++){g.fill(2);
  if(style==='legende'){box(1,1,COLS-2,1);box(1,ROWS-2,COLS-2,ROWS-2);box(1,1,2,ROWS-2);box(COLS-3,1,COLS-2,ROWS-2);box(mc-1,ROWS-3,mc+1,ROWS-3)}
  else if(style==='start'||style==='soin'){box(mc-3,mr-2,mc+3,mr+2);for(const[dx,dy]of DIRS)arm(dx,dy,3,0)}
  else{box(mc-2,mr-1,mc+2,mr+1);for(const[dx,dy]of DIRS)arm(dx,dy,2,.3);
   const np=ri(2,3);for(let n=0;n<np;n++){const c=ri(1,COLS-4),w=ri(1,ROWS-3),cw=ri(2,3),ch=2;box(c,w,c+cw-1,w+ch-1);let cc=c,ww=w;while(g[ww*COLS+cc]!==0||(Math.abs(cc-mc)>2&&Math.abs(ww-mr)>1)){if(cc!==mc&&Math.random()<.5)cc+=Math.sign(mc-cc);else if(ww!==mr)ww+=Math.sign(mr-ww);else cc+=Math.sign(mc-cc);cut(cc,ww);if(Math.abs(cc-mc)<=2&&Math.abs(ww-mr)<=1)break}}
   const rk=ri(0,2);for(let n=0;n<rk;n++){const[x,y]=freeCellG(g,mc,mr);if(x>=0)g[y*COLS+x]=1}}
  for(const i of[mr*COLS,mr*COLS+COLS-1,mc,(ROWS-1)*COLS+mc])g[i]=0;
  if(connectedVol(r))return}
 g.fill(0);connected(r)}
function freeCellG(g,mc,mr){for(let k=0;k<30;k++){const c=ri(1,COLS-2),w=ri(1,ROWS-2);if(g[w*COLS+c]===0&&(Math.abs(c-mc)>2||Math.abs(w-mr)>1)&&c!==mc&&w!==mr)return[c,w]}return[-1,-1]}
function connectedVol(r){const g=r.grid,N=g.length,mc=(COLS-1)/2,mr=(ROWS-1)/2,seen=new Uint8Array(N),st=[mr*COLS];seen[st[0]]=1;
 while(st.length){const i=st.pop(),c=i%COLS,w=i/COLS|0;for(const[a,b]of DIRS){const cc=c+a,ww=w+b;if(cc<0||ww<0||cc>=COLS||ww>=ROWS)continue;const j=ww*COLS+cc;if(seen[j]||g[j])continue;seen[j]=1;st.push(j)}}
 r.reach=seen;r.islands=[];let free=0,iso=0;for(let i=0;i<N;i++)if(g[i]===0){free++;if(!seen[i])iso++}
 return iso===0&&free>=30&&[mr*COLS,mr*COLS+COLS-1,mc,(ROWS-1)*COLS+mc].every(i=>seen[i])}
/* les geysers : sur la lave, juste au bord d'un chemin */
function volGeysers(r){const g=r.grid,c=[];for(let i=0;i<g.length;i++){if(g[i]!==2)continue;const cc=i%COLS,w=i/COLS|0;if(DIRS.some(([a,b])=>{const x=cc+a,y=w+b;return x>=0&&y>=0&&x<COLS&&y<ROWS&&g[y*COLS+x]===0}))c.push(i)}
 r.gey=[];const n=Math.min(c.length,ri(2,3));for(let k=0;k<n;k++){const i=c.splice(Math.floor(Math.random()*c.length),1)[0];r.gey.push({x:IX0+(i%COLS+.5)*TS,y:IY0+((i/COLS|0)+.5)*TS,ph:'idle',t:rnd(1.2,3.5)})}}
/* ---- geysers et souffle du volcan ---- */
function volEdge(r){if(r.edge&&r.edgeG===r.grid.join(''))return r.edge;const g=r.grid,e=[];for(let i=0;i<g.length;i++){if(g[i]!==0)continue;const c=i%COLS,w=i/COLS|0;const sides=DIRS.filter(([a,b])=>{const x=c+a,y=w+b;return x>=0&&y>=0&&x<COLS&&y<ROWS&&g[y*COLS+x]===2});if(sides.length)e.push({i,sides})}r.edge=e;r.edgeG=g.join('');return e}
const volHot=r=>r&&r.type==='combat'&&!r.cleared;
function volUpd(dt){const r=R();if(!r)return;if(r.type==='combat'&&!r.gey)volGeysers(r);const fly=hasT(sp(act().id),'vol');
 for(const q of r.gey||[]){q.t-=dt;if(q.t>0)continue;if(q.ph==='idle'){if(!volHot(r)){q.t=1;continue}q.ph='bub';q.t=1;atkSnd('bulle',q.x,q.y,.8)}else if(q.ph==='bub'){q.ph='up';q.t=.9;atkSnd('souffle',q.x,q.y,.9);G.shake=Math.max(G.shake||0,.08)}else{q.ph='idle';q.t=rnd(2.6,4.4)}}
 if(G.mode==='play')for(const q of r.gey||[])if(q.ph==='up'&&dist(P.x,P.y,q.x,q.y)<P.r+30)hurt(null,lvlRef()+2);
 let b=G.volB;if(!b)b=G.volB={ph:'calm',t:rnd(8,10)};b.t-=dt;
 if(b.t<=0){if(b.ph==='calm'){b.ph='warn';b.t=1;if(volHot(r)){atkSnd('rumble',null,null,1.2);G.shake=Math.max(G.shake||0,.18)}}else if(b.ph==='warn'){b.ph='flood';b.t=3;if(volHot(r)){atkSnd('breath',null,null,3);msg('Le volcan souffle : la lave déborde !')}}else{b.ph='calm';b.t=rnd(8,10)}}
 if(b.ph==='flood'&&volHot(r)&&G.mode==='play'&&!fly){const c=Math.floor((P.x-IX0)/TS),w=Math.floor((P.y-IY0)/TS),i=w*COLS+c;if(volEdge(r).some(e=>e.i===i))hurt(null,lvlRef()+1)}}
/* ---- salles de soin et d'Oumoark ---- */
function volRoomEvents(){const r=R();
 if(r.type==='soin'&&!r.healed){r.healed=true;let n=0;for(const m of G.team)if(!m.ko&&m.hp<m.max){m.hp=m.max;n++}burst(P.x,P.y,'#7ad15a',22,160);jingle('level');msg(n?'Une source chaude soigne ton équipe':'Une source chaude fume doucement');setTimeout(()=>{if(R()===r)msg('Une Super Cupule t\'attend : la salle suivante est celle d\'Oumoark')},1800)}
 if(r.type==='legende'&&!r.cleared&&typeof oumRoom!=='function'){r.cleared=true;const kid=(G.bossOrder||BOSS_IDS)[VOLF-1];if(kid&&!(G.keys||[]).includes(kid))gainKey(kid,CX,IY0+TS*2);
  msg('Le lac de lave bouillonne… (le combat contre Oumoark arrive bientôt)');setTimeout(()=>{if(R()===r&&!G.trap){G.trap={k:G.cur,arm:1.4,x:CX,y:IY1-TS*1.5,side:1,t0:performance.now()};atkSnd('thud')}},1600)}
 if(r.type==='legende'&&typeof oumRoom==='function')oumRoom(r)}
{const o=update;update=function(dt){o(dt);if(!volOn())return;try{volUpd(dt);volRoomEvents()}catch(e){logErr('volcan',e)}}}
{const o=nextFloor;nextFloor=function(){const L=G.leg;if(L&&L.k==='oumoark'&&L.st==='volcan'&&G.floor===VOLF)L.st='fini';o()}}
/* ---- dessin : basalte noir, lave vivante ---- */
const VOLC={};const LAVP=['#5a1206','#8a1e08','#b8320e','#e8501a','#ff8a2a','#ffd060'];
function volNoise(x,y,s){let h=Math.imul(x*374761393+y*668265263+s*982451653|0,1274126177);h=Math.imul(h^(h>>>13),1103515245);return((h^(h>>>16))>>>0)/4294967296}
function volCanvases(r){const key=r.gx+','+r.gy+':'+r.grid.join('');if(VOLC[key])return VOLC[key];const B=TS/VP,CW=COLS*TS,CH=ROWS*TS,sd=(r.gx*31+r.gy*17+3)&1023,at=(c,w)=>c<0||w<0||c>=COLS||w>=ROWS?0:r.grid[w*COLS+c];
 const mk=()=>{const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;return cv};
 /* lave : 4 images qui s'enchaînent */
 const lava=[];for(let f=0;f<4;f++){const cv=mk(),g=cv.getContext('2d'),ph=f*Math.PI/2;for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++){if(at(c,w)!==2)continue;for(let y=0;y<B;y++)for(let x=0;x<B;x++){const gx=c*B+x,gy=w*B+y;
   const v=.5+.25*Math.sin(gx*.21+gy*.07+ph)+.2*Math.sin(gy*.27-gx*.11-ph*1.3)+.12*(volNoise(gx>>2,gy>>2,sd)-.5),crust=volNoise(gx>>2,gy>>2,sd+7)<.12+.06*Math.sin(ph+gx*.05);
   g.fillStyle=crust?(v>.6?'#4a1a0e':'#2e100a'):LAVP[clamp(Math.floor(v*6),0,5)];g.fillRect(gx*VP,gy*VP,VP,VP)}}lava.push(cv)}
 /* basalte, croûte rougeoyante au bord, obsidienne */
 const base=mk(),g=base.getContext('2d'),px=(x,y,c)=>{g.fillStyle=c;g.fillRect(x*VP,y*VP,VP,VP)},PAL=['#0e0a0a','#131010','#191414','#0b0808'];
 for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++){const t=at(c,w);if(t===2)continue;const ox=c*B,oy=w*B;
  for(let y=0;y<B;y++)for(let x=0;x<B;x++){const gx=ox+x,gy=oy+y,n=volNoise(gx>>1,gy>>1,sd),hx=(gx+((gy/6|0)%2)*3)%6===0,hy=gy%6===0;let col=PAL[Math.floor(n*4)];if(hx||hy)col='#050404';else if(volNoise(gx,gy,sd+2)<.05)col='#3a3230';else if(volNoise(gx,gy,sd+3)<.03)col='#5a2a1a';px(gx,gy,col)}
  const L=at(c-1,w)===2,Rr=at(c+1,w)===2,U=at(c,w-1)===2,D=at(c,w+1)===2;
  for(let k=0;k<B;k++){const j=volNoise(ox+k,oy+w,sd+5),a=j<.3?'#ffd060':j<.7?'#ff8a2a':'#e8501a',b2=j<.5?'#a8300e':'#6a1a08';if(U){px(ox+k,oy,a);px(ox+k,oy+1,b2);if(j<.3)px(ox+k,oy+2,'#3a1008')}if(D){px(ox+k,oy+B-1,'#ff8a2a');px(ox+k,oy+B-2,j<.5?'#a8300e':'#4a1208')}if(L){px(ox,oy+k,a);px(ox+1,oy+k,b2);if(j<.3)px(ox+2,oy+k,'#3a1008')}if(Rr){px(ox+B-1,oy+k,a);px(ox+B-2,oy+k,b2);if(j<.3)px(ox+B-3,oy+k,'#3a1008')}}
  if(D)for(let x=0;x<B;x++){const dep=3+Math.floor(volNoise(ox+x>>1,w,sd+9)*3);for(let y=0;y<dep;y++)if(oy+B+y<ROWS*B)px(ox+x,oy+B+y,y===0?'#050303':y<2?'#1a0806':'#2a0c06')}
  if(t===1){const bx=ox+3,by=oy+4;for(let y=0;y<10;y++)for(let x=0;x<10;x++){const d=Math.hypot(x-4.5,(y-5)*1.15);if(d>5)continue;px(bx+x,by+y,d>4.2?'#0a0610':(x<4&&y<4)?'#6a5a80':x+y<8?'#3a2e4a':'#1e1828')}for(let x=1;x<9;x++)px(bx+x,by+10,'rgba(0,0,0,.4)')}}
 return VOLC[key]={lava,base}}
function drawVolRoom(r){const t=performance.now()/1000,C=volCanvases(r),f=Math.floor(t*5)%4,a=(t*5)%1;
 ctx.drawImage(C.lava[f],IX0,IY0);ctx.globalAlpha=a;ctx.drawImage(C.lava[(f+1)%4],IX0,IY0);ctx.globalAlpha=1;ctx.drawImage(C.base,IX0,IY0);
 {const g=ctx.createLinearGradient(0,IY0,0,IY1);g.addColorStop(0,'rgba(255,90,20,.03)');g.addColorStop(1,'rgba(255,90,20,.07)');ctx.fillStyle=g;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0)}
 if(r.type==='soin')drawVolSpring(r,t);
 if(G.trap&&G.trap.k===G.cur)drawStairs(G.trap,t)}
function drawVolSpring(r,t){const x=CX,y=CY-20,p=VP;for(let j=-5;j<=5;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i/9,j/5);if(d>1)continue;ctx.fillStyle=d>.82?'#3a2a26':d>.65?'#2a6a3a':(Math.sin(t*3+i*.7+j)>.6?'#bff0a8':'#7ad15a');ctx.fillRect(x+i*p*2,y+j*p*2,p*2,p*2)}
 for(let k=0;k<6;k++){const u=(t*.5+k/6)%1;ctx.globalAlpha=(1-u)*.6;ctx.fillStyle='#e8f6e0';ctx.fillRect(Math.round((x-30+k*12+Math.sin(t+k)*4)/p)*p,Math.round((y-10-u*50)/p)*p,p*2,p*2)}ctx.globalAlpha=1}
{const o=drawRoom;drawRoom=function(r){o(r);if(volOn())try{drawVolRoom(r)}catch(e){logErr('volD',e)}}}
/* ---- ambiance : braises, cendres, geysers, débordement ---- */
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!volOn()){o(r,t);return}const p=VP,ww=worldW(),wh=worldH(),b=G.volB;
 if(volHot(r)&&b&&b.ph==='flood'){const k=Math.min(1,(3-b.t)/.4,b.t/.4);for(const e of volEdge(r)){const c=e.i%COLS,w=e.i/COLS|0,x0=IX0+c*TS,y0=IY0+w*TS;for(const[a,bb]of e.sides){const dep=Math.round(TS*.42*k/p)*p;for(let s=0;s<TS;s+=p){const wob=Math.round((Math.sin(t*4+s*.3+c+w)*2+2)/1)*p,dd=Math.max(0,dep-wob);const v=.5+.5*Math.sin(t*5+s*.4);ctx.fillStyle=LAVP[2+Math.floor(v*3)];
   if(a===1)ctx.fillRect(x0+TS-dd,y0+s,dd,p);else if(a===-1)ctx.fillRect(x0,y0+s,dd,p);else if(bb===1)ctx.fillRect(x0+s,y0+TS-dd,p,dd);else ctx.fillRect(x0+s,y0,p,dd)}}}}
 if(volHot(r)&&b&&b.ph==='warn'){ctx.fillStyle=`rgba(255,60,20,${.12*(.5+.5*Math.sin(t*18))})`;ctx.fillRect(-200,0,ww+400,wh+200)}
 for(const q of r.gey||[]){if(q.ph==='bub'){const u=1-q.t;for(let k=0;k<8;k++){const an=k*.8+t*3,rr=(6+u*14)*(.6+.4*Math.sin(t*9+k));ctx.fillStyle=k%2?'#ffd060':'#ff8a2a';ctx.fillRect(Math.round((q.x+Math.cos(an)*rr)/p)*p,Math.round((q.y+Math.sin(an)*rr*.6)/p)*p,p*2,p*2)}
   ctx.strokeStyle=`rgba(255,80,40,${.5+.5*Math.sin(t*16)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x,q.y,32,18,0,0,7);ctx.stroke()}
  else if(q.ph==='up'){const u=1-q.t/.9,hgt=150*Math.min(1,u*4)*(u>.8?(1-u)*5:1);for(let y=0;y<hgt;y+=p){const wd=Math.round((10+y*.12+Math.sin(t*20+y*.2)*3)/p)*p,v=y/hgt;for(let x=-wd;x<wd;x+=p){const e=Math.abs(x)/wd;ctx.fillStyle=e>.75?'#b8320e':e>.45?(v>.7?'#e8501a':'#ff8a2a'):(v<.5?'#fff0b0':'#ffd060');ctx.globalAlpha=1-v*.6;ctx.fillRect(Math.round(q.x/p)*p+x,Math.round((q.y-y)/p)*p,p,p)}}ctx.globalAlpha=1;
   const g=ctx.createRadialGradient(q.x,q.y,4,q.x,q.y,70);g.addColorStop(0,'rgba(255,150,40,.35)');g.addColorStop(1,'rgba(255,150,40,0)');ctx.fillStyle=g;ctx.fillRect(q.x-70,q.y-70,140,140)}
  else{ctx.fillStyle='rgba(20,8,4,.55)';ctx.beginPath();ctx.ellipse(q.x,q.y,10,6,0,0,7);ctx.fill()}}
 for(let k=0;k<34;k++){const s=(k*.137+t*.35)%1,x=((k*97.3)%(ww+100))-50+Math.sin(t+k)*14,y=wh-s*(wh-TOP+40);ctx.globalAlpha=1-s;ctx.fillStyle=k%3?'#ff8a2a':'#ffd060';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p)}
 for(let k=0;k<26;k++){const s=(k*.191+t*.12)%1,x=((k*131.7)%(ww+100))-50+Math.sin(t*.7+k)*20,y=TOP-20+s*(wh-TOP+40);ctx.globalAlpha=.5;ctx.fillStyle='#8a8280';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p)}ctx.globalAlpha=1;
 ctx.fillStyle='rgba(60,10,0,.06)';ctx.fillRect(-200,0,ww+400,wh+200)}}
/* ---- le chemin de cendre (animation, non jouable) ---- */
const ASH_IN=1.1,ASH_GEN=1.4,ASH_OPEN=5.4,ASH_END=6;
{const o=startVolcano;startVolcano=function(){const L=G.leg;if(G.mode!=='play'||G.desc)return;L.st='porte';const[x,y]=lavaDoorPt();G.mode='descend';atkSnd('souffle');atkSnd('rumble',null,null,1.4);
 G.desc={ash:true,t:0,from:G.floor,to:G.floor+1,gen:false,hideP:true,px:P.x,py:P.y,tx:x,ty:y,id:act().id,sh:act().shiny,
  ash2:Array.from({length:40},()=>({x:Math.random()*W,y:Math.random()*H,v:rnd(20,60),s:Math.random()})),emb:Array.from({length:30},()=>({x:Math.random()*W,y:Math.random()*H,v:rnd(40,110)}))};
 for(const k in keys)keys[k]=false;mouse.down=false}}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.ash){o(dt);return}d.t+=dt;
 if(!d.gen&&d.t>=ASH_GEN){d.gen=true;d.hideP=false;G.leg.st='volcan';G.mode='play';nextFloor();G.mode='descend'}
 for(const a of d.ash2){a.y+=a.v*dt;a.x-=a.v*.4*dt;if(a.y>H){a.y=-5;a.x=Math.random()*W+100}}for(const e of d.emb){e.y-=e.v*dt;if(e.y<0){e.y=H;e.x=Math.random()*W}}
 if(d.gen&&Math.random()<dt*.8)atkSnd('bulle',null,null,.6);
 if(d.t>=ASH_END){G.desc=null;resumePlay();msg(`${LEGQ.oumoark.sky} : la lave gronde tout autour…`)}}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.ash){if(d.gen&&d.t<ASH_OPEN)d.t=ASH_OPEN;return}o()}}
let ASHC=null;
function ashLayers(){if(ASHC)return ASHC;const p=VP,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},R0=mulberry(55);
 /* voûte et parois lointaines */
 const far=mk(W*2,H),g=far.getContext('2d');for(let x=0;x<W*2;x+=p){const top=60+Math.round((Math.sin(x*.01)*30+Math.sin(x*.037)*14+R0()*8)/p)*p,st=R0()<.06?ri(20,60):0;for(let y=0;y<top+st;y+=p){g.fillStyle=y>top?'#1a0806':'#120504';g.fillRect(x,y,p,p)}
  const bot=330+Math.round((Math.sin(x*.013+1)*36+Math.sin(x*.05)*10)/p)*p;for(let y=bot;y<H;y+=p){g.fillStyle=y<bot+6?'#3a120a':'#1e0907';g.fillRect(x,y,p,p)}}
 for(let k=0;k<5;k++){const fx=120+k*380+R0()*80;for(let y=80;y<350;y+=p){const wv=Math.round(Math.sin(y*.09+k)*2)*p;g.fillStyle=(y/p+k)%4<2?'#ff8a2a':'#e8501a';g.fillRect(fx+wv,y,p*2,p);g.fillStyle='rgba(255,120,40,.25)';g.fillRect(fx+wv-p*2,y,p*6,p)}}
 /* le chemin de cendre */
 const path=mk(W*2,90),h=path.getContext('2d');for(let x=0;x<W*2;x+=p){const e0=Math.round(R0()*2)*p,e1=Math.round(R0()*3)*p;for(let y=e0;y<90-e1;y+=p){const n=R0(),top=y<e0+p*2;h.fillStyle=top?(n<.5?'#8a8480':'#6e6864'):y>70?'#2a2422':n<.15?'#3a3432':n<.6?'#4e4846':n<.9?'#5a5450':'#7a7270';h.fillRect(x,y,p,p)}}
 return ASHC={far,path}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.ash){o();return}const t=d.t,p=VP,ease=q=>q*q*(3-2*q),Q=LEGQ.oumoark;
 if(t<ASH_GEN){/* la créature marche vers le passage ; l'écran plonge dans un rouge sombre */
  const q=Math.min(1,t/ASH_IN),e=ease(q),x=d.px+(d.tx-d.px)*e-CAM.x,y=d.py+(d.ty-d.py)*e-CAM.y,lx=d.tx-d.px,ly=d.ty-d.py,ln=Math.hypot(lx,ly)||1;
  if(q<1)drawMon(ctx,sp(d.id),x,y,1.1*SPR_K*(1-.3*e),{sh:d.sh,lx:lx/ln,ly:ly/ln,walk:true});const f=Math.max(0,(t-ASH_IN*.5)/(ASH_GEN-ASH_IN*.5));ctx.fillStyle=`rgba(26,6,3,${Math.min(1,f)})`;ctx.fillRect(0,0,W,H);return}
 if(t>=ASH_OPEN){ctx.fillStyle=`rgba(26,6,3,${1-ease(Math.min(1,(t-ASH_OPEN)/(ASH_END-ASH_OPEN)))})`;ctx.fillRect(0,0,W,H);return}
 const u=t-ASH_GEN,q=u/(ASH_OPEN-ASH_GEN),a=Math.min(1,q*5,(1-q)*6),C=ashLayers();
 {const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#160504');g.addColorStop(.5,'#3a0c06');g.addColorStop(1,'#6a1a08');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 const sF=(u*40)%(W),sP=(u*120)%(W);ctx.drawImage(C.far,-Math.round(sF/p)*p,0);
 /* rivière de lave sous le chemin */
 for(let y=470;y<H;y+=p){const v=.5+.5*Math.sin(y*.08+u*2);for(let x=-p*6;x<W;x+=p*6){const w2=.5+.5*Math.sin(x*.02+y*.05-u*3);ctx.fillStyle=LAVP[clamp(Math.floor((v*.5+w2*.5)*6),1,5)];ctx.fillRect(Math.round((x+((u*60)%(p*6)))/p)*p,y,p*6,p)}}
 {const g=ctx.createLinearGradient(0,380,0,480);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(1,'rgba(255,120,40,.35)');ctx.fillStyle=g;ctx.fillRect(0,380,W,100)}
 ctx.drawImage(C.path,-Math.round(sP/p)*p,438);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,525,W,6);
 {const x=Math.min(SCX-60,160+u*90),y=452+Math.abs(Math.sin(u*7))*-3;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+6,22,6,0,0,7);ctx.fill();drawMon(ctx,sp(d.id),x,y,.95*SPR_K,{sh:d.sh,lx:1,ly:0,walk:true})}
 for(const s of d.ash2){ctx.fillStyle=s.s<.5?'#8a8280':'#5a5450';ctx.fillRect(Math.round(s.x/p)*p,Math.round(s.y/p)*p,p,p)}for(const e of d.emb){ctx.fillStyle=e.v>80?'#ffd060':'#ff8a2a';ctx.fillRect(Math.round(e.x/p)*p,Math.round(e.y/p)*p,p,p)}
 ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle='#ffd8b0';ctx.font=F(15,600);ctx.fillText('Un chemin de cendre s\'enfonce au cœur de la montagne…',SCX,170);
 ctx.fillStyle=Q.c;ctx.font=F(16,700);ctx.fillText(`COUCHE ${d.to}`,SCX,230);ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(Q.sky,SCX,278);
 ctx.fillStyle='#f0c8a8';ctx.font=F(14);ctx.fillText('Le royaume du feu : lave, geysers et souffle du volcan',SCX,310);
 if(u>1.2){ctx.fillStyle='#a8705a';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-40)}ctx.globalAlpha=1}}
/* ---- mode test : colonne « Oumoark » ---- */
function tstVolcan(){G.test=true;G.leg={k:'oumoark',st:'volcan'};G.floor=VOLF-1;G.mode='play';nextFloor()}
function tstLavaDoor(){G.test=true;G.leg=null;G.floor=VOLF-2;G.mode='play';nextFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss'),r=G.rooms[k],d=[[1,0],[-1,0],[0,1],[0,-1]].find(q=>nb(r,-q[0],-q[1]))||[0,1];
 r.init=true;r.enemies=[];r.pick=[];r.items=[];genGrid(r,'empty');r.boss={ph:'done',started:true,name:''};r.cleared=true;r.visited=true;enter(k,d);openStairs(r,k);
 G.leg={k:'oumoark',st:'orbe'};act().orb='feu';legBossWon(r,null,CX,CY-60);msg('Test : boss de la couche 4 vaincu avec l\'orbe de feu')}
const TST_OUM=[
 ['Orbe de feu',()=>{G.tstOum='orbe';tstSay('L\'orbe de feu arrive en fermant ce menu')}],
 ['Porte de lave',()=>{G.tstOum='porte';tstSay('La porte de lave s\'ouvre en fermant ce menu')}],
 ['Chemin de cendre',()=>{G.tstOum='cendre';tstSay('Le chemin de cendre commence en fermant')}],
 ['Couche du volcan',()=>{G.tstOum='volcan';tstSay('Direction le Cœur du Volcan en fermant')}],
 ['Équipe tout Feu',()=>{const fire=DEX.filter(d=>hasT(d,'feu')&&!isMythe(d));G.team.forEach((m,i)=>{if(!hasT(sp(m.id),'feu')){const nm=makeMon(pick(fire).id,m.lvl);nm.fx=m.fx;nm.fy=m.fy;G.team[i]=nm}});if(G.floor===LEGQ.oumoark.orbF)G.fireOK=true;tstSay('Toute l\'équipe est de type Feu')}]];
TST_ACTS.push(['Oumoark',TST_OUM]);
{const o=closeTest;closeTest=function(){const L=G.tstOum;G.tstOum=null;o();if(!L)return;const now=performance.now();
 if(L==='orbe'){G.leg={k:'oumoark',st:'orbe'};act().orb='feu';G.legFx={k:'pose',t0:now,x:clamp(P.x,IX0+40,IX1-40),y:Math.max(IY0+30,P.y-150),i:G.act};msg('Une chaleur étrange monte du sol…')}
 else if(L==='porte')tstLavaDoor();
 else if(L==='cendre'){G.test=true;G.floor=VOLF-1;G.leg={k:'oumoark',st:'porte',tk:G.cur,dx:0,dy:-1,t0:0};startVolcano()}
 else if(L==='volcan'){tstVolcan();msg(`${LEGQ.oumoark.sky} : la lave gronde tout autour…`)}
 saveRun()}}
