/* Capture Donjon — jeu/barnabe.js */
/* ================= Barnabé, le vieux soigneur (boutique) : échange et relâche =================
   Il tient son propre stand en bas de chaque boutique (en bas à gauche si une porte est en bas) : un comptoir de bois
   avec trois paniers, et lui à côté avec son grand sac.
   · Les paniers : un Commun, un Peu commun, un Rare, tirés à la création de la couche (anti-rechargement), toujours
     d'espèces déjà capturées au bestiaire, jamais légendaires ni fabuleuses. Une créature n'est chromatique que si
     l'espèce a déjà été capturée en chromatique. Panier vide si aucune espèce de cette rareté n'a été capturée.
     On les voit de loin ; en approchant, leur nom et leur type s'affichent au-dessus des paniers.
   · Échanger : 3 au plus par partie, un par boutique. S'approcher d'un panier (devant le comptoir) propose directement
     l'échange de cette créature : on choisit une créature de l'équipe de la même rareté ; la créature du panier arrive au
     niveau de celle qu'on donne, qui prend sa place dans le panier. Si l'échange est impossible (déjà fait ici, plus
     d'échange, panier vide, aucune créature de cette rareté), Barnabé le dit dans une bulle, sans ouvrir de fenêtre.
   · S'approcher de Barnabé lui-même ouvre sa fenêtre complète (échanger ou relâcher).
   · Relâcher : n'importe quelle créature (starter compris), sauf la dernière de l'équipe et les légendaires/fabuleux.
     Récompense : rareté (Commun 3, Peu commun 5, Rare 8) + 1 pièce tous les 3 niveaux + 3 par stade d'évolution,
     doublée pour une chromatique (double confirmation) ; un Super Bonbon en plus à partir de 15 pièces.
   · La breloque tenue revient dans le sac. Une créature qui rejoint l'équipe passe par onTeamJoin (quêtes). */
const BARN={n:'Barnabé',r:'le Soigneur',c:'#6a8a52',
 hi:['Ah, bonjour, petit. Tu veux confier une créature au vieux Barnabé ?','Mon sac est grand, et ma porte toujours ouverte.','Je ramène à la surface celles qui en ont assez du donjon.'],
 pickB:'Lequel de mes petits protégés te plaît ? Il me faudra quelqu\'un de la même rareté en retour.',pickT:'Qui me confies-tu à sa place ? Il prendra son panier.',pickR:'Laquelle veux-tu que je ramène à la surface ?',
 traded:'Prends-en soin. Elle te le rendra.',noShop:'Un échange par boutique, petit. Mes vieux bras ne suivent plus.',noRun:'Tu as fait tes trois échanges. Je n\'en ferai pas plus pour cette aventure.',
 empty:'Ce panier est vide : je n\'ai personne de cette rareté que tu aies déjà rencontré.',noMatch:'Il me faudrait une créature de la même rareté en échange, et tu n\'en as pas.',given:'Celle-là, tu viens de me la confier !',
 release:'Je l\'emmène à la surface, au soleil. Tiens, pour ta peine.',myth:'Oh non, celle-là… elle t\'a choisi. Je ne peux pas la prendre.',
 last:'Et tu continuerais seul ? Non, non, garde-la.',shiny:'Une chromatique… Tu es vraiment sûr ? On n\'en croise pas deux comme elle.',bye:'Prends soin d\'eux.'};
const BARN_TRADES=3,BARN_TIERS=['commun','peu','rare'],BARN_GAP=66;
/* ---- les trois paniers : tirés à la création de la couche ---- */
function barnRoll(){return BARN_TIERS.map(t=>{const pool=DEX.filter(d=>Store.caught&&Store.caught[d.id]&&d.tier===t&&!isMythe(d));if(!pool.length)return null;const d=pick(pool);return{id:d.id,tier:t,sh:!!(Store.shiny&&Store.shiny[d.id])&&Math.random()<.25}})}
{const o=genFloor;genFloor=function(){const res=o.apply(this,arguments);for(const r of Object.values(G.rooms||{}))if(r.type==='shop'&&!r.barnO)r.barnO=barnRoll();return res}}
const barnBaskets=r=>{if(!Array.isArray(r.barnO))r.barnO=barnRoll();return r.barnO};
{const o=sanitizeFloor;sanitizeFloor=function(f){const res=o(f);if(res&&res.rooms)for(const r of Object.values(res.rooms)){if(r.barnO==null)continue;if(!Array.isArray(r.barnO)||r.barnO.length!==3){delete r.barnO;continue}
 r.barnO=r.barnO.map((b,i)=>b&&Number.isInteger(b.id)&&b.id>=1&&b.id<=DEXN&&!isMythe(sp(b.id))?{id:b.id,tier:BARN_TIERS[i],sh:!!b.sh,got:!!b.got,lvl:Number.isInteger(b.lvl)?clamp(b.lvl,1,100):0}:null)}return res}}
