/* Capture Donjon — jeu/brume.js */
/* ================= Dame Brume, la diseuse de comptines (quête de Pétaix, étape 4) =================
   · Déblocage : avoir gagné une partie avec chacun des trois starters (Feuillon, Braisou, Goutto).
   · Apparition : après le boss de la couche 1, si l'on n'a pas été touché par le dresseur lui-même
     (les coups de ses créatures ne comptent pas) : « Votre valeur a été prouvée », puis elle apparaît
     comme par magie à côté de l'escalier (scintillement, contour, puis elle se remplit de bas en haut).
   · On lui parle en s'approchant : panneau de bois, les légendaires (en silhouette tant qu'on ne les a pas vus).
     Choisir un légendaire : sa prochaine comptine (gratuite). Une nouvelle comptine seulement après une
     nouvelle victoire ; sinon elle dit qu'il faut finir le jeu une nouvelle fois, puis répète ce qu'on sait.
   · Aide (« Bénédiction de l'orage » pour Pétaix) : 10 pièces + 2 par comptine connue. En couche 3, une créature
     Électrik apparaît à capturer et la boutique vend une attaque Électrik.
   · Elle vient à chaque partie. Si l'on a acheté son aide sans avoir gagné depuis, elle le dit et ne donne ni ne vend rien.
   · Onglet « Indices » dans la fiche (F) : les comptines récoltées, par légendaire.
   Sauvegarde par emplacement dans Store.stat : win, win:<starter>, bh:<légendaire>, bHintW, bBuyW
   (rien n'est compté ni gardé en mode test). */
const BRUME_START=[1,4,7];
const BRUME_LEG=[{k:'petaix',id:145},{k:'lupior',id:150},{k:'quazuix',id:144},{k:'oumoark',id:146}];
const BRUME_C={petaix:['Au troisième palier sommeille un gardien, / l\'orage le regarde et n\'attend qu\'un témoin.','Que la foudre lui porte le tout dernier assaut, / et l\'orage au vainqueur confiera son joyau.','Veille sur ce joyau jusqu\'au cinquième seuil : / s\'il se brise en chemin, le ciel prendra le deuil.','Traverse la tempête sans une égratignure, / ses ailes brilleront de couleurs vives et pures.']};
const BRUME_L={hi:['Approche sans crainte, la brume est mon logis ; / qui prouve sa valeur entend ce que je dis.','Je viens et je repars au gré des nuées ; / choisis un légendaire, je dirai sa destinée.'],
 /* rep : on ne sait encore rien de ce légendaire ; again : on connaît déjà sa dernière comptine */
 rep:'Une seule comptine par victoire, telle est ma loi ; / finis le jeu une nouvelle fois, et je parlerai de celui-là.',
 /* shut : aide déjà achetée, pas de victoire depuis */
 shut:'J\'ai déjà vendu mon aide, ma lanterne est vide ; / gagne une partie, et je serai de nouveau ton guide.',
 again:'Cette comptine, tu la connais déjà ; / finis le jeu une nouvelle fois, et la suite viendra.',none:'Celui-là dort encore au creux de mes secrets ; / reviens bien plus tard, quand la brume sera prête.',all:'Tu sais tout de lui, je n\'ai plus rien à chanter ; / va donc à sa rencontre, le ciel va t\'écouter.',
 buy:'Que l\'orage te guide et te soit favorable ; / en couche trois, la foudre te sera secourable.',buyO:'Que la braise te garde au creux de ta main ; / au deuxième palier, une flamme est en chemin.',buyQ:'Que le givre te suive et marche dans tes pas ; / au quatrième marchand, l\'hiver t\'attendra.',poor:'Il te manque {n} pièce{s} ; la brume a un prix, / reviens les poches pleines, et tout sera permis.',got:'Ma bénédiction veille déjà sur ta route.',bye:'La brume se referme… à ta prochaine victoire.'};
