/* Capture Donjon — jeu/pouvoirs-starters.js */
/* ================= pouvoirs à gagner =================
   · un par starter, en battant le boss final en Aguerrie avec lui (6 CT au total avec la Triade, 6 tirs) ;
   · cinq pouvoirs irisés : le second pouvoir spécial d'un légendaire, gagné en capturant son chromatique.
   Chaque capacité a un genre propre (A.k) ; PST[genre](m,A) la lance. Les effets sans pause vivent dans G.fxs (un par genre) ;
   ils s'effacent en changeant de salle. Les boss et leurs dresseurs résistent : jamais figés, échangés ni possédés. */
const PST={},psAdd=(ty,a)=>{AB[ty].push(a);return ty+':'+(AB[ty].length-1)};
const CTS={
 triade:psAdd('normal',['Triade','triade',{m:1.5},11,'Trois salves tournantes : Plante qui traverse, Feu qui explose, Eau qui ralentit']),
 ronces:psAdd('plante',['Ronces','ronces',{r:84,dur:5,m:.7},12,'Un cercle de ronces te protège 5 s : il repousse les ennemis et les pique']),
 mur:psAdd('feu',['Mur de feu','mur',{len:230,dur:5,m:1},11,'Une ligne de flammes devant toi pendant 5 s : elle brûle ceux qui la traversent']),
 carap:psAdd('roche',['Carapace de roc','carap',{dur:9,m:2.6},16,'Encaisse 2 coups à ta place, puis explose en éclats de pierre']),
 posses:psAdd('spectre',['Possession','posses',{dur:7,m:.9},18,'Une créature ennemie proche se bat pour toi pendant 7 s, puis s\'effondre (pas les boss)']),
 contre:psAdd('combat',['Contre parfait','contre',{dur:.6,m:4.5},7,'Pendant 0,6 s, le prochain coup reçu est annulé et renvoyé trois fois plus fort'])};
const IRIS={
 petaix:psAdd('vol',['Œil du cyclone','cycl',{r:105,dur:4.5},18,'Un cercle de vent te suit 4,5 s : il repousse les ennemis et dévie leurs tirs']),
 oumoark:psAdd('feu',['Pluie de braises','brais',{n:16,m:1.1},18,'Des braises tombent sur toute la salle et continuent de brûler au sol']),
 quazuix:psAdd('glace',['Grand gel','gel',{dur:2.8,m:1},18,'Fige tous les ennemis de la salle 2,8 s (les boss sont seulement ralentis)']),
 lupior:psAdd('psy',['Permutation','permu',{m:2.4,range:560},13,'Échange ta place avec l\'ennemi le plus proche et l\'étourdit 2,5 s (sur un boss : frappe seulement)']),
 croo:psAdd('psy',['Farce','farce',{dur:4},18,'Pendant 4 s, les tirs ennemis se changent en étoiles inoffensives'])};
