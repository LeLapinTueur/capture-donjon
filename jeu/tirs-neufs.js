/* Capture Donjon — jeu/tirs-neufs.js */
/* ================= six tirs qui changent la façon de jouer =================
   Ils partent du tir normal (fire) et le transforment ; ils se cumulent entre eux et avec tous les autres.
   chg  Tir chargé    : maintenir charge, lâcher envoie un énorme tir (perçant à pleine charge)
   sat  Tir satellite : les tirs tournent 1 s autour de la créature, puis partent vers la cible
   susp Tir suspendu  : les tirs restent en l'air tant qu'on tire, et fondent sur l'ennemi quand on lâche
   ray  Tir rayon     : les tirs deviennent des traits de lumière instantanés (vrais tirs très rapides : ils rebondissent, percent, etc.)
   sow  Tir semeur    : portée courte ; un tir qui n'a rien touché devient une mine
   cross Tir en croix : tire aussi derrière et sur les côtés */
Object.assign(TIRX,{
 'T:dragon:2':['Tir chargé','Maintiens le tir pour charger, relâche pour envoyer un énorme tir. À pleine charge, il traverse tout',{chg:1}],
 'T:acier:2':['Tir satellite','Tes tirs tournent autour de toi une seconde, puis filent vers la cible',{sat:1}],
 'T:psy:2':['Tir suspendu','Tes tirs restent en l\'air tant que tu tires. Relâche : ils fondent tous sur l\'ennemi',{susp:1}],
 'T:elec:2':['Tir rayon','Tes tirs deviennent des traits de lumière instantanés',{ray:1}],
 'T:roche:2':['Tir semeur','Tes tirs vont moins loin, mais ceux qui ne touchent rien deviennent des mines',{sow:1}],
 'T:normal:2':['Tir en croix','Tu tires dans les quatre directions à la fois (moins fort sur les côtés et derrière)',{cross:1}]});