/* ---- le stand : en bas, au milieu (à gauche si une porte est en bas) ---- */
function barnSpot(r){if(r.barn&&r.barnG===COLS+'x'+ROWS)return r.barn;const x=nb(r,0,1)?Math.max(IX0+190,CX-240):CX,y=IY1-98;r.barn={x,y,bx:x-138,by:y+16};r.barnG=COLS+'x'+ROWS;return r.barn}
const basketX=(B,i)=>B.x+(i-1)*BARN_GAP;
/* zones : devant chaque panier (b0, b1, b2) et près de Barnabé (bn) */
function barnZone(B){if(dist(P.x,P.y,B.bx,B.by-14)<52)return'bn';if(P.y>B.y-44&&P.y<B.y-20)for(let i=0;i<3;i++)if(Math.abs(P.x-basketX(B,i))<30)return'b'+i;return null}
function barnNearTalk(B){return!!barnZone(B)}
/* ce que Barnabé répond devant un panier, ou null si l'échange est possible */
function barnWhyNot(r,i){const b=barnBaskets(r)[i],c=barnCan(),tn=TIERS[BARN_TIERS[i]].n;if(!b)return BARN.empty;if(b.got)return BARN.given;if(!c.run)return BARN.noRun;if(!c.shop)return BARN.noShop;if(!G.team.some(m=>barnFits(m,BARN_TIERS[i])))return`Il me faudrait un ${tn} en échange, et tu n'en as pas dans ton équipe.`;return null}
function barnSay(s){G.barnSay={s,t0:performance.now()};msg(`${BARN.n} : « ${s} »`);try{uiSnd('tab')}catch(_){}}
{const o=shopUpdate;shopUpdate=function(r,dt){o(r,dt);if(G.mode!=='play')return;const B=barnSpot(r),pr=P.r*.8;
 for(const q of[{x0:B.x-104,x1:B.x+104,y0:B.y-28,y1:IY1+20},{x0:B.bx-20,x1:B.bx+20,y0:B.by-40,y1:IY1+20}]){if(P.x>q.x0-pr&&P.x<q.x1+pr&&P.y>q.y0-pr&&P.y<q.y1+pr){const dl=P.x-(q.x0-pr),dr=(q.x1+pr)-P.x,du=P.y-(q.y0-pr),m=Math.min(dl,dr,du);if(m===du)P.y=q.y0-pr;else if(m===dl)P.x=q.x0-pr;else P.x=q.x1+pr}}
 const z=barnZone(B);if(z!==G.barnZ&&performance.now()-(G.enterT||0)>=500){G.barnZ=z;if(!z)return;if(z==='bn'){openBarn(r);return}const i=+z[1],why=barnWhyNot(r,i);if(why){barnSay(why);return}openBarnBasket(r,i)}else if(!z)G.barnZ=null}}
