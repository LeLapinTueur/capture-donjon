/* Capture Donjon — jeu/quazuix-fin.js */
/* ================= quête de Quazuix, étape 5 : comptines, aide, Miroir de givre, succès, mode test =================
   · Dame Brume : 4 comptines (la 4e, sur le chromatique, seulement une fois Quazuix capturé) et son aide, la
     « Bénédiction du givre » : la boutique de la couche 4 vend à coup sûr une CT Glace (une capacité, donc utilisable
     par n'importe quelle créature pour figer la cascade), à prix doux.
   · Miroir de givre (attaque unique de Quazuix) : un reflet de la créature apparaît devant elle pendant 4 s ; il attire
     les tirs ennemis et renvoie ceux qui le touchent vers l'ennemi le plus proche. CT via « Maître du givre ».
   · Succès : Porteur de givre (obtenir l'orbe incomplète) → breloque Cœur de givre · Maître du givre (capturer Quazuix)
     → CT Miroir de givre · Reflet fidèle (traverser la phase des miroirs sans toucher un faux reflet) → Tir miroir ·
     Givre irisé (capturer Quazuix chromatique) → breloque Plume boréale. Rien ne compte en mode test. */
BRUME_C.quazuix=['Au quatrième palier, une eau tombe en rideau ; / qu\'un souffle de givre la fige, et s\'ouvre un caveau.',
 'Fais de l\'onde un chemin, pas à pas, sans trembler ; / au bout dort un éclat que l\'hiver a brisé.',
 'Confie l\'éclat à qui tu veux, mais garde-le en vie ; / le gardien du septième en détient l\'autre partie.',
 'Glisse sur le glacier sans qu\'un éclat ne te touche ; / ses ailes porteront l\'aurore, irisée et farouche.'];
/* ---- l'attaque unique ---- */
AB.glace.push(['Miroir de givre','mirror',{dur:4,m:1.2,range:280},13,'Un reflet de glace attire les tirs ennemis pendant 4 s et les renvoie']);
const SIG_QUA='glace:'+(AB.glace.length-1);KIND.mirror='Miroir';
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),before=m&&m.cds?m.cds[i]:1;o(i);if(A&&A.k==='mirror'&&before<=0&&m.cds[i]>0)startMirror(m,A)}}
function startMirror(m,A){const off=offType(m,'glace')?OFF_DMG:1,a=Math.atan2(P.ay,P.ax);let x=clamp(P.x+Math.cos(a)*70,IX0+24,IX1-24),y=clamp(P.y+Math.sin(a)*70,IY0+24,IY1-24);
 G.mirror={t:A.p.dur*off,d:A.p.dur*off,x,y,id:m.id,sh:m.shiny,range:A.p.range,dmg:monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*PS(m).abdmg*off*A.p.m,fl:0,n:0};
 burst(x,y,'#e8fbff',20,160);burst(x,y,'#9be7ff',12,120);atkSnd('chime');atkSnd('tink')}
{const o=enter;enter=function(k,d){o(k,d);G.mirror=null}}
{const o=newGame;newGame=function(id,snap){G.mirror=null;o(id,snap)}}
/* il attire les tirs avant leur déplacement, puis renvoie ceux qui le touchent */
function mirrorPull(M,dt){for(const b of G.eb){if(b.l<=0)continue;const dx=M.x-b.x,dy=M.y-b.y,d=Math.hypot(dx,dy);if(d>M.range||d<1)continue;b.home=false;const s=Math.hypot(b.vx,b.vy)||1;let q=Math.atan2(dy,dx)-Math.atan2(b.vy,b.vx);while(q>Math.PI)q-=2*Math.PI;while(q<-Math.PI)q+=2*Math.PI;
  const n=Math.atan2(b.vy,b.vx)+clamp(q,-7*dt,7*dt);b.vx=Math.cos(n)*s;b.vy=Math.sin(n)*s}}
