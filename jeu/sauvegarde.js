/* Capture Donjon — jeu/sauvegarde.js */
/* ================= sauvegardes qui ne se perdent plus =================
   Trois copies existent : la mémoire de la page, le navigateur (localStorage) et le compte Claude.
   Avant, celle du compte remplaçait toujours les autres, même plus ancienne. Maintenant on les réunit :
   · bestiaire, rencontres, chromatiques, encyclopédie, succès : tout ce qui est gagné quelque part est gardé ;
   · compteurs (victoires, statistiques) : le plus grand des deux (le plus petit pour la victoire la plus rapide) ;
   · partie en cours : celle de la copie modifiée en dernier (date par emplacement).
   Un emplacement effacé le reste : « wiped » garde la date de l'effacement. La copie du navigateur porte le compte
   auquel elle appartient (uid) : elle n'est jamais mélangée au compte de quelqu'un d'autre. */
const SAV={at:{1:0,2:0,3:0},wiped:{1:0,2:0,3:0},uid:null,sig:{},sync:0,fail:0,retry:0,tab:Math.random().toString(36).slice(2)};
const savTs=v=>Number.isFinite(+v)&&+v>0&&+v<=Date.now()+864e5?+v:0;
const savPart=(d,n)=>JSON.stringify([(d.s||{})[n],(d.seen||{})[n],(d.sh||{})[n],(d.kn||{})[n],(d.ach||{})[n],(d.stat||{})[n],(d.runs||{})[n]||null]);
/* succès d'avant la version 2 : les traduire avant de réunir deux copies */
function savAch(a){a=Array.isArray(a)?a:[];if(!a.length||a.includes('v2'))return a;const o=[...a];for(const k of a)if(Object.prototype.hasOwnProperty.call(ACH_OLD,k))for(const r of ACH_OLD[k])o.push('x:'+r);return[...o,'v2']}
function mergeSave(A,B){const O={slot:A.slot||B.slot||1,s:{},seen:{},sh:{},kn:{},ach:{},stat:{},runs:{},at:{},wiped:{},uid:A.uid||B.uid||null},L=v=>Array.isArray(v)?v:[],g=(d,k,n)=>(d[k]||{})[n];
 for(const n of[1,2,3]){const wa=savTs(g(A,'wiped',n)),wb=savTs(g(B,'wiped',n)),w=Math.max(wa,wb),ta=savTs(g(A,'at',n)),tb=savTs(g(B,'at',n));O.wiped[n]=w;
  const a=wa<w&&ta<=w?null:A,b=wb<w&&tb<=w?null:B,S=[a,b].filter(Boolean),nw=a&&b?(ta>tb?a:b):S[0];O.at[n]=Math.max(a?ta:0,b?tb:0);
  for(const k of['s','seen','sh','kn'])O[k][n]=[...new Set(S.flatMap(d=>L(g(d,k,n))))];
  O.ach[n]=[...new Set(S.flatMap(d=>savAch(g(d,'ach',n))))];O.runs[n]=nw?g(nw,'runs',n)||null:null;
  const st={};for(const d of S){const q=g(d,'stat',n);if(q&&typeof q==='object')for(const k in q){const v=q[k];if(typeof v!=='number'||!Number.isFinite(v))continue;st[k]=st[k]==null?v:/best$/.test(k)?(st[k]>0&&v>0?Math.min(st[k],v):Math.max(st[k],v)):Math.max(st[k],v)}}O.stat[n]=st}
 return O}
{const o=Store.slotData;Store.slotData=function(){const d=o.call(this);for(const n of[1,2,3]){const s=savPart(d,n);if(SAV.sig[n]!=null&&s!==SAV.sig[n])SAV.at[n]=Date.now();SAV.sig[n]=s}d.at={...SAV.at};d.wiped={...SAV.wiped};if(SAV.uid)d.uid=SAV.uid;return d}
 const base=()=>{const d=o.call(Store);for(const n of[1,2,3])SAV.sig[n]=savPart(d,n)};
 const r=Store.readSlots;Store.readSlots=function(v){r.call(this,v);for(const n of[1,2,3]){SAV.at[n]=savTs(v.at&&v.at[n]);SAV.wiped[n]=savTs(v.wiped&&v.wiped[n])}if(typeof v.uid==='string'&&v.uid.length<80)SAV.uid=v.uid;base()};
 const l=Store.loadLocal;Store.loadLocal=function(){l.call(this);base();try{localStorage.setItem('cd.tab',SAV.tab)}catch(_){}}}
