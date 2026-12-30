/* Capture Donjon — jeu/talents.js */
/* ================= talents et objets de boss =================
   TALENTS : proposés aux montées de niveau (F → Progression), trois rangs. Deux familles, toujours écrites sur la carte :
   - INDIVIDUEL : ne profite qu'à la créature qui l'a ;
   - ÉQUIPE : agit tant que la créature est dans l'équipe et n'est pas K.O. « Les autres » = tous sauf elle.
   Gardés dans m.tal : {clé: rang} ; la clé contient le type pour Affinité et Bannière (« aff:feu »).
   OBJETS DE BOSS : trois socles après un boss vaincu, un seul à prendre (ou aucun) ; une stat monte, une autre baisse.
   Permanents, pour toute l'équipe (G.rel). Tirés à la création de la couche (r.rel3) : recharger ne change rien.
   SOURCES : niveaux = pouvoirs du type et talents (tir rare) ; CT = tout type (tir très rare) ; trésor = tir, breloque ou CT. */
const TAL_MAX=3,ROM=['','I','II','III'],TC1='#f2c14e',TC2='#7af0c0',NIV_TIR=1/8,CT_TIR=.35;
const pcT=v=>Math.round(v*100);
const TALS={
 aff:{n:'Affinité',ty:1,d:(r,t)=>`+${15*r} % de dégâts de type ${TD[t].n} (tirs et capacités)`,g:['..w.w.w..','...www...','..wwwww..','.wwwwwww.','..wwwww..','...www...','..w.w.w..']},
 ent:{n:'Entraînement',st:1,d:(r,k)=>`${STN[k]} : 2 points d'un coup (+${pcT(UPP[k]*2)} %)`},
 peau:{n:'Peau épaisse',d:r=>'+2 PV max',g:['wwwwwww','wwwwwww','wwwwwww','.wwwww.','.wwwww.','..www..','...w...']},
 oeil:{n:'Œil vif',d:r=>`+${5*r} % de chances de coup critique (dégâts ×2)`,g:['..wwwww..','.w.....w.','w..www..w','w..www..w','.w.....w.','..wwwww..']},
 souf:{n:'Second souffle',d:r=>`Ses capacités se rechargent ${8*r} % plus vite`,g:['..wwww...','.w....w..','w......w.','w....wwwww','w.....www','.w.....w.','..wwww...']},
 domp:{n:'Dompteur',team:1,d:r=>`+${8*r} % de chances de capture`,g:['...ww...','.wwwwww.','wwwwwwww','........','.wwwwww.','.wwwwww.','..wwww..']},
 calm:{n:'Sang-froid',team:1,d:r=>`+${3*r} s pour capturer une créature`,g:['wwwwwww','.w...w.','..w.w..','...w...','..w.w..','.w...w.','wwwwwww']},
 recu:{n:'Récupérateur',team:1,d:r=>`${20*r} % de chances de récupérer une Cupule ratée`,g:['...w....','..ww....','.wwwwww.','..ww...w','...w...w','......w.','..wwww..']},
 mene:{n:'Meneur',team:1,oth:1,d:r=>`Force des autres : +${6*r} %`,g:['w..w..w','w.www.w','wwwwwww','wwwwwww','.......','wwwwwww']},
 entr:{n:'Entraîneur',team:1,oth:1,d:r=>`Cadence de tir des autres : +${5*r} %`,g:['w..w...','ww.ww..','wwwwww.','wwwwwww','wwwwww.','ww.ww..','w..w...']},
 prot:{n:'Protecteur',team:1,oth:1,d:r=>'Les autres gagnent +1 PV max, pour toujours',g:['..www..','.wwwww.','wwwwwww','...w...','...w...','...w.w.','...www.']},
 ment:{n:'Mentor',team:1,oth:1,d:r=>`Expérience des autres : +${15*r} %`,g:['.www.www.','wwwwwwwww','ww.www.ww','wwwwwwwww','ww.www.ww','wwww.wwww']},
 bann:{n:'Bannière',team:1,ty:1,d:(r,t)=>`Toute l'équipe : +${8*r} % de dégâts de type ${TD[t].n}`}};