function mirrorBounce(M){for(const b of G.eb){if(b.l<=0||b.imp||dist(b.x,b.y,M.x,M.y)>24+(b.r||5))continue;let best=null,bd=1e9;for(const e of foes()){const q=dist(M.x,M.y,e.x,e.y);if(q<bd){bd=q;best=e}}
  const a=best?Math.atan2(best.y-M.y,best.x-M.x):Math.atan2(-b.vy,-b.vx);b.l=0;b.imp=1;M.fl=.15;M.n++;
  G.pb.push({x:M.x+Math.cos(a)*20,y:M.y+Math.sin(a)*20,vx:Math.cos(a)*430,vy:Math.sin(a)*430,l:1.4,dmg:M.dmg,base:M.dmg,type:'glace',pierce:false,home:0,bounce:0,r:7,hit:new Set(),fx:'slow',col:'#cfefff',ab:true,own:true});burst(b.x,b.y,'#e8fbff',7,90);atkSnd('tink',M.x,M.y,.6)}}
{const o=update;update=function(dt){const M=G.mirror,on=M&&G.mode==='play';if(on)try{mirrorPull(M,dt);mirrorBounce(M)}catch(e){logErr('miroir',e)}o(dt);
 if(!on||G.mirror!==M)return;M.t-=dt;M.fl=Math.max(0,M.fl-dt);if(M.t<=0){burst(M.x,M.y,'#e8fbff',18,150);burst(M.x,M.y,'#9be7ff',10,110);atkSnd('tink',M.x,M.y);G.mirror=null}}}
function drawMirror(t){const M=G.mirror;if(!M)return;const p=3,u=M.d-M.t,k=Math.min(1,u/.25),a=Math.min(1,M.t/.4);ctx.save();ctx.globalAlpha=a;
 ctx.fillStyle='rgba(155,231,255,.22)';ctx.beginPath();ctx.ellipse(M.x,M.y+16,24,8,0,0,7);ctx.fill();
 /* le cadre de glace */
 const hw=8,hh=Math.round(12*k);for(let j=-hh;j<=hh;j++)for(let i=-hw;i<=hw;i++){const d=Math.hypot(i/hw,j/Math.max(1,hh));if(d>1)continue;const rim=d>.8;ctx.globalAlpha=a*(rim?1:.45);ctx.fillStyle=M.fl>0?'#ffffff':rim?((i+j)%3?'#9be7ff':'#ffffff'):((i-j+Math.floor(t*6))%9===0?'#ffffff':'#cfefff');ctx.fillRect(Math.round(M.x/p)*p+i*p,Math.round((M.y-8)/p)*p+j*p,p,p)}
 ctx.globalAlpha=a*.8;drawMon(ctx,sp(M.id),M.x,M.y+10,.8*SPR_K,{sh:M.sh,lx:-(P.ax||0),ly:P.ay||1,still:true});
 ctx.globalAlpha=a*.5;ctx.strokeStyle='#9be7ff';ctx.lineWidth=1.5;const q=(t*.9)%1;ctx.beginPath();ctx.ellipse(M.x,M.y,80*(1-q)+16,(80*(1-q)+16)*.6,0,0,7);ctx.stroke();ctx.restore()}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawMirror(t)}catch(e){logErr('miroirD',e)}}}
/* ---- icônes des trois attaques uniques des légendaires (repère centré, rayon ~14) ---- */
ABSP[SIG_QUA]=()=>{const g=IX;g.save();g.lineWidth=5;g.strokeStyle='#1a3a58';g.fillStyle='#4a86b0';g.beginPath();g.ellipse(0,0,9.5,13,0,0,7);g.fill();g.stroke();g.lineWidth=2.6;g.strokeStyle='#cfefff';g.beginPath();g.ellipse(0,0,9.5,13,0,0,7);g.stroke();
 g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.moveTo(-6,2);g.lineTo(3,-10);g.lineTo(6,-8);g.lineTo(-5,6);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(-2,9);g.lineTo(7,-3);g.lineTo(7.5,0);g.lineTo(1,10);g.fill();g.restore()};
