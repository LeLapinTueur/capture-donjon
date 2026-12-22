/* Capture Donjon — jeu/labo.js */
/* ================= le sous-sol : « Projet L » (quête de Lupior, étape 2) =================
   Actif quand G.lab.st==='lab' (G.floor===10). On y arrive par l'ascenseur, seul avec sa créature.
   · 8 salles : hall de l'ascenseur, 4 combats (dont 2 grandes salles), salle des cuves (à part), salle de soin, salle de Lupior.
   · Lasers de sécurité (salles de combat non nettoyées) : ils balaient la salle à rythme fixe, en pointillés avant de s'allumer.
   · Téléporteurs : dalles par paires de couleur ; on arrive sur la jumelle, il faut en descendre pour repartir.
   · Ennemis : 2 ou 3 créatures échappées (surtout Psy, Spectre, Ténèbres) et des drones de sécurité.
   · Salle des cuves : une cuve contient une créature vivante, tirée à la création de l'étage (1/3 rare ; sinon au hasard
     avec 1/16 de chromatique, 1/8 avec le Prisme). On brise le verre en tirant. Une seule capture au laboratoire : elle
     part droit au bestiaire, jamais dans l'équipe.
   · Tomber ici n'est pas une défaite : la victoire est acquise, on finit sur l'écran de victoire. */
const LABF=10,LBP=3;
const labOn=()=>{const L=G&&(G.lab||LABW);return!!(L&&L.st==='lab'&&G.floor===LABF)};
BIOMES.labo={n:'Projet L',floor:'#8d94a4',wall:'#59606e',line:'rgba(255,255,255,.08)',rock:['#7c8494','#3b404b','#c8d0de'],pit:'rgba(150,110,240,.5)',door:'#b79cff'};
{const o=biomeOf;biomeOf=function(f){return f===LABF&&labOn()?'labo':o(f)}}
MAPC.soin=MAPC.soin||'#2a6a4a';MAPC.cuves='#4a2f8a';
const LAB_NOTES=['Jour 12 : le Sujet L dort toujours. Ses rêves font trembler les lampes.','Jour 31 : on lui a présenté une équipe de quatre. Il n\'a même pas ouvert les yeux.','Jour 58 : Sujet L : refuse toute équipe.','Jour 74 : quand il fait un cauchemar, les créatures des cuves deviennent violettes.','Jour 90 : il n\'obéit qu\'à un égal.','Jour 101 : il a copié la créature du gardien. Trait pour trait.','Jour 102 : nous fermons le laboratoire. Personne ne doit le réveiller.'];
/* ---- plan de l'étage ---- */
{const o=genFloor;genFloor=function(){if(!labOn())return o();genLab()}}
function genLab(){const K=(x,y)=>x+','+y,seq=[['combat'],['combat','wide'],['combat'],['combat','big'],['soin'],['legende']];let rs=null;
 const alone=(m,x,y,from)=>!DIRS.some(([p,q])=>{const k=K(x+p,y+q);return m[k]&&k!==from});
 for(let att=0;att<400&&!rs;att++){const m={'0,0':{gx:0,gy:0,type:'start'}},path=[];let x=0,y=0,ok=true;
  for(const[ty,sz]of seq){let done=false;for(let a=0;a<24&&!done;a++){const[dx,dy]=pick(DIRS),nx=x+dx,ny=y+dy;if((x===0&&y===0&&dx===1)||m[K(nx,ny)]||!alone(m,nx,ny,K(x,y)))continue;const r={gx:nx,gy:ny,type:ty};if(sz)r.sz=sz;m[K(nx,ny)]=r;path.push(r);x=nx;y=ny;done=true}if(!done){ok=false;break}}
  if(!ok)continue;
  /* la salle des cuves : une impasse accrochée à l'une des salles de combat */
  const cs=[];for(const r of path.slice(1,4))for(const[dx,dy]of DIRS){const nx=r.gx+dx,ny=r.gy+dy;if(!m[K(nx,ny)]&&alone(m,nx,ny,K(r.gx,r.gy)))cs.push([nx,ny])}
  if(!cs.length)continue;const[cx,cy]=pick(cs);m[K(cx,cy)]={gx:cx,gy:cy,type:'cuves'};rs=m}
 if(!rs){rs={'0,0':{gx:0,gy:0,type:'start'}};seq.forEach(([ty,sz],i)=>{rs[K(-1-i,0)]={gx:-1-i,gy:0,type:ty,...(sz?{sz}:{})}});rs[K(-3,-1)]={gx:-3,gy:-1,type:'cuves'}}
 for(const r of Object.values(rs))r.cleared=!['combat','legende'].includes(r.type);
 const st=rs['0,0'];st.visited=true;st.shopHint=1;
 /* les carnets, dans l'ordre où l'on avance */
 const cb=Object.values(rs).filter(r=>r.type==='combat'),by=t=>Object.values(rs).find(r=>r.type===t);[st,...cb,by('cuves'),by('soin')].forEach((r,i)=>r.note=i===5?3:i===6?6:i<3?i:i+1);
 /* la créature de la cuve, tirée maintenant (pas de nouveau tirage en rechargeant) */
 {const v=by('cuves'),rare=Math.random()<1/3,pool=DEX.filter(d=>rare?d.tier==='rare':!isMythe(d));v.wid=pick(pool.length?pool:DEX.filter(d=>!isMythe(d))).id;const pr=(G.team||[]).some(m=>m.held==='prisme')?2:1;v.wsh=rare?rollShiny():(!!G.forceShiny||Math.random()<pr/16);v.vat={n:0,st:'shut'}}
 G.rooms=rs;G.roomsFloor=G.floor;G.trap=null;G.rumor=false}
/* ---- arrivée (fin de la descente en ascenseur) ---- */
function enterLab(){G.lab={st:'lab',cap:false,roll:Math.random(),clean:0,nC:4};G.desc=null;G.mode='play';G.floor=LABF;G.won=true;G.trap=null;
 for(const m of G.team){m.endured=false;m.berried=false;m.ups=0;m.capMsg=false;if(!m.ko)m.hp=Math.min(m.max,m.hp+2);if(xpFull(m)){m.xp=0;levelUp(m)}}
 genLab();enter('0,0',null);P.x=IX1-60;P.y=CY;P.ax=-1;P.ay=0;updCam(true);G.labIn=performance.now();resumePlay();saveRun();
 atkSnd('thud');msg('L\'ascenseur se verrouille derrière toi…');setTimeout(()=>{if(labOn()&&G.mode==='play')msg('Quelque chose dort, tout au bout de ce laboratoire')},2600)}