const STN=Object.fromEntries(UPK.map(u=>[u[0],u[1]]));
const isTal=id=>typeof id==='string'&&id.startsWith('K:'),talK=id=>id.slice(2);
const talRank=(m,k)=>(m&&m.tal&&m.tal[k])||0;
function talGet(id){const[,k,s]=id.split(':'),T=Object.prototype.hasOwnProperty.call(TALS,k)?TALS[k]:null;if(!T||(T.ty&&!TD[s])||(T.st&&!UPP[s])||(!T.ty&&!T.st&&s!=null))return null;
 return{id,tal:true,k,s:s||null,T,team:!!T.team,ty:T.ty?s:null,c:T.team?TC2:TC1,n:T.n+(T.ty?' '+TD[s].n:''),desc:T.d(1,s)}}
const talDesc=(id,r)=>{const A=talGet(id);return A?A.T.d(Math.max(1,r),A.s):''};
/* un talent déjà au rang III n'est plus proposé */
const talFull=(m,id)=>{const A=talGet(id);return!A||(A.k==='ent'?A.s==='range'&&reachFull(m):talRank(m,talK(id))>=TAL_MAX)};
function talPool(m){const d=sp(m.id),mates=G.team&&G.team.includes(m)?G.team:[m],alone=mates.length<2,own=new Set([d.type,d.type2,...m.pas.filter(isTir).map(i=>i.split(':')[1])].filter(Boolean)),all=new Set(mates.flatMap(x=>[sp(x.id).type,sp(x.id).type2]).filter(Boolean)),L=[];
 for(const k in TALS){const T=TALS[k];if(T.oth&&alone)continue;if(k==='aff')L.push(['K:aff:'+pick([...own])]);else if(k==='bann')L.push(['K:bann:'+pick([...all])]);else if(T.st)L.push(['K:ent:'+pick(UPS)[0]]);else L.push(['K:'+k])}
 return L.map(x=>x[0]).filter(id=>!talFull(m,id))}
/* trois cartes par niveau : un pouvoir de son type, un talent, puis l'un ou l'autre (un tir, une fois sur 8 environ) */
makeOffer=function(m){const d=sp(m.id),mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),own=mix([...abList(d).filter(id=>!m.ab.includes(id)),...pasList(d).filter(id=>!m.pas.includes(id))]),tal=mix(talPool(m)),tir=tirList().filter(id=>!m.pas.includes(id)),out=[];
 if(own.length)out.push(own.shift());if(tal.length)out.push(tal.shift());
 if(tir.length&&!noTir()&&Math.random()<NIV_TIR)out.push(pick(tir));else{const l=Math.random()<.5&&own.length?own:tal.length?tal:own;if(l.length)out.push(l.shift())}
 while(out.length<3&&(own.length||tal.length))out.push((tal.length?tal:own).shift());return mix(out)};
/* CT : un tir reste possible, mais très rare */
{const o=rollCT;rollCT=function(){for(let k=0;k<30;k++){const id=o();if(!isTir(id)||(!noTir()&&Math.random()<CT_TIR))return id;G.ctSeen=(G.ctSeen||[]).filter(x=>x!==id)}const id=o();return noTir()&&isTir(id)?pick(abList({type:pick(TK)})):id}}
function learnTal(m,id){const A=talGet(id);if(!A)return;know('k:'+A.k);const nm=sp(m.id).name;
 if(A.k==='ent'){m.up[A.s]=(m.up[A.s]||0)+2;msg(`${nm} : ${talDesc(id,1)}`)}
 else{m.tal=m.tal||{};const r=m.tal[talK(id)]=Math.min(TAL_MAX,talRank(m,talK(id))+1);if(A.k==='peau'){m.max+=2;m.hp+=m.ko?0:2}if(A.k==='prot')for(const x of G.team)if(x!==m){x.max++;if(!x.ko)x.hp++}msg(`${nm} : ${A.n} ${ROM[r]} (${A.team?'équipe':'individuel'})`)}
 burst(P.x,P.y,A.c,18)}
/* ---- effets ---- */
const talOn=(m,k,oth)=>{let s=0;for(const x of G.team||[])if(!x.ko&&x.tal&&!(oth&&x===m))s+=x.tal[k]||0;return s};
{const o=PS;PS=function(m){m=m||act();const p=o(m);if(!m)return p;const ty=(t,k)=>{p.tyb[t]=(p.tyb[t]||1)*k};
 if(m.tal){for(const k in m.tal)if(k.startsWith('aff:'))ty(k.slice(4),1+.15*m.tal[k]);p.crit+=.05*talRank(m,'oeil');p.cdr*=1+.08*talRank(m,'souf')}
 if(G.team&&G.team.includes(m)){p.cap*=1+.08*talOn(m,'domp');p.dmg*=1+.06*talOn(m,'mene',1);p.rate*=1+.05*talOn(m,'entr',1);
  for(const x of G.team)if(!x.ko&&x.tal)for(const k in x.tal)if(k.startsWith('bann:'))ty(k.slice(5),1+.08*x.tal[k]);
  for(const k of G.rel||[]){const e=RELS[k]&&RELS[k].e;if(!e)continue;for(const q of['crit','dodge'])if(e[q])p[q]+=e[q]}if(G.rel&&G.rel.length){for(const q of['dmg','spd','rate','ss','cdr','abdmg','cap'])p[q]*=relSum(q);p.rg=(p.rg||1)*relSum('rg')}}
 return p}}
