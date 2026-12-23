/* Capture Donjon — jeu/croo.js */
/* ================= quête de Croo, le fabuleux (étape 1) : le cache-cache =================
   · Actif si les quatre légendaires sont capturés dans la sauvegarde au début de la partie. Rien ne l'explique au joueur.
   · G.croo={on,plan:[{f,k,st}],stars,out} (sauvegardé) : quatre cachettes, une par paire de couches (1-2, 3-4, 5-6, 7-8) ;
     l'ordre, la couche et la salle sont tirés au hasard, d'avance (recharger ne change rien).
   · Dans la bonne salle : un petit rire en entrant, et un détail rose. 'orage' une torche · 'feu' une braise dans un feu de
     camp · 'glace' un reflet dans une flaque · 'esprit' l'ombre de la créature.
   · Une Baie Boum qui explose tout près, salle vidée, lance son défi (marcher dessus ne fait rien, rien ne le dit) (G.crooC, ~20 s) : obstacles retirés le temps du jeu, portes fermées par des
     étoiles, ni tirs ni capacités. Aucun PV en jeu.
   · Une seule erreur, un défi quitté en route ou une couche quittée sans l'avoir trouvé : il disparaît pour la partie. */
const CROO_ID=151,CROO_K=['orage','feu','glace','esprit'],CROO_LEG=[144,145,146,150],CROOP=3;
const crooReady=()=>CROO_LEG.every(id=>Store.caught[id]);
const crooOn=()=>!!(G&&G.croo&&G.croo.on&&!G.croo.out);
function crooPlan(){const ks=[...CROO_K].sort(()=>Math.random()-.5);return{on:true,out:false,stars:0,plan:ks.map((k,i)=>({k,f:i*2+ri(1,2),st:'hid'}))}}
function crooHide(){if(!crooOn()||!G.rooms)return;const e=G.croo.plan.find(e=>e.f===G.floor&&e.st==='hid');if(!e||Object.values(G.rooms).some(r=>r.croo))return;
 const cs=Object.values(G.rooms).filter(r=>r.type==='combat'&&!r.casc),l=cs.filter(r=>!r.sz);const r=pick(l.length?l:cs);if(r)r.croo={k:e.k,st:'hid',q:Math.random()}}
{const o=genFloor;genFloor=function(){const x=o.apply(this,arguments);crooHide();return x}}
{const o=nextFloor;nextFloor=function(){if(crooOn()&&!G.test&&G.croo.plan.some(e=>e.f===G.floor&&e.st==='hid'))G.croo.out=true;o()}}
/* ---- sauvegarde ---- */
{const o=newGame;newGame=function(id,snap){o(id,snap);G.crooC=null;
 if(!snap){G.croo=crooReady()?crooPlan():null;crooHide();return}
 G.croo=snap.croo?JSON.parse(JSON.stringify(snap.croo)):null;
 for(const r of Object.values(G.rooms||{}))if(r.croo){const c=r.croo;if(!CROO_K.includes(c.k)){delete r.croo;continue}if(c.st==='play'){crooRestore(r);c.st='fail';if(G.croo)G.croo.out=true}}
 crooHide()}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.croo=G.croo?JSON.parse(JSON.stringify(G.croo)):null;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object'){const c=x.croo;r.croo=c&&Array.isArray(c.plan)&&c.plan.length===4&&c.plan.every(e=>e&&CROO_K.includes(e.k)&&Number.isInteger(e.f)&&e.f>=1&&e.f<=8)?{on:true,out:!!c.out,stars:c.plan.filter(e=>e.st==='done').length,plan:c.plan.map(e=>({k:e.k,f:e.f,st:e.st==='done'?'done':'hid'}))}:null}return r}}
/* ---- son rire, et sa langue tirée ---- */
function crooLaugh(v){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const t=a.currentTime+.01,d=SND.fx||SND.master;[1175,1397,1175,1480,1245,1568].forEach((f,i)=>tone(t+i*.085+(i>2?.05:0),f,.075,'triangle',v||.05,d))}
function crooRasp(){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const t=a.currentTime+.01,d=SND.fx||SND.master;for(let i=0;i<14;i++)tone(t+i*.035,i%2?150:118,.04,'sawtooth',.05,d);tone(t+.55,392,.12,'triangle',.05,d);tone(t+.68,311,.22,'triangle',.05,d)}
/* ---- la cachette ---- */
const inRoomPt=(x,y)=>[clamp(x,IX0+24,IX1-24),clamp(y,IY0+24,IY1-24)];
function crooPlace(r){const c=r.croo,free=(x,y)=>{const i=Math.floor((y-IY0)/TS)*COLS+Math.floor((x-IX0)/TS);return r.grid[i]===0&&(!r.reach||r.reach[i])};
 if(c.k==='esprit'||(c.x!=null&&free(...inRoomPt(c.x,c.y))))return;c.x=null;
 if(c.k==='orage'){const l=torchSpots().filter(([x,y,d])=>!(d===0&&x<CX)/* cachée par l'inventaire */&&free(...inRoomPt(x,y)));if(l.length){const s=l[Math.floor((c.q||0)*l.length)%l.length];c.x=s[0];c.y=s[1];c.side=s[2]}else{const s=torchSpots()[1];c.x=s[0];c.y=s[1];c.side=s[2];const[px,py]=inRoomPt(c.x,c.y);/* on ouvre un passage de la torche vers le centre, jusqu'à rejoindre le reste de la salle */let cc=Math.floor((px-IX0)/TS),ww=Math.floor((py-IY0)/TS);const mc=(COLS-1)/2,mr=(ROWS-1)/2;for(let n=0;n<COLS+ROWS;n++){const i=ww*COLS+cc;r.grid[i]=0;connected(r);if(r.reach[i])break;if(ww!==mr)ww+=Math.sign(mr-ww);else if(cc!==mc)cc+=Math.sign(mc-cc);else break}}return}
 const ok=(x,y)=>[[IX0,CY],[IX1,CY],[CX,IY0],[CX,IY1]].every(([a,b])=>dist(x,y,a,b)>130)&&dist(x,y,CX,CY)>90&&!(r.fires||[]).some(f=>dist(f.x,f.y,x,y)<70)&&!(r.grass&&r.grass.includes&&r.grass.includes(Math.floor((y-IY0)/TS)*COLS+Math.floor((x-IX0)/TS)));[c.x,c.y]=freeCell(r,ok)}
function crooRoomUpd(r,dt){const c=r.croo;if(!c||c.st!=='hid'||!crooOn()||!r.init||!r.grid)return;crooPlace(r);
 G.crooT=(G.crooT||0)+dt;if(!G.crooL&&G.crooT>.8){G.crooL=1;crooLaugh(.045);txt(CX+rnd(-120,120),IY0+40,'hi hi hi…','#ff9ee2')}
 if(c.k==='esprit'){const S=G.crooS;if(!S){G.crooS={x:P.x,y:P.y+14};return}const d=dist(P.x,P.y+14,S.x,S.y),far=46;if(d>far){const k=(d-far)/d;S.x+=(P.x-S.x)*k;S.y+=(P.y+14-S.y)*k}}}
/* seule une Baie Boum le débusque : explosion à moins de CROO_BOOM px, salle vidée */
const CROO_BOOM=78;
{const o=explode;explode=function(r,x,y){o(r,x,y);const c=r.croo;if(!c||c.st!=='hid'||!crooOn()||!r.cleared||r.wild||r!==R()||G.mode!=='play')return;const S=G.crooS;if(c.k==='esprit'?!S:c.x==null)return;const[hx,hy]=c.k==='esprit'?[S.x,S.y]:inRoomPt(c.x,c.y);if(dist(x,y,hx,hy)<CROO_BOOM)crooStart(r,c.k==='esprit'?S.x:c.x,c.k==='esprit'?S.y:c.y)}}
/* pas de bombe pendant un défi */
{const o=placeBomb;placeBomb=function(){if(!G.crooC)o()}}
{const o=enter;enter=function(k,d){o(k,d);G.crooL=0;G.crooT=0;G.crooS=null;if(G.crooC&&G.crooC.r!==R())G.crooC=null}}
/* ---- le défi ---- */
const CROO_SAY={orage:'Esquive mes éclairs jusqu\'au bout !',feu:'Allume tous mes feux avant que ma flamme s\'éteigne !',glace:'Attrape-moi 4 fois ! Attention, ça glisse…',esprit:'Suis bien celui qui a l\'étoile, puis touche-le !'};
function crooRestore(r){const c=r.croo;if(c.g){r.grid=c.g;delete c.g;connected(r)}if(c.fi){r.fires=c.fi;delete c.fi}if(c.gr){r.grass=c.gr;delete c.gr}}
function crooStart(r,x,y){const c=r.croo;c.g=[...r.grid];c.fi=r.fires||null;r.fires=null;c.gr=r.grass||null;r.grass=null;for(let i=0;i<r.grid.length;i++)if(r.grid[i])burst(IX0+(i%COLS+.5)*TS,IY0+((i/COLS|0)+.5)*TS,'#ff9ee2',4,70);r.grid=new Array(COLS*ROWS).fill(0);c.st='play';
 const[ix,iy]=inRoomPt(x,y);G.crooC={r,k:c.k,ph:'in',t:0,x:ix,y:iy-10,x0:ix,y0:iy,say:'Trouvé !'};G.crooS=null;G.pbombs=[];G.pb=[];G.eb=[];G.haz=[];G.strikes=[];G.noFire=true;P.dash=null;
 burst(ix,iy,'#ff7ad8',34,230);burst(ix,iy,'#ffffff',18,160);crooLaugh(.09);atkSnd('chime');G.shake=.15;saveRun()}
function crooEnd(C,win){C.ph=win?'win':'lose';C.t=0;const e=G.croo&&G.croo.plan.find(e=>e.k===C.k&&e.st==='hid');C.r.croo.st=win?'done':'fail';C.ex=C.x;C.ey=C.y;
 if(win){if(e)e.st='done';if(G.croo)G.croo.stars=G.croo.plan.filter(e=>e.st==='done').length;C.say=['Encore !','Pas mal !','Oh, tu es fort !','Tu m\'as eu !'][clamp((G.croo?G.croo.stars:1)-1,0,3)];crooLaugh(.09);try{jingle('capture')}catch(_){}burst(P.x,P.y,'#ff7ad8',30,220)}
 else{if(G.croo)G.croo.out=true;C.say={feu:'Pfiou, ta flamme s\'est éteinte !',orage:'Touché par l\'éclair !',glace:'Trop lent, le temps est écoulé !',esprit:C.pick>8?'Trop tard, tu n\'as pas choisi !':'Raté, ce n\'était pas moi !'}[C.k]||'Nananère !';crooRasp();G.shake=.2;burst(P.x,P.y,'#8a7da0',18,120)}
 crooRestore(C.r);[P.x,P.y]=snapWalk(C.r,P.x,P.y);saveRun()}
const crooSpd=()=>mst(act()).spd;
function crooUpd(dt){const C=G.crooC,r=R();if(!C||C.r!==r)return;C.t+=dt;
 if(C.ph==='win'||C.ph==='lose'){if(C.ph==='win'){C.x+=(clamp(P.x,IX0+60,IX1-60)-C.x)*Math.min(1,dt*4);C.y+=(Math.max(IY0+70,P.y-74)-C.y)*Math.min(1,dt*4)}if(C.t>(C.ph==='win'?3.6:3.2)){burst(C.x,C.y,'#ff7ad8',24,180);atkSnd('blip');G.crooC=null;G.noFire=false;saveRun()}return}
 P.x=clamp(P.x,IX0+P.r,IX1-P.r);P.y=clamp(P.y,IY0+P.r,IY1-P.r);G.noFire=true;P.dash=null;if(C.sayT>0&&(C.sayT-=dt)<=0)C.say=null;
 if(C.ph==='in'){if(C.t>1.1&&!C.s1){C.s1=1;C.say=CROO_SAY[C.k];CROO_INIT[C.k](C)}if(C.t>3.7){C.ph='go';C.t=0;C.say=null;C.px=P.x;C.py=P.y;atkSnd('ring')}else if(C.t>1.1&&C.hx!=null){C.x+=(C.hx-C.x)*Math.min(1,dt*5);C.y+=(C.hy-C.y)*Math.min(1,dt*5)}return}
 CROO_GO[C.k](C,dt)}
{const o=update;update=function(dt){o(dt);if(!G.team||G.mode!=='play'||!G.rooms)return;try{if(G.crooC)crooUpd(dt);else crooRoomUpd(R(),dt)}catch(e){logErr('croo',e)}}}
{const o=useAbility;useAbility=function(i){const C=G.crooC;if(C&&C.ph!=='win'&&C.ph!=='lose')return;o(i)}}
{const o=onIce;onIce=function(x,y){const C=G.crooC;return(C&&C.k==='glace'&&C.ph==='go')||o(x,y)}}
const CROO_INIT={
 orage(C){C.hx=CX;C.hy=IY0+34;C.b=[];C.n=.3},
 feu(C){const pts=[[IX0+66,IY0+62],[IX1-66,IY1-62],[IX1-66,IY0+62],[IX0+66,IY1-62],[CX,IY0+62],[CX,IY1-62]].map(([x,y])=>({x,y}));const ks=Math.random()<.5?[0,1,2,3]:[1,0,3,2];C.br=[pts[ks[0]],pts[ks[1]],pts[4],pts[ks[2]],pts[ks[3]],pts[5],pts[ks[0]]].map(p=>({...p}));/* le premier est rallumé à la fin */if(dist(P.x,P.y,C.br[0].x,C.br[0].y)<120)C.br.shift();C.i=0;C.puffs=[];C.n=1;C.hx=CX;C.hy=CY;crooLeg(C)},
 glace(C){C.hx=clamp(2*CX-P.x,IX0+80,IX1-80);C.hy=clamp(2*CY-P.y,IY0+70,IY1-60);C.hit=0;C.run=0;C.diz=.6;C.vx=C.vy=0},
 esprit(C){C.hx=CX;C.hy=CY-70;C.round=0;crooDeal(C)}};
/* feu : le temps de la flamme dépend de la distance et de la vitesse de la créature */
function crooLeg(C){const b=C.br[C.i];C.T=dist(P.x,P.y,b.x,b.y)/crooSpd()*2.4+1.7;C.L=1}
/* esprit : les copies se placent en rond, le vrai fait un clin d'œil, puis tout se mélange */
function crooDeal(C){const n=5+C.round;C.cs=Array.from({length:n},(_,i)=>({s:i}));C.real=ri(0,n-1);C.sw=null;C.left=7+C.round*3;C.w=1.5;C.pick=0;C.n0=C.left}
const crooSlot=(C,s)=>{const a=-Math.PI/2+s/C.cs.length*Math.PI*2;return[CX+Math.cos(a)*200,CY+4+Math.sin(a)*118]};
const CROO_GO={
 orage(C,dt){C.x=CX+Math.sin(C.t*1.3)*190;C.y=IY0+30+Math.sin(C.t*3)*5;const T=18,k=C.t/T;C.n-=dt;if(C.n<=0&&C.t<T-.6){C.n=.58-.3*k;const aim=Math.random()<.5;C.b.push({x:clamp(aim?P.x+rnd(-18,18):rnd(IX0,IX1),IX0+20,IX1-20),y:clamp(aim?P.y+rnd(-18,18):rnd(IY0,IY1),IY0+20,IY1-20),t:0,d:(.98-.2*k)*clamp(235/crooSpd(),.85,1.3),r:36})}
  for(const b of C.b){b.t+=dt;if(!b.hit&&b.t>=b.d){b.hit=1;atkSnd('zap',b.x,b.y);burst(b.x,b.y,'#ff9ee2',8,120);G.shake=Math.max(G.shake||0,.06);if(dist(P.x,P.y,b.x,b.y)<b.r+P.r*.35){crooEnd(C,false);return}}}C.b=C.b.filter(b=>b.t<b.d+.22);if(C.t>=T)crooEnd(C,true)},
 feu(C,dt){C.x=CX+Math.sin(C.t*.9)*120;C.y=CY+Math.cos(C.t*1.4)*50;/* la flamme ne baisse qu'à partir du premier pas */if(!C.mv){if(dist(P.x,P.y,C.px,C.py)<5)return;C.mv=1;crooLeg(C)}C.L-=dt/C.T;C.pi=Math.max(0,(C.pi||0)-dt);
  /* souffle annoncé : il gonfle les joues et vise (la direction ne change plus), puis souffle ; jamais à bout portant */
  C.n-=dt;if(C.aim==null&&C.n<=.55){if(dist(P.x,P.y,C.x,C.y)<170)C.n=.6;else C.aim=Math.atan2(P.y-C.y,P.x-C.x)+rnd(-.2,.2)}
  if(C.aim!=null&&C.n<=0){C.n=1.7;const a=C.aim;C.aim=null;C.puffs.push({x:C.x,y:C.y,vx:Math.cos(a)*165,vy:Math.sin(a)*165,l:3.4});atkSnd('souffle',C.x,C.y,.3)}
  for(const q of C.puffs){q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(!C.pi&&dist(q.x,q.y,P.x,P.y)<P.r+13){q.l=0;C.L-=.2;C.pi=1.5;/* un seul souffle à la fois */txt(P.x,P.y-44,'Pfff !','#e8f4ff');burst(P.x,P.y-20,'#e8e8f8',10,110);atkSnd('wind')}}C.puffs=C.puffs.filter(q=>q.l>0&&q.x>IX0&&q.x<IX1&&q.y>IY0&&q.y<IY1);
  if(C.L<=0){burst(P.x,P.y-24,'#8a8a9a',14,80);crooEnd(C,false);return}const b=C.br[C.i];if(dist(P.x,P.y,b.x,b.y)<30){b.lit=1;burst(b.x,b.y-10,'#ff7ad8',20,170);atkSnd('chime',b.x,b.y);C.i++;if(C.i>=C.br.length)crooEnd(C,true);else{crooLeg(C);/* le tout premier s'est éteint : il faut y retourner */const q=C.br[C.i],f=C.br.find((z,j)=>j<C.i&&z.lit&&z.x===q.x&&z.y===q.y);if(f){f.lit=0;C.say='Oh, le premier s\'est éteint !';C.sayT=2.2;atkSnd('wind');burst(q.x,q.y-12,'#8a8a9a',16,90)}}}},
 glace(C,dt){const T=22,S=crooSpd();C.left=T-C.t;if(C.left<=0){crooEnd(C,false);return}
  if(C.diz>0){C.diz-=dt;C.vx*=.9;C.vy*=.9;if(C.diz<=0)C.run=rnd(1.9,2.7)}else{C.run-=dt;if(C.run<=0)C.diz=.65;C.tg=(C.tg||0)-dt;if(C.tg<=0){C.tg=.35;let best=-1;for(let k=0;k<12;k++){const a=k/12*6.283,x=C.x+Math.cos(a)*130,y=C.y+Math.sin(a)*130;if(x<IX0+36||x>IX1-36||y<IY0+44||y>IY1-30)continue;const q=dist(x,y,P.x,P.y)-dist(x,y,CX,CY)*.25+rnd(0,50);if(q>best){best=q;C.ta=a}}}
   const v=S*(1.12+.13*C.hit);/* plus rapide que toi : le coincer, ou profiter d'un étourdissement */C.vx+=(Math.cos(C.ta||0)*v-C.vx)*Math.min(1,dt*5);C.vy+=(Math.sin(C.ta||0)*v-C.vy)*Math.min(1,dt*5)}
  /* bond d'esquive quand on l'approche (sauf étourdi) */
  C.hop=(C.hop||0)-dt;if(C.diz<=0&&C.hop<=0&&dist(P.x,P.y,C.x,C.y)<100){C.hop=1.5-.12*C.hit;const a0=Math.atan2(C.y-P.y,C.x-P.x);let ba=a0,bs=-1e9;for(const q of[-1.35,-.7,0,.7,1.35,2.6,-2.6]){const a=a0+q,x=C.x+Math.cos(a)*200,y=C.y+Math.sin(a)*200,out=Math.max(0,IX0+36-x,x-IX1+36)+Math.max(0,IY0+44-y,y-IY1+30),v=-out*1.6-Math.abs(q)*22+rnd(0,40);if(v>bs){bs=v;ba=a}}C.ta=ba;C.tg=.45;C.vx=Math.cos(ba)*S*2.3;C.vy=Math.sin(ba)*S*2.3;C.safe=Math.max(C.safe||0,.22);atkSnd('whoosh',C.x,C.y);burst(C.x,C.y,'#ffd0f0',6,80)}
  C.x=clamp(C.x+C.vx*dt,IX0+30,IX1-30);C.y=clamp(C.y+C.vy*dt,IY0+36,IY1-24);C.safe=Math.max(0,(C.safe||0)-dt);
  if(!C.safe&&dist(P.x,P.y,C.x,C.y)<P.r+20){C.hit++;burst(C.x,C.y,'#ff7ad8',22,190);atkSnd('chime',C.x,C.y);if(C.hit>=4){crooEnd(C,true);return}crooLaugh(.07);txt(C.x,C.y-34,['Hi !','Oups !','Aïe aïe !'][C.hit-1],'#ff9ee2');const a=Math.atan2(CY-P.y,CX-P.x);burst(C.x,C.y,'#ffffff',8,90);C.x=clamp(P.x+Math.cos(a)*270,IX0+60,IX1-60);C.y=clamp(P.y+Math.sin(a)*170,IY0+60,IY1-50);C.vx=C.vy=0;C.safe=.6;C.diz=0;C.run=rnd(1.8,2.6)}},
 esprit(C,dt){C.hide=1;if(C.w>0){C.w-=dt;return}
  if(C.left>0||C.sw){if(!C.sw){const n=C.cs.length,a=ri(0,n-1);let b=ri(0,n-2);if(b>=a)b++;/* le vrai bouge souvent */const A=Math.random()<.45?C.real:a,B=A===b?a:b;C.sw={a:A,b:B===A?(A+1)%n:B,t:0,d:.62-.24*(1-C.left/C.n0)-.05*C.round};C.left--;atkSnd('whoosh')}
   C.sw.t+=dt;if(C.sw.t>=C.sw.d){const q=C.cs[C.sw.a].s;C.cs[C.sw.a].s=C.cs[C.sw.b].s;C.cs[C.sw.b].s=q;C.sw=null}return}
  if(!C.pick)C.on=C.cs.map(c=>dist(P.x,P.y,...crooSlot(C,c.s))<=P.r+20);/* une copie déjà sous la créature ne compte pas comme un choix : il faut s'en écarter d'abord */
  C.pick+=dt;if(C.pick>8){crooEnd(C,false);return}for(let i=0;i<C.cs.length;i++){const[x,y]=crooSlot(C,C.cs[i].s);if(dist(P.x,P.y,x,y)>P.r+20){C.on[i]=false;continue}if(C.on[i])continue;C.x=x;C.y=y;C.hide=0;if(i!==C.real){const[a,b]=crooSlot(C,C.cs[C.real].s);burst(x,y,'#c49bff',20,150);C.x=a;C.y=b;crooEnd(C,false);return}if(C.round===0){C.round=1;crooLaugh(.08);atkSnd('chime');burst(x,y,'#ff7ad8',22,180);crooDeal(C);P.x=CX;P.y=CY+6;return}crooEnd(C,true);return}}};
/* ================= dessin ================= */
const crq=v=>Math.round(v/CROOP)*CROOP;
function crooStar(x,y,s,c){const p=CROOP;x=crq(x);y=crq(y);ctx.fillStyle=c;ctx.fillRect(x-p*s,y,p*(2*s+1),p);ctx.fillRect(x,y-p*s,p,p*(2*s+1));if(s>1)ctx.fillRect(x-p,y-p,p*3,p*3)}
function drawCroo(x,y,s,o){drawMon(ctx,sp(CROO_ID),x,y,s*SPR_K,{dir:'front',noAura:true,...o})}
function crooPinkFlame(x,y,t,k){const p=CROOP,h=5+Math.floor(t*9)%3;for(let j=0;j<h;j++){const w=Math.max(0,Math.round((1-j/h)*2-.2));ctx.fillStyle=j<1?'#ffffff':j<h*.5?'#ffb8ea':'#ff5ac8';ctx.fillRect(crq(x)-w*p,crq(y)-j*p,(2*w+1)*p*(k||1),p)}}
function drawCrooHide(r,t){const c=r.croo;if(!c||c.st!=='hid'||!crooOn())return;
 if(c.k==='esprit'){const S=G.crooS;if(!S)return;const g=.75+.2*Math.sin(t*4);ctx.fillStyle=`rgba(255,90,200,${.6*g})`;ctx.beginPath();ctx.ellipse(S.x,S.y,15,6,0,0,7);ctx.fill();ctx.fillStyle='#ffd0f0';for(const s of[-6,3])ctx.fillRect(crq(S.x)+s,crq(S.y)-3,3,3);return}
 if(c.x==null)return;
 if(c.k==='orage'){const on=Math.sin(t*3.1)+Math.sin(t*7.7)>-.7,left=c.side===1,x=c.x+(left?(c.x<CX?7:-7):0),y=c.y-9;if(!on)return;const g=ctx.createRadialGradient(x,y-8,2,x,y-8,46);g.addColorStop(0,'rgba(255,110,210,.5)');g.addColorStop(1,'rgba(255,110,210,0)');ctx.fillStyle=g;ctx.fillRect(x-46,y-54,92,92);crooPinkFlame(x,y,t);if(Math.sin(t*19)>.75){const a=t*37%6.28;ctx.fillStyle='#ffe0f8';for(let k=1;k<4;k++)ctx.fillRect(crq(x+Math.cos(a+(k%2)*.5)*k*7),crq(y-8+Math.sin(a+(k%2)*.5)*k*7),3,3)}return}
 if(c.k==='feu'){drawFires({fires:[{x:c.x,y:c.y,hp:4,lit:true}]},t);const g=.55+.45*Math.sin(t*3.4);ctx.globalAlpha=g;crooStar(c.x+9,c.y+9,1,'#ff5ac8');ctx.fillStyle='#ffe0f8';ctx.fillRect(crq(c.x+9),crq(c.y+9),3,3);ctx.globalAlpha=1;const u=(t*.45)%1;ctx.globalAlpha=1-u;ctx.fillStyle='#ff7ad8';ctx.fillRect(crq(c.x+6+Math.sin(t*3)*6),crq(c.y-u*44),3,3);ctx.globalAlpha=1;return}
 const p=CROOP;for(let j=-4;j<=4;j++)for(let i=-9;i<=9;i++){const d=Math.hypot(i/9.4,j/4.4)+.12*Math.sin(i*1.7+j*2.3);if(d>1)continue;ctx.fillStyle=d>.86?'#2c4a66':(j+Math.floor(t*1.5+i*.4))%4===0?'#7ab4d8':'#4a86ac';ctx.fillRect(crq(c.x)+i*p,crq(c.y)+j*p,p,p)}
 const v=Math.max(0,Math.sin(t*1.6));ctx.globalAlpha=v;ctx.fillStyle='#ff8ad8';ctx.beginPath();ctx.ellipse(c.x+Math.sin(t*.8)*8,c.y,9,5,0,0,7);ctx.fill();ctx.fillStyle='#ffe066';ctx.fillRect(crq(c.x+Math.sin(t*.8)*8)-3,crq(c.y)-9,9,3);ctx.globalAlpha=1}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);try{drawCrooHide(r,t);if(G.crooC&&G.crooC.r===r)drawCrooFloor(G.crooC,r,t)}catch(e){logErr('crooD',e)}}}
