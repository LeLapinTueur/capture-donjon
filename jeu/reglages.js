/* Capture Donjon — jeu/reglages.js */
/* ================= options, difficulté et champions ================= */

/* ---------- options (volumes séparés, tremblements) : gardées sur l'appareil ---------- */
const OPT={mv:1,fv:1,uv:1,shake:true};
try{const o=JSON.parse(localStorage.getItem('cd.opts')||'null');if(o){for(const k of['mv','fv','uv'])if(o[k]>=0&&o[k]<=1)OPT[k]=o[k];OPT.shake=o.shake!==false}}catch(e){}
const saveOpts=()=>{try{localStorage.setItem('cd.opts',JSON.stringify(OPT))}catch(e){}setVol()};
const step10=(v,d)=>Math.max(0,Math.min(1,Math.round((v+d*.1)*10)/10));
function optItems(){const fromPause=G.optBack==='pause',vol=(t,sub,get,set)=>({t:`${t} : ${Math.round(get()*100)} %`,sub,bar:get(),adj:d=>{set(step10(get(),d));if(!SND.on)SND.on=true;saveAudio();saveOpts();uiSnd('move')},a:()=>{set(get()>=1?0:step10(get(),1));if(!SND.on)SND.on=true;saveAudio();saveOpts();uiSnd('ok')}});
 const L=[vol('Volume général','← → pour régler',()=>SND.vol,v=>SND.vol=v),vol('Musique','Touche M : couper ou remettre',()=>OPT.mv,v=>OPT.mv=v),vol('Effets sonores','Tirs, coups, ramassages',()=>OPT.fv,v=>OPT.fv=v),vol('Sons d\'interface','Menus et boutons',()=>OPT.uv,v=>OPT.uv=v),
  {t:`Tremblements d'écran : ${OPT.shake?'activés':'désactivés'}`,sub:'Coups, explosions, boss',a:()=>{OPT.shake=!OPT.shake;saveOpts()},adj:()=>{OPT.shake=!OPT.shake;saveOpts()}}];
 if(!fromPause)L.push({t:'Bestiaire et éditeur',sub:'Créatures, apparences, encyclopédie',a:()=>$('dex').scrollIntoView({behavior:'smooth'})},{t:'Sauvegardes',sub:'Effacer ou réinitialiser',a:()=>{renderData();$('dataBox').hidden=false;$('dataClose').focus()}});
 L.push({t:'Retour',a:optBack});return L}
function optBack(){if(G.optBack==='pause'){G.optBack=null;G.mode='pause';G.msel=1}else G={mode:'home',msel:2}}

/* ---------- difficulté ---------- */
const DIFF={easy:{n:'Exploratrice',c:'#7dff8a',dmg:.6,ehp:.8,timer:40,cap:1.15,coins:15,balls:5,d:'Moins de dégâts reçus, ennemis plus fragiles, 40 s pour capturer'},
 normal:{n:'Normale',c:'#9be7ff',dmg:1,ehp:1,timer:30,cap:1,coins:5,balls:3,d:'L\'expérience prévue'},
 hard:{n:'Aguerrie',c:'#ff6b5a',dmg:1.35,ehp:1.25,timer:25,cap:.9,coins:5,balls:2,d:'Coups plus forts, ennemis plus solides, 25 s pour capturer'}};
const DKEYS=['easy','normal','hard'];
let diffPick=(()=>{try{const v=localStorage.getItem('cd.diff');return DIFF[v]?v:'normal'}catch(e){return'normal'}})();
const DF=()=>DIFF[(G&&G.diff)||'normal']||DIFF.normal;
const capTime=()=>DF().timer;
function setDiffPick(k){if(!DIFF[k])return;diffPick=k;try{localStorage.setItem('cd.diff',k)}catch(e){}}
const DBTN=i=>({x:CX-330+i*226,y:550,w:208,h:46});
function drawDiffPick(){ctx.textAlign='center';ctx.fillStyle='#d8cde8';ctx.font=F(13,700);ctx.fillText('DIFFICULTÉ  (↑ ↓ ou clic)',CX,543);
 DKEYS.forEach((k,i)=>{const b=DBTN(i),D=DIFF[k],on=diffPick===k,hv=inR(mouse,b);ctx.fillStyle=on?'#2c2140':hv?'#241b33':'#1a1424';rr(b.x,b.y,b.w,b.h,10);ctx.fill();ctx.strokeStyle=on?D.c:'#33284a';ctx.lineWidth=on?2.5:1.5;rr(b.x,b.y,b.w,b.h,10);ctx.stroke();
  ctx.fillStyle=on?D.c:'#b3a6c6';ctx.font=F(16,700);ctx.fillText(D.n,b.x+b.w/2,b.y+20);ctx.fillStyle=on?'#d8cde8':'#6d6380';ctx.font=F(10.5);let s=D.d;while(ctx.measureText(s).width>b.w-14&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,b.x+b.w/2,b.y+37)})}