Object.assign(KIND,{triade:'Salves',ronces:'Barrière',mur:'Barrière',carap:'Carapace',posses:'Allié',contre:'Contre',cycl:'Barrière',brais:'Frappe globale',gel:'Frappe globale',permu:'Échange',farce:'Barrière'});
const psBase=(m,A)=>monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*PS(m).abdmg*(offType(m,A.ty)?OFF_DMG:1),psBig=e=>e.kind==='trainer'||!!e.boss||e===R().wild&&isMythe(sp(e.id));
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),b=m&&m.cds?m.cds[i]:1;o(i);if(A&&PST[A.k]&&b<=0&&m.cds[i]>0){G.fxs=G.fxs||{};if(PST[A.k](m,A,psBase(m,A))===false)m.cds[i]=1}}}
{const o=enter;enter=function(k,d){o(k,d);G.fxs={}}}
/* ---- lancement ---- */
PST.triade=(m,A,d)=>{G.fxs.triade={n:0,t:0,d:d*A.p.m,a:Math.atan2(P.ay,P.ax)}};
function triadeGo(F){const T=[['plante',{pierce:true}],['feu',{ex:{r:46,m:.6},fx:'burn'}],['eau',{fx:'slow'}]];T.forEach(([ty,x],k)=>{const a=F.a+(k-1)*.42+F.n*2.094;G.pb.push({x:P.x+Math.cos(a)*16,y:P.y+Math.sin(a)*16,vx:Math.cos(a)*340,vy:Math.sin(a)*340,l:1.3,dmg:F.d,base:F.d,type:ty,pierce:!!x.pierce,home:1.5,bounce:0,r:9,hit:new Set(),fx:x.fx||null,ex:x.ex,col:TD[ty].c,ab:true,own:true})});atkSnd('chime')}
PST.ronces=(m,A,d)=>{G.fxs.ronces={x:P.x,y:P.y,r:A.p.r,t:A.p.dur,d0:A.p.dur,d:d*A.p.m,cd:new Map()};atkSnd('thud');burst(P.x,P.y,'#7dd87d',24,190)};
PST.mur=(m,A,d)=>{const a=Math.atan2(P.ay,P.ax),x=clamp(P.x+Math.cos(a)*84,IX0+10,IX1-10),y=clamp(P.y+Math.sin(a)*84,IY0+10,IY1-10),nx=-Math.sin(a)*A.p.len/2,ny=Math.cos(a)*A.p.len/2;G.fxs.mur={x0:clamp(x-nx,IX0,IX1),y0:clamp(y-ny,IY0,IY1),x1:clamp(x+nx,IX0,IX1),y1:clamp(y+ny,IY0,IY1),t:A.p.dur,d0:A.p.dur,d:d*A.p.m,cd:new Map()};atkSnd('breath')};
PST.carap=(m,A,d)=>{G.fxs.carap={n:2,t:A.p.dur,d:d*A.p.m};atkSnd('thud');burst(P.x,P.y,'#c8a878',22,160)};
PST.posses=(m,A,d)=>{const r=R(),L=r.enemies.filter(e=>e.kind==='mon'&&e.hp>0&&!e.under&&!psBig(e)).sort((a,b)=>dist(a.x,a.y,P.x,P.y)-dist(b.x,b.y,P.x,P.y)),e=L[0];if(!e){msg('Personne à posséder ici');return false}
 if(r.enemies.filter(x=>x.hp>0).length<2&&!r.wild){msg('Il faut au moins un autre ennemi à combattre');return false}r.enemies=r.enemies.filter(x=>x!==e);G.fxs.posses={e,t:A.p.dur,d0:A.p.dur,d:d*A.p.m,cd:.4,rm:r};atkSnd('warble');burst(e.x,e.y,'#a77bff',26,180)};
PST.contre=(m,A,d)=>{G.fxs.contre={t:A.p.dur,d0:A.p.dur,d:d*A.p.m};atkSnd('ring')};
PST.cycl=(m,A)=>{G.fxs.cycl={t:A.p.dur,d0:A.p.dur,r:A.p.r};atkSnd('wind',null,null,1);burst(P.x,P.y,'#d8f4ff',20,200)};
PST.brais=(m,A,d)=>{G.fxs.brais={n:A.p.n,t:0,d:d*A.p.m,L:[]};atkSnd('breath')};
PST.gel=(m,A,d)=>{for(const e of foes()){abHit(e,d*A.p.m,'glace',{});if(e.hp<=0)continue;if(psBig(e)){e.slow=Math.max(e.slow||0,3)}else e.gelT=A.p.dur;burst(e.x,e.y,'#e8fbff',10,90)}G.fxs.gel={t:.8,d0:.8};G.shake=.15;atkSnd('tink');atkSnd('chime')};
PST.permu=(m,A,d)=>{const L=foes().sort((a,b)=>dist(a.x,a.y,P.x,P.y)-dist(b.x,b.y,P.x,P.y)),e=L.find(x=>!psBig(x)&&dist(x.x,x.y,P.x,P.y)<A.p.range)||L.find(x=>dist(x.x,x.y,P.x,P.y)<A.p.range);if(!e){msg('Personne avec qui échanger');return false}
 const x0=P.x,y0=P.y;G.fxs.permu={t:.45,d0:.45,x0,y0,x1:e.x,y1:e.y};if(!psBig(e)){let tx=clamp(e.x,IX0+P.r,IX1-P.r),ty=clamp(e.y,IY0+P.r,IY1-P.r);if(blocked(R(),tx,ty,P.r*.8,playerMask()))[tx,ty]=snapWalk(R(),tx,ty);P.x=tx;P.y=ty;let ex=x0,ey=y0;if(!e.fly&&blocked(R(),ex,ey,e.r*.7,e.mask||M_GROUND))[ex,ey]=snapWalk(R(),ex,ey);e.x=ex;e.y=ey;e.para=Math.max(e.para||0,2.5);if(e.dash)e.dash=e===R().wild?0:null}
 P.inv=Math.max(P.inv,.6);abHit(e,d*A.p.m,'psy',{});burst(x0,y0,'#ff8ae0',20,170);burst(P.x,P.y,'#c49bff',20,170);atkSnd('warble')};