/* ---- salles ---- */
{const o=initRoom;initRoom=function(r){if(!labOn())return o(r);initLabRoom(r)}}
function labSpecies(){const dark=d=>hasT(d,'psy')||hasT(d,'spectre')||hasT(d,'tenebres'),all=DEX.filter(d=>!isMythe(d)&&SIX.includes(d.type)&&(d.stage||1)>=2),pool=Math.random()<.8?all.filter(dark):all;return pick(pool.length?pool:all).id}
function initLabRoom(r){r.init=true;r.enemies=[];r.pick=[];r.items=[];r.tp=[];r.lz=[];r.lt=0;genLabGrid(r);
 if(r.type==='combat'){const big=!!r.sz,far=(x,y)=>dist(x,y,P.x,P.y)>210;
  for(let i=0,n=big?3:2+(Math.random()<.4?1:0);i<n;i++){const[x,y]=freeCell(r,far),L=rollLvl();r.enemies.push(mkMonEnemy(labSpecies(),x,y,L.l+1,L.elite||Math.random()<.15))}
  for(let i=0,n=big?2:1;i<n;i++){const[x,y]=freeCell(r,far);r.enemies.push(mkEnemy('drone',x,y,rollLvl().l))}
  /* lasers : un par salle, deux (croisés) dans la plus grande */
  const v0=r.sz==='wide'||Math.random()<.6;r.lz.push({v:v0,ph:Math.random(),off:0});if(r.sz==='big')r.lz.push({v:!v0,ph:Math.random(),off:1.9});
  const cols=['#4ae0ff','#ff9f43'],gap=big?380:260,okP=(x,y)=>[[IX0,CY],[IX1,CY],[CX,IY0],[CX,IY1]].every(([a,b])=>dist(x,y,a,b)>105),used=[];
  for(let k=0;k<(big?2:1);k++){const fr=(x,y)=>okP(x,y)&&used.every(u=>dist(u[0],u[1],x,y)>100),a=freeCell(r,fr);used.push(a);const b=freeCell(r,(x,y)=>fr(x,y)&&dist(x,y,a[0],a[1])>gap);used.push(b);if(dist(a[0],a[1],b[0],b[1])>gap)r.tp.push({c:cols[k],a,b})}}
 if(r.type==='soin')r.pick.push({x:CX+100,y:CY+20,k:'superball',t0:performance.now()})}
/* grille : le seul obstacle est « 1 » (petites cuves et caisses) ; les flaques violettes sont décoratives */
function genLabGrid(r){const N=COLS*ROWS,mc=(COLS-1)/2,mr=(ROWS-1)/2;
 for(let tries=0;tries<60;tries++){const g=new Array(N).fill(0);r.grid=g;r.reach=null;const prot=new Set();
  for(let k=0;k<2;k++){prot.add(mr*COLS+k);prot.add(mr*COLS+COLS-1-k);prot.add(k*COLS+mc);prot.add((ROWS-1-k)*COLS+mc)}for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)prot.add((mr+b)*COLS+mc+a);prot.add(4*COLS+7);
  const put=(c,w)=>{const i=w*COLS+c;if(c>=0&&w>=0&&c<COLS&&w<ROWS&&!prot.has(i))g[i]=1};
  if(r.type==='cuves'){for(const c of[1,3,5])for(const w of[1,ROWS-2]){put(c,w);put(COLS-1-c,w)}}
  else if(r.type==='combat'){const n=r.sz==='big'?8:r.sz?6:4;for(let k=0;k<n;k++){const c=ri(2,COLS-3),w=ri(1,ROWS-2),h=Math.random()<.5,len=ri(1,3);for(let j=0;j<len;j++)put(c+(h?j:0),w+(h?0:j))}}
  else if(r.type==='soin'||r.type==='start'){put(1,1);put(COLS-2,1);put(1,ROWS-2);put(COLS-2,ROWS-2)}
  if(connected(r))return}
 r.grid=new Array(N).fill(0);connected(r)}
