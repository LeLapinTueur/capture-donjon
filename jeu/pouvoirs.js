/* Capture Donjon — jeu/pouvoirs.js */
/* ================= capacités (pouvoirs actifs, 2 emplacements : A et E) ================= */
const AB={
 normal:[['Ruée','dash',{d:170,m:2},6,'Fonce droit devant, invincible, et blesse au passage'],['Ultralaser','beam',{len:620,w:18,m:5},10,'Rayon dévastateur en ligne droite'],['Cri','nova',{r:120,m:1.5,kb:3},7,'Onde autour de toi qui repousse les ennemis']],
 feu:[['Lance-flammes','stream',{dur:1.2,spread:.3,spd:320,life:.45,m:.5,fx:'burn'},8,'Cône de flammes pendant 1,2 s'],['Boule de feu','proj',{n:1,spd:300,r:13,m:3,life:1.4,ex:{r:60,m:1.5},fx:'burn'},6,'Grosse boule qui explose à l\'impact'],['Danse flamme','orbit',{n:3,dur:5,rad:42,m:.8,fx:'burn'},10,'3 flammes tournent autour de toi pendant 5 s']],
 eau:[['Hydrocanon','beam',{len:520,w:24,m:4},9,'Jet d\'eau qui traverse tout'],['Vague','nova',{r:140,m:1.5,kb:5},7,'Grande vague qui repousse fort'],['Bulles d\'O','proj',{n:6,spread:.6,spd:260,r:7,m:.8,life:1,fx:'slow'},5,'6 bulles en éventail qui ralentissent']],
 plante:[['Fouet liane','nova',{r:95,m:2.5,kb:1},5,'Coup circulaire de lianes'],['Tranch\'herbe','proj',{n:3,spread:.25,spd:380,r:8,m:1.2,life:1.1,pierce:true},5,'3 feuilles tranchantes qui traversent'],['Synthèse','buff',{heal:2},18,'Rend 2 PV · se recharge en nettoyant des salles']],
 elec:[['Tonnerre','strike',{m:2.5,fx:'para',pc:.5,top:2},12,'La foudre frappe les 2 ennemis les plus forts de la salle'],['Étincelle','dash',{d:150,m:1.5,fx:'para',pc:.6},5,'Ruée électrique qui paralyse'],['Champ électrique','orbit',{n:4,dur:4,rad:48,m:.7,fx:'para',pc:.3},10,'4 étincelles tournent autour de toi']],
 glace:[['Blizzard','nova',{r:150,m:1,fx:'frz'},9,'Tempête de neige qui gèle autour de toi'],['Laser glace','beam',{len:520,w:14,m:3,fx:'frz'},8,'Rayon gelant en ligne droite'],['Armure de glace','buff',{shield:3},14,'Invulnérable pendant 3 s']],
 combat:[['Poing ruée','dash',{d:180,m:3},6,'Charge poing en avant'],['Onde de choc','nova',{r:110,m:2.5,kb:4},7,'Frappe le sol autour de toi'],['Concentration','buff',{dmg:1.5,dur:5},14,'Dégâts ×1,5 pendant 5 s']],
 poison:[['Bombe toxique','proj',{n:1,spd:260,r:10,m:1.5,life:1.2,zone:{r:60,dur:3,m:.6}},7,'Bombe qui laisse un nuage toxique'],['Nuage toxique','zone',{at:'self',r:120,dur:4,m:.6,fx:'poison'},10,'Nuage empoisonné autour de toi pendant 4 s'],['Dard-venin','proj',{n:3,spread:.15,spd:480,r:5,m:1,life:.8,fx:'poison'},4,'3 dards rapides qui empoisonnent']],
 sol:[['Séisme','strike',{m:2.5,ground:true},12,'Frappe tous les ennemis au sol de la salle'],['Tunnel','dash',{d:220,m:0,ghost:true},6,'Passe sous terre, à travers les obstacles'],['Jet de sable','proj',{n:5,spread:.5,spd:300,r:6,m:.7,life:.7,fx:'slow'},5,'Gerbe de sable qui ralentit']],
 vol:[['Piqué','dash',{d:200,m:2.5},6,'Plonge sur les ennemis'],['Tornade','zone',{at:'aim',dist:160,r:60,dur:3,m:.8},9,'Tornade devant toi pendant 3 s'],['Vent arrière','buff',{spd:1.4,dur:5},12,'Vitesse ×1,4 pendant 5 s']],
 psy:[['Psyko','proj',{n:3,spread:.5,spd:260,r:9,m:1.6,life:2,home:4},6,'3 orbes qui cherchent leur cible'],['Téléport','blink',{d:200},5,'Téléportation instantanée devant toi'],['Protection','buff',{shield:3},14,'Invulnérable pendant 3 s']],
 insecte:[['Essaim','proj',{n:8,spread:1,spd:300,r:5,m:.6,life:1.6,home:3},6,'8 insectes qui fondent sur les ennemis'],['Plaie-croix','proj',{dirs:[.785,2.356,3.927,5.498],spd:360,r:8,m:1.5,life:.9,pierce:true},5,'4 lames en croix qui traversent'],['Hâte','buff',{rate:1.6,dur:5},13,'Cadence ×1,6 pendant 5 s']],
 roche:[['Éboulement','blast',{dist:170,r:75,m:3,delay:.5},9,'Rochers qui s\'écrasent devant toi'],['Lame de roc','nova',{r:100,m:2},7,'Pics de pierre autour de toi'],['Jet de pierres','proj',{n:3,spread:.3,spd:250,r:11,m:2.5,life:1,brk:true},6,'3 grosses pierres qui brisent les rochers']],
 spectre:[['Ball\'ombre','proj',{n:1,spd:260,r:13,m:3.5,life:2,home:2.5,pierce:true},7,'Boule d\'ombre chercheuse qui traverse'],['Disparition','buff',{shield:2.5,spd:1.3,dur:2.5},12,'Intouchable et plus rapide 2,5 s'],['Ombre portée','dash',{d:200,m:2,ghost:true},6,'Ruée à travers les obstacles']],
 dragon:[['Draco-souffle','stream',{dur:1,spread:.35,spd:300,life:.5,m:.7},8,'Souffle de dragon en cône'],['Colère','nova',{r:160,m:3,kb:3},12,'Explosion de rage autour de toi'],['Danse draco','buff',{dmg:1.3,spd:1.2,dur:6},15,'Dégâts ×1,3 et vitesse ×1,2 pendant 6 s']],
 tenebres:[['Morsure','dash',{d:140,m:3},5,'Bond et morsure'],['Vibrobscur','nova',{r:130,m:2},8,'Onde de ténèbres autour de toi'],['Feinte','proj',{n:1,spd:620,r:8,m:3,life:.8,pierce:true},5,'Coup fulgurant qui traverse']],
 acier:[['Luminocanon','beam',{len:620,w:20,m:4.5},10,'Rayon d\'acier en ligne droite'],['Gyroballe','orbit',{n:2,dur:5,rad:46,m:1.2},9,'2 disques tournent autour de toi'],['Mur de fer','buff',{shield:3},14,'Invulnérable pendant 3 s']],
 fee:[['Éclat magique','nova',{r:140,m:2},8,'Éclat de lumière autour de toi'],['Voix enjôleuse','proj',{n:6,spread:1.2,spd:240,r:7,m:.8,life:2,home:3.5},6,'6 cœurs chercheurs'],['Vœu','buff',{heal:3},20,'Rend 3 PV · se recharge en nettoyant des salles']]};
const KIND={dash:'Ruée',beam:'Rayon',nova:'Onde',stream:'Souffle',proj:'Projectiles',orbit:'Orbite',strike:'Frappe globale',buff:'Renfort',blast:'Impact',zone:'Zone',blink:'Téléportation'};
/* soins : rechargés par les salles nettoyées (3 pour son type, 5 hors type), jamais par le temps */
const isHealAb=A=>!!(A&&A.k==='buff'&&A.p&&A.p.heal),healRooms=(m,A)=>offType(m,A.ty)?5:3,abCdTxt=(m,A)=>isHealAb(A)?(m?`${healRooms(m,A)} salles`:'3 salles (5 hors type)'):`${m?abCd(m,A):A.cd} s`;
const abGet=id=>{const[t,i]=id.split(':');const a=AB[t]&&AB[t][+i];return a?{id,ty:t,n:a[0],k:a[1],p:a[2],cd:a[3],desc:a[4]}:null};
function abList(d){const l=[];for(const t of[d.type,d.type2])if(t&&AB[t])AB[t].forEach((a,i)=>{const id=t+':'+i;if(!(typeof lockedId==='function'&&lockedId(id)))l.push(id)});return l}
function learnLevels(d){const r=mulberry(d.id*131+7),L=[];for(let l=2+Math.floor(r()*3);l<=50;l+=4+(r()<.3?1:0))L.push(l);return L}
function makeOffer(m){const d=sp(m.id),sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};const caps=sh(abList(d).filter(id=>!m.ab.includes(id))),pas=sh(pasList(d).filter(id=>!m.pas.includes(id))),tir=sh(tirList().filter(id=>!m.pas.includes(id)));
 const out=[];for(const l of sh([caps,pas,tir]))if(l.length)out.push(l.shift());return sh([...out.slice(0,3),...sh([...caps,...pas,...tir]).slice(0,Math.max(0,3-out.length))])}