PST.farce=(m,A)=>{G.fxs.farce={t:A.p.dur,d0:A.p.dur};G.stars=G.stars||[];atkSnd('chime');burst(P.x,P.y,'#ffe066',18,150);burst(P.x,P.y,'#ff9ee2',18,150)};
/* ---- à chaque image ---- */
const psTick=(F,e,dt,every)=>{const c=(F.cd.get(e)||0)-dt;F.cd.set(e,c);if(c>0)return false;F.cd.set(e,every);return true};
const psSeg=(x,y,F)=>{const dx=F.x1-F.x0,dy=F.y1-F.y0,t=clamp(((x-F.x0)*dx+(y-F.y0)*dy)/(dx*dx+dy*dy||1),0,1);return dist(x,y,F.x0+dx*t,F.y0+dy*t)};
function psUpd(dt){const X=G.fxs;if(!X)return;let F;
 if(F=X.triade){F.t-=dt;if(F.t<=0){triadeGo(F);F.n++;F.t=.28;if(F.n>=3)delete X.triade}}
 if(F=X.ronces){F.t-=dt;for(const e of foes()){const q=dist(e.x,e.y,F.x,F.y)||1,lim=F.r+e.r;if(q>=lim+4)continue;if(!psBig(e)){const k=Math.min(lim-q+2,260*dt+2);if(k>0)knock(e,(e.x-F.x)/q*k,(e.y-F.y)/q*k)}if(psTick(F,e,dt,.5))abHit(e,F.d,'plante',{})}if(F.t<=0)delete X.ronces}
 if(F=X.mur){F.t-=dt;for(const e of foes())if(psSeg(e.x,e.y,F)<e.r+13&&psTick(F,e,dt,.4))abHit(e,F.d,'feu',{fx:'burn'});if(F.t<=0)delete X.mur}
 if(F=X.carap){F.t-=dt;if(F.t<=0){burst(P.x,P.y,'#c8a878',10,90);delete X.carap}}
 if(F=X.contre){F.t-=dt;if(F.t<=0)delete X.contre}
 if(F=X.cycl){F.t-=dt;for(const e of foes()){if(psBig(e))continue;const q=dist(e.x,e.y,P.x,P.y)||1;if(q<F.r+e.r)knock(e,(e.x-P.x)/q*230*dt,(e.y-P.y)/q*230*dt)}for(const b of G.eb){const q=dist(b.x,b.y,P.x,P.y)||1;if(q<F.r&&b.l>0){const s=Math.max(180,Math.hypot(b.vx,b.vy));b.vx=(b.x-P.x)/q*s;b.vy=(b.y-P.y)/q*s;b.home=false}}if(F.t<=0)delete X.cycl}
 if(F=X.brais){F.t-=dt;while(F.t<=0&&F.n>0){F.t+=.13;F.n--;const L=foes(),e=L.length&&Math.random()<.6?pick(L):null,x=clamp(e?e.x+rnd(-26,26):rnd(IX0+30,IX1-30),IX0+12,IX1-12),y=clamp(e?e.y+rnd(-26,26):rnd(IY0+30,IY1-30),IY0+12,IY1-12);F.L.push({x,y,t:.42})}
  for(const q of F.L){q.t-=dt;if(q.t<=0){novaAt(q.x,q.y,36,F.d,'feu',{fx:'burn'});burst(q.x,q.y,'#ff8a2a',12,120);G.azones.push({x:q.x,y:q.y,r:26,t:2.4,tick:0,dmg:F.d*.28,ty:'feu',p:{fx:'burn'},follow:false})}}F.L=F.L.filter(q=>q.t>0);if(F.n<=0&&!F.L.length)delete X.brais}
 if(F=X.gel){F.t-=dt;if(F.t<=0)delete X.gel}if(F=X.permu){F.t-=dt;if(F.t<=0)delete X.permu}
 if(F=X.farce){F.t-=dt;for(const b of G.eb)if(b.l>0){b.l=0;b.imp=1;(G.stars=G.stars||[]).push({x:b.x,y:b.y,vx:b.vx*.25,vy:-60-Math.random()*60,t:1.1,c:pick(['#ffe066','#ff9ee2','#ffffff'])})}G.eb=G.eb.filter(b=>b.l>0);if(F.t<=0)delete X.farce}
 if(G.stars&&G.stars.length){for(const s of G.stars){s.t-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=220*dt}G.stars=G.stars.filter(s=>s.t>0)}
 if(F=X.posses)possUpd(F,dt)}