/* ---- dessin du stand (grille de 3 px) ---- */
function drawBarnStand(r,t){const B=barnSpot(r),p=3,O=barnBaskets(r),x0=B.x-102,y0=B.y-22,w=204,h=40;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x0+4,y0+h,w,8);
 /* comptoir : plateau, façade en planches, tissu rayé vert et crème */
 for(let y=0;y<h;y+=p)for(let x=0;x<w;x+=p){let c;if(y<9)c=y<3?'#c8955a':(x%30===0?'#6a4220':'#a8743e');else if(y<24){const s=Math.floor((x+3)/18)%2;c=y>=21?(s?'#3a5a2a':'#b8ae88'):(s?'#5a8a42':'#e8dcb4');if((x/p+y/p)%11===0)c=s?'#4a7a36':'#d8cca4'}else c=(x%24===0||y===h-p)?'#4a2c14':(y%9===0?'#6a4220':'#83552c');ctx.fillStyle=c;ctx.fillRect(x0+x,y0+y,p,p)}
 for(let x=0;x<w;x+=p*2){if(Math.floor((x+3)/18)%2){ctx.fillStyle='#3a5a2a';ctx.fillRect(x0+x,y0+24,p,p)}}
 /* plaque */
 {const px=B.x-42,py=y0+26;ctx.fillStyle='#3a2410';ctx.fillRect(px-3,py-1,90,14);ctx.fillStyle='#e8d090';ctx.fillRect(px,py+1,84,10);ctx.fillStyle='#3a2410';ctx.font=F(8.5,700);ctx.textAlign='center';ctx.fillText('ÉCHANGES',B.x,py+9.5)}
 /* paniers et créatures */
 O.forEach((b,i)=>{const bx=basketX(B,i),by=y0+4;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(bx,by+4,26,7,0,0,7);ctx.fill();
  for(let j=-4;j<=3;j++)for(let k=-8;k<=8;k++){const d=Math.hypot(k/8.4,(j+.5)/4.2);if(d>1)continue;const rim=d>.78;ctx.fillStyle=rim?((k+j)%2?'#a87840':'#8a5a28'):j<0?(b?'#c84a4a':'#d8c070'):((k+j)%3?'#b08a50':'#93703c');if(!rim&&j<0&&b&&b.got)ctx.fillStyle='#6a7ab8';ctx.fillRect(Math.round(bx/p)*p+k*p,Math.round(by/p)*p+j*p,p,p)}
  if(!b){for(let k=0;k<5;k++){ctx.fillStyle=k%2?'#e8d080':'#c8a858';ctx.fillRect(Math.round(bx/p)*p+(k-2)*p*2,Math.round(by/p)*p-p*2-(k%2)*p,p*2,p)}return}
  const d=sp(b.id),bob=Math.sin(t*2+i*1.7)*1.5;drawMon(ctx,d,bx,by-2+bob,.7*SPR_K,{sh:b.sh,still:false,lx:0,ly:1});
  if(b.sh&&Math.sin(t*6+i)>.2){const h0=(t*120+i*80)%360;ctx.fillStyle=`hsl(${h0},90%,72%)`;ctx.fillRect(Math.round((bx+14)/p)*p,Math.round((by-30)/p)*p,p,p);ctx.fillRect(Math.round((bx-17)/p)*p,Math.round((by-18)/p)*p,p,p)}
  /* pierre de rareté */
  const gc=TIERS[b.tier]?TIERS[b.tier].c:'#ccc',gx=Math.round(bx/p)*p,gy=Math.round((by+13)/p)*p;ctx.fillStyle='#2a1a10';ctx.fillRect(gx-p*2,gy-p,p*4,p*3);ctx.fillStyle=gc;ctx.fillRect(gx-p,gy-p,p*2,p*2);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(gx-p,gy-p,p,p)});
 /* Barnabé et son sac */
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(B.bx,B.by+2,18,6,0,0,7);ctx.fill();drawMerchant(3,B.bx,B.by,1,t)}
/* noms et types au-dessus des paniers, quand on approche */
function drawBarnLabels(r,t){if(G.mode!=='play')return;const B=barnSpot(r),dd=dist(P.x,P.y,B.x,B.y-30);if(dd>330)return;const a=Math.min(1,(330-dd)/80),O=barnBaskets(r);ctx.save();ctx.globalAlpha=a;
 O.forEach((b,i)=>{const bx=basketX(B,i),ly=B.y-(i===1?90:64);ctx.textAlign='center';
  if(!b){ctx.font=F(10);ctx.fillStyle='#a898c0';ctx.fillText('— vide —',bx,ly+12);return}
  const d=sp(b.id),nm=d.name+(b.sh?' ✦':''),ty=TD[d.type].n+(d.type2?' / '+TD[d.type2].n:'');ctx.font=F(11,700);const w1=ctx.measureText(nm).width;ctx.font=F(9.5);const w2=ctx.measureText(ty).width,ww=Math.max(w1,w2)+14,gc=TIERS[b.tier]?TIERS[b.tier].c:'#ccc';
  ctx.fillStyle='rgba(18,13,26,.88)';rr(bx-ww/2,ly-2,ww,30,6);ctx.fill();ctx.strokeStyle=b.got?'#6a7ab8':gc;ctx.lineWidth=1.5;rr(bx-ww/2,ly-2,ww,30,6);ctx.stroke();
  ctx.font=F(11,700);ctx.fillStyle=b.sh?`hsl(${(t*90)%360},90%,75%)`:'#fff4e0';ctx.fillText(nm,bx,ly+11);ctx.font=F(9.5);ctx.fillStyle=TD[d.type].c||'#c8bcd8';ctx.fillText(ty,bx,ly+23)});
 if(G.barnSay&&performance.now()-G.barnSay.t0<3200){const S=G.barnSay,u=(performance.now()-S.t0)/1000,aa=Math.min(1,u*4,(3.2-u)*3);ctx.save();ctx.globalAlpha=aa;ctx.font=FF(13,400);const L=achWrap(S.s,230),bw=Math.max(...L.map(l=>ctx.measureText(l).width))+20,bh=L.length*16+12,bx0=clamp(B.bx-30,IX0+4,IX1-bw-4),by0=B.by-70-bh;roughPath(bx0,by0,bw,bh,8,51,1);ctx.fillStyle='#e6e2d6';ctx.fill();ctx.strokeStyle='#4a5a3a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#e6e2d6';ctx.beginPath();ctx.moveTo(B.bx-6,by0+bh-1);ctx.lineTo(B.bx+6,by0+bh-1);ctx.lineTo(B.bx,by0+bh+9);ctx.closePath();ctx.fill();ctx.fillStyle='#2a2a3a';ctx.textAlign='left';L.forEach((l,k)=>ctx.fillText(l,bx0+10,by0+20+k*16));ctx.restore()}
 if(!barnNearTalk(B)&&dd<170&&!(G.barnSay&&performance.now()-G.barnSay.t0<3200)){ctx.font=F(12,700);ctx.fillStyle='#e8f4d8';ctx.globalAlpha=a*(.6+.4*Math.sin(t*4));ctx.textAlign='right';ctx.fillText(BARN.n,B.bx+18,B.by-58)}ctx.restore()}
{const o=drawShop;drawShop=function(r,t){o(r,t);try{drawBarnStand(r,t)}catch(e){logErr('barnD',e)}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);const r=R();if(r&&r.type==='shop')try{drawBarnLabels(r,t)}catch(e){logErr('barnL',e)}}}
/* ---- état sauvegardé : échanges faits, boutique déjà utilisée ---- */
{const o=newGame;newGame=function(id,snap){o(id,snap);G.trades=snap&&Number.isInteger(snap.trades)?snap.trades:0;G.barnF=snap&&Number.isInteger(snap.barnF)?snap.barnF:0}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.trades=G.trades||0;s.barnF=G.barnF||0;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object'){r.trades=Number.isInteger(x.trades)?clamp(x.trades,0,BARN_TRADES):0;r.barnF=Number.isInteger(x.barnF)?clamp(x.barnF,0,20):0}return r}}
/* ---- règles ---- */
const barnCan=()=>({run:(G.trades||0)<BARN_TRADES,shop:G.barnF!==G.floor});
const barnFits=(m,t)=>!!m&&sp(m.id).tier===t&&!isMythe(sp(m.id));
function barnReward(m){const d=sp(m.id),base={commun:3,peu:5,rare:8}[d.tier]||3,st=EVO[m.id]?EVO[m.id].stage:1;let c=base+Math.floor(m.lvl/3)+3*(st-1);if(m.shiny)c*=2;return{coins:c,candy:c>=15}}
function onTeamJoin(m){/* les quêtes (orbe de feu…) s'y accrochent */}
/* ---- fenêtre ---- */
const BWW={x:80,y:104,w:800,h:500},BLL=k=>({x:BWW.x+262,y:BWW.y+124+k*84,w:BWW.w-286,h:76});
function openBarnBasket(r,i){const b=barnBaskets(r)[i],d=sp(b.id);openBarn(r);const T=G.barnT;T.step='pickT';T.bi=i;T.direct=true;T.sel=Math.max(0,G.team.findIndex(m=>barnFits(m,BARN_TIERS[i])));T.line=`${d.name}${b.sh?' ✦':''} te plaît ? Confie-moi une créature ${TIERS[BARN_TIERS[i]].n} à sa place, elle prendra son panier.`}
function openBarn(r){G.mode='barna';G.barnT={r,step:'menu',sel:0,line:pickL(BARN.hi),t0:performance.now()};for(const k in keys)keys[k]=false;mouse.down=false;try{uiSnd('open')}catch(_){}}
function closeBarn(){G.barnT=null;resumePlay();msg(`${BARN.n} : « ${BARN.bye} »`)}
function sayBarn(s){const T=G.barnT;T.line=s;T.t0=performance.now()}
function barnRows(){const T=G.barnT,c=barnCan(),O=barnBaskets(T.r);if(T.step==='menu')return[{k:'trade',dis:!c.run||!c.shop},{k:'rel'}];
 if(T.step==='pickB')return O.map((b,i)=>({k:'bsk',i,dis:!b||b.got||!G.team.some(m=>barnFits(m,BARN_TIERS[i]))}));
 if(T.step==='pickT'){const t=BARN_TIERS[T.bi];return G.team.map((m,i)=>({k:'mon',i,dis:!barnFits(m,t)}))}
 if(T.step==='pickR')return G.team.map((m,i)=>({k:'mon',i,dis:isMythe(sp(m.id))||G.team.length<=1}));
 if(T.step==='conf'||T.step==='conf2')return[{k:'yes'},{k:'no'}];return[]}
function barnBack(){const T=G.barnT;if(T.step==='menu'||(T.step==='pickT'&&T.direct)){closeBarn();return}if(T.step==='pickT'){T.step='pickB';T.sel=T.bi||0;sayBarn(BARN.pickB);return}if(T.step==='conf'||T.step==='conf2'){T.step='pickR';T.sel=0;return}T.step='menu';T.sel=0;sayBarn(pickL(BARN.hi))}
function barnAct(){const T=G.barnT,rows=barnRows(),row=rows[T.sel];if(!row)return;const O=barnBaskets(T.r);
 if(T.step==='menu'){if(row.k==='trade'){const c=barnCan();if(!c.run){sayBarn(BARN.noRun);return}if(!c.shop){sayBarn(BARN.noShop);return}T.step='pickB';T.sel=Math.max(0,O.findIndex((b,i)=>b&&!b.got&&G.team.some(m=>barnFits(m,BARN_TIERS[i]))));sayBarn(BARN.pickB);return}T.step='pickR';T.sel=0;sayBarn(BARN.pickR);return}
 if(T.step==='pickB'){const b=O[row.i];if(!b){sayBarn(BARN.empty);return}if(b.got){sayBarn(BARN.given);return}if(row.dis){sayBarn(BARN.noMatch);return}T.bi=row.i;T.step='pickT';T.sel=Math.max(0,G.team.findIndex(m=>barnFits(m,BARN_TIERS[row.i])));sayBarn(BARN.pickT);return}
 if(T.step==='pickT'){const m=G.team[row.i];if(isMythe(sp(m.id))){sayBarn(BARN.myth);return}if(row.dis){sayBarn(BARN.noMatch);return}barnTrade(row.i,T.bi);return}
 if(T.step==='pickR'){const m=G.team[row.i];if(isMythe(sp(m.id))){sayBarn(BARN.myth);return}if(G.team.length<=1){sayBarn(BARN.last);return}T.rel=row.i;T.step='conf';T.sel=1;const R0=barnReward(m);sayBarn(`Relâcher ${sp(m.id).name} ? Je te donnerai ${R0.coins} pièce${R0.coins>1?'s':''}${R0.candy?' et un Super Bonbon':''}.`);return}
 if(T.step==='conf'||T.step==='conf2'){if(row.k==='no'){barnBack();return}const m=G.team[T.rel];if(m.shiny&&T.step==='conf'){T.step='conf2';T.sel=1;sayBarn(BARN.shiny);return}barnRelease(T.rel)}}
function barnTrade(i,bi){const T=G.barnT,O=barnBaskets(T.r),b=O[bi],old=G.team[i],nm=joinMon(b.id,old.lvl);if(b.sh){nm.shiny=true;nm.chroma=rollChroma()}if(old.held){G.charms.push(old.held);old.held=null}nm.fx=old.fx||P.x;nm.fy=old.fy||P.y;
 G.team[i]=nm;O[bi]={id:old.id,tier:b.tier,sh:!!old.shiny,got:true,lvl:old.lvl};G.trades=(G.trades||0)+1;G.barnF=G.floor;try{jingle('capture')}catch(_){}const B=barnSpot(T.r);burst(basketX(B,bi),B.y-20,'#e8f4d8',18,140);burst(P.x,P.y,'#e8f4d8',14,120);onTeamJoin(nm);
 T.step='menu';T.direct=false;T.sel=1;sayBarn(BARN.traded);const left=BARN_TRADES-G.trades;msg(`Échange : ${sp(old.id).name} prend place dans le panier, ${sp(nm.id).name}${nm.shiny?' ✦':''} rejoint l'équipe (${left} échange${left>1?'s':''} restant${left>1?'s':''})`);ptsMsg(nm);saveRun()}
function barnRelease(i){const T=G.barnT,cur=G.team[G.act],gone=G.team.splice(i,1)[0],R0=barnReward(gone);if(gone.held){G.charms.push(gone.held);gone.held=null}let a=G.team.indexOf(cur);if(a<0||G.team[a].ko)a=G.team.findIndex(t=>!t.ko);G.act=Math.max(0,a);
 G.coins+=R0.coins;if(R0.candy)addPick(T.r,P.x+30,P.y+20,'candy');try{jingle('level')}catch(_){}burst(P.x,P.y,'#ffd84a',16,140);T.step='menu';T.sel=1;sayBarn(BARN.release);
 msg(`${sp(gone.id).name} part à la surface avec Barnabé : +${R0.coins} pièces${R0.candy?' et un Super Bonbon':''}`);saveRun()}
function barnKey(e){const T=G.barnT;if(!T)return;const c=e.code,n=barnRows().length;
 if(c==='Escape'||c==='Backspace'||c==='ArrowLeft'||c==='KeyQ'||c==='KeyA'){barnBack();return}
 if(c==='ArrowUp'||c==='KeyW'||c==='KeyZ'){T.sel=(T.sel-1+n)%n;try{uiSnd('move')}catch(_){}return}if(c==='ArrowDown'||c==='KeyS'){T.sel=(T.sel+1)%n;try{uiSnd('move')}catch(_){}return}
 if(['Enter','Space','NumpadEnter'].includes(c)){if((performance.now()-T.t0)*.05<T.line.length){T.t0=-1e9;return}barnAct();return}
 const d=+(c.replace('Digit','').replace('Numpad',''));if(d>=1&&d<=n){T.sel=d-1;barnAct()}}
function barnClick(p){const T=G.barnT;if(!T)return;if(!inR(p,BWW)){closeBarn();return}const n=barnRows().length;for(let k=0;k<n;k++)if(inR(p,BLL(k))){T.sel=k;barnAct();return}}
function barnHover(p){const T=G.barnT;if(!T)return;const n=barnRows().length;for(let k=0;k<n;k++)if(inR(p,BLL(k)))T.sel=k}
function barnMonRow(m,c,t,dis,extra,tierC){ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,26,0,7);ctx.fill();ctx.strokeStyle=tierC||(TIERS[sp(m.id).tier]?TIERS[sp(m.id).tier].c:'#8a8aa2');ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,25,0,7);ctx.clip();
 if(dis){try{ctx.filter='grayscale(1) brightness(.6)'}catch(_){}}drawMon(ctx,sp(m.id),c.x+38,c.y+c.h/2+12,.7*SPR_K,{sh:m.shiny,still:true});ctx.restore();
 const d=sp(m.id);goldTxt(`${d.name}${m.shiny?' ✦':''}`,c.x+76,c.y+28,18,'left',dis?'#8a7da0':null);ctx.font=F(12);ctx.fillStyle=dis?'#6d6380':'#c8bcd8';ctx.textAlign='left';
 ctx.fillText(`${m.lvl?'Nv '+m.lvl+' · ':''}${TD[d.type].n}${d.type2?' / '+TD[d.type2].n:''} · ${TIERS[d.tier]?TIERS[d.tier].n:''}`,c.x+76,c.y+48);if(extra){ctx.font=FF(15);ctx.fillStyle=dis?'#6d6380':'#ffd8a0';ctx.textAlign='right';ctx.fillText(extra,c.x+c.w-16,c.y+c.h/2+6)}}
