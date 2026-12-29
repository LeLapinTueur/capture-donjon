/* Capture Donjon — jeu/marchands.js */
/* ================= la boutique : trois marchands =================
   Trois personnages originaux tiennent chacun un étal (auvent rayé, comptoir de bois, enseigne) :
   - Gaspard le Cupulier (bleu) : les cupules ;
   - Mélisse l'Herboriste (vert) : potions, rappels, Baies Boum, passe-partout ;
   - Orsin le Colporteur (violet) : les raretés (breloques, CT, vitamines, Super Bonbons).
   On leur parle en s'approchant de leur comptoir : une fenêtre s'ouvre (portrait, réplique, articles de la
   couche). Chaque article ne s'achète qu'une fois par couche ; les articles vendus restent affichés « Vendu ». */
const MERCH=[
 {n:'Gaspard',r:'le Cupulier',c:'#4a8ad8',aw:['#2f5fa8','#e8e0d0'],ic:'cup',
  hi:['Des cupules toutes fraîches, martelées ce matin !','Approche, approche ! Une bonne cupule, ça ne se refuse pas.','Ah, un dresseur ! Mes chapeaux de bronze tiennent bon, tu verras.'],
  buy:['Elle tiendra le coup, promis !','Bon choix ! Vise bien.','Merci ! Que ta capture soit belle.'],
  poor:['Hmm, il te manque {n} pièce{s}…','Pas assez de pièces, l\'ami. Reviens plus riche !'],
  sold:'Celle-là est déjà partie ! Regarde les autres.',empty:'Tu m\'as tout pris ! Je referai le stock à la couche suivante.',bye:'Bonne chasse !'},
 {n:'Mélisse',r:'l\'Herboriste',c:'#4fb86a',aw:['#2f7a42','#f0dce8'],ic:'herb',
  hi:['Bonjour, voyageur. Des remèdes pour tes compagnons ?','Mes potions sentent la menthe sauvage. Goûte donc.','Tu as l\'air fatigué… J\'ai ce qu\'il te faut.'],
  buy:['Prends-en soin.','Que la mousse te protège.','Bonne route, et reviens entier.'],
  poor:['Il te manque {n} pièce{s}, désolée.','Je ne fais pas crédit, même aux gentils.'],
  sold:'Je n\'en ai plus, celui-ci est parti.',empty:'Mes étagères sont vides ! Repasse à la prochaine couche.',bye:'Prends soin de toi.'},
 {n:'Orsin',r:'le Colporteur',c:'#9a6ae0',aw:['#4a2a7a','#d8b860'],ic:'gem',
  hi:['Hé hé… des choses rares, remontées d\'en bas.','Chut. Ce que je vends, on ne le trouve nulle part ailleurs.','Mes trésors changent à chaque couche. Regarde bien.'],
  buy:['Hé hé… Excellent choix.','Prends-en soin, c\'est unique.','Une affaire, crois-moi.'],
  poor:['Il te manque {n} pièce{s}. Le rare, ça se paie.','Reviens avec plus d\'or, petit.'],
  sold:'Déjà vendu. Il n\'y en avait qu\'un.',empty:'Plus rien pour cette couche… hé hé. À plus bas.',bye:'On se reverra… plus bas.'}];
const pickL=a=>a[Math.floor(Math.random()*a.length)];
/* ---------- placement des étals ---------- */
function shopStalls(r){if(r.stalls&&r.stallsG===COLS+'x'+ROWS)return r.stalls;const top=!!nb(r,0,-1),y=IY0+86,xs=top?[CX-270,CX-112,CX+215]:[CX-240,CX,CX+240];
 r.stalls=xs.map((x,i)=>({i,x,y}));r.stallsG=COLS+'x'+ROWS;for(const it of r.items){const S=r.stalls[it.row];if(S){it.x=S.x;it.y=S.y-10}}return r.stalls}
const stallRect=S=>({x0:S.x-78,x1:S.x+78,y0:IY0,y1:S.y+30});
/* il faut venir au comptoir, bien en face ; longer l'étal n'ouvre rien */
const inTalk=(S,x,y)=>Math.abs(x-S.x)<30&&y>S.y+28&&y<S.y+54;
/* ---------- mise à jour dans la salle : collisions avec les étals, ouverture du dialogue ---------- */
function shopUpdate(r,dt){const ST=shopStalls(r);
 for(const S of ST){const q=stallRect(S),pr=P.r*.8;if(P.x>q.x0-pr&&P.x<q.x1+pr&&P.y>q.y0&&P.y<q.y1+pr){const dl=P.x-(q.x0-pr),dr=(q.x1+pr)-P.x,dd=(q.y1+pr)-P.y;const m=Math.min(dl,dr,dd);if(m===dd)P.y=q.y1+pr;else if(m===dl)P.x=q.x0-pr;else P.x=q.x1+pr}}
 const q0=G.shopQ||P,side=Math.abs(P.x-q0.x)>Math.abs(P.y-q0.y)+.3;G.shopQ={x:P.x,y:P.y};const here=ST.find(S=>inTalk(S,P.x,P.y));if(!here){G.tradeLock=null;return}if(side)return;
 if(G.tradeLock===here.i||performance.now()-(G.enterT||0)<500)return;openTrade(r,here.i)}
