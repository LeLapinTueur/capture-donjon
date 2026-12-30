/* Capture Donjon — jeu/confort.js */
/* ================= trois aides demandées par l'auteur =================
   1. Récompenses au choix (objets de boss, breloques de l'arène) : elles attendent que la créature soit loin des socles.
   2. Équipe pleine : une confirmation avant de relâcher.
   3. Inverser les capacités A et E à tout moment (touche V ou bouton de la fiche). */

/* ---- 1. récompenses qui attendent ---- */
const WAIT_D=96,WAIT_T=1.2;/* distance à laisser autour de chaque socle, et délai au moins aussi long après le combat */
function waitGroup(r,grp){const L=r.pick.filter(p=>p.grp===grp&&!p.dead);for(const p of L)p.wait=WAIT_T;return L}
const waitNear=p=>dist(p.x,p.y,P.x,P.y)<WAIT_D;
function waitUpd(r,dt){if(!r||!r.pick||!r.pick.some(p=>p.wait))return;const W=r.pick.filter(p=>p.wait);
 for(const p of W)p.wait=Math.max(.01,p.wait-dt);
 for(const g of new Set(W.map(p=>p.grp))){const L=W.filter(p=>p.grp===g);if(L.some(p=>p.wait>.01||waitNear(p)))continue;
  for(const p of L){delete p.wait;p.t0=performance.now();if(p.k==='rel')p.arm=1;burst(p.x,p.y-10,'#f2c14e',22,170);burst(p.x,p.y-10,'#ffffff',10,110)}
  jingle('level');msg(g==='rel'?'Trois objets apparaissent : prends-en un seul, ou aucun':'Les breloques apparaissent : choisis-en UNE');saveRun()}}
{const o=update;update=function(dt){o(dt);if(G.team&&G.rooms&&G.mode==='play')waitUpd(R(),dt)}}
/* socle vide dans un cercle de lumière ; rouge et message tant qu'on est trop près */
function drawWaitPick(p,t){const no=waitNear(p),c=no?'#ff5040':'#f2c14e',n=28;ctx.save();ctx.fillStyle=c;ctx.globalAlpha=.55+.35*Math.sin(t*5);
 for(let k=0;k<n;k++){const a=k/n*6.283+t*.5;ctx.fillRect(ups(p.x+Math.cos(a)*WAIT_D*.8),ups(p.y+Math.sin(a)*WAIT_D*.8),6,6)}ctx.globalAlpha=1;pedBase(p.x,p.y);
 for(let k=0;k<5;k++){const q=(t*.7+k*.2)%1;ctx.globalAlpha=1-q;ctx.fillRect(ups(p.x+Math.sin(k*2.4)*15),ups(p.y-q*34),3,3)}ctx.globalAlpha=1;
 if(no)pedLabel(p.x,p.y,[['Écarte-toi','#ffb0a0',15,48]]);ctx.restore()}

/* ---- 2. confirmation avant de relâcher ---- */
const RLB=[{x:SCX-230,y:404,w:210,h:52,t:'Oui, relâcher',k:'O'},{x:SCX+20,y:404,w:210,h:52,t:'Non, revenir',k:'Échap'}],RLW={x:SCX-290,y:150,w:580,h:330};
const relList=()=>[...G.team,G.pending];
function relAsk(i){const m=relList()[i];if(!m||G.relC)return;G.relC={i,m,sel:1,t0:performance.now()};st0Warn(m,'la relâcher');try{uiSnd('move')}catch(_){}}
function relYes(){const C=G.relC;if(!C)return;G.relC=null;const i=relList().indexOf(C.m);if(i<0||G.mode!=='release')return;release(i);/* l'avertissement du starter a déjà été montré */if(G.mode==='release')release(i)}
function relNo(){G.relC=null;try{uiSnd('back')}catch(_){}}
function relKey(e,n){const C=G.relC,c=e.code;if(!C){if(n>=1&&n<=relList().length)relAsk(n-1);return}
 if(c==='Escape'||c==='Backspace'||c==='KeyN')relNo();else if(c==='KeyO'||c==='KeyY')relYes();
 else if(['ArrowLeft','ArrowRight','KeyA','KeyD','KeyQ','Tab'].includes(c)){C.sel=1-C.sel;try{uiSnd('move')}catch(_){}}
 else if(['Enter','NumpadEnter','Space'].includes(c)){if(C.sel===0)relYes();else relNo()}}