const TIRN=['T:dragon:2','T:acier:2','T:psy:2','T:elec:2','T:roche:2','T:normal:2'];
{const o=tirList;tirList=function(){return[...o(),...TIRN]}}
const RAY_V=2300,SUSP_MAX=12,MINE_MAX=14,CROSS_F=.95,CROSS_S=.5;
/* vitesse mise de côté pendant qu'un tir est retenu (en orbite ou suspendu) */
function tnHold(b,k){b.held={k,v:Math.hypot(b.vx,b.vy)||300,a:Math.atan2(b.vy,b.vx),home:b.home,wave:b.wave,boomer:b.boomer,ghost:b.ghost,ray:b.ray};b.home=0;b.wave=0;b.boomer=false;b.ghost=true;b.ray=0;b.vx=b.vy=0}
function tnFree(b,a,k=1){const h=b.held;b.held=null;b.home=h.home;b.wave=h.wave;b.boomer=h.boomer;b.ghost=h.ghost;b.ray=h.ray;b.wb=a;b.wt=0;b.vx=Math.cos(a)*h.v*k;b.vy=Math.sin(a)*h.v*k;b.l=b.l0;b.hit=new Set();if(b.ray)b.path=[[b.x,b.y]]}
const tnAim=()=>Math.atan2(P.ay,P.ax);
function tnTarget(b){const e=nearest(b.x,b.y,620);return e?Math.atan2(e.y-b.y,e.x-b.x):null}
/* ---- le tir ---- */
{const o=fire;fire=function(){const tm=PS().tm;if(tm.chg&&!G.chgGo)return;const old=new Set(G.pb);o();if(!(tm.chg||tm.sat||tm.susp||tm.ray||tm.sow||tm.cross))return;let nw=G.pb.filter(b=>!old.has(b));
 if(tm.chg){const q=G.chgGo,s=mst(act()),M=chgTime(s)/s.rate*1.45,k=1+(Math.max(1.6,M)-1)*q.k;for(const b of nw){b.dmg*=k;b.r*=1+1.5*q.k;b.r0=b.r;b.kbm=(b.kbm||1)*(1+3*q.k);if(q.k>=1){b.pierce=true;b.big=1}}P.cd*=.6}
 if(tm.sow)for(const b of nw){b.sow=1;b.l*=.55;b.l0=b.l;b.dmg*=.95}
 if(tm.ray)for(const b of nw){const v=Math.hypot(b.vx,b.vy)||300,k=RAY_V/v;b.vx*=k;b.vy*=k;b.l=b.l*1.1/k;b.l0=b.l;b.home*=Math.min(5,k);b.kbm=(b.kbm||1)/k;b.dmg*=1.05;b.ray=1;b.path=[[b.x,b.y]]}
 if(tm.cross){const add=[];for(const b of nw){if(b.dblB)continue;const d=b.dmg;b.dmg=d*CROSS_F;for(const q of[1,2,3]){const c=[1,0,-1,0][q],s=[0,1,0,-1][q],dx=b.x-P.x,dy=b.y-P.y,n={...b,x:P.x+dx*c-dy*s,y:P.y+dx*s+dy*c,vx:b.vx*c-b.vy*s,vy:b.vx*s+b.vy*c,wb:(b.wb||0)+q*Math.PI/2,dmg:d*CROSS_S,hit:new Set(),tm:null};if(n.ray)n.path=[[n.x,n.y]];add.push(n)}}G.pb.push(...add);nw=nw.concat(add)}
 if(tm.sat){const l=nw.filter(b=>!b.dblB);l.forEach((b,i)=>{tnHold(b,'sat');b.held.t=1;b.dmg*=1.12;b.held.an=Math.atan2(b.y-P.y,b.x-P.x)+(l.length>4?i*.05:0);b.held.susp=!!tm.susp})}
 else if(tm.susp)for(const b of nw)if(!b.dblB){/* éparpillés, pour qu'on voie combien attendent */const d=rnd(-.55,.55),c=Math.cos(d),n=Math.sin(d),x=b.vx;b.vx=x*c-b.vy*n;b.vy=x*n+b.vy*c;b.fly=rnd(.15,.36);b.susp=1}
}}
/* ---- charge ---- */
const chgTime=s=>clamp(s.rate*5,.7,2);
function chgUpd(dt){const m=act(),tm=PS(m).tm;if(!tm.chg||G.mode!=='play'||G.chgId!==m.id){G.chg=0;G.chgId=m.id;return}
 if(G.noFire||G.hold){G.chg=0;return}
 if(G.shOn){if(P.cd<=0||G.chg>0){const c0=G.chg||0;G.chg=Math.min(1,c0+dt/chgTime(mst(m)));P.atkT=performance.now();if(c0<1&&G.chg>=1){burst(P.x,P.y,TD[sp(m.id).type].c,14,120);atkSnd('ring')}}}
 else if(G.chg>0){G.chgGo={k:G.chg};G.chg=0;try{fire()}finally{G.chgGo=null}}}
