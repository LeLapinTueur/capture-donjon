/* Capture Donjon — jeu/statistiques.js */
/* ================= statistiques et gestion des sauvegardes =================
   1) Compteurs par sauvegarde, rangés dans Store.stat (rien ne compte en mode test) :
      runs, lose, kill, cap, boss, fmax, time, best et pt:N (secondes jouées avec la créature N).
      Ils sont ajoutés quand la partie s'enregistre : quitter en pleine salle ne compte rien deux fois.
   2) Écran « Statistiques » (menu d'une sauvegarde).
   3) Écran « Sauvegardes » (Options) : ouvrir ou effacer un emplacement, remettre les apparences d'origine. */

/* ---------- 1. compteurs ---------- */
const STK=/^(runs|lose|kill|cap|boss|fmax|time|best|pt:\d{1,3})$/;
{const o=achSlotLoad;achSlotLoad=function(v,slot){o(v,slot);for(const n of[1,2,3]){const s=v&&v.stat&&v.stat[n];if(s&&typeof s==='object')for(const k in s)if(STK.test(k)&&Number.isInteger(s[k])&&s[k]>=0)Store.statSlots[n][k]=Math.min(s[k],1e8)}Store.stat=Store.statSlots[slot]}}
const stBase=()=>({k:G.kills||0,c:G.captures||0,b:G.bWon||0,t:G.time||0});
/* une partie commencée avant l'arrivée des compteurs est reprise en entier, et les victoires déjà comptées deviennent des parties */
{const o=newGame;newGame=function(id,snap){o(id,snap);G.stT={};if(G.test){G.stB=null;return}const S=Store.stat,old=S.runs==null;if(old)S.runs=S.win||0;
 if(!snap||old)S.runs++;G.stB=snap&&old?{k:0,c:0,b:0,t:0}:stBase();statFlush();statAdd('runs',0)}}
function statFlush(){if(!G||!G.team||G.test||!G.stB)return;const S=Store.stat,a=G.stB,b=stBase(),add=(k,v)=>{if(v>0)S[k]=(S[k]||0)+v};
 add('kill',b.k-a.k);add('cap',b.c-a.c);add('boss',b.b-a.b);const s=Math.floor(b.t-a.t);add('time',s);G.stB={k:b.k,c:b.c,b:b.b,t:a.t+Math.max(0,s)};
 S.fmax=Math.max(S.fmax||0,Math.min(9,G.floor||1));for(const id in G.stT){const v=Math.floor(G.stT[id]);add('pt:'+id,v);G.stT[id]-=v}}
{const o=saveRun;saveRun=function(){statFlush();o()}}
{const o=clearRun;clearRun=function(){statFlush();if(G&&G.mode==='over'&&!G.won&&G.stB)statAdd('lose');o()}}
{const o=finalWin;finalWin=function(r,tr){o(r,tr);if(G.test||!G.stB)return;statFlush();const s=Math.max(1,Math.round(G.time||0));if(!Store.stat.best||s<Store.stat.best)Store.stat.best=s;statAdd('win',0)}}
{const o=update;update=function(dt){o(dt);if(G.stT&&G.mode==='play'&&!G.test){const m=act();if(m)G.stT[m.id]=(G.stT[m.id]||0)+dt}}}

/* temps par lignée : une créature et ses évolutions comptent ensemble, sous leur forme la plus jouée */
function statFavs(S=Store.stat){const L={};for(const k in S)if(k.startsWith('pt:')){const id=+k.slice(3),v=S[k];if(!EVO[id]||!v)continue;const q=L[EVO[id].root]||(L[EVO[id].root]={id,t:0,m:0});q.t+=v;if(v>q.m){q.m=v;q.id=id}}return Object.values(L).sort((a,b)=>b.t-a.t)}
function statData(){const S=Store.stat,win=S.win||0,runs=Math.max(S.runs||0,win);return{runs,win,lose:S.lose||0,time:S.time||0,fmax:S.fmax||0,best:S.best||0,kill:S.kill||0,cap:S.cap||0,boss:S.boss||0,champ:S.champ||0,secret:S.secret||0,
 fav:statFavs(S),caught:Object.keys(Store.caught||{}).length,shiny:Object.keys(Store.shiny||{}).length,ach:ACH.filter(a=>Store.ach[a.id]).length,
 wins:Object.keys(S).filter(k=>/^win:\d+$/.test(k)&&S[k]>0).map(k=>({id:+k.slice(4),n:S[k]})).filter(o=>EVO[o.id]).sort((a,b)=>b.n-a.n)}}