function foes(){const r=R(),l=r.enemies.filter(e=>e.hp>0&&!e.under&&!(e.ghost>0));if(r.wild&&!r.cap)l.push(r.wild);return l}
function abHit(t,dmg,ty,p,kx,ky){hit(t,{dmg,type:ty,fx:p.fx||null,pc:p.pc,vx:kx||0,vy:ky||0,own:true},t===R().wild)}
function novaAt(x,y,r,dmg,ty,p,col){G.fxr.push({x,y,R:8,max:r,l:.35,c:col||TD[ty].c});for(const e of foes())if(dist(x,y,e.x,e.y)<r+e.r){const a=Math.atan2(e.y-y,e.x-x),kb=(p.kb||0)*60;abHit(e,dmg,ty,p,Math.cos(a)*kb,Math.sin(a)*kb)}}
const OFF_DMG=.75,OFF_CD=1.4,offType=(m,ty)=>{if(m.held==='joker')return false;const d=sp(m.id);return ty!==d.type&&ty!==d.type2},abCd=(m,A)=>Math.round(A.cd*(offType(m,A.ty)?OFF_CD:1));
function useAbility(i){if(G.mode!=='play')return;const m=act(),id=m.ab[i];if(!id){if(G.hintCd<=0){msg(`Aucune capacité sur ${i?'E':'A'} : gagne des niveaux pour en apprendre (menu F)`);G.hintCd=3}return}
 if(m.cds[i]>0)return;const A=abGet(id);if(!A)return;if(isHealAb(A)){m.rcd=m.rcd||[0,0];if(m.rcd[i]>0){if(G.hintCd<=0){msg(`${A.n} se recharge : encore ${m.rcd[i]} salle${m.rcd[i]>1?'s':''} à nettoyer`);G.hintCd=2}return}if(m.hp>=m.max){if(G.hintCd<=0){msg(`${sp(m.id).name} a déjà tous ses PV`);G.hintCd=2}return}}const off=offType(m,A.ty),ty=A.ty,c=TD[ty].c,p=off&&A.k==='buff'?{...A.p,dur:A.p.dur&&A.p.dur*OFF_DMG,shield:A.p.shield&&A.p.shield*OFF_DMG,heal:A.p.heal}:A.p,base=monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*PS(m).abdmg*(off?OFF_DMG:1),ang=Math.atan2(P.ay,P.ax);m.cds[i]=isHealAb(A)?.6:abCd(m,A);if(isHealAb(A))m.rcd[i]=healRooms(m,A);txt(P.x,P.y-38,A.n,c);atkSnd({dash:'whoosh',blink:'warble',beam:'zap',nova:'thud',strike:'ring',stream:'breath',orbit:'chime',zone:'wind',blast:'rumble',buff:'chime',proj:'blip'}[A.k],null,null,A.k==='stream'?A.p.dur:A.k==='zone'?.6:A.k==='blast'?.5:0);
 switch(A.k){
 case'dash':P.dash={vx:Math.cos(ang)*620,vy:Math.sin(ang)*620,t:p.d/620,hit:new Set(),dmg:base*p.m,ty,p,ghost:!!p.ghost};burst(P.x,P.y,c,12);break;
 case'blink':{let tx=clamp(P.x+Math.cos(ang)*p.d,IX0+P.r,IX1-P.r),tyy=clamp(P.y+Math.sin(ang)*p.d,IY0+P.r,IY1-P.r);burst(P.x,P.y,c,14);if(blocked(R(),tx,tyy,P.r*.8,playerMask()))[tx,tyy]=snapWalk(R(),tx,tyy);P.x=tx;P.y=tyy;burst(P.x,P.y,c,14);P.inv=Math.max(P.inv,.3);break}
 case'beam':{const x1=P.x+Math.cos(ang)*p.len,y1=P.y+Math.sin(ang)*p.len;G.beams.push({x0:P.x,y0:P.y,x1,y1,w:p.w,l:.3,c});for(const e of foes()){const dx=x1-P.x,dy=y1-P.y,t=clamp(((e.x-P.x)*dx+(e.y-P.y)*dy)/(dx*dx+dy*dy),0,1);if(dist(e.x,e.y,P.x+dx*t,P.y+dy*t)<p.w/2+e.r)abHit(e,base*p.m,ty,p,Math.cos(ang)*40,Math.sin(ang)*40)}G.shake=.12;break}
 case'nova':novaAt(P.x,P.y,p.r,base*p.m,ty,p);G.shake=.1;break;
 case'strike':for(const e of (p.top?foes().sort((a,b)=>(b.lvl||0)-(a.lvl||0)||b.hp-a.hp).slice(0,p.top):foes())){if(p.ground&&e.fly)continue;G.bolts.push({x:e.x,y:e.y,l:.35,c});abHit(e,base*p.m,ty,p)}G.shake=.2;break;
 case'stream':G.streams.push({t:p.dur,acc:0,dmg:base*p.m,ty,p});break;
 case'orbit':G.orbs.push({t:p.dur,a:0,dmg:base*p.m,ty,p,cd:new Map()});break;
 case'zone':{const x=p.at==='self'?P.x:clamp(P.x+Math.cos(ang)*p.dist,IX0,IX1),y=p.at==='self'?P.y:clamp(P.y+Math.sin(ang)*p.dist,IY0,IY1);G.azones.push({x,y,r:p.r,t:p.dur,tick:0,dmg:base*p.m,ty,p,follow:p.at==='self'});break}
 case'blast':{const x=clamp(P.x+Math.cos(ang)*p.dist,IX0,IX1),y=clamp(P.y+Math.sin(ang)*p.dist,IY0,IY1);G.blasts.push({x,y,t:p.delay,d:p.delay,r:p.r,dmg:base*p.m,ty,p});break}
 case'buff':{const b=G.buff;if(p.heal){m.hp=Math.min(m.max,m.hp+p.heal);txt(P.x,P.y-22,'+'+p.heal+' PV','#7dff8a')}if(p.shield)b.shield=p.shield;if(p.spd){b.spd=p.dur;b.spdM=p.spd}if(p.rate){b.rate=p.dur;b.rateM=p.rate}if(p.dmg){b.dmg=p.dur;b.dmgM=p.dmg}burst(P.x,P.y,c,16);break}
 case'proj':{const dirs=p.dirs?p.dirs.map(d=>ang+d):Array.from({length:p.n},(_,k)=>ang+(p.n>1?(k/(p.n-1)-.5)*2*(p.spread||0):0));
  for(const a of dirs)G.pb.push({x:P.x+Math.cos(a)*16,y:P.y+Math.sin(a)*16,vx:Math.cos(a)*p.spd,vy:Math.sin(a)*p.spd,l:p.life,dmg:base*p.m,base,type:ty,pierce:!!p.pierce,home:p.home||0,brk:!!p.brk,bounce:0,r:p.r,hit:new Set(),fx:p.fx||null,col:c,ex:p.ex,zone:p.zone,ab:true,own:true});break}}}
function updAbilities(dt){const r=R();G.team.forEach(m=>{const k=PS(m).cdr;m.cds=m.cds.map(v=>Math.max(0,v-dt*k))});
 for(const k of['shield','spd','rate','dmg'])G.buff[k]=Math.max(0,(G.buff[k]||0)-dt);
 if(P.dash){const d=P.dash;d.t-=dt;P.inv=Math.max(P.inv,.12);const nx=P.x+d.vx*dt,ny=P.y+d.vy*dt;if(d.ghost){P.x=clamp(nx,IX0+P.r,IX1-P.r);P.y=clamp(ny,IY0+P.r,IY1-P.r)}else{moveP(d.vx*dt,d.vy*dt);if(R()!==r){P.dash=null;return}}
  if(d.dmg)for(const e of foes())if(!d.hit.has(e)&&dist(e.x,e.y,P.x,P.y)<e.r+P.r+6){d.hit.add(e);abHit(e,d.dmg,d.ty,d.p,d.vx*.08,d.vy*.08)}
  if(Math.random()<.6)G.parts.push({x:P.x,y:P.y,vx:0,vy:0,l:.3,c:d.ghost?'#7a6a50':TD[d.ty].c,r:4});if(d.t<=0){P.dash=null;fixPos()}}
 for(const s of G.streams){s.t-=dt;s.acc+=dt;while(s.acc>=.04){s.acc-=.04;const a=Math.atan2(P.ay,P.ax)+rnd(-s.p.spread,s.p.spread);G.pb.push({x:P.x+Math.cos(a)*16,y:P.y+Math.sin(a)*16,vx:Math.cos(a)*s.p.spd,vy:Math.sin(a)*s.p.spd,l:s.p.life,dmg:s.dmg,type:s.ty,pierce:true,home:0,bounce:0,r:7,hit:new Set(),fx:s.p.fx||null,col:TD[s.ty].c,ab:true,ember:true,own:true})}}G.streams=G.streams.filter(s=>s.t>0);
 for(const o of G.orbs){o.t-=dt;o.a+=dt*4.2;for(let k=0;k<o.p.n;k++){const a=o.a+k*Math.PI*2/o.p.n,x=P.x+Math.cos(a)*o.p.rad,y=P.y+Math.sin(a)*o.p.rad;for(const e of foes()){const nx=o.cd.has(e)?o.cd.get(e):1e9;if(o.t<=nx&&dist(x,y,e.x,e.y)<e.r+10){o.cd.set(e,o.t-.4);abHit(e,o.dmg,o.ty,o.p)}}}}G.orbs=G.orbs.filter(o=>o.t>0);
 for(const z of G.azones){z.t-=dt;z.tick-=dt;if(z.follow){z.x=P.x;z.y=P.y}if(z.tick<=0){z.tick=.5;for(const e of foes())if(dist(z.x,z.y,e.x,e.y)<z.r+e.r)abHit(e,z.dmg,z.ty,z.p)}}G.azones=G.azones.filter(z=>z.t>0);
 for(const b of G.blasts){b.t-=dt;if(b.t<=0){novaAt(b.x,b.y,b.r,b.dmg,b.ty,b.p,'#b8a070');burst(b.x,b.y,'#b8a070',20,170);G.shake=.15}}G.blasts=G.blasts.filter(b=>b.t>0)}