/* portée des objets : « rg » change la distance ; la vitesse des tirs seule ne la change pas */
{const o=mst;mst=function(m){const s=o(m);if(!(G.rel&&G.rel.length&&G.team&&G.team.includes(m)))return s;const ss=relSum('ss'),rg=relSum('rg');const r0=s.ss*s.range;s.range*=rg/ss;if(rg>1&&s.ss*s.range>REACH_MAX)s.range=Math.max(REACH_MAX,r0/ss)/s.ss;return s}}
{const o=addXp;addXp=function(m,x){const n=G.team&&G.team.includes(m)?talOn(m,'ment',1):0;return o(m,n?Math.round(x*(1+.15*n)):x)}}
/* Cupule ratée : perdue contre un mur, ou créature qui se libère */
function recupBall(k,x,y){const n=Math.min(3,talOn(null,'recu'));if(!n||Math.random()>=.2*n)return false;G.balls[k]=(G.balls[k]||0)+1;txt(x,y-18,'Cupule récupérée','#7af0c0');pickSnd('ball');return true}
/* ---- objets de boss ---- */
const RELS={
 griffe:{n:'Griffe d\'obsidienne',u:'Force +20 %',v:'Vitesse −12 %',e:{dmg:1.2,spd:.88}},
 sablierR:{n:'Sablier renversé',u:'Cadence +20 %',v:'Force −12 %',e:{rate:1.2,dmg:.88}},
 plume:{n:'Plume de martinet',u:'Vitesse +15 %',v:'PV max −2',e:{spd:1.15,hp:-2}},
 coeurP:{n:'Cœur de pierre',u:'PV max +4',v:'Vitesse −10 %',e:{hp:4,spd:.9}},
 longue:{n:'Longue-vue fêlée',u:'Portée +30 %',v:'Cadence −12 %',e:{rg:1.3,rate:.88}},
 ressort:{n:'Ressort rouillé',u:'Vitesse des tirs +35 %',v:'Portée −10 %',e:{ss:1.35,rg:.9}},
 enclume:{n:'Enclume de poche',u:'Force +15 %',v:'Vitesse des tirs −20 %',e:{dmg:1.15,ss:.8}},
 masque:{n:'Masque de Croquette',u:'Coups critiques +12 %',v:'PV max −3',e:{crit:.12,hp:-3}},
 bougie:{n:'Bougie noire',u:'Capacités : dégâts +30 %',v:'Cadence −12 %',e:{abdmg:1.3,rate:.88}},
 montre:{n:'Montre trop pressée',u:'Capacités : recharge +25 %',v:'PV max −3',e:{cdr:1.25,hp:-3}},
 trefle:{n:'Trèfle fané',u:'Esquive +12 %',v:'Force −12 %',e:{dodge:.12,dmg:.88}},
 aimantR:{n:'Aimant tordu',u:'Chances de capture +20 %',v:'Vitesse −10 %',e:{cap:1.2,spd:.9}},
 /* extrêmes : à débloquer par des succès */
 gourde:{n:'Gourde percée',u:'PV max +8',v:'Force −25 %',e:{hp:8,dmg:.75}},
 metronome:{n:'Métronome fou',u:'Cadence +35 %',v:'Portée −30 %',e:{rate:1.35,rg:.7}},
 lentille:{n:'Lentille noire',u:'Portée +50 %',v:'Vitesse −20 %',e:{rg:1.5,spd:.8}},
 de:{n:'Dé pipé',u:'Coups critiques +25 %',v:'Force −20 %',e:{crit:.25,dmg:.8}},
 ailes:{n:'Ailes de papier',u:'Vitesse +30 %',v:'PV max −4',e:{spd:1.3,hp:-4}},
 totem:{n:'Totem',u:'Force +25 % avec un type commun',v:'Force −15 % sinon',e:{clan:1}},
 gant:{n:'Gant de fer',u:'Force +35 %',v:'Plus aucun nouveau tir modifié',e:{dmg:1.35,noTir:1}},
 couronne:{n:'Couronne fêlée',u:'Force +45 %',v:'PV max divisés par 2',e:{dmg:1.45,hpK:.5}}};