/* ---------- champions : monstres corrompus renforcés, avec une aura et un comportement ---------- */
const CHAMP={rapide:{n:'rapide',c:'#ffd23f'},colosse:{n:'colosse',c:'#ff5a5a'},diviseur:{n:'diviseur',c:'#7dff8a'},explosif:{n:'explosif',c:'#ff9f43'},regen:{n:'régénérant',c:'#ff9ad5'}};
function rollChampions(r){if(r.type!=='combat')return;const p=G.floor>=2?.09:.04,cand=r.enemies.filter(e=>e.kind==='mon'&&!e.boss&&!e.elite);if(!cand.length||Math.random()>p*Math.min(4,cand.length))return;
 makeChampion(pick(cand),pick(Object.keys(CHAMP)))}
function makeChampion(e,k){e.champ=k;e.hp=e.max=e.max*1.3;if(k==='rapide')e.sf*=1.6;if(k==='colosse'){e.hp=e.max=e.max*1.8;e.r*=1.3}}
function champUpd(e,dt){if(e.champ==='regen'&&e.hp>0){e.rgT=(e.rgT||0)+dt;if(e.flash>0)e.rgT=0;if(e.rgT>1.5&&e.hp<e.max){e.hp=Math.min(e.max,e.hp+e.max*.04*dt);if(Math.random()<dt*3)txt(e.x,e.y-e.r-10,'+','#ff9ad5')}}}
function champDeath(r,e){if(!e.champ)return;const c=CHAMP[e.champ].c;burst(e.x,e.y,c,24,200);
 if(e.champ==='diviseur')for(const o of[-1,1]){const[sx,sy]=snapWalk(r,e.x+o*18,e.y);const s=mkMonEnemy(e.id,sx,sy,Math.max(1,e.lvl-2));s.hp=s.max=s.max*.4;s.r*=.75;s.cd=rnd(.6,1.2);r.enemies.push(s)}
 if(e.champ==='explosif'){G.shake=Math.max(G.shake,.25);for(let k=0;k<10;k++){const a=k/10*Math.PI*2;G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:6,l:3,c:'#ff9f43',ty:'feu',lv:e.lvl})}}
 addPick(r,e.x,e.y,'coin5');const q=Math.random();if(q<.35)addPick(r,e.x+12,e.y,Math.random()<.4?'superball':'ball');else if(q<.5)addPick(r,e.x+12,e.y,'heart');
 gainXp(4+2*(e.st-1),e.lvl,e.x,e.y);msg(`Champion ${CHAMP[e.champ].n} vaincu !`)}
function drawChampAura(e){if(!e.champ)return;const c=CHAMP[e.champ].c,t=performance.now()/1000,p=.5+.5*Math.sin(t*5+e.x);
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(e.x,e.y,e.r*.4,e.x,e.y,e.r+18);g.addColorStop(0,c+'00');g.addColorStop(.7,c+Math.round(40+40*p).toString(16));g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,e.y,e.r+18,0,7);ctx.fill();ctx.restore();
 ctx.save();ctx.strokeStyle=c;ctx.globalAlpha=.55+.35*p;ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(e.x,e.y,e.r+10,t*2,t*2+7);ctx.stroke();ctx.restore()}
function drawChampTag(e){if(!e.champ)return;const c=CHAMP[e.champ].c,y=e.y-e.r-40;ctx.save();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(e.x-7,y+4);ctx.lineTo(e.x-7,y-3);ctx.lineTo(e.x-3.5,y+1);ctx.lineTo(e.x,y-5);ctx.lineTo(e.x+3.5,y+1);ctx.lineTo(e.x+7,y-3);ctx.lineTo(e.x+7,y+4);ctx.closePath();ctx.fill();ctx.strokeStyle='#1b1422';ctx.lineWidth=1;ctx.stroke();
 if(dist(e.x,e.y,P.x,P.y)<170){ctx.font=F(10,700);ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(`Champion ${CHAMP[e.champ].n}`,e.x,y-8)}ctx.restore()}