/* ---- sauvegarde (par emplacement, jamais en mode test) ---- */
const BRUME_TEST={};
const bGet=k=>((typeof G!=='undefined'&&G.test)?BRUME_TEST:Store.stat)[k]||0;
function bSet(k,v){if(G.test){BRUME_TEST[k]=v;return}Store.stat[k]=v;statAdd(k,0)}
{const o=achSlotLoad;achSlotLoad=function(v,slot){o(v,slot);for(const n of[1,2,3]){const s=v&&v.stat&&v.stat[n];if(s&&typeof s==='object')for(const k in s)if(/^(win(:\d{1,3})?|bh:[a-z]{2,12}|bHintW|bBuyW)$/.test(k)&&Number.isInteger(s[k])&&s[k]>=0)Store.statSlots[n][k]=Math.min(s[k],99999)}Store.stat=Store.statSlots[slot]}}
const brumeUnlocked=()=>BRUME_START.every(id=>bGet('win:'+id)>0);
/* les quêtes des légendaires n'existent qu'après une victoire avec chacun des trois starters (le mode test ignore ce verrou).
   Avant, rien ne se voit : ni cascade, ni orbe, ni ascenseur. Une quête commencée se termine normalement. */
const legOpen=()=>!!(window.LEG_LIBRE||(typeof G!=='undefined'&&G.test)||brumeUnlocked());
const brumeMax=k=>BRUME_C[k]?(BRUME_C[k].length-1+(Store.caught[BRUME_LEG.find(l=>l.k===k).id]?1:0)):0;
const brumePrice=k=>10+2*bGet('bh:'+k);
/* ---- victoires par starter ---- */
{const o=newGame;newGame=function(id,snap){o(id,snap);G.startId=snap?(snap.startId||0):id;G.aid=snap&&snap.aid||null;G.aidC=!!(snap&&snap.aidC);G.brume=null;G.brHold=null}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.startId=G.startId||0;s.aid=G.aid||null;s.aidC=!!G.aidC;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&typeof x==='object'){r.startId=Number.isInteger(x.startId)&&x.startId>=1&&x.startId<=DEXN?x.startId:0;r.aid=['petaix','oumoark','quazuix'].includes(x.aid)?x.aid:null;r.aidC=!!x.aidC}return r}}
{const o=finalWin;finalWin=function(r,tr){o(r,tr);statAdd('win');if(G.startId)statAdd('win:'+G.startId)}}
/* ---- coups du dresseur lui-même (pas ceux de ses créatures) ---- */
{const o=updTrainer;updTrainer=function(r,e,dt){const A=[G.eb,G.strikes,G.rings,G.lobs,G.haz],n=A.map(a=>a?a.length:0);o(r,e,dt);[G.eb,G.strikes,G.rings,G.lobs,G.haz].forEach((a,i)=>{if(a)for(let k=a===A[i]?n[i]:0;k<a.length;k++)a[k].tr=1})}}
{const o=initBoss;initBoss=function(r){o(r);G.trHit=false}}
{const o=hurt;hurt=function(ty,lv,src){const m=act(),h=m?m.hp:0;o(ty,lv,src);if(m&&m.hp<h&&R().type==='boss'&&((G._hb&&G._hb.tr)||(src&&src.kind==='trainer')))G.trHit=true}}
/* ---- apparition ---- */
/* elle vient à chaque partie ; aide achetée et aucune victoire depuis : elle vient quand même, mais ne donne et ne vend rien */
function brumeCan(){return brumeUnlocked()}
const brumeShut=()=>!G.aid&&bGet('bBuyW')===bGet('win')+1;
{const o=bossEnd;bossEnd=function(r,won){const b=r.boss,was=!b||b.ph==='done';o(r,won);if(was||!b||b.final||G.floor!==1||!brumeCan())return;const k=G.cur,RS=G.rooms,ok=()=>G.rooms===RS&&G.floor===1&&G.mode!=='over';
 if(!won||G.trHit){setTimeout(()=>{if(ok())msg(won?'Le dresseur t\'a touché : Dame Brume ne se montre pas cette fois':'Le dresseur s\'est enfui : Dame Brume ne se montre pas cette fois')},2200);return}
 /* l'escalier attend qu'elle soit là ; sortir par une porte ne l'empêche plus de venir */
 G.brHold={k,t:performance.now()+4700};
 setTimeout(()=>{if(!ok())return;msg('Votre valeur a été prouvée');jingle('chroma');setTimeout(()=>{if(!ok())return;G.brume={k,x:CX+130,y:CY+16,t0:performance.now(),greet:false};if(G.cur===k)atkSnd('rise',CX+130,CY)},900)},2200)}}
{const o=stairsUpd;stairsUpd=function(dt){const H=G.brHold,T=G.trap;if(H&&T&&T.k===H.k&&G.cur===H.k&&G.floor===1){if(performance.now()<H.t){T.off=0;return}G.brHold=null}o(dt)}}
{const o=nextFloor;nextFloor=function(){G.brume=null;G.brHold=null;o()}}
const BR_IN=2.6;
function brumeUpd(){const B=G.brume;if(!B||G.cur!==B.k||G.mode!=='play')return;const u=(performance.now()-B.t0)/1000,d=dist(P.x,P.y,B.x,B.y);
 if(u>BR_IN&&!B.greet&&d<160){B.greet=true;msg('Dame Brume : « Approche… »')}
 if(B.lock&&d>90)B.lock=false;if(u>BR_IN&&!B.lock&&d<46)openBrume()}
{const o=update;update=function(dt){o(dt);try{brumeUpd()}catch(e){logErr('brume',e)}}}
/* ---- Dame Brume en pixel art ---- */
let BRUMEC=null;
function brumeCvs(){if(BRUMEC)return BRUMEC;const Wc=21,Hc=30,cl=[];for(let j=0;j<Hc;j++)cl.push(new Array(Wc).fill(null));const S=(i,j,c)=>{if(i>=0&&j>=0&&i<Wc&&j<Hc)cl[j][i]=c};const cx=9.5;
 for(let j=10;j<28;j++){const hw=3+(j-10)*.36;for(let i=0;i<Wc;i++){const dx=Math.abs(i+.5-cx);if(dx>hw)continue;const fold=j>13&&((i+Math.floor(j/5))%4===0);S(i,j,dx>hw-1?'#8a8aa2':fold?'#a8a8be':dx<hw*.45?'#dcdce8':'#bcbcd0')}}
 for(let j=0;j<12;j++)for(let i=0;i<Wc;i++){const d=Math.hypot(i+.5-cx,(j+.5-6.5)*1.05);if(d<5.4)S(i,j,d>4.5?'#8a8aa2':'#c8c8da')}
 for(let j=4;j<11;j++)for(let i=0;i<Wc;i++){const d=Math.hypot((i+.5-cx)/2.8,(j+.5-7.6)/3.2);if(d<1)S(i,j,'#3a3a52')}
 for(let j=5;j<10;j++)for(let i=0;i<Wc;i++){const d=Math.hypot((i+.5-cx)/2,(j+.5-7.4)/2.4);if(d<1)S(i,j,'#e6d2c4')}
 S(8,7,'#6fa8d8');S(10,7,'#6fa8d8');for(let i=7;i<12;i++){S(i,9,'#dcdce8');S(i,10,'#dcdce8')}S(7,9,'#bcbcd0');S(11,9,'#bcbcd0');
 for(const[i,j]of[[13,12],[14,13],[15,14]])S(i,j,'#bcbcd0');S(16,15,'#8a6020');for(let j=16;j<21;j++)for(let i=15;i<18;i++)S(i,j,(j===16||j===20||i===15||i===17)?'#c8901a':'#bff0ff');S(16,18,'#ffffff');
 for(let i=1;i<Wc-1;i++){if(Math.sin(i*1.7)>-.2)S(i,28,'#e8eef8');if(Math.sin(i*2.3+1)>.3)S(i,29,'#e8eef8')}
 const p=3,mk=()=>{const c=document.createElement('canvas');c.width=Wc*p;c.height=Hc*p;return c},body=mk(),edge=mk(),g=body.getContext('2d'),ge=edge.getContext('2d');
 for(let j=0;j<Hc;j++)for(let i=0;i<Wc;i++){if(cl[j][i])continue;const nb4=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>cl[j+b]&&cl[j+b][i+a]&&cl[j+b][i+a]!=='#e8eef8');if(nb4){g.fillStyle='#2a2a38';g.fillRect(i*p,j*p,p,p);ge.fillStyle='#e8f4ff';ge.fillRect(i*p,j*p,p,p)}}
 for(let j=0;j<Hc;j++)for(let i=0;i<Wc;i++)if(cl[j][i]){g.fillStyle=cl[j][i];g.fillRect(i*p,j*p,p,p)}
 BRUMEC={body,edge,w:Wc*p,h:Hc*p};return BRUMEC}