const statTime=s=>s<60?`${Math.round(s)} s`:fmtTime(s);
const statNum=n=>String(n).replace(/\B(?=(\d{3})+$)/g,' ');

/* ---------- 2. écran des statistiques ---------- */
{const o=drawIcon;drawIcon=function(k,x,y,c,t){if(k!=='bars')return o(k,x,y,c,t);ctx.save();ctx.fillStyle=c;[[-9,6],[-3,11],[3,16]].forEach(([dx,h],i)=>{const v=t?Math.round(Math.sin(t*5+i)*1.5):0;ctx.fillRect(Math.round(x+dx),Math.round(y+8-h-v),5,h+v)});ctx.fillRect(Math.round(x-10),Math.round(y+9),20,2);ctx.restore()}}
MICON.unshift(['Statistiques','bars']);
{const o=MENUS.slotmenu;MENUS.slotmenu=()=>{const L=o(),i=L.findIndex(x=>x.t==='Succès'),d=Store.stat,r=Math.max(d.runs||0,d.win||0),w=d.win||0;L.splice(i+1,0,{t:'Statistiques',sub:`${r} partie${r>1?'s':''} · ${w} victoire${w>1?'s':''}`,a:()=>{G={mode:'stats'}}});return L}}
function statBack(){G={mode:'slotmenu',msel:Math.max(0,MENUS.slotmenu().findIndex(o=>o.t==='Statistiques'))}}
/* texte réduit jusqu'à tenir dans la largeur */
function fitGold(s,x,y,fs,w,al,col){ctx.font=FF(fs);while(ctx.measureText(s).width>w&&fs>11){fs--;ctx.font=FF(fs)}goldTxt(s,x,y,fs,al,col)}
const STPX=342,STPW=578;
function drawStats(){const t=performance.now()/1000,D=statData(),none=!D.runs;homeBg(t);ctx.fillStyle='rgba(8,5,12,.76)';ctx.fillRect(0,0,W,H);msTrack('stats');
 const el=performance.now()-MS.t0,pop=(i,f)=>{const a=msEase((el-i*70)/320);if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(0,(1-a)*18);f(msEase((el-i*70)/900));ctx.restore()};
 menuTitle('Statistiques',72,32,`Sauvegarde ${Store.slot}`);
 /* créature fétiche */
 pop(0,()=>{const x=40,y=138,w=282,h=438,F=D.fav[0],mx=x+w/2;mPanel(x,y,w,h,'Créature fétiche','#f2c14e');
  if(F){const d=sp(F.id),sh=!!Store.shiny[F.id];ctx.save();ctx.translate(mx,y+190);ctx.scale(.9,.9);fichePedestal(0,0,TD[d.type].c,t);ctx.restore();drawMon(ctx,d,mx,y+144,3.1,{sh,dir:'front'});if(sh)shinySparkle(mx,y+140,3,t);
   fitGold(d.name,mx,y+250,24,w-40,'center');ctx.font=FF(15);ctx.textAlign='center';ctx.fillStyle='#d8cde8';ctx.fillText(`${statTime(F.t)} ensemble`,mx,y+273);
   ctx.fillStyle='#4a3e5e';ctx.fillRect(x+30,y+294,w-60,3);
   D.fav.slice(1,4).forEach((q,i)=>{const yy=y+322+i*38,e=sp(q.id);drawMon(ctx,e,x+48,yy+2,.8,{still:true,dir:'front',sh:!!Store.shiny[q.id]});fitGold(e.name,x+80,yy+6,16,102,'left','#fff4e0');ctx.font=FF(14);ctx.textAlign='right';ctx.fillStyle='#b3a6c6';ctx.fillText(statTime(q.t),x+w-26,yy+6)});
   if(D.fav.length<2){ctx.font=FF(14);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText('Pas encore d\'autre compagne',mx,y+334)}}
  else{sealedEgg(mx,y+170,2.1,t,false);ctx.textAlign='center';ctx.font=FF(16);ctx.fillStyle='#d8cde8';ctx.fillText('Personne pour l\'instant',mx,y+266);ctx.font=FF(14);ctx.fillStyle='#8a7da0';ctx.fillText('La créature que tu joues le plus',mx,y+290);ctx.fillText('prendra place sur ce socle.',mx,y+309)}});
 /* quatre grands chiffres */
 [['Parties',D.runs,'#fff4e0'],['Victoires',D.win,'#7ad15a'],['Défaites',D.lose,'#ff8070'],['Temps de jeu',null,'#9be7ff']].forEach(([n,v,c],i)=>pop(1+i,k=>{const w=136,x=STPX+i*147.3,y=138;mPanel(x,y,w,87,null,c);fitGold(v==null?statTime(D.time*k):statNum(Math.round(v*k)),x+w/2,y+45,28,w-26,'center',c);ctx.font=FF(14);ctx.fillStyle='#b3a6c6';ctx.textAlign='center';ctx.fillText(n,x+w/2,y+68)}));
 /* faits d'armes */
 pop(5,()=>{const y=246,h=180;mPanel(STPX,y,STPW,h,'Faits d\'armes','#9be7ff');
  const L=[['Couche la plus profonde',D.fmax?`${D.fmax} / 9`:'—'],['Victoire la plus rapide',D.best?statTime(D.best):'—'],['Boss vaincus',statNum(D.boss)],['Champions vaincus',statNum(D.champ)],
   ['Corrompus vaincus',statNum(D.kill)],['Captures',statNum(D.cap)],['Espèces capturées',`${D.caught} / 151`],['Chromatiques',statNum(D.shiny)],['Salles secrètes',statNum(D.secret)],['Succès',`${D.ach} / ${ACH.length}`]];
  L.forEach(([n,v],i)=>{const c=Math.floor(i/5),x=STPX+24+c*274,yy=y+44+(i%5)*28;if(i%5%2===0){ctx.fillStyle='rgba(255,255,255,.045)';ctx.fillRect(x-6,yy-18,264,27)}ctx.textAlign='left';ctx.font=FF(15);ctx.fillStyle='#d8cde8';ctx.fillText(n,x,yy);goldTxt(v,x+252,yy,16,'right',n==='Chromatiques'&&D.shiny?'#ff7ad8':undefined)})});
 /* légendaires (le fabuleux n'apparaît qu'une fois capturé) */
 pop(6,()=>{const y=447,w=338,h=129,L=[...CROO_LEG,...(Store.caught[CROO_ID]?[CROO_ID]:[])],got=CROO_LEG.filter(i=>Store.caught[i]).length;mPanel(STPX,y,w,h,`Légendaires · ${got} / ${CROO_LEG.length}`,'#e08a2e');
  L.forEach((id,i)=>{const x=STPX+w/2+(i-(L.length-1)/2)*(L.length>4?62:74),yy=y+62,ok=!!Store.caught[id],seen=ok||!!Store.seen[id],c=!ok?'#4a3e5e':id===CROO_ID?'#ff7ad8':'#e08a2e';
   ctx.fillStyle='#120d1a';ctx.fillRect(ups(x-27),ups(yy-27),54,54);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.strokeRect(ups(x-27)+1.5,ups(yy-27)+1.5,51,51);
   ctx.save();ctx.beginPath();ctx.rect(ups(x-27)+3,ups(yy-27)+3,48,48);ctx.clip();if(ok)drawMon(ctx,sp(id),x,yy+3,.95,{still:true,noShadow:true,dir:'front',sh:!!Store.shiny[id]});else{ctx.globalAlpha*=.9;ctx.drawImage(encSil(sp(id)),x-46,yy+3-49,92,92)}ctx.restore();
   if(!ok)goldTxt('?',x,yy+8,20,'center','#6d6380');
   ctx.textAlign='center';let fs=13;ctx.font=FF(fs);const nm=seen?sp(id).name:'???';while(ctx.measureText(nm).width>62&&fs>9){fs--;ctx.font=FF(fs)}ctx.fillStyle=ok?(id===CROO_ID?'#ffb0e6':'#ffd8a0'):'#8a7da0';ctx.fillText(nm,x,yy+46)})});
 /* victoires par créature de départ */
 pop(7,()=>{const x=STPX+358,y=447,w=220,h=129,L=D.wins.slice(0,3);mPanel(x,y,w,h,'Victoires avec','#7ad15a');
  if(!L.length){ctx.textAlign='center';ctx.font=FF(14);ctx.fillStyle='#8a7da0';ctx.fillText('Pas encore de victoire.',x+w/2,y+66);ctx.fillText('Le donjon t\'attend !',x+w/2,y+86);return}
  L.forEach((q,i)=>{const xx=x+w/2+(i-(L.length-1)/2)*64;drawMon(ctx,sp(q.id),xx,y+62,1.05,{still:true,dir:'front'});goldTxt('× '+q.n,xx,y+108,16,'center')})});
 keyHints(H-22,[['Échap','retour']])}