function abExplode(b){if(b.ex)novaAt(b.x,b.y,b.ex.r,b.base*b.ex.m,b.type,{fx:b.fx});if(b.zone)G.azones.push({x:b.x,y:b.y,r:b.zone.r,t:b.zone.dur,tick:0,dmg:b.base*b.zone.m,ty:b.type,p:{fx:'poison'}})}
function drawAbilityFx(t){
 for(const z of G.azones){const a=Math.min(1,z.t);ctx.globalAlpha=.25*a;ctx.fillStyle=TD[z.ty].c;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill();ctx.globalAlpha=.6*a;ctx.strokeStyle=TD[z.ty].c;ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
 for(const b of G.blasts){const p=1-b.t/b.d;ctx.fillStyle=`rgba(0,0,0,${.2+.3*p})`;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r*p,b.r*p*.6,0,0,7);ctx.fill();ctx.fillStyle='#8a7a5a';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(b.x+(k-1)*22,b.y-(1-p)*160-k*12,10,0,7);ctx.fill()}}
 for(const o of G.orbs)for(let k=0;k<o.p.n;k++){const a=o.a+k*Math.PI*2/o.p.n,x=P.x+Math.cos(a)*o.p.rad,y=P.y+Math.sin(a)*o.p.rad;ctx.fillStyle=TD[o.ty].c;ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.fill();ctx.globalAlpha=1;ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,2.5,0,7);ctx.fill()}
 for(const b of G.beams){const a=b.l/.3;ctx.lineCap='round';ctx.globalAlpha=a*.45;ctx.strokeStyle=b.c;ctx.lineWidth=b.w*1.8;ctx.beginPath();ctx.moveTo(b.x0,b.y0);ctx.lineTo(b.x1,b.y1);ctx.stroke();ctx.globalAlpha=a;ctx.strokeStyle='#fff';ctx.lineWidth=b.w*.5;ctx.stroke();ctx.globalAlpha=1}
 for(const r of G.fxr){ctx.globalAlpha=Math.min(1,r.l/.35);ctx.strokeStyle=r.c;ctx.lineWidth=6;ctx.beginPath();ctx.arc(r.x,r.y,r.R,0,7);ctx.stroke();ctx.globalAlpha=1}
 for(const b of G.bolts){ctx.globalAlpha=b.l/.35;ctx.strokeStyle='#fff8c0';ctx.lineWidth=4;ctx.beginPath();let x=b.x+rnd(-20,20),y=IY0;ctx.moveTo(x,y);while(y<b.y){y+=30;x+=rnd(-14,14);ctx.lineTo(x,Math.min(y,b.y))}ctx.lineTo(b.x,b.y);ctx.stroke();ctx.strokeStyle=b.c;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1}
 if(G.buff.shield>0){ctx.strokeStyle=`rgba(200,240,255,${.5+.3*Math.sin(t*12)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,P.r+10,0,7);ctx.stroke()}}

/* ================= passifs (permanents, sans emplacement) ================= */
const PAS={normal:[['Ténacité','Une fois par couche, survit à un coup fatal avec 1 PV',{endure:1}],['Adaptabilité','+10 % de dégâts et +5 % de vitesse',{dmg:1.1,spd:1.05}]],
 feu:[['Corps ardent','Les ennemis qui te touchent prennent feu ; 20 % de chances de brûler avec tes tirs',{thorn:'burn',hitfx:['burn',.2]}],['Brasier','+30 % de dégâts contre les ennemis en feu',{vs:['burn',1.3]}]],
 eau:[['Hydratation','À la fin d\'une salle : 1 chance sur 3 de récupérer 2 PV (1 sur 4 hors type Eau)',{hydra:1}],['Torrent','+25 % de dégâts quand il te reste la moitié de tes PV ou moins',{lowhp:1.25}]],
 plante:[['Chlorophylle','+15 % de vitesse et +10 % de cadence',{spd:1.15,rate:1.1}],['Racines','Récupère 1 PV à chaque salle nettoyée',{roomHeal:1}]],
 elec:[['Statique','Les ennemis qui te touchent sont paralysés ; 15 % de chances de paralyser avec tes tirs',{thorn:'para',hitfx:['para',.15]}],['Survolt','+20 % de cadence',{rate:1.2}]],
 glace:[['Corps gel','20 % de chances de geler avec tes tirs',{hitfx:['frz',.2]}],['Rideau neige','20 % de chances d\'esquiver un coup',{dodge:.2}]],
 combat:[['Cran','+30 % de dégâts quand il te reste la moitié de tes PV ou moins',{lowhp:1.3}],['Garde','Bloque un coup toutes les 15 s',{shield:15}]],
 poison:[['Point poison','25 % de chances d\'empoisonner avec tes tirs',{hitfx:['poison',.25]}],['Venin mortel','+30 % de dégâts contre les ennemis empoisonnés',{vs:['psn',1.3]}]],
 sol:[['Peau dure','Bloque un coup toutes les 12 s',{shield:12}],['Voile sable','20 % de chances d\'esquiver un coup',{dodge:.2}]],
 vol:[['Agilité','+20 % de vitesse de déplacement',{spd:1.2}],['Vent porteur','+25 % de vitesse et de portée des tirs',{ss:1.25}]],
 psy:[['Télépathie','Tes tirs deviennent chercheurs',{home:1.6}],['Esprit vif','Tes capacités se rechargent 25 % plus vite',{cdr:1.25}]],
 insecte:[['Essaim','+1 projectile de type Insecte à chaque tir',{extra:1}],['Mue','Récupère 1 PV tous les 8 ennemis vaincus',{killHeal:8}]],
 roche:[['Fermeté','+2 PV max',{hp:2}],['Tête de roc','+15 % de dégâts, et tes tirs brisent les rochers',{dmg:1.15,brk:1}]],
 spectre:[['Corps maudit','Tes tirs traversent les ennemis',{pierce:1}],['Évanescence','Tu restes intouchable 1 s de plus après un coup',{inv:1}]],
 dragon:[['Multiécaille','Le premier coup reçu dans chaque salle est annulé',{roomShield:1}],['Rage','+5 % de dégâts par ennemi vaincu dans la salle (jusqu\'à +30 %)',{rage:1}]],
 tenebres:[['Coup critique','+20 % de chances de coup critique (×2)',{crit:.2}],['Vol de vie','Chaque ennemi vaincu a 15 % de chances de rendre 1 PV',{killHealPc:.15}]],
 acier:[['Corps métal','25 % des coups reçus sont bloqués',{block:.25}],['Blindage','+2 PV max, mais −5 % de vitesse',{hp:2,spd:.95}]],
 fee:[['Bouclier féerique','Dans chaque salle, un bouclier de fée annule le premier coup reçu',{roomShield:1}],['Magie','Tes capacités font +20 % de dégâts et se rechargent 15 % plus vite',{abdmg:1.2,cdr:1.15}]]};
/* tirs modifiés : communs à toutes les créatures, cumulables */
const TIR={normal:['Tir double','Un tir de type Normal s\'ajoute à côté du tien (70 % des dégâts chacun)',{twin:1}],
 feu:['Tir explosif','Tes tirs explosent à l\'impact : dégâts de type Feu autour',{boom:1}],
 eau:['Tir rebond','Tes tirs rebondissent sur les murs et les rochers (2 fois)',{bnc:2}],
 plante:['Tir sangsue','Tous les 12 tirs qui touchent, récupère 1 PV',{leech:12}],
 elec:['Tir chaîné','Un arc de type Électrik saute vers un ennemi proche (50 % des dégâts)',{chain:1}],
 glace:['Éclats de givre','Au premier impact, ton tir se brise en 2 éclats de type Glace qui ralentissent',{split:1}],
 combat:['Poing rafale','Un tir sur 4 devient un gros poing : ×2,5 dégâts et fort recul',{punch:1}],
 poison:['Tir toxique','Chaque impact laisse une petite flaque de type Poison',{puddle:1}],
 sol:['Tir enlisant','25 % de chances d\'immobiliser l\'ennemi touché (1,5 s)',{root:.25}],
 vol:['Tir boomerang','Au bout de sa portée, ton tir revient vers toi et peut retoucher',{boomer:1}],
 psy:['Tir ondulant','Tes tirs ondulent en vague et balaient plus large',{wave:1}],
 insecte:['Tir éventail','2 petits tirs de type Insecte partent en biais (40 % des dégâts)',{fan:1}],
 roche:['Tir éboulis','Tirs plus gros et +20 % de dégâts, mais 10 % plus lents. Ils peuvent fissurer les murs secrets',{big:1}],
 spectre:['Tir fantôme','Tes tirs traversent les rochers et vont 20 % plus loin',{ghost:1}],
 dragon:['Tir croissant','Tes tirs grossissent en volant : jusqu\'à +60 % de dégâts en fin de course',{grow:1}],
 tenebres:['Coup de grâce','Double dégâts sur les ennemis à moins de 30 % de PV',{exec:1}],
 acier:['Tir perforant','Tes tirs traversent 2 ennemis et passent les boucliers d\'acier',{ap:2}],
 fee:['Tir étoilé','Un ennemi vaincu par ton tir libère 3 étoiles chercheuses de type Fée',{stars:1}]};
/* breloques : objets tenus façon Isaac, cumulables, valables pour toute l'équipe */
const BRE={loupe:['Loupe de spéléo','Les fissures des murs secrets et les rochers cadeaux deviennent bien visibles',{seek:1},'#c9b27a'],
 boussole:['Boussole du sourcier','La salle cachée de chaque couche apparaît sur ta carte',{compass:1},'#7ad3ff'],
 prisme:['Prisme','Tenu : double les chances de croiser une créature chromatique ✦',{prism:1},'#ffd6f5'],
 baie:['Baie de secours','Quand tes PV tombent à 1, elle rend 3 PV (une fois par couche)',{berry:3},'#ff6b8a'],
 bandeau:['Bandeau rouge','+15 % de dégâts',{dmg:1.15},'#e0524a'],
 plume:['Plume légère','+12 % de vitesse de déplacement',{spd:1.12},'#cfe8ff'],
 griffe:['Griffe vive','+15 % de cadence de tir',{rate:1.15},'#f2c14e'],
 lunette:['Lunette','+20 % de vitesse et de portée des tirs',{ss:1.2},'#7ad3ff'],
 croc:['Croc rasoir','+12 % de coups critiques (×2)',{crit:.12},'#ffffff'],
 brume:['Cape de brume','12 % de chances d\'esquiver un coup',{dodge:.12},'#9a90a8'],
 grelot:['Grelot coquille','Chaque ennemi vaincu a 10 % de chances de rendre 1 PV',{killHealPc:.1},'#ffd6f5'],
 rage:['Pierre de rage','+25 % de dégâts quand il te reste la moitié de tes PV ou moins',{lowhp:1.25},'#ff7a3d'],
 sablier:['Sablier','Tes capacités se rechargent 20 % plus vite',{cdr:1.2},'#e8c07a'],
 ceinture:['Ceinture tenace','Une fois par couche, survit à un coup fatal avec 1 PV',{endure:1},'#b07a3c'],
 ecaille:['Écaille gardienne','Le premier coup reçu dans chaque salle est annulé',{roomShield:1},'#6fd3b0'],
 eclat:['Pierre éclat','Tes capacités font +25 % de dégâts',{abdmg:1.25},'#b98cff'],
 oeuf:['Œuf chance','+30 % d\'expérience gagnée',{xp:1.3},'#fff3c4'],
 aimant:['Aimant','Attire les pièces, cœurs et balls vers toi',{magnet:1},'#ff5050'],
 charme:['Charme de capture','+25 % de chances de capture avec toutes les balls',{cap:1.25},'#ff9090'],
 carte:['Carte de membre','−20 % sur les prix de la boutique',{disc:.8},'#4fc28a'],
 encens:['Encens d\'appel','Après un sbire, 1 chance sur 2 (au lieu de 1 sur 4) qu\'une créature libérée se laisse capturer',{lure:1},'#c49cf0'],
 joker:['Joker arc-en-ciel','Compte comme de tous les types : aucun malus sur les capacités hors type',{},'#ffffff']};
const ownedCharms=()=>[...(G.charms||[]),...(G.team||[]).map(m=>m.held).filter(Boolean)];
const TYB={normal:'Foulard soyeux',feu:'Charbon ardent',eau:'Perle marine',plante:'Graine vivace',elec:'Pile foudre',glace:'Glaçon éternel',combat:'Gant de boxe',poison:'Fiole toxique',sol:'Motte d\'argile',vol:'Plume de faucon',psy:'Prisme mental',insecte:'Élytre brillant',roche:'Galet runique',spectre:'Rune spectrale',dragon:'Griffe de wyverne',tenebres:'Masque d\'ombre',acier:'Écrou d\'acier',fee:'Poussière d\'étoile'};
for(const t in TYB)BRE['t_'+t]=[TYB[t],`+20 % aux attaques ${TD[t].n}`,{ty:t},TD[t].c];
function breList(){const o=ownedCharms();return Object.keys(BRE).filter(k=>!o.includes(k)&&!(G.charmSeen||[]).includes(k)&&!(typeof isLockedU==='function'&&isLockedU('bre',k)))}
function equipCharm(m,k){const i=G.charms.indexOf(k);if(!m||i<0)return;G.charms.splice(i,1);if(m.held)G.charms.push(m.held);m.held=k;pickSnd('buy');msg(`${sp(m.id).name} s'équipe : ${BRE[k][0]}`)}
function unequipCharm(m){if(!m||!m.held)return;G.charms.push(m.held);msg(`${BRE[m.held][0]} retirée et rangée dans le sac`);m.held=null}
/* CT : une capacité ou un passif de n'importe quel type, à usage unique */
function rollCT(){const all=[];for(const t in AB)AB[t].forEach((a,i)=>all.push(t+':'+i));for(const t in PAS)PAS[t].forEach((a,i)=>all.push('P:'+t+':'+i));for(const t in TIR)all.push('T:'+t+':0');if(typeof TIRX!=='undefined')for(const k in TIRX)all.push(k);const free=all.filter(id=>!(typeof lockedId==='function'&&lockedId(id)));const l=free.filter(id=>!(G.cts||[]).includes(id)&&!(G.ctSeen||[]).includes(id));const k=pick(l.length?l:free);(G.ctSeen=G.ctSeen||[]).push(k);return k}
function gainCT(id,x,y){know('c:'+id);const A=cardGet(id);if(!A)return;(G.cts=G.cts||[]).push(id);burst(x,y,TD[A.ty].c,24,180);jingle('level');txt(x,y-26,'CT : '+A.n,'#9be7ff');msg(`CT obtenue : ${A.n} (${TD[A.ty].n}, ${A.pas?'passif':'capacité'}) — F → Sac pour l'apprendre`)}
function teachCT(i){const m=G.team[G.menuSel],id=(G.cts||[])[i];if(!m||!id)return;const A=cardGet(id);if(m.ab.includes(id)||m.pas.includes(id)){msg(`${sp(m.id).name} connaît déjà ${A.n}`);return}
 if(A.pas){learnCard(m,id);G.cts.splice(i,1);G.pendCT=null;burst(P.x,P.y,'#f2c14e',14);pickSnd('buy');msg(`${sp(m.id).name} apprend ${A.n} !`);return}
 if(m.ab.length<2){m.ab.push(id);G.cts.splice(i,1);G.pendCT=null;burst(P.x,P.y,'#9be7ff',14);pickSnd('buy');msg(`${sp(m.id).name} apprend ${A.n} !`)}else G.pendCT=i}
function placeCT(k){const m=G.team[G.menuSel],i=G.pendCT;if(!m||i==null||!G.cts[i])return;const id=G.cts[i],old=abGet(m.ab[k]);m.ab[k]=id;m.cds[k]=0;if(m.rcd)m.rcd[k]=0;G.cts.splice(i,1);G.pendCT=null;burst(P.x,P.y,'#9be7ff',14);pickSnd('buy');msg(`${sp(m.id).name} oublie ${old?old.n:'…'} et apprend ${abGet(id).n} !`)}
const CS=k=>({x:SCX-315+k*320,y:314,w:310,h:64}),CTC=(i,y0)=>({x:52+(i%3)*288,y:y0+Math.floor(i/3)*58,w:280,h:52});
/* ---- icônes dessinées : symboles de type, breloques, CT ---- */
function typeSym(g,t,r,col){g.save();g.fillStyle=col;g.strokeStyle=col;g.lineWidth=r*.22;g.lineCap='round';g.lineJoin='round';const P=(pts)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x*r,y*r):g.moveTo(x*r,y*r));g.closePath();g.fill()};
 switch(t){
 case'normal':g.lineWidth=r*.3;g.beginPath();g.arc(0,0,r*.62,0,7);g.stroke();break;
 case'feu':g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.9,-r*.1,r*.62,r*.45);g.quadraticCurveTo(r*.4,r,0,r);g.quadraticCurveTo(-r*.4,r,-r*.62,r*.45);g.quadraticCurveTo(-r*.7,0,-r*.25,-r*.25);g.quadraticCurveTo(-r*.1,-r*.6,0,-r);g.fill();break;
 case'eau':g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.75,-r*.05,r*.6,r*.4);g.arc(0,r*.35,r*.62,0,Math.PI);g.quadraticCurveTo(-r*.75,-r*.05,0,-r);g.fill();break;
 case'plante':g.beginPath();g.moveTo(-r*.8,r*.8);g.quadraticCurveTo(-r*.9,-r*.8,r*.85,-r*.85);g.quadraticCurveTo(r*.8,r*.8,-r*.8,r*.8);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.7,r*.7);g.lineTo(r*.5,-r*.5);g.stroke();break;
 case'elec':P([[.2,-1],[-.55,.12],[-.05,.12],[-.25,1],[.6,-.2],[.08,-.2],[.35,-1]]);break;
 case'glace':for(let i=0;i<3;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();g.moveTo(0,-r);g.lineTo(0,r);g.moveTo(-r*.3,-r*.7);g.lineTo(0,-r*.45);g.lineTo(r*.3,-r*.7);g.moveTo(-r*.3,r*.7);g.lineTo(0,r*.45);g.lineTo(r*.3,r*.7);g.stroke();g.restore()}break;
 case'combat':rr(-r*.75,-r*.55,r*1.5,r*1.2,r*.35);g.fill();g.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<3;i++)g.fillRect(-r*.4+i*r*.38,-r*.55,r*.08,r*.55);break;
 case'poison':g.beginPath();g.arc(-r*.25,r*.25,r*.55,0,7);g.fill();g.beginPath();g.arc(r*.45,-r*.3,r*.38,0,7);g.fill();g.beginPath();g.arc(-r*.2,-r*.65,r*.25,0,7);g.fill();break;
 case'sol':g.beginPath();g.moveTo(-r,r*.7);g.quadraticCurveTo(0,-r*1.2,r,r*.7);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.55,r*.3);g.lineTo(r*.55,r*.3);g.moveTo(-r*.3,-r*.05);g.lineTo(r*.3,-r*.05);g.stroke();break;
 case'vol':g.beginPath();g.moveTo(-r*.9,r*.6);g.quadraticCurveTo(-r*.6,-r*.9,r*.95,-r*.8);g.quadraticCurveTo(r*.4,-r*.4,r*.6,-r*.25);g.quadraticCurveTo(r*.1,-r*.05,r*.35,r*.15);g.quadraticCurveTo(-r*.1,r*.25,-r*.9,r*.6);g.fill();break;
 case'psy':g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.95,r,0);g.quadraticCurveTo(0,r*.95,-r,0);g.fill();g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(0,0,r*.32,0,7);g.fill();break;
 case'insecte':g.beginPath();g.ellipse(0,r*.15,r*.45,r*.65,0,0,7);g.fill();g.beginPath();g.arc(0,-r*.6,r*.28,0,7);g.fill();g.lineWidth=r*.14;for(const sx of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(sx*r*.4,i*r*.35-r*.1);g.lineTo(sx*r*.9,i*r*.4-r*.3);g.stroke()}break;
 case'roche':P([[-.85,.6],[-.6,-.45],[-.1,-.85],[.6,-.55],[.9,.2],[.5,.75],[-.3,.85]]);g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(-r*.5,-r*.35);g.lineTo(-r*.1,-r*.7);g.lineTo(r*.15,-r*.3);g.closePath();g.fill();break;
 case'spectre':g.beginPath();g.moveTo(-r*.75,r*.85);g.lineTo(-r*.75,-r*.1);g.arc(0,-r*.1,r*.75,Math.PI,0);g.lineTo(r*.75,r*.85);for(let i=0;i<3;i++){g.lineTo(r*.75-r*.25-i*r*.5,r*.55);g.lineTo(r*.75-r*.5-i*r*.5,r*.85)}g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(-r*.28,-r*.15,r*.15,0,7);g.arc(r*.28,-r*.15,r*.15,0,7);g.fill();break;
 case'dragon':g.lineWidth=r*.24;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*r*.5-r*.25,-r*.85);g.quadraticCurveTo(i*r*.5+r*.35,-r*.1,i*r*.5-r*.1,r*.85);g.stroke()}break;
 case'tenebres':g.beginPath();g.arc(0,0,r*.85,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(r*.38,-r*.25,r*.7,0,7);g.fill();g.globalCompositeOperation='source-over';break;
 case'acier':g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;g.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9)}g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(0,0,r*.35,0,7);g.fill();break;
 case'fee':g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();break}
 g.restore()}
