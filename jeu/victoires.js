/* Capture Donjon — jeu/victoires.js */
/* ================= succès de victoire =================
   Carnet des types, façons de gagner, bestiaire complet, deux succès par starter (Aguerrie et solo), pouvoirs irisés,
   starters chromatiques, partie de légende. Suivi par partie dans G.defi (defis.js) : evo, buy, tir, door ; une partie
   commencée avant ce suivi (v3 absent) ne valide pas les défis « sans ». */
const evoRootId=id=>EVO[id]?EVO[id].root:id;
/* ---- Carnet des types : 17 cases (tous les types sauf Ténèbres, qui n'a aucune créature) ---- */
const TYC=TK.filter(t=>t!=='tenebres'),CLANS={clan1:1,clan5:5,clan14:17};
const clanN=()=>TYC.filter(t=>(Store.stat||{})['cl:'+t]).length;
const teamTypes=ids=>new Set(ids.flatMap(i=>[sp(i).type,sp(i).type2].filter(Boolean)));
const commonTypes=ids=>TK.filter(t=>ids.length&&ids.every(i=>hasT(sp(i),t)));
/* toute l'équipe (2 créatures ou plus) partage un type */
const clanOn=()=>!!(G.team&&G.team.length>1&&commonTypes(G.team.map(m=>m.id)).length);
/* ---- starters : 10 de base, le caméléon, et les légendaires capturés en « partie de légende » ---- */
const ST_ALL=[...STARTERS],ST10=ST_ALL.filter(i=>i!==CHAM),ST_LEG=[145,150,144,146];
const HARD_U={1:['ct',CTS.ronces],4:['ct',CTS.mur],7:['tir',TIRS_ST.bulle],133:['tir',TIRS_ST.change],74:['ct',CTS.carap],92:['ct',CTS.posses],25:['tir',TIRS_ST.relais],66:['ct',CTS.contre],124:['tir',TIRS_ST.verglas],147:['tir',TIRS_ST.dragon],158:['tir',TIRS_ST.cam]};
[{id:'clan1',n:'Esprit de clan',d:'Vaincre le boss final avec 4 créatures d\'un même type',u:{k:'bre',id:'foulard'}},
 {id:'clan5',n:'Maître des clans',d:'Remplir 5 cases du Carnet des types',u:{k:'rel',id:'totem'}},
 {id:'clan14',n:'Carnet complet',d:'Remplir les 17 cases du Carnet des types',u:{k:'starter',id:CHAM},cat:'perso'},
 {id:'coul8',n:'Toutes les couleurs',d:'Vaincre le boss final avec une équipe qui réunit 8 types',u:{k:'bre',id:'ruban'}},
 {id:'petits',n:'Petits mais costauds',d:'Vaincre le boss final sans aucune évolution pendant la partie',u:{k:'bre',id:'caillou'}},
 {id:'trois',n:'Les trois amis',d:'Vaincre le boss final avec les familles de Feuillon, Braisou et Goutto',u:{k:'ct',id:CTS.triade}},
 {id:'fer',n:'Main de fer',d:'Vaincre le boss final sans aucun tir modifié',u:{k:'rel',id:'gant'}},
 {id:'poches',n:'Poches vides',d:'Vaincre le boss final sans rien acheter',u:{k:'bre',id:'bon'}},
 {id:'chrono',n:'Contre-la-montre',d:'Vaincre le boss final en moins de 45 minutes de jeu',u:{k:'bre',id:'sandales'}},
 {id:'tous10',n:'Tous champions',d:'Gagner une partie avec chacun des 10 premiers personnages',u:{k:'mode',id:'legende'}},
 {id:'dex151',n:'Maître du bestiaire',d:'Capturer les 151 premières créatures',u:{k:'perm',id:'shiny'},cat:'donjon'}].forEach(a=>ACH.push({cat:'vict',...a}));