function possUpd(F,dt){const e=F.e,r=R();F.t-=dt;const L=foes();if(F.t<=0||!L.length||F.rm!==r){delete G.fxs.posses;if(F.rm===r&&!r.cleared){burst(e.x,e.y,'#a77bff',24,170);r.enemies.push(e);e.dead=false;e.hp=.01;killEnemy(e);r.enemies=r.enemies.filter(x=>x!==e)}return}
 let t=null,bd=1e9;for(const q of L){const d=dist(q.x,q.y,e.x,e.y);if(d<bd){bd=d;t=q}}const a=Math.atan2(t.y-e.y,t.x-e.x);e.face=a;if(bd>150){e.x=clamp(e.x+Math.cos(a)*120*dt,IX0+e.r,IX1-e.r);e.y=clamp(e.y+Math.sin(a)*120*dt,IY0+e.r,IY1-e.r);F.mv=true}else F.mv=false;F.a=a;
 F.cd-=dt;if(F.cd<=0&&bd<420){F.cd=.55;const ty=e.t1||'spectre';G.pb.push({x:e.x+Math.cos(a)*14,y:e.y+Math.sin(a)*14,vx:Math.cos(a)*380,vy:Math.sin(a)*380,l:1.2,dmg:F.d,base:F.d,type:ty,pierce:false,home:2,bounce:0,r:7,hit:new Set(),fx:null,col:TD[ty].c,ab:true,own:true});shotSnd(ty,false)}}
{const o=update;update=function(dt){o(dt);if(G.mode!=='play'||!G.team||!G.rooms)return;try{psUpd(dt)}catch(e){logErr('pouvoirs',e)}}}
/* un ennemi figé (Grand gel) ou en bulle (Tir bulle) ne fait plus rien */
{const o=updEnemy;updEnemy=function(r,e,dt){if(e.gelT>0||e.bub>0){if(e.gelT>0)e.gelT-=dt;if(e.bub>0){e.bub-=dt;if(e.bub<=0)burst(e.x,e.y,'#bfe8ff',10,100)}e.flash=Math.max(0,(e.flash||0)-dt);return}return o(r,e,dt)}}
/* coups annulés : carapace et contre */
{const o=hurt;hurt=function(ty,lv,src){const X=G.fxs;if(X&&(X.carap||X.contre)&&!(P.inv>0)&&G.mode==='play'&&!G.god){let F;
  if(F=X.contre){delete X.contre;P.inv=1;const e=src&&src.hp>0?src:nearest(P.x,P.y,700);txt(P.x,P.y-34,'Contre parfait !','#ffd23f');G.shake=.25;atkSnd('thud');burst(P.x,P.y,'#ffd23f',26,220);G.fxr.push({x:P.x,y:P.y,R:8,max:90,l:.35,c:'#ffd23f'});if(e)abHit(e,F.d,'combat',{fx:'stun'},Math.cos(Math.atan2(e.y-P.y,e.x-P.x))*200,Math.sin(Math.atan2(e.y-P.y,e.x-P.x))*200);return}
  if(F=X.carap){F.n--;P.inv=.8;txt(P.x,P.y-34,F.n?'Carapace : 1 coup restant':'La carapace éclate !','#c8a878');burst(P.x,P.y,'#c8a878',14,140);atkSnd('thud');if(F.n<=0){delete X.carap;novaAt(P.x,P.y,125,F.d,'roche',{kb:3});for(let i=0;i<10;i++){const a=i*.628;G.pb.push({x:P.x+Math.cos(a)*16,y:P.y+Math.sin(a)*16,vx:Math.cos(a)*330,vy:Math.sin(a)*330,l:.7,dmg:F.d*.4,base:F.d*.4,type:'roche',pierce:false,home:0,bounce:0,r:7,hit:new Set(),fx:null,col:TD.roche.c,ab:true,own:true})}G.shake=.25}return}}
 return o(ty,lv,src)}}