function statKey(e){if(['Escape','Backspace','Enter','NumpadEnter','Space'].includes(e.code)){try{uiSnd('back')}catch(_){}statBack()}}

/* ---------- 3. écran des sauvegardes ---------- */
/* choix : 0-2 ouvrir, 3-5 effacer, 6 apparences, 7 retour */
const SVC=i=>({x:SCX-370+i*250,y:136,w:240,h:306});
const SVB=i=>i<3?{x:SVC(i).x+18,y:334,w:204,h:42}:i<6?{x:SVC(i-3).x+18,y:384,w:204,h:42}:i===6?{x:SCX+132,y:482,w:220,h:48}:{x:SCX-95,y:558,w:190,h:42};
const slotUsed=n=>!!Store.runs[n]||[Store.slots,Store.achSlots,Store.statSlots].some(S=>Object.keys(S[n]||{}).length>0);
const looksN=()=>Object.keys(Store.custom).length;
const savDis=i=>i>=3&&i<6?!slotUsed(i-2):i===6?!looksN():false;
function openSaves(sel){G={mode:'saves',msel:sel==null||savDis(sel)?Store.slot-1:sel}}
function savGo(i){if(savDis(i))return;try{uiSnd('ok')}catch(_){}
 if(i<3)pickSlot(i+1);else if(i<6)G={mode:'erase',msel:1,slot:i-2,back:'saves',bsel:i};else if(i===6)G={mode:'erase',msel:1,looks:true,back:'saves',bsel:6};else savBack()}