function stallItems(r,i){return r.items.filter(it=>it.row===i)}
function openTrade(r,i){const M=MERCH[i],its=stallItems(r,i),left=its.filter(it=>!it.dead);G.trade={r,i,sel:Math.max(0,its.findIndex(it=>!it.dead)),line:left.length?pickL(M.hi):M.empty,t0:performance.now(),flash:0};G.tradeLock=i;G.mode='trade';for(const k in keys)keys[k]=false;try{uiSnd('open')}catch(_){}}
function closeTrade(){const T=G.trade;G.trade=null;resumePlay();if(T)G.tradeLock=T.i}
function sayTrade(s){const T=G.trade;if(!T)return;T.line=s;T.t0=performance.now()}
/* ---------- description d'un article ---------- */
function itemDesc(it){const E=typeof ENCY_ITEMS!=='undefined'?ENCY_ITEMS.find(e=>e[0]===it.k):null;
 if(it.k==='charm')return BRE[it.id][1];if(it.k==='ct'){const A=cardGet(it.id);return`${TD[A.ty].n} · ${A.pas?'passif':'capacité'} — ${A.desc}`}
 if(it.k==='vit')return(G.vitKnown||[]).includes(it.v)?VIT[it.v].d:'+1 ou −1 sur une stat : surprise à l\'avalement';
 if(it.k==='potion')return'Rend 4 PV à toute l\'équipe';if(it.k==='rappel')return'Ranime une créature au choix (moitié des PV)';if(it.k==='nectar')return'Tous ses PV à une créature debout, au choix';if(it.k==='festin')return'Toute l\'équipe debout, avec tous ses PV. Un seul par partie';
 return E?E[2]:''}
function itemName(it){return it.k==='charm'?BRE[it.id][0]:it.k==='ct'?'CT : '+cardGet(it.id).n:it.k==='vit'?vitName(it.v):ITEMN[it.k]}
function drawItemIcon(it,x,y,s){if(it.k==='charm')drawCharm(it.id,x,y,1.3*s);else if(it.k==='ct')drawCT(it.id,x,y,1.3*s);else if(it.k==='vit')drawVit(x,y,2*s,it.v);else if(BALLS[it.k])drawBall(x,y,12*s,it.k);else{ctx.save();ctx.translate(x,y);ctx.scale(s,s);itemIcon(it.k,0,0);ctx.restore()}}
/* ---------- achat ---------- */
function tradeBuy(){const T=G.trade;if(!T)return;const M=MERCH[T.i],its=stallItems(T.r,T.i),it=its[T.sel];if(!it)return;
 if(it.dead){sayTrade(M.sold);return}const pr=price(it);
 if(G.coins<pr){const n=pr-G.coins;sayTrade(pickL(M.poor).replace('{n}',n).replace('{s}',n>1?'s':''));T.flash=performance.now();try{uiSnd('back')}catch(_){}return}
 if(it.k==='rappel'&&!G.team.some(t=>t.ko)){sayTrade('Personne n\'est K.O. : garde tes pièces pour plus tard.');return}
 if(it.k==='potion'&&G.team.every(t=>t.ko||t.hp>=t.max)){sayTrade('Ton équipe est en pleine forme, garde tes pièces.');return}
 if(it.k==='festin'&&G.team.every(t=>!t.ko&&t.hp>=t.max)){sayTrade('Tout le monde est debout et en pleine forme. Garde ce festin pour un jour sombre.');return}
 if(it.k==='nectar'&&!G.team.some(t=>!t.ko&&t.hp<t.max)){sayTrade('Personne n\'en a besoin. Le nectar ne ranime pas une créature K.O.');return}
 if((it.k==='rappel'||it.k==='nectar')&&!T.who){healPick(it);return}
 const S=shopStalls(T.r)[T.i];it.x=S.x;it.y=S.y-10;buy(T.r,it);
 if(G.mode!=='trade'){G.trade=null;return}
 if(it.dead){const left=its.filter(x=>!x.dead);sayTrade(left.length?pickL(M.buy):M.empty);const nx=its.findIndex(x=>!x.dead);if(nx>=0&&its[T.sel].dead)T.sel=nx}}
