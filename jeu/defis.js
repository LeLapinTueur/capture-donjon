/* Capture Donjon — jeu/defis.js */
/* ================= défis des succès, progression et rubriques =================
   Suivi par partie dans G.defi (sauvegardé) : secret = salles secrètes trouvées, clean = boss vaincus sans un coup,
   ko = une créature est tombée. old = partie commencée avant ce suivi : elle ne peut pas valider les défis « sans ».
   Records gardés dans Store.stat : bSec, bCln.
   ANCIENS SUCCÈS : les personnages et récompenses déjà gagnés avec les anciennes conditions restent acquis ; ils sont
   notés « x:<sorte>:<id> » à côté des succès, une seule fois par emplacement (repère « v2 »). */
const ACH_OLD={couche2:['starter:25'],couche5:['starter:74'],final:['starter:147'],finalhard:['tir:T:fee:1'],dex10:['starter:124'],champ10:['starter:66'],secret3:['starter:92'],legend:['bre:etoile']};
{const o=achSlotLoad;achSlotLoad=function(v,slot){o(v,slot);for(const n of[1,2,3]){const S=Store.achSlots[n],a=v&&v.ach&&v.ach[n],st=v&&v.stat&&v.stat[n];
  if(Array.isArray(a)){if(a.includes('v2')){for(const k of a)if(typeof k==='string'&&/^x:(starter|tir|bre|rel|ct):[\w:]{1,20}$/.test(k))S[k]=true}else for(const k of a)if(Object.prototype.hasOwnProperty.call(ACH_OLD,k))for(const r of ACH_OLD[k])S['x:'+r]=true}
  if(st)for(const k of['bSec','bCln'])if(Number.isInteger(st[k])&&st[k]>=0)Store.statSlots[n][k]=Math.min(st[k],99);
  /* ce qui est déjà réussi au vu du bestiaire */
  const c=Store.slots[n]||{};if(dexNb(c)>=100)S.dex100=true;if(fusNb(c)>=1)S.fus1=true;if(fusNb(c)>=6)S.fus6=true;if([144,145,146,150].every(i=>c[i]))S.legend=true}
 Store.ach=Store.achSlots[slot]}}
{const o=achSlotData;achSlotData=function(){const d=o();for(const n of[1,2,3])d.ach[n].push('v2');return d}}/* repère écrit seulement dans la sauvegarde : en mémoire, un emplacement vide reste vide */
/* ---- suivi pendant la partie ---- */
const defiNew=()=>({secret:0,clean:0,ko:false,old:false,v3:true,evo:false,buy:false,tir:false,door:null});
{const o=newGame;newGame=function(id,snap){const d=snap&&snap.defi,D=!snap?defiNew():d?{...defiNew(),v3:false,...d}:{secret:0,clean:0,ko:true,old:true};o(id,snap);G.defi=D;saveRun()}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team||!G.defi)return;s.defi={...G.defi};Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x),d=x&&x.defi;if(r&&d&&typeof d==='object')r.defi={secret:clamp(Math.round(+d.secret)||0,0,20),clean:clamp(Math.round(+d.clean)||0,0,20),ko:!!d.ko,old:!!d.old,v3:!!d.v3,evo:!!d.evo,buy:!!d.buy,tir:!!d.tir,door:Array.isArray(d.door)?d.door.filter(i=>Number.isInteger(i)&&i>=1&&i<=DEXN).slice(0,4):null};return r}}
function defiRec(k,v){if(G.test||funRun()||v<=(Store.stat[k]||0))return;Store.stat[k]=v;Store.saveProgress()}
function defiClean(){const D=G.defi;if(!D)return;D.clean++;defiRec('bCln',D.clean);if(D.clean>=3)ach('eclair3')}
{const o=statAdd;statAdd=function(k,n){o(k,n);if(k!=='secret'||!G.defi)return;G.defi.secret++;defiRec('bSec',G.defi.secret);if(G.defi.secret>=6)ach('muraille')}}
{const o=hurt;hurt=function(...a){const n=G.team.filter(m=>m.ko).length,D=G.defi;o(...a);if(D&&!D.ko&&G.team.filter(m=>m.ko).length>n){D.ko=true}}}
{const o=achFloor;achFloor=function(f){o(f);if(f>=7&&G.defi&&!G.defi.ko)ach('roc')}}
{const o=fuse;fuse=function(r,i,j){const z=o(r,i,j);if(z){if(z.ok){ach('fus1');if(fusNb(Store.caught)>=6)ach('fus6')}talTeamCheck()}return z}}
const talTeamKinds=()=>new Set((G.team||[]).flatMap(m=>Object.keys(m.tal||{}).map(k=>k.split(':')[0])).filter(k=>TALS[k]&&TALS[k].team)).size;
function talTeamCheck(){if(talTeamKinds()>=5)ach('esprit5')}
{const o=learnTal;learnTal=function(m,id){o(m,id);if(talRank(m,talK(id))>=TAL_MAX)ach('tal3');talTeamCheck()}}
{const o=onTeamJoin;onTeamJoin=function(m){o(m);talTeamCheck()}}
/* ---- progression affichée (écran de choix, écran des succès) ---- */
function achProg(id){const S=Store.stat||{},c=Store.caught||{},q=(l,n,m)=>`${l} : ${Math.min(n,m)} / ${m}`;switch(id){
 case'dex100':return q('Espèces',dexNb(c),100);case'dex40':return q('Espèces',dexNb(c),40);
 case'muraille':return q('Record dans une partie',S.bSec||0,6);case'eclair3':return q('Record dans une partie',S.bCln||0,3);
 case'champ10':return q('Champions',S.champ||0,10);case'secret3':return q('Salles secrètes',S.secret||0,3);
 case'fus6':return q('Créatures de fusion',fusNb(c),6);case'legend':return q('Légendaires',[144,145,146,150].filter(i=>c[i]).length,4)}return''}