function savBack(){G={mode:'options',msel:5}}
function savMove(dx,dy){let i=G.msel;const row=i<3?0:i<6?1:i===6?2:3,col=i<6?i%3:G.scol||0;
 if(dx){if(row>1)return;for(let k=1;k<3;k++){const c=(col+dx*k+3)%3,j=row*3+c;if(!savDis(j)){i=j;break}}}
 else for(let k=1;k<4;k++){const r=(row+dy*k+12)%4,j=r<2?r*3+col:r+4;if(!savDis(j)){i=j;break}}
 if(i<6)G.scol=i%3;if(i!==G.msel){G.msel=i;try{uiSnd('move')}catch(_){}}}
function savKey(e){const c=e.code;if(c==='ArrowLeft'||c==='KeyA')savMove(-1,0);else if(c==='ArrowRight'||c==='KeyD')savMove(1,0);else if(c==='ArrowUp'||c==='KeyW')savMove(0,-1);else if(c==='ArrowDown'||c==='KeyS')savMove(0,1);else if(['Enter','NumpadEnter','Space'].includes(c))savGo(G.msel);else if(c==='Escape'||c==='Backspace'){try{uiSnd('back')}catch(_){}savBack()}}
function savClick(p){for(let i=0;i<8;i++)if(inR(p,SVB(i))){if(!savDis(i))G.msel=i;savGo(i);return}}
function drawSaves(){const t=performance.now()/1000;homeBg(t);ctx.fillStyle='rgba(8,5,12,.76)';ctx.fillRect(0,0,W,H);msTrack('saves');menuTitle('Sauvegardes',72,32);
 if(mouse.moved)for(let i=0;i<8;i++)if(inR(mouse,SVB(i))&&!savDis(i)&&G.hov!==i){G.hov=G.msel=i;if(i<6)G.scol=i%3}if(G.hov!=null&&!inR(mouse,SVB(G.hov)))G.hov=null;
 const btn=(i,s,red)=>{const b=SVB(i),on=G.msel===i,dis=savDis(i);woodBtn(b.x,b.y+(on?-2:0),b.w,b.h,on,dis,t,10,300+i*37);fitGold(s,b.x+b.w/2,b.y+b.h/2+6+(on?-2:0),17,b.w-56,'center',dis?'#6a5c50':red?(on?'#ff8070':'#ffb0a0'):on?undefined:'#ecd9b8')};
 for(let i=0;i<3;i++){const n=i+1,c=SVC(i),cur=Store.slot===n,r=Store.runs[n],k=Object.keys(Store.slots[n]).length,on=G.msel===i||G.msel===i+3,mx=c.x+c.w/2;mPanel(c.x,c.y,c.w,c.h,null,on?'#f2c14e':'#7a6a9a');
  {const s=`Sauvegarde ${n}`;ctx.font=FF(13.5);const tw=ctx.measureText(s).width+42;ficheTag(mx-tw/2,c.y-10,s,cur?'#f2c14e':'#9be7ff')}
  ctx.textAlign='center';
  if(r){const m=(r.team||[])[r.act]||r.team[0],d=sp(m.id);ctx.save();ctx.translate(mx,c.y+86);ctx.scale(.55,.55);fichePedestal(0,0,TD[d.type].c,on?t:0);ctx.restore();drawMon(ctx,d,mx,c.y+60,1.8,{still:!on,sh:m.shiny,dir:'front'});fitGold(`${d.name} · Nv ${m.lvl}`,mx,c.y+124,16,c.w-34,'center');ctx.font=FF(14);ctx.fillStyle='#9be7ff';ctx.fillText(`${r.floor>10?'Tout là-haut':r.floor>9?'Sous-sol':'Couche '+r.floor} · ${fmtTime(r.time)}`,mx,c.y+143)}
  else{sealedEgg(mx,c.y+66,1.25,t,on&&slotUsed(n));ctx.font=FF(15);ctx.fillStyle='#d8cde8';ctx.fillText(slotUsed(n)?'Pas de partie en cours':'Emplacement vide',mx,c.y+136)}
  ctx.font=FF(14);ctx.fillStyle='#b3a6c6';ctx.fillText(`${k} / 151 capturées`,mx,c.y+(r?161:158));if(cur){ctx.fillStyle='#f2c14e';ctx.fillText('Emplacement actuel',mx,c.y+179)}
  btn(i,'Ouvrir');btn(i+3,'Effacer',true)}
 const x=SCX-370,y=462,w=740,h=87,m=looksN();mPanel(x,y,w,h,null,'#7a6a9a');goldTxt('Apparences des créatures',x+26,y+38,18,'left','#fff4e0');ctx.font=FF(14);ctx.textAlign='left';ctx.fillStyle='#b3a6c6';ctx.fillText(m?`${m} créature${m>1?'s':''} redessinée${m>1?'s':''} · communes aux trois sauvegardes`:'Toutes ont leur apparence d\'origine',x+26,y+61);
 btn(6,'Réinitialiser',true);btn(7,'Retour');
 keyHints(H-14,[['← → ↑ ↓','choisir'],['Entrée','valider'],['Échap','retour']])}
{const o=drawMenus;drawMenus=function(){if(G.mode==='stats'){drawStats();return}if(G.mode==='saves'){drawSaves();return}o()}}