/* les objets s'additionnent entre eux (+20 % et +15 % = +35 %) ; une stat ne descend jamais sous 40 % */
const relSum=q=>Math.max(.4,(G.rel||[]).reduce((t,k)=>t+(q==='dmg'&&k==='totem'?(clanOn()?.25:-.15):RELS[k]&&RELS[k].e[q]?RELS[k].e[q]-1:0),1));
const noTir=()=>(G.rel||[]).includes('gant');
const relOk=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(RELS,k);
function relRoll(){const l=Object.keys(RELS).filter(k=>!(G.rel||[]).includes(k)&&!isLockedU('rel',k)).map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]);return l.slice(0,3).map(x=>x[1])}
/* PV max des objets (jamais sous 3) : appliqués une fois à chacun, y compris aux nouveaux venus */
function relSync(){if(!G.team)return;let w=0,K=1;for(const k of G.rel||[]){w+=RELS[k].e.hp||0;K*=RELS[k].e.hpK||1}for(const m of G.team){const b=m.max-(m.relHp||0),n=Math.max(Math.round((b+w)*K)-b,Math.min(0,3-b)),d=n-(m.relHp||0);if(!d)continue;m.relHp=n;m.max=Math.max(1,m.max+d);m.hp=m.ko?m.hp:clamp(m.hp+Math.max(0,d),1,m.max)}}
function relDrop(r){let L=(r.rel3||[]).filter(k=>relOk(k)&&!(G.rel||[]).includes(k));for(const k of relRoll())if(L.length<3&&!L.includes(k))L.push(k);/* en haut de la salle, loin de l'escalier, sans boucher la porte du haut */const X=nb(r,0,-1)?[-300,-140,140]:[-190,0,190];L.slice(0,3).forEach((k,i)=>r.pick.push({...pickSpot(r,CX+X[i],IY0+64),k:'rel',id:k,ped:true,grp:'rel',t0:performance.now()}));if(L.length&&waitGroup(r,'rel').some(waitNear))msg('Trois objets vont apparaître : écarte-toi des socles')}
function relTake(r,p){if(!p.arm)return;const E=RELS[p.id];p.dead=true;(G.rel=G.rel||[]).push(p.id);know('r:'+p.id);relSync();burst(p.x,p.y-10,'#f2c14e',30,200);burst(p.x,p.y-10,'#ffffff',14,140);jingle('level');txt(p.x,p.y-54,E.n+' !','#f2c14e');msg(`${E.n} pour toute l'équipe : ${E.u}, ${E.v}`);for(const q of r.pick)if(q!==p&&q.grp===p.grp){q.dead=true;burst(q.x,q.y-10,'#9a90a8',14,100)}saveRun()}
{const o=genFloor;genFloor=function(...a){const x=o.apply(this,a);for(const r of Object.values(G.rooms||{}))if(r.type==='boss'&&!r.rel3)r.rel3=relRoll();return x}}
{const o=update;update=function(dt){o(dt);if(!G.team||!G.rooms)return;relSync();const r=R();/* on ne prend un objet qu'après s'en être écarté : pas de choix par accident à la fin du combat */if(r&&r.pick)for(const p of r.pick)if(p.k==='rel'&&!p.arm&&dist(p.x,p.y,P.x,P.y)>P.r+24)p.arm=1}}
/* salle au trésor : un tir (4 fois sur 10), une breloque (3) ou une CT (3) */
function treasureDrop(r){const x=Math.random(),tir=[...tirList(),...Object.keys(TIRX).filter(k=>UNLOCK['tir:'+k]&&!lockedId(k))];/* tirs gagnés en succès compris */if(x<.4&&tir.length&&!noTir()){const a=act(),l=tir.filter(id=>(!a||!a.pas.includes(id))&&!(G.cts||[]).includes(id));r.pick.push({x:CX,y:CY,k:'tir',id:pick(l.length?l:tir),ped:true});msg('Salle au trésor : un tir ! Ramasse-le, puis choisis dans le Sac qui l\'apprend');return}
 const c=x<.7?rollCharm():null;if(c){r.pick.push({x:CX,y:CY,k:'charm',id:c,ped:true});msg('Salle au trésor : une breloque repose sur un piédestal');return}r.pick.push({x:CX,y:CY,k:'ct',id:rollCT(),ped:true});msg('Salle au trésor : une CT repose sur un piédestal')}