/* un autre onglet a écrit entre-temps : on réunit avant d'écrire */
function savLocalMerge(){try{const t=localStorage.getItem('cd.tab');if(!t||t===SAV.tab)return false;localStorage.setItem('cd.tab',SAV.tab);const f=JSON.parse(localStorage.getItem('cd.slots')||'null');if(!f||!f.s||(f.uid||null)!==(SAV.uid||null))return false;return savTake(f)}catch(_){return false}}
/* réunit une copie avec la mémoire ; vrai si la mémoire a changé. L'emplacement ouvert ne change pas. */
function savTake(f){const me=Store.slotData(),m=mergeSave(me,f);if([1,2,3].every(n=>savPart(m,n)===savPart(me,n)&&m.wiped[n]===me.wiped[n]))return false;m.slot=Store.slot;m.uid=SAV.uid;Store.readSlots(m);return true}
{const o=Store.saveLocal;Store.saveLocal=function(){savLocalMerge();o.call(this)}}
{const o=eraseSlot;eraseSlot=async function(n){SAV.wiped[n]=Date.now();SAV.at[n]=0;await o(n)}}
const savLate=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(new Error('trop long')),ms))]);
const savHas=d=>!!d&&(typeof d.exists==='function'?d.exists():d.exists!==false);
/* relit la copie du compte (autre appareil) et la réunit */
async function savPull(){if(!Store.col||!SAV.uid)return false;const d=await savLate(Store.col.doc('progress').get(),12000);SAV.sync=Date.now();const v=savHas(d)&&d.data();if(!v||!v.s)return false;const ch=savTake(v);if(ch)refreshAll();return ch}
Store.saveProgress=async function(){this.saveLocal();if(!this.col)return;if(this.busy){this.dirty=true;return}this.busy=true;let ok=true;
 try{if(Date.now()-SAV.sync>9e4){await savPull();this.saveLocal()}await savLate(this.col.doc('progress').set(this.slotData()),15000);if(SAV.fail)setState('Sauvegarde : ton compte Claude');SAV.fail=0}
 catch(e){ok=false;SAV.fail++;setState('Sauvegarde : ce navigateur (compte injoignable, nouvel essai bientôt)')}
 this.busy=false;if(!ok){this.dirty=false;clearTimeout(SAV.retry);SAV.retry=setTimeout(()=>Store.saveProgress(),Math.min(12e4,5000*2**SAV.fail));return}
 if(this.dirty){this.dirty=false;this.saveProgress()}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(savLocalMerge())refreshAll();if(Store.col&&Date.now()-SAV.sync>8000)savPull().then(ch=>{if(ch)Store.saveProgress()}).catch(()=>{})});
/* démarrage : le compte Claude, réuni avec ce navigateur */
initStore=async function(){const again=()=>{if(!Store.col&&(SAV.tries=(SAV.tries||0)+1)<6)setTimeout(initStore,2e4*SAV.tries)};
 for(let i=0;i<15&&!(window.claude&&typeof window.claude.use==='function');i++)await new Promise(r=>setTimeout(r,200));
 if(!(window.claude&&typeof window.claude.use==='function'))return;
 try{const[db,user]=await savLate(Promise.all([window.claude.use('db'),window.claude.use('user')]),10000);
  if(user){try{Store.owner=!!(await user.isOwner())}catch(e){}if(Store.owner)$('creatorBox').hidden=false}if(!db||!user)return;const id=await user.id();if(!id)return;const col=db.collection('data/users/'+id);
  const snap=await savLate(col.limit(200).get(),10000);await savStart(id,col,snap)}
 catch(e){setState('Sauvegarde : ce navigateur (compte injoignable pour le moment)');again()}};
async function savStart(id,col,snap){let v=null,old=null;const cu={};
 for(const doc of snap.docs||[]){const d=doc.data()||{};if(doc.id==='progress'){if(d.s)v=d;else if(Array.isArray(d.caught))old=d.caught}else if(/^m\d+$/.test(doc.id)){const n=+doc.id.slice(1),s=sanitize(d);if(s&&n>=1&&n<=DEXN)cu[n]=s}}
 const me=Store.slotData(),other=!!me.uid&&me.uid!==id,mine=me.uid===id||(!me.uid&&[1,2,3].some(n=>me.at[n]>0||me.wiped[n]>0));
 SAV.uid=id;SAV.sync=Date.now();
 if(v){const m=mine?mergeSave(me,v):v;m.slot=mine?Store.slot:v.slot;m.uid=id;Store.readSlots(m);SAV.uid=id}
 else if(other){Store.readSlots({s:{},uid:id});Store.custom={}}
 else if(old)old.forEach(i=>{if(+i>=1&&+i<=DEXN)Store.slots[1][+i]=true});
 const first=!v&&!old&&snap.empty!==false&&!Object.keys(cu).length;
 if(first&&!other){for(const k of Object.keys(Store.custom)){try{await col.doc('m'+k).set(Store.custom[k])}catch(e){}}}else Store.custom=cu;
 Store.col=col;setState('Sauvegarde : ton compte Claude');rebuild();refreshAll();
 if(!v||[1,2,3].some(n=>savPart(Store.slotData(),n)!==savPart(v,n)))Store.saveProgress();else Store.saveLocal()}