for(const id of ST_ALL){const n=BASE[id-1].name;ACH.push({id:'a_'+id,n:`${n} l'intrépide`,d:'Aguerrie : le garder jusqu\'au bout',u:{k:HARD_U[id][0],id:HARD_U[id][1]},cat:'start'},{id:'s_'+id,n:`${n}, seul en scène`,d:'Aguerrie : seul, sans capture',u:{k:'chro',id},cat:'start'})}
/* pouvoirs irisés : seconde récompense des légendaires chromatiques */
const IRACH={petaixch:['petaix',145],oumch:['oumoark',146],quach:['quazuix',144],lupch:['lupior',150],crooch:['croo',151]};
for(const k in IRACH){const a=ACH.find(x=>x.id===k);if(a)a.u2={k:'ct',id:IRIS[IRACH[k][0]]}}
UNLOCK['starter:'+CHAM]='clan14';for(const a of ACH)for(const u of[a.u,a.u2])if(u)UNLOCK[u.k+':'+u.id]=a.id;
/* ---- libellés des récompenses spéciales ---- */
function winName(u){return u.k==='perm'&&u.id==='nuit'?'Pacte de la nuit':u.k==='perm'?'Chromatiques ×2':u.k==='mode'?'Partie de légende':`Chromatique : ${sp(u.id).name}`}
function winInfo(u){return u.k==='perm'&&u.id==='nuit'?{t:'Pacte de la nuit',d:'Sur la route 2, une vague bonus sur deux propose une créature rare (au lieu d\'une sur quatre), pour toujours, sur cette sauvegarde.'}:u.k==='perm'?{t:'Pluie d\'étoiles',d:'Les créatures chromatiques sont deux fois plus fréquentes, pour toujours, sur cette sauvegarde.'}:u.k==='mode'?{t:'Partie de légende',d:'Les légendaires que tu as capturés s\'ajoutent à l\'écran de choix : commence une partie avec l\'un d\'eux, pour le plaisir (elle ne débloque aucun succès).'}:{t:`${sp(u.id).name} chromatique`,d:'Bouton ✦ sur l\'écran de choix : commence avec sa version chromatique et son bonus, ou garde la normale. C\'est le seul moyen de l\'obtenir.'}}
function winIcon(u,x,y){if(u.k==='chro')drawMon(ctx,sp(u.id),x,y+14,.8*SPR_K,{still:true,sh:true});else if(u.k==='mode')drawMon(ctx,sp(145),x,y+14,.7*SPR_K,{still:true});else achvMap('star',x,y,36)}
/* ---- breloques ---- */
BRE.foulard=['Foulard de clan','+10 % de dégâts quand toute l\'équipe (2 créatures ou plus) partage un type',{clan:1},'#e0524a'];
BRE.ruban=['Ruban multicolore','+3 % de dégâts par type différent dans l\'équipe',{rainb:1},'#ff9ad5'];
BRE.caillou=['Caillou têtu','+20 % de dégâts et 10 % d\'esquive pour une créature qui peut encore évoluer',{stub:1},'#a89878'];
BRE.bon=['Bon d\'achat','Dans le sac ou tenu : ton premier achat de chaque couche est à moitié prix',{disc:1},'#4fc28a'];
BRE.sandales=['Sandales du vent','+15 % de vitesse de déplacement',{spd:1.15},'#9be7ff'];
{const o=PS;PS=function(m){m=m||act();const p=o(m);if(!m||!G.team)return p;if(m.held==='foulard'&&clanOn())p.dmg*=1.1;else if(m.held==='ruban')p.dmg*=1+.03*teamTypes(G.team.map(x=>x.id)).size;else if(m.held==='caillou'&&evoLevel(m.id)!=null){p.dmg*=1.2;p.dodge+=.1}return p}}
const bonOn=()=>!!G.team&&G.bonF!==G.floor&&ownedCharms().includes('bon');
{const R={foulard:['.rr...rr.','.rrrrrrr.','..rrrrr..','..rrwrr..','...rrr...','..rr.rr..','..r...r..','.rr...r..'],ruban:['rr.....bb','ryr...bvb','.ryy.vvb.','..ygygv..','...ggg...','..gy.vg..','.gy...vg.','.y.....v.'],caillou:['...kkk...','..kaaak..','.kaaccak.','kaaeaeack','kaaeaeack','kaccccack','.kkaaakk.','..kkkkk..'],bon:['ggggggggg','gwwwgwwwg','gwgggggwg','g.g%.%g.g','gwgggggwg','gwwwgwwwg','ggggggggg'],sandales:['.......ww','.s....www','.ss..www.','.sss.ww..','.sssssss.','sbsbsbsss','ddddddddd']},C={r:'#e0524a',w:'#ffffff',y:'#f2c14e',g:'#4fc28a',b:'#4fa3ff',v:'#b98cff',k:'#4a4034',a:'#a89878',c:'#d8c8a4',e:'#1a1410',s:'#c98a4a',d:'#6a4320','%':'#f2c14e','.':null};
 const o=charmIcon;charmIcon=function(k,r){const M=R[k];if(!M)return o(k,r);const h=M.length,w=M[0].length,u=r*2/9;ctx.save();const at=(i,j)=>M[j]&&M[j][i]&&M[j][i]!=='.';for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const x=(i-w/2)*u,y=(j-h/2)*u;if(at(i,j))ctx.fillStyle=C[M[j][i]];else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1))ctx.fillStyle='#120c18';else continue;ctx.fillRect(x,y,u+.3,u+.3)}ctx.restore()}}
