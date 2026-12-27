/* Capture Donjon — jeu/bigarou.js */
/* ================= Bigarou, le caméléon =================
   Il change de type à chaque couche : couleurs, façon de tirer, faiblesses et pouvoirs proposés suivent le type du moment.
   L'ordre des types (G.chamS) est tiré au début de la partie et sauvegardé : recharger ne change rien.
   L'espèce n° 158 est unique dans le bestiaire : c'est sa fiche (DEX) que l'on repeint. */
const CHAM_PAL=[...PIXART[CHAM].pal],chamMix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
let chamT=null;
function chamSet(t,force){if(!TD[t]||(t===chamT&&!force))return;chamT=t;const d=DEX[CHAM-1],p=[...CHAM_PAL],c=TD[t].c;p[3]=c;p[4]=chamMix(c,'#1c1626',.42);p[5]=chamMix(c,'#ffffff',.45);p[6]=chamMix(c,'#ffe08a',.72);p[7]='#fff6d8';d.type=t;d.type2=null;d.pix={...d.pix,pal:p};d.st=statsOf(d);
 spriteCache.delete(CHAM);spriteCC.delete(CHAM);siloCache.delete(CHAM);for(const k of[...animCache.keys()])if(k.startsWith(CHAM+'|'))animCache.delete(k);if(typeof lupTintC!=='undefined'&&lupTintC.clear)lupTintC.clear()}
{const o=rebuild;rebuild=function(){o();chamSet(chamT||'normal',true)}}
const chamHere=()=>!!(G.team&&G.team.some(m=>m.id===CHAM)),chamRoll=()=>[...TK].sort(()=>Math.random()-.5);
function chamFloor(say){if(!G.chamS)G.chamS=chamRoll();const t=G.chamS[(Math.max(1,G.floor)-1)%G.chamS.length],ch=t!==chamT;chamSet(t);if(say&&ch&&chamHere()){setTimeout(()=>{if(!chamHere()||!G.rooms)return;msg(`Bigarou prend les couleurs du type ${TD[t].n} !`);burst(P.x,P.y,TD[t].c,30,200);burst(P.x,P.y,'#ffffff',12,120);try{atkSnd('warble')}catch(_){}},900)}}
{const o=genFloor;genFloor=function(...a){if(G.team)chamFloor(G.floor>1);return o.apply(this,a)}}
{const o=newGame;newGame=function(id,snap){const S=snap&&snap.chamS||chamRoll();chamSet(S[(Math.max(1,snap?snap.floor:1)-1)%S.length]);o(id,snap);G.chamS=S;chamFloor(false);saveRun()}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team||!G.chamS)return;s.chamS=[...G.chamS];Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(r&&x&&Array.isArray(x.chamS)&&x.chamS.length===TK.length&&TK.every(t=>x.chamS.includes(t)))r.chamS=[...x.chamS];return r}}
/* écran de choix : il défile dans toutes ses couleurs */
{const o=drawTitle;drawTitle=function(){if(STARTERS[tSel]===CHAM&&!stLocked(tSel))chamSet(TK[Math.floor(performance.now()/1100)%TK.length]);o()}}
MFAM[CHAM]='bigarou';FSTY[CHAM]=['splash','#ffffff','#ffe9a0','tombe'];
rebuild();
