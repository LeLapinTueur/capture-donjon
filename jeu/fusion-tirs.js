/* Capture Donjon — jeu/fusion-tirs.js */
/* ================= les six tirs de fusion =================
   On ne les obtient QUE dans la machine de fusion : sur une créature exclusive, ou sur le parent qui ressort (second tirage).
   Jamais en montant de niveau, jamais en CT. Ils se cumulent avec les tirs modifiés.
   rocket Lance-roquettes : la salve devient une roquette lente qui accélère et explose très fort
   thermo Choc thermique  : givre, puis braise ; la braise fait éclater une cible givrée
   circ   Court-circuit   : l'arc saute d'ennemi en ennemi dans toute la salle
   sawf   Scie volante    : va au bout, tourne sur place, revient
   ghand  Main fantôme    : une grande main que l'on dirige en plein vol
   spore  Spores          : un nuage s'accroche à l'ennemi et se propage aux voisins */
const FTIR={rocket:'T:feu:9',thermo:'T:glace:9',circ:'T:eau:9',sawf:'T:acier:9',ghand:'T:spectre:9',spore:'T:poison:9'};
Object.assign(TIRX,{
 [FTIR.rocket]:['Lance-roquettes','Une roquette lente qui accélère, puis explose très fort et brise les rochers',{rocket:1}],
 [FTIR.thermo]:['Choc thermique','Un tir de givre, un tir de braise : la braise fait éclater un ennemi givré',{thermo:1}],
 [FTIR.circ]:['Court-circuit','Un arc électrique saute d\'ennemi en ennemi, dans toute la salle',{circ:1}],
 [FTIR.sawf]:['Scie volante','Une scie part, tourne sur place au bout de sa course, puis revient vers toi',{sawf:1}],
 [FTIR.ghand]:['Main fantôme','Une grande main spectrale que tu diriges en plein vol avec ta visée',{ghand:1}],
 [FTIR.spore]:['Spores','Un nuage de spores ronge l\'ennemi touché et gagne ses voisins',{spore:1}]});
const FTIRS=Object.values(FTIR),isFTir=id=>FTIRS.includes(id);
{const o=rollCT;rollCT=function(){for(let k=0;k<80;k++){const id=o();if(!isFTir(id))return id;G.ctSeen=(G.ctSeen||[]).filter(x=>x!==id)}return'T:normal:0'}}
/* toute la salve devient un seul projectile, au centre */
function fusMerge(nw){const out=[];for(const g of[nw.filter(b=>!b.dblB),nw.filter(b=>b.dblB)]){if(!g.length)continue;const m=g.find(b=>b.tm)||g[0];m.dmg=g.reduce((s,b)=>s+b.dmg,0);m.crit=g.some(b=>b.crit);G.pb=G.pb.filter(b=>b===m||!g.includes(b));out.push(m)}return out}
function fusSpeed(b,v){const a=Math.atan2(b.vy,b.vx);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}
{const o=fire;fire=function(){const tm=PS().tm;if(!(tm.rocket||tm.thermo||tm.circ||tm.sawf||tm.ghand||tm.spore))return o();const old=new Set(G.pb);o();let nw=G.pb.filter(b=>!old.has(b)),L;
 if(tm.rocket||tm.sawf||tm.ghand)nw=fusMerge(nw);
 if(tm.sawf){for(const b of nw){b.sw={ph:'go',d:b.dmg,v:Math.hypot(b.vx,b.vy)};b.dmg*=1.1;b.pierce=true;b.ghost=true;b.bounce=0;b.boomer=false;b.wave=0;b.r=b.r0=Math.max(12,b.r*1.4);b.type='acier'}P.cd*=1.7}
 else if(tm.ghand){for(const b of nw){const v=clamp(Math.hypot(b.vx,b.vy)*.75,240,380);b.gh={d:b.dmg,v,t:0};b.dmg*=.55;fusSpeed(b,v);b.l=b.l0=3;b.pierce=true;b.ghost=true;b.home=0;b.wave=0;b.boomer=false;b.bounce=99;b.r=b.r0=Math.max(14,b.r*1.6)}P.cd*=2.1}
 if(tm.rocket){for(const b of nw){b.rk={d:b.sw?b.sw.d:b.gh?b.gh.d:b.dmg};if(!b.sw&&!b.gh){b.dmg*=.35;fusSpeed(b,210);b.l=b.l0=1.7;b.pierce=false;b.pn=0;b.wave=0;b.r=b.r0=Math.max(9,b.r)}b.type='feu'}P.cd*=tm.sawf||tm.ghand?1.25:2.1}
 if(tm.thermo){G.thN=(G.thN||0)+1;const hot=G.thN%2===0;for(const b of nw){b.th=hot?'feu':'glace';b.type=b.th;b.col=TD[b.th].c;b.fx=hot?null:'slow'}}
 if(tm.circ)for(const b of nw)if(b.tm||tm.rocket||tm.sawf)b.ci=1;
 if(tm.spore)for(const b of nw)b.sp=1}}
