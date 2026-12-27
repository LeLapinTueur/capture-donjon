/* Capture Donjon — jeu/lupior.js */
/* ================= quête de Lupior (étape 1) : l'épreuve, les derniers mots du boss final, l'ascenseur =================
   · Épreuve : jouer toute la partie avec sa seule créature de départ (G.solo). Toute créature qui rejoint l'équipe
     (capture, œuf, prisonnier, échange…) rompt l'épreuve, sans aucun message ni symbole. Les autres quêtes légendaires
     ne la rompent pas tant qu'on ne capture rien. Évolutions, CT, vitamines et breloques sont permises.
   · Boss final vaincu (r.bye) : 'fall' (il chancelle) → ses derniers mots → 'down' (il s'effondre).
       – avec une équipe : écran de victoire ;
       – seul : 'dark' (les torches s'éteignent, l'alarme sonne) → 'choice' : à gauche l'air libre (fin de la partie),
         à droite un ascenseur vers le laboratoire.
   · La victoire est acquise dès que le boss tombe. La partie reste sauvegardée (G.lab) tant qu'on n'a pas choisi : on
     la reprend devant les deux sorties. */
const LAB_LINE={lock:'Ha… ha… Battu… par de simples créatures de la grotte ? Reprends-la, ta grotte. La Team Croquette n\'a pas dit son dernier mot…',
 team:'Ha… ha… Il t\'a fallu toute une bande pour me battre. LUI, là-dessous, n\'ouvrira jamais les yeux pour toi. Il attend quelqu\'un qui n\'a besoin que d\'un seul ami.',
 solo:'Rien que vous deux… depuis le début ? Non… Alors il a raison… Ne descendez pas. NE LE RÉVEILLEZ PAS !'};