ABSP[SIG_PETAIX]=()=>{const g=IX;g.save();g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#1a3a50';g.fillStyle='#7af0ff';g.beginPath();g.moveTo(1,-14);g.lineTo(10,-3);g.lineTo(1,8);g.lineTo(-8,-3);g.closePath();g.fill();g.stroke();g.fillStyle='#ffd84a';g.beginPath();g.moveTo(3,-10);g.lineTo(-3,-2);g.lineTo(1,-2);g.lineTo(-1,5);g.lineTo(6,-4);g.lineTo(2,-4);g.closePath();g.fill();
 g.strokeStyle='#ffd84a';g.lineWidth=2;g.beginPath();g.moveTo(1,8);g.quadraticCurveTo(-7,9,-3,12);g.quadraticCurveTo(1,14,-8,14);g.stroke();g.restore()};
ABSP[SIG_OUM]=()=>{const g=IX;g.save();g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#4a1206';for(const[c,k]of[['#e8501a',1],['#ffb030',.68],['#fff0b0',.36]]){g.fillStyle=c;g.beginPath();g.moveTo(0,8);g.bezierCurveTo(-14*k,7,-13*k,-4*k,-6*k,-9*k);g.bezierCurveTo(-5*k,-4*k,-2*k,-6*k,0,-15*k);g.bezierCurveTo(3*k,-7*k,5*k,-4*k,7*k,-9*k);g.bezierCurveTo(13*k,-3*k,14*k,7,0,8);g.fill();if(k===1)g.stroke()}
 g.fillStyle='#8a8480';g.beginPath();g.ellipse(0,11,11,3.4,0,0,7);g.fill();g.fillStyle='#5a5450';g.beginPath();g.ellipse(0,12,8,2,0,0,7);g.fill();g.restore()};
/* ---- l'aide : une CT Glace dans la boutique de la couche 4 ---- */
{const o=initRoom;initRoom=function(r){o(r);if(r.type!=='shop'||G.aid!=='quazuix'||G.floor!==LEGQ.quazuix.orbF)return;const ids=AB.glace.map((a,i)=>'glace:'+i).filter(id=>!lockedId(id)),it=(r.items||[]).find(i=>i.row===2);if(!ids.length||!it)return;it.k='ct';it.id=pick(ids);delete it.v;it.p=8;it.aid=true}}
/* ---- récompenses ---- */
BRE.givre=['Cœur de givre','Tes capacités se rechargent 15 % plus vite, et +8 % de dégâts',{cdr:1.15,dmg:1.08},'#9be7ff'];
BRE.boreale=['Plume boréale','Le premier coup reçu dans chaque salle est annulé, et +8 % de vitesse',{roomShield:1,spd:1.08},'#7dffc0'];
TIRX['T:glace:1']=['Tir miroir','Tes tirs rebondissent sur les murs et se brisent en 2 éclats de glace au premier impact',{bnc:2,split:1}];
[{id:'quaorbe',n:'Porteur de givre',d:'Obtenir l\'Orbe de glace incomplète',u:{k:'bre',id:'givre'}},
 {id:'quazuix',n:'Maître du givre',d:'Capturer Quazuix',u:{k:'ct',id:SIG_QUA}},
 {id:'quamir',n:'Reflet fidèle',d:'Traverser la phase des miroirs sans toucher un faux reflet',u:{k:'tir',id:'T:glace:1'}},
 {id:'quach',n:'Givre irisé',d:'Capturer Quazuix chromatique',u:{k:'bre',id:'boreale'}}].forEach(a=>{ACH.push(a);UNLOCK[a.u.k+':'+a.u.id]=a.id});
/* déclencheurs */
{const o=takeIceOrb;takeIceOrb=function(r,x,y){const had=!!G.leg;o(r,x,y);if(!had&&quaOn())ach('quaorbe')}}
/* la phase des miroirs est finie quand il passe sous 30 % (ou tombe) après avoir été dedans */
{const o=quaUpd;quaUpd=function(F,r,dt){const w=r.wild,in2=F.ph==='fight'&&w&&!w.daze&&F.p2&&!F.p3;o(F,r,dt);if(in2&&F.fakes.length)F.mirT=(F.mirT||0)+dt;
 if(!F.mirA&&F.p2&&(F.p3||(w&&w.dazed))){F.mirA=1;if(!F.fakeHit&&(F.mirT||0)>=1)ach('quamir')}}}
{const o=finishCap;finishCap=function(r){const w=r.wild,q=!!(w&&w.qua),sh=!!(w&&w.sh);o(r);if(!q)return;ach('quazuix');if(sh)ach('quach');
 const m=[...G.team,G.pending].filter(Boolean).reverse().find(m=>m.id===QUA_ID());if(m){m.ab=[SIG_QUA,...(m.ab||[]).filter(id=>id!==SIG_QUA)].slice(0,2);m.cds=[0,0];setTimeout(()=>msg(`${sp(m.id).name} connaît une attaque unique : Miroir de givre (touche A)`),2600)}}}