/* ---- six tirs ---- */
const TIRS_ST={bulle:'T:eau:2',change:'T:normal:3',relais:'T:elec:3',verglas:'T:glace:2',dragon:'T:dragon:3',cam:'T:normal:4'};
Object.assign(TIRX,{
 [TIRS_ST.bulle]:['Tir bulle','Un tir sur 6 enferme l\'ennemi dans une bulle pendant 1,6 s (les boss sont ralentis)',{bubl:1}],
 [TIRS_ST.change]:['Tir changeant','Chacun de tes tirs a un type tiré au hasard, avec son effet',{chgt:1}],
 [TIRS_ST.relais]:['Tir relais','Tes tirs laissent des balises en fin de course : la foudre passe de l\'une à l\'autre',{relay:1}],
 [TIRS_ST.verglas]:['Tir verglas','Tes tirs laissent derrière eux une traînée de glace qui ralentit',{verg:1}],
 [TIRS_ST.dragon]:['Tir du dragon','Tous les 10 tirs, un dragon traverse la salle et tout ce qui s\'y trouve',{drg:1}],
 [TIRS_ST.cam]:['Tir caméléon','Tes tirs prennent le type qui fait le plus mal à leur cible (−25 % de dégâts)',{cam:1}]});
{const o=fire;fire=function(){const tm=PS().tm;if(!(tm.bubl||tm.chgt||tm.relay||tm.verg||tm.drg||tm.cam))return o();const old=new Set(G.pb);o();const nw=G.pb.filter(b=>!old.has(b));if(!nw.length)return;G.stN=(G.stN||0)+1;
 if(tm.chgt)for(const b of nw){const t=pick(TK);b.type=t;b.col=TD[t].c;b.fx=TD[t].onhit==='slow'?'slow':TD[t].onhit==='poison'?'poison':b.fx}
 if(tm.cam)for(const b of nw){b.cam=1;b.dmg*=.75}
 if(tm.bubl&&G.stN%6===0){const b=nw[0];b.bubl=1;b.r=Math.max(b.r,11);b.col='#9fdcff'}
 if(tm.relay)for(const b of nw)b.relay=1;if(tm.verg)for(const b of nw){b.verg=1;b.vx0=b.x;b.vy0=b.y}
 if(tm.relay||tm.verg){G.stTr=G.stTr||new Set();for(const b of nw)G.stTr.add(b)}
 if(tm.drg&&G.stN%10===0){const a=Math.atan2(P.ay,P.ax),b=nw[0],d=(b.crit?b.dmg/2:b.dmg)*3.5;G.pb.push({x:P.x,y:P.y,vx:Math.cos(a)*430,vy:Math.sin(a)*430,l:2.4,l0:2.4,dmg:d,base:d,type:'dragon',pierce:true,ghost:true,home:0,bounce:0,r:20,hit:new Set(),fx:null,col:TD.dragon.c,own:true,ab:true,drg:[]});atkSnd('breath');G.shake=.1}}}
{const o=shotFx;shotFx=function(b,t,w){o(b,t,w);if(b.bubl&&t.hp>0){b.bubl=0;if(w||psBig(t))t.slow=Math.max(t.slow||0,2.5);else{t.bub=1.6;txt(t.x,t.y-t.r-20,'En bulle','#9fdcff')}atkSnd('chime')}}}
{const o=hit;hit=function(t,b,w){if(!b.cam||!(w||t.kind==='mon'))return o(t,b,w);const d=sp(t.id);let bt=b.type,be=effOn(bt,d);for(const k of TK){const e=effOn(k,d);if(e>be){be=e;bt=k}}const s=b.type;b.type=bt;b.col=TD[bt].c;try{o(t,b,w)}finally{b.type=s}}}
function stUpd(dt){for(const b of G.stTr||[]){const live=G.pb.includes(b);if(b.verg&&live&&dist(b.x,b.y,b.vx0,b.vy0)>30){b.vx0=b.x;b.vy0=b.y;const L=G.vgl=G.vgl||[];L.push({x:b.x,y:b.y,l:2.2});if(L.length>70)L.shift()}
  if(live)continue;G.stTr.delete(b);if(b.relay){const L=G.bal=G.bal||[],x=clamp(b.x,IX0+8,IX1-8),y=clamp(b.y,IY0+8,IY1-8);if(!L.some(q=>dist(q.x,q.y,x,y)<34)){L.push({x,y,l:4.5,d:(b.d0||b.dmg)*.4});if(L.length>5)L.shift()}}}
 if(G.vgl&&G.vgl.length){for(const q of G.vgl)q.l-=dt;G.vgl=G.vgl.filter(q=>q.l>0);for(const e of foes())if(!e.fly&&G.vgl.some(q=>dist(q.x,q.y,e.x,e.y)<e.r+12))e.slow=Math.max(e.slow||0,.6)}
 if(G.bal&&G.bal.length){for(const q of G.bal)q.l-=dt;G.bal=G.bal.filter(q=>q.l>0);G.balT=(G.balT||0)-dt;if(G.balT<=0){G.balT=.4;const L=G.bal;for(const e of foes()){let d=0;for(let i=1;i<L.length;i++)if(dist(L[i-1].x,L[i-1].y,L[i].x,L[i].y)<330&&psSeg(e.x,e.y,{x0:L[i-1].x,y0:L[i-1].y,x1:L[i].x,y1:L[i].y})<e.r+8)d=Math.max(d,L[i].d);if(d)abHit(e,d,'elec',{fx:'para',pc:.08})}}}
 for(const b of G.pb)if(b.drg){b.drg.unshift([b.x,b.y]);if(b.drg.length>26)b.drg.length=26}}
{const o=update;update=function(dt){o(dt);if(G.mode==='play'&&G.pb&&G.team&&G.rooms)try{stUpd(dt)}catch(e){logErr('tirsSt',e)}}}
{const o=enter;enter=function(k,d){o(k,d);G.vgl=[];G.bal=[];G.stTr=new Set();G.stars=[]}}
/* ---- dessin, grille de 3 px ---- */
const psP=(x,y,c,w=1,h=1)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,w*3,h*3)};
function psLine(x0,y0,x1,y1,f){const n=Math.max(1,Math.floor(dist(x0,y0,x1,y1)/6));for(let i=0;i<=n;i++)f(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,i)}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);const X=G.fxs||{};let F;ctx.save();
 for(const q of G.vgl||[]){ctx.globalAlpha=Math.min(.7,q.l*.6);tnDisc(q.x,q.y+4,10,'#bfe8ff');psP(q.x-4,q.y,'#ffffff')}ctx.globalAlpha=1;
 if(F=X.ronces){const k=Math.min(1,(F.d0-F.t)/.25,F.t/.3),n=58;for(let i=0;i<n;i++){const a=i/n*6.283,w=Math.sin(i*2.7)*5,x=F.x+Math.cos(a)*(F.r*k+w),y=F.y+Math.sin(a)*(F.r*k+w);psP(x-3,y-3,'#1e4a26',3,3);psP(x-3,y-3,i%3?'#3f8f4a':'#6ac05a',2,2);if(i%2)psP(x+Math.cos(a)*7,y+Math.sin(a)*7,'#e8f0c0');if(i%7===0)psP(x,y-6,'#ff7ab0',1,1)}}
 if(F=X.mur)psLine(F.x0,F.y0,F.x1,F.y1,(x,y,i)=>{const h=2+Math.round((Math.sin(t*13+i*1.7)*.5+.5)*3),k=Math.min(1,F.t/.4,(F.d0-F.t)/.2);ctx.globalAlpha=k;psP(x-3,y-h*3,'#e8501a',2,h+1);psP(x-3,y-h*2,'#ffb030',1,h);psP(x-3,y,'#fff0b0');ctx.globalAlpha=1});
 ctx.restore()}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{psDraw(t)}catch(e){logErr('pouvoirsD',e)}}}