/* ---- impacts ---- */
{const o=shotFx;shotFx=function(b,t,w){o(b,t,w);if(!(b.th||b.ci||b.sp))return;const D=b.d0||b.dmg,now=G.time||0;
 if(b.th){if(b.th==='feu'&&t.thm>now){t.thm=0;t.thx=now+.3;novaAt(t.x,t.y,64,D*1.15,'feu',{},'#ff9f43');burst(t.x,t.y,'#dff6ff',22,230);burst(t.x,t.y,'#ff8a3d',12,170);atkSnd('tink',t.x,t.y);G.shake=Math.max(G.shake,.06)}else if(b.th==='glace'&&!(t.thx>now))t.thm=now+2.6}
 if(b.ci){const L=foes().filter(e=>e!==t&&e.hp>0);let c=t,k=.5,n=0;while(L.length&&n<7){let bi=0,bd=1e9;L.forEach((e,i)=>{const d=dist(c.x,c.y,e.x,e.y);if(d<bd){bd=d;bi=i}});const e=L.splice(bi,1)[0];if(bd>380)break;(G.arcs=G.arcs||[]).push({x1:c.x,y1:c.y,x2:e.x,y2:e.y,l:.24,c:'#8ae8ff'});abHit(e,D*k,'elec',{});k*=.93;c=e;n++}
  if(!n&&t.hp>0){for(let q=0;q<3;q++){const a=rnd(0,6.28);(G.arcs=G.arcs||[]).push({x1:t.x+Math.cos(a)*34,y1:t.y+Math.sin(a)*34,x2:t.x,y2:t.y,l:.2,c:'#8ae8ff'})}abHit(t,D*.35,'elec',{})}}
 if(b.sp)sporeOn(t,D*.3)}}
function sporeOn(t,d){const L=G.spH=G.spH||[],s=L.find(q=>q.t===t);if(s){s.l=3.2;s.d=Math.max(s.d,d)}else L.push({t,d,l:3.2,tk:.5,n:0})}
function sporeUpd(dt){const L=G.spH;if(!L||!L.length)return;const F0=foes(),add=[];for(const s of L){const t=s.t;if(!(t.hp>0)||!F0.includes(t)){if(!s.end){s.end=1;if(t.hp<=0){burst(t.x,t.y,'#d8f04a',16,130);for(const e of F0)if(e!==t&&dist(e.x,e.y,t.x,t.y)<150)add.push([e,s.d])}}s.l=0;continue}
  s.l-=dt;s.tk-=dt;if(s.tk<=0){s.tk=.5;s.n++;abHit(t,s.d,'poison',{});if(s.n%2===0&&s.n<=6){let b=null,bd=140;for(const e of F0){if(e===t||L.some(q=>q.t===e&&q.l>0)||add.some(q=>q[0]===e))continue;const k=dist(e.x,e.y,t.x,t.y);if(k<bd){bd=k;b=e}}if(b)add.push([b,s.d])}}}
 G.spH=L.filter(s=>s.l>0);for(const[e,d]of add)sporeOn(e,d)}
function rocketBoom(b){const r=R(),x=clamp(b.x,IX0,IX1),y=clamp(b.y,IY0,IY1);novaAt(x,y,86,b.rk.d*(b.sw||b.gh?1:2.15),'feu',{},'#ff7a3d');burst(x,y,'#ff9f43',26,250);burst(x,y,'#ffe066',14,180);burst(x,y,'#5a4a50',12,120);atkSnd('rumble',x,y,.6);G.shake=Math.max(G.shake,.14);
 let ch=false;if(r.grid)for(let i=0;i<COLS*ROWS;i++){if(r.grid[i]!==1||r.gift===i)continue;const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;if(dist(x,y,cx,cy)<52){r.grid[i]=0;ch=true;burst(cx,cy,'#8a7fa0',12,140)}}if(ch)connected(r)}