function charmIcon(k,r){const g=ctx,c=BRE[k][3];g.save();g.lineCap='round';g.lineJoin='round';
 const dark='#2a1f33',hi='rgba(255,255,255,.55)',circ=(x,y,q,f)=>{g.fillStyle=f;g.beginPath();g.arc(x*r,y*r,q*r,0,7);g.fill()};
 switch(k){
 case'etoile':{g.fillStyle='#ffe066';g.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.42:r*.95;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.strokeStyle='rgba(255,224,102,.6)';g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.4,r*.35);g.lineTo(-r*1.1,r*1.05);g.stroke();break}
 case'plume':{g.fillStyle='#cdeffa';g.beginPath();g.moveTo(r*.7,-r*.9);g.quadraticCurveTo(-r*.2,-r*.4,-r*.7,r*.8);g.quadraticCurveTo(r*.5,r*.1,r*.7,-r*.9);g.fill();g.strokeStyle='#6fa8c8';g.lineWidth=r*.1;g.beginPath();g.moveTo(r*.6,-r*.75);g.lineTo(-r*.75,r*.95);g.stroke();break}
 case'oeil':{g.fillStyle='#fff3e0';g.beginPath();g.ellipse(0,0,r*.95,r*.55,0,0,7);g.fill();g.fillStyle='#ff9f68';g.beginPath();g.arc(0,0,r*.42,0,7);g.fill();g.fillStyle='#1b1422';g.beginPath();g.arc(0,0,r*.2,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-r*.12,-r*.12,r*.08,0,7);g.fill();break}
 case'prisme':{g.fillStyle='#e8e0ff';g.beginPath();g.moveTo(0,-r*.9);g.lineTo(r*.8,r*.6);g.lineTo(-r*.8,r*.6);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(0,-r*.9);g.lineTo(r*.15,r*.6);g.lineTo(-r*.8,r*.6);g.closePath();g.fill();const cs=['#ff6b6b','#f2c14e','#7dff8a','#4fa3ff','#b98cff'];cs.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=r*.12;g.beginPath();g.moveTo(r*.45,r*.05);g.lineTo(r*1.05,-r*.35+i*r*.2);g.stroke()});break}
 case'baie':circ(-.25,.2,.55,'#ff5e8a');circ(.3,.25,.5,'#e0436f');circ(-.1,-.15,.5,'#ff7aa0');g.fillStyle='#5dbb4e';g.beginPath();g.ellipse(r*.25,-r*.7,r*.35,r*.15,-.5,0,7);g.fill();circ(-.25,-.3,.13,hi);break;
 case'bandeau':g.fillStyle='#e0524a';rr(-r*.95,-r*.35,r*1.9,r*.6,r*.2);g.fill();g.beginPath();g.moveTo(r*.5,r*.15);g.lineTo(r*.95,r*.95);g.lineTo(r*.65,r*.95);g.lineTo(r*.25,r*.2);g.fill();g.fillStyle='#fff';g.font=`700 ${r*.55}px sans-serif`;g.textAlign='center';g.fillText('✦',0,r*.15);break;
 case'plume':g.fillStyle='#dff0ff';g.beginPath();g.moveTo(-r*.7,r*.85);g.quadraticCurveTo(-r*.6,-r*.4,r*.75,-r*.9);g.quadraticCurveTo(r*.6,r*.3,-r*.7,r*.85);g.fill();g.strokeStyle='#7aa6c9';g.lineWidth=r*.1;g.beginPath();g.moveTo(-r*.85,r*1);g.lineTo(r*.55,-r*.65);g.stroke();break;
 case'griffe':g.fillStyle='#f2c14e';for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*r*.45-r*.15,r*.7);g.quadraticCurveTo(i*r*.45-r*.1,-r*.4,i*r*.45+r*.35,-r*.9);g.quadraticCurveTo(i*r*.45+r*.1,-r*.1,i*r*.45+r*.15,r*.7);g.fill()}break;
 case'loupe':g.strokeStyle='#8a6a3a';g.lineWidth=r*.28;g.beginPath();g.moveTo(r*.25,r*.25);g.lineTo(r*.85,r*.85);g.stroke();g.strokeStyle='#e8c878';g.lineWidth=r*.18;g.beginPath();g.arc(-r*.15,-r*.15,r*.55,0,7);g.stroke();circ(-.15,-.15,.45,'rgba(255,240,200,.5)');g.strokeStyle='#5a4a30';g.lineWidth=r*.08;g.beginPath();g.moveTo(-r*.45,-r*.05);g.lineTo(-r*.2,-r*.25);g.lineTo(-r*.05,0);g.lineTo(r*.15,-r*.2);g.stroke();circ(-.35,-.38,.1,'#fff');break;
 case'boussole':circ(0,0,.85,'#c9a24a');circ(0,0,.68,'#f4ecd4');g.fillStyle='#e0524a';g.beginPath();g.moveTo(0,-r*.6);g.lineTo(r*.15,0);g.lineTo(-r*.15,0);g.closePath();g.fill();g.fillStyle='#3a4a6a';g.beginPath();g.moveTo(0,r*.6);g.lineTo(r*.15,0);g.lineTo(-r*.15,0);g.closePath();g.fill();circ(0,0,.1,'#c9a24a');break;
 case'lunette':g.strokeStyle='#c9b27a';g.lineWidth=r*.2;g.beginPath();g.arc(-r*.1,-r*.1,r*.55,0,7);g.stroke();circ(-.1,-.1,.45,'#7ad3ff');circ(-.3,-.3,.15,hi);g.strokeStyle='#8a6a3a';g.lineWidth=r*.25;g.beginPath();g.moveTo(r*.3,r*.3);g.lineTo(r*.85,r*.85);g.stroke();break;
 case'croc':g.fillStyle='#fff';g.beginPath();g.moveTo(-r*.55,-r*.7);g.quadraticCurveTo(0,-r*.95,r*.55,-r*.7);g.quadraticCurveTo(r*.35,r*.2,0,r*.95);g.quadraticCurveTo(-r*.35,r*.2,-r*.55,-r*.7);g.fill();g.strokeStyle='#bbb';g.lineWidth=r*.08;g.stroke();break;
 case'brume':circ(-.4,.15,.45,'#9a90a8');circ(.35,.2,.42,'#8a809a');circ(0,-.2,.5,'#b3aac2');g.fillStyle='#9a90a8';g.fillRect(-r*.8,r*.15,r*1.6,r*.45);break;
 case'grelot':g.fillStyle='#ffd6f5';g.beginPath();g.moveTo(-r*.75,r*.5);g.quadraticCurveTo(-r*.75,-r*.8,0,-r*.8);g.quadraticCurveTo(r*.75,-r*.8,r*.75,r*.5);g.closePath();g.fill();g.fillStyle='#e8a6d6';g.fillRect(-r*.85,r*.4,r*1.7,r*.22);circ(0,.8,.18,'#c77fb5');circ(-.3,-.4,.13,hi);break;
 case'rage':g.fillStyle='#ff7a3d';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.7,0);g.lineTo(0,r);g.lineTo(-r*.7,0);g.closePath();g.fill();g.fillStyle='#ffd23f';g.beginPath();g.moveTo(0,-r*.55);g.lineTo(r*.3,0);g.lineTo(0,r*.55);g.lineTo(-r*.3,0);g.closePath();g.fill();break;
 case'sablier':g.fillStyle='#8a6a3a';g.fillRect(-r*.7,-r*.95,r*1.4,r*.22);g.fillRect(-r*.7,r*.73,r*1.4,r*.22);g.fillStyle='rgba(200,230,255,.6)';g.beginPath();g.moveTo(-r*.55,-r*.73);g.lineTo(r*.55,-r*.73);g.lineTo(r*.08,0);g.lineTo(r*.55,r*.73);g.lineTo(-r*.55,r*.73);g.lineTo(-r*.08,0);g.closePath();g.fill();g.fillStyle='#e8c07a';g.beginPath();g.moveTo(-r*.3,-r*.45);g.lineTo(r*.3,-r*.45);g.lineTo(0,-r*.05);g.fill();g.beginPath();g.moveTo(-r*.45,r*.73);g.lineTo(r*.45,r*.73);g.lineTo(0,r*.3);g.fill();break;
 case'ceinture':g.fillStyle='#8a5a2a';g.fillRect(-r,-r*.25,r*2,r*.5);g.strokeStyle='#f2c14e';g.lineWidth=r*.16;g.strokeRect(-r*.38,-r*.42,r*.76,r*.84);break;
 case'ecaille':g.fillStyle='#6fd3b0';g.beginPath();g.moveTo(0,-r*.9);g.quadraticCurveTo(r*.85,-r*.7,r*.75,0);g.quadraticCurveTo(r*.6,r*.7,0,r*.95);g.quadraticCurveTo(-r*.6,r*.7,-r*.75,0);g.quadraticCurveTo(-r*.85,-r*.7,0,-r*.9);g.fill();g.strokeStyle='rgba(0,60,40,.4)';g.lineWidth=r*.1;g.beginPath();g.arc(0,r*.1,r*.4,Math.PI*1.1,Math.PI*1.9);g.stroke();break;
 case'eclat':g.fillStyle='#b98cff';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.45,-r*.1);g.lineTo(r*.15,r);g.lineTo(-r*.4,r*.3);g.lineTo(-r*.3,-r*.4);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.1,0);g.lineTo(-r*.3,-r*.4);g.closePath();g.fill();break;
 case'oeuf':g.fillStyle='#fff3c4';g.beginPath();g.ellipse(0,r*.1,r*.62,r*.85,0,0,7);g.fill();circ(-.2,-.2,.16,'#ff9f68');circ(.25,.25,.2,'#7ad15a');circ(-.15,.5,.13,'#7aa6ff');break;
 case'aimant':g.lineWidth=r*.45;g.strokeStyle='#e0524a';g.beginPath();g.arc(0,-r*.05,r*.55,Math.PI,0);g.stroke();g.fillStyle='#e0524a';g.fillRect(-r*.78,-r*.05,r*.46,r*.45);g.fillRect(r*.32,-r*.05,r*.46,r*.45);g.fillStyle='#ddd';g.fillRect(-r*.78,r*.4,r*.46,r*.35);g.fillRect(r*.32,r*.4,r*.46,r*.35);break;
 case'charme':drawBall(-r*.15,r*.1,r*.72,'basic');g.fillStyle='#ff5e8a';g.beginPath();g.moveTo(r*.55,-r*.45);g.bezierCurveTo(r*.55,-r*.8,r*1.02,-r*.8,r*1.02,-r*.5);g.bezierCurveTo(r*1.02,-r*.25,r*.75,-r*.1,r*.55,r*.08);g.bezierCurveTo(r*.35,-r*.1,r*.08,-r*.25,r*.08,-r*.5);g.bezierCurveTo(r*.08,-r*.8,r*.55,-r*.8,r*.55,-r*.45);g.fill();break;
 case'encens':{g.fillStyle='#8a6a42';rr(-r*.6,r*.15,r*1.2,r*.7,r*.15);g.fill();g.fillStyle='#b08a5a';g.fillRect(-r*.6,r*.15,r*1.2,r*.18);g.strokeStyle='#5a3c26';g.lineWidth=r*.12;g.beginPath();g.moveTo(0,r*.15);g.lineTo(0,-r*.2);g.stroke();g.fillStyle='rgba(196,156,240,.85)';for(const[a,b2,q]of[[0,-.45,.28],[.22,-.75,.22],[-.12,-1,.18]]){g.beginPath();g.arc(a*r,b2*r,q*r,0,7);g.fill()}g.fillStyle='#ff9a5a';g.beginPath();g.arc(0,-r*.22,r*.1,0,7);g.fill();break}
 case'joker':{const cs=['#e0524a','#ff9f43','#f2c14e','#7ad15a','#4fa3ff','#b98cff'];g.save();g.rotate(-.18);g.fillStyle='#f4f0fa';rr(-r*.62,-r*.9,r*1.24,r*1.8,r*.18);g.fill();cs.forEach((c2,i)=>{g.fillStyle=c2;g.beginPath();g.moveTo(0,0);g.arc(0,0,r*.5,i*Math.PI/3-Math.PI/2,(i+1)*Math.PI/3-Math.PI/2);g.closePath();g.fill()});g.fillStyle='#f4f0fa';g.beginPath();g.arc(0,0,r*.16,0,7);g.fill();g.fillStyle='#1b1422';g.font=`700 ${r*.42}px sans-serif`;g.textAlign='left';g.fillText('J',-r*.52,-r*.5);g.restore();break}
 case'carte':g.fillStyle='#4fc28a';rr(-r*.9,-r*.6,r*1.8,r*1.2,r*.18);g.fill();g.fillStyle='#f2c14e';g.fillRect(-r*.65,-r*.3,r*.4,r*.3);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(-r*.65,r*.15,r*1.2,r*.12);g.fillRect(r*.05,-r*.3,r*.55,r*.12);break;
 default:if(k.startsWith('t_')){const t=k.slice(2);g.fillStyle='#d9c27a';g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;g.lineTo(Math.cos(a)*r*1.02,Math.sin(a)*r*1.02)}g.closePath();g.fill();circ(0,0,.82,c);typeSym(g,t,r*.56,'#fff')}}
 g.restore()}
