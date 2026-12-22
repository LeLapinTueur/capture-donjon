/* Capture Donjon — jeu/lupior-fin.js */
/* ================= quête de Lupior, étape 4 : comptines, Double psychique, succès, mode test =================
   · Dame Brume : 4 comptines (la 4e, sur le chromatique, une fois Lupior capturé). Aucune aide pour lui : quand on les
     connaît toutes, elle le dit (BRUME_NOAID).
   · Double psychique (attaque unique) : pendant 6 s, un double violet se place de l'autre côté de l'ennemi le plus proche
     et répète chacun de tes tirs (70 % des dégâts). CT via « Maître de l'esprit ».
   · Succès : Seuls contre tous (vaincre le boss final avec sa seule créature de départ) → breloque Lien d'âme · Maître de
     l'esprit (capturer Lupior) → CT Double psychique · Plus fort que soi (passer la phase de la copie sans être touché)
     → Tir hanté · Esprit irisé (Lupior chromatique) → breloque Troisième œil. Rien ne compte en mode test. */
BRUME_C.lupior=['Trois veillent sur le ciel, la flamme et l\'hiver ; / le quatrième attend, plus bas que la terre.',
 'N\'ouvre à nul autre la porte de ton équipe ; / de la première à la dernière nuit, un seul te suffise.',
 'Quand le dernier tyran sous vos coups tombera, / écoute dans le noir ce qui s\'éveillera.',
 'Descends sans une plaie là où l\'aube est de verre ; / son regard brillera d\'une étrange lumière.'];
const BRUME_NOAID='Pour celui-là, je ne peux rien ; / le chemin se fait seul, ou ne se fait pas.';
{const o=sayBrume;sayBrume=function(s){const T=G.brumeOpen,row=T&&brumeRows()[T.sel];o(s===BRUME_L.all&&row&&row.key==='lupior'?BRUME_NOAID:s)}}
/* ---- l'attaque unique ---- */
AB.psy.push(['Double psychique','double',{dur:6,m:.7},14,'Un double violet se place de l\'autre côté de l\'ennemi et répète tous tes tirs pendant 6 s']);
const SIG_LUP='psy:'+(AB.psy.length-1);KIND.double='Double';
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),before=m&&m.cds?m.cds[i]:1;o(i);if(A&&A.k==='double'&&before<=0&&m.cds[i]>0)startDouble(m,A)}}
function startDouble(m,A){const off=offType(m,'psy')?OFF_DMG:1,D=G.dbl={t:A.p.dur*off,d:A.p.dur*off,m:A.p.m,id:m.id,sh:m.shiny,x:P.x,y:P.y,a:0};dblMove(D,1);burst(P.x,P.y,'#c49bff',18,150);burst(D.x,D.y,'#c49bff',22,170);burst(D.x,D.y,'#ffffff',10,110);atkSnd('warble');atkSnd('chime')}
/* il se tient en face de toi, l'ennemi entre vous deux ; sans ennemi, en miroir par rapport au centre de la salle */
function dblMove(D,k){const e=nearest(P.x,P.y,700);let tx,ty;if(e){const a=Math.atan2(e.y-P.y,e.x-P.x),R0=clamp(dist(P.x,P.y,e.x,e.y),90,170);tx=e.x+Math.cos(a)*R0;ty=e.y+Math.sin(a)*R0}else{tx=2*CX-P.x;ty=2*CY-P.y}
 tx=clamp(tx,IX0+22,IX1-22);ty=clamp(ty,IY0+22,IY1-22);D.x+=(tx-D.x)*k;D.y+=(ty-D.y)*k;D.a=e?Math.atan2(e.y-D.y,e.x-D.x):Math.atan2(-P.ay,-P.ax)}
{const o=update;update=function(dt){o(dt);const D=G.dbl;if(!D||G.mode!=='play')return;D.t-=dt;if(D.t<=0||act().id!==D.id){burst(D.x,D.y,'#c49bff',18,140);G.dbl=null;return}dblMove(D,Math.min(1,dt*7))}}
{const o=enter;enter=function(k,d){o(k,d);G.dbl=null}}
/* chaque tir est répété depuis sa place ; Tir hanté : les tirs traversent et repartent vers l'ennemi suivant */
{const o=fire;fire=function(){const old=new Set(G.pb);o();const nw=G.pb.filter(b=>!old.has(b)),hnt=PS().tm.haunt;if(hnt)for(const b of nw){b.haunt=1;b.pn=Math.max(b.pn||0,2)}
 const D=G.dbl;if(!D)return;const da=D.a-Math.atan2(P.ay,P.ax),c=Math.cos(da),s=Math.sin(da);for(const b of nw){const dx=b.x-P.x,dy=b.y-P.y;G.pb.push({...b,x:D.x+dx*c-dy*s,y:D.y+dx*s+dy*c,vx:b.vx*c-b.vy*s,vy:b.vx*s+b.vy*c,wb:(b.wb||0)+da,dmg:b.dmg*D.m,hit:new Set(),dblB:1})}D.fl=.12}}
{const o=shotFx;shotFx=function(b,t,w){o(b,t,w);if(!b.haunt||!(b.pn>0||b.pierce)||(b.hn=(b.hn||0)+1)>3)return;let best=null,bd=300;for(const e of foes()){if(b.hit.has(e))continue;const d=dist(b.x,b.y,e.x,e.y);if(d<bd){bd=d;best=e}}
 if(!best)return;const v=Math.hypot(b.vx,b.vy),a=Math.atan2(best.y-b.y,best.x-b.x);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.wb=a;b.l=Math.max(b.l,bd/v+.12);b.dmg*=.8;burst(b.x,b.y,'#a77bff',5,60)}}