/* ---- sauvegarde ---- */
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team||!s.team)return;s.rel=[...(G.rel||[])];s.team.forEach((t,i)=>{const m=G.team[i];if(m){t.tal={...(m.tal||{})};t.relHp=m.relHp||0}});Store.saveProgress()}}
function talClean(t){const o={};if(t&&typeof t==='object')for(const k of Object.keys(t).slice(0,60)){const A=talGet('K:'+k);if(A&&A.k!=='ent'&&t[k]>=1)o[k]=Math.min(TAL_MAX,Math.round(+t[k]))}return o}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&Array.isArray(x.team)){r.rel=Array.isArray(x.rel)?[...new Set(x.rel.filter(relOk))]:[];r.team.forEach((m,i)=>{const q=x.team[i]||{};m.tal=talClean(q.tal);m.relHp=Number.isInteger(q.relHp)&&Math.abs(q.relHp)<99?q.relHp:0})}return r}}
{const o=newGame;newGame=function(id,snap){o(id,snap);G.rel=snap&&Array.isArray(snap.rel)?[...snap.rel]:[];G.team.forEach((m,i)=>{const q=snap&&snap.team[i];m.tal=q&&q.tal?{...q.tal}:m.tal||{};m.relHp=q&&q.relHp||0});relSync();saveRun()}}
/* une fusion garde les meilleurs rangs de ses deux parents */
{const o=fuse;fuse=function(r,i,j){const a=G.team[i],b=G.team[j],z=o(r,i,j);if(z&&z.ok&&a&&b){const n=G.team.find(m=>m!==a&&m!==b&&m.id===z.out.id&&!m.tal);if(n){n.tal={};for(const p of[a,b])for(const k in p.tal||{})n.tal[k]=Math.max(n.tal[k]||0,p.tal[k]);relSync();saveRun()}}return z}}
/* ---- dessin ---- */
function relIcon(k,x,y,s){const Q=RELPX[k];if(!Q)return;const X=Math.round(x-8*s),Y=Math.round(y-8*s);for(let i=0;i<256;i++){const c=Q.d.charCodeAt(i);if(c!==46){ctx.fillStyle=Q.p[c-97];ctx.fillRect(X+(i%16)*s,Y+(i>>4)*s,s,s)}}}
function talMedal(A,x,y,r,key){ctx.save();const q=Math.round(r);ctx.fillStyle='#10121e';ctx.fillRect(x-q-3,y-q,2*q+6,2*q);ctx.fillRect(x-q,y-q-3,2*q,2*q+6);ctx.fillStyle=A.c;ctx.fillRect(x-q,y-q+3,2*q,2*q-6);ctx.fillRect(x-q+3,y-q,2*q-6,2*q);ctx.fillStyle=A.team?'#12352e':'#3a2810';ctx.fillRect(x-q+3,y-q+3,2*q-6,2*q-6);
 if(A.ty)typeSym(ctx,A.ty,r*.62,TD[A.ty].c,ctx.translate(x,y));else if(A.k==='ent')statIcon(A.s,x,y,r/24);else{const g=A.T.g,s=Math.max(2,Math.floor((2*r-10)/9)),w=g[0].length;ctx.fillStyle='#fff6e0';g.forEach((l,j)=>{for(let i=0;i<w;i++)if(l[i]==='w')ctx.fillRect(Math.round(x-w*s/2)+i*s,Math.round(y-g.length*s/2)+j*s,s,s)})}
 ctx.restore();if(key){const kx=x-r*.85,ky=y-r*.85;ctx.fillStyle='#2a2138';ctx.fillRect(kx-8,ky-8,16,15);ctx.strokeStyle='#c98a2b';ctx.lineWidth=1;ctx.strokeRect(kx-8,ky-8,16,15);ctx.fillStyle='#e8def5';ctx.font=F(10.5,700);ctx.textAlign='center';ctx.fillText(key,kx,ky+3.5)}}