function drawCharm(k,x,y,s=1){if(!BRE[k])return;const t=performance.now()/1000;ctx.save();ctx.translate(x,y);ctx.scale(s,s);charmIcon(k,10.5);ctx.restore()}
function drawCT(id,x,y,s=1){const A=cardGet(id),c=A?TD[A.ty].c:'#ccc';ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,12,-2.5,-1.2);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.stroke();
 ctx.fillStyle='#f4f0fa';ctx.beginPath();ctx.arc(0,0,7,0,7);ctx.fill();if(A)typeSym(ctx,A.ty,4.6,c);if(A&&A.pas){ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(8.5,-8.5,3,0,7);ctx.fill()}ctx.restore()}
function rollCharm(){const l=breList();if(!l.length)return null;const k=pick(l);(G.charmSeen=G.charmSeen||[]).push(k);return k}
function gainCharm(k,x,y){know('b:'+k);if(!k||!BRE[k])return;if(ownedCharms().includes(k)){G.coins+=10;txt(x,y,'+10','#ffd84a');return}const B=BRE[k],a=act();burst(x,y,B[3],24,180);burst(x,y,'#f2c14e',14,120);jingle('level');txt(x,y-26,B[0]+' !','#f2c14e');
 if(!a.held){a.held=k;msg(`${sp(a.id).name} s'équipe : ${B[0]} — ${B[1]}`)}else{(G.charms=G.charms||[]).push(k);msg(`${B[0]} rangée dans le sac (F → Sac pour l'équiper)`)}
 if(k==='aimant'){} }
const price=it=>Math.max(1,Math.round(it.p*PS().disc));
const isPas=id=>id.startsWith('P:')||id.startsWith('T:'),isTir=id=>id.startsWith('T:');
function pasGet(id){const[k,t,i]=id.split(':');if(k==='T'&&+i===1){const x=typeof TIRX!=='undefined'&&TIRX[id];return x?{id,ty:t,tt:t,n:x[0],desc:x[1],e:{tm:x[2]},pas:true,tir:true}:null}if(k==='T'){const a=+i===0&&TIR[t];return a?{id,ty:t,tt:t,n:a[0],desc:a[1],e:{tm:a[2]},pas:true,tir:true}:null}const a=PAS[t]&&PAS[t][+i];return a?{id,ty:t,n:a[0],desc:a[1],e:a[2],pas:true}:null}
const cardGet=id=>isPas(id)?pasGet(id):abGet(id);
function pasList(d){const l=[];for(const t of[d.type,d.type2])if(t&&PAS[t])PAS[t].forEach((a,i)=>l.push('P:'+t+':'+i));return l}
function tirList(){return Object.keys(TIR).map(t=>'T:'+t+':0')}
function PS(m){m=m||act();const o={tyb:{},xp:1,cap:1,disc:1,dmg:1,spd:1,rate:1,ss:1,cdr:1,abdmg:1,lowhp:1,hp:0,extra:0,dodge:0,block:0,crit:0,killHealPc:0,home:0,hitfx:[],thorn:[],vs:[],tm:{}};
 for(const e of[...(m.pas||[]).map(id=>(pasGet(id)||{}).e),...(m.shiny&&CHROMA[m.chroma]&&CHROMA[m.chroma].e?[CHROMA[m.chroma].e]:[]),...[m.held].filter(Boolean).map(c=>BRE[c]&&BRE[c][2])]){if(!e)continue;for(const k of['dmg','spd','rate','ss','cdr','abdmg','lowhp','xp','cap','disc'])if(e[k])o[k]*=e[k];for(const k of['hp','extra','dodge','block','crit','killHealPc'])if(e[k])o[k]+=e[k];
  if(e.ty)o.tyb[e.ty]=(o.tyb[e.ty]||1)*1.2;if(e.tm)Object.assign(o.tm,e.tm);if(e.hitfx)o.hitfx.push(e.hitfx);if(e.thorn)o.thorn.push(e.thorn);if(e.vs)o.vs.push(e.vs);if(e.home)o.home=Math.max(o.home,e.home);
  for(const k of['regen','shield'])if(e[k])o[k]=Math.min(o[k]||99,e[k]);for(const k of['seek','compass','berry','endure','roomHeal','pierce','brk','killHeal','inv','roomShield','rage','magnet','hydra','lure'])if(e[k])o[k]=e[k]}
 return o}
function learnCard(m,id){if(isPas(id)){m.pas.push(id);const p=pasGet(id);if(p.e.hp){m.max+=p.e.hp;m.hp+=p.e.hp}}else m.ab.push(id)}
function healAct(n,c){const a=act();if(a.hp<a.max){a.hp=Math.min(a.max,a.hp+n);txt(P.x,P.y-26,'+'+n+' PV',c||'#7dff8a')}}
/* menu des améliorations (touche F) */
const MT=i=>({x:40+i*222,y:62,w:212,h:58}),FR=i=>({x:354+(i%2)*((W-368-46)/2+14),y:544+Math.floor(i/2)*33,w:(W-368-46)/2,h:29}),UR=i=>({x:54+i*((W-108-36)/4+12),y:166,w:(W-108-36)/4,h:128});
function badge(x,y,k,full,font){ctx.font=F(font||13,700);const t=full?TD[k].n:TD[k].n.slice(0,3),w=ctx.measureText(t).width+14;ctx.fillStyle=TD[k].c;rr(x,y-13,w,19,6);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='left';ctx.fillText(t,x+7,y+1);return w}
function openMenu(){if(G.mode!=='play')return;uiSnd('open');G.mode='menu';G.menuSel=G.act;G.pendCT=null;G.pendCard=null;G.invSel=null;G.drag=null;G.pendCTm=null;G.menuTab=act().offers.length||act().pts>0?'up':(MTABS.some(t=>t[0]===G.menuTab)?G.menuTab:'stats');for(const k in keys)keys[k]=false;mouse.down=false}
function resumePlay(){G.mode='play';for(const k in keys)keys[k]=false;mouse.down=false;G.noFire=true;G.hold=false}
function closeMenu(){if(G.mode==='menu'){uiSnd('close');resumePlay();G.pendCard=null}}
const MTABS=[['stats','Fiche'],['carac','Statistiques'],['up','Progression'],['inv','Sac']],TBR=i=>({x:SCX-338+i*170,y:12,w:160,h:38}),BC=i=>({x:52+(i%4)*216,y:356+Math.floor(i/4)*50,w:208,h:44}),UNEQ={x:SCX+250,y:290,w:150,h:32},SL=i=>({x:SCX-315+i*320,y:310,w:310,h:72}),OC=i=>({x:52+i*290,y:434,w:276,h:136}),SKIP={x:SCX-130,y:578,w:260,h:28};
function refreshOffer(m){while(m.offers.length){const o=m.offers[0].filter(id=>!m.ab.includes(id)&&!m.pas.includes(id));if(o.length===m.offers[0].length)return;const n=makeOffer(m);if(n.length){m.offers[0]=n;return}m.offers.shift();m.pts++}}
function chooseCard(i){const m=G.team[G.menuSel];if(!m||!m.offers.length||!m.offers[0][i])return;if(isPas(m.offers[0][i])){learnCard(m,m.offers[0][i]);m.offers.shift();refreshOffer(m);G.pendCard=null;burst(P.x,P.y,'#f2c14e',14);return}if(m.ab.length<2){m.ab.push(m.offers[0][i]);m.offers.shift();refreshOffer(m);G.pendCard=null;burst(P.x,P.y,'#9be7ff',14)}else G.pendCard=i}
function placeSlot(k){const m=G.team[G.menuSel];if(!m||G.pendCard==null||!m.offers.length)return;m.ab[k]=m.offers[0][G.pendCard];m.cds[k]=0;if(m.rcd)m.rcd[k]=0;m.offers.shift();refreshOffer(m);G.pendCard=null;burst(P.x,P.y,'#9be7ff',14)}
function skipOffer(){const m=G.team[G.menuSel];if(!m||!m.offers.length)return;m.offers.shift();m.pts++;G.pendCard=null}
function abBox(x,y,w,h,id,key,cd,hl,m){const A=id&&abGet(id);ctx.fillStyle=hl?'#2f2445':'#1d1628';rr(x,y,w,h,10);ctx.fill();ctx.strokeStyle=hl?'#f2c14e':A?TD[A.ty].c+'aa':'#33284a';ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle='#9be7ff';ctx.font=F(15,700);ctx.textAlign='left';ctx.fillText(`[${key}]`,x+12,y+26);
 if(!A){ctx.fillStyle='#6d6380';ctx.font=F(14);ctx.fillText('Emplacement libre',x+52,y+26);return}
 ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(A.n,x+52,y+24);const nw=ctx.measureText(A.n).width;badge(x+60+nw,y+22,A.ty,false,11);
 ctx.fillStyle='#b3a6c6';ctx.font=F(12);{const off=m&&offType(m,A.ty);ctx.fillText(`${KIND[A.k]} · recharge ${abCdTxt(m,A)}`,x+52,y+42);if(off){const tw=ctx.measureText(`${KIND[A.k]} · recharge ${abCdTxt(m,A)}`).width;ctx.fillStyle='#ff9f68';ctx.font=F(11,600);ctx.fillText(isHealAb(A)?'· hors type':'· hors type −25 %',x+58+tw,y+42);ctx.fillStyle='#b3a6c6';ctx.font=F(12)}}{let d=A.desc;if(ctx.measureText(d).width>w-64){while(d.length&&ctx.measureText(d+'…').width>w-64)d=d.slice(0,-1);d+='…'}ctx.fillText(d,x+52,y+60)}}