function drawDouble(t){const D=G.dbl;if(!D)return;const u=D.d-D.t,al=Math.min(1,u/.3,D.t/.4),p=3;D.fl=Math.max(0,(D.fl||0)-.016);ctx.save();ctx.globalAlpha=al*.3;ctx.fillStyle='#8a5ae0';ctx.beginPath();ctx.ellipse(D.x,D.y+17,18,6,0,0,7);ctx.fill();ctx.globalAlpha=al*(D.fl>0?1:.78);
 lupTint(ctx,sp(D.id),D.x,D.y+Math.sin(t*3)*2,1.1*SPR_K,{lx:Math.cos(D.a),ly:Math.sin(D.a)});for(let k=0;k<8;k++){const v=(t*.8+k/8)%1,a=k*2.4;ctx.globalAlpha=al*(1-v);ctx.fillStyle=k%2?'#d8b8ff':'#ffffff';ctx.fillRect(Math.round((D.x+Math.cos(a)*20)/p)*p,Math.round((D.y+14-v*44)/p)*p,p,p)}
 ctx.globalAlpha=al*.35;ctx.fillStyle='#c49bff';const n=Math.floor(dist(P.x,P.y,D.x,D.y)/18);for(let k=1;k<n;k++){if((k+Math.floor(t*8))%3)continue;const q=k/n;ctx.fillRect(Math.round((P.x+(D.x-P.x)*q)/p)*p,Math.round((P.y+(D.y-P.y)*q)/p)*p,p,p)}ctx.restore()}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawDouble(t)}catch(e){logErr('double',e)}}}