/* ---- médailles et conseils ---- */
Object.assign(ACHV_ART,{
 quaorbe:(x,y,t)=>{ctx.save();ctx.translate(x,y);ctx.scale(2.6,2.6);drawOrbPx(0,0,1.7,t,1,'glace');ctx.restore()},
 quazuix:(x,y,t)=>drawMon(ctx,sp(144),x,y+26,1.3*SPR_K,{lx:Math.cos(t),ly:.3}),
 quamir:(x,y,t)=>{const p=3;for(let j=-13;j<=13;j++)for(let i=-10;i<=10;i++){const d=Math.hypot(i/10,j/13);if(d>1)continue;const rim=d>.8;ctx.fillStyle=rim?((i+j)%3?'#9be7ff':'#ffffff'):(((i-j+Math.floor(t*5))%11+11)%11<2?'#ffffff':'#3a6a92');ctx.fillRect(Math.round(x/p)*p+i*p,Math.round(y/p)*p+j*p,p,p)}drawMon(ctx,sp(144),x,y+18,.75*SPR_K,{still:true})},
 quach:(x,y,t)=>{drawMon(ctx,sp(144),x,y+26,1.3*SPR_K,{sh:true,lx:Math.cos(t),ly:.3});const h=(t*90)%360;for(let k=0;k<4;k++){const a=t*2.4+k*1.57;ctx.fillStyle=`hsl(${(h+k*90)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*46),Math.round(y+Math.sin(a)*40),4,4)}}});
Object.assign(ACH_TIP,{
 quaorbe:'Au quatrième palier, une eau tombe en rideau… Les comptines de Dame Brume en disent plus.',
 quazuix:'Quazuix, l\'oiseau des glaces, vit au cœur du glacier. Complète son orbe, traverse sa couche, puis assomme-le avant de lancer tes Cupules.',
 quamir:'Quand Quazuix se reflète dans les piliers, un seul a une ombre et un souffle : ne tire que sur lui jusqu\'à la fin des miroirs.',
 quach:'Une fois Quazuix capturé, il peut revenir chromatique : vide les salles de sa couche sans être touché pour augmenter tes chances.'});
/* ---- icônes des nouvelles breloques ---- */
{const o=charmIcon;charmIcon=function(k,r){const g=ctx;
 if(k==='givre'){g.save();g.strokeStyle='#e8fbff';g.lineCap='round';g.fillStyle='rgba(90,170,220,.55)';g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;g.lineTo(Math.cos(a)*r*.6,Math.sin(a)*r*.6)}g.closePath();g.fill();
  for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.lineWidth=r*.16;g.beginPath();g.moveTo(0,0);g.lineTo(0,-r);g.stroke();g.lineWidth=r*.11;g.beginPath();g.moveTo(-r*.24,-r*.86);g.lineTo(0,-r*.6);g.lineTo(r*.24,-r*.86);g.stroke();g.restore()}
  g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,r*.17,0,7);g.fill();g.restore();return}
 if(k==='boreale'){g.save();const gr=g.createLinearGradient(-r,r,r,-r);gr.addColorStop(0,'#7a5aff');gr.addColorStop(.5,'#5affbe');gr.addColorStop(1,'#e8fbff');g.fillStyle=gr;g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(-r*.6,-r*.4,r*.75,-r*.9);g.quadraticCurveTo(r*.6,r*.3,-r*.7,r*.85);g.fill();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=r*.1;g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(0,0,r*.6,-r*.75);g.stroke();g.restore();return}
 return o(k,r)}}
/* ---- mode test : colonne « Quazuix » ---- */
function tstBossRoom(f,fn){G.test=true;G.leg=null;G.floor=f-1;G.mode='play';nextFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss'),r=G.rooms[k],d=[[1,0],[-1,0],[0,1],[0,-1]].find(q=>nb(r,-q[0],-q[1]))||[0,1];fn(r);enter(k,d);return r}
function tstCascade(){G.test=true;G.leg=null;G.floor=LEGQ.quazuix.orbF-1;G.mode='play';nextFloor();const m=act();if(!(m.ab||[]).some(id=>id&&id.startsWith('glace:'))){m.ab=['glace:0',(m.ab||[])[0]||null];m.cds=[0,0]}
 const r=Object.values(G.rooms).find(r=>r.casc);if(!r)return;const k=r.gx+','+r.gy;enter(k,null);r.enemies=[];r.cleared=true;r.visited=true;const[x,y]=cascWall(r);[P.x,P.y]=snapWalk(r,clamp(x-r.casc[0]*110,IX0+20,IX1-20),clamp(y-r.casc[1]*110,IY0+20,IY1-20));
 msg('Test : une capacité Glace est sur la touche A, fige la cascade !')}
function tstGiveIceOrb(){G.test=true;G.leg={k:'quazuix',st:'orbe'};G.team.forEach(m=>{m.orb=null});act().orb='glace';G.legFx={k:'pose',t0:performance.now(),x:clamp(P.x,IX0+40,IX1-40),y:Math.max(IY0+30,P.y-150),i:G.act};msg('Un froid ancien s\'éveille…')}
function tstGuardian(){tstBossRoom(GUARD_F,()=>{G.leg={k:'quazuix',st:'orbe'};act().orb='glace'})}
function tstIceWall(){const r=tstBossRoom(GUARD_F,r=>{r.init=true;r.enemies=[];r.pick=[];r.items=[];genGrid(r,'empty');r.boss={ph:'done',started:true,name:''};r.cleared=true;r.visited=true});openStairs(r,G.cur);G.leg={k:'quazuix',st:'orbe',full:true};act().orb='glace';iceDoorOpen(r)}
function tstGlacier(){G.test=true;G.leg={k:'quazuix',st:'glacier',full:true};G.floor=GLAF-1;G.mode='play';nextFloor()}
const TST_QUA=[
 ['Aller à la cascade',()=>{G.tstQua='cascade';tstSay('Direction la cascade en fermant ce menu')}],
 ['Orbe de glace',()=>{G.tstQua='orbe';tstSay('L\'orbe incomplète arrive en fermant ce menu')}],
 ['Gardien Salzuor',()=>{G.tstQua='gardien';tstSay('Salzuor surgit en fermant ce menu')}],
 ['Mur de glace',()=>{G.tstQua='mur';tstSay('Le mur de glace s\'ouvre en fermant ce menu')}],
 ['Glissade',()=>{G.tstQua='glisse';tstSay('La glissade commence en fermant')}],
 ['Couche du glacier',()=>{G.tstQua='glacier';tstSay('Direction le Cœur du Glacier en fermant')}],
 ['Combat Quazuix',()=>{G.tstQua='combat';tstSay('Quazuix arrive en fermant ce menu')}]];
TST_ACTS.push(['Quazuix',TST_QUA]);
{const o=closeTest;closeTest=function(){const L=G.tstQua;G.tstQua=null;o();if(!L)return;
 if(L==='cascade')tstCascade();else if(L==='orbe')tstGiveIceOrb();else if(L==='gardien')tstGuardian();else if(L==='mur')tstIceWall();
 else if(L==='glisse'){G.test=true;G.floor=GLAF-1;G.leg={k:'quazuix',st:'porte',full:true,tk:G.cur,dx:0,dy:-1,t0:0};startGlacier()}
 else if(L==='glacier'){tstGlacier();msg(`${LEGQ.quazuix.sky} : le froid mord, la glace glisse…`)}else if(L==='combat')tstQuaFight();
 saveRun()}}