/* ---- suivi de la partie ---- */
{const o=finishEvo;finishEvo=function(c){const m=G.evo&&G.evo.m,i=m&&m.id;o(c);if(m&&m.id!==i&&G.defi)G.defi.evo=true}}
{const o=buy;buy=function(r,it){const d=it.dead,b=bonOn();o(r,it);if(!d&&it.dead){if(G.defi)G.defi.buy=true;if(b)G.bonF=G.floor}}}
{const o=brumeAct;brumeAct=function(){const a=G.aid;o();if(G.aid&&G.aid!==a&&G.defi)G.defi.buy=true}}
{const o=startFinal;startFinal=function(r){if(G.defi)G.defi.door=G.team.map(m=>m.id);o(r)}}
const defiTir=()=>{if(G.defi&&G.team&&G.team.some(m=>m.pas.some(isTir)))G.defi.tir=true};
{const o=newGame;newGame=function(id,snap){const sh=!snap&&stShiny(id);o(id,snap);const m=G.team[0];if(!snap&&m){m.st0=true;if(sh){m.shiny=true;m.chroma=rollChroma();setTimeout(()=>{if(G.team&&G.team[0]===m)msg(`✦ ${CHROMA[m.chroma].n} : ${CHROMA[m.chroma].d}`)},2200)}const L=ST_LEG.indexOf(id);if(L>=0){m.ab=[[SIG_PETAIX,SIG_LUP,SIG_QUA,SIG_OUM][L]];setTimeout(()=>{if(G.team&&funRun())msg('Partie de légende : pour le plaisir, aucun succès ne se débloque')},2600)}}else if(snap){G.team.forEach((x,i)=>{if(snap.team[i]&&snap.team[i].st0)x.st0=true});G.bonF=snap.bonF||0}saveRun()}}
{const o=saveRun;saveRun=function(){defiTir();o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.team.forEach((t,i)=>{if(G.team[i]&&G.team[i].st0)t.st0=true});if(G.bonF)s.bonF=G.bonF;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(!r||!x||!Array.isArray(x.team))return r;r.team.forEach((t,i)=>{if(x.team[i]&&x.team[i].st0)t.st0=true});r.bonF=Math.round(+x.bonF)||0;return r}}
/* le starter d'origine (parties d'avant : même famille que la créature de départ) */
const isSt0=m=>!!m&&(m.st0||(!G.team.some(x=>x.st0)&&evoRootId(m.id)===evoRootId(G.startId||0)));
/* ---- victoire ---- */
function defiWin(){const D=G.defi||{},ids=G.team.map(m=>m.id),door=D.door&&D.door.length?D.door:ids,both=f=>f(ids)&&f(door),id0=G.startId;if(G.test||funRun())return;defiTir();
 for(const t of TYC)if(both(L=>L.length===4&&L.every(i=>hasT(sp(i),t))))Store.stat['cl:'+t]=1;
 for(const k in CLANS)if(clanN()>=CLANS[k])ach(k);
 if(both(L=>teamTypes(L).size>=8))ach('coul8');if(both(L=>[1,4,7].every(r=>L.some(i=>evoRootId(i)===r))))ach('trois');
 if(D.v3&&!D.old){if(!D.evo)ach('petits');if(!D.tir)ach('fer');if(!D.buy)ach('poches')}
 if((G.time||0)<2700)ach('chrono');if(ST10.every(i=>i===id0||Store.stat['win:'+i]>0))ach('tous10');
 if(G.diff==='hard'&&id0){if(G.team.some(isSt0))ach('a_'+id0);if(G.solo&&soloHolds()){ach('s_'+id0);if(ACH.some(a=>a.id==='s_'+id0)&&!Store.shiny[id0]){Store.shiny[id0]=true;try{updateCard(id0)}catch(_){}}}}
 Store.saveProgress()}