/* un double clic trop rapide ne valide pas */
function relClick(p){const C=G.relC;if(!C){relList().forEach((m,i)=>{if(!G.relC&&inR(p,RC(i)))relAsk(i)});return}
 if(performance.now()-C.t0<300)return;if(inR(p,RLB[0]))relYes();else if(inR(p,RLB[1])||!inR(p,RLW))relNo()}
function drawRelAsk(){const C=G.relC,m=C.m,d=sp(m.id),nw=m===G.pending,t=performance.now()/1000;ctx.fillStyle='rgba(8,5,12,.8)';ctx.fillRect(0,0,W,H);mPanel(RLW.x,RLW.y,RLW.w,RLW.h,null,'#ff5040');
 ctx.textAlign='center';ctx.font=F(26,700);ctx.fillStyle='#f2c14e';ctx.fillText(`Relâcher ${d.name} ?`,SCX,RLW.y+46);drawMon(ctx,d,SCX,RLW.y+112,2,{sh:m.shiny,dir:'front'});
 ctx.font=F(16);ctx.fillStyle='#d8cde8';ctx.fillText(nw?`Nv ${m.lvl} · ton équipe reste comme elle est`:`Nv ${m.lvl} · ${sp(G.pending.id).name} (Nv ${G.pending.lvl}) prend sa place dans l'équipe`,SCX,RLW.y+184);
 ctx.font=F(14);ctx.fillStyle='#b3a6c6';ctx.fillText(m.held&&BRE[m.held]?`Sa breloque « ${BRE[m.held][0]} » retourne dans le sac.`:'Elle quitte la partie pour de bon.',SCX,RLW.y+208);
 if(m.shiny){ctx.font=F(15,700);ctx.fillStyle='#ff5040';ctx.fillText('✦ Attention : cette créature est chromatique !',SCX,RLW.y+234)}
 RLB.forEach((b,i)=>{const h=inR(mouse,b),on=h||C.sel===i;woodBtn(b.x,b.y,b.w,b.h,on,false,t,10,910+i*17);ctx.font=FF(17);ctx.lineWidth=3;ctx.strokeStyle='#120a04';const by=b.y+(TC.on?32:25);ctx.strokeText(b.t,b.x+b.w/2,by);ctx.fillStyle=i===0?'#ffb0a0':on?'#ffe9a0':'#ecd9b8';ctx.fillText(b.t,b.x+b.w/2,by);if(!TC.on){ctx.fillStyle='#c8b090';ctx.font=F(12);ctx.fillText(b.k,b.x+b.w/2,b.y+42)}})}
{const o=drawRelease;drawRelease=function(){if(G.relC&&!relList().includes(G.relC.m))G.relC=null;o();if(G.relC)drawRelAsk()}}

/* ---- 3. inverser A et E ---- */
function swapAb(m){if(!m||!m.ab)return false;if(!m.ab[0]||!m.ab[1]){if(G.mode==='play'){if(G.hintCd<=0){msg('Il faut deux capacités pour les inverser');G.hintCd=2}}return false}
 /* chacune garde sa recharge */for(const a of[m.ab,m.cds,m.rcd])if(a){const x=a[0];a[0]=a[1];a[1]=x}
 try{uiSnd('move')}catch(_){}if(G.mode==='play'){txt(P.x,P.y-34,'A ⇄ E','#9be7ff');msg(`A : ${abGet(m.ab[0]).n} · E : ${abGet(m.ab[1]).n}`)}saveRun();return true}
const abSwapRect=()=>{const m=G.team&&G.team[G.menuSel];if(!m||!m.ab[0]||!m.ab[1])return null;return G.menuTab==='stats'?{x:738,y:358,w:178,h:26}:G.menuTab==='pouv'&&!(G.pvS>6)?{x:726,y:140,w:178,h:26}:null};
function abSwapClick(p){const c=abSwapRect();if(!c||!inR(p,c))return false;swapAb(G.team[G.menuSel]);return true}
{const o=drawMenu;drawMenu=function(){o();const c=abSwapRect();if(!c||(G.drag&&G.drag.moved))return;const h=inR(mouse,c);woodBtn(c.x,c.y,c.w,c.h,h,false,performance.now()/1000,8,517);ctx.textAlign='center';ctx.font=F(13,700);ctx.fillStyle=h?'#fff6d8':'#f2c14e';ctx.fillText(TC.on?'A ⇄ E · Inverser':'A ⇄ E · Inverser (V)',c.x+c.w/2,c.y+18)}}