/* ---- drone de sécurité : il te suit du regard, vise, puis tire droit ---- */
EK.drone={n:5,r:14,fly:1};EXP.drone=4;ECOL.drone='#9aa4b0';
function updDrone(r,e,dt){e.t+=dt;const a=Math.atan2(P.y-e.y,P.x-e.x),d=dist(e.x,e.y,P.x,P.y),sl=(e.slow>0?.5:1)*(e.para>0?.2:1)*(e.frz>0?.4:1);
 if(e.st==='aim'){e.at-=dt*(e.para>0?.4:1);if(e.at>.22)e.aim=a;if(e.at<=0){e.st='idle';e.cd=rnd(1.9,2.6);shotLv=e.lvl;for(const v of[330,370])eshot(e.x+Math.cos(e.aim)*14,e.y+Math.sin(e.aim)*14,e.aim,v,'#ff5040',false,'acier',6);atkSnd('zap',e.x,e.y);e.x-=Math.cos(e.aim)*6;e.y-=Math.sin(e.aim)*6}return}
 e.aim=a;const k=d>260?1:d<170?-1:0,s=62*e.sf*sl;e.side=e.side||(Math.random()<.5?-1:1);if(Math.random()<dt*.3)e.side*=-1;
 e.x=clamp(e.x+(Math.cos(a)*k-Math.sin(a)*.7*e.side)*s*dt,IX0+18,IX1-18);e.y=clamp(e.y+(Math.sin(a)*k+Math.cos(a)*.7*e.side)*s*dt,IY0+18,IY1-18);
 e.cd-=dt*(e.para>0?.4:1);if(e.cd<=0){e.st='aim';e.at=.75;atkSnd('blip',e.x,e.y)}
 if(d<e.r+P.r-4)hurt('acier',e.lvl,e)}
{const o=updEnemy;updEnemy=function(r,e,dt){if(e.kind==='drone'){updDrone(r,e,dt);return}o(r,e,dt)}}
function drawDrone(e){const p=LBP,t=performance.now()/1000,y0=e.y-10+Math.sin(t*3+e.t)*3,q=v=>Math.round(v/p)*p,X=q(e.x),Y=q(y0);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(e.x,e.y+16,13,4,0,0,7);ctx.fill();
 if(e.st==='aim'){const lock=e.at<=.22;ctx.strokeStyle=lock?'rgba(255,80,64,.9)':`rgba(255,80,64,${.25+.3*Math.abs(Math.sin(t*16))})`;ctx.lineWidth=lock?3:1.5;ctx.beginPath();ctx.moveTo(e.x,y0);ctx.lineTo(e.x+Math.cos(e.aim)*900,e.y+Math.sin(e.aim)*900);ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();ctx.beginPath();ctx.moveTo(e.x,y0);ctx.lineTo(e.x+Math.cos(e.aim)*900,y0+Math.sin(e.aim)*900);ctx.stroke();ctx.restore()}
 const fl=e.flash>0,sp0=Math.floor(t*20)%2;for(const s of[-1,1]){ctx.fillStyle='#3b404b';ctx.fillRect(X+s*18-p/2-(s<0?p:0),Y-9,p*2,9);ctx.fillStyle=sp0?'rgba(220,230,250,.75)':'rgba(220,230,250,.35)';ctx.fillRect(X+s*18-(sp0?12:6),Y-12,sp0?24:12,p)}
 for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const d=Math.hypot(i/5.2,j/4.2);if(d>1)continue;ctx.fillStyle=fl?'#fff':d>.84?'#23262e':j<-1?'#d8deea':j>2?'#6a7282':'#a4acbc';ctx.fillRect(X+i*p,Y+j*p,p,p)}
 ctx.fillStyle='#14161c';ctx.fillRect(X-9,Y-3,21,9);const ex=q(Math.cos(e.aim||0)*6),ey=q(Math.sin(e.aim||0)*2);ctx.fillStyle=e.st==='aim'&&Math.floor(t*14)%2?'#fff':'#ff5040';ctx.fillRect(X-p+ex+p/2-1.5,Y+ey,p*2,p*2);
 ctx.fillStyle=Math.floor(t*2)%2?'#ff5040':'#7a1a14';ctx.fillRect(X,Y-15,p,p)}
{const o=drawEnemy;drawEnemy=function(e){if(e.kind==='drone'){drawDrone(e);enemyTags(e);return}o(e)}}
/* ---- lasers : allumés 2,3 s, éteints 1,5 s (dont .7 s d'annonce en pointillés) ---- */
const LZ_CY=3.8,LZ_OFF=1.5;
function laserAt(r,l){const lo=l.v?IX0+40:IY0+40,hi=l.v?IX1-40:IY1-40,len=hi-lo,u=((r.lt*88/len+l.ph*2)%2+2)%2,c=((r.lt-l.off)%LZ_CY+LZ_CY)%LZ_CY;return{p:lo+len*(u<1?u:2-u),on:c>=LZ_OFF&&r.lt>LZ_OFF,warn:c>=LZ_OFF-.7&&c<LZ_OFF}}
function labUpd(dt){const r=R();if(!r)return;
 if((r.type==='combat'||r.type==='legende')&&!r.cleared&&(r.lz||[]).length){r.lt=(r.lt||0)+dt;for(const l of r.lz||[]){const s=laserAt(r,l);if(s.on&&!l.was)atkSnd('buzz',l.v?s.p:P.x,l.v?P.y:s.p,.5);l.was=s.on;if(s.on&&Math.abs((l.v?P.x:P.y)-s.p)<P.r*.6+3)hurt(null,lvlRef())}}
 /* téléporteurs */
 let on=null;for(const T of r.tp||[])for(const[A,B]of[[T.a,T.b],[T.b,T.a]])if(dist(P.x,P.y+8,A[0],A[1])<21)on=[A,B,T.c];
 if(!on)G.tpLk=false;else if(!G.tpLk){G.tpLk=true;const[A,B,c]=on;burst(A[0],A[1],c,22,170);P.x=B[0];P.y=B[1]-8;P.trail=[];P.inv=Math.max(P.inv,.25);burst(B[0],B[1],c,22,170);atkSnd('warble');(G.tpFx=G.tpFx||[]).push({x:A[0],y:A[1],c,t0:performance.now()},{x:B[0],y:B[1],c,t0:performance.now()})}
 if(r.type==='cuves')vatUpd(r);
 if(r.type==='soin'&&!r.healed){r.healed=true;let n=0;for(const m of G.team)if(!m.ko&&m.hp<m.max){m.hp=m.max;n++}burst(P.x,P.y,'#7ad15a',22,160);jingle('level');msg(n?'La borne de soin fonctionne encore : ta créature est soignée':'La borne de soin clignote doucement');setTimeout(()=>{if(labOn()&&R()===r)msg('Une Super Cupule t\'attend : la prochaine porte est celle du Sujet L')},1800)}
 if(r.type==='legende'){if(typeof lupRoom==='function')lupRoom(r,dt);else if(!r.cleared){r.lw=(r.lw||0)+dt;if(!r.said&&r.lw>.8){r.said=1;atkSnd('warble');msg('Le Sujet L ouvre les yeux… (le combat contre Lupior arrive bientôt)')}if(r.lw>5.5){r.cleared=true;labOut('wait')}}}}
{const o=update;update=function(dt){o(dt);if(!labOn())return;try{if(G.mode==='play')labUpd(dt)}catch(e){logErr('labo',e)}if(G.mode==='over')labOut('ko')}}
/* aucune créature sauvage ne surgit ici, sauf celle de la cuve */
{const o=spawnWild;spawnWild=function(r,fid){if(labOn()&&r.type==='combat'&&!fid){clearRoom(r);return}o(r,fid)}}
/* l'œuf n'éclot pas au laboratoire ; une salle nettoyée sans une plaie compte pour la chance de chromatique */
{const o=clearRoom;clearRoom=function(r){if(!labOn())return o(r);const was=r.cleared,eg=G.egg;G.egg=null;try{o(r)}finally{G.egg=eg}if(!was&&r.type==='combat'){atkSnd('thud');if((G.bossHits||0)===G.lab.hits0)G.lab.clean=(G.lab.clean||0)+1}}}
{const o=enter;enter=function(k,d){o(k,d);if(labOn()){if(G.lab)G.lab.hits0=G.bossHits||0;G.tpLk=true;G.tpFx=[]}}}
/* ---- la cuve vivante ---- */
function vatUpd(r){const v=r.vat;if(!v||v.st!=='shut')return;const x=CX,y=CY;
 {const d=dist(P.x,P.y,x,y+4),m=40+P.r;if(d<m){const a=d>1?Math.atan2(P.y-y-4,P.x-x):Math.PI/2;P.x=x+Math.cos(a)*m;P.y=y+4+Math.sin(a)*m}}
 if(!v.said&&dist(P.x,P.y,x,y)<190){v.said=1;cry(sp(r.wid),false,.4);msg('Quelque chose bouge dans cette cuve… (tire sur le verre pour la briser)')}
 for(const b of G.pb){if(b.l<=0||!b.own||Math.abs(b.x-x)>40+b.r||b.y<y-84||b.y>y+30)continue;b.l=0;v.n++;v.hitT=performance.now();burst(b.x,b.y,'#e8e0ff',10,130);atkSnd('tink',x,y);G.shake=Math.max(G.shake||0,.08);if(v.n>=6){vatOpen(r);return}}}