const LUP=3,LAB_OPEN=5.2;
/* ---- l'épreuve : une seule créature, celle du départ ---- */
const evoRoot=id=>EVO[id]?EVO[id].root:id;
function soloHolds(){return!!(G.team&&G.team.length===1&&!G.pension&&!G.pending&&G.startId&&evoRoot(G.team[0].id)===evoRoot(G.startId))}
let LABW=null;/* état du laboratoire pendant le chargement d'une partie : les salles en ont besoin dès leur création */
{const o=newGame;newGame=function(id,snap){LABW=snap&&snap.lab&&snap.lab.st==='lab'?{...snap.lab}:null;try{o(id,snap)}finally{G.lab=LABW;LABW=null}if(G.lab)G.won=true;if(!snap)G.solo=true;else G.solo=typeof snap.solo==='boolean'?snap.solo:soloHolds()&&!G.captures&&!G.rescues;
 if(snap&&snap.lab&&snap.lab.st==='asc')try{labResume(snap.lab)}catch(e){logErr('labResume',e)}}}
{const o=saveRun;saveRun=function(){if(G.won&&!G.lab)return;/* partie déjà gagnée : rien à reprendre */o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.solo=!!G.solo;s.lab=G.lab?{...G.lab}:null;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object'){if(typeof x.solo==='boolean')r.solo=x.solo;const L=x.lab,n=(v,b)=>Number.isFinite(+v)?clamp(+v,0,b):0;r.lab=!L?null:L.st==='croo'?{st:'croo',roll:n(L.roll,1),fight:['on','cap','done'].includes(L.fight)?L.fight:'on',how:L.how==='capture'?'capture':L.how==='fuite'?'fuite':null}:L.st==='asc'?{st:'asc',sky:!!L.sky,team:!!L.team}:L.st==='lab'?{st:'lab',cap:!!L.cap,roll:n(L.roll,1),clean:Math.round(n(L.clean,9)),nC:4,fight:['on','cap','done'].includes(L.fight)?L.fight:null,how:L.how==='capture'?'capture':L.how==='fuite'?'fuite':null}:null}return r}}
{const o=barnTrade;barnTrade=function(i,b){o(i,b);G.solo=false}}
/* ---- la fin de partie ---- */
function winNow(){G.lab=null;G.desc=null;G.mode='win';G.endT=performance.now();clearRun();jingle('floor')}
function finalBye(r,tr){r.bye={ph:'fall',t:0,x:tr.x,y:tr.y,face:tr.face||1,solo:!!G.solo&&soloHolds()&&legOpen(),lock:!legOpen()};jingle('capture');
 /* succès acquis tout de suite (même si on quitte), mais montrés après les derniers mots */
 const n=ACH_Q.length;ach('final');if(G.solo&&soloHolds())ach('lupsolo');if(G.diff==='hard')ach('finalhard');if(!(G.rel||[]).length&&!G.defi.old)ach('mains');defiWin();r.bye.q=ACH_Q.splice(n);
 /* les quatre étoiles de Croo : le ciel s'ouvrira aussi (croo-ciel.js) */
 r.bye.sky=typeof crooSkyReady==='function'&&crooSkyReady();if(r.bye.solo||r.bye.sky){G.lab={st:'asc',sky:r.bye.sky,team:!r.bye.solo};saveRun()}else clearRun()}
function byeUpd(dt){const r=R(),B=r&&r.bye;if(!B||G.mode!=='play')return;B.t+=dt;const once=(k,f)=>{if(!B['s'+k]&&B.t>=k){B['s'+k]=1;f()}};
 if(B.ph==='fall'){if(B.t>=1){bossTalk(r,B.solo?LAB_LINE.solo:B.lock?LAB_LINE.lock:LAB_LINE.team,()=>{for(const k in B)if(/^s\d/.test(k))delete B[k];B.ph='down';B.t=0;G.shake=.5;burst(B.x,B.y,'#f2c14e',60,300);burst(B.x,B.y,'#ffffff',40,240);atkSnd('thud',B.x,B.y);msg('Le Grand Croquetteur est vaincu ! La grotte est libérée !');ACH_Q.push(...(B.q||[]))});if(G.talk)G.talk.hint='continuer'}return}
 if(B.ph==='down'){if(!B.solo){if(B.sky){if(B.t>=2.2){B.ph='choice';B.t=0}}else if(B.t>=2.4)winNow();return}if(B.t>=2.2){B.ph='dark';B.t=0}return}
 if(B.ph==='dark'){[.5,1.1,1.7,2.3].forEach(k=>once(k,()=>{atkSnd('souffle');atkSnd('tap')}));once(3.4,()=>labAlarm(B));
  once(4.2,()=>{atkSnd('rumble',null,null,1.4);G.shake=Math.max(G.shake||0,.25);burst(IX1,CY,'#8a8a96',18,140)});once(4.8,()=>burst(IX0,CY,'#ffe9b0',14,120));if(B.t>=LAB_OPEN){B.ph='choice';B.t=0}}
 if(B.solo&&(B.ph==='choice'||(B.ph==='dark'&&B.t>3.4))){B.al=(B.al||0)-dt;if(B.al<=0)labAlarm(B)}
 if(B.ph==='choice'){if(Math.abs(P.y-CY)<36){if(B.solo&&P.x>IX1-P.r-10)startElevator();else if(P.x<IX0+P.r+10)winNow()}}}
{const o=update;update=function(dt){o(dt);if(!G.team)return;if(G.solo&&!soloHolds())G.solo=false;try{byeUpd(dt)}catch(e){logErr('fin',e)}}}
/* l'alarme, au loin : deux tons sourds */
function labAlarm(B){B.al=1.9;B.at=performance.now();const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const t=a.currentTime+.01,d=SND.fx||SND.master;tone(t,415,.34,.25,.035,d);tone(t+.42,311,.42,.25,.035,d)}
{const o=musicWant;musicWant=function(){const r=G.rooms&&G.team&&R();if((r&&r.bye&&(r.bye.solo||r.bye.sky)&&r.bye.ph!=='fall')||(G.desc&&G.desc.lab))return null;return o()}}
/* reprise devant les deux sorties */
function labResume(L){L=L||{};const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='final'),r=G.rooms[k];if(!r)return;if(!r.init)initRoom(r);r.enemies=[];r.cleared=true;r.fin={ph:'open',open:1,w:6,gone:performance.now()-1e5};r.boss={ph:'done',final:true,admin:true,bk:'chef',name:BOSSES.chef.n};
 r.bye={ph:'choice',t:9,x:CX,y:IY0+90,solo:!L.team,sky:!!L.sky,old:true};G.won=true;G.lab={st:'asc',sky:!!L.sky,team:!!L.team};enter(k,null);P.x=CX;P.y=CY;saveRun()}
/* ---- dessin : le chef, l'obscurité, les deux sorties ---- */
function drawByeFloor(r,t){const B=r.bye;if(!B||B.old)return;if(B.ph==='fall'||B.ph==='down'){const k=B.ph==='down'?Math.min(1,B.t/.5):0,a=B.ph==='down'?Math.max(0,1-Math.max(0,B.t-1.4)/.7):1;if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(B.x+(B.ph==='fall'?Math.sin(t*34)*1.5:0),B.y+k*6);ctx.rotate(k*1.45*B.face);drawTrainer({x:0,y:0,admin:true,bk:'chef',face:B.face,flash:B.ph==='fall'&&G.mode==='play'?.08+.08*Math.sin(t*20):0,wind:0},1.35);ctx.restore()}}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);if(r.bye)try{drawByeFloor(r,t)}catch(e){logErr('finD',e)}}}
function labOpen(B){return B.ph==='choice'?(B.solo?1:clamp((B.t-.3)/.9,0,1)):B.ph==='dark'?clamp((B.t-4.2)/(LAB_OPEN-4.2),0,1):0}
/* à droite : l'ascenseur de métal ; ses portes coulissent dans le mur */
function drawLift(k,t,on){const p=LUP,x0=IX1,w=WT+12,hh=48,M=['#7a8290','#8c94a2','#6a7280'];if(k<=0)return;
 for(let y=-hh-9;y<hh+9;y+=p)for(let x=0;x<w;x+=p){const fr=Math.abs(y+1)>=hh-3||x>=w-9;if(!fr)continue;const n=((x+y*3)/p%7+7)%7;ctx.fillStyle=(x%24===12&&Math.abs(y%24)===12)?'#c8d0dc':n===0?M[1]:n===3?M[2]:M[0];ctx.fillRect(x0+x,CY+y,p,p)}
 /* la cabine éclairée */
 const g=ctx.createLinearGradient(x0,0,x0+w-9,0);g.addColorStop(0,'#cfd6e6');g.addColorStop(1,'#9a86c8');ctx.fillStyle=g;ctx.fillRect(x0,CY-hh+3,w-9,hh*2-6);ctx.fillStyle='rgba(60,40,100,.35)';for(let y=-hh+9;y<hh-6;y+=12)ctx.fillRect(x0,CY+y,w-9,p);
 /* les deux battants */
 const s=Math.round((hh-3)*(1-k)/p)*p;for(const sd of[-1,1]){ctx.fillStyle='#4a505c';const y=sd<0?CY-hh+3:CY+hh-3-s;if(s>0){ctx.fillRect(x0,y,w-9,s);ctx.fillStyle='#e0a020';for(let q=0;q<s;q+=12)ctx.fillRect(x0,y+q,w-9,p)}}
 /* seuil rayé et gyrophare */
 for(let y=-hh+3;y<hh-3;y+=p){ctx.fillStyle=Math.floor((y+99)/9)%2?'#e0a020':'#1a1a22';ctx.fillRect(x0-p*2,CY+y,p*2,p)}
 const fl=on?.5+.5*Math.sin(t*7):0;ctx.fillStyle=fl>.5?'#ff5040':'#7a1a14';ctx.fillRect(x0+6,CY-hh-18,12,9);ctx.fillStyle='#3a3f4a';ctx.fillRect(x0+3,CY-hh-9,18,p);
 const g2=ctx.createRadialGradient(x0,CY,6,x0-20,CY,150);g2.addColorStop(0,`rgba(200,190,255,${.4*k})`);g2.addColorStop(1,'rgba(200,190,255,0)');ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g2;ctx.fillRect(x0-170,CY-150,170,300);ctx.restore()}