/* ---------- personnages ---------- */
const OUTL='#15101c';
function drawMerchant(i,x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const br=Math.sin(t*2.2+i)*.8,blink=(t*.7+i*.37)%3.2<.12;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=OUTL;ctx.lineWidth=2;
 const P2=(f,c)=>{ctx.beginPath();f();ctx.fillStyle=c;ctx.fill();ctx.stroke()};
 if(i===0){/* Gaspard : petit artisan trapu, barbe blanche, chapeau en cupule de bronze, tablier, marteau */
  P2(()=>{ctx.moveTo(-17,14);ctx.quadraticCurveTo(-19,-8+br,-9,-12+br);ctx.lineTo(9,-12+br);ctx.quadraticCurveTo(19,-8+br,17,14);ctx.closePath()},'#7a4a2a');
  P2(()=>{ctx.moveTo(-10,-6+br);ctx.lineTo(10,-6+br);ctx.lineTo(12,14);ctx.lineTo(-12,14);ctx.closePath()},'#b07a40');ctx.fillStyle='#d8a868';ctx.fillRect(-4,0+br,8,6);
  /* bras et marteau */
  const ham=Math.max(0,Math.sin(t*3.1+1))*.5;ctx.save();ctx.translate(14,-4+br);ctx.rotate(-.4-ham);P2(()=>{ctx.rect(-2,-2,5,14)},'#7a4a2a');ctx.fillStyle='#6a5030';ctx.fillRect(0,-14,2.4,14);ctx.strokeRect(0,-14,2.4,14);P2(()=>ctx.rect(-4,-19,10,6),'#9aa4b4');ctx.restore();
  P2(()=>{ctx.ellipse(-14,0+br,4,6,.3,0,7)},'#7a4a2a');
  /* tête */
  P2(()=>ctx.arc(0,-21+br,10,0,7),'#f0c8a0');
  P2(()=>{ctx.moveTo(-10,-21+br);ctx.quadraticCurveTo(-12,-6+br,-5,-3+br);ctx.quadraticCurveTo(0,-1+br,5,-3+br);ctx.quadraticCurveTo(12,-6+br,10,-21+br);ctx.quadraticCurveTo(0,-15+br,-10,-21+br)},'#f4f0ea');
  ctx.fillStyle='#e07a6a';ctx.beginPath();ctx.arc(0,-18+br,2.6,0,7);ctx.fill();
  ctx.fillStyle=OUTL;if(blink){ctx.fillRect(-5,-22+br,3,1);ctx.fillRect(2,-22+br,3,1)}else{ctx.beginPath();ctx.arc(-3.5,-22+br,1.3,0,7);ctx.arc(3.5,-22+br,1.3,0,7);ctx.fill()}
  ctx.fillStyle='#f4f0ea';ctx.fillRect(-6,-26+br,4,1.6);ctx.fillRect(2,-26+br,4,1.6);
  /* chapeau-cupule */
  const cg=ctx.createLinearGradient(0,-40,0,-26);cg.addColorStop(0,'#f2c878');cg.addColorStop(1,'#6a4a1a');P2(()=>{ctx.moveTo(-13,-26+br);ctx.bezierCurveTo(-13,-38+br,-6,-41+br,0,-41+br);ctx.bezierCurveTo(6,-41+br,13,-38+br,13,-26+br);ctx.quadraticCurveTo(0,-24+br,-13,-26+br)},cg);
  ctx.save();ctx.beginPath();ctx.moveTo(-13,-26+br);ctx.bezierCurveTo(-13,-38+br,-6,-41+br,0,-41+br);ctx.bezierCurveTo(6,-41+br,13,-38+br,13,-26+br);ctx.closePath();ctx.clip();ctx.strokeStyle='rgba(60,36,10,.55)';ctx.lineWidth=1;for(let k=-20;k<20;k+=3.5){ctx.beginPath();ctx.moveTo(k,-42+br);ctx.lineTo(k+16,-24+br);ctx.stroke();ctx.beginPath();ctx.moveTo(k+16,-42+br);ctx.lineTo(k,-24+br);ctx.stroke()}ctx.restore();
  ctx.strokeStyle=OUTL;ctx.lineWidth=2;P2(()=>{ctx.moveTo(-1,-41+br);ctx.quadraticCurveTo(0,-46+br,4,-47+br);ctx.lineTo(3,-44+br);ctx.lineTo(1,-41+br)},'#6a4a1a')}
 else if(i===1){/* Mélisse : grande et fine, capuche de feuilles, tresse rousse, fiole */
  P2(()=>{ctx.moveTo(-14,16);ctx.quadraticCurveTo(-16,-10+br,-8,-14+br);ctx.lineTo(8,-14+br);ctx.quadraticCurveTo(16,-10+br,14,16);ctx.closePath()},'#2f7a42');
  ctx.fillStyle='#5fb86a';for(let k=0;k<5;k++){ctx.beginPath();ctx.ellipse(-12+k*6,15,3.4,2,k%2?.5:-.5,0,7);ctx.fill();ctx.stroke()}
  ctx.strokeStyle='#d8b860';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-10,-2+br);ctx.lineTo(10,-2+br);ctx.stroke();ctx.strokeStyle=OUTL;ctx.lineWidth=2;
  /* fiole */
  const sw=Math.sin(t*1.7+2)*.2;ctx.save();ctx.translate(-13,0+br);ctx.rotate(sw);P2(()=>ctx.ellipse(0,0,4,5,0,0,7),'#e0e8f0');ctx.fillStyle='#ff7ab0';ctx.beginPath();ctx.ellipse(0,1.5,3,3,0,0,Math.PI);ctx.fill();P2(()=>ctx.rect(-1.5,-8,3,3),'#8a5a2e');ctx.restore();
  P2(()=>ctx.arc(0,-24+br,9,0,7),'#f0caa8');
  ctx.fillStyle='#ff9a9a';ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(-5,-21+br,2,0,7);ctx.arc(5,-21+br,2,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle=OUTL;if(blink){ctx.fillRect(-5,-25+br,3,1);ctx.fillRect(2,-25+br,3,1)}else{ctx.beginPath();ctx.arc(-3.5,-25+br,1.3,0,7);ctx.arc(3.5,-25+br,1.3,0,7);ctx.fill()}
  ctx.beginPath();ctx.arc(0,-21+br,2.4,.2,Math.PI-.2);ctx.stroke();
  /* tresse */
  ctx.fillStyle='#c86a3a';for(let k=0;k<4;k++){ctx.beginPath();ctx.ellipse(8+k*.8,-18+k*5+br,3,3.4,0,0,7);ctx.fill();ctx.stroke()}
  /* capuche de feuilles */
  P2(()=>{ctx.moveTo(-12,-20+br);ctx.bezierCurveTo(-14,-38+br,14,-38+br,12,-20+br);ctx.quadraticCurveTo(9,-31+br,0,-32+br);ctx.quadraticCurveTo(-9,-31+br,-12,-20+br)},'#3e9a52');
  ctx.fillStyle='#7ad15a';for(const[a,b,rt]of[[-9,-30,-.8],[0,-36,0],[9,-30,.8],[-4,-34,-.4],[5,-34,.4]]){ctx.beginPath();ctx.ellipse(a,b+br,3.6,2,rt,0,7);ctx.fill();ctx.stroke()}
  ctx.fillStyle='#ff9ad5';ctx.beginPath();ctx.arc(-9,-29+br,2.2,0,7);ctx.fill();ctx.fillStyle='#fff2a0';ctx.beginPath();ctx.arc(-9,-29+br,.9,0,7);ctx.fill()}
 else{/* Orsin : colporteur encapuchonné, yeux qui luisent, sac énorme, lanterne */
  P2(()=>{ctx.roundRect(-22,-30+br,44,40,8)},'#6a4a2a');ctx.fillStyle='#8a6a3a';for(const[a,b]of[[-17,-26],[13,-24],[-12,-6]]){ctx.beginPath();ctx.arc(a,b+br,3,0,7);ctx.fill();ctx.stroke()}ctx.fillStyle='#d8b860';ctx.beginPath();ctx.arc(16,-12+br,2.4,0,7);ctx.fill();
  P2(()=>{ctx.moveTo(-16,16);ctx.quadraticCurveTo(-18,-10+br,-9,-14+br);ctx.lineTo(9,-14+br);ctx.quadraticCurveTo(18,-10+br,16,16);ctx.closePath()},'#4a2e6a');
  ctx.strokeStyle='#d8b860';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-6,-12+br);ctx.lineTo(-2,14);ctx.moveTo(6,-12+br);ctx.lineTo(2,14);ctx.stroke();ctx.strokeStyle=OUTL;ctx.lineWidth=2;
  /* lanterne */
  const fl=.75+.25*Math.sin(t*9)*Math.sin(t*3.3);ctx.save();ctx.translate(15,-2+br);ctx.globalCompositeOperation='lighter';const lg=ctx.createRadialGradient(0,4,0,0,4,22);lg.addColorStop(0,`rgba(255,190,110,${.5*fl})`);lg.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,4,22,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(15,-2+br);ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,-2);ctx.stroke();P2(()=>ctx.rect(-4,-2,8,10),'#2a2030');ctx.fillStyle=`rgba(255,${200+40*fl|0},120,1)`;ctx.fillRect(-2.5,0,5,6);ctx.restore();
  /* capuche et visage dans l'ombre */
  P2(()=>{ctx.moveTo(-13,-14+br);ctx.bezierCurveTo(-17,-42+br,17,-42+br,13,-14+br);ctx.quadraticCurveTo(0,-10+br,-13,-14+br)},'#5a3a7e');
  ctx.fillStyle='#1a1024';ctx.beginPath();ctx.ellipse(0,-22+br,8,7.5,0,0,7);ctx.fill();
  ctx.fillStyle=blink?'#1a1024':'#ffcf6a';ctx.shadowColor='#ffcf6a';ctx.shadowBlur=blink?0:6;ctx.beginPath();ctx.ellipse(-3.2,-23+br,1.8,1.1,0,0,7);ctx.ellipse(3.2,-23+br,1.8,1.1,0,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#d8b860';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-6,-35+br);ctx.quadraticCurveTo(0,-38+br,6,-35+br);ctx.stroke()}
 ctx.restore()}