function vatOpen(r){const v=r.vat;v.st='open';G.pb=[];for(let k=0;k<3;k++)burst(x0r(),CY-40+k*20,k%2?'#b79cff':'#ffffff',26,260);G.shake=.35;atkSnd('ring');atkSnd('thud');r.encSeen=false;spawnWild(r,r.wid);const w=r.wild;if(w&&!w.pers)w.pers='calme';openEncounter(r,'wild')}
const x0r=()=>CX+rnd(-24,24);
/* une seule capture au laboratoire, droit au bestiaire */
{const o=finishCap;finishCap=function(r){if(!labOn()||(r.wild&&r.wild.lup))return o(r);const w=r.wild,n=G.team.slice();LABCAP=true;try{o(r)}finally{LABCAP=false}G.team=n;G.pending=null;if(G.mode==='release')G.mode='play';G.lab.cap=true;if(r.vat)r.vat.st='done';msg(G.test?`${sp(w.id).name} : mode test, elle n'est pas inscrite au bestiaire`:`${sp(w.id).name} est libre : elle rejoint ton bestiaire`);saveRun()}}
let LABCAP=false;{const o=msg;msg=function(t){if(LABCAP&&/^Capturé !/.test(t))return;o(t)}}
/* ---- sortir du laboratoire : K.O. ou fin ; jamais une défaite ---- */
{const o=jingle;jingle=function(k){if(k==='over'&&labOn())return;o(k)}}
const LO_END=6;
{const o=hurt;hurt=function(...q){const x=o(...q);if(G.mode==='over'&&labOn())labOut('ko');return x}}
function labOut(why){const m=act();if(m&&m.ko){m.ko=false;m.hp=1}G.mode='descend';G.desc={labOut:why,t:0,id:m.id,sh:m.shiny,lsh:!!(G.lupF&&G.lupF.sh),hideP:true};G.noFire=false;for(const k in keys)keys[k]=false;mouse.down=false;atkSnd('warble');clearRun()}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.labOut){o(dt);return}d.t+=dt;if(d.t>=LO_END)winNow()}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.labOut){if(d.t>1)d.t=LO_END;return}o()}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.labOut){o();return}const t=d.t,k=Math.min(1,t/1.1),p=LBP;ctx.fillStyle=`rgba(12,6,28,${k})`;ctx.fillRect(0,0,W,H);if(t<1)return;const a=Math.min(1,(t-1)/.7,(LO_END-t)/.5);ctx.save();ctx.globalAlpha=Math.max(0,a);
 const y=H*.5-(t-1)*9,g=ctx.createRadialGradient(SCX,y,10,SCX,y,190);g.addColorStop(0,'rgba(183,156,255,.5)');g.addColorStop(1,'rgba(183,156,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<26;i++){const u=(t*.25+i*.137)%1,an=i*2.4;ctx.fillStyle=i%3?'#d8ccff':'#ffffff';ctx.fillRect(Math.round((SCX+Math.cos(an)*(30+(i*17)%90))/p)*p,Math.round((y+80-u*190)/p)*p,p,p)}
 if(d.labOut==='cap'){drawMon(ctx,sp(150),SCX+62,y-10,2.6,{sh:d.lsh,dir:'front',noShadow:true})}
 drawMon(ctx,sp(d.id),SCX-(d.labOut==='cap'?62:0),y,2.2,{sh:d.sh,still:true,dir:'front',hurt:d.labOut==='ko'});ctx.textAlign='center';ctx.fillStyle='#d8ccff';ctx.font=F(18,700);
 const L=d.labOut==='cap'?['Lupior vous accompagne vers la lumière.','« Un seul ami suffit », semble dire son regard.']:d.labOut==='fuite'?['Il n\'a pas voulu te suivre… mais il ne t\'oubliera pas.','Une lueur violette vous ramène à la surface.']:d.labOut==='ko'?['Une lueur violette vous enveloppe et vous ramène à la surface…','La grotte est libre. Mais tout en bas, quelqu\'un s\'est rendormi.']:['Il vous regarde un long moment, puis referme les yeux…','Une lueur violette vous ramène à la surface.'];
 ctx.fillText(L[0],SCX,H*.5+110);ctx.globalAlpha=Math.max(0,Math.min(a,(t-2.2)/.7));ctx.fillStyle='#8a7da0';ctx.font=F(15,600);ctx.fillText(L[1],SCX,H*.5+140);ctx.restore()}}
/* ================= décor ================= */
const LBC={};
/* petite cuve ou caisse, posée sur sa case (dessinée dans le fond) */
function labProp(g,x,y,h){const p=LBP,px=(a,b,w,q,c)=>{g.fillStyle=c;g.fillRect(x+a*p,y+b*p,w*p,q*p)},vat=h%3!==0;
 px(1,14,14,2,'rgba(0,0,0,.35)');
 if(!vat){px(1,2,14,13,'#2c3039');px(2,3,12,3,'#9aa2b2');px(2,6,12,8,'#6a7282');px(2,9,12,1,'#4a505c');px(7,6,2,8,'#4a505c');px(3,4,2,1,'#e0a020');px(11,4,2,1,'#e0a020');return}
 const br=h%5===2,top=-7;px(1,11,14,4,'#2c3039');px(2,11,12,1,'#9aa2b2');px(2,12,12,2,'#59606e');px(4,12,3,1,br?'#ff5040':'#7ad15a');
 if(!br){px(1,top,14,3,'#2c3039');px(2,top,12,1,'#9aa2b2');px(2,top+1,12,1,'#59606e')}
 for(let j=top+3;j<11;j++)for(let i=2;i<14;i++){const ed=i===2||i===13;if(br&&j<5+((i*7)%4))continue;if(br&&!ed&&j<8)continue;const n=volNoise(x+i,y+j,5);px(i,j,1,1,ed?'#cbb8ff':i===4&&j<6?'#a88cf0':n>.7?'#7a52d8':'#5e3cb4')}
 if(!br){const s=h%4;for(let j=0;j<8;j++)for(let i=-3;i<=3;i++)if(Math.hypot(i/3.2,(j-4)/(3+s*.4))<1)px(8+i,j+2,1,1,'#2a1658');if(s===1){px(5,1,1,2,'#2a1658');px(11,1,1,2,'#2a1658')}}
 else for(let k=0;k<5;k++)px(1+((h>>k)%14),14+k%2,1,1,'#cbb8ff')}