/* étiquette « Individuel » / « Équipe » ; renvoie sa largeur */
function talTag(x,y,team){const s=team?'Équipe':'Individuel';ctx.font=F(11,700);ctx.textAlign='left';const w=ctx.measureText(s).width+12;ctx.fillStyle=team?TC2:TC1;ctx.fillRect(x,y,w,17);ctx.fillStyle='#1b1422';ctx.fillText(s,x+6,y+12.5);return w}
function pedBase(x,y){ctx.fillStyle='#10121e';ctx.fillRect(x-24,y+3,48,24);ctx.fillStyle='#4a3d5c';ctx.fillRect(x-21,y+6,42,6);ctx.fillStyle='#6a5a80';ctx.fillRect(x-21,y+6,42,3);ctx.fillStyle='#3a2f48';ctx.fillRect(x-18,y+12,36,12)}
function pedLabel(x,y,L){ctx.textAlign='center';for(const[s,c,z,dy]of L){ctx.font=F(z,700);ctx.fillStyle='#0b0810';ctx.fillText(s,x+1,y+dy+1);ctx.fillStyle=c;ctx.fillText(s,x,y+dy)}}
function drawRelPick(p,t){const E=RELS[p.id];if(!E)return;const b=Math.round(Math.sin(t*2.6+p.x)*2);glowAt(p.x,p.y-14,46,'242,193,78',.28+.1*Math.sin(t*3));pedBase(p.x,p.y);relIcon(p.id,p.x,p.y-22+b,3);pedLabel(p.x,p.y,[[E.n,'#f2c14e',13,42],[E.u,'#8af0a0',12,57],[E.v,'#ff8a7a',12,72]])}
function drawTirPick(p,t){const A=pasGet(p.id);if(!A)return;const b=Math.round(Math.sin(t*2.6)*2);glowAt(p.x,p.y-10,44,'255,159,104',.35+.1*Math.sin(t*3));pedBase(p.x,p.y);drawCT(p.id,p.x,p.y-16+b,1.7);ctx.font=F(12);const L=pouvLines(A.desc,250).slice(0,3);pedLabel(p.x,p.y,[[A.n,'#ff9f68',14,44],...L.map((l,i)=>[l,'#e8dff5',12,60+i*15])])}
/* ---- encyclopédie ---- */
{const o=encyCats;encyCats=function(){const l=o();l.push({k:'tal',n:'Talents',list:Object.keys(TALS).map(k=>{const T=TALS[k],id='K:'+k+(T.ty?':feu':T.st?':dmg':''),A=talGet(id);return{key:'k:'+k,n:T.n,d:T.ty?T.d(1,'feu').replace(/type Feu/,'un type précis')+(T.team?'':'')+', par rang':T.st?'2 points d\'un coup dans une stat':T.d(1)+(['peau','prot'].includes(k)?'':', par rang'),tag:T.team?'Équipe':'Individuel',c:A.c,ic:()=>talMedal(A,32,32,20)}})});
 l.push({k:'rel',n:'Objets de boss',list:Object.keys(RELS).map(k=>({key:'r:'+k,n:RELS[k].n,d:`${RELS[k].u}, mais ${RELS[k].v}. Pour toute l'équipe.`,tag:'Boss vaincu',c:'#f2c14e',ic:()=>relIcon(k,32,32,3)}))});return l}}
/* ---- mode test : dans l'onglet « Pouvoirs » (avec la fusion) ---- */
const TST_TAL=['Talents et objets',[['Choisir une carte de niveau',()=>{const m=act();m.offers.push(makeOffer(m));tstSay('Une offre de plus : F, onglet Progression')}],['Un talent au hasard',()=>{const m=act(),id=pick(talPool(m));learnTal(m,id);tstSay(talGet(id).n)}],['3 objets de boss ici',()=>{const r=R();if(r.type==='boss'){tstSay('Quitte d\'abord la salle du boss');return}r.pick=(r.pick||[]).filter(p=>p.k!=='rel');relDrop(r);tstSay('Choisis un socle')}],['Tous les objets de boss',()=>{G.rel=Object.keys(RELS);relSync();tstSay('Tous les objets sont à toi')}],['Retirer les objets',()=>{G.rel=[];relSync();tstSay('Objets retirés')}],['Trésor : un tir ici',()=>{const r=R();r.pick=r.pick||[];r.pick.push({x:CX,y:CY+40,k:'tir',id:pick(tirList()),ped:true});tstSay('Un tir sur son piédestal')}]]];
TST_TABS[TST_TABS.indexOf('Fusion')]='Pouvoirs';
{const o=tstCols;tstCols=function(){return tstTab===TST_TABS.indexOf('Pouvoirs')?[...TST_ACTS.slice(-2),TST_TAL]:o()}}