function drawBrumeFig(x,y,s,t,rev,outl){const C=brumeCvs(),w=C.w*s,h=C.h*s,bob=Math.round(Math.sin(t*1.6)*2),x0=Math.round(x-w/2),y0=Math.round(y-h+bob);ctx.save();ctx.imageSmoothingEnabled=false;
 if(outl>0){ctx.globalAlpha=outl;ctx.drawImage(C.edge,x0,y0,w,h)}
 if(rev>0){const ch=Math.ceil(C.h*rev/3)*3;ctx.globalAlpha=1;ctx.drawImage(C.body,0,C.h-ch,C.w,ch,x0,y0+h-ch*s,w,ch*s)}
 if(rev>=1){const gl=ctx.createRadialGradient(x0+49*s,y0+54*s,1,x0+49*s,y0+54*s,22*s);gl.addColorStop(0,`rgba(191,240,255,${.35+.15*Math.sin(t*4)})`);gl.addColorStop(1,'rgba(191,240,255,0)');ctx.fillStyle=gl;ctx.fillRect(x0+27*s,y0+32*s,44*s,44*s)}
 ctx.restore()}
function drawBrumeWorld(t){const B=G.brume;if(!B||G.cur!==B.k)return;const u=(performance.now()-B.t0)/1000,p=3;
 if(u<1.4){for(let k=0;k<14;k++){const an=t*5+k*.45,rr=6+((k*7+u*40)%30),x=B.x+Math.cos(an)*rr,y=B.y-40+Math.sin(an)*rr*.6-u*10;ctx.globalAlpha=Math.min(1,u*2)*(k%2?.9:.6);ctx.fillStyle=k%3?'#e8f4ff':'#bff0ff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p,p)}ctx.globalAlpha=1}
 const outl=u<.8?0:u<1.6?(u-.8)/.8:u<BR_IN?1-(u-1.6)/(BR_IN-1.6)*.6:0,rev=u<1.6?0:Math.min(1,(u-1.6)/(BR_IN-1.6));
 ctx.fillStyle=`rgba(0,0,0,${.3*rev})`;ctx.beginPath();ctx.ellipse(B.x,B.y+2,20,6,0,0,7);ctx.fill();
 drawBrumeFig(B.x,B.y,1,t,rev,outl);
 if(rev>=1){for(let k=0;k<4;k++){const q=(t*.4+k*.25)%1;ctx.globalAlpha=(1-q)*.5;ctx.fillStyle='#e8eef8';ctx.fillRect(Math.round((B.x-24+k*14+Math.sin(t+k)*4)/p)*p,Math.round((B.y-q*26)/p)*p,p*2,p)}ctx.globalAlpha=1;
  if(dist(P.x,P.y,B.x,B.y)<120&&!G.brumeOpen){ctx.fillStyle='#e8f4ff';ctx.font=F(12,700);ctx.textAlign='center';ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.fillText('Dame Brume',B.x,B.y-98);ctx.globalAlpha=1}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawBrumeWorld(t)}catch(e){logErr('brumeD',e)}}}
/* ---- la fenêtre ---- */
const BW={x:80,y:104,w:800,h:500},BL=k=>{const nr=brumeRows().length,st=nr>7?44:nr>6?50:nr>5?60:72;return{x:BW.x+262,y:BW.y+(st<72?118:122)+k*st,w:BW.w-286,h:st-(st<60?5:6)}};
const BRUME_AID={petaix:['Bénédiction de l\'orage','Couche 3 : une créature et une attaque Électrik','#c8f6ff','#7af0ff','orage'],oumoark:['Bénédiction des braises','Couche 2 : une créature Feu à capturer','#ffd8a0','#ff8a2a','feu'],quazuix:['Bénédiction du givre','Couche 4 : une CT Glace à prix doux en boutique','#e8fbff','#9be7ff','glace']};
function brumeRows(){const rows=BRUME_LEG.map(l=>({type:'leg',key:l.k,id:l.id}));for(const k of['petaix','oumoark','quazuix'])if(bGet('bh:'+k)>0)rows.push({type:'aid',leg:k});return rows}
function openBrume(){const B=G.brume;G.mode='brume';G.brumeOpen={sel:0,line:brumeShut()?BRUME_L.shut:pickL(BRUME_L.hi),t0:performance.now()};for(const k in keys)keys[k]=false;mouse.down=false;try{uiSnd('open')}catch(_){}}
function closeBrume(){const T=G.brumeOpen;G.brumeOpen=null;if(G.brume)G.brume.lock=true;resumePlay();msg(`Dame Brume : « ${BRUME_L.bye} »`)}
function sayBrume(s){const T=G.brumeOpen;T.line=s;T.t0=performance.now()}
function brumeAct(){const T=G.brumeOpen;if(!T)return;const row=brumeRows()[T.sel];if(!row)return;
 if(row.type==='leg'){const key=row.key,cs=BRUME_C[key];
  if(!cs){sayBrume(BRUME_L.none);return}const n=bGet('bh:'+key),mx=brumeMax(key),w=bGet('win');
  if(n<mx&&bGet('bHintW')!==w+1&&!brumeShut()){bSet('bh:'+key,n+1);bSet('bHintW',w+1);sayBrume(cs[n]);try{jingle('level')}catch(_){}msg(`Nouvelle comptine sur ${sp(row.id).name} (onglet Indices de la fiche)`);return}
  if(n===0){sayBrume(brumeShut()?BRUME_L.shut:BRUME_L.rep);return}if(n>=mx){sayBrume(T.lastAll?cs[Math.floor(Math.random()*n)]:BRUME_L.all);T.lastAll=!T.lastAll;return}T.again=T.again===key?null:key;sayBrume(T.again?(brumeShut()?BRUME_L.shut:BRUME_L.again):cs[n-1]);return}/* en insistant, elle répète la comptine */
 if(row.type==='aid'){if(G.aid===row.leg){sayBrume(BRUME_L.got);return}if(bGet('bBuyW')===bGet('win')+1){sayBrume(BRUME_L.shut);return}const pr=brumePrice(row.leg);if(G.coins<pr){const m=pr-G.coins;sayBrume(BRUME_L.poor.replace('{n}',m).replace('{s}',m>1?'s':''));T.flash=performance.now();return}
  G.coins-=pr;G.aid=row.leg;bSet('bBuyW',bGet('win')+1);sayBrume(row.leg==='oumoark'?BRUME_L.buyO:row.leg==='quazuix'?BRUME_L.buyQ:BRUME_L.buy);try{jingle('capture')}catch(_){}burst(P.x,P.y,'#7af0ff',18,140);saveRun()}}
function brumeKey(e){const T=G.brumeOpen;if(!T)return;const c=e.code,n=brumeRows().length;
 if(c==='Escape'||c==='Backspace'||c==='KeyQ'||c==='KeyA'||c==='ArrowLeft'){closeBrume();return}
 if(c==='ArrowUp'||c==='KeyZ'||c==='KeyW'){T.sel=(T.sel-1+n)%n;try{uiSnd('move')}catch(_){}return}
 if(c==='ArrowDown'||c==='KeyS'){T.sel=(T.sel+1)%n;try{uiSnd('move')}catch(_){}return}
 if(c==='Enter'||c==='Space'||c==='NumpadEnter'){const lt=T.line.length,typed=(performance.now()-T.t0)*.05;if(typed<lt){T.t0=-1e9;return}brumeAct();return}
 const d=+(c.replace('Digit','').replace('Numpad',''));if(d>=1&&d<=n){T.sel=d-1;brumeAct()}}
function brumeClick(p){const T=G.brumeOpen;if(!T)return;if(!inR(p,BW)){closeBrume();return}const rows=brumeRows();for(let k=0;k<rows.length;k++)if(inR(p,BL(k))){T.sel=k;brumeAct();return}}
function brumeHover(p){const T=G.brumeOpen;if(!T)return;const rows=brumeRows();for(let k=0;k<rows.length;k++)if(inR(p,BL(k)))T.sel=k}
function drawLegIcon(id,x,y,s){const seen=!!Store.seen[id];ctx.save();if(!seen){try{ctx.filter='brightness(0) invert(.38)'}catch(_){}ctx.globalAlpha=.9}drawMon(ctx,sp(id),x,y+4,s,{still:true});ctx.restore()}
function drawBrume(){const T=G.brumeOpen;if(!T)return;const t=performance.now()/1000,acc='#b8c4da',rows=brumeRows();
 ctx.save();ctx.fillStyle='rgba(6,4,10,.6)';ctx.fillRect(0,0,W,H);ctx.restore();mPanel(BW.x,BW.y,BW.w,BW.h,null,acc);
 const px=BW.x+130,py=BW.y+150;portraitMedal(px,py,82,acc,()=>{drawBrumeFig(px,py+70,1.6,t,1,0)});
 goldTxt('Dame Brume',px,py+122,26,'center');ctx.save();ctx.font=FF(15,400);ctx.fillStyle='#c8d4ea';ctx.textAlign='center';ctx.fillText('la Diseuse de comptines',px,py+144);ctx.restore();
 {const shake=T.flash&&performance.now()-T.flash<400?Math.sin(performance.now()/25)*3:0;ctx.save();ctx.translate(shake,0);ctx.fillStyle='rgba(0,0,0,.45)';rr(px-62,py+168,124,34,10);ctx.fill();ctx.strokeStyle='rgba(201,138,43,.6)';ctx.lineWidth=1.2;rr(px-62,py+168,124,34,10);ctx.stroke();coin(px-30,py+184,10);goldTxt(`${G.coins}`,px+8,py+192,20,'left');ctx.restore()}
 {const bx=BW.x+262,by=BW.y+20,bw=BW.w-286,bh=90;ctx.save();roughPath(bx,by,bw,bh,10,77,1.2);ctx.fillStyle='#e6e2d6';ctx.fill();ctx.strokeStyle='#4a4a62';ctx.lineWidth=2;ctx.stroke();
  const n=Math.floor((performance.now()-T.t0)*.05),s=T.line.slice(0,n);ctx.font=FF(16,400);ctx.fillStyle='#2a2a3a';ctx.textAlign='left';let yy=by+28;for(const part of s.split(' / ')){let line='';for(const w of part.split(' ')){const tt=line?line+' '+w:w;if(ctx.measureText(tt).width>bw-36&&line){ctx.fillText(line,bx+18,yy);line=w;yy+=20}else line=tt}ctx.fillText(line,bx+18,yy);yy+=22}ctx.restore()}
 rows.forEach((row,k)=>{const c=BL(k),sel=k===T.sel,sm=c.h<50,y1=sm?19:28,y2=sm?35:49,fs=sm?16:19,ir=Math.min(25,c.h/2-2);drawPlate(c.x,c.y,c.w,c.h,sel,false,t,10,700+k*29);
  if(sel){ctx.save();ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.moveTo(c.x-12,c.y+c.h/2-7);ctx.lineTo(c.x-3,c.y+c.h/2);ctx.lineTo(c.x-12,c.y+c.h/2+7);ctx.closePath();ctx.fill();ctx.restore()}
  ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,ir,0,7);ctx.fill();ctx.strokeStyle=row.type==='aid'?BRUME_AID[row.leg][3]:'#e08a2e';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(c.x+38,c.y+c.h/2,ir-1,0,7);ctx.clip();
  if(row.type==='leg')drawLegIcon(row.id,c.x+38,c.y+c.h/2+6,(sm?.5:.62)*SPR_K);else drawOrbPx(c.x+38,c.y+c.h/2,sm?1.2:1.6,t,1,BRUME_AID[row.leg][4]);ctx.restore();
  if(row.type==='leg'){const seen=!!Store.seen[row.id],key=row.key,n=bGet('bh:'+key),mx=brumeMax(key);goldTxt(seen?sp(row.id).name:'???',c.x+76,c.y+y1,fs,'left',seen?'#ffd8a0':'#c8bcd8');
   ctx.font=F(12.5);ctx.fillStyle='#c8bcd8';ctx.textAlign='left';ctx.fillText(BRUME_C[key]?`Comptines connues : ${n} / ${Math.max(mx,3)}`:'Garde encore ses secrets…',c.x+76,c.y+y2);
   const wait=BRUME_C[key]&&n<mx&&(brumeShut()||bGet('bHintW')===bGet('win')+1);ctx.font=FF(15);ctx.fillStyle=wait?'#8a7da0':sel?'#f2c14e':'#a898c0';ctx.textAlign='right';ctx.fillText(wait?'Après une victoire':'Écouter',c.x+c.w-18,c.y+c.h/2+5)}
  else{const pr=brumePrice(row.leg),own=G.aid===row.leg,shut=!own&&bGet('bBuyW')===bGet('win')+1,poor=!own&&G.coins<pr;goldTxt(BRUME_AID[row.leg][0],c.x+76,c.y+y1,fs,'left',BRUME_AID[row.leg][2]);ctx.font=F(12);ctx.fillStyle='#c8bcd8';ctx.textAlign='left';ctx.fillText(BRUME_AID[row.leg][1],c.x+76,c.y+y2);
   if(own){ctx.font=FF(16);ctx.fillStyle='#7ad15a';ctx.textAlign='right';ctx.fillText('Acquise',c.x+c.w-18,c.y+c.h/2+6)}else if(shut){ctx.font=FF(15);ctx.fillStyle='#8a7da0';ctx.textAlign='right';ctx.fillText('Après une victoire',c.x+c.w-18,c.y+c.h/2+5)}else{const s=`${pr}`;ctx.font=FF(20);const sw=ctx.measureText(s).width;coin(c.x+c.w-32-sw,c.y+c.h/2-2,9);goldTxt(s,c.x+c.w-18,c.y+c.h/2+6,20,'right',poor?'#ff8a8a':null)}}});
 ctx.save();ctx.font=F(12.5);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('↑ ↓ : choisir     Entrée / clic : écouter ou acheter     Échap : partir',BW.x+BW.w/2,BW.y+BW.h-12);ctx.restore()}