function labCanvas(r){const key=r.gx+','+r.gy+':'+r.type+COLS+'x'+ROWS+':'+r.grid.join('');if(LBC[key])return LBC[key];const p=LBP,B=TS/p,cv=document.createElement('canvas'),up=8*p;cv.width=COLS*TS;cv.height=ROWS*TS+up;const g=cv.getContext('2d');g.translate(0,up);const sd=(r.gx*37+r.gy*11+77)&1023,RN=mulberry(sd+5),px=(x,y,c)=>{g.fillStyle=c;g.fillRect(x*p,y*p,p,p)},PAL=r.type==='legende'?['#c2c7d4','#c9cedb','#d0d5e1','#c5cad7']:['#878e9f','#8d94a5','#939aab','#8a91a2'];
 for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++){const b=PAL[Math.floor(volNoise(c,w,sd)*3.99)],ox=c*B,oy=w*B,dk=volNoise(c*3+1,w*3+2,sd+9);g.fillStyle=dk<.12?'#747b8c':b;g.fillRect(ox*p,oy*p,TS,TS);
  for(let k=0;k<B;k++){px(ox+k,oy,'#a9b0c0');px(ox,oy+k,'#a3aabb');px(ox+k,oy+B-1,'#666d7d');px(ox+B-1,oy+k,'#6c7383')}
  for(let k=0;k<5;k++)px(ox+1+Math.floor(RN()*(B-2)),oy+1+Math.floor(RN()*(B-2)),RN()<.5?'#7a8192':'#9fa6b6');
  if(dk>.86){let x=ox+3+Math.floor(RN()*8),y=oy+2;for(let k=0;k<9;k++){px(x,y,'#565d6c');y++;if(RN()<.6)x+=RN()<.5?-1:1}}}
 /* flaques violettes, bandes de danger devant les portes */
 for(let k=0;k<(r.sz?5:3);k++){const x0=4+RN()*(COLS*B-8),y0=4+RN()*(ROWS*B-8),rx=4+RN()*6,ry=2+RN()*4;for(let y=-ry-1;y<=ry+1;y++)for(let x=-rx-1;x<=rx+1;x++){const d=Math.hypot(x/rx,y/ry)+volNoise(Math.round(x0+x)>>1,Math.round(y0+y)>>1,sd+3)*.3;if(d<1)px(Math.round(x0+x),Math.round(y0+y),d>.82?'#5a4590':(x+y|0)%7===0?'#a88cf0':'#6d52b4')}}
 const mx=COLS*B/2,my=ROWS*B/2,hz=(x,y)=>px(x,y,Math.floor((x+y)/3)%2?'#e0a020':'#2c3039');
 for(const[dx,dy]of DIRS)if(nb(r,dx,dy))for(let k=-13;k<13;k++)for(let q=0;q<2;q++)dx?hz(dx<0?q:COLS*B-1-q,Math.round(my+k)):hz(Math.round(mx+k),dy<0?q:ROWS*B-1-q);
 for(let w=0;w<ROWS;w++)for(let c=0;c<COLS;c++)if(r.grid[w*COLS+c]===1)labProp(g,c*TS,w*TS,(c*73+w*151+sd)%997+(r.type==='cuves'?0:0));
 return LBC[key]=cv}
/* murs de métal riveté */
function labWalls(){const key='W'+COLS+'x'+ROWS;let cv=LBC[key];if(!cv){const p=LBP;cv=document.createElement('canvas');cv.width=worldW();cv.height=worldH();const g=cv.getContext('2d'),X0=IX0-WT,Y0=IY0-WT,X1=IX1+WT,Y1=IY1+WT,f=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},RN=mulberry(COLS*7+ROWS);
  f(X0,Y0,X1-X0,Y1-Y0,'#4a515f');
  const pan=(x,y,w,h)=>{const c=RN()<.18?'#525a69':RN()<.3?'#636b7b':'#5a6271';f(x,y,w,h,'#2c3039');f(x+p,y+p,w-p*2,h-p*2,c);f(x+p,y+p,w-p*2,p,'#7c8494');f(x+p,y+h-p*2,w-p*2,p,'#3b404b');for(const a of[x+p*2,x+w-p*3])for(const b of[y+p*3,y+h-p*4])f(a,b,p,p,'#a4acbc')};
  for(let x=X0;x<X1;x+=72){const w=Math.min(72,X1-x);pan(x,Y0,w,WT-3);pan(x,IY1+3,w,WT-3)}for(let y=IY0;y<IY1;y+=72){const h=Math.min(72,IY1-y);pan(X0,y,WT-3,h);pan(IX1+3,y,WT-3,h)}
  /* câbles et rebord */
  for(const[c,o]of[['#2a2438',0],['#6a3a4a',6],['#3a5a6a',12]])for(let x=X0;x<X1;x+=p)f(x,Y0+15+o+Math.round(Math.sin((x+o*40)*.013)*2)*p,p,p,c);
  f(IX0-p,IY0-p,IX1-IX0+p*2,p,'#c8d0de');f(IX0-p,IY1,IX1-IX0+p*2,p,'#7c8494');f(IX0-p,IY0,p,IY1-IY0,'#9aa2b2');f(IX1,IY0,p,IY1-IY0,'#9aa2b2');LBC[key]=cv}
 ctx.drawImage(cv,0,0)}
{const o=drawStoneWalls;drawStoneWalls=function(B){if(labOn())labWalls();else o(B)}}
{const o=drawBiomeWalls;drawBiomeWalls=function(r,t){if(!labOn())o(r,t)}}
{const o=drawBiomeFloor;drawBiomeFloor=function(r,t){if(!labOn())o(r,t)}}
{const o=drawTorches;drawTorches=function(t){if(!labOn())o(t)}}
{const o=drawFloorTex;drawFloorTex=function(r){if(!labOn())o(r)}}
/* portes : deux battants de métal, un voyant (rouge fermé, vert ouvert) et un signe pour les salles à part */
{const o=drawCaveDoor;drawCaveDoor=function(r,cx,cy,rot,mark,time,seed,kind){if(!labOn()){o(r,cx,cy,rot,mark,time,seed,kind);return}
 const p=LBP,hw=39,ot=r.openT?clamp((performance.now()-r.openT)/380,0,1):1,k=r.cleared?ot:0,n=G.doorN,h2=WT/2;ctx.save();ctx.translate(Math.round(cx),Math.round(cy));ctx.rotate(rot);
 ctx.fillStyle='#23262e';ctx.fillRect(-hw-12,-h2,hw*2+24,WT);ctx.fillStyle='#8a92a2';ctx.fillRect(-hw-9,-h2+p,9,WT-p);ctx.fillRect(hw,-h2+p,9,WT-p);ctx.fillRect(-hw-9,-h2+p,hw*2+18,9);ctx.fillStyle='#c8d0de';ctx.fillRect(-hw-9,-h2+p,p,WT-p);ctx.fillRect(-hw-9,-h2+p,hw*2+18,p);
 ctx.fillStyle='#0c0914';ctx.fillRect(-hw,-h2+12,hw*2,WT-12);const g=ctx.createLinearGradient(0,h2,0,-h2+12);g.addColorStop(0,'rgba(183,156,255,.28)');g.addColorStop(1,'rgba(183,156,255,0)');ctx.fillStyle=g;ctx.fillRect(-hw,-h2+12,hw*2,WT-12);
 const s=Math.round(hw*(1-k)/p)*p;if(s>0)for(const d of[-1,1]){const x=d<0?-hw:hw-s;ctx.fillStyle='#59606e';ctx.fillRect(x,-h2+12,s,WT-12);ctx.fillStyle='#7c8494';ctx.fillRect(x,-h2+12,s,p);ctx.fillStyle='#e0a020';for(let q=0;q<WT-12;q+=9)ctx.fillRect(d<0?x+s-6:x,-h2+12+q,6,4)}
 const c=k>=1?'#7ad15a':'#ff5040';ctx.fillStyle='#23262e';ctx.fillRect(-15,-h2,30,12);ctx.fillStyle=c;ctx.fillRect(-9,-h2+p,18,6);
 const T=n&&['cuves','soin','legende'].includes(n.type)?n.type:null;if(T){ctx.rotate(-rot);const ox=Math.sin(rot)*-(h2+15)*-1,oy=-Math.cos(rot)*(h2+15);labSign(T,rot===0||Math.abs(rot-Math.PI)<.1?hw+24:0,rot===0||Math.abs(rot-Math.PI)<.1?0:-hw-24,time)}
 ctx.restore()}}
