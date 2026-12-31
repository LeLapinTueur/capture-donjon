/* Capture Donjon — jeu/route2-sauvegarde.js */
/* ================= sauvegarde pendant la route 2 =================
   Demandé par l'auteur. La partie est enregistrée dans les moments calmes (RTSURS) : arrivée dans une couche, pauses après les vagues 3, 6, 9 et 10,
   après le géant, et avec le dresseur perdu avant la première parole et pendant le répit. Jamais en plein combat : on reprend alors au dernier moment calme.
   Dans la sauvegarde : rt = l'état de la route (couche, vague, géants, créature bonus, breloque, CT : déjà tirés, recharger n'y change rien)
   et le contenu des salles visitées (butin au sol, étals) ; rtb = la partie normale mise de côté, rendue à la fin, à la défaite ou en quittant. */
const RTSURS=['attente','pause','bonus?','fini','per0','souffle'];
const rtCalme=()=>rtOn()&&!!RTB&&!G.rt.res&&RTSURS.includes(G.rt.ph)&&!G.geant&&!!G.rooms&&!!G.rooms['0,0'].cleared&&!G.rooms['0,0'].wild&&G.roomsFloor===G.floor;
let RTCH=false;/* chargement en cours : rien à écrire */
const RTK=['help','lv','par','de','bosses','T','kills','i','ph','w','ck','exit','boss','bonus','bonusSh','charm','ct','fus','bon','com','comSh','enc0','k'];
function rtPack(){const F=G.rt,o={hits:(G.bossHits||0)-(F.hits0||0),rooms:{}};for(const k of RTK)o[k]=F[k]===undefined?null:F[k];
 for(const k in G.rooms){const r=G.rooms[k],q={visited:!!r.visited,locked:!!r.locked};if(r.sv)q.sv=r.sv;else if(r.init){q.sv={};for(const f in r){const v=r[f];if(['enemies','grid','reach','openT','sv','stalls','stallsG','gx','gy','type','sz','rk','fus'].includes(f)||typeof v==='function'||v instanceof Set||v instanceof Map)continue;if(r.type!=='shop'&&f!=='pick')continue;q.sv[f]=v}if(q.sv.pick)q.sv.pick=q.sv.pick.filter(p=>!p.dead)}o.rooms[k]=q}
 return JSON.parse(JSON.stringify(o))}
{const o=saveRun;/* remplace le blocage de route2.js : autorisé seulement dans les moments calmes */saveRun=function(){if(RTCH||(G&&G.rt&&!G.rt.res&&rtOn()&&!rtCalme()))return;if(!rtOn()){o();return}if(G.rt.res)return;rtEcrit=true;try{o()}finally{rtEcrit=false}
 const s=Store.runs[Store.slot];if(!s)return;s.fl=null;s.rt=rtPack();s.rtb=JSON.parse(RTB);Store.saveProgress()}}
/* ---- lecture prudente ---- */
function rtClean(x){try{return rtClean0(x)}catch(e){logErr('route 2 sauvegarde',e);return null}}
function rtClean0(x){const R0=x&&x.rt;if(!R0||typeof R0!=='object'||!Number.isInteger(R0.i)||R0.i<0||R0.i>=RTL.length||!RTSURS.includes(R0.ph)||!!RTL[R0.i].fin!==['per0','souffle'].includes(R0.ph))return null;
 const g=Object.keys(GTD),n=(v,b)=>Number.isFinite(+v)?clamp(+v,0,b):0;if(!Array.isArray(R0.bosses)||R0.bosses.length!==g.length||!g.every(k=>R0.bosses.includes(k))||!okMon(R0.bonus))return null;
 const okP=l=>Array.isArray(l)&&l.length<80?l.filter(p=>p&&typeof p==='object'&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&typeof p.k==='string'&&(p.k!=='charm'||Object.prototype.hasOwnProperty.call(BRE,p.id))&&(p.k!=='ct'||typeof p.id==='string'&&cardGet(p.id))):[];
 const rooms={};for(const k of['0,0',...Object.keys(RTL[R0.i].plan)]){const q=R0.rooms&&R0.rooms[k];if(!q||typeof q!=='object')continue;const z={visited:!!q.visited,locked:!!q.locked};if(q.sv&&typeof q.sv==='object'){z.sv=JSON.parse(JSON.stringify(q.sv));z.sv.pick=okP(z.sv.pick);if(z.sv.items)z.sv.items=okP(z.sv.items)}rooms[k]=z}
 return{help:!!R0.help,lv:Math.round(n(R0.lv,50))||1,par:R0.par==='passage'?'passage':null,de:Math.round(n(R0.de,RTL.length-1)),bosses:[...R0.bosses],T:n(R0.T,1e6),kills:Math.round(n(R0.kills,1e5)),hits:Math.round(n(R0.hits,1e5)),i:R0.i,ph:R0.ph,w:Math.round(n(R0.w,RTW)),ck:Math.round(n(R0.ck,99)),exit:!!R0.exit,boss:R0.bosses[R0.i],bonus:R0.bonus,bonusSh:!!R0.bonusSh,charm:R0.charm&&Object.prototype.hasOwnProperty.call(BRE,R0.charm)?R0.charm:null,ct:typeof R0.ct==='string'&&cardGet(R0.ct)?R0.ct:null,enc0:R0.ph==='souffle'?1:0,k:R0.ph==='souffle'?4:0,rooms,bon:Math.round(n(R0.bon,RTL.length)),...rtFus(R0.fus),...(R0.com===0||okMon(R0.com)&&R0.com>=168?{com:R0.i?0:+R0.com,comSh:!!R0.comSh}:{})}}
