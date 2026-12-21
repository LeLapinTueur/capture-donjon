/* Capture Donjon — jeu/barnabe.js */
/* ================= Barnabé, le vieux soigneur (boutique) : échange et relâche =================
   Il attend dans un coin de chaque boutique, sur une couverture, avec son grand sac. S'approcher ouvre sa fenêtre.
   · Échanger : 3 au plus par partie, un par boutique. On choisit une créature de l'équipe ; il en propose 3 de la même
     rareté, toujours d'espèces déjà capturées au bestiaire, au même niveau. Une proposition n'est chromatique que si
     l'espèce a déjà été capturée en chromatique. Jamais de légendaire ni de fabuleux, dans un sens comme dans l'autre.
   · Relâcher : n'importe quelle créature (starter compris), sauf la dernière de l'équipe et les légendaires/fabuleux.
     Récompense : rareté (Commun 3, Peu commun 5, Rare 8) + 1 pièce tous les 3 niveaux + 3 par stade d'évolution,
     doublée pour une chromatique (double confirmation) ; un Super Bonbon en plus à partir de 15 pièces.
   · La breloque tenue revient dans le sac. Une créature qui rejoint l'équipe passe par onTeamJoin (quêtes). */
const BARN={n:'Barnabé',r:'le Soigneur',c:'#6a8a52',
 hi:['Ah, bonjour, petit. Tu veux confier une créature au vieux Barnabé ?','Mon sac est grand, et ma porte toujours ouverte.','Je ramène à la surface celles qui en ont assez du donjon.'],
 pickT:'Laquelle voudrais-tu échanger ? Je te dirai qui pourrait la remplacer.',pickR:'Laquelle veux-tu que je ramène à la surface ?',
 offers:'Voyons voir… Ces trois-là te suivraient volontiers. Les connais-tu ?',traded:'Prends-en soin. Elle te le rendra.',
 noShop:'Un échange par boutique, petit. Mes vieux bras ne suivent plus.',noRun:'Tu as fait tes trois échanges. Je n\'en ferai pas plus pour cette aventure.',
 none:'Je n\'ai personne de cette rareté que tu aies déjà rencontré… Capture-en d\'abord !',
 release:'Je l\'emmène à la surface, au soleil. Tiens, pour ta peine.',myth:'Oh non, celle-là… elle t\'a choisi. Je ne peux pas la prendre.',
 last:'Et tu continuerais seul ? Non, non, garde-la.',shiny:'Une chromatique… Tu es vraiment sûr ? On n\'en croise pas deux comme elle.',bye:'Prends soin d\'eux.'};
const BARN_TRADES=3;
/* ---- place dans la boutique ---- */
function barnSpot(r){if(r.barn&&r.barnG===COLS+'x'+ROWS)return r.barn;let x,y;if(nb(r,-1,0)){x=IX1-110;y=IY1-70}else if(nb(r,1,0)){x=IX0+110;y=IY1-70}else if(nb(r,0,1)){x=IX0+100;y=CY+40}else{x=IX0+110;y=IY1-70}
 r.barn={x,y};r.barnG=COLS+'x'+ROWS;return r.barn}
const barnTalk=(B,x,y)=>Math.abs(x-B.x)<48&&y>B.y-6&&y<B.y+56;
{const o=shopUpdate;shopUpdate=function(r,dt){o(r,dt);if(G.mode!=='play')return;const B=barnSpot(r),q={x0:B.x-26,x1:B.x+26,y0:B.y-44,y1:B.y+6},pr=P.r*.8;
 if(P.x>q.x0-pr&&P.x<q.x1+pr&&P.y>q.y0-pr&&P.y<q.y1+pr){const dl=P.x-(q.x0-pr),dr=(q.x1+pr)-P.x,du=P.y-(q.y0-pr),dd=(q.y1+pr)-P.y,m=Math.min(dl,dr,du,dd);if(m===dd)P.y=q.y1+pr;else if(m===du)P.y=q.y0-pr;else if(m===dl)P.x=q.x0-pr;else P.x=q.x1+pr}
 if(!barnTalk(B,P.x,P.y)){G.barnLock=false;return}if(G.barnLock||performance.now()-(G.enterT||0)<500)return;openBarn(r)}}
{const o=drawShop;drawShop=function(r,t){o(r,t);const B=barnSpot(r),p=3;
 /* couverture et panneau */
 for(let j=0;j<6;j++)for(let i=0;i<14;i++){ctx.fillStyle=(i+j)%4<2?'#7a3a3a':'#a85a4a';if(j===0||j===5)ctx.fillStyle='#5a2a2a';ctx.fillRect(B.x-21+i*p,B.y-4+j*p,p,p)}
 const sx=B.x+38,sy=B.y-30;ctx.fillStyle='#5a3a1a';ctx.fillRect(sx-2,sy,4,36);ctx.fillStyle='#8a5a30';ctx.fillRect(sx-24,sy-14,48,18);ctx.fillStyle='#5a3a1a';ctx.fillRect(sx-24,sy-14,48,3);ctx.fillRect(sx-24,sy+1,48,3);
 ctx.fillStyle='#ffd8a0';ctx.font=F(9,700);ctx.textAlign='center';ctx.fillText('ÉCHANGES',sx,sy-4);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(B.x,B.y+4,20,6,0,0,7);ctx.fill();
 drawMerchant(3,B.x,B.y-2,1,t);
 if(Math.hypot(P.x-B.x,P.y-B.y)<140&&G.mode==='play'){ctx.font=F(12,700);ctx.fillStyle='#e8f4d8';ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.fillText(`${BARN.n} · ${BARN.r}`,B.x,B.y-62);ctx.globalAlpha=1}}}