function labSign(T,x,y,t){const p=LBP,q=(i,j,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+i*p,y+j*p,w*p,h*p)};q(-5,-5,10,10,'#23262e');q(-4,-4,8,8,T==='soin'?'#e8f4e8':T==='cuves'?'#2e1a62':'#1a1026');
 if(T==='soin'){q(-1,-3,2,6,'#3aa050');q(-3,-1,6,2,'#3aa050')}else if(T==='cuves'){q(-2,-3,4,1,'#cbb8ff');q(-2,-2,4,4,'#8a62e8');q(-2,2,4,1,'#cbb8ff')}else{const c=Math.sin(t*3)>0?'#ff7a6a':'#ff5040';q(-2,-3,2,6,c);q(-2,2,4,1,c)}}
{const o=roomIcon;roomIcon=function(r,ix,iy,sz,big){if(r.type==='cuves'){ctx.fillStyle='#cbb8ff';ctx.fillRect(ix-3*sz,iy-5*sz,6*sz,1.6*sz);ctx.fillRect(ix-3*sz,iy+3.4*sz,6*sz,1.6*sz);ctx.fillStyle='#8a62e8';ctx.fillRect(ix-2.4*sz,iy-3.4*sz,4.8*sz,6.8*sz);return}o(r,ix,iy,sz,big)}}
/* la grande cuve : verre, liquide, silhouette vivante ; se fissure à chaque tir */
const LBS={};
function labSil(id,sz,s,al){const k=id+':'+s;if(LBS[k])return LBS[k];const q=document.createElement('canvas');q.width=q.height=sz;const h=q.getContext('2d');drawMon(h,sp(id),sz/2,sz*.62,s,{still:true,dir:'front',noShadow:true,noAura:true});h.globalCompositeOperation='source-atop';h.fillStyle=`rgba(24,10,56,${al})`;h.fillRect(0,0,sz,sz);return LBS[k]=q}
function drawBigVat(x,y,o){const p=LBP,t=performance.now()/1000,w=o.w||84,h=o.h||126,L=Math.round((x-w/2)/p)*p,Tp=Math.round((y+18-h)/p)*p,f=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(a,b,c,d)};
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+27,w*.62,14,0,0,7);ctx.fill();
 f(L-9,y+12,w+18,18,'#23262e');f(L-6,y+12,w+12,p,'#c8d0de');f(L-6,y+15,w+12,12,'#59606e');f(L+6,y+18,15,6,o.open?'#ff5040':Math.sin(t*4)>0?'#7ad15a':'#3a6a2a');for(let k=0;k<4;k++)f(L+w-30+k*6,y+18,p,6,'#a4acbc');
 if(o.open){for(let i=0;i<w;i+=p){const q=6+((i*13)%5)*p;if(i<6||i>w-9||(i*7)%11<3)f(L+i,y+12-q,p,q,'#cbb8ff')}for(let k=0;k<16;k++)f(L-24+((k*47)%(w+48)),y+30+((k*17)%5)*p,p*(1+k%2),p,k%3?'#cbb8ff':'#ffffff');return}
 const g=ctx.createRadialGradient(x,y-h*.4,10,x,y-h*.4,h);g.addColorStop(0,'rgba(150,110,255,.35)');g.addColorStop(1,'rgba(150,110,255,0)');ctx.fillStyle=g;ctx.fillRect(x-h,y-h*1.5,h*2,h*2);
 f(L,Tp+15,w,h-21,'#4a2f96');for(let j=0;j<h-24;j+=p*4){const dx=Math.sin(t*1.2+j*.08)*6;f(L+12+Math.round(dx/p)*p,Tp+18+j,w-30,p,'rgba(168,140,240,.16)')}
 const S=o.sz||150,q=labSil(o.id,S,o.s||1.9,o.al==null?.8:o.al),bob=Math.sin(t*1.6)*4;ctx.save();ctx.beginPath();ctx.rect(L,Tp+15,w,h-21);ctx.clip();ctx.imageSmoothingEnabled=false;ctx.drawImage(q,x-S/2,Math.round(y-h*.32-S*.5+bob));
 for(let k=0;k<9;k++){const u=(t*.3+k*.137)%1;f(Math.round((L+9+((k*29)%(w-18)))/p)*p,Math.round((y+12-u*(h-30))/p)*p,p,p,`rgba(230,220,255,${.8*(1-u)})`)}
 if(o.eyes>0)for(const s of[-1,1]){const ex=x+s*o.ex,ey=y-h*.32+o.ey+bob;const g2=ctx.createRadialGradient(ex,ey,1,ex,ey,30);g2.addColorStop(0,`rgba(230,170,255,${.8*o.eyes})`);g2.addColorStop(1,'rgba(230,170,255,0)');ctx.fillStyle=g2;ctx.fillRect(ex-30,ey-30,60,60);f(Math.round(ex/p)*p-6,Math.round(ey/p)*p-p,12,Math.max(1,Math.round(2*o.eyes))*p,'#fff')}
 ctx.restore();
 f(L,Tp+15,p*2,h-21,'#cbb8ff');f(L+w-p*2,Tp+15,p*2,h-21,'#a890e8');f(L+12,Tp+24,p,h*.45,'rgba(255,255,255,.55)');f(L+18,Tp+24,p,h*.2,'rgba(255,255,255,.35)');
 const RN=mulberry(77);for(let k=0;k<(o.n||0);k++){let a=L+15+RN()*(w-30),b=Tp+30+RN()*(h-60);const an=RN()*6.28;for(let j=0;j<9;j++){f(Math.round(a/p)*p,Math.round(b/p)*p,p,p,'#ffffff');a+=Math.cos(an+(RN()-.5))*p*1.4;b+=Math.sin(an+(RN()-.5))*p*1.4}}
 f(L-9,Tp-3,w+18,18,'#23262e');f(L-6,Tp,w+12,p,'#c8d0de');f(L-6,Tp+p,w+12,9,'#59606e');
 if(o.sh&&Math.sin(t*1.7)>.75)shinySparkle(x,y-h*.35,1.6,t);
 if(o.hit&&performance.now()-o.hit<90)f(L,Tp+15,w,h-21,'rgba(255,255,255,.45)')}