function psDraw(t){const X=G.fxs||{};let F;ctx.save();
 if(F=X.posses){const e=F.e;ctx.globalAlpha=.35;ctx.fillStyle='#a77bff';ctx.beginPath();ctx.ellipse(e.x,e.y+e.r*.8,e.r*1.2,e.r*.45,0,0,7);ctx.fill();ctx.globalAlpha=.92;drawMon(ctx,sp(e.id),e.x,e.y+4,e.r/14*SPR_K,{lx:Math.cos(F.a||0),ly:Math.sin(F.a||0),walk:F.mv});for(let k=0;k<7;k++){const v=(t*.9+k/7)%1,a=k*2.4;ctx.globalAlpha=1-v;psP(e.x+Math.cos(a)*(e.r+4),e.y+e.r-v*50,k%2?'#d8b8ff':'#8a5ae0')}ctx.globalAlpha=1;ctx.fillStyle='#120d1a';ctx.fillRect(e.x-18,e.y-e.r-22,36,6);ctx.fillStyle='#a77bff';ctx.fillRect(e.x-17,e.y-e.r-21,34*Math.max(0,F.t/F.d0),4)}
 if(F=X.cycl){const k=Math.min(1,F.t/.4,(F.d0-F.t)/.25);for(let j=0;j<3;j++)for(let i=0;i<24;i++){const a=i/24*6.283+t*(4-j*.8),q=(F.r-j*22)*k;ctx.globalAlpha=(1-j*.2)*((i%4)/4+.25);psP(P.x+Math.cos(a)*q-3,P.y+Math.sin(a)*q*.86-3,j===1?'#7af0ff':'#e8f8ff',3,2)}ctx.globalAlpha=1}
 if(F=X.carap)for(let i=0;i<8;i++){const a=i*.785+t*.8,on=i<F.n*4;if(!on)continue;const x=P.x+Math.cos(a)*27,y=P.y-4+Math.sin(a)*24;psP(x-6,y-6,'#2a1f16',4,4);psP(x-3,y-3,'#8a6a48',3,3);psP(x-3,y-3,'#c8a878',2,1)}
 if(F=X.contre){const k=F.t/F.d0;ctx.globalAlpha=.5+.5*k;for(let i=0;i<20;i++){const a=i*.314;psP(P.x-3+Math.cos(a)*(22+k*14),P.y-6+Math.sin(a)*(22+k*14),i%2?'#ffd23f':'#ffffff',2,2)}ctx.globalAlpha=1}
 if(F=X.brais)for(const q of F.L){const u=q.t/.42;ctx.globalAlpha=.35;tnDisc(q.x,q.y+3,10*(1-u)+3,'#000000');ctx.globalAlpha=1;tnDisc(q.x+u*40,q.y-u*150,6,'#ff6a1a');tnDisc(q.x+u*40,q.y-u*150,3,'#ffe28a')}
 if(F=X.gel){ctx.globalAlpha=.35*(F.t/F.d0);ctx.fillStyle='#d8f4ff';ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.globalAlpha=1}
 if(F=X.permu){ctx.globalAlpha=F.t/F.d0;psLine(F.x0,F.y0,F.x1,F.y1,(x,y,i)=>psP(x,y+Math.sin(i*.8+t*20)*6,i%2?'#ff8ae0':'#c49bff'));ctx.globalAlpha=1}
 if(F=X.farce){ctx.globalAlpha=Math.min(1,F.t);for(let i=0;i<10;i++){const a=i*.628+t*2,q=34+Math.sin(t*3+i)*5;psP(P.x+Math.cos(a)*q,P.y-4+Math.sin(a)*q,i%2?'#ffe066':'#ff9ee2',i%3?1:2,i%3?1:2)}ctx.globalAlpha=1}
 for(const s of G.stars||[]){ctx.globalAlpha=Math.min(1,s.t*2);psP(s.x-3,s.y,s.c,3,1);psP(s.x,s.y-3,s.c,1,3);ctx.globalAlpha=1}
 for(const e of R().enemies){if(e.gelT>0){ctx.globalAlpha=.55;const q=Math.round((e.r+5)/3);for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(Math.abs(i)+Math.abs(j)<q*1.45&&((i*3+j*5)%4))psP(e.x+i*3,e.y-4+j*3,(i+j)%5?'#9be7ff':'#ffffff');ctx.globalAlpha=1}if(e.bub>0){const q=e.r+9;ctx.globalAlpha=.28;ctx.fillStyle='#9fdcff';ctx.beginPath();ctx.arc(e.x,e.y-4,q,0,7);ctx.fill();ctx.globalAlpha=.95;for(let i=0;i<22;i++){const a=i*.2856;psP(e.x+Math.cos(a)*q,e.y-4+Math.sin(a)*q,i>13&&i<18?'#ffffff':'#7cc8f0')}ctx.globalAlpha=1}}
 const L=G.bal||[];for(let i=0;i<L.length;i++){const q=L[i];ctx.globalAlpha=Math.min(1,q.l);if(i&&dist(L[i-1].x,L[i-1].y,q.x,q.y)<330)psLine(L[i-1].x,L[i-1].y,q.x,q.y,(x,y,k)=>psP(x+Math.sin(t*30+k*3)*4,y+Math.cos(t*27+k*5)*4,k%3?'#ffe066':'#ffffff'));psP(q.x-6,q.y-6,'#1a1620',4,4);psP(q.x-3,q.y-3,'#ffd23f',2,2);psP(q.x-3,q.y-12,Math.sin(t*20+i)>0?'#ffffff':'#ffe066',2,1);ctx.globalAlpha=1}
 ctx.restore()}