ABSP[SIG_LUP]=()=>{const g=IX;g.save();for(const[x,f,s]of[[5,'#6a3ab8','#2a1250'],[-4,'#d8b8ff','#4a2a80']]){g.fillStyle=f;g.strokeStyle=s;g.lineWidth=2;g.beginPath();g.arc(x,-5,5.2,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(x-7.5,11);g.quadraticCurveTo(x-7.5,1,x,1);g.quadraticCurveTo(x+7.5,1,x+7.5,11);g.closePath();g.fill();g.stroke()}
 g.fillStyle='#ffffff';g.fillRect(-7,-6,2,3);g.fillRect(-3,-6,2,3);g.restore()};
/* ---- récompenses ---- */
BRE.lien=['Lien d\'âme','Tenu : +20 % de dégâts si la créature est seule dans l\'équipe',{solo:1.2},'#ff9ad5'];
BRE.tiers=['Troisième œil','15 % d\'esquive et capacités rechargées 10 % plus vite',{dodge:.15,cdr:1.1},'#c49bff'];
TIRX['T:spectre:1']=['Tir hanté','Tes tirs traversent les ennemis et repartent vers le suivant (jusqu\'à 3 fois)',{haunt:1}];
{const o=PS;PS=function(m){m=m||act();const r=o(m);if(m&&m.held==='lien'&&G.team&&G.team.length===1&&!G.pending)r.dmg*=1.2;return r}}
[{id:'lupsolo',n:'Seuls contre tous',d:'Vaincre le boss final avec sa seule créature de départ',u:{k:'bre',id:'lien'}},
 {id:'lupior',n:'Maître de l\'esprit',d:'Capturer Lupior',u:{k:'ct',id:SIG_LUP}},
 {id:'lupself',n:'Plus fort que soi',d:'Vaincre la copie de Lupior sans être touché',u:{k:'tir',id:'T:spectre:1'}},
 {id:'lupch',n:'Esprit irisé',d:'Capturer Lupior chromatique',u:{k:'bre',id:'tiers'}}].forEach(a=>{ACH.push(a);UNLOCK[a.u.k+':'+a.u.id]=a.id});
/* déclencheurs (Seuls contre tous : finalBye dans lupior.js) */
function lupMirrorWon(){ach('lupself')}
{const o=finishCap;finishCap=function(r){const w=r.wild,l=!!(w&&w.lup),sh=!!(w&&w.sh);o(r);if(!l)return;ach('lupior');if(sh)ach('lupch');const m=[...G.team,G.pending].filter(Boolean).reverse().find(m=>m.id===LUPID);if(m){m.ab=[SIG_LUP,...(m.ab||[]).filter(id=>id!==SIG_LUP)].slice(0,2);m.cds=[0,0]}}}
/* ---- médailles et conseils ---- */
Object.assign(ACHV_ART,{
 lupsolo:(x,y,t)=>{const p=3,q=v=>Math.round(v/p)*p,b=Math.sin(t*3)*3;for(const[dx,c]of[[-16,'#ff9ad5'],[16,'#c49bff']])for(let k=0;k<30;k++){const a=k/30*6.283;ctx.fillStyle=k%5?c:'#ffffff';ctx.fillRect(q(x+dx+Math.cos(a)*22),q(y+Math.sin(a)*22+b*(dx>0?1:-1)),p*2,p*2)}ctx.fillStyle='#ffffff';ctx.fillRect(q(x)-p,q(y)-p*2,p*2,p*4);ctx.fillRect(q(x)-p*2,q(y)-p,p*4,p*2)},
 lupior:(x,y,t)=>drawMon(ctx,sp(LUPID),x,y+26,1.3*SPR_K,{lx:Math.cos(t),ly:.3}),
 lupself:(x,y,t)=>{const s=1.05*SPR_K;drawMon(ctx,sp(LUPID),x-20,y+22,s,{still:true,dir:'front',noShadow:true,noAura:true});ctx.save();ctx.globalAlpha=.65+.25*Math.sin(t*3);lupTint(ctx,sp(LUPID),x+20,y+22,s,{still:true,dir:'front'});ctx.restore()},
 lupch:(x,y,t)=>{drawMon(ctx,sp(LUPID),x,y+26,1.3*SPR_K,{sh:true,lx:Math.cos(t),ly:.3});const h=(t*90)%360;for(let k=0;k<4;k++){const a=t*2.4+k*1.57;ctx.fillStyle=`hsl(${(h+k*90)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*46),Math.round(y+Math.sin(a)*40),4,4)}}});
Object.assign(ACH_TIP,{
 lupsolo:'Un seul ami, du premier au dernier combat : pas de capture, pas d\'échange, pas d\'œuf, pas de prisonnier libéré.',
 lupior:'Trois veillent en haut, le quatrième attend plus bas que la terre… Les comptines de Dame Brume en disent plus.',
 lupself:'Quand Lupior prend la forme de ta créature, il se place en miroir de toi : bouge pour le déplacer, et guette le nom de la capacité qu\'il va copier.',
 lupch:'Une fois Lupior capturé, il peut revenir chromatique : vide les salles de son laboratoire sans être touché pour augmenter tes chances.'});
/* ---- icônes des breloques ---- */
{const o=charmIcon;charmIcon=function(k,r){const g=ctx;
 if(k==='lien'){g.save();g.lineWidth=r*.28;for(const[x,c,d]of[[-.36,'#ff9ad5','#8a3a68'],[.36,'#c49bff','#4a2a80']]){g.strokeStyle=d;g.lineWidth=r*.42;g.beginPath();g.ellipse(r*x,0,r*.48,r*.6,0,0,7);g.stroke();g.strokeStyle=c;g.lineWidth=r*.22;g.beginPath();g.ellipse(r*x,0,r*.48,r*.6,0,0,7);g.stroke()}g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.16,0,7);g.fill();g.restore();return}
 if(k==='tiers'){g.save();g.fillStyle='#f4ecff';g.strokeStyle='#4a2a80';g.lineWidth=r*.16;g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*1.1,r,0);g.quadraticCurveTo(0,r*1.1,-r,0);g.fill();g.stroke();g.fillStyle='#8a5ae0';g.beginPath();g.arc(0,0,r*.44,0,7);g.fill();g.fillStyle='#1a0a2a';g.beginPath();g.ellipse(0,0,r*.14,r*.36,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-r*.26,-r*.28,r*.16,r*.16);
  g.strokeStyle='#c49bff';g.lineWidth=r*.12;for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(Math.sin(a)*r*.75,-Math.cos(a)*r*.75);g.lineTo(Math.sin(a)*r*1.05,-Math.cos(a)*r*1.05);g.stroke()}g.restore();return}
 return o(k,r)}}
/* ---- mode test : colonne « Lupior » ---- */
const TST_LUP=[
 ['Fin en solo',()=>{G.tstLup='fin';tstSay('Le boss final tombe en fermant ce menu')}],
 ['Descente en ascenseur',()=>{G.tstLup='asc';tstSay('L\'ascenseur part en fermant ce menu')}],
 ['Étage Projet L',()=>{G.tstLup='labo';tstSay('Tu arrives au sous-sol en fermant ce menu')}],
 ['Salle des cuves',()=>{G.tstLup='cuves';tstSay('La salle des cuves s\'ouvre en fermant ce menu')}],
 ['Combat contre Lupior',()=>{G.tstLup='combat';tstSay('Il se réveille en fermant ce menu')}],
 ['Sa phase de copie',()=>{G.tstLup='p2';tstSay('Il te copie en fermant ce menu')}],
 ['Sa phase corrompue',()=>{G.tstLup='p3';tstSay('La corruption le gagne en fermant ce menu')}],
 ['Double psychique (A)',()=>{const m=act();m.ab=[SIG_LUP,(m.ab||[]).find(id=>id&&id!==SIG_LUP)].filter(Boolean);m.cds=[0,0];tstSay('Double psychique est sur la touche A')}]];
TST_ACTS.push(['Lupior',TST_LUP]);
function tstLupPhase(n){tstLab('legende');const r=R();lupRoom(r,0);const F=G.lupF;F.ph='wait';F.boom=1;F.neon=99;F.hx=CX;F.hy=CY-40;lupSpawn(F);G.enc=null;r.encSeen=true;resumePlay();r.wild.hp=1;F.p2=n===3?1:0}
{const o=closeTest;closeTest=function(){const L=G.tstLup;if(!['asc','p2','p3'].includes(L)){o();return}G.tstLup=null;o();if(L==='asc'){G.test=true;G.leg=null;G.pension=null;G.team=[act()];G.act=0;startElevator()}else tstLupPhase(L==='p2'?2:3)}}