function labVat(r){const v=r.vat;if(v)drawBigVat(CX,CY,{id:r.wid,sh:r.wsh,n:v.n,hit:v.hitT,open:v.st!=='shut'})}
/* la borne de soin */
function drawLabPod(t){const p=LBP,x=CX,y=CY-12,f=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(x+a*p,y+b*p,c*p,d*p)};const g=ctx.createRadialGradient(x,y,8,x,y,110);g.addColorStop(0,`rgba(122,209,90,${.28+.08*Math.sin(t*3)})`);g.addColorStop(1,'rgba(122,209,90,0)');ctx.fillStyle=g;ctx.fillRect(x-110,y-110,220,220);
 for(let j=-6;j<=6;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i/12,j/6);if(d>1)continue;f(i,j,1,1,d>.88?'#23262e':d>.76?'#c8d0de':d>.6?'#59606e':(Math.abs(i)<=1&&Math.abs(j)<=3)||(Math.abs(j)<=1&&Math.abs(i)<=4)?'#eaffea':'#4aa84a')}
 for(let k=0;k<8;k++){const u=(t*.4+k/8)%1,a=k*2.4;ctx.fillStyle=`rgba(190,255,170,${1-u})`;ctx.fillRect(Math.round((x+Math.cos(a)*24)/p)*p,Math.round((y-u*48)/p)*p,p,p)}}
/* néons au plafond : allumés, l'un d'eux grésille */
function neonLit(k,t){if(k%3===1){const n=Math.sin(t*31+k*7)*Math.sin(t*13.7+k);return n>-.35||Math.sin(t*.7+k)>.2?1:.15}return k%5===4?.12:1}
function neonXs(){const o=[];for(let x=IX0+TS*1.5;x<IX1-TS;x+=TS*4)if(Math.abs(x+36-CX)>84)o.push(x);return o}
/* écrans muraux : on s'approche pour lire */
const consX=()=>CX+TS*2.6;/* entre la porte et la mini-carte */
function drawConsole(r,t){if(r.note==null)return;const p=LBP,x=Math.round(consX()/p)*p,y=IY0-39,f=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(x+a*p,y+b*p,c*p,d*p)};f(-12,0,24,13,'#1a1c22');f(-11,1,22,11,'#12332e');const n=Math.floor(t*6)%20;for(let j=0;j<4;j++)f(-9,2+j*2,Math.min(j===3?n:14+((j*5+r.note*3)%5),18),1,j===3?'#bfffe0':'#4ad0a0');f(-3,13,6,1,'#59606e');
 ctx.fillStyle=`rgba(74,224,160,${.10+.03*Math.sin(t*9)})`;ctx.fillRect(x-45,IY0,90,36)}
function drawLabNote(r,t){if(r.note==null)return;const x=consX(),d=dist(P.x,P.y,x,IY0+20);if(d>120)return;const s='« '+LAB_NOTES[r.note]+' »',a=Math.min(1,(120-d)/30),w=270;ctx.save();ctx.globalAlpha=a;ctx.font=F(13,600);const L=[];let c='';for(const m of s.split(' ')){if(ctx.measureText(c+m).width>w-28){L.push(c.trim());c=''}c+=m+' '}L.push(c.trim());const h=20+L.length*18,bx=clamp(x-w/2-40,CAM.x+8,CAM.x+W-w-8),by=IY0+44;
 ctx.fillStyle='#0a1512';ctx.fillRect(bx,by,w,h);ctx.fillStyle='#4ad0a0';ctx.fillRect(bx,by,w,3);ctx.fillRect(bx,by+h-3,w,3);ctx.fillRect(bx,by,3,h);ctx.fillRect(bx+w-3,by,3,h);ctx.textAlign='left';ctx.fillStyle='#c8ffe6';L.forEach((l,i)=>ctx.fillText(l,bx+14,by+23+i*18));ctx.restore()}
function drawPad(x,y,c,t){const p=LBP,q=v=>Math.round(v/p)*p;ctx.fillStyle='#23262e';ctx.beginPath();for(let j=-4;j<=4;j++){const w=Math.round(8*Math.sqrt(1-(j/4.6)**2));ctx.fillRect(q(x)-w*p,q(y)+j*p,w*p*2,p)}for(let k=0;k<20;k++){const a=k/20*6.283+t*1.4;ctx.fillStyle=k%5<3?c:'#59606e';ctx.fillRect(q(x+Math.cos(a)*18),q(y+Math.sin(a)*9),p,p)}
 const pu=.5+.5*Math.sin(t*4);ctx.fillStyle=c;ctx.globalAlpha=.45+.4*pu;ctx.fillRect(q(x)-6,q(y)-3,12,6);ctx.globalAlpha=1;for(let k=0;k<4;k++){const u=(t*.7+k/4)%1;ctx.globalAlpha=(1-u)*.8;ctx.fillRect(q(x+Math.cos(k*1.9)*12),q(y-u*30),p,p*2)}ctx.globalAlpha=1}