/* ---- rubriques de l'écran des succès ---- */
const ACH_TABS=[['perso','Personnages'],['donjon','Donjon'],['vict','Victoires'],['start','Starters'],['leg','Légendaires'],['route','Route 2']];
const ACH_BASE=new Set(['couche5','couche8','dex40','champ10','secret3','nohit','prison','arene','oeuf','shiny','fus1','fus6','tal3','esprit5','legend']);
/* a.cat : rubrique imposée (victoires.js) */
const achCat=a=>a.cat||(a.id==='mains'?'vict':null)||(a.u.k==='starter'?'perso':ACH_BASE.has(a.id)?'donjon':'leg');
const achTabList=c=>{const k=c||ACH_TABS[G.achTab||0][0];return ACH.map((a,i)=>i).filter(i=>achCat(ACH[i])===k)};
const ATB=k=>{const g=880/ACH_TABS.length;return{x:SCX-440+k*g,y:104,w:g-5,h:30}};
function achSetTab(k){G.achTab=k;G.achSel=achTabList()[0];G.achZoom=null;try{uiSnd('move')}catch(_){}}
function achStep(i,d){const L=achTabList();return L[(Math.max(0,L.indexOf(i))+d+L.length)%L.length]}
function achDrawTabs(t){ACH_TABS.forEach(([k,n],i)=>{const c=ATB(i),on=i===(G.achTab||0),hv=inR(mouse,c),L=achTabList(k),g=L.filter(j=>Store.ach[ACH[j].id]).length;woodBtn(c.x,c.y,c.w,c.h,on||hv,false,t,8,620+i*13);ctx.textAlign='center';ctx.font=FF(14);ctx.fillStyle=on?'#ffe9a0':'#ecd9b8';ctx.fillText(`${n} · ${g} / ${L.length}`,c.x+c.w/2,c.y+20)})}
/* ---- textes et illustrations ---- */
Object.assign(ACH_TIP,{final:'Réunis les 8 clés des boss et ouvre la grande porte de la couche 9. Ta toute première victoire t\'offre un nouveau compagnon.',
 roc:'Garde toute l\'équipe debout du début de la partie jusqu\'à la fin de la couche 6. Un seul K.O., même suivi d\'un Rappel, et c\'est manqué.',
 muraille:'Il y a une salle secrète par couche, derrière un mur fissuré : économise tes Baies Boum. La Loupe de spéléo et la Boussole aident.',
 eclair3:'Aucun coup pendant tout le combat, ni du dresseur ni de ses créatures, contre trois boss différents de la même partie.',
 gladiateur:'Frappe le gong en couche 5 ou plus et gagne les 3 vagues sans prendre un seul coup.',
 dex100:'Les 151 espèces de la grotte comptent, d\'une partie à l\'autre. Les créatures de fusion ne comptent pas.',
 finalhard:'Choisis la difficulté Aguerrie au début de la partie et va jusqu\'au bout. Le dragon n\'attend que les meilleurs.',
 legend:'Pétaix, Oumoark, Quazuix et Lupior : chacun a sa propre condition. Les comptines de Dame Brume te mettront sur la voie.',
 fus1:'Dans une machine de fusion, réussis le premier tirage avec deux créatures dont les types réagissent.',
 fus6:'Il existe six recettes. Celles que tu as réussies restent dans l\'encyclopédie, onglet Fusions.',
 tal3:'Reprends trois fois le même talent sur la même créature, en montant de niveau.',
 esprit5:'Les talents marqués « Équipe » peuvent être répartis sur plusieurs créatures.',
 mains:'Après chaque boss, laisse les trois objets sur leur socle, jusqu\'à la victoire finale.'});