/* ---- état sauvegardé : échanges faits, boutique déjà utilisée ---- */
{const o=newGame;newGame=function(id,snap){o(id,snap);G.trades=snap&&Number.isInteger(snap.trades)?snap.trades:0;G.barnF=snap&&Number.isInteger(snap.barnF)?snap.barnF:0}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.trades=G.trades||0;s.barnF=G.barnF||0;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object'){r.trades=Number.isInteger(x.trades)?clamp(x.trades,0,BARN_TRADES):0;r.barnF=Number.isInteger(x.barnF)?clamp(x.barnF,0,20):0}return r}}
/* ---- règles ---- */
const barnCan=()=>({run:(G.trades||0)<BARN_TRADES,shop:G.barnF!==G.floor});
function barnOffers(m){const d=sp(m.id),pool=DEX.filter(e=>Store.caught&&Store.caught[e.id]&&e.tier===d.tier&&!isMythe(e)&&e.id!==m.id),out=[];const a=[...pool];
 while(out.length<3&&a.length){const e=a.splice(Math.floor(Math.random()*a.length),1)[0];out.push({id:e.id,lvl:m.lvl,sh:!!(Store.shiny&&Store.shiny[e.id])&&Math.random()<.25})}return out}
function barnReward(m){const d=sp(m.id),base={commun:3,peu:5,rare:8}[d.tier]||3,st=EVO[m.id]?EVO[m.id].stage:1;let c=base+Math.floor(m.lvl/3)+3*(st-1);if(m.shiny)c*=2;return{coins:c,candy:c>=15}}
function onTeamJoin(m){/* les quêtes (orbe de feu…) s'y accrochent */}
/* ---- fenêtre ---- */
const BWW={x:80,y:104,w:800,h:500},BLL=k=>({x:BWW.x+262,y:BWW.y+124+k*84,w:BWW.w-286,h:76});
function openBarn(r){G.mode='barna';G.barnT={r,step:'menu',sel:0,line:pickL(BARN.hi),t0:performance.now()};for(const k in keys)keys[k]=false;mouse.down=false;try{uiSnd('open')}catch(_){}}
function closeBarn(){G.barnT=null;G.barnLock=true;resumePlay();msg(`${BARN.n} : « ${BARN.bye} »`)}
function sayBarn(s){const T=G.barnT;T.line=s;T.t0=performance.now()}
function barnRows(){const T=G.barnT,c=barnCan();if(T.step==='menu')return[{k:'trade',dis:!c.run||!c.shop},{k:'rel'}];
 if(T.step==='pickT'||T.step==='pickR')return G.team.map((m,i)=>({k:'mon',i,dis:isMythe(sp(m.id))||(T.step==='pickR'&&G.team.length<=1)}));
 if(T.step==='offers')return T.offers.map((o,i)=>({k:'off',i}));if(T.step==='conf'||T.step==='conf2')return[{k:'yes'},{k:'no'}];return[]}
function barnBack(){const T=G.barnT;if(T.step==='menu'){closeBarn();return}if(T.step==='offers'){T.step='pickT';T.sel=0;return}if(T.step==='conf'||T.step==='conf2'){T.step='pickR';T.sel=0;return}T.step='menu';T.sel=0;sayBarn(pickL(BARN.hi))}
function barnAct(){const T=G.barnT,rows=barnRows(),row=rows[T.sel];if(!row)return;
 if(T.step==='menu'){if(row.k==='trade'){const c=barnCan();if(!c.run){sayBarn(BARN.noRun);return}if(!c.shop){sayBarn(BARN.noShop);return}T.step='pickT';T.sel=0;sayBarn(BARN.pickT);return}T.step='pickR';T.sel=0;sayBarn(BARN.pickR);return}
 if(T.step==='pickT'){const m=G.team[row.i];if(row.dis){sayBarn(BARN.myth);return}const of=barnOffers(m);if(!of.length){sayBarn(BARN.none);return}T.give=row.i;T.offers=of;T.step='offers';T.sel=0;sayBarn(BARN.offers);return}
 if(T.step==='offers'){barnTrade(T.give,T.offers[row.i]);return}
 if(T.step==='pickR'){const m=G.team[row.i];if(isMythe(sp(m.id))){sayBarn(BARN.myth);return}if(G.team.length<=1){sayBarn(BARN.last);return}T.rel=row.i;T.step='conf';T.sel=1;const R=barnReward(m);sayBarn(`Relâcher ${sp(m.id).name} ? Je te donnerai ${R.coins} pièce${R.coins>1?'s':''}${R.candy?' et un Super Bonbon':''}.`);return}
 if(T.step==='conf'||T.step==='conf2'){if(row.k==='no'){barnBack();return}const m=G.team[T.rel];if(m.shiny&&T.step==='conf'){T.step='conf2';T.sel=1;sayBarn(BARN.shiny);return}barnRelease(T.rel)}}
function barnTrade(i,of){const T=G.barnT,old=G.team[i],nm=makeMon(of.id,of.lvl);if(of.sh){nm.shiny=true;nm.chroma=rollChroma()}if(old.held){G.charms.push(old.held);old.held=null}nm.fx=old.fx||P.x;nm.fy=old.fy||P.y;
 G.team[i]=nm;G.trades=(G.trades||0)+1;G.barnF=G.floor;try{jingle('capture')}catch(_){}burst(P.x,P.y,'#e8f4d8',18,140);onTeamJoin(nm);
 T.step='menu';T.sel=1;sayBarn(BARN.traded);msg(`Échange : ${sp(old.id).name} part avec Barnabé, ${sp(nm.id).name}${nm.shiny?' ✦':''} rejoint l'équipe (${BARN_TRADES-G.trades} échange${BARN_TRADES-G.trades>1?'s':''} restant${BARN_TRADES-G.trades>1?'s':''})`);saveRun()}
function barnRelease(i){const T=G.barnT,cur=G.team[G.act],gone=G.team.splice(i,1)[0],R=barnReward(gone);if(gone.held){G.charms.push(gone.held);gone.held=null}let a=G.team.indexOf(cur);if(a<0||G.team[a].ko)a=G.team.findIndex(t=>!t.ko);G.act=Math.max(0,a);
 G.coins+=R.coins;if(R.candy)addPick(T.r,P.x+30,P.y+20,'candy');try{jingle('level')}catch(_){}burst(P.x,P.y,'#ffd84a',16,140);T.step='menu';T.sel=1;sayBarn(BARN.release);
 msg(`${sp(gone.id).name} part à la surface avec Barnabé : +${R.coins} pièces${R.candy?' et un Super Bonbon':''}`);saveRun()}
function barnKey(e){const T=G.barnT;if(!T)return;const c=e.code,n=barnRows().length;
 if(c==='Escape'||c==='Backspace'||c==='ArrowLeft'||c==='KeyQ'||c==='KeyA'){barnBack();return}
 if(c==='ArrowUp'||c==='KeyW'||c==='KeyZ'){T.sel=(T.sel-1+n)%n;try{uiSnd('move')}catch(_){}return}if(c==='ArrowDown'||c==='KeyS'){T.sel=(T.sel+1)%n;try{uiSnd('move')}catch(_){}return}
 if(['Enter','Space','NumpadEnter'].includes(c)){if((performance.now()-T.t0)*.05<T.line.length){T.t0=-1e9;return}barnAct();return}
 const d=+(c.replace('Digit','').replace('Numpad',''));if(d>=1&&d<=n){T.sel=d-1;barnAct()}}
function barnClick(p){const T=G.barnT;if(!T)return;if(!inR(p,BWW)){closeBarn();return}const n=barnRows().length;for(let k=0;k<n;k++)if(inR(p,BLL(k))){T.sel=k;barnAct();return}}
function barnHover(p){const T=G.barnT;if(!T)return;const n=barnRows().length;for(let k=0;k<n;k++)if(inR(p,BLL(k)))T.sel=k}
function barnMonRow(m,c,t,dis,extra){ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,26,0,7);ctx.fill();ctx.strokeStyle=TIERS[sp(m.id).tier]?TIERS[sp(m.id).tier].c:'#8a8aa2';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,25,0,7);ctx.clip();
 if(dis){try{ctx.filter='grayscale(1) brightness(.6)'}catch(_){}}drawMon(ctx,sp(m.id),c.x+38,c.y+c.h/2+12,.7*SPR_K,{sh:m.shiny,still:true});ctx.restore();
 const d=sp(m.id);goldTxt(`${d.name}${m.shiny?' ✦':''}`,c.x+76,c.y+28,18,'left',dis?'#8a7da0':null);ctx.font=F(12);ctx.fillStyle=dis?'#6d6380':'#c8bcd8';ctx.textAlign='left';
 ctx.fillText(`Nv ${m.lvl} · ${TD[d.type].n}${d.type2?' / '+TD[d.type2].n:''} · ${TIERS[d.tier]?TIERS[d.tier].n:''}`,c.x+76,c.y+48);if(extra){ctx.font=FF(15);ctx.fillStyle=dis?'#6d6380':'#ffd8a0';ctx.textAlign='right';ctx.fillText(extra,c.x+c.w-16,c.y+c.h/2+6)}}