function drawLabRoom(r){const t=performance.now()/1000,cv=labCanvas(r);ctx.drawImage(cv,IX0,IY0-24);
 neonXs().forEach((x,k)=>{const l=r.type==='legende'&&typeof lupNeon==='function'?lupNeon(k,t):neonLit(k+r.gx+20,t);ctx.fillStyle='#23262e';ctx.fillRect(x-3,IY0-15,78,12);ctx.fillStyle=l>.5?'#f8f6ff':'#6a6a80';ctx.fillRect(x,IY0-12,72,6);if(l>.5){const g=ctx.createRadialGradient(x+36,IY0+30,10,x+36,IY0+30,170);g.addColorStop(0,'rgba(235,230,255,.22)');g.addColorStop(1,'rgba(235,230,255,0)');ctx.fillStyle=g;ctx.fillRect(x-140,IY0,350,200)}});
 drawConsole(r,t);if(r.type==='start')drawLift(.001,t,false);
 for(const T of r.tp||[])for(const a of[T.a,T.b])drawPad(a[0],a[1],T.c,t);
 if(r.type==='soin')drawLabPod(t);
 if(r.type==='cuves'&&(P.y>=CY-4||(r.vat&&r.vat.st!=='shut')))labVat(r);
 if(r.type==='legende'&&typeof lupFloor==='function')lupFloor(r,t);else if(r.type==='legende')drawBigVat(CX,CY-20,{id:150,w:120,h:186,sz:220,s:2.6,al:.93,eyes:clamp(((r.lw||0)-.8)/.6,0,1),ex:12,ey:-24});
 if(G.trap&&G.trap.k===G.cur)drawStairs(G.trap,t)}
{const o=drawRoom;drawRoom=function(r){o(r);if(labOn())try{drawLabRoom(r)}catch(e){logErr('laboD',e)}}}
function drawLaser(r,l){const s=laserAt(r,l),p=LBP,q=v=>Math.round(v/p)*p,a0=l.v?IY0:IX0,a1=l.v?IY1:IX1,x=q(s.p);
 const em=(a,d)=>{const X=l.v?x-9:a+(d<0?-15:0),Y=l.v?a+(d<0?-15:0):x-9;ctx.fillStyle='#23262e';ctx.fillRect(X,Y,l.v?21:15,l.v?15:21);ctx.fillStyle='#e0a020';ctx.fillRect(X+p,Y+p,(l.v?21:15)-6,(l.v?15:21)-6);ctx.fillStyle=s.on?'#fff':s.warn?'#ff5040':'#7a1a14';ctx.fillRect(X+(l.v?9:6),Y+(l.v?6:9),p,p)};em(a0,-1);em(a1,1);
 const ln=(w,c)=>{ctx.fillStyle=c;l.v?ctx.fillRect(x-w/2+1.5,a0,w,a1-a0):ctx.fillRect(a0,x-w/2+1.5,a1-a0,w)};
 if(s.on){ln(27,'rgba(255,60,50,.16)');ln(15,'rgba(255,60,50,.35)');ln(6,'#ff5040');ln(3,'#ffe8e0')}
 else if(s.warn){ctx.fillStyle='rgba(255,80,64,.75)';for(let a=a0;a<a1;a+=18)l.v?ctx.fillRect(x,a,p,9):ctx.fillRect(a,x,9,p)}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!labOn()){o(r,t);return}const ww=worldW(),wh=worldH(),p=LBP;
 if(r.type==='cuves'&&r.vat&&r.vat.st==='shut'&&P.y<CY-4)labVat(r);
 if(r.type==='combat'&&!r.cleared)for(const l of r.lz||[])drawLaser(r,l);
 const now=performance.now();G.tpFx=(G.tpFx||[]).filter(f=>now-f.t0<450);for(const f of G.tpFx){const u=(now-f.t0)/450;ctx.globalAlpha=1-u;ctx.fillStyle=f.c;ctx.fillRect(Math.round((f.x-15*(1-u))/p)*p,f.y-150,30*(1-u),150);ctx.globalAlpha=1}
 /* poussière et pénombre violette */
 for(let k=0;k<26;k++){const s=(k*.137+t*.03)%1,x=(k*97.3)%ww+Math.sin(t*.5+k)*20,y=TOP+s*(wh-TOP);ctx.fillStyle='rgba(230,225,255,.3)';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p)}
 const dk=r.type==='legende'?.5:.3,g=ctx.createRadialGradient(P.x,P.y,90,P.x,P.y,430);g.addColorStop(0,`rgba(16,8,38,${dk*.35})`);g.addColorStop(1,`rgba(16,8,38,${dk*1.5})`);ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh+200);
 drawLabNote(r,t);
 if(G.labIn){const u=(now-G.labIn)/900;if(u<1){ctx.fillStyle=`rgba(240,236,250,${1-u})`;ctx.fillRect(-200,0,ww+400,wh+200)}else G.labIn=0}}}
/* ---- musique : nappes lentes et bips de machines ---- */
TRK.labo={bpm:70,drum:'none',idrum:'soft',amb:true,echo:true,lead:'triangle',gain:.6,bars:[
 ['Am','E6 . . . - - - - - - - - B5 . - -'],['Am','- - - - - - - - E6 . E6 . - - - -'],['F','C6 . . . . . . . A5 . . . . . . .'],['F','- - - - E6 . . . - - - - - - - -'],
 ['Dm','D6 . . . - - - - F5 . . . . . . .'],['Dm','- - - - - - - - A5 . A5 . - - - -'],['E','B5 . . . . . . . G#5 . . . . . . .'],['E','- - - - - - - - - - - - D6 . B5 .'],
 ['Am','A5 . . . C6 . . . B5 . . . E5 . . .'],['C','G5 . . . . . . . - - - - E6 . - -'],['F','A5 . . . . . . . C6 . . . F5 . . .'],['E','G#5 . . . . . . . . . . . - - - -']]};
TRK.labo.bars=TRK.labo.bars.map(([c,l,m])=>({c,t:l.split(' '),cm:m?m.split(' '):null}));
{const o=musicWant;musicWant=function(){const m=o();if(!labOn()||!G.team||!['play','talk','test','menu','pause','rules','options','achv'].includes(G.mode)||m===null)return m;const r=G.rooms&&R();if(!r||r.wild)return m;SND.intense=!r.cleared&&!!(r.enemies&&r.enemies.some(e=>e.hp>0));if(r.type==='legende')return null;return'labo'}}
/* ---- mode test ---- */
TST_ACTS[0][1].push(['Étage Projet L',()=>{G.tstLup='labo';tstSay('Tu arrives au sous-sol en fermant ce menu')}]);
TST_ACTS[2][1].push(['Salle des cuves (Projet L)',()=>{G.tstLup='cuves';tstSay('La salle des cuves s\'ouvre en fermant ce menu')}]);
function tstLab(type){G.test=true;G.leg=null;G.pension=null;G.team=[act()];G.act=0;enterLab();if(type){const r=Object.values(G.rooms).find(r=>r.type===type);G.labIn=0;enter(r.gx+','+r.gy,null);P.y=IY1-50}}
{const o=closeTest;closeTest=function(){const L=G.tstLup;if(L!=='labo'&&L!=='cuves'){o();return}G.tstLup=null;o();tstLab(L==='cuves'?'cuves':null)}}