/* ---- chromatiques des starters : seulement par le succès solo ---- */
const ST_FAM=new Set(ST_ALL),shBlock=id=>ST_FAM.has(evoRootId(id));
{const o=spawnWild;spawnWild=function(...a){const r=o.apply(this,a),q=a[0];if(q&&q.wild&&shBlock(q.wild.id))q.wild.sh=false;return r}}
{const o=genFloor;genFloor=function(...a){const x=o.apply(this,a);for(const r of Object.values(G.rooms||{}))if(r.wsh&&r.wid&&shBlock(r.wid))r.wsh=false;return x}}
{const o=enter;enter=function(k,d){const r=G.rooms&&G.rooms[k];if(r&&r.wsh&&r.wid&&shBlock(r.wid))r.wsh=false;o(k,d)}}
{const o=barnRoll;barnRoll=function(){return o().map(b=>b&&shBlock(b.id)?{...b,sh:false}:b)}}
{const o=finishCap;finishCap=function(r){const w=r.wild,q=w&&{id:w.id,sh:w.sh};if(w&&w.sh&&shBlock(w.id))w.sh=false;o(r);
 /* un légendaire chromatique connaît ses deux pouvoirs */
 if(q&&q.sh&&G.team)for(const k in IRACH)if(IRACH[k][1]===q.id){const m=[...G.team,G.pending].filter(Boolean).reverse().find(x=>x.id===q.id&&x.shiny),I=IRIS[IRACH[k][0]];if(m&&!m.ab.includes(I)){m.ab=[m.ab[0],I].filter(Boolean);m.cds=[0,0];saveRun()}}}}
/* choix de la version chromatique, gardé d'une partie à l'autre */
const TSH=(()=>{try{return JSON.parse(localStorage.getItem('cd.tsh')||'{}')||{}}catch(e){return{}}})(),shWon=id=>!!(Store.ach||{})['s_'+id],stShiny=id=>shWon(id)&&!!TSH[id];
function tToggle(){const id=STARTERS[tSel];if(!shWon(id)){uiSnd('back');return}TSH[id]=!TSH[id];try{localStorage.setItem('cd.tsh',JSON.stringify(TSH))}catch(_){}uiSnd('ok')}
/* ---- partie de légende : les légendaires capturés rejoignent l'écran de choix ----
   Pour le plaisir : aucun succès, aucun compteur de succès, aucune victoire comptée. Les captures vont au bestiaire. */