/* ---------- étal dans la salle ---------- */
function drawStall(S,r,t){const M=MERCH[S.i],x=S.x,y=S.y,near=Math.hypot(P.x-x,P.y-y)<150,its=stallItems(r,S.i);ctx.save();ctx.lineJoin='round';
 /* ombre au sol */
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+32,86,12,0,0,7);ctx.fill();
 /* poteaux */
 for(const sx of[-1,1]){ctx.fillStyle='#4a2e18';ctx.fillRect(x+sx*70-4,y-66,8,96);ctx.fillStyle='#6a4426';ctx.fillRect(x+sx*70-4,y-66,3,96);ctx.strokeStyle=OUTL;ctx.lineWidth=2;ctx.strokeRect(x+sx*70-4,y-66,8,96)}
 /* marchand derrière le comptoir */
 drawMerchant(S.i,x,y-4+(near?-1:0),1.4,t);
 /* comptoir */
 const g=ctx.createLinearGradient(0,y-8,0,y+30);g.addColorStop(0,'#9a6834');g.addColorStop(.25,'#7a4e26');g.addColorStop(1,'#4a2e14');ctx.fillStyle=g;ctx.fillRect(x-74,y-8,148,38);ctx.strokeStyle=OUTL;ctx.lineWidth=2;ctx.strokeRect(x-74,y-8,148,38);
 ctx.fillStyle='#b07a40';ctx.fillRect(x-78,y-12,156,7);ctx.strokeRect(x-78,y-12,156,7);ctx.strokeStyle='rgba(30,16,6,.55)';ctx.lineWidth=1;for(let k=-50;k<=50;k+=25){ctx.beginPath();ctx.moveTo(x+k,y-4);ctx.lineTo(x+k,y+30);ctx.stroke()}
 /* drapé à la couleur du marchand */
 ctx.fillStyle=M.aw[0];ctx.beginPath();ctx.moveTo(x-40,y-5);ctx.lineTo(x+40,y-5);ctx.lineTo(x+34,y+20);ctx.lineTo(x,y+26);ctx.lineTo(x-34,y+20);ctx.closePath();ctx.fill();ctx.strokeStyle=OUTL;ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='#d8b860';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-36,y+16);ctx.lineTo(x,y+22);ctx.lineTo(x+36,y+16);ctx.stroke();
 stallIcon(M.ic,x,y+8,1,M);
 /* marchandises posées sur le comptoir */
 const left=its.filter(it=>!it.dead),n=left.length;left.forEach((it,k)=>{const ix=x+(k-(n-1)/2)*Math.min(30,142/n),iy=y-16+Math.sin(t*2+k)*.8;drawItemIcon(it,ix,iy,.62)});
 /* auvent rayé à festons */
 const ay=y-76;for(let k=0;k<8;k++){ctx.fillStyle=M.aw[k%2];ctx.beginPath();ctx.moveTo(x-80+k*20,ay);ctx.lineTo(x-80+(k+1)*20,ay);ctx.lineTo(x-80+(k+1)*20,ay+18);ctx.quadraticCurveTo(x-80+k*20+10,ay+28,x-80+k*20,ay+18);ctx.closePath();ctx.fill()}
 ctx.strokeStyle=OUTL;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-80,ay);ctx.lineTo(x+80,ay);for(let k=8;k>0;k--){ctx.lineTo(x-80+k*20,ay+18);ctx.quadraticCurveTo(x-80+k*20-10,ay+28,x-80+(k-1)*20,ay+18)}ctx.closePath();ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x-80,ay+12,160,6);
 /* bulle « ! » ou nom quand on approche */
 if(near&&G.mode==='play'){const b=Math.sin(t*5)*1.5;ctx.font=FF(14);const nm=M.n,tw=ctx.measureText(nm).width+20;ctx.fillStyle='rgba(12,8,18,.85)';rr(x-tw/2,ay-30+b,tw,22,8);ctx.fill();ctx.strokeStyle=M.c;ctx.lineWidth=1.5;rr(x-tw/2,ay-30+b,tw,22,8);ctx.stroke();ctx.fillStyle='#fff4e0';ctx.textAlign='center';ctx.fillText(nm,x,ay-14+b)}
 else if(!n){ctx.font=FF(12,400);ctx.fillStyle='rgba(220,200,240,.6)';ctx.textAlign='center';ctx.fillText('Plus rien à vendre',x,ay-8)}
 ctx.restore()}
