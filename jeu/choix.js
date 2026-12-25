/* Capture Donjon — jeu/choix.js */
/* ================= écran de choix de la créature de départ =================
   Une seule créature à la fois, au centre : ← → (ou Q / D, ou les flèches à l'écran) pour passer de l'une à l'autre.
   À droite : style de jeu, stats de base comparées aux autres starters, capacités, évolutions.
   Entrée / Espace ou « Commencer » lance la partie ; 1 à 9 lancent directement. ↑ ↓ changent la difficulté. */
const STARTERS=[1,4,7,...XSTART.map(x=>x[0])];
let tSel=(()=>{try{const v=+localStorage.getItem('cd.tsel');return v>=0&&v<STARTERS.length?v:0}catch(e){return 0}})(),tSlide={d:0,at:0};
const stLocked=i=>i>=3&&isLockedU('starter',STARTERS[i]);
function tMove(dir){let i=tSel;i=(i+dir+STARTERS.length)%STARTERS.length;tSel=i;tSlide={d:dir,at:performance.now()};try{localStorage.setItem('cd.tsel',i)}catch(e){}uiSnd('move')}
function tStart(i=tSel){if(stLocked(i)){uiSnd('back');return}newGame(STARTERS[i])}
/* zones cliquables */
const TPANEL={x:64,y:110,w:832,h:368},TARR=[{x:72,y:262,w:46,h:64},{x:842,y:262,w:46,h:64}],TGO={x:190,y:404,w:190,h:44},TDOT=i=>({x:SCX-(STARTERS.length*26)/2+i*26,y:484,w:22,h:22});
/* échelle des barres : la meilleure valeur parmi les starters remplit ~90 % */
const TSTATS=[['PV','#ff6b7a',s=>s.hp,v=>`${v}`],['Force','#ff6b5a',s=>s.dmg,v=>v.toFixed(2)],['Cadence','#f2c14e',s=>1/s.rate,v=>`${v.toFixed(1)} /s`],['Vitesse','#7dff8a',s=>s.spd,v=>`${Math.round(v)}`],['Vitesse des tirs','#9be7ff',s=>s.ss,v=>`${Math.round(v)}`],['Portée','#b98cff',s=>s.ss*s.range,v=>`${Math.round(v)}`]];
let TMAX=null;const tMax=()=>TMAX||(TMAX=TSTATS.map(([,,f])=>Math.max(...STARTERS.map(id=>f(sp(id).st)))/.9));
function tEvo(id){const L=[];let c=id,g=0;while(g++<3){const lv=evoLevel(c),n=lv&&c!==133?evoNext(c):null;if(!n)break;L.push([n,lv]);c=n}return L}
function drawTitle(){for(const id of[1,4,7])markSeen(id);const now=performance.now();homeBg(now/1000);ctx.fillStyle='rgba(8,5,12,.62)';ctx.fillRect(0,0,W,H);const id=STARTERS[tSel],d=sp(id),lk=stLocked(tSel),A=lk&&achOf('starter',id),tc=lk?'#5a4d70':TD[d.type].c;
 menuTitle('Choisis ta créature de départ',66,28);
 /* panneau */
 const P=TPANEL;menuPanel(P.x,P.y,P.w,P.h);
 ctx.strokeStyle='#2a2138';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(452,P.y+24);ctx.lineTo(452,P.y+P.h-24);ctx.stroke();
 /* flèches */
 TARR.forEach((b,k)=>{const hv=inR(mouse,b),nd=k?1:-1,push=tSlide.d===nd&&now-tSlide.at<160;woodBtn(b.x+(push?nd*3:0),b.y,b.w,b.h,hv||push,false,now/1000,10,300+k);
  const cx=b.x+b.w/2+(push?nd*3:0)+Math.sin(now/260)*nd*1.5,cy=b.y+b.h/2,s=k?1:-1;ctx.fillStyle=hv||push?'#ffd36b':'#d8cde8';ctx.beginPath();ctx.moveTo(cx+s*9,cy);ctx.lineTo(cx-s*6,cy-12);ctx.lineTo(cx-s*6,cy+12);ctx.closePath();ctx.fill()});
 /* colonne gauche : la créature */
 const t=Math.min(1,(now-tSlide.at)/220),e=1-Math.pow(1-t,3),off=tSlide.d*70*(1-e),LX=285;
 ctx.save();ctx.globalAlpha=.25+.75*e;const gl=ctx.createRadialGradient(LX,236,10,LX,236,130);gl.addColorStop(0,(lk?'#3a2e52':tc)+'55');gl.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gl;ctx.fillRect(LX-150,100,300,260);
 {ctx.fillStyle='#07050b';ctx.beginPath();ctx.ellipse(LX,314,90,20,0,0,7);ctx.fill();const sg=ctx.createLinearGradient(0,298,0,320);sg.addColorStop(0,'#3a2e4a');sg.addColorStop(1,'#1c1526');ctx.fillStyle=sg;ctx.fillRect(LX-86,300,172,10);ctx.beginPath();ctx.ellipse(LX,310,86,17,0,0,Math.PI);ctx.fill();ctx.fillStyle='#2e2440';ctx.beginPath();ctx.ellipse(LX,300,86,17,0,0,7);ctx.fill();ctx.save();ctx.beginPath();ctx.ellipse(LX,300,86,17,0,0,7);ctx.clip();ctx.fillStyle=STONE();ctx.fillRect(LX-90,280,180,40);ctx.restore();ctx.strokeStyle=(lk?'#4a3d62':tc)+'aa';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(LX,300,72,13,0,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,240,220,.12)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(LX,300,86,17,0,Math.PI,0);ctx.stroke();if(!lk){ctx.fillStyle=tc;for(let k=0;k<10;k++){const ph=(now/2600+k/10)%1,ax=LX+Math.sin(k*2.4)*70*(1-ph*.4)+Math.sin(now/700+k)*6,ay=300-ph*170;ctx.globalAlpha=Math.sin(ph*Math.PI)*.7*(.25+.75*e);ctx.beginPath();ctx.arc(ax,ay,1.6+(k%3)*.7,0,7);ctx.fill()}ctx.globalAlpha=.25+.75*e}}
 if(lk){try{ctx.filter='brightness(0)'}catch(_){}ctx.globalAlpha*=.7}
 drawMon(ctx,d,LX+off,240,4.2,{still:lk,noShadow:true});ctx.restore();
 ctx.textAlign='center';ctx.fillStyle=lk?'#6d6380':'#fff';ctx.font=F(30,700);ctx.fillText(lk?'???':d.name,LX,352);
 if(lk){ctx.fillStyle='#8a7da0';ctx.font=F(13,700);ctx.fillText('🔒 À débloquer',LX,380);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(A?`Succès « ${A.n} »`:'',LX,404);ctx.fillStyle='#d8cde8';ctx.font=F(14,600);wrap(A?A.d:'',LX,426,300,18);const pg=A&&achProg(A.id);if(pg){ctx.fillStyle='#f2c14e';ctx.font=F(13,700);ctx.textAlign='center';ctx.fillText(pg,LX,467)}}
 else{const ts=[d.type,d.type2].filter(Boolean);ctx.font=F(13,700);const ws=ts.map(x=>ctx.measureText(TD[x].n).width+22);let x=LX-(ws.reduce((a,b)=>a+b,0)+(ws.length-1)*8)/2;
  ts.forEach((ty,k)=>{ctx.fillStyle=TD[ty].c;rr(x,364,ws[k],22,11);ctx.fill();ctx.fillStyle='#14101c';ctx.textAlign='center';ctx.fillText(TD[ty].n,x+ws[k]/2,380);x+=ws[k]+8});
  const hv=inR(mouse,TGO),ly=hv?-2:0;woodBtn(TGO.x,TGO.y+ly,TGO.w,TGO.h,true,false,now/1000,12,777);if(hv)plateSparkles(TGO.x,TGO.y+ly,TGO.w,TGO.h,now/1000);drawCupule(ctx,TGO.x+28,TGO.y+ly+TGO.h/2,9,'basic',Math.sin(now/200)*.3,0);
  goldTxt('Commencer',TGO.x+TGO.w/2+12,TGO.y+ly+29,20,'center')}
 /* colonne droite : fiche */
 const RX=482,RW=340;ctx.textAlign='left';
 ctx.fillStyle='#8a7da0';ctx.font=F(12,700);ctx.fillText('STYLE DE JEU',RX,P.y+30);ctx.fillStyle=lk?'#5a4d70':'#e8def5';ctx.font=F(14);ctx.fillText(lk?'???':PLAY[d.type]+(d.type2?` · ${TD[d.type2].n} en second type`:''),RX,P.y+50);
 ctx.fillStyle='#8a7da0';ctx.font=F(12,700);ctx.fillText('STATS DE BASE',RX,P.y+80);
 const MX=tMax();TSTATS.forEach(([n,c,f,fm],k)=>{const y=P.y+92+k*24,v=f(d.st),bx=RX+122,bw=170;ctx.fillStyle='#b3a6c6';ctx.font=F(13,600);ctx.textAlign='left';ctx.fillText(n,RX,y+13);
  ctx.fillStyle='#0e0a14';rr(bx,y+3,bw,12,6);ctx.fill();if(!lk){ctx.fillStyle=c;rr(bx,y+3,Math.max(8,bw*Math.min(1,v/MX[k])*e),12,6);ctx.fill()}
  ctx.textAlign='right';ctx.fillStyle=lk?'#5a4d70':'#fff';ctx.font=F(13,700);ctx.fillText(lk?'?':fm(v),RX+RW,y+13)});
 const ay=P.y+246;ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=F(12,700);ctx.fillText('CAPACITÉS À APPRENDRE',RX,ay);
 if(lk){ctx.fillStyle='#5a4d70';ctx.font=F(13);ctx.fillText('???',RX,ay+22)}
 else{const sab={eau:'eau:2',plante:'plante:2'}[d.type],L=abList(d);let x=RX,y=ay+10,hov=null;ctx.font=F(12,600);
  for(const k of L){const[ty,i]=k.split(':'),a=AB[ty][+i],st=k===sab,lb=(st?'★ ':'')+a[0],w=ctx.measureText(lb).width+18;if(x+w>RX+RW){x=RX;y+=26}
   const b={x,y,w,h:21},hv=inR(mouse,b);if(hv)hov=[a,st];ctx.fillStyle=hv?'#2f2445':'#1d1628';rr(x,y,w,21,10);ctx.fill();ctx.strokeStyle=st?'#f2c14e':TD[ty].c+'99';ctx.lineWidth=1.5;rr(x,y,w,21,10);ctx.stroke();ctx.fillStyle=st?'#f2c14e':'#e8def5';ctx.fillText(lb,x+9,y+15);x+=w+6}
  ctx.font=F(11.5);ctx.fillStyle='#b3a6c6';const tip=hov?`${hov[0][0]} : ${hov[0][4]}${hov[1]?' (connue dès le départ)':''}`:(sab?'★ connue dès le départ (touche A) · survole pour le détail':'Survole une capacité pour la décrire.');
  let s=tip;while(ctx.measureText(s).width>RW&&s.length>4)s=s.slice(0,-2);if(s!==tip)s+='…';ctx.fillText(s,RX,y+38)}
 const ey=P.y+356;ctx.fillStyle='#8a7da0';ctx.font=F(12,700);ctx.fillText('ÉVOLUTIONS',RX,ey-6);
 {const ch=lk?[]:tEvo(id);ctx.font=F(13,600);let x=RX+92;ctx.textAlign='left';if(lk){ctx.fillStyle='#5a4d70';ctx.fillText('???',x,ey-6)}else if(!ch.length){ctx.fillStyle='#b3a6c6';ctx.fillText('aucune',x,ey-6)}
  else ch.forEach(([n,lv])=>{const kn=Store.seen[n]||Store.caught[n],lb=`→ ${kn?sp(n).name:'???'} (niv. ${lv})`;ctx.fillStyle=kn?'#e8def5':'#6d6380';ctx.fillText(lb,x,ey-6);x+=ctx.measureText(lb).width+10})}
 /* points de navigation */
 STARTERS.forEach((sid,i)=>{const b=TDOT(i),on=i===tSel,l=stLocked(i),hv=inR(mouse,b),cx=b.x+b.w/2,cy=b.y+b.h/2;if(on){drawBall(cx,cy+Math.sin(now/220)*1.5,8,'basic',Math.sin(now/300)*.4);return}ctx.fillStyle=l?'#2a2138':hv?'#8a7da0':'#4a3d62';ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();
  if(l&&!on){ctx.fillStyle='#5a4d70';ctx.font=F(8,700);ctx.textAlign='center';ctx.fillText('🔒',cx,cy+3)}});
 ctx.textAlign='center';ctx.fillStyle='#6d6380';ctx.font=F(12);ctx.fillText(`${tSel+1} / ${STARTERS.length}`,SCX,522);
 drawDiffPick();keyHints(628,[['← →','créature'],['↑ ↓','difficulté'],['Entrée','commencer'],['Échap','retour']])}