/* le dragon : une tête cornue et un long corps qui ondule */
{const o=drawPShot;drawPShot=function(b,t){if(!b.drg)return o(b,t);const a=Math.atan2(b.vy,b.vx),L=b.drg;ctx.save();for(let i=L.length-1;i>0;i-=2){const[x,y]=L[i],w=Math.sin(t*14-i*.5)*7,k=1-i/30,nx=-Math.sin(a)*w,ny=Math.cos(a)*w;tnDisc(x+nx,y+ny,4+k*9,'#1c1440');tnDisc(x+nx,y+ny,2+k*7,i%4?'#6f5cff':'#8f80ff');psP(x+nx-3,y+ny-(6+k*8),'#ffd23f',2,1)}
 tnDisc(b.x,b.y,18,'#1c1440');tnDisc(b.x,b.y,15,'#7f6cff');const c=Math.cos(a),s=Math.sin(a);tnDisc(b.x+c*12,b.y+s*12,11,'#1c1440');tnDisc(b.x+c*12,b.y+s*12,8,'#a498ff');for(const d of[-1,1]){psP(b.x-c*12-s*d*14-3,b.y-s*12+c*d*14-3,'#ffe9a0',3,2);psP(b.x+c*4-s*d*8-3,b.y+s*4+c*d*8-3,'#fff2a0',2,2)}ctx.restore()}}