/* ---- chaque image ---- */
{const o=update;update=function(dt){
 if(G.mode==='play'&&G.pb)for(const b of G.pb){
  if(b.held){const h=b.held;b.l=b.l0;
   if(h.k==='sat'){h.an+=dt*7.5;const R0=50+(b.r||5)*.5,x=clamp(P.x+Math.cos(h.an)*R0,IX0+3,IX1-3),y=clamp(P.y+Math.sin(h.an)*R0,IY0+3,IY1-3);b.vx=(x-b.x)/dt;b.vy=(y-b.y)/dt}
   else{b.vx=0;b.vy=0}}
  if(b.sow||b.ray)(G.tnTr=G.tnTr||new Set()).add(b)}
 o(dt);if(G.mode!=='play'||!G.pb)return;chgUpd(dt);
 const on=!!G.shOn&&!G.noFire,sus=[];
 for(const b of G.pb){const h=b.held;
  if(h&&h.k==='sat'){h.t-=dt;/* retouche le même ennemi à chaque tour */if((h.re=(h.re||0)+dt)>.8){h.re=0;b.hit=new Set()}
   if(h.t<=0&&!(h.susp&&on)){const a=on?Math.atan2(P.y+P.ay*300-b.y,P.x+P.ax*300-b.x):tnTarget(b);tnFree(b,a==null?h.an:a);b.l+=110/h.v;/* il part parfois de derrière : on rend la distance du tour */atkSnd('whoosh',b.x,b.y,.3)}}
  else if(b.susp&&!h){b.fly-=dt;if(b.ray?b.l<b.l0-.045:b.fly<=0){tnHold(b,'susp');b.susp=0}}
  else if(h&&h.k==='susp')sus.push(b)}
 if(sus.length){const go=on?sus.slice(0,Math.max(0,sus.length-SUSP_MAX)):sus;for(const b of go){const a=tnTarget(b);tnFree(b,a==null?b.held.a:a,1.35);b.dmg*=1.2}if(go.length)atkSnd('whoosh',P.x,P.y,.5)}
 for(const b of G.tnTr||[]){const live=G.pb.includes(b);if(b.ray&&b.path&&!b.held){const q=b.path[b.path.length-1];if(Math.hypot(q[0]-b.x,q[1]-b.y)>2)b.path.push([clamp(b.x,IX0,IX1),clamp(b.y,IY0,IY1)])}
  if(live)continue;G.tnTr.delete(b);
  if(b.ray&&b.path&&b.path.length>1)(G.rays=G.rays||[]).push({p:b.path,l:.2,d:.2,w:b.r,c:b.col,big:b.big});
  if(b.sow&&b.l<0)mineAdd(b)}
 if(G.rays)G.rays=G.rays.filter(q=>(q.l-=dt)>0);mineUpd(dt)}}