function drawBarna(){const T=G.barnT;if(!T)return;const t=performance.now()/1000,acc='#8ab870',rows=barnRows(),c0=barnCan(),O=barnBaskets(T.r);
 ctx.save();ctx.fillStyle='rgba(6,4,10,.6)';ctx.fillRect(0,0,W,H);ctx.restore();mPanel(BWW.x,BWW.y,BWW.w,BWW.h,null,acc);
 const px=BWW.x+130,py=BWW.y+150;portraitMedal(px,py,82,acc,()=>{drawMerchant(3,px,py+50,1.9,t)});goldTxt(BARN.n,px,py+122,26,'center');ctx.save();ctx.font=FF(15,400);ctx.fillStyle='#d8e8c8';ctx.textAlign='center';ctx.fillText(BARN.r,px,py+144);
 ctx.font=F(12);ctx.fillStyle='#b3a6c6';ctx.fillText(`Échanges : ${BARN_TRADES-(G.trades||0)} / ${BARN_TRADES}`,px,py+176);ctx.fillText(c0.shop?'Échange possible ici':'Échange déjà fait ici',px,py+194);
 ctx.fillStyle='rgba(0,0,0,.45)';rr(px-62,py+212,124,34,10);ctx.fill();coin(px-30,py+228,10);goldTxt(`${G.coins}`,px+8,py+236,20,'left');ctx.restore();
 {const bx=BWW.x+262,by=BWW.y+20,bw=BWW.w-286,bh=90;ctx.save();roughPath(bx,by,bw,bh,10,81,1.2);ctx.fillStyle='#e6e2d6';ctx.fill();ctx.strokeStyle='#4a5a3a';ctx.lineWidth=2;ctx.stroke();
  const n=Math.floor((performance.now()-T.t0)*.05),s=T.line.slice(0,n);ctx.font=FF(16,400);ctx.fillStyle='#2a2a3a';ctx.textAlign='left';let yy=by+28;for(const l of achWrap(s,bw-36)){ctx.fillText(l,bx+18,yy);yy+=20}ctx.restore()}
 rows.forEach((row,k)=>{const c=BLL(k),sel=k===T.sel;drawPlate(c.x,c.y,c.w,c.h,sel,!!row.dis,t,10,1100+k*31);
  if(sel){ctx.save();ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.moveTo(c.x-12,c.y+c.h/2-7);ctx.lineTo(c.x-3,c.y+c.h/2);ctx.lineTo(c.x-12,c.y+c.h/2+7);ctx.closePath();ctx.fill();ctx.restore()}
  if(row.k==='trade'||row.k==='rel'){goldTxt(row.k==='trade'?'Échanger une créature':'Relâcher une créature',c.x+24,c.y+30,20,'left',row.dis?'#8a7da0':null);ctx.font=F(12.5);ctx.fillStyle=row.dis?'#6d6380':'#c8bcd8';ctx.textAlign='left';
   ctx.fillText(row.k==='trade'?(!c0.run?'Tes trois échanges sont faits':!c0.shop?'Déjà un échange dans cette boutique':'Contre une de ses créatures, de même rareté'):'Il la ramène à la surface et te donne une récompense',c.x+24,c.y+52)}
  if(row.k==='bsk'){const b=O[row.i],tn=TIERS[BARN_TIERS[row.i]];if(!b){goldTxt('Panier vide',c.x+76,c.y+30,18,'left','#8a7da0');ctx.font=F(12);ctx.fillStyle='#6d6380';ctx.textAlign='left';ctx.fillText(`${tn.n} : aucune espèce de cette rareté au bestiaire`,c.x+76,c.y+50);
    ctx.save();ctx.strokeStyle=tn.c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,26,0,7);ctx.stroke();ctx.restore()}
   else barnMonRow({id:b.id,lvl:0,shiny:b.sh},c,t,row.dis,b.got?'Confiée ici':row.dis?`Il faut un ${tn.n}`:`Donner un ${tn.n}`,tn.c)}
  if(row.k==='mon'){const m=G.team[row.i];barnMonRow(m,c,t,row.dis,T.step==='pickR'&&!row.dis?(()=>{const R0=barnReward(m);return`+${R0.coins}${R0.candy?' + bonbon':''}`})():T.step==='pickT'&&!row.dis?'Donner':row.dis?(T.step==='pickT'?'Autre rareté':'Impossible'):'')}
  if(row.k==='yes'||row.k==='no'){goldTxt(row.k==='yes'?(T.step==='conf2'?'Oui, vraiment':'Oui, relâcher'):'Non, garder',c.x+24,c.y+44,20,'left',row.k==='yes'?'#ffb0a0':null)}});
 ctx.save();ctx.font=F(12.5);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('↑ ↓ : choisir     Entrée / clic : valider     Échap : retour',BWW.x+BWW.w/2,BWW.y+BWW.h-12);ctx.restore()}