/* à gauche : la roche s'ouvre sur l'air libre, un rai de soleil entre dans la salle */
function drawDaylight(k,t){if(k<=0)return;const p=LUP,x0=IX0,hh=Math.round(42*k/p)*p;for(let y=-hh;y<hh;y+=p)for(let x=0;x<WT+9;x+=p){const e=Math.pow(Math.abs(y+1)/(hh+1),2.6)+Math.pow(x/(WT+9),2.6);if(e>1)continue;const u=x/(WT+9);const v=y/42,h1=.18+Math.sin(x*.16)*.09,sun=Math.hypot(x-30,y+18)<8,tr=v<h1&&v>h1-.34-.12*Math.sin(x*.5)&&(x/p)%7<3;ctx.fillStyle=e>.84?((x+y)/p%4?'#7a6c50':'#9a8a66'):sun?'#fffbe0':v>h1+.38?'#5fa84c':v>h1?'#86c860':tr?'#3f7a4a':v>-.1?'#d8f0f4':v>-.5?'#a8dcf4':'#7cc4ee';ctx.fillRect(x0-x-p,CY+y,p,p)}
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(x0,0,x0+230,0);g.addColorStop(0,`rgba(255,225,150,${.42*k})`);g.addColorStop(1,'rgba(255,225,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,CY-hh);ctx.lineTo(x0+230,CY-hh-40);ctx.lineTo(x0+230,CY+hh+70);ctx.lineTo(x0,CY+hh);ctx.closePath();ctx.fill();ctx.restore();
 for(let i=0;i<9;i++){const u=(t*.09+i*.113)%1;ctx.fillStyle=`rgba(255,240,190,${.55*(1-u)*k})`;ctx.fillRect(Math.round((x0+u*200)/p)*p,Math.round((CY-30+((i*37)%70)+Math.sin(t+i)*8)/p)*p,p,p)}}
function drawByeOver(t){const r=R(),B=r&&r.bye;if(!B||!(B.solo||B.sky)||(B.ph!=='dark'&&B.ph!=='choice'))return;const ww=worldW(),wh=worldH(),n=!B.solo?Math.min(2,B.t):B.ph==='choice'?4:[.5,1.1,1.7,2.3].filter(k=>B.t>=k).length,k=labOpen(B);
 const g=ctx.createRadialGradient(P.x,P.y,20,P.x,P.y,190);g.addColorStop(0,`rgba(5,3,12,${.1*n})`);g.addColorStop(1,`rgba(5,3,12,${.215*n})`);ctx.fillStyle=g;ctx.fillRect(-200,0,ww+400,wh+200);
 drawDaylight(k,t);if(B.solo)drawLift(k,t,B.ph==='choice'||B.t>3.4);
 if(B.at){const u=(performance.now()-B.at)/1000;if(u<1.1){ctx.fillStyle=`rgba(255,40,30,${.16*Math.sin(Math.min(1,u/1.1)*Math.PI)})`;ctx.fillRect(-200,0,ww+400,wh+200)}}
 if(k>=1){ctx.textAlign='center';ctx.font=F(13,700);const lab=(x,y,s,c)=>{const d=dist(P.x,P.y,x,y);if(d>230)return;ctx.globalAlpha=Math.min(1,(230-d)/60)*(.75+.25*Math.sin(t*4));ctx.fillStyle=c;ctx.fillText(s,x,y);ctx.globalAlpha=1};lab(IX0+100,CY-74,'Sortir à l\'air libre','#ffe9b0');lab(IX0+100,CY-57,'(fin de la partie)','#d8c890');if(B.solo)lab(IX1-90,CY-68,'Descendre…','#d8ccff')}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawByeOver(t)}catch(e){logErr('finO',e)}}}