/* ---- mines ---- */
function mineAdd(b){const r=R(),x=clamp(b.x,IX0+10,IX1-10),y=clamp(b.y,IY0+10,IY1-10),i=Math.floor((y-IY0)/TS)*COLS+Math.floor((x-IX0)/TS);if(r.grid&&(r.grid[i]===1||r.grid[i]===2))return;const L=G.mines=G.mines||[];L.push({x,y,l:7,arm:.25,dmg:(b.d0||b.dmg)*1.3,ty:b.type,c:b.col,r:clamp(7+(b.r-6)*.6,6,15)});if(L.length>MINE_MAX)L.shift();atkSnd('tink',x,y,.3)}
function mineBoom(m){m.l=0;novaAt(m.x,m.y,46+m.r,m.dmg,m.ty,{},m.c);burst(m.x,m.y,m.c,14,150);atkSnd('thud',m.x,m.y)}
function mineUpd(dt){const L=G.mines;if(!L||!L.length)return;for(const m of L){m.l-=dt;m.arm-=dt;if(m.arm<=0&&m.l>0&&foes().some(e=>dist(e.x,e.y,m.x,m.y)<e.r+m.r+4))mineBoom(m)}G.mines=L.filter(m=>m.l>0)}
{const o=enter;enter=function(k,d){o(k,d);G.mines=[];G.rays=[];G.tnTr=new Set();G.chg=0}}
/* ---- dessin (grille de 3 px) ---- */
const tnq=v=>Math.round(v/3)*3;
function tnDisc(x,y,r,c){ctx.fillStyle=c;const n=Math.max(1,Math.round(r/3));for(let j=-n;j<=n;j++){const w=Math.floor(Math.sqrt(Math.max(0,(n+.3)*(n+.3)-j*j)));ctx.fillRect(tnq(x)-w*3,tnq(y)+j*3,(2*w+1)*3,3)}}
function rayDraw(p,w,c,a){ctx.save();ctx.lineJoin='round';ctx.lineCap='round';const path=()=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()};ctx.globalAlpha=a*.35;ctx.strokeStyle=c;ctx.lineWidth=w*2.4;path();ctx.globalAlpha=a;ctx.lineWidth=w*1.2;path();ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(2,w*.5);path();ctx.restore()}
{const o=drawPShot;drawPShot=function(b,t){if(b.ray&&b.path&&!b.held){if(b.path.length>1)rayDraw(b.path.concat([[b.x,b.y]]),b.r,b.col,1);return}
 if(!b.held)return o(b,t);const h=b.held,a=h.k==='sat'?h.an+Math.PI/2:h.a;/* un tir retenu garde son dessin, tourné dans son sens */const q=Object.create(b);q.vx=Math.cos(a)*60;q.vy=Math.sin(a)*60;if(h.k==='susp'){q.y=b.y+Math.sin(t*5+b.x)*2;ctx.save();ctx.globalAlpha=.35;tnDisc(b.x,b.y+14,5,'#000000');ctx.restore()}q.ghost=h.ghost;o(q,t)}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{for(const q of G.rays||[])rayDraw(q.p,q.w*(.5+.5*q.l/q.d),q.c,q.l/q.d);
 if(G.chg>0&&G.team){const m=act(),c=TD[sp(m.id).type].c,k=G.chg,x=P.x+P.ax*24,y=P.y+P.ay*24;ctx.save();ctx.globalAlpha=.9;tnDisc(x,y,3+k*12+(k>=1?Math.sin(t*20)*1.5:0),c);tnDisc(x,y,1+k*6,'#ffffff');for(let i=0;i<6;i++){const v=(t*2+i/6)%1,a=i*1.05+t;ctx.globalAlpha=v;ctx.fillStyle=c;ctx.fillRect(tnq(x+Math.cos(a)*30*(1-v)),tnq(y+Math.sin(a)*30*(1-v)),3,3)}ctx.globalAlpha=1;
  const w=42,bx=tnq(P.x-w/2),by=tnq(P.y+27);ctx.fillStyle='#120d1a';ctx.fillRect(bx-3,by-3,w+6,12);ctx.fillStyle=k>=1?(Math.sin(t*18)>0?'#ffffff':'#f2c14e'):c;ctx.fillRect(bx,by,tnq(w*k),6);ctx.restore()}}catch(e){logErr('tirs',e)}}}
/* les mines sont posées au sol, sous les créatures */
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);for(const m of G.mines||[]){if(m.l<1.5&&Math.sin(t*22)>.4)continue;ctx.save();ctx.globalAlpha=.4;tnDisc(m.x,m.y+3,m.r+2,'#000000');ctx.globalAlpha=1;tnDisc(m.x,m.y,m.r,'#2a2236');tnDisc(m.x,m.y-1,m.r-3,m.c);ctx.fillStyle=Math.sin(t*8+m.x)>0?'#ffffff':m.c;ctx.fillRect(tnq(m.x)-3,tnq(m.y)-3,6,6);ctx.restore()}}}
/* ---- mode test ---- */
function tstTir(ids){const m=act();m.pas=(m.pas||[]).filter(id=>!isTir(id)).concat(ids)}
TST_ACTS.push(['Nouveaux tirs',[...TIRN.map(id=>[TIRX[id][0],()=>{tstTir([id]);tstSay(TIRX[id][0]+' : '+TIRX[id][1])}]),['Aucun tir modifié',()=>{tstTir([]);tstSay('Tirs d\'origine')}]]]);
TST_ACTS.push(['Mélanges',[['Chargé + explosif',['T:dragon:2','T:feu:0']],['Satellite + suspendu',['T:acier:2','T:psy:2']],['Rayon + rebond',['T:elec:2','T:eau:0']],['Rayon + ondulant',['T:elec:2','T:psy:0']],['Semeur + en croix',['T:roche:2','T:normal:2']],['Suspendu + double',['T:psy:2','T:normal:0']],['Les six à la fois',TIRN]].map(([n,l])=>[n,()=>{tstTir(l);tstSay(n)}])]);