/* tirage de la machine de fusion : gardé tel quel, refait seulement pour une sauvegarde d'avant */
function rtFus(u){if(!u||typeof u!=='object'||!['a','b','c','d','e'].every(k=>typeof u[k]==='number'&&u[k]>=0&&u[k]<1))return{};const{a,b,c,d,e}=u;return{fus:{a,b,c,d,e,used:!!u.used,...(u.res&&typeof u.res==='object'?{res:{ok:!!u.res.ok,won:!!u.res.won}}:{})}}}
{const o=sanitizeRun;sanitizeRun=function(x){if(!x||!x.rt)return o(x);const b=x.rtb&&!x.rtb.rt?o(x.rtb):null,r=o({...x,fl:null}),t=r&&b?rtClean(x):null;if(!t)return b||(r?null:r);/* route illisible : on rend la partie normale */r.rt=t;r.rtb=b;r.fl=null;return r}}
/* ---- reprendre ---- */
{const o=newGame;newGame=function(id,snap){const S=snap&&snap.rt;if(!S){RTB=null;o(id,snap);return}const B=JSON.stringify(snap.rtb);RTCH=true;try{o(id,{...snap,rt:null,rtb:null,fl:null,leg:null});
  const{rooms,hits,...F}=S;RTB=B;G.leg=null;G.geant=null;G.trap=null;G.ice=[];G.rt={help:F.help,lv:F.lv,par:F.par,de:F.de,bosses:F.bosses,T:F.T,kills:F.kills,hits0:(G.bossHits||0)-hits};rtLayer(F.i);Object.assign(G.rt,F,{cd:1,off:0,warn:0,bord:0});G.floor=G.rt.fl;genFloor();
  for(const k in rooms)if(G.rooms[k]){const r=G.rooms[k];r.visited=rooms[k].visited;if(r.locked)r.locked=rooms[k].locked;if(rooms[k].sv)r.sv=rooms[k].sv}
  enter('0,0',null);P.x=CX;P.y=IY1-120;for(const f of G.team){f.fx=P.x;f.fy=P.y}updCam(true);G.msgs=[];G.texts=[];G.enc=null;msg('Tu reprends la route 2 là où tu t\'étais arrêté')}finally{RTCH=false}saveRun()}}
/* salle déjà visitée : on la remet comme elle était */
{const o=initRoom;initRoom=function(r){if(!rtOn()||gtOn()||!r.sv)return o(r);const S=r.sv;delete r.sv;if(r.type==='shop'){Object.assign(r,S);r.init=true;r.enemies=[];r.pick=r.pick||[];r.items=r.items||[];r.grid=new Array(COLS*ROWS).fill(0);connected(r);return}const n=G.msgs;G.msgs=[];try{o(r)}finally{G.msgs=n}r.pick=S.pick||[]}}
/* ---- moments où l'on enregistre ---- */
for(const[g,s]of[['rtPause',f=>rtPause=f],['rtBossDone',f=>rtBossDone=f],['rtArrive',f=>rtArrive=f]]){const o={rtPause,rtBossDone,rtArrive}[g];s(function(){o();saveRun()})}
{let av='';const o=update;update=function(dt){o(dt);if(!rtOn()){av='';return}const p=G.rt.ph;if(p!==av){if(av&&['fini','souffle'].includes(p)&&G.mode==='play')saveRun();av=p}}}
/* fin, défaite ou abandon : la partie normale reprend sa place tout de suite */
function rtRend(){if(!RTB)return;Store.runs[Store.slot]=JSON.parse(RTB);Store.saveProgress()}
{const o=rtEnd;rtEnd=function(win){const was=G.rt.res;o(win);if(!was)rtRend()}}
{const o=tstFloor;tstFloor=function(f){const was=!!G.rt;o(f);if(was)RTB=null}}
/* ---- menus ---- */
const runLieu=r=>r&&r.rt&&RTL[r.rt.i]?`Route 2 · ${RTL[r.rt.i].n}`:'';
{const o=MENUS.slotmenu;MENUS.slotmenu=()=>{const L=o(),r=runOf(Store.slot),l=runLieu(r);if(l){const m=r.team[r.act]||r.team[0];L[0].sub=`${l} · ${sp(m.id).name} Nv ${m.lvl}`}return L}}
{const o=MENUS.pause;MENUS.pause=()=>{const L=o();if(!rtOn())return L;L[L.length-1].sub=rtCalme()?'La route reprendra ici':'La route reprendra à la dernière pause';const i=L.findIndex(x=>x.t==='Succès')/* rien ne compte sur la route : sa ligne sert à quitter */,sur=G.rtQ&&performance.now()-G.rtQ<6000;
 L[i]={t:'Quitter la route 2',sub:sur?'Sûr ? Ta progression sur la route sera perdue':'Retrouver ta partie normale',a:()=>{if(!sur){G.rtQ=performance.now();try{uiSnd('move')}catch(_){}return}rtRend();rtRestore();msg('De retour dans ta partie normale')}};return L}}