function drawBarna(){const T=G.barnT;if(!T)return;const t=performance.now()/1000,acc='#8ab870',rows=barnRows(),c0=barnCan();
 ctx.save();ctx.fillStyle='rgba(6,4,10,.6)';ctx.fillRect(0,0,W,H);ctx.restore();mPanel(BWW.x,BWW.y,BWW.w,BWW.h,null,acc);
 const px=BWW.x+130,py=BWW.y+150;portraitMedal(px,py,82,acc,()=>{drawMerchant(3,px,py+50,1.9,t)});goldTxt(BARN.n,px,py+122,26,'center');ctx.save();ctx.font=FF(15,400);ctx.fillStyle='#d8e8c8';ctx.textAlign='center';ctx.fillText(BARN.r,px,py+144);
 ctx.font=F(12);ctx.fillStyle='#b3a6c6';ctx.fillText(`Échanges : ${BARN_TRADES-(G.trades||0)} / ${BARN_TRADES}`,px,py+176);ctx.fillText(c0.shop?'Échange possible ici':'Échange déjà fait ici',px,py+194);
 ctx.fillStyle='rgba(0,0,0,.45)';rr(px-62,py+212,124,34,10);ctx.fill();coin(px-30,py+228,10);goldTxt(`${G.coins}`,px+8,py+236,20,'left');ctx.restore();
 {const bx=BWW.x+262,by=BWW.y+20,bw=BWW.w-286,bh=90;ctx.save();roughPath(bx,by,bw,bh,10,81,1.2);ctx.fillStyle='#e6e2d6';ctx.fill();ctx.strokeStyle='#4a5a3a';ctx.lineWidth=2;ctx.stroke();
  const n=Math.floor((performance.now()-T.t0)*.05),s=T.line.slice(0,n);ctx.font=FF(16,400);ctx.fillStyle='#2a2a3a';ctx.textAlign='left';let yy=by+28;for(const l of achWrap(s,bw-36)){ctx.fillText(l,bx+18,yy);yy+=20}ctx.restore()}
 rows.forEach((row,k)=>{const c=BLL(k),sel=k===T.sel;drawPlate(c.x,c.y,c.w,c.h,sel,!!row.dis,t,10,1100+k*31);
  if(sel){ctx.save();ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.moveTo(c.x-12,c.y+c.h/2-7);ctx.lineTo(c.x-3,c.y+c.h/2);ctx.lineTo(c.x-12,c.y+c.h/2+7);ctx.closePath();ctx.fill();ctx.restore()}
  if(row.k==='trade'||row.k==='rel'){goldTxt(row.k==='trade'?'Échanger une créature':'Relâcher une créature',c.x+24,c.y+30,20,'left',row.dis?'#8a7da0':null);ctx.font=F(12.5);ctx.fillStyle=row.dis?'#6d6380':'#c8bcd8';ctx.textAlign='left';
   ctx.fillText(row.k==='trade'?(!c0.run?'Tes trois échanges sont faits':!c0.shop?'Déjà un échange dans cette boutique':'Contre une créature de même rareté, déjà rencontrée'):'Il la ramène à la surface et te donne une récompense',c.x+24,c.y+52)}
  if(row.k==='mon'){const m=G.team[row.i];barnMonRow(m,c,t,row.dis,T.step==='pickR'&&!row.dis?(()=>{const R=barnReward(m);return`+${R.coins}${R.candy?' + bonbon':''}`})():row.dis?'Impossible':'')}
  if(row.k==='off'){const o=T.offers[row.i];barnMonRow({id:o.id,lvl:o.lvl,shiny:o.sh},c,t,false,'Choisir')}
  if(row.k==='yes'||row.k==='no'){goldTxt(row.k==='yes'?(T.step==='conf2'?'Oui, vraiment':'Oui, relâcher'):'Non, garder',c.x+24,c.y+44,20,'left',row.k==='yes'?'#ffb0a0':null)}});
 ctx.save();ctx.font=F(12.5);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('↑ ↓ : choisir     Entrée / clic : valider     Échap : retour',BWW.x+BWW.w/2,BWW.y+BWW.h-12);ctx.restore()}
