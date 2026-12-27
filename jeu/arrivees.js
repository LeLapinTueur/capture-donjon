/* Capture Donjon — jeu/arrivees.js */
/* ================= file d'attente des arrivées dans l'équipe =================
   Une seule créature à la fois peut attendre un choix (G.pending). L'œuf qui éclot juste après une capture écrasait
   la créature capturée. Maintenant l'œuf et les arrivées suivantes attendent leur tour dans G.arr : la suivante
   n'arrive qu'en jeu, sans autre écran ouvert. La file et la créature en attente sont gardées dans la sauvegarde. */
/* points déjà répartis : gardés tels quels, pour qu'un rechargement ne les retire pas au sort */
const arrUp=m=>m.up&&typeof m.up==='object'?{up:Object.fromEntries(UPK.map(u=>[u[0],clamp(Math.round(+m.up[u[0]])||0,-9,99)])),pts:clamp(Math.round(+m.pts)||0,0,99)}:{};
const arrPush=o=>{(G.arr=G.arr||[]).push(o)};
const arrMon=m=>({id:m.id,lvl:m.lvl,shiny:!!m.shiny,chroma:m.chroma||null,ab:[...(m.ab||[])],up:{...m.up},pts:m.pts||0});
{const o=joinTeam;joinTeam=function(id,lvl,how){if(G.mode!=='play'||G.pending||(G.arr&&G.arr.length&&!G.arrGo)){arrPush({id,lvl,how,at:0});saveRun();return}o(id,lvl,how);if(G.pending)saveRun()}}
{const o=finishCap;finishCap=function(r){o(r);if(G.pending)saveRun()}}
{const o=release;release=function(i){o(i);saveRun()}}
function arrUpd(){const L=G.arr;if(!L||!L.length||G.mode!=='play'||G.pending||performance.now()<(L[0].at||0))return;const a=L.shift();
 if(a.mon){const nm=makeMon(a.mon.id,a.mon.lvl);if(a.mon.shiny){nm.shiny=true;nm.chroma=a.mon.chroma||rollChroma()}if(a.mon.ab&&a.mon.ab.length)nm.ab=[...a.mon.ab];if(a.mon.up){nm.up={...nm.up,...a.mon.up};nm.pts=a.mon.pts||0}else rollPts(nm);nm.fx=P.x;nm.fy=P.y;if(G.team.length<4){G.team.push(nm);msg(`${sp(nm.id).name} rejoint l'équipe !`)}else{G.pending=nm;G.mode='release'}saveRun();return}
 if(a.egg)ach('oeuf');G.arrGo=true;try{joinTeam(a.id,a.lvl,a.how)}finally{G.arrGo=false}saveRun()}
{const o=update;update=function(dt){o(dt);if(G.team&&G.rooms)arrUpd()}}
/* sauvegarde */
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;const L=[...(G.pending?[{mon:arrMon(G.pending)}]:[]),...(G.arr||[]).map(a=>a.mon?{mon:a.mon}:{id:a.id,lvl:a.lvl,how:a.how,egg:!!a.egg})];if(L.length)s.arr=L;Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(!r||!x||!Array.isArray(x.arr))return r;const ok=v=>Number.isInteger(v)&&v>=1&&v<=DEXN,lv=v=>clamp(Math.round(+v)||1,1,50);
 r.arr=x.arr.slice(0,6).map(a=>{if(!a||typeof a!=='object')return null;if(a.mon&&ok(a.mon.id))return{mon:{id:a.mon.id,lvl:lv(a.mon.lvl),shiny:!!a.mon.shiny,chroma:CHROMA[a.mon.chroma]?a.mon.chroma:null,ab:(Array.isArray(a.mon.ab)?a.mon.ab:[]).filter(id=>typeof id==='string'&&!isPas(id)&&cardGet(id)).slice(0,2),...arrUp(a.mon)}};return ok(a.id)?{id:a.id,lvl:lv(a.lvl),how:typeof a.how==='string'?a.how.slice(0,60):'arrive',egg:!!a.egg}:null}).filter(Boolean);return r}}
{const o=newGame;newGame=function(id,snap){const L=snap&&snap.arr;o(id,snap);G.pending=null;G.arr=(L||[]).map(a=>({...a,at:performance.now()+900}));if(G.arr.length)saveRun()}}
/* ---- points déjà mis dans la vitesse des tirs : rendus une fois (ils ne s'achètent plus) ---- */
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(s&&G.team&&!s.nss){s.nss=1;Store.saveProgress()}}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(!r||!x)return r;r.nss=1;if(!x.nss)for(const m of r.team){const n=Math.max(0,m.up.ss||0);if(n){m.up.ss=0;m.pts=Math.min(99,m.pts+n)}}return r}}
/* ---- Grand festin : un seul achat par partie ---- */
function feastDone(){G.feast=1;for(const r of Object.values(G.rooms||{}))for(const it of r.items||[])if(it.k==='festin')it.dead=true}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(s&&G.team&&G.feast){s.feast=1;Store.saveProgress()}}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&x.feast)r.feast=1;return r}}
{const o=newGame;newGame=function(id,snap){o(id,snap);G.feast=snap&&snap.feast?1:0;if(G.feast)saveRun()}}