function drawPowers(m){const d=sp(m.id);
 for(let k=0;k<2;k++){const c=SL(k);abBox(c.x,c.y,c.w,c.h,m.ab[k],k?'E':'A',0,G.pendCard!=null&&Math.floor(performance.now()/300)%2===0,m)}
 ctx.textAlign='center';ctx.font=F(13,600);ctx.fillStyle=m.pas.length?'#f2c14e':'#6d6380';{const pp=m.pas.filter(id=>!isTir(id)),tt=m.pas.filter(isTir);let t=m.pas.length?[pp.length?'Passifs : '+pp.map(id=>pasGet(id).n).join(', '):'',tt.length?'Tirs : '+tt.map(id=>pasGet(id).n).join(', '):''].filter(Boolean).join('   ·   '):'Aucun passif ni tir modifié pour l\'instant';while(ctx.measureText(t).width>W-80)t=t.slice(0,-4)+'…';ctx.fillText(t,SCX,404)}
 if(m.offers.length){const o=m.offers[0];ctx.fillStyle='#9be7ff';ctx.font=F(16,700);ctx.fillText(G.pendCard!=null?'Emplacements pleins : appuie sur A ou E (ou clique) pour remplacer, Échap pour revenir':`Nouveau pouvoir ! Choisis-en un (1 à ${o.length})${m.offers.length>1?` · encore ${m.offers.length-1} en attente`:''}`,SCX,424);
  o.forEach((id,i)=>{const A=cardGet(id),c=OC(i),sel=G.pendCard===i,hov=inR(mouse,c);ctx.fillStyle=sel?'#3a2c52':hov?'#2f2445':'#1d1628';rr(c.x,c.y,c.w,c.h,12);ctx.fill();ctx.strokeStyle=sel?'#f2c14e':A.tir?'#ff9f68':TD[A.ty].c;ctx.lineWidth=sel?3:2;ctx.stroke();
   ctx.textAlign='left';ctx.fillStyle='#9be7ff';ctx.font=F(15,700);ctx.fillText(`[${i+1}]`,c.x+12,c.y+26);ctx.fillStyle='#fff';ctx.font=F(18,700);ctx.fillText(A.n,c.x+48,c.y+26);if(A.tir){ctx.font=F(12,700);ctx.fillStyle='#ff9f68';rr(c.x+12,c.y+39,44,19,6);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='left';ctx.fillText('Tir',c.x+19,c.y+53);badge(c.x+62,c.y+52,A.tt,true,12)}else badge(c.x+12,c.y+52,A.ty,true,12);
   ctx.fillStyle='#b3a6c6';ctx.font=F(13,600);ctx.textAlign='left';ctx.fillStyle=A.tir?'#ff9f68':A.pas?'#f2c14e':'#b3a6c6';{ctx.font=F(12,700);const bw=ctx.measureText(TD[A.tir?A.tt:A.ty].n).width;ctx.font=F(13,600);ctx.fillText(A.tir?'Tir modifié · cumulable':A.pas?'Passif · permanent':`${KIND[A.k]} · recharge ${abCdTxt(null,A)}`,c.x+12+(A.tir?50:0)+bw+30,c.y+52)}ctx.font=F(13);ctx.fillStyle='#d8cde8';ctx.textAlign='left';
   {let line='',yy=c.y+78;for(const w of A.desc.split(' ')){const t=line?line+' '+w:w;if(ctx.measureText(t).width>c.w-24&&line){ctx.fillText(line,c.x+12,yy);line=w;yy+=18}else line=t}ctx.fillText(line,c.x+12,yy)}});
  const h=inR(mouse,SKIP);ctx.fillStyle=h?'#2f2445':'#1a1424';rr(SKIP.x,SKIP.y,SKIP.w,SKIP.h,8);ctx.fill();ctx.fillStyle='#b3a6c6';ctx.font=F(13,600);ctx.textAlign='center';ctx.fillText('[0] Passer (contre 1 point de stats)',SCX,SKIP.y+19)}
 else{const nl=learnLevels(d).find(l=>l>m.lvl);ctx.fillStyle='#b3a6c6';ctx.font=F(15,600);ctx.fillText(nl?`Prochain pouvoir au niveau ${nl}`:'Tous les pouvoirs possibles ont été proposés',SCX,434);
  ctx.font=F(13);ctx.fillStyle='#8a7da0';ctx.fillText(`Capacités possibles : ${abList(d).map(id=>abGet(id).n).join(', ')}`,SCX,464);ctx.fillText(`Passifs possibles : ${pasList(d).map(id=>pasGet(id).n).join(', ')}`,SCX,486);ctx.fillText(`Tirs modifiés (communs à toutes les créatures) : ${m.pas.filter(isTir).length} / ${tirList().length} appris`,SCX,508);ctx.fillText(`Niveaux d'apprentissage : ${learnLevels(d).slice(0,6).join(', ')}…`,SCX,530)}}