Object.assign(ACHV_ART,{roc:(x,y)=>{achvMap('shield',x,y,86,{w:'#b8a070',g:'#f2c14e'})},muraille:(x,y)=>{achvMap('wall',x,y,86);goldTxt('6',x+2,y+10,26,'center')},eclair3:(x,y)=>{achvMap('bolt',x,y,86);goldTxt('3',x+30,y+30,20,'center')},
 gladiateur:(x,y)=>{achvMap('swords',x,y+4,80);achvMap('star',x,y-30,34)},dex100:(x,y)=>{achvMap('book',x,y,84);goldTxt('100',x,y+44,15,'center')},
 legend:(x,y,t)=>{[145,146,144,150].forEach((id,k)=>drawMon(ctx,sp(id),x+(k%2?24:-24),y+(k<2?-2:42),.6*SPR_K,{still:true,noAura:true,noShadow:true}))},
 fus1:(x,y,t)=>{ctx.save();ctx.translate(x,y+22);ctx.scale(.62,.62);fusMachine(0,0,2,t,{on:true,flow:true});ctx.restore()},fus6:(x,y,t)=>{FUSD.forEach(([id],k)=>drawMon(ctx,sp(id),x-34+(k%3)*34,y+4+(k>2?34:-4),.5*SPR_K,{still:true,noShadow:true}))},
 tal3:(x,y)=>{achvMap('star',x,y,84);ctx.fillStyle='#3a2410';for(const d of[-12,-3,6])ctx.fillRect(x+d,y-6,6,21)},esprit5:(x,y)=>{for(let k=0;k<5;k++){const a=-1.57+k*1.2566;ctx.save();talMedal(talGet('K:'+['mene','entr','prot','domp','ment'][k]),x+Math.cos(a)*32,y+Math.sin(a)*32,12);ctx.restore()}},
 mains:(x,y)=>{for(const d of[-34,0,34]){ctx.save();ctx.translate(x+d,y+10);ctx.scale(.6,.6);pedBase(0,0);ctx.restore()}achvMap('crown',x,y-22,44)}});
/* ---- Fiole dorée ---- */
BRE.fiole=['Fiole dorée','Tenue par une créature qui entre dans la machine de fusion : 60 % au second tirage, au lieu de 40 %. Elle ne se brise pas',{},'#f2c14e'];
{const o=charmIcon;charmIcon=function(k,r){if(k!=='fiole')return o(k,r);const u=r/6,R=['..kkk...','..kck...','..kwk...','.kwwwk..','kwwwwwk.','kYyYYYk.','kYYYyYk.','.kYYYk..','..kkk...'],C={k:'#10121e',c:'#a8683a',w:'#d8f0f8',Y:'#f2c14e',y:'#fff0b0'};ctx.save();R.forEach((l,j)=>{for(let i=0;i<8;i++)if(C[l[i]]){ctx.fillStyle=C[l[i]];ctx.fillRect((i-3.5)*1.3*u,(j-4.5)*1.3*u,1.35*u,1.35*u)}});ctx.restore()}}