/* ---- l'aide de Pétaix ---- */
function aidElecSpecies(){const pool=DEX.filter(d=>!isMythe(d)&&hasT(d,'elec')&&EVO[d.id].stage===1&&['commun','peu'].includes(d.tier));return pick(pool.length?pool:DEX.filter(d=>!isMythe(d)&&hasT(d,'elec'))).id}
{const o=clearRoom;clearRoom=function(r){if(G.team&&G.aid==='petaix'&&G.floor===3&&!G.aidC&&r.type==='combat'&&!r.cleared&&!r.wild&&R()===r){G.aidC=true;spawnWild(r,aidElecSpecies());r.wild.x=CX;r.wild.y=CY;burst(CX,CY,'#ffd23f',22,160);msg('La bénédiction de l\'orage : une créature Électrik surgit !');if(G.mode==='play')openEncounter(r,'wild');saveRun();return}o(r)}}
{const o=initRoom;initRoom=function(r){o(r);if(r.type!=='shop'||G.aid!=='petaix'||G.floor!==3||skyOn())return;const ids=AB.elec.map((a,i)=>'elec:'+i).filter(id=>!(typeof lockedId==='function'&&lockedId(id)));if(!ids.length)return;const it=r.items.find(i=>i.row===2);if(it){it.k='ct';it.id=pick(ids);delete it.v;it.p=14+2*G.floor;it.aid=true}}}
/* ---- onglet « Indices » de la fiche ---- */
{const o=openMenu;openMenu=function(){const has=MTABS.some(t=>t[0]==='indices'),want=brumeUnlocked()||BRUME_LEG.some(l=>bGet('bh:'+l.k)>0);if(want&&!has)MTABS.push(['indices','Indices']);if(!want&&has)MTABS.splice(MTABS.findIndex(t=>t[0]==='indices'),1);o()}}
{const o=drawMenu;drawMenu=function(){if(G.menuTab!=='indices'){o();return}const t=performance.now()/1000;ficheBg(t);ficheTabs(G.team[G.menuSel]);drawIndices(t);ctx.fillStyle='#6d6380';ctx.font=F(13);ctx.textAlign='center';ctx.fillText('F / Échap : fermer   ·   Tab : onglet suivant   ·   jeu en pause',SCX,H-10)}}
function drawIndices(t){const x0=40,y0=66,w=W-80,rh=128;BRUME_LEG.forEach((l,i)=>{const y=y0+i*(rh+8),seen=!!Store.seen[l.id],n=bGet('bh:'+l.k),cs=BRUME_C[l.k]||[];mPanel(x0,y,w,rh,null,'#e08a2e');
  ctx.save();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(x0+64,y+rh/2,46,0,7);ctx.fill();ctx.strokeStyle='#e08a2e';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x0+64,y+rh/2,45,0,7);ctx.clip();drawLegIcon(l.id,x0+64,y+rh/2+14,1.05*SPR_K);ctx.restore();
  goldTxt(seen?sp(l.id).name:'???',x0+128,y+30,20,'left',seen?'#ffd8a0':'#c8bcd8');ctx.font=F(12);ctx.fillStyle='#a898c0';ctx.textAlign='left';ctx.fillText(cs.length?`${n} comptine${n>1?'s':''} sur ${Math.max(3,brumeMax(l.k))}`:'Dame Brume n\'en parle pas encore',x0+128,y+48);
  if(!n){ctx.font=FF(14,400);ctx.fillStyle='#6d6380';ctx.fillText(cs.length?'Rapporte une victoire à Dame Brume pour entendre sa première comptine.':'…',x0+128,y+80);return}
  ctx.font=FF(13.5,400);let yy=y+66;for(let k=0;k<n&&k<cs.length;k++){const [a,b]=cs[k].split(' / ');ctx.fillStyle=k===3?'#ffe2a0':'#e6e2d6';ctx.fillText(`${k+1}. ${a}`,x0+128+(k%2)*((w-150)/2),yy+Math.floor(k/2)*0);ctx.fillStyle=k===3?'#d8c080':'#b8b4c8';ctx.fillText(`    ${b}`,x0+128+(k%2)*((w-150)/2),yy+16);if(k%2===1)yy+=34}})}