function funRun(){return!!(G&&G.team&&ST_LEG.includes(G.startId))}
{const o=finalWin;finalWin=function(r,t){const b=Store.stat.best,f=funRun();o(r,t);if(f){if(b)Store.stat.best=b;else delete Store.stat.best;Store.saveProgress()}}}
function stSync(){const L=[...ST_ALL,...((Store.ach||{}).tous10?ST_LEG.filter(i=>Store.caught[i]):[])];if(L.join()!==STARTERS.join()){STARTERS.splice(0,STARTERS.length,...L);TMAX=null}if(tSel>=STARTERS.length)tSel=0}
/* ---- écran de choix : ✦ et couronnes ---- */
const TSHB={x:372,y:136,w:44,h:34};
{const o=drawTitle;drawTitle=function(){stSync();const id=STARTERS[tSel],s=stShiny(id),q=drawMon;/* la version choisie s'affiche */if(s)drawMon=function(g,d,x,y,z,k){return q(g,d,x,y,z,d.id===id?{...k,sh:true}:k)};try{o()}finally{drawMon=q}
 if(ST_LEG.includes(id)){ctx.save();ctx.textAlign='center';ctx.font=F(13,700);ctx.fillStyle='#e08a2e';ctx.fillText('Partie pour le plaisir : aucun succès',285,468);ctx.restore()}
 if(stLocked(tSel)||!ST_ALL.includes(id))return;const t=performance.now()/1000,b=TSHB,w=shWon(id),hv=inR(mouse,b);ctx.save();woodBtn(b.x,b.y,b.w,b.h,(s||hv)&&w,!w,t,8,655);ctx.font=F(20,700);ctx.textAlign='center';ctx.fillStyle=!w?'#5a4d70':s?'#ffe066':'#d8c8a8';ctx.fillText('✦',b.x+b.w/2,b.y+24);
 ctx.font=F(12,600);ctx.fillStyle=w?'#d8cde8':'#8a7da0';if(hv){const m=w?(s?'Chromatique (C : normal)':'Normal (C : chromatique)'):'Gagne en Aguerrie avec lui seul';ctx.textAlign='right';const tw=ctx.measureText(m).width;ctx.fillStyle='rgba(12,9,18,.92)';ctx.fillRect(b.x+b.w-tw-10,b.y-24,tw+14,20);ctx.fillStyle='#e8def5';ctx.fillText(m,b.x+b.w-3,b.y-10)}
 /* ses deux succès */
 [['a_','crown'],['s_','star']].forEach(([k,m],i)=>{const ok=!!Store.ach[k+id],x=152+i*34,y=152;ctx.save();if(!ok){ctx.globalAlpha=.28;try{ctx.filter='grayscale(1)'}catch(_){}}achvMap(m,x,y,28);ctx.restore()});ctx.restore()}}
{const o=titleKey;titleKey=function(e,n){if(e.code==='KeyC'){tToggle();return}o(e,n)}}
{const o=titleClick;titleClick=function(p){if(!stLocked(tSel)&&ST_ALL.includes(STARTERS[tSel])&&inR(p,TSHB)){tToggle();return}o(p)}}
/* ---- prévenir avant de perdre le starter en Aguerrie ---- */
function st0Warn(m,what){if(G.diff!=='hard'||G.test||!isSt0(m)||(Store.ach['a_'+G.startId]&&Store.ach['s_'+G.startId])||!ACH.some(a=>a.id==='a_'+G.startId))return false;const now=performance.now();if(G.st0W&&G.st0W.m===m&&now-G.st0W.t<7000)return false;G.st0W={m,t:now,s:`${sp(m.id).name} est ta créature de départ : sans elle, plus de succès Aguerrie. Recommence pour ${what}.`};try{uiSnd('back')}catch(_){}return true}
{const o=release;release=function(i){const m=[...G.team,G.pending][i];if(m&&st0Warn(m,'la relâcher'))return;o(i)}}
{const o=barnTrade;barnTrade=function(i,b){if(st0Warn(G.team[i],'l\'échanger'))return;o(i,b)}}
{const o=barnRelease;barnRelease=function(i){if(st0Warn(G.team[i],'la relâcher'))return;o(i)}}
{const o=fuse;fuse=function(r,i,j){const m=[G.team[i],G.team[j]].find(x=>isSt0(x));if(m&&st0Warn(m,'la fusionner'))return null;return o(r,i,j)}}
{const o=draw;draw=function(){o();const q=G&&G.st0W;if(!q||performance.now()-q.t>7000||!['release','barn','fusion','play','trade'].includes(G.mode)&&!G.barnT)return;ctx.save();ctx.font=F(14,700);const w=ctx.measureText(q.s).width+40;pxFramed(SCX-w/2,H-64,w,40,{fill:'#2a1712',ring:['#ffb070','#ff5040','#7a2018']});ctx.fillStyle='#ffe0d0';ctx.textAlign='center';ctx.fillText(q.s,SCX,H-39);ctx.restore()}}
/* ---- sauvegarde ---- */
{const o=achSlotLoad;achSlotLoad=function(v,slot){o(v,slot);for(const n of[1,2,3]){const s=v&&v.stat&&v.stat[n];if(s)for(const t of TYC)if(s['cl:'+t])Store.statSlots[n]['cl:'+t]=1;if(dexNb(Store.slots[n]||{})>=151)Store.achSlots[n].dex151=true}}}
/* ---- progression, conseils, dessins ---- */
{const o=achProg;achProg=function(id){const S=Store.stat||{};if(CLANS[id])return`Types : ${Math.min(clanN(),CLANS[id])} / ${CLANS[id]}`;if(id==='dex151')return`Espèces : ${dexNb(Store.caught)} / 151`;if(id==='tous10')return`Personnages : ${ST10.filter(i=>S['win:'+i]>0).length} / 10`;return o(id)}}
Object.assign(ACH_TIP,{clan1:'Plusieurs fois la même créature, ça marche. Un double type compte pour ses deux types. L\'équipe est vérifiée devant la grande porte et à la victoire.',clan5:'Chaque victoire avec quatre créatures d\'un même type allume sa case, pour toujours.',clan14:'Ténèbres n\'est pas dans le carnet : aucune créature n\'a ce type. Pour les types rares, capture plusieurs fois la même.',
 coul8:'Quatre créatures à double type bien choisies suffisent.',petits:'Pendant l\'animation d\'évolution, appuie sur Échap pour l\'arrêter. Une créature capturée déjà évoluée ne pose pas de problème.',trois:'Les évolutions comptent. La quatrième place est libre.',fer:'Refuse les tirs modifiés en montant de niveau et laisse ceux du sac de côté.',poches:'Ni boutique, ni bénédiction de Dame Brume. Les échanges de Barnabé sont permis.',chrono:'Le temps de jeu s\'arrête dans les menus. Il est affiché à l\'écran de fin.',tous10:'La difficulté ne compte pas.',dex151:'Les quatre légendaires et le fabuleux font partie des 151.'});