function stallIcon(k,x,y,s,M){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.strokeStyle='#d8b860';ctx.lineWidth=1.5;ctx.stroke();
 if(k==='cup')drawBall(0,0,6,'basic');else if(k==='herb'){ctx.fillStyle='#7ad15a';ctx.beginPath();ctx.ellipse(-2,0,5,2.4,-.6,0,7);ctx.fill();ctx.fillStyle='#4fb86a';ctx.beginPath();ctx.ellipse(2.5,1,4,2,.7,0,7);ctx.fill()}
 else{ctx.fillStyle='#c8a0ff';ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(5,-1);ctx.lineTo(0,6);ctx.lineTo(-5,-1);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-1.5,-3,2,2)}ctx.restore()}
function drawShop(r,t){for(const S of shopStalls(r))drawStall(S,r,t)}
/* ---------- fenêtre de dialogue et d'achat ---------- */
const TW={x:80,y:104,w:800,h:500},/* au-delà de 4 articles, les lignes se resserrent */TL=(k)=>{const n=G.trade?stallItems(G.trade.r,G.trade.i).length:4,s=n>4?Math.floor(356/n):88;return{x:TW.x+262,y:TW.y+(n>4?118:124)+k*s,w:TW.w-286,h:s-(n>4?5:8)}};
function drawTrade(){const T=G.trade;if(!T)return;const M=MERCH[T.i],its=stallItems(T.r,T.i),t=performance.now()/1000;
 ctx.save();ctx.fillStyle='rgba(6,4,10,.6)';ctx.fillRect(0,0,W,H);ctx.restore();
 mPanel(TW.x,TW.y,TW.w,TW.h,null,M.c);
 /* portrait */
 const px=TW.x+130,py=TW.y+150;portraitMedal(px,py,82,M.c,()=>{drawMerchant(T.i,px,py+46,3,t)});
 goldTxt(M.n,px,py+122,28,'center');ctx.save();ctx.font=FF(16,400);ctx.fillStyle=M.c;ctx.textAlign='center';ctx.fillText(M.r,px,py+144);ctx.restore();
 /* bourse */
 {const s=`${G.coins}`,shake=T.flash&&performance.now()-T.flash<400?Math.sin(performance.now()/25)*3:0;ctx.save();ctx.translate(shake,0);ctx.fillStyle='rgba(0,0,0,.45)';rr(px-62,py+168,124,34,10);ctx.fill();ctx.strokeStyle='rgba(201,138,43,.6)';ctx.lineWidth=1.2;rr(px-62,py+168,124,34,10);ctx.stroke();coin(px-30,py+184,10);goldTxt(s,px+8,py+192,20,'left');ctx.restore()}
 /* réplique sur parchemin, écrite au fil de l'eau */
 {const bx=TW.x+262,by=TW.y+26,bw=TW.w-286,bh=82;ctx.save();roughPath(bx,by,bw,bh,10,77,1.2);ctx.fillStyle='#e8d8b0';ctx.fill();ctx.strokeStyle='#5a3a18';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#e8d8b0';ctx.beginPath();ctx.moveTo(bx+2,by+30);ctx.lineTo(bx-16,by+44);ctx.lineTo(bx+2,by+50);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(bx,by+30);ctx.lineTo(bx-16,by+44);ctx.lineTo(bx,by+50);ctx.stroke();
  const n=Math.floor((performance.now()-T.t0)*.05),s=T.line.slice(0,n);ctx.font=FF(18,400);ctx.fillStyle='#3a2410';ctx.textAlign='left';let line='',yy=by+34;for(const w of s.split(' ')){const tt=line?line+' '+w:w;if(ctx.measureText(tt).width>bw-36&&line){ctx.fillText(line,bx+18,yy);line=w;yy+=24}else line=tt}ctx.fillText(line,bx+18,yy);ctx.restore()}
 /* articles */
 its.forEach((it,k)=>{const c=TL(k),sm=c.h<70,sel=k===T.sel,sold=!!it.dead,pr=price(it),poor=!sold&&G.coins<pr;drawPlate(c.x,c.y,c.w,c.h,sel&&!sold,sold,t,10,900+k*31+T.i*7);
  if(sel){ctx.save();ctx.strokeStyle=sold?'rgba(200,180,220,.5)':'#f2c14e';ctx.lineWidth=2;rr(c.x+3,c.y+3,c.w-6,c.h-6,8);ctx.stroke();ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.moveTo(c.x-12,c.y+c.h/2-7);ctx.lineTo(c.x-3,c.y+c.h/2);ctx.lineTo(c.x-12,c.y+c.h/2+7);ctx.closePath();ctx.fill();ctx.restore()}
  ctx.save();if(sold)ctx.globalAlpha=.4;
  {const rg=ctx.createLinearGradient(0,c.y+10,0,c.y+70);rg.addColorStop(0,'#d8a650');rg.addColorStop(1,'#4a3414');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(c.x+42,c.y+c.h/2,28,0,7);ctx.fill();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(c.x+42,c.y+c.h/2,25.5,0,7);ctx.fill();const ig=ctx.createRadialGradient(c.x+42,c.y+c.h/2-4,1,c.x+42,c.y+c.h/2,26);ig.addColorStop(0,M.c+'44');ig.addColorStop(1,M.c+'05');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(c.x+42,c.y+c.h/2,25.5,0,7);ctx.fill()}
  drawItemIcon(it,c.x+42,c.y+c.h/2,1.15);
  const nm=itemName(it);goldTxt(nm,c.x+84,c.y+(sm?22:29),sm?17:19,'left',it.k==='charm'?'#ffe2a0':it.k==='ct'?'#c8f0ff':'#fff4e0');
  ctx.font=F(12.5);ctx.fillStyle='#c8bcd8';ctx.textAlign='left';const maxw=c.w-84-(sm?96:130);let d=itemDesc(it),l1='',l2='';/* une seule ligne : on réduit un peu avant de couper */if(sm)for(let z=12.5;ctx.measureText(d).width>=maxw-6&&z>(TZK?4:10);){z-=.5;ctx.font=F(z)}for(const w of d.split(' ')){if(!l2&&ctx.measureText(l1+w).width<maxw)l1+=w+' ';else l2+=w+' '}if(ctx.measureText(l2).width>maxw){while(l2.length&&ctx.measureText(l2+'…').width>maxw)l2=l2.slice(0,-1);l2+='…'}ctx.fillText(l1.trim()+(sm&&l2?'…':''),c.x+84,c.y+(sm?41:50));if(l2&&!sm)ctx.fillText(l2.trim(),c.x+84,c.y+66);
  {const s=`${pr}`;ctx.font=FF(22);const sw=ctx.measureText(s).width;coin(c.x+c.w-34-sw,c.y+c.h/2-2,10);goldTxt(s,c.x+c.w-20,c.y+c.h/2+6,22,'right',poor?'#ff8a8a':null)}
  ctx.restore();
  if(sold){ctx.save();ctx.translate(c.x+c.w-96,c.y+c.h/2);ctx.rotate(-.18);ctx.strokeStyle='#c83a3a';ctx.lineWidth=2.5;rr(-40,-15,80,30,5);ctx.stroke();ctx.font=FF(18);ctx.fillStyle='#e85050';ctx.textAlign='center';ctx.fillText('Vendu',0,6);ctx.restore()}});
 /* aide */
 ctx.save();ctx.font=F(12.5);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('↑ ↓ : choisir     Entrée / clic : acheter     Échap : partir',TW.x+TW.w/2,TW.y+TW.h-14);ctx.restore();if(T.pick)drawHealPick(T,t)}