/* ---- mode test : colonne « Légendaires » ---- */
function tstSky(){G.test=true;G.leg={k:'petaix',st:'ciel',inSky:true};G.floor=5;G.mode='play';G.legF=null;nextFloor();act().orb='orage'}
function tstTornado(){G.test=true;G.leg=null;G.floor=4;G.mode='play';nextFloor();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='boss'),r=G.rooms[k];
 r.init=true;r.enemies=[];r.pick=[];r.items=[];genGrid(r,'empty');r.boss={ph:'done',started:true,name:''};r.cleared=true;r.visited=true;enter(k,[0,1]);openStairs(r,k);
 G.leg={k:'petaix',st:'orbe'};act().orb='orage';const now=performance.now(),[x,y]=torSpot(r);Object.assign(G.leg,{st:'tornade',tk:k,tx:x,ty:y,t0:now+900});G.legFx={k:'plafond',t0:now+900,x,y};msg('Test : boss de la couche 5 vaincu avec l\'orbe')}
const TST_LEG=[
 ['Orbe d\'orage',()=>{G.tstLeg='orbe';tstSay('L\'orbe arrive en fermant ce menu')}],
 ['Tornade (couche 5)',()=>{G.tstLeg='tornade';tstSay('La tornade se forme en fermant ce menu')}],
 ['Couche de l\'orage',()=>{G.tstLeg='ciel';tstSay('Envol vers la couche de l\'orage en fermant')}],
 ['Combat contre Pétaix',()=>{G.tstLeg='petaix';tstSay('Pétaix arrive en fermant ce menu')}],
 ['Dame Brume ici',()=>{G.tstLeg='brume';tstSay('Dame Brume apparaît en fermant ce menu')}],
 ['Brume débloquée : ',()=>{const on=brumeUnlocked();for(const id of BRUME_START)BRUME_TEST['win:'+id]=on?0:1;tstSay(on?'Dame Brume verrouillée (test)':'Dame Brume débloquée (test)')},()=>brumeUnlocked()?'OUI':'non'],
 ['Simuler une victoire',()=>{BRUME_TEST.win=(BRUME_TEST.win||0)+1;tstSay('Victoire simulée : nouvelle comptine et aide possibles')}]];
TST_ACTS.push(['Pétaix et Brume',TST_LEG]);
{const o=closeTest;closeTest=function(){const L=G.tstLeg;G.tstLeg=null;o();if(!L)return;const now=performance.now();
 if(L==='orbe'){G.leg={k:'petaix',st:'orbe'};act().orb='orage';G.legFx={k:'pose',t0:now,x:clamp(P.x,IX0+40,IX1-40),y:Math.max(IY0+30,P.y-150),i:G.act};msg('Un orage gronde au loin…')}
 else if(L==='tornade')tstTornado();
 else if(L==='ciel'){tstSky();msg(`${LEGQ.petaix.sky} : le vent souffle par rafales…`)}
 else if(L==='petaix'){if(!skyOn())tstSky();const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='legende');G.rooms[k].cleared=false;G.legF=null;enter(k,[1,0])}
 else if(L==='brume'){G.brume={k:G.cur,x:clamp(P.x+(P.x<CX?130:-130),IX0+40,IX1-40),y:clamp(P.y,IY0+80,IY1-20),t0:now,greet:false};atkSnd('rise')}
 saveRun()}}