for(const id of ST_ALL){const n=BASE[id-1].name;ACH_TIP['a_'+id]='Bats le boss final en Aguerrie avec ta créature de départ encore dans l\'équipe. Elle peut évoluer ou être K.O. à la fin. Une autre de la même espèce ne compte pas.';ACH_TIP['s_'+id]='Comme « Seuls contre tous », en Aguerrie : ni capture, ni échange, ni œuf, ni prisonnier. Son chromatique ne se croise nulle part ailleurs.';
 ACHV_ART['a_'+id]=(x,y)=>{drawMon(ctx,sp(id),x,y+22,1.25*SPR_K,{still:true,noShadow:true});achvMap('crown',x,y-38,30)};ACHV_ART['s_'+id]=(x,y)=>{drawMon(ctx,sp(id),x,y+22,1.25*SPR_K,{still:true,noShadow:true,sh:true});achvMap('star',x+34,y-32,26)}}
const vTypes=(x,y,L,R0,s)=>L.forEach((t,i)=>{const a=-1.57+i/L.length*6.283;typeDot(t,x+Math.cos(a)*R0,y+Math.sin(a)*R0,s,true)});
function typeDot(t,x,y,s,on){ctx.save();ctx.translate(x,y);ctx.fillStyle='#120c18';ctx.beginPath();ctx.arc(0,0,s+2,0,7);ctx.fill();ctx.fillStyle=on?TD[t].c:'#2c2438';ctx.beginPath();ctx.arc(0,0,s,0,7);ctx.fill();typeSym(ctx,t,s*.62,on?'#ffffff':'#4a4058');ctx.restore()}
Object.assign(ACHV_ART,{clan1:(x,y)=>vTypes(x,y,['feu','feu','feu','feu'],27,17),clan5:(x,y)=>vTypes(x,y,['feu','eau','plante','elec','psy'],32,14),clan14:(x,y)=>{vTypes(x,y,TYC,42,8);drawMon(ctx,sp(CHAM),x,y+20,1.05*SPR_K,{still:true,noShadow:true})},coul8:(x,y)=>vTypes(x,y,['feu','elec','plante','glace','eau','psy','fee','combat'],35,12),
 petits:(x,y)=>{drawMon(ctx,sp(25),x,y+22,1.4*SPR_K,{still:true,noShadow:true});achvMap('shield',x+32,y+26,28)},trois:(x,y)=>[[1,-30,14],[7,30,14],[4,0,-8]].forEach(([i,a,b])=>drawMon(ctx,sp(i),x+a,y+b+14,.85*SPR_K,{still:true,noShadow:true})),fer:(x,y)=>relIcon('gant',x,y,5),poches:(x,y)=>{coin(x,y,26);ctx.strokeStyle='#ff5040';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-34,y+34);ctx.lineTo(x+34,y-34);ctx.stroke()},
 chrono:(x,y,t)=>{tnDisc(x,y,40,'#c98a2b');tnDisc(x,y,33,'#fff4d6');for(let i=0;i<12;i++){const a=i*.5236;ctx.fillStyle='#4a3018';ctx.fillRect(Math.round(x+Math.cos(a)*27)-2,Math.round(y+Math.sin(a)*27)-2,4,4)}ctx.strokeStyle='#4a3018';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x,y);ctx.lineTo(x+Math.cos(t)*18,y+Math.sin(t)*18);ctx.stroke()},
 tous10:(x,y)=>{achvMap('crown',x,y-6,62);goldTxt('10',x,y+42,22,'center')},dex151:(x,y)=>{achvMap('book',x,y,84);goldTxt('151',x,y+44,15,'center')}});