/* ---- icônes ---- */
const PSIC={
 triade:['....55...','...5555..','....55...','.11...33.','1111.3333','111..3333','.11...33.'],ronces:['..5.5.5..','.5555555.','5.55555.5','555...555','.55...55.','555...555','5.55555.5','.5555555.','..5.5.5..'],
 mur:['.1..1..1.','.1.11..11','11.11.111','121121121','121121121','122122122','222222222'],carap:['...444...','.4444444.','446444644','444444444','464444464','.4446444.','...444...'],
 posses:['..777....','.77777...','.7w7w7...','.77777.77','.7777777.','..77777..','...7.7...'],contre:['....8....','.8..8..8.','..88888..','..8www8..','888www888','..8www8..','..88888..','.8..8..8.','....8....'],
 cycl:['.9999999.','9.....999','9.9999..9','9.9ww9..9','9.99.99.9','99.....9.','.9999999.'],brais:['.1....1..','.21...21.','....1....','1...21..1','21.....21','...1.....','222222222'],
 gel:['....9....','.9..9..9.','..9.9.9..','...999...','999999999','...999...','..9.9.9..','.9..9..9.','....9....'],permu:['.pp......','p.......7','p.pp...77','pppp.7777','.pp...77.','......7..'],farce:['....y....','....y....','yyyyyyyyy','.yyyyyyy.','..yyyyy..','.yyy.yyy.','.y.....y.']};
const PSC={1:'#ff6a24',2:'#ffd060',3:'#4fa3ff',4:'#a8885c',5:'#5cc45a',6:'#5a4630',7:'#a77bff',8:'#ff8a4a',9:'#9be7ff',w:'#ffffff',p:'#ff7ad8',y:'#ffe066'};
for(const[k,id]of[...Object.entries(CTS),['cycl',IRIS.petaix],['brais',IRIS.oumoark],['gel',IRIS.quazuix],['permu',IRIS.lupior],['farce',IRIS.croo]])ABSP[id]=()=>{const R0=PSIC[k],g=IX,h=R0.length,w=R0[0].length,u=3;g.save();const at=(i,j)=>R0[j]&&R0[j][i]&&R0[j][i]!=='.';for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const x=(i-w/2)*u,y=(j-h/2)*u;if(at(i,j)){g.fillStyle=PSC[R0[j][i]];g.fillRect(x,y,u+.2,u+.2)}else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)){g.fillStyle='#140f1c';g.fillRect(x,y,u+.2,u+.2)}}g.restore()};