function titleKey(e,n){const c=e.code;
 if(c==='ArrowLeft'||c==='KeyA'){tMove(-1);return}if(c==='ArrowRight'||c==='KeyD'){tMove(1);return}
 if(c==='ArrowUp'||c==='ArrowDown'||c==='KeyW'||c==='KeyS'){const i=DKEYS.indexOf(diffPick),up=c==='ArrowUp'||c==='KeyW';setDiffPick(DKEYS[(i+(up?2:1))%3]);return}
 if(c==='Enter'||c==='NumpadEnter'||c==='Space'){e.preventDefault&&e.preventDefault();tStart();return}
 if(n>=1&&n<=STARTERS.length){if(!stLocked(n-1)){tSel=n-1;tStart()}else{tSel=n-1;tSlide={d:0,at:performance.now()}}return}
 if(c==='Escape')G={mode:'slotmenu',msel:Store.runs[Store.slot]?0:1}}
function titleClick(p){for(let i=0;i<3;i++)if(inR(p,DBTN(i))){setDiffPick(DKEYS[i]);return}
 if(inR(p,TARR[0])){tMove(-1);return}if(inR(p,TARR[1])){tMove(1);return}
 for(let i=0;i<STARTERS.length;i++)if(inR(p,TDOT(i))){if(i!==tSel){tSlide={d:i>tSel?1:-1,at:performance.now()};tSel=i}return}
 if(inR(p,TGO)||inR(p,{x:150,y:130,w:270,h:200}))tStart()}