/* ---- chaque image ---- */
{const o=update;update=function(dt){
 if(G.mode==='play'&&G.pb)for(const b of G.pb){if(b.rk)(G.rkT=G.rkT||new Set()).add(b);if(b.held)continue;
  if(b.sw){const s=b.sw;if(s.ph==='go'){const nx=b.x+b.vx*dt*1.6,ny=b.y+b.vy*dt*1.6;if(b.l<=dt*1.6||nx<IX0+10||nx>IX1-10||ny<IY0+10||ny>IY1-10){s.ph='spin';s.t=.9;s.k=0;b.vx=b.vy=0;b.home=0;atkSnd('tink',b.x,b.y,.4)}}
   if(s.ph==='spin'){b.l=1;s.t-=dt;s.k-=dt;b.vx=b.vy=0;if(s.k<=0){s.k=.16;b.hit=new Set();b.dmg=s.d*.26}if(s.t<=0){s.ph='back';b.hit=new Set();b.dmg=s.d*1.1;b.l=4}}
   else if(s.ph==='back'){const a=Math.atan2(P.y-b.y,P.x-b.x);b.vx=Math.cos(a)*s.v*1.15;b.vy=Math.sin(a)*s.v*1.15;if(dist(b.x,b.y,P.x,P.y)<P.r+12)b.l=0}}
  else if(b.gh){const g=b.gh;let tx=null,ty;if(mouse.down&&!G.noFire){tx=mouse.x+CAM.x;ty=mouse.y+CAM.y}else if(G.shOn){tx=b.x+P.ax*200;ty=b.y+P.ay*200}else{const e=nearest(b.x,b.y,420);if(e){tx=e.x;ty=e.y}}
   if(tx!=null&&dist(tx,ty,b.x,b.y)>8){const c=Math.atan2(b.vy,b.vx);let d=Math.atan2(ty-b.y,tx-b.x)-c;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const n=c+clamp(d,-8*dt,8*dt);b.vx=Math.cos(n)*g.v;b.vy=Math.sin(n)*g.v}
   g.t+=dt;if(g.t>.42){g.t=0;b.hit=new Set()}}
  else if(b.rk&&!b.ray){const v=Math.hypot(b.vx,b.vy);if(v>1&&v<620)fusSpeed(b,Math.min(620,v*(1+2.4*dt)))}}
 o(dt);if(G.mode!=='play'||!G.pb)return;for(const b of G.rkT||[])if(!G.pb.includes(b)){G.rkT.delete(b);rocketBoom(b)}
 sporeUpd(dt)}}
{const o=enter;enter=function(k,d){o(k,d);G.rkT=new Set();G.spH=[]}}
/* ---- dessin (grille de 3 px) ---- */
const FHAND=['..w.w.w..','.ww.w.ww.','.wwwwwww.','wwwwwwwww','wwwwwwwww','.wwwwwww.','..wwwww..','...ppp...'];
function fusSprite(x,y,a,rows,pal,s=3){ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(a);const w=rows[0].length,h=rows.length;rows.forEach((r,j)=>{for(let i=0;i<w;i++){const c=pal[r[i]];if(c){ctx.fillStyle=c;ctx.fillRect((i-w/2)*s,(j-h/2)*s,s+.3,s+.3)}}});ctx.restore()}
const FROCK=['.oooooo...','orrrrwwoo.','yrrrrrwrro','frrrrrrrro','yrrrrrwrro','orrrrwwoo.','.oooooo...'];
function sawDraw(x,y,r,t){const n=8;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(t*16);ctx.fillStyle='#10121e';ctx.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n,q=k%2?r+1:r+7;ctx.lineTo(Math.cos(a+(k%2?.18:0))*q,Math.sin(a+(k%2?.18:0))*q)}ctx.closePath();ctx.fill();ctx.fillStyle='#c8d4e4';ctx.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n,q=k%2?r-1:r+4;ctx.lineTo(Math.cos(a+(k%2?.18:0))*q,Math.sin(a+(k%2?.18:0))*q)}ctx.closePath();ctx.fill();ctx.fillStyle='#8090a8';ctx.beginPath();ctx.arc(0,0,r*.62,0,7);ctx.fill();ctx.fillStyle='#e8424a';ctx.fillRect(-3,-3,6,6);ctx.restore()}
{const o=drawPShot;drawPShot=function(b,t){if(b.sw){if(b.sw.ph==='spin'&&!b.held){ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle='#e2ecf6';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,b.r+12+Math.sin(t*30)*2,t*18,t*18+4);ctx.stroke();ctx.restore()}sawDraw(b.x,b.y,b.r,t);return}
 if(b.gh){const a=Math.atan2(b.vy,b.vx)+Math.PI/2;glowAt(b.x,b.y,36,'160,120,255',.4);for(let k=3;k>0;k--){ctx.save();ctx.globalAlpha=.16*k/2;fusSprite(b.x-b.vx*.03*k,b.y-b.vy*.03*k,a,FHAND,{w:'#9474d8',p:'#9474d8'},b.r/4.6);ctx.restore()}ctx.save();ctx.globalAlpha=.92;fusSprite(b.x,b.y,a,FHAND,{w:'#efe6ff',p:'#ff7ac8'},b.r/4.6);ctx.restore();return}
 if(b.rk&&!b.ray){const a=Math.atan2(b.vy,b.vx);glowAt(b.x,b.y,26,'255,130,40',.4);for(let k=1;k<6;k++){const q=(t*3+k*.2)%1;ctx.save();ctx.globalAlpha=(1-q)*.7;ctx.fillStyle=q<.3?'#ffd84a':q<.55?'#ff7a3d':'#6a6070';const z=3+Math.floor(q*3)*3;ctx.fillRect(Math.round((b.x-Math.cos(a)*(18+q*34)+Math.sin(k*9)*4)/3)*3-z/2,Math.round((b.y-Math.sin(a)*(18+q*34)+Math.cos(k*7)*4)/3)*3-z/2,z,z);ctx.restore()}fusSprite(b.x,b.y,a,FROCK,{o:'#1a0f14',r:'#c83a2a',w:'#f2ead8',y:'#ffd84a',f:'#ff7a3d'},b.r/3.2);return}
 if(b.sp&&!b.ray){for(let k=0;k<8;k++){const a=k*.785+t*3,q=b.r+2+Math.sin(t*7+k*2)*3,z=k%3?6:9;ctx.fillStyle=k%2?'#d8f04a':'#dc84ec';ctx.fillRect(Math.round((b.x+Math.cos(a)*q*.8)/3)*3-3,Math.round((b.y+Math.sin(a)*q*.8)/3)*3-3,z,z)}ctx.fillStyle='#f6ffc0';ctx.fillRect(Math.round(b.x/3)*3-3,Math.round(b.y/3)*3-3,6,6);if(!b.ci)return}else o(b,t);
 if(b.ci&&!b.ray){ctx.strokeStyle='#fff27a';ctx.lineWidth=3;for(let k=0;k<2;k++){const a=Math.floor(t*18)*1.9+k*3.14;ctx.beginPath();ctx.moveTo(b.x+Math.cos(a)*(b.r+3),b.y+Math.sin(a)*(b.r+3));ctx.lineTo(b.x+Math.cos(a+.7)*(b.r+9),b.y+Math.sin(a+.7)*(b.r+9));ctx.lineTo(b.x+Math.cos(a+1.1)*(b.r+4),b.y+Math.sin(a+1.1)*(b.r+4));ctx.stroke()}}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{const now=G.time||0;for(const e of foes())if(e.thm>now){const R0=e.r+7;ctx.save();ctx.globalAlpha=Math.min(1,(e.thm-now)*1.5);for(let k=0;k<6;k++){const a=k*1.047+t*.7,x=Math.round((e.x+Math.cos(a)*R0)/3)*3,y=Math.round((e.y+Math.sin(a)*R0*.8)/3)*3;ctx.fillStyle='#5a94c8';ctx.fillRect(x-3,y-6,6,12);ctx.fillStyle='#eafaff';ctx.fillRect(x-3,y-6,3,9)}ctx.restore()}
 for(const s of G.spH||[]){const e=s.t;if(!(e.hp>0))continue;for(let k=0;k<9;k++){const q=(t*.7+k/9)%1,a=k*2.4+t*.8;ctx.globalAlpha=(1-q)*Math.min(1,s.l*2);ctx.fillStyle=k%3?'#d8f04a':'#dc84ec';const z=k%2?3:6;ctx.fillRect(Math.round((e.x+Math.cos(a)*(e.r+4+q*8))/3)*3,Math.round((e.y+8-q*42+Math.sin(a)*6)/3)*3,z,z)}ctx.globalAlpha=1}}catch(e){logErr('fustir',e)}}}
/* ---- mode test (rangé dans l'onglet « Tirs ») ---- */