/* ================= la descente en ascenseur (non jouable) =================
   La créature, seule dans la cabine, regarde défiler la roche, puis le béton, puis les cuves du laboratoire. Tout en
   bas, dans la dernière cuve, deux yeux s'ouvrent. */
const EL_IN=1.2,EL_CLOSE=2,EL_STOP=11,EL_END=12.6,EL_RIDE=8.4/* arrêt de la cabine ; les portes s'ouvrent plus tard */,EL_W=480,EL_H=300,EL_L=2700;
function startElevator(){if(G.mode!=='play'||G.desc)return;G.mode='descend';atkSnd('zip');G.desc={lab:true,t:0,hideP:true,px:P.x,py:P.y,tx:IX1+26,ty:CY,id:act().id,sh:act().shiny,from:9,to:10,gen:true};for(const k in keys)keys[k]=false;mouse.down=false;try{labShaft()}catch(e){logErr('puits',e)}}
let LSH=null;
function labShaft(){if(LSH)return LSH;const p=LUP,c=document.createElement('canvas');c.width=EL_W;c.height=EL_L;const g=c.getContext('2d'),R0=mulberry(150),rock=1000,conc=1450,px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 for(let y=0;y<conc;y+=p)for(let x=0;x<EL_W;x+=p){const d=y/rock,n=volNoise(x>>3,y>>3,41),m=volNoise(x>>4,y>>4,17);if(y<rock-20+Math.sin(x*.05)*12){const v=m*.6+n*.4;px(x,y,p,p,v>.72?'#4a3a34':v>.45?'#382b2a':v>.2?'#2a2024':'#1e171c');if(n>.985)px(x,y,p*2,p*2,d>.5?'#8a6ad0':'#5a8a9a')}
  else{const gx=x%96<p,gy=(y-rock)%72<p;px(x,y,p,p,gx||gy?'#2a2d35':n>.8?'#4a4e58':'#41454f')}}
 for(let k=0;k<9;k++){const x=30+R0()*(EL_W-80),y=60+R0()*(rock-160);for(let i=0;i<7;i++){px(Math.round((x+i*6)/p)*p,Math.round((y+Math.sin(i*.8)*8)/p)*p,p*2,p,'#b8a888');px(Math.round((x+i*6)/p)*p,Math.round((y+Math.sin(i*.8)*8-6)/p)*p,p,p*4,'#9a8a6c')}}
 for(const x of[48,66,408]){px(x,rock,12,conc-rock,'#6a4a3a');px(x+p,rock,p,conc-rock,'#9a7260');for(let y=rock+40;y<conc;y+=90)px(x-p,y,18,9,'#4a3026')}
 /* le laboratoire : trois étages de cuves */
 px(0,conc,EL_W,EL_L-conc,'#14101f');const pool=DEX.filter(d=>!isMythe(d)&&(hasT(d,'psy')||hasT(d,'spectre')||hasT(d,'tenebres')));
 for(let f=0;f<3;f++){const y0=conc+f*300;px(0,y0,EL_W,24,'#8a92a2');px(0,y0+24,EL_W,p,'#c8d0de');px(0,y0+276,EL_W,24,'#5a6070');for(let x=12;x<EL_W;x+=48)px(x,y0+9,6,6,'#5a6070');for(let x=90;x<EL_W;x+=160){px(x,y0+27,60,6,'#f4f0ff');px(x-6,y0+33,72,p,'rgba(220,210,255,.35)')}
  for(let k=0;k<4;k++){const x=24+k*114,broke=(f*4+k)%5===3;px(x-6,y0+228,96,48,'#4a505e');px(x-6,y0+228,96,6,'#7a8290');px(x-6,y0+60,96,18,'#4a505e');for(let yy=78;yy<228;yy+=p)for(let xx=0;xx<84;xx+=p){const ed=xx<p*2||xx>=78,n=volNoise((x+xx)>>3,(y0+yy)>>3,9);if(broke&&yy<170+Math.sin(xx*.4)*14&&!ed)continue;if(broke&&!ed&&yy<205)continue;px(x+xx,y0+yy,p,p,ed?'#b8a8e8':n>.6?'#5a3a9a':'#48308a')}
   if(!broke){const q=document.createElement('canvas');q.width=q.height=120;const h=q.getContext('2d');drawMon(h,pick(pool),60,88,1.6,{still:true,dir:'front',noShadow:true});h.globalCompositeOperation='source-atop';h.fillStyle='rgba(30,14,64,.86)';h.fillRect(0,0,120,120);g.drawImage(q,x-18,y0+92)}
   else for(let i=0;i<8;i++)px(x+6+i*9,y0+222-((i*7)%5)*p,6,6,i%2?'#b8a8e8':'#7a5ac0');
   px(x+30,y0+240,24,9,broke?'#ff5040':'#7ad15a')}}
 /* tout en bas : la grande cuve */
 {const y0=conc+900;px(0,y0,EL_W,EL_L-y0,'#0c0914');px(0,y0,EL_W,24,'#5a6070');const x=150,w=180;px(x-15,y0+42,w+30,27,'#4a505e');px(x-15,y0+42,w+30,6,'#8a92a2');px(x-15,y0+279,w+30,60,'#4a505e');px(x-15,y0+279,w+30,6,'#8a92a2');for(let yy=69;yy<279;yy+=p)for(let xx=0;xx<w;xx+=p){const ed=xx<p*3||xx>=w-p*3,n=volNoise((x+xx)>>3,(y0+yy)>>3,23);px(x+xx,y0+yy,p,p,ed?'#cbb8ff':n>.62?'#3c2478':'#2e1a62')}
  const q=document.createElement('canvas');q.width=q.height=220;const h=q.getContext('2d');drawMon(h,sp(150),110,170,3.1,{still:true,dir:'front',noShadow:true,noAura:true});h.globalCompositeOperation='source-atop';h.fillStyle='rgba(20,8,48,.93)';h.fillRect(0,0,220,220);g.drawImage(q,x+w/2-110,y0+72);for(const xx of[24,54,390,420])for(let yy=60;yy<330;yy+=p)px(xx+Math.round(Math.sin(yy*.03+xx)*2)*p,y0+yy,6,p,'#2a2438')}
 return LSH={c,big:conc+900}}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.lab){o(dt);return}const t0=d.t;d.t+=dt;const at=(k,f)=>{if(t0<k&&d.t>=k)f()};
 at(EL_IN,()=>atkSnd('zip'));at(EL_CLOSE,()=>{atkSnd('thud');atkSnd('rumble',null,null,3)});at(EL_CLOSE+3.2,()=>atkSnd('rumble',null,null,3));at(EL_RIDE,()=>atkSnd('thud'));at(EL_RIDE+.9,()=>atkSnd('rise'));at(EL_STOP-.1,()=>atkSnd('chime'));at(EL_STOP,()=>atkSnd('zip'));
 if(d.t>=EL_END){G.desc=null;if(typeof enterLab==='function')enterLab();else winNow()}}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.lab){if(d.t>EL_CLOSE&&d.t<EL_STOP)d.t=EL_STOP;return}o()}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.lab){o();return}const t=d.t,p=LUP,ease=q=>q*q*(3-2*q);
 if(t<EL_IN){const q=t/EL_IN,e=ease(q);ctx.save();ctx.beginPath();ctx.rect(0,0,IX1+WT+3-CAM.x,H);ctx.clip();drawMon(ctx,sp(d.id),d.px+(d.tx-d.px)*e-CAM.x,d.py+(d.ty-d.py)*e-CAM.y,1.1*SPR_K,{sh:d.sh,lx:1,ly:0,walk:true});ctx.restore();ctx.fillStyle=`rgba(5,3,12,${Math.max(0,(q-.6)/.4)})`;ctx.fillRect(0,0,W,H);return}
 const L=labShaft(),q=clamp((t-EL_CLOSE)/(EL_RIDE-EL_CLOSE),0,1),e=q<.12?q*q/.24:q>.86?1-Math.pow((1-q)/.14,2)*.07:.06+(q-.12)*(.87/.74),max=EL_L-EL_H,off=e*max,run=q>0&&q<1,vib=run?Math.sin(t*50)*1:0,wx=SCX-EL_W/2,wy=150+vib;
 ctx.fillStyle='#0a0810';ctx.fillRect(0,0,W,H);
 /* derrière la vitre */
 ctx.save();ctx.beginPath();ctx.rect(wx,wy,EL_W,EL_H);ctx.clip();ctx.imageSmoothingEnabled=false;ctx.drawImage(L.c,0,Math.round(off/p)*p,EL_W,EL_H,wx,wy,EL_W,EL_H);
 const deep=off>1000,sp0=run?1:0;for(let k=0;k<3;k++){const yy=wy+EL_H-(((off*1.25+k*260)%780)/780)*(EL_H+260)+120;if(run&&off<1350){ctx.fillStyle='rgba(255,214,140,.55)';ctx.fillRect(wx+18,yy,42,6);ctx.fillRect(wx+EL_W-60,yy,42,6);const g=ctx.createRadialGradient(SCX,yy,10,SCX,yy,300);g.addColorStop(0,'rgba(255,214,140,.14)');g.addColorStop(1,'rgba(255,214,140,0)');ctx.fillStyle=g;ctx.fillRect(wx,yy-200,EL_W,400)}}
 if(off>1300){ctx.fillStyle=`rgba(120,80,220,${.10+.05*Math.sin(t*2)})`;ctx.fillRect(wx,wy,EL_W,EL_H);for(let k=0;k<14;k++){const u=(t*.25+k*.13)%1,x=wx+((k*71)%EL_W);ctx.fillStyle=`rgba(200,180,255,${.5*(1-u)})`;ctx.fillRect(Math.round(x/p)*p,Math.round((wy+EL_H-u*EL_H)/p)*p,p,p)}}
 /* les yeux s'ouvrent dans la dernière cuve */
 const eye=clamp((t-EL_RIDE-.9)/.5,0,1);if(eye>0){const ey=wy+L.big-off+168;for(const s of[-1,1]){const ex=SCX+s*15,h=Math.max(1,Math.round(3*eye))*p;const g=ctx.createRadialGradient(ex,ey,1,ex,ey,34);g.addColorStop(0,`rgba(230,170,255,${.8*eye})`);g.addColorStop(1,'rgba(230,170,255,0)');ctx.fillStyle=g;ctx.fillRect(ex-34,ey-34,68,68);ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(ex/p)*p-p*2,Math.round((ey-h/2)/p)*p,p*4,h)}}
 ctx.fillStyle='rgba(200,220,255,.05)';ctx.beginPath();ctx.moveTo(wx+60,wy);ctx.lineTo(wx+150,wy);ctx.lineTo(wx+40,wy+EL_H);ctx.lineTo(wx,wy+EL_H);ctx.lineTo(wx,wy+170);ctx.fill();ctx.restore();
 /* la cabine : métal riveté, montant, afficheur */
 const M='#59606e',Ml='#7c8494',Md='#3b404b';ctx.fillStyle=M;ctx.fillRect(0,0,W,wy);ctx.fillRect(0,wy,wx,H);ctx.fillRect(wx+EL_W,wy,W,H);ctx.fillRect(0,wy+EL_H,W,H);
 ctx.fillStyle=Md;for(const x of[96,180,W-183,W-99])ctx.fillRect(x,vib,p,H);ctx.fillRect(0,wy-27,W,p);ctx.fillRect(0,wy+EL_H+27,W,p);ctx.fillStyle=Ml;for(let x=24;x<W;x+=48)for(const y of[wy-42,wy+EL_H+39]){ctx.fillRect(x,y,6,6)}for(let y=60;y<H;y+=60)for(const x of[wx-24,wx+EL_W+18])ctx.fillRect(x,y+vib,6,6);
 ctx.fillStyle='#22252d';ctx.fillRect(wx-9,wy-9,EL_W+18,9);ctx.fillRect(wx-9,wy+EL_H,EL_W+18,9);ctx.fillRect(wx-9,wy,9,EL_H);ctx.fillRect(wx+EL_W,wy,9,EL_H);ctx.fillRect(SCX-3,wy,6,q>=1?0:EL_H);
 {const fl=Math.min(9,Math.floor(e*10)),s=t<EL_CLOSE?'9':e>=.985?'L':`-${Math.max(1,fl)}`;ctx.fillStyle='#120a0c';ctx.fillRect(SCX-54,wy-93,108,48);ctx.fillStyle='#22252d';ctx.fillRect(SCX-57,wy-96,114,p);ctx.textAlign='center';ctx.font=F(32,700);ctx.fillStyle='#ff5040';ctx.fillText(s,SCX+(s==='L'||s==='9'?0:0),wy-58);if(run&&Math.floor(t*4)%2){ctx.beginPath();ctx.moveTo(SCX+36,wy-74);ctx.lineTo(SCX+46,wy-74);ctx.lineTo(SCX+41,wy-64);ctx.fill()}}
 /* sol et créature, de dos */
 {const y=H-105+vib;ctx.fillStyle=Md;ctx.fillRect(0,y+6,W,H);ctx.fillStyle='#4a505c';for(let x=0;x<W;x+=24)ctx.fillRect(x+((x/24)%2?6:0),y+24,9,p),ctx.fillRect(x+((x/24)%2?0:9),y+48,9,p);const g=ctx.createRadialGradient(SCX,y,20,SCX,y,360);g.addColorStop(0,off>1300?'rgba(160,120,255,.28)':'rgba(255,220,160,.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,y-120,W,300);
  ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(SCX,y+36,40,10,0,0,7);ctx.fill();drawMon(ctx,sp(d.id),SCX,y+28,2.5,{still:true,dir:'back',sh:d.sh})}
 /* éclairage : la lumière grésille à l'arrivée */
 ctx.fillStyle=`rgba(5,3,12,${.22+(t>EL_RIDE&&t<EL_RIDE+.9?.4*(Math.sin(t*47)>.2?1:0):0)})`;ctx.fillRect(0,0,W,H);
 /* les portes se referment au départ */
 const dk=t<EL_CLOSE?1-ease((t-EL_IN)/(EL_CLOSE-EL_IN)):0;if(t<EL_CLOSE+.5){const a=t<EL_CLOSE?1:1-(t-EL_CLOSE)/.5;ctx.globalAlpha=a;const w=Math.round(W/2*(1-dk)/p)*p;ctx.fillStyle='#4a505c';ctx.fillRect(0,0,w,H);ctx.fillRect(W-w,0,w,H);ctx.fillStyle='#e0a020';ctx.fillRect(w-9,0,p,H);ctx.fillRect(W-w+6,0,p,H);ctx.globalAlpha=1;if(t<EL_IN+.25){ctx.fillStyle=`rgba(5,3,12,${1-(t-EL_IN)/.25})`;ctx.fillRect(0,0,W,H)}}
 /* textes */
 ctx.textAlign='center';if(q>.08&&q<.5){ctx.globalAlpha=Math.min(1,(q-.08)*14,(.5-q)*14);ctx.fillStyle='#e8e0d0';ctx.font=F(15,600);ctx.fillText('L\'ascenseur s\'enfonce, bien plus bas que la grotte…',SCX,wy+EL_H+66);ctx.globalAlpha=1}
 if(q>.6&&q<.95){ctx.globalAlpha=Math.min(1,(q-.6)*14,(.95-q)*20);ctx.fillStyle='#d8ccff';ctx.font=F(15,600);ctx.fillText('Des cuves. Des dizaines de cuves.',SCX,wy+EL_H+66);ctx.globalAlpha=1}
 if(t>EL_CLOSE+1&&t<EL_RIDE){ctx.fillStyle='#8a90a0';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-14)}
 if(t>=EL_STOP){const u=(t-EL_STOP)/(EL_END-EL_STOP),k=ease(Math.min(1,u/.45)),w=Math.round(W/2*k);ctx.fillStyle='#f0ecfa';ctx.fillRect(SCX-w,0,w*2,H);ctx.fillStyle='#4a505c';ctx.fillRect(SCX-w-9,0,9,H);ctx.fillRect(SCX+w,0,9,H);if(u>.35){ctx.globalAlpha=Math.min(1,(u-.35)*5);ctx.fillStyle='#4a2a8a';ctx.font=F(16,700);ctx.fillText('SOUS-SOL',SCX,H/2-34);ctx.fillStyle='#1e1236';ctx.font=F(54,700);ctx.fillText('Projet L',SCX,H/2+20);ctx.globalAlpha=1}}}}
/* ---- mode test ---- */
function tstSoloEnd(){G.test=true;G.leg=null;G.pension=null;G.team=[act()];G.act=0;G.solo=true;G.keys=[...(G.bossOrder||BOSS_IDS)];G.floor=8;G.mode='play';nextFloor();const k='0,-1',r=G.rooms[k];initRoom(r);r.enemies=[];r.cleared=true;r.fin={ph:'open',open:1,w:6,gone:performance.now()-1e5};r.boss={ph:'done',final:true,admin:true,bk:'chef',name:BOSSES.chef.n};enter(k,[0,-1]);P.x=CX;P.y=CY+60;G.won=true;r.bye={ph:'fall',t:0,x:CX,y:IY0+130,face:1,solo:true}}
{const o=closeTest;closeTest=function(){const L=G.tstLup;G.tstLup=null;o();if(L==='fin')tstSoloEnd()}}