/* un socle : bordé de rose tant qu'il attend, doré et fléché quand c'est son tour, en flammes une fois allumé */
function crooBrazier(b,cur,t,i){const p=CROOP,x=crq(b.x),y=crq(b.y),B=(c,a,d,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+d,w,h)},ed=cur?'#ffe066':b.lit?'#ff5ac8':'#ff9ee2';
 if(cur){const g=ctx.createRadialGradient(b.x,b.y,6,b.x,b.y,74);g.addColorStop(0,`rgba(255,122,216,${.4+.15*Math.sin(t*5)})`);g.addColorStop(1,'rgba(255,122,216,0)');ctx.fillStyle=g;ctx.fillRect(b.x-76,b.y-76,152,152);for(let k=0;k<2;k++){const q=(t*1.1+k*.5)%1;ctx.strokeStyle=`rgba(255,224,102,${1-q})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,26+q*26,0,7);ctx.stroke()}}
 B('rgba(0,0,0,.4)',-24,18,48,6);B(ed,-24,-12,48,18);B(ed,-15,6,30,9);B(ed,-21,12,42,9);B('#2e2438',-21,-9,42,12);B('#2e2438',-12,3,24,12);B('#2e2438',-18,15,36,3);B('#120d1a',-18,-9,36,6);
 if(b.lit){crooPinkFlame(x-9,y-9,t+i,1);crooPinkFlame(x+9,y-9,t+i+.4,1);crooPinkFlame(x,y-12,t+i+.2,1)}
 if(cur){const yy=y-39-Math.round(Math.abs(Math.sin(t*4))*3)*p;for(const[c,o]of[['#4a1a3e',1],['#ffe066',0]])for(let k=0;k<4;k++){const w=(3-k)*p+o*p;ctx.fillStyle=c;ctx.fillRect(x-w,yy+k*p-(o&&k===0?p:0),2*w+p,p+(o?(k===0||k===3?p:0):0))}}}
/* flèche autour de la créature, vers le prochain socle */
function crooArrow(C,t){const b=C.br[C.i];if(!b||dist(P.x,P.y,b.x,b.y)<110)return;const p=CROOP,a=Math.atan2(b.y-P.y,b.x-P.x),d=62+Math.sin(t*8)*4,cx=P.x+Math.cos(a)*d,cy=P.y+Math.sin(a)*d,c=Math.cos(a),n=Math.sin(a);
 for(const[col,o]of[['#4a1a3e',3.4],['#ffe066',0]]){ctx.fillStyle=col;for(let y=-24;y<=24;y+=p)for(let x=-24;x<=24;x+=p){const X=crq(cx)+x,Y=crq(cy)+y,u=(X+1.5-cx)*c+(Y+1.5-cy)*n,v=Math.abs((Y+1.5-cy)*c-(X+1.5-cx)*n);if(u<=15+o&&(u>=0-o?v<=(15-u)*.95+o*1.2:u>=-15-o&&v<=3.2+o))ctx.fillRect(X,Y,p,p)}}}
/* pendant un défi : ni mini-carte ni messages par-dessus le jeu (les messages attendent la fin) */
const crooBusy=()=>!!(G.crooC&&G.rooms&&G.crooC.r===R()&&G.crooC.ph!=='win'&&G.crooC.ph!=='lose');
{const o=drawMinimap;drawMinimap=function(){if(!crooBusy())o()}}
{const o=msgTick;msgTick=function(dt){if(!crooBusy())o(dt)}}
{const o=drawMsgLine;let last=0;drawMsgLine=function(){const n=performance.now(),dt=n-last;last=n;if(!crooBusy())return o();const m=G.msgs&&G.msgs[0];if(m&&m.on)m.t0+=Math.min(200,dt)}}
function drawCrooFloor(C,r,t){const p=CROOP,run=C.ph==='in'||C.ph==='go';
 if(run){/* le sol rosit, les portes sont fermées par des étoiles */ctx.fillStyle=`rgba(255,110,210,${C.ph==='in'?Math.min(.1,C.t*.08):.1})`;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);for(const[dx,dy]of DIRS)if(nb(r,dx,dy))for(let k=-2;k<=2;k++){const x=dx?(dx<0?IX0+8:IX1-8):CX+k*17,y=dy?(dy<0?IY0+8:IY1-8):CY+k*17;crooStar(x,y+Math.sin(t*4+k)*2,1+(k%2===0?1:0),k%2?'#ffe066':'#ff7ad8')}}
 if(C.k==='glace'&&run){const a=C.ph==='in'?clamp((C.t-1.1)/1,0,1):1;ctx.globalAlpha=a*.5;ctx.fillStyle='#a8e0ff';ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.globalAlpha=a*.6;ctx.fillStyle='#ffffff';for(let k=0;k<46;k++){const x=IX0+mHash(k*7+3)*(IX1-IX0-60),y=IY0+mHash(k*13+5)*(IY1-IY0-20);for(let i=0;i<6;i++)ctx.fillRect(crq(x+i*6),crq(y-i*3),p*2,p)}ctx.globalAlpha=1}
 if(C.k==='orage'&&C.b)for(const b of C.b){const u=Math.min(1,b.t/b.d);if(b.hit)continue;ctx.fillStyle=`rgba(255,120,215,${.12+.25*u})`;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.strokeStyle='#ff9ee2';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,b.r*u,0,7);ctx.stroke()}
 if(C.k==='feu'&&C.br&&run)C.br.forEach((b,i)=>{if(i===C.br.length-1&&i>C.i&&C.br.some((q,j)=>j<i&&q.x===b.x&&q.y===b.y))return;crooBrazier(b,i===C.i,t,i)});
 }
function crooBubble(x,y,s){ctx.font=F(14,700);ctx.textAlign='center';const w=Math.ceil(ctx.measureText(s).width/3)*3+18,X=crq(clamp(x-w/2,CAM.x+8,CAM.x+W-w-8)),Y=crq(y);ctx.fillStyle='#4a1a3e';ctx.fillRect(X-3,Y,w+6,27);ctx.fillRect(X,Y-3,w,33);ctx.fillStyle='#fff4fb';ctx.fillRect(X,Y,w,27);ctx.fillStyle='#4a1a3e';ctx.fillRect(crq(x)-6,Y+30,12,3);ctx.fillRect(crq(x)-3,Y+33,6,3);ctx.fillStyle='#fff4fb';ctx.fillRect(crq(x)-3,Y+27,6,5);ctx.fillStyle='#8a2a72';ctx.fillText(s,X+w/2,Y+19)}
function drawCrooOver(t){const C=G.crooC;if(!C||C.r!==R())return;const p=CROOP,bob=Math.sin(t*4)*4;
 if(C.k==='esprit'&&C.cs&&C.ph==='go'&&C.hide){const sw=C.sw;C.cs.forEach((c,i)=>{let[x,y]=crooSlot(C,c.s);if(sw&&(i===sw.a||i===sw.b)){const j=i===sw.a?sw.b:sw.a,[x2,y2]=crooSlot(C,C.cs[j].s),u=sw.t/sw.d,e=u*u*(3-2*u),n=Math.hypot(x2-x,y2-y)||1,b=Math.sin(u*Math.PI)*38*(i===sw.a?1:-1),dir=i===sw.a?1:1;const mx=x+(x2-x)*e,my=y+(y2-y)*e;x=mx-(y2-y)/n*b*dir*(i===sw.a?1:-1);y=my+(x2-x)/n*b*.6*(i===sw.a?1:-1)}drawCroo(x,y+bob*.5,.95,{still:true});
   if(C.w>0&&i===C.real&&C.w<1.3){crooStar(x,y-44+bob,3,'#ffe066');crooStar(x,y-44+bob,1,'#ffffff')}});if(C.w<=0&&!sw&&!C.left){ctx.font=F(15,700);ctx.textAlign='center';ctx.fillStyle='#ffd0f0';ctx.fillText(String(Math.ceil(8-C.pick)),CX,CY+6)}return}
 if(C.k==='orage'&&C.ph==='go'){const x=crq(C.x),y=crq(C.y);ctx.fillStyle='#5a4a78';for(const[a,b,w]of[[-10,6,20],[-13,9,26],[-9,12,18]])ctx.fillRect(x+a*p,y+b*p-9,w*p,p*(b===9?2:1));ctx.fillStyle='#8a74b0';ctx.fillRect(x-24,y+9,48,p)}
 if(C.k==='orage'&&C.b)for(const b of C.b)if(b.hit){let x=b.x;for(let y=b.y;y>IY0-30;y-=9){ctx.fillStyle='#ff9ee2';ctx.fillRect(crq(x)-6,crq(y),15,9);ctx.fillStyle='#ffffff';ctx.fillRect(crq(x),crq(y),6,9);x+=(mHash(Math.floor(y*3+b.x))-.5)*20}}
 if(C.k==='feu'&&C.ph==='go'){const p3=CROOP;
  /* il vise : pointillés dans la direction du souffle, l'air rentre vers lui */
  if(C.aim!=null){const q=1-Math.max(0,C.n)/.55,c=Math.cos(C.aim),n=Math.sin(C.aim);for(let k=0;k<13;k++){const u=40+k*24;if(k/13>q*1.3)break;ctx.fillStyle='#2a1030';ctx.fillRect(crq(C.x+c*u)-p3*2,crq(C.y+n*u)-p3*2,p3*4,p3*4);ctx.fillStyle='#e8f4ff';ctx.fillRect(crq(C.x+c*u)-p3,crq(C.y+n*u)-p3,p3*2,p3*2)}for(let k=0;k<6;k++){const g=k*1.047+t*2,R0=44*(1-(q+k*.17)%1);ctx.fillStyle='#ffffff';ctx.fillRect(crq(C.x+Math.cos(g)*R0),crq(C.y+Math.sin(g)*R0),p3,p3)}}
  /* jauge de la flamme sous la créature */
  {const w=48,x=crq(P.x)-24,y=crq(P.y)+27,v=clamp(C.L,0,1);ctx.fillStyle='#1a0d20';ctx.fillRect(x-3,y-3,w+6,12);ctx.fillStyle='#4a2a4a';ctx.fillRect(x,y,w,6);ctx.fillStyle=v<.3&&Math.sin(t*16)>0?'#ff5040':v<.3?'#ff9080':'#ff7ad8';ctx.fillRect(x,y,crq(w*v),6)}
  for(const q of C.puffs){ctx.fillStyle='#2a3050';ctx.fillRect(crq(q.x)-15,crq(q.y)-9,30,18);ctx.fillRect(crq(q.x)-9,crq(q.y)-15,18,30);for(let k=0;k<4;k++){ctx.globalAlpha=.8-k*.17;ctx.fillStyle='#e8ecff';const x=crq(q.x-q.vx*k*.05),y=crq(q.y-q.vy*k*.05+Math.sin(t*9+k)*3);ctx.fillRect(x-9+k*3,y-3,18-k*5,p*2);ctx.fillRect(x-3,y-9+k*3,9-k*2,p*5-k*4)}ctx.globalAlpha=1}
  const k=clamp(C.L,0,1),x=P.x,y=P.y-26-(k<.3?Math.sin(t*40)*1.5:0),g=ctx.createRadialGradient(x,y,2,x,y,30+50*k);g.addColorStop(0,'rgba(255,120,215,.55)');g.addColorStop(1,'rgba(255,120,215,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);const h=Math.max(1,Math.round(k*8));for(let j=0;j<h;j++){const w=Math.round((1-j/h)*(1+k*2));ctx.fillStyle=j<1?'#fff':j<h*.5?'#ffb8ea':'#ff5ac8';ctx.fillRect(crq(x)-w*p,crq(y)-j*p+(Math.floor(t*12+j)%2?0:0),(2*w+1)*p,p)}crooArrow(C,t)}
 const s=C.ph==='in'?Math.min(1,C.t/.35):C.ph==='lose'?Math.max(.05,1-Math.max(0,C.t-1.9)/.5):1;const diz=C.k==='glace'&&C.ph==='go'&&C.diz>0;
 drawCroo(C.x,C.y+bob+(C.ph==='win'&&C.t>3?-(C.t-3)*260:0),1.1*s,{still:true,noShadow:C.ph==='win'});
 if(diz)for(let k=0;k<3;k++){const a=t*6+k*2.09;crooStar(C.x+Math.cos(a)*20,C.y-34+Math.sin(a)*6,1,'#ffe066')}
 if(C.k==='glace'&&C.ph==='go'){const n=Math.ceil(C.left==null?22:C.left);ctx.font=F(16,700);ctx.textAlign='center';ctx.fillStyle=n<=5?'#ff5040':'#ffd0f0';ctx.strokeStyle='#2a1030';ctx.lineWidth=4;ctx.strokeText(String(n),CX,IY0+44);ctx.fillText(String(n),CX,IY0+44);for(let k=0;k<4;k++)crooStar(CX-36+k*24,IY0+60,1,k<C.hit?'#ff7ad8':'rgba(40,20,50,.6)')}
 /* orage : le temps qu'il reste à tenir */
 if(C.k==='orage'&&C.ph==='go'){const n=Math.max(0,Math.ceil(18-C.t));ctx.font=F(16,700);ctx.textAlign='center';ctx.fillStyle='#ffd0f0';ctx.strokeStyle='#2a1030';ctx.lineWidth=4;ctx.strokeText(String(n),CX,IY1-22);ctx.fillText(String(n),CX,IY1-22)}
 if(C.ph==='lose'&&C.t<1.9){ctx.fillStyle='#d8305a';ctx.fillRect(crq(C.x)-3,crq(C.y+bob)+3,9,9+Math.round(Math.sin(t*20)+1)*3)}
 /* les étoiles de sa couronne */
 if(C.ph==='win'){const n=G.croo?G.croo.stars:1;for(let k=0;k<4;k++){const on=k<n,nw=k===n-1,u=nw?clamp((C.t-.5)/.4,0,1):1,x=C.x-36+k*24,y=C.y-84+bob-(k===1||k===2?6:0);crooStar(x,y,3,'#2a1030');crooStar(x,y,2,'#8a6aa8');if(on&&u>0){crooStar(x,y,nw&&u<1?3:2,'#ffe066');crooStar(x,y,1,'#ffffff')}}if(C.t>.5&&!C.s2){C.s2=1;atkSnd('chime')}}
 if(C.say&&(C.ph!=='win'||C.t<3))crooBubble(C.x,C.y-(C.ph==='win'?132:74)<IY0+4?C.y+46:C.y-(C.ph==='win'?132:74),C.say)}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawCrooOver(t)}catch(e){logErr('crooO',e)}}}
/* ---- musique du jeu : une boîte à musique pressée ---- */
TRK.croo={bpm:152,style:'organ',drum:'none',lead:'triangle',echo:true,arp:'sparkle',gain:.8,bars:[
 ['C','G5 . E5 . C6 . G5 . A5 . F5 . D6 . B5 .'],['F','C6 . A5 . F5 . A5 . C6 . . . A5 . . .'],['G','B5 . G5 . D6 . B5 . C6 . A5 . E6 . D6 .'],['C','C6 . . . G5 . E5 . C6 . . . - - - -'],
 ['Am','E6 . C6 . A5 . C6 . E6 . D6 . C6 . B5 .'],['F','A5 . C6 . F6 . C6 . A5 . . . C6 . . .'],['G','D6 . B5 . G5 . B5 . D6 . E6 . D6 . B5 .'],['C','C6 . E6 . G6 . E6 . C6 . . . - - - -']]};
TRK.croo.bars=TRK.croo.bars.map(([c,l])=>({c,t:l.split(' '),cm:null}));
{const o=musicWant;musicWant=function(){const C=G.crooC;if(C&&G.team&&C.r===R()&&(C.ph==='in'||C.ph==='go')&&!['win','over','quit','title'].includes(G.mode))return'croo';return o()}}
/* ---- mode test : onglet « Croo » ---- */
const CROO_TN={orage:'Orage',feu:'Feu',glace:'Glace',esprit:'Esprit'};
TST_ACTS.push(['Cachettes',CROO_K.map(k=>[CROO_TN[k]+' : cachette',()=>{G.tstCroo=[k,0];G.bombs=Math.max(3,G.bombs||0);tstSay('Croo se cache dès que ce menu se ferme')}])]);
TST_ACTS.push(['Défis',CROO_K.map(k=>[CROO_TN[k]+' : défi',()=>{G.tstCroo=[k,1];tstSay('Le défi commence en fermant ce menu')}])]);
function tstCroo(k,go){G.test=true;if(!Object.values(G.rooms).some(r=>r.type==='combat'&&!r.sz)||(typeof labOn==='function'&&labOn())){G.lab=null;G.leg=null;G.floor=1;G.mode='play';nextFloor()}
 if(!G.croo||G.croo.out||G.croo.plan.find(e=>e.k===k).st==='done')G.croo=crooPlan();for(const r of Object.values(G.rooms))delete r.croo;const r=Object.values(G.rooms).find(r=>r.type==='combat'&&!r.sz&&r!==R())||Object.values(G.rooms).find(r=>r.type==='combat'&&!r.sz);
 r.croo={k,st:'hid',q:Math.random()};G.crooC=null;const key=r.gx+','+r.gy;if(!r.init){enter(key,null);r.enemies=[];r.wild=null}r.cleared=true;r.wild=null;enter(key,null);[P.x,P.y]=snapWalk(r,CX,CY);if(go){crooPlace(r);const c=r.croo;crooStart(r,c.x==null?CX:c.x,c.y==null?CY-60:c.y)}}
{const o=closeTest;closeTest=function(){const L=G.tstCroo;G.tstCroo=null;o();if(L)tstCroo(L[0],L[1])}}