function spend(i){const m=G.team[G.menuSel];if(!m||!(m.pts>0))return;m.pts--;m.up[UPK[i][0]]++;m.flash=.3;G.statFx={i,t:performance.now()};pickSnd('buy')}
function mBar(x,y,w,h,f,c1,c2){ctx.fillStyle='#0c0912';rr(x,y,w,h,h/2);ctx.fill();f=clamp(f,0,1);if(f>0){const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,c1);g.addColorStop(1,c2||c1);ctx.fillStyle=g;rr(x,y,Math.max(h,w*f),h,h/2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';rr(x+2,y+1,Math.max(0,w*f-4),h*.35,h/3);ctx.fill()}ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=1;rr(x,y,w,h,h/2);ctx.stroke()}
function mPanel(x,y,w,h,title,acc){frame(x,y,w,h,acc?acc+'bb':'#5a4a7a',{r:14});if(title)frameTag(x+14,y+8,title.toUpperCase(),acc||'#9be7ff')}
function silMon(d,x,y,s){ctx.save();try{ctx.filter='brightness(0)'}catch(e){}ctx.globalAlpha=.85;drawMon(ctx,d,x,y,s,{still:true,noShadow:true});ctx.restore();ctx.fillStyle='rgba(155,231,255,.8)';ctx.font=F(20,700);ctx.textAlign='center';ctx.fillText('?',x,y-8*s)}
function typeChips(x,y,maxX,list,lbl,col){ctx.font=F(12,600);ctx.textAlign='left';ctx.fillStyle=col;ctx.fillText(lbl,x,y+1);let bx=x+ctx.measureText(lbl).width+8,by=y;if(!list.length){ctx.fillStyle='#6d6380';ctx.fillText('—',bx,y+1);return y+24}for(const[k,tag]of list){ctx.font=F(11,700);const w=ctx.measureText(TD[k].n+(tag||'')).width+14;if(bx+w>maxX){bx=x+12;by+=22}ctx.fillStyle=TD[k].c;rr(bx,by-12,w,17,5);ctx.fill();ctx.fillStyle='#1b1422';ctx.fillText(TD[k].n+(tag||''),bx+7,by+1);bx+=w+5}return by+26}
function drawIdBand(m){const d=sp(m.id),x=40,y=132,w=W-80,h=74;mPanel(x,y,w,h,null,TD[d.type].c);drawMon(ctx,d,x+48,y+50,1.25,{dir:'front',sh:m.shiny});
 ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(20,700);ctx.fillText(d.name,x+96,y+30);let bx=x+104+ctx.measureText(d.name).width;bx+=badge(bx,y+25,d.type,true,12)+5;if(d.type2)badge(bx,y+25,d.type2,true,12);
 ctx.fillStyle='#b3a6c6';ctx.font=F(13,600);ctx.fillText(`Nv ${m.lvl}`,x+96,y+56);mBar(x+140,y+46,150,10,m.hp/m.max,'#ff4d6a','#ff8a9a');ctx.fillStyle='#d8cde8';ctx.font=F(12,600);ctx.fillText(`${m.hp}/${m.max} PV`,x+298,y+56);
 const L=evoLevel(m.id);ctx.textAlign='right';ctx.font=F(13,600);ctx.fillStyle=L==null?'#6d6380':m.lvl>=L?'#f2c14e':'#9be7ff';ctx.fillText(L==null?'Forme finale':m.lvl>=L?(m.evoHold?'Évolution reportée au prochain niveau':'Prête à évoluer !'):`Évolue au Nv ${L}`,x+w-18,y+30);
 const nl=learnLevels(d).find(l=>l>m.lvl);ctx.fillStyle=m.offers.length?'#f2c14e':'#b3a6c6';ctx.fillText(m.offers.length?`★ ${m.offers.length} pouvoir${m.offers.length>1?'s':''} à choisir`:nl?`Prochain pouvoir au Nv ${nl}`:'Tous les pouvoirs proposés',x+w-18,y+56)}
function drawFiche(m){const d=sp(m.id),t=performance.now()/1000,tc=TD[d.type].c;
 // carte portrait
 const lx=30,ly=132,lw=292,lh=478;mPanel(lx,ly,lw,lh,null,tc);
 {const g=ctx.createRadialGradient(lx+lw/2,ly+150,10,lx+lw/2,ly+150,130);g.addColorStop(0,tc+'55');g.addColorStop(1,tc+'00');ctx.fillStyle=g;ctx.fillRect(lx+4,ly+4,lw-8,250);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(lx+lw/2,ly+212,70,14,0,0,7);ctx.fill();ctx.strokeStyle=tc+'88';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(lx+lw/2,ly+212,70+Math.sin(t*2)*3,14,0,0,7);ctx.stroke();
  const seq=['front','side','back','side'],k=Math.floor(t/2.2)%4;drawMon(ctx,d,lx+lw/2,ly+176,2.6,{sh:m.shiny,dir:seq[k],flip:k===3?1:0,walk:true,noShadow:true})}
 ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(24,700);if(m.shiny){shinySparkle(lx+lw/2,ly+176,2.6,performance.now()/1000);ctx.fillStyle='#fff6c8'}ctx.fillText((m.shiny?'✦ ':'')+d.name,lx+lw/2,ly+258);
 {ctx.font=F(12,700);const ws=[d.type,d.type2].filter(Boolean).map(k=>ctx.measureText(TD[k].n).width+14),tw=ws.reduce((a,b)=>a+b,0)+(ws.length-1)*6;let bx=lx+lw/2-tw/2;bx+=badge(bx,ly+284,d.type,true,12)+6;if(d.type2)badge(bx,ly+284,d.type2,true,12)}
 ctx.textAlign='left';ctx.font=F(13,700);ctx.fillStyle='#ff8a9a';ctx.fillText('PV',lx+20,ly+318);mBar(lx+52,ly+308,170,12,m.hp/m.max,'#ff4d6a','#ff8a9a');ctx.fillStyle='#fff';ctx.textAlign='right';ctx.fillText(`${m.hp}/${m.max}`,lx+lw-18,ly+318);
 ctx.textAlign='left';ctx.fillStyle='#9be7ff';ctx.fillText(`Nv ${m.lvl}`,lx+20,ly+344);const need=xpNeed(m.lvl);mBar(lx+72,ly+334,150,12,m.lvl>=50?1:m.xp/need,'#4aa8ff','#9be7ff');ctx.fillStyle='#b3a6c6';ctx.font=F(11,600);ctx.textAlign='right';ctx.fillText(m.lvl>=50?'max':`${m.xp}/${need} xp`,lx+lw-18,ly+344);
 {const w=[],r=[],z=[];for(const a of TK){const e=effOn(a,d);if(e>1)w.push([a,e>2?' ×4':'']);else if(e===0)z.push([a]);else if(e<1)r.push([a])}let yy=ly+378;yy=typeChips(lx+20,yy,lx+lw-14,w,'Faible :','#ff9f68');yy=typeChips(lx+20,yy,lx+lw-14,r,'Résiste :','#7ad15a');if(z.length)typeChips(lx+20,yy,lx+lw-14,z,'Immunisé :','#9be7ff')}
 // évolution
 const rx=338,rw=W-rx-30;const L=evoLevel(m.id),nx=L!=null&&evoNext(m.id,m);mPanel(rx,132,rw,132,'Évolution',L==null?'#8a7da0':'#f2c14e');
 if(L==null){drawMon(ctx,d,rx+70,232,1.6,{still:true,sh:m.shiny});ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(17,700);ctx.fillText('Forme finale',rx+130,200);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(`${d.name} n'évolue plus : chaque niveau renforce ses statistiques.`,rx+130,224)}
 else{const known=nx&&(Store.creator||Store.caught[nx]||(Store.seen&&Store.seen[nx]));drawMon(ctx,d,rx+62,236,1.5,{still:true,sh:m.shiny});
  ctx.fillStyle='#f2c14e';const ax=rx+112;for(let k=0;k<3;k++){ctx.globalAlpha=.35+.65*((Math.sin(t*4-k)+1)/2);ctx.beginPath();ctx.moveTo(ax+k*12,206);ctx.lineTo(ax+k*12+8,214);ctx.lineTo(ax+k*12,222);ctx.fill()}ctx.globalAlpha=1;
  if(nx){if(known)drawMon(ctx,sp(nx),rx+190,236,1.5,{still:true,sh:m.shiny});else silMon(sp(nx),rx+190,236,1.5)}
  ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(17,700);ctx.fillText(nx?(known?sp(nx).name:'Forme inconnue'):'Évolution',rx+250,180);
  const ready=m.lvl>=L,frac=Math.min(1,m.lvl/L);mBar(rx+250,194,rw-276,14,frac,ready?'#f2c14e':'#c08a2a','#ffe066');
  for(let l=1;l<L;l++){const px=rx+250+(rw-276)*l/L;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(px,196,1,10)}
  ctx.font=F(13,600);ctx.fillStyle=ready?'#f2c14e':'#d8cde8';ctx.fillText(ready?(m.evoHold?'Évolution annulée : elle sera reproposée au prochain niveau':'Prête ! Elle évoluera à la fin de la salle en cours'):`Niveau ${m.lvl} / ${L}  ·  encore ${L-m.lvl} niveau${L-m.lvl>1?'x':''}`,rx+250,230);
  ctx.fillStyle='#8a7da0';ctx.font=F(12);ctx.fillText(m.id===133?'Sa forme dépend de la breloque Eau, Électrik ou Feu qu\'il tient.':'Échap pendant l\'animation pour l\'annuler.',rx+250,250)}
 // prochain pouvoir
 {const nl=learnLevels(d).find(l=>l>m.lvl),off=m.offers.length;mPanel(rx,274,rw,66,null,off?'#f2c14e':'#9be7ff');ctx.textAlign='left';
  ctx.fillStyle=off?'#f2c14e':'#9be7ff';ctx.font=F(12,700);ctx.fillText('PROCHAIN POUVOIR',rx+16,298);
  if(off){ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(`★ ${off} pouvoir${off>1?'s':''} à choisir maintenant`,rx+16,324);ctx.fillStyle='#f2c14e';ctx.font=F(13,600);ctx.textAlign='right';ctx.fillText('onglet Progression →',rx+rw-16,324)}
  else if(nl){ctx.fillStyle='#fff';ctx.font=F(16,700);const nw=ctx.measureText(`Niveau ${nl}`).width;ctx.fillText(`Niveau ${nl}`,rx+16,324);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(`dans ${nl-m.lvl} niveau${nl-m.lvl>1?'x':''} : choix entre 3 pouvoirs`,rx+26+nw,324);
   const ll=learnLevels(d).filter(l=>l>m.lvl).slice(0,5);ctx.textAlign='right';ctx.font=F(12,700);let bx=rx+rw-16;for(const l of ll.reverse()){const w=ctx.measureText(l).width+14;bx-=w;ctx.fillStyle=l===nl?'#9be7ff':'#2c2140';rr(bx,310,w,20,6);ctx.fill();ctx.fillStyle=l===nl?'#1b1422':'#b3a6c6';ctx.textAlign='left';ctx.fillText(l,bx+7,324);bx-=6}}
  else{ctx.fillStyle='#b3a6c6';ctx.font=F(14);ctx.fillText('Tous les pouvoirs de cette créature ont été proposés.',rx+16,324)}}
 // pouvoirs actifs
 mPanel(rx,348,rw,156,'Pouvoirs en cours','#9be7ff');
 {const bw=(rw-44)/2;for(let k=0;k<2;k++){const id=m.ab[k];abBox(rx+16+k*(bw+12),388,bw,68,id,k?'E':'A',0,false,m);const cd=m.cds&&m.cds[k],rc=m.rcd&&m.rcd[k]&&isHealAb(abGet(id));if(id&&(cd>0||rc)){ctx.fillStyle='#f2c14e';ctx.font=F(11,700);ctx.textAlign='right';ctx.fillText(rc?`encore ${m.rcd[k]} salle${m.rcd[k]>1?'s':''}`:`recharge ${Math.ceil(cd)} s`,rx+16+k*(bw+12)+bw-10,404)}}
  let cx=rx+16;const cy=471;let tip=null;ctx.font=F(12,700);
  const chips=[];if(m.shiny&&CHROMA[m.chroma])chips.push({lab:'✦ '+CHROMA[m.chroma].n,c:'#fff6c8',fc:'#fff6c8',tip:{n:CHROMA[m.chroma].n,desc:CHROMA[m.chroma].d+' (bonus de créature chromatique)'}});
  if(m.held&&BRE[m.held])chips.push({lab:'◆ '+BRE[m.held][0],c:BRE[m.held][3],fc:'#e8dff5',tip:{n:BRE[m.held][0],desc:BRE[m.held][1]+' (breloque tenue)'}});
  for(const id of m.pas){const P2=pasGet(id);if(P2)chips.push({lab:(P2.tir?'⟶ ':'')+P2.n,c:TD[P2.ty]?TD[P2.ty].c:'#f2c14e',fc:P2.tir?'#ff9f68':'#f2c14e',tip:P2})}
  if(!chips.length){ctx.fillStyle='#6d6380';ctx.font=F(12);ctx.textAlign='left';ctx.fillText('Aucun passif, tir modifié ni breloque pour l\'instant',cx,cy+4)}
  for(const ch of chips){const w=ctx.measureText(ch.lab).width+20;if(cx+w>rx+rw-16)break;const c=ch.c,hv=inR(mouse,{x:cx,y:cy-13,w,h:22});ctx.fillStyle=hv?'#3a2c52':'#1d1628';rr(cx,cy-13,w,22,7);ctx.fill();ctx.fillStyle=c;rr(cx,cy-13,4,22,2);ctx.fill();ctx.strokeStyle=hv?c:'#33284a';ctx.lineWidth=1.2;rr(cx,cy-13,w,22,7);ctx.stroke();ctx.fillStyle=ch.fc;ctx.textAlign='left';ctx.fillText(ch.lab,cx+11,cy+2);if(hv)tip=ch.tip;cx+=w+6}
  ctx.textAlign='left';ctx.font=F(12);ctx.fillStyle='#b3a6c6';if(tip){let s2=`${tip.n} : ${tip.desc}`;while(ctx.measureText(s2).width>rw-32&&s2.length>4)s2=s2.slice(0,-2);ctx.fillText(s2,rx+16,495)}else if(chips.length){ctx.fillStyle='#6d6380';ctx.fillText('Survole un élément pour voir son effet',rx+16,495)}}
 // statistiques (lecture seule : on les répartit dans Progression)
 mPanel(rx,510,rw,100,m.pts>0?`Statistiques · ${m.pts} point${m.pts>1?'s':''} à répartir → onglet Progression`:'Statistiques',m.pts>0?'#f2c14e':'#8a7da0');
 UPK.forEach((u,i)=>statBox(FR(i),i,m,false))}
/* case de statistique : dans la fiche (lecture seule) ou dans Progression (bouton +) */
function statBox(c,i,m,btn){const[k,n,desc,pc]=UPK[i],hov=btn&&inR(mouse,c)&&m.pts>0,lv=m.up[k]||0;ctx.fillStyle=hov?'#2f2445':'#1d1628';rr(c.x,c.y,c.w,c.h,8);ctx.fill();ctx.strokeStyle=hov?'#9be7ff':'#33284a';ctx.lineWidth=1.5;rr(c.x,c.y,c.w,c.h,8);ctx.stroke();
 const pt=`${lv<0?'−':'+'}${Math.abs(Math.round(lv*pc*100))} %`,pcol=lv>0?'#f2c14e':lv<0?'#d08aff':'#6d6380';ctx.textAlign='left';
 if(!btn){ctx.fillStyle='#fff';ctx.font=F(14,700);ctx.fillText(n,c.x+12,c.y+19);ctx.textAlign='right';ctx.fillStyle=pcol;ctx.fillText(pt,c.x+c.w-12,c.y+19);const pw=ctx.measureText(pt).width;if(lv){ctx.font=F(11,700);const lt=lv<0?`−${-lv}`:`×${lv}`,lw=ctx.measureText(lt).width+10,lx=c.x+c.w-20-pw-lw;ctx.fillStyle='#2c2140';rr(lx,c.y+7,lw,16,5);ctx.fill();ctx.fillStyle='#b3a6c6';ctx.textAlign='center';ctx.fillText(lt,lx+lw/2,c.y+19)}return}
 ctx.fillStyle='#9be7ff';ctx.font=F(12,700);ctx.fillText(`[${i+1}]`,c.x+10,c.y+19);ctx.fillStyle='#fff';ctx.font=F(14,700);ctx.fillText(n,c.x+36,c.y+19);
 ctx.fillStyle=pcol;ctx.font=F(13,700);ctx.fillText(pt,c.x+12,c.y+38);const pw=ctx.measureText(pt).width;ctx.fillStyle='#8a7da0';ctx.font=F(11);ctx.fillText(`${lv?(lv<0?`−${-lv}`:`×${lv}`)+' · ':''}+${Math.round(pc*100)} %/pt`,c.x+18+pw,c.y+38);
 ctx.fillStyle=m.pts>0?'#9be7ff':'#2c2140';rr(c.x+c.w-32,c.y+12,24,22,6);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='center';ctx.font=F(16,700);ctx.fillText('+',c.x+c.w-20,c.y+29)}
/* onglet Progression : points de stats, pouvoirs à choisir, pouvoirs à venir */
/* onglet Progression : grandes cartes de statistiques, puis les pouvoirs */
const STC={spd:'#7dff8a',dmg:'#ff6b5a',rate:'#f2c14e',ss:'#9be7ff'};
function statIcon(k,x,y,s,c){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.lineJoin='round';
 if(k==='dmg'){ctx.beginPath();for(let a=0;a<16;a++){const r=a%2?5:12,an=a/16*Math.PI*2-Math.PI/2;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r)}ctx.closePath();ctx.fill();ctx.fillStyle='#1b1422';ctx.beginPath();ctx.arc(0,0,3,0,7);ctx.fill()}
 else if(k==='rate'){for(let a=0;a<3;a++){ctx.beginPath();ctx.moveTo(-10+a*7,-8);ctx.lineTo(-3+a*7,0);ctx.lineTo(-10+a*7,8);ctx.globalAlpha=.45+a*.27;ctx.stroke()}ctx.globalAlpha=1}
 else if(k==='spd'){for(let a=0;a<3;a++){ctx.globalAlpha=.4+a*.3;ctx.beginPath();ctx.moveTo(-12+a*2,-7+a*7);ctx.lineTo(2+a*2,-7+a*7);ctx.stroke()}ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(4,-9);ctx.lineTo(12,0);ctx.lineTo(4,9);ctx.stroke()}
 else{const g=ctx.createLinearGradient(-13,0,4,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-13,-2);ctx.lineTo(4,-6);ctx.lineTo(4,6);ctx.lineTo(-13,2);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(6,0,6,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(8,-2,2,0,7);ctx.fill()}
 ctx.restore()}
function statCard(c,i,m){const[k,n,desc,pc]=UPK[i],col=STC[k],lv=m.up[k]||0,can=m.pts>0,hov=can&&inR(mouse,c),t=performance.now(),fx=G.statFx&&G.statFx.i===i?Math.max(0,1-(t-G.statFx.t)/450):0,pulse=.5+.5*Math.sin(t/260);
 ctx.save();if(fx){ctx.translate(c.x+c.w/2,c.y+c.h/2);const z=1+.06*Math.sin(fx*Math.PI);ctx.scale(z,z);ctx.translate(-c.x-c.w/2,-c.y-c.h/2)}
 {const g=ctx.createLinearGradient(0,c.y,0,c.y+c.h);g.addColorStop(0,col+(hov?'40':'22'));g.addColorStop(1,'#140f1d');ctx.fillStyle=g;rr(c.x,c.y,c.w,c.h,14);ctx.fill()}
 ctx.strokeStyle=can?col+(hov?'ff':Math.round(90+120*pulse).toString(16)):'#33284a';ctx.lineWidth=hov?2.5:1.5;rr(c.x,c.y,c.w,c.h,14);ctx.stroke();
 // médaillon
 ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(c.x+32,c.y+34,21,0,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x+32,c.y+34,21,0,7);ctx.stroke();statIcon(k,c.x+32,c.y+34,1,col);
 ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(16,700);let nm=n;while(ctx.measureText(nm).width>c.w-72&&nm.length>3)nm=nm.slice(0,-2)+'…';ctx.fillText(nm,c.x+62,c.y+30);
 ctx.fillStyle='#8a7da0';ctx.font=F(11,600);ctx.fillText(`+${Math.round(pc*100)} % par point`,c.x+62,c.y+47);
 // valeur
 const v=Math.round(lv*pc*100),vt=`${v<0?'−':'+'}${Math.abs(v)} %`;ctx.font=F(28,700);ctx.fillStyle=lv>0?col:lv<0?'#d08aff':'#5a4d70';if(fx){ctx.shadowColor=col;ctx.shadowBlur=18*fx}ctx.fillText(vt,c.x+14,c.y+88);ctx.shadowBlur=0;
 if(hov){const vw=ctx.measureText(vt).width;ctx.font=F(13,700);ctx.fillStyle=col+'cc';ctx.fillText(`→ +${Math.round((lv+1)*pc*100)} %`,c.x+20+vw,c.y+86)}
 // jauge de points
 {const N=8,gx=c.x+14,gw=c.w-28,sw=(gw-(N-1)*3)/N,gy=c.y+104;for(let a=0;a<N;a++){const on=lv>0?a<lv:lv<0?a<-lv:false,nx=hov&&a===lv&&lv>=0;ctx.fillStyle=on?(lv<0?'#d08aff':col):nx?col+'66':'#241b33';rr(gx+a*(sw+3),gy,sw,9,3);ctx.fill()}
  if(Math.abs(lv)>N){ctx.fillStyle=col;ctx.font=F(10,700);ctx.textAlign='right';ctx.fillText(`+${Math.abs(lv)-N}`,c.x+c.w-14,gy-4)}}
 // bouton +
 const bx=c.x+c.w-44,by=c.y+58,bs=32;ctx.fillStyle=can?(hov?col:col+'cc'):'#241b33';rr(bx,by,bs,bs,9);ctx.fill();ctx.fillStyle=can?'#140f1d':'#4a3d60';ctx.font=F(22,700);ctx.textAlign='center';ctx.fillText('+',bx+bs/2,by+24);
 if(can&&!m.offers.length){ctx.fillStyle='#8a7da0';ctx.font=F(10,700);ctx.fillText(`[${i+1}]`,bx+bs/2,by-5)}
 ctx.restore()}
function drawProg(m){const pts=m.pts>0;mPanel(40,132,W-80,170,pts?`Statistiques · ${m.pts} point${m.pts>1?'s':''} à dépenser`:'Statistiques · un point à chaque niveau gagné',pts?'#f2c14e':'#8a7da0');
 if(pts){ctx.fillStyle='#8a7da0';ctx.font=F(11,600);ctx.textAlign='right';ctx.fillText(m.offers.length?'clique une carte':'clique une carte ou touches 1 à 4',W-58,152)}
 UPK.forEach((u,i)=>statCard(UR(i),i,m));drawPowers(m)}
function drawMenu(){{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120c1c');g.addColorStop(1,'#07050b');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);const t=performance.now()/1000;ctx.globalAlpha=.05;for(let k=0;k<14;k++){ctx.fillStyle='#9be7ff';ctx.beginPath();ctx.arc((k*173+t*8)%W,(k*97+Math.sin(t+k)*20)%H,2+k%3,0,7);ctx.fill()}ctx.globalAlpha=1}
 const mm=G.team[G.menuSel];
 MTABS.forEach(([tk,n],i)=>{const c=TBR(i),on=G.menuTab===tk,hv=inR(mouse,c);ctx.fillStyle=on?'#2c2140':hv?'#1d1628':'#141019';rr(c.x,c.y,c.w,c.h,10);ctx.fill();if(on){ctx.fillStyle='#9be7ff';rr(c.x+20,c.y+c.h-4,c.w-40,3,2);ctx.fill()}ctx.strokeStyle=on?'#9be7ff':'#33284a';ctx.lineWidth=1.5;rr(c.x,c.y,c.w,c.h,10);ctx.stroke();ctx.fillStyle=on?'#fff':'#8a7da0';ctx.font=F(15,700);ctx.textAlign='center';
  const nInv=(G.cts||[]).length+(G.vits||[]).length+(G.charms||[]).length+(G.candies||0),bad=tk==='inv'?(nInv?` ${nInv}`:''):tk==='up'?(mm&&mm.offers.length?' ★':mm&&mm.pts>0?` +${mm.pts}`:''):'';ctx.fillText(n,c.x+c.w/2-(bad?ctx.measureText(bad).width/2:0),c.y+24);if(bad){ctx.fillStyle='#f2c14e';ctx.textAlign='left';ctx.fillText(bad,c.x+c.w/2+ctx.measureText(n).width/2-ctx.measureText(bad).width/2,c.y+24)}});
 if(G.menuTab!=='inv')G.team.forEach((m,i)=>{const c=MT(i),sel=i===G.menuSel,d=sp(m.id),hv=inR(mouse,c);ctx.fillStyle=sel?'#2c2140':hv?'#1d1628':'#141019';rr(c.x,c.y,c.w,c.h,10);ctx.fill();ctx.fillStyle=TD[d.type].c;rr(c.x,c.y,4,c.h,2);ctx.fill();ctx.strokeStyle=sel?'#9be7ff':'#2a2138';ctx.lineWidth=sel?2:1.2;rr(c.x,c.y,c.w,c.h,10);ctx.stroke();
  ctx.globalAlpha=m.ko?.35:1;drawMon(ctx,d,c.x+32,c.y+38,.9,{still:!sel,sh:m.shiny});ctx.globalAlpha=1;ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(14,700);ctx.fillText(d.name,c.x+60,c.y+22);ctx.fillStyle='#b3a6c6';ctx.font=F(12,600);ctx.fillText(`Nv ${m.lvl}`,c.x+60,c.y+42);mBar(c.x+100,c.y+34,c.w-112,8,m.hp/m.max,'#ff4d6a','#ff8a9a');
  ctx.textAlign='right';ctx.font=F(11,700);if(i===G.act){ctx.fillStyle='#f2c14e';ctx.fillText('JOUÉE',c.x+c.w-8,c.y+18)}else if(m.ko){ctx.fillStyle='#ff6a6a';ctx.fillText('K.O.',c.x+c.w-8,c.y+18)}if(m.offers.length||m.pts>0){ctx.fillStyle='#f2c14e';ctx.font=F(13,700);ctx.fillText(m.offers.length?'★':'+'+m.pts,c.x+c.w-8,c.y+i*0+52)}});
 const m=mm;if(!m)return;
 if(G.menuTab==='inv')drawInv();else if(G.menuTab==='up')drawProg(m);else if(G.menuTab==='carac')drawCarac(m);else drawFiche(m);
 drawVitFx();
 ctx.fillStyle='#6d6380';ctx.font=F(13);ctx.textAlign='center';ctx.fillText(G.menuTab==='inv'?'F / Échap : fermer   ·   Tab : onglet suivant   ·   ← → : créature choisie   ·   Entrée : donner l\'objet sélectionné':'F / Échap : fermer   ·   Tab : onglet suivant   ·   ← → : créature   ·   jeu en pause',SCX,H-10)}
const CB=[{x:SCX-190,y:350,w:170,h:52,t:'Oui, recommencer',k:'Entrée'},{x:SCX+20,y:350,w:170,h:52,t:'Non, continuer',k:'Échap'}];
function askNew(){if(!G.team||G.mode==='confirm')return;if(G.mode==='over'||G.mode==='win'){nextIntro='restart';G={mode:'title'};return}if(G.mode!=='play')return;G.prevMode=G.mode;G.mode='confirm';for(const k in keys)keys[k]=false;mouse.down=false}
function confirmNew(yes){if(G.mode!=='confirm')return;if(yes){clearRun();nextIntro='restart';G={mode:'title'}}else G.mode=G.prevMode}
function drawConfirm(){ctx.fillStyle='rgba(8,5,12,.88)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.font=F(30,700);ctx.fillText('Abandonner la partie en cours ?',SCX,250);
 ctx.fillStyle='#d8cde8';ctx.font=F(16);ctx.fillText(`Étage ${G.floor} · ${G.team.length} créature${G.team.length>1?'s':''} dans l'équipe. Tes captures restent dans le bestiaire.`,SCX,290);
 CB.forEach((b,i)=>{const h=inR(mouse,b);ctx.fillStyle=i?(h?'#2f2445':'#1d1628'):(h?'#ffd36a':'#f2c14e');rr(b.x,b.y,b.w,b.h,10);ctx.fill();ctx.strokeStyle='#33284a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=i?'#fff':'#1b1422';ctx.font=F(17,700);ctx.fillText(b.t,b.x+b.w/2,b.y+24);ctx.font=F(12);ctx.fillText(b.k,b.x+b.w/2,b.y+42)})}
function drawOver(){ctx.fillStyle='rgba(8,5,12,.88)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.fillStyle='#ff6060';ctx.font=F(44,700);ctx.fillText('Toute l\'équipe est K.O.',SCX,230);
 ctx.fillStyle='#fff';ctx.font=F(20);ctx.fillText(`Couche atteinte : ${G.floor}   ·   Captures : ${G.captures}   ·   Ennemis vaincus : ${G.kills}`,SCX,290);
 G.team.forEach((m,i)=>drawMon(ctx,sp(m.id),SCX-(G.team.length-1)*45+i*90,370,1.6,{still:true,sh:m.shiny}));
 ctx.fillStyle='#f2c14e';ctx.font=F(20,600);ctx.textAlign='center';ctx.fillText('Clic ou Entrée pour recommencer',SCX,460)}