/* ---- le carnet : 17 cases, sur deux rangées ---- */
function drawCarnet(x,y,w,small){const s=small?11:16,c=9,gx=w/c,gy=small?30:55;TYC.forEach((t,i)=>{const px=x+gx*(i%c+.5),py=y+gy*(Math.floor(i/c)+.5),on=!!(Store.stat||{})['cl:'+t];typeDot(t,px,py,s,on);if(!small){ctx.textAlign='center';ctx.font=F(11,600);ctx.fillStyle=on?'#ffe9a0':'#6d6380';ctx.fillText(TD[t].n,px,py+s+14)}})}
{const o=drawAchScreen;drawAchScreen=function(){o();if(G.achZoom!=null||(G.achTab||0)!==2)return;const x=40,y=399,w=W-80,h=149;mPanel(x,y,w,h,null,'#f2c14e');goldTxt(`Carnet des types · ${clanN()} / ${TYC.length}`,x+20,y+25,17,'left');ctx.font=F(12);ctx.fillStyle='#b3a6c6';ctx.textAlign='right';ctx.fillText('gagner avec 4 créatures d\'un même type allume sa case',x+w-20,y+24);drawCarnet(x+10,y+29,w-20,false)}}
/* ---- mode test : onglet « Nouveaux » ---- */
const TST_NEW=[['CT des starters',Object.values(CTS).map(id=>[abGet(id).n,()=>tstAb(id)])],['Pouvoirs irisés',[...Object.values(IRIS).map(id=>[abGet(id).n,()=>tstAb(id)]),['Jouer Bigarou',()=>{const m=act(),n=makeMon(CHAM,m.lvl);n.fx=P.x;n.fy=P.y;G.team[G.act]=n;tstSay('Il change de type à chaque couche')}]]],['Tirs des starters',Object.values(TIRS_ST).map(id=>[pasGet(id).n,()=>{const m=act();if(m.pas.includes(id)){m.pas=m.pas.filter(x=>x!==id);tstSay(`${pasGet(id).n} : retiré`)}else{m.pas.push(id);tstSay(`${pasGet(id).n} : ajouté`)}}])]];
function tstAb(id){const m=act(),k=m.ab.includes(id)?m.ab.indexOf(id):m.ab.length<2?m.ab.length:(G.tstK=(G.tstK||0)^1);m.ab[k]=id;m.cds=[0,0];tstSay(`${abGet(id).n} est sur la touche ${k?'E':'A'}`)}
TST_TABS.push('Nouveaux');
{const o=tstCols;tstCols=function(){return tstTab===TST_TABS.indexOf('Nouveaux')?TST_NEW:o()}}