function tradeMove(d){const T=G.trade;if(!T)return;const n=stallItems(T.r,T.i).length;if(!n)return;T.sel=(T.sel+d+n)%n;try{uiSnd('move')}catch(_){}}
function tradeKey(e){const c=e.code;if(G.trade&&G.trade.pick){healKey(c);return}if(c==='Escape'||c==='Backspace'||c==='ArrowLeft'||c==='KeyQ'||c==='KeyA'){const M=MERCH[G.trade.i];msg(`${M.n} : « ${M.bye} »`);closeTrade();return}
 if(c==='ArrowUp'||c==='KeyW'||c==='KeyZ')tradeMove(-1);else if(c==='ArrowDown'||c==='KeyS')tradeMove(1);
 else if(c==='Enter'||c==='NumpadEnter'||c==='Space')tradeBuy();else{const n=c.match(/^(Digit|Numpad)(\d)$/);if(n&&+n[2]>=1){const k=+n[2]-1;if(k<stallItems(G.trade.r,G.trade.i).length){G.trade.sel=k;tradeBuy()}}}}
function tradeClick(p){const T=G.trade;if(!T)return;if(T.pick){for(let k=0;k<G.team.length;k++)if(inR(p,HPC(k))){T.pick.sel=k;healGo();return}T.pick=null;return}if(!inR(p,TW)){closeTrade();return}const its=stallItems(T.r,T.i);for(let k=0;k<its.length;k++)if(inR(p,TL(k))){T.sel=k;tradeBuy();return}}
function tradeHover(p){const T=G.trade;if(!T)return;if(T.pick){for(let k=0;k<G.team.length;k++)if(inR(p,HPC(k)))T.pick.sel=k;return}const its=stallItems(T.r,T.i);for(let k=0;k<its.length;k++)if(inR(p,TL(k)))T.sel=k}
/* ---------- Rappel et Nectar : choisir la créature (Échap annule sans payer) ---------- */
const HPC=k=>{const n=G.team.length,w=168,g=12;return{x:SCX-(n*w+(n-1)*g)/2+k*(w+g),y:262,w,h:176}};
const healOk=(it,m)=>it.k==='rappel'?m.ko:!m.ko&&m.hp<m.max;
function healPick(it){G.trade.pick={it,sel:Math.max(0,G.team.findIndex(m=>healOk(it,m)))};try{uiSnd('open')}catch(_){}}
function healGo(){const T=G.trade,K=T&&T.pick;if(!K)return;const m=G.team[K.sel];if(!m||!healOk(K.it,m)){try{uiSnd('back')}catch(_){}return}T.pick=null;T.who=m;G.healT=m;try{tradeBuy()}finally{G.healT=null;if(G.trade)G.trade.who=null}msg(K.it.k==='rappel'?`${sp(m.id).name} est de nouveau debout`:`${sp(m.id).name} retrouve tous ses PV`);saveRun()}
function healKey(c){const K=G.trade.pick,n=G.team.length;if(c==='Escape'||c==='Backspace'){G.trade.pick=null;try{uiSnd('back')}catch(_){}return}
 if(['ArrowLeft','KeyA','KeyQ'].includes(c))K.sel=(K.sel+n-1)%n;else if(['ArrowRight','KeyD'].includes(c))K.sel=(K.sel+1)%n;else if(c==='Enter'||c==='NumpadEnter'||c==='Space'){healGo();return}else{const q=c.match(/^(Digit|Numpad)([1-4])$/);if(q&&+q[2]<=n){K.sel=+q[2]-1;healGo()}return}try{uiSnd('move')}catch(_){}}
function drawHealPick(T,t){const K=T.pick;ctx.save();ctx.fillStyle='rgba(6,4,10,.78)';ctx.fillRect(0,0,W,H);ctx.restore();const n=G.team.length,w=Math.max(470,n*180+30);mPanel(SCX-w/2,186,w,290,null,'#7ad15a');goldTxt(K.it.k==='rappel'?'Qui ranimer ?':'Qui soigner ?',SCX,232,24,'center');
 G.team.forEach((m,k)=>{const c=HPC(k),d=sp(m.id),ok=healOk(K.it,m),sel=k===K.sel;drawPlate(c.x,c.y,c.w,c.h,sel&&ok,!ok,t,10,300+k*31);if(sel){ctx.strokeStyle=ok?'#f2c14e':'rgba(200,180,220,.5)';ctx.lineWidth=2;rr(c.x+3,c.y+3,c.w-6,c.h-6,8);ctx.stroke()}ctx.save();if(!ok)ctx.globalAlpha=.4;drawMon(ctx,d,c.x+c.w/2,c.y+68,1.5,{still:!sel,dir:'front',sh:m.shiny});ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(15,700);ctx.fillText(d.name,c.x+c.w/2,c.y+112);ctx.fillStyle=m.ko?'#ff8a7a':'#c8bcd8';ctx.font=F(13,600);ctx.fillText(m.ko?`Nv ${m.lvl} · K.O.`:`Nv ${m.lvl} · ${pvTxt(m.hp)}/${m.max} PV`,c.x+c.w/2,c.y+132);ctx.fillStyle=ok?'#7ad15a':'#8a7da0';ctx.font=F(12,700);ctx.fillText(ok?`→ ${K.it.k==='rappel'?Math.ceil(m.max/2):m.max}/${m.max} PV`:m.ko?'K.O. : Rappel':K.it.k==='rappel'?'debout':'pleine forme',c.x+c.w/2,c.y+156);ctx.restore()});
 ctx.font=F(12.5);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('← → : choisir     Entrée / clic : confirmer     Échap : annuler sans payer',SCX,462)}
