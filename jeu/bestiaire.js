/* Capture Donjon — jeu/bestiaire.js */
/* ================= bestiaire & éditeur ================= */
const $=id=>document.getElementById(id);
const edEl=$('ed'),boxEl=$('box'),grid=$('grid');
const overlayOpen=()=>!edEl.hidden||!boxEl.hidden||!$('dataBox').hidden||!$('savePanel').hidden;
function setState(t){$('saveState').textContent=t}
Store.loadLocal=function(){try{const c=JSON.parse(localStorage.getItem('cd.custom')||'{}');for(const k in c){const s=sanitize(c[k]);if(s&&+k>=1&&+k<=151)this.custom[+k]=s}const sv=JSON.parse(localStorage.getItem('cd.slots')||'null');if(sv&&sv.s)this.readSlots(sv);else{const p=JSON.parse(localStorage.getItem('cd.caught')||'[]');if(Array.isArray(p))p.forEach(i=>{if(+i>=1&&+i<=151)this.slots[1][+i]=true})}}catch(e){}};
Store.readSlots=function(v){for(const n of[1,2,3]){const a=v.s&&v.s[n];this.slots[n]={};if(Array.isArray(a))a.forEach(i=>{if(+i>=1&&+i<=151)this.slots[n][+i]=true})}for(const n of[1,2,3]){const a=v.seen&&v.seen[n];this.seenSlots[n]={};if(Array.isArray(a))a.forEach(i=>{if(+i>=1&&+i<=151)this.seenSlots[n][+i]=true})}for(const n of[1,2,3]){const a=v.sh&&v.sh[n];this.shinySlots[n]={};if(Array.isArray(a))a.forEach(i=>{if(+i>=1&&+i<=151)this.shinySlots[n][+i]=true})}this.slot=[1,2,3].includes(+v.slot)?+v.slot:1;this.caught=this.slots[this.slot];this.seen=this.seenSlots[this.slot];this.shiny=this.shinySlots[this.slot];for(const n of[1,2,3]){const a=v.kn&&v.kn[n];this.knowSlots[n]={};if(Array.isArray(a))a.forEach(k=>{if(typeof k==='string'&&k.length<40)this.knowSlots[n][k]=true})}this.know=this.knowSlots[this.slot];achSlotLoad(v,this.slot);for(const n of[1,2,3])this.runs[n]=sanitizeRun(v.runs&&v.runs[n])};
Store.slotData=function(){return{...achSlotData(),slot:this.slot,kn:{1:Object.keys(this.knowSlots[1]),2:Object.keys(this.knowSlots[2]),3:Object.keys(this.knowSlots[3])},sh:{1:Object.keys(this.shinySlots[1]).map(Number),2:Object.keys(this.shinySlots[2]).map(Number),3:Object.keys(this.shinySlots[3]).map(Number)},seen:{1:Object.keys(this.seenSlots[1]).map(Number),2:Object.keys(this.seenSlots[2]).map(Number),3:Object.keys(this.seenSlots[3]).map(Number)},s:{1:Object.keys(this.slots[1]).map(Number),2:Object.keys(this.slots[2]).map(Number),3:Object.keys(this.slots[3]).map(Number)},runs:{1:this.runs[1],2:this.runs[2],3:this.runs[3]}}};
Store.saveLocal=function(){try{localStorage.setItem('cd.custom',JSON.stringify(this.custom));localStorage.setItem('cd.slots',JSON.stringify(this.slotData()))}catch(e){}};
Store.saveCustom=async function(id,rec){this.custom[id]=rec;this.saveLocal();if(this.col){try{await this.col.doc('m'+id).set(rec);setState('Sauvegarde : ton compte Claude')}catch(e){setState('Sauvegarde sur ce navigateur seulement (compte injoignable)')}}};
Store.removeCustom=async function(id){delete this.custom[id];this.saveLocal();if(this.col){try{await this.col.doc('m'+id).delete()}catch(e){}}};
Store.busy=false;Store.dirty=false;
Store.saveProgress=async function(){this.saveLocal();if(!this.col)return;if(this.busy){this.dirty=true;return}this.busy=true;try{await this.col.doc('progress').set(this.slotData())}catch(e){}this.busy=false;if(this.dirty){this.dirty=false;this.saveProgress()}};
async function initStore(){
 for(let i=0;i<15&&!(window.claude&&typeof window.claude.use==='function');i++)await new Promise(r=>setTimeout(r,200));
 if(!(window.claude&&typeof window.claude.use==='function'))return;
 const late=ms=>new Promise(r=>setTimeout(()=>r('late'),ms));
 try{const got=await Promise.race([Promise.all([window.claude.use('db'),window.claude.use('user')]),late(10000)]);if(got==='late')return;
  const[db,user]=got;if(user){try{Store.owner=!!(await user.isOwner())}catch(e){}if(Store.owner)$('creatorBox').hidden=false}if(!db||!user)return;const id=await user.id();if(!id)return;const col=db.collection('data/users/'+id);
  const snap=await Promise.race([col.limit(200).get(),late(10000)]);if(snap==='late'){setState('Sauvegarde : ce navigateur (compte injoignable pour le moment)');return}
  Store.col=col;
  if(snap.empty){for(const k of Object.keys(Store.custom)){try{await col.doc('m'+k).set(Store.custom[k])}catch(e){}}if([1,2,3].some(n=>Object.keys(Store.slots[n]).length))Store.saveProgress()}
  else{const cu={},ca={};for(const doc of snap.docs){const v=doc.data()||{};if(doc.id==='progress'){if(v.s)ca.v=v;else if(Array.isArray(v.caught)){ca.old=v.caught}}else if(/^m\d+$/.test(doc.id)){const n=+doc.id.slice(1),s=sanitize(v);if(s&&n>=1&&n<=151)cu[n]=s}}
   Store.custom=cu;if(ca.v)Store.readSlots(ca.v);else if(ca.old)ca.old.forEach(i=>{if(+i>=1&&+i<=151)Store.slots[1][+i]=true});Store.saveLocal()}
  setState('Sauvegarde : ton compte Claude');rebuild();refreshAll()}
 catch(e){setState('Sauvegarde : ce navigateur')}}

for(const k of TK)$('fType').add(new Option(TYPES[k].n,k));for(const k of TIK)$('fTier').add(new Option(TIERS[k].n,k));
function buildGrid(){grid.textContent='';for(const d of DEX){const b=document.createElement('button');b.type='button';b.className='card';b.dataset.id=d.id;const c=document.createElement('canvas');c.width=144;c.height=144;
 const no=document.createElement('span'),nm=document.createElement('span'),tg=document.createElement('span');no.className='no';nm.className='nm';tg.className='tg';b.append(c,no,nm,tg);b.addEventListener('click',()=>{if(revealed(d.id))openEd(d.id)});b.addEventListener('mouseenter',()=>cardAnim(b,d.id));b.addEventListener('focus',()=>cardAnim(b,d.id));b.addEventListener('mouseleave',()=>cardStop(b,d.id));b.addEventListener('blur',()=>cardStop(b,d.id));grid.append(b);updateCard(d.id)}applyFilter()}
let cardRaf=0,cardOn=null;function cardAnim(b,id){const d=sp(id);if(!revealed(id)||!hasAnim(d))return;cardOn=b;cancelAnimationFrame(cardRaf);const g=b.querySelector('canvas').getContext('2d'),t0=performance.now();const seq=[['front',0],['side',0],['back',0],['side',1]];
 (function f(){if(cardOn!==b)return;const t=(performance.now()-t0)/1000,[dir,fl]=seq[Math.floor(t/1.3)%4];g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,72,72);drawMon(g,sp(id),36,46,1.05,{dir,flip:fl,walk:true});cardRaf=requestAnimationFrame(f)})()}
function cardStop(b,id){if(cardOn===b){cardOn=null;cancelAnimationFrame(cardRaf)}updateCard(id)}
function greyMon(g,d){const oc=document.createElement('canvas');oc.width=oc.height=144;const og=oc.getContext('2d');og.setTransform(2,0,0,2,0,0);drawMon(og,d,36,46,1.05,{still:true,dir:'front',noShadow:true});const im=og.getImageData(0,0,144,144),a=im.data;for(let i=0;i<a.length;i+=4){const v=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)*.55+20;a[i]=a[i+1]=a[i+2]=v}og.putImageData(im,0,0);g.setTransform(1,0,0,1,0,0);g.drawImage(oc,0,0)}
function updateCard(id){const b=grid.querySelector(`[data-id="${id}"]`);if(!b)return;const d=sp(id),g=b.querySelector('canvas').getContext('2d'),rv=revealed(id),sn=seenMon(id);g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,72,72);
 b.classList.toggle('locked',!rv);b.classList.toggle('unseen',!sn);
 if(!rv){if(sn)greyMon(g,d);else{g.setTransform(2,0,0,2,0,0);g.fillStyle='#241c30';g.beginPath();g.arc(36,38,22,0,7);g.fill();g.fillStyle='#5d5470';g.font='700 30px Pixelify Sans, sans-serif';g.textAlign='center';g.fillText('?',36,49)}
  b.querySelector('.no').textContent='#'+String(id).padStart(3,'0');b.querySelector('.nm').textContent='???';const tg=b.querySelector('.tg');tg.textContent=sn?tname(d):'Inconnue';tg.style.color=sn?TYPES[d.type].c:'#6d6380';
  b.setAttribute('aria-label',`Créature numéro ${id}, ${sn?'aperçue, '+tname(d)+', pas encore capturée':'inconnue'}`);b.title=sn?'Capture-la pour découvrir ses détails':'Pas encore rencontrée';return}
 b.title=Store.shiny&&Store.shiny[id]?'✦ Capturée en chromatique':'';drawMon(g,d,36,46,1.05,{still:true,sh:!!(Store.shiny&&Store.shiny[id])});if(Store.shiny&&Store.shiny[id]){g.fillStyle='#ffd84a';g.font='700 14px sans-serif';g.textAlign='right';g.fillText('✦',68,16)}
 b.querySelector('.no').textContent='#'+String(id).padStart(3,'0')+(Store.shiny&&Store.shiny[id]?' ✦':'')+(Store.custom[id]?' · modifiée':'');b.querySelector('.nm').textContent=d.name;const tg=b.querySelector('.tg');tg.textContent=tname(d)+' · '+TIERS[d.tier].n;tg.style.color=TYPES[d.type].c;
 b.classList.toggle('caught',!!Store.caught[id]);b.setAttribute('aria-label',`${d.name}, numéro ${id}, ${tname(d)}, ${TIERS[d.tier].n}${Store.caught[id]?', capturée':''}. Modifier`)}
function refreshAll(){for(const d of DEX)updateCard(d.id);updCount();applyFilter()}
function updCount(){setTimeout(()=>{try{encyRender()}catch(_){}},0);const nc=Object.keys(Store.caught).length,ns=new Set([...Object.keys(Store.seen),...Object.keys(Store.caught)]).size;$('dexCount').textContent=`Sauvegarde ${Store.slot} · ${ns}/151 rencontrées · ${nc}/151 capturées`}
function switchSlot(n){if(Store.slot===n)return;Store.slot=n;Store.caught=Store.slots[n];Store.seen=Store.seenSlots[n];Store.shiny=Store.shinySlots[n];Store.know=Store.knowSlots[n];Store.ach=Store.achSlots[n];Store.stat=Store.statSlots[n];setTimeout(encyRender,0);Store.saveProgress();if(G.team)G={mode:'home',msel:0};refreshAll()}
async function eraseSlot(n){Store.slots[n]={};Store.seenSlots[n]={};Store.shinySlots[n]={};Store.knowSlots[n]={};Store.achSlots[n]={};Store.statSlots[n]={};Store.runs[n]=null;if(Store.slot===n){Store.caught=Store.slots[n];Store.seen=Store.seenSlots[n];Store.shiny=Store.shinySlots[n];Store.know=Store.knowSlots[n];Store.ach=Store.achSlots[n];Store.stat=Store.statSlots[n]}setTimeout(encyRender,0);await Store.saveProgress();if(G.team&&Store.slot===n)G={mode:'home',msel:0};refreshAll()}
async function resetLooks(){for(const id of Object.keys(Store.custom))await Store.removeCustom(+id);rebuild();refreshAll()}
function applyFilter(){const q=$('q').value.trim().toLowerCase(),ft=$('fType').value,fr=$('fTier').value,fm=$('fMod').checked,fc=$('fCaught').checked;let n=0;
 for(const b of grid.children){const d=sp(+b.dataset.id);const rv=revealed(d.id),sn=seenMon(d.id);const ok=(!q||(rv&&d.name.toLowerCase().includes(q))||String(d.id)===q.replace(/^#?0*/,''))&&(!ft||(sn&&(d.type===ft||d.type2===ft)))&&(!fr||(rv&&d.tier===fr))&&(!fm||(rv&&Store.custom[d.id]))&&(!fc||Store.caught[d.id]);b.hidden=!ok;if(ok)n++}$('noRes').hidden=n>0}
['q','fType','fTier','fMod','fCaught'].forEach(i=>$(i).addEventListener('input',applyFilter));$('fCreator').addEventListener('input',e=>{Store.creator=Store.owner&&e.target.checked;refreshAll()});

function weakText(d){const w=[],r=[],z=[];for(const a of TK){const e=effOn(a,d);if(e>1)w.push(TD[a].n+(e>2?' ×4':''));else if(e===0)z.push(TD[a].n);else if(e<1)r.push(TD[a].n)}
 return'Faible contre : '+(w.join(', ')||'rien')+(r.length?' · Résiste : '+r.join(', '):'')+(z.length?' · Immunisé : '+z.join(', '):'')}
{const t=$('typeChart'),ab=k=>TD[k].n.slice(0,3);let h='<tr><th class="rh" style="color:var(--mut)">Att. \\ Déf.</th>'+TK.map(k=>`<th style="background:${TD[k].c}" title="${TD[k].n}">${ab(k)}</th>`).join('')+'</tr>';
 for(const a of TK)h+=`<tr><th class="rh" style="background:${TD[a].c}">${TD[a].n}</th>`+TK.map(d=>{const e=EFF[a][d];return`<td class="${e===2?'x2':e===.5?'xh':e===0?'x0':''}">${e===2?'2':e===.5?'½':e===0?'0':''}</td>`}).join('')+'</tr>';t.innerHTML=h}
const FOE_G2=[['normal','Marche vers toi','Ligne de visée qui se fige en rouge','Rayon très rapide'],['feu','Garde ses distances','Lueur orange','3 boules de feu, flammes au sol'],['eau','Dérive, nage','—','Bulles lentes, éclatables'],['plante','Lent','Feuille qui tourne sur sa tête','Feuille qui traverse les rochers'],
 ['elec','Fonce vers toi','Étincelles et cercle pointillé','Anneau électrique'],['glace','Lent','Halo de givre','Pic de glace qui laisse un bloc 4 s'],['combat','Marche vers toi','Recule, poings rouges, couloir de charge','Charge, s\'assomme contre un obstacle'],['poison','Erre, laisse des flaques','Ombre violette à ta position','Crachat qui crée une flaque toxique'],
 ['sol','Avance sous terre (intouchable)','Butte et fissures','Ressort avec une onde de choc'],['vol','Zigzag, au-dessus de tout','« ! » rouge','Piqué'],['psy','Se téléporte','Halo rose à l\'arrivée','Orbes chercheurs'],['insecte','En groupe, rapide','Bourdonne','3 dards rapides'],
 ['roche','Très lent, résistant','Ombre qui grandit, rocher qui tombe','Impact là où tu étais'],['spectre','Traverse tout, devient flou (intouchable)','Clignote avant de devenir flou','Tirs ondulants'],['dragon','Lent, puis bond','Braises à la gueule','Souffle en cône'],['tenebres','Presque invisible, deux yeux rouges','Les yeux s\'allument, « ! »','Attaque éclair de près'],
 ['acier','Avance en pivotant lentement vers toi','Bouclier qui brille','Disque qui rebondit ; son bouclier ne couvre que sa face : contourne-le'],['fee','Flotte','Étincelles roses','Spirale d\'étoiles']];
{const G2=FOE_G2; $('foeGuide').innerHTML='<tr><th>Type</th><th>Déplacement</th><th>Annonce</th><th>Attaque</th></tr>'+G2.map(([k,...c])=>`<tr><td style="color:${TD[k].c}">${TD[k].n}</td>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}
/* éditeur */
let E=null,lastFocus=null;
const sf=$('shapeFields');for(const k in SHAPES){const l=document.createElement('label');l.textContent=SHL[k];const s=document.createElement('select');s.id='ed_'+k;for(const v of SHAPES[k])s.add(new Option(SHN[v],v));l.append(s);sf.append(l);s.addEventListener('input',()=>{E.d.look[k]=s.value})}
for(const k of TK)$('edType').add(new Option(TYPES[k].n,k));$('edType2').add(new Option('Aucun',''));for(const k of TK)$('edType2').add(new Option(TYPES[k].n,k));for(const k of TIK)$('edTier').add(new Option(TIERS[k].n,k));
function openEd(id){const d=sp(id);if(edEl.hidden)lastFocus=document.activeElement;stKey='';E={id,d:JSON.parse(JSON.stringify({name:d.name,type:d.type,type2:d.type2||null,tier:d.tier,look:d.look,pix:d.pix||{pal:[...DEFPAL],d:'.'.repeat(1024)},skin:d.skin,img:d.img})),tool:'pen',col:2,sym:false,imgFile:null};E.arr=E.d.pix.d.split('');
 edEl.hidden=false;fillForm();buildPal();drawPix();setTab(d.skin==='pixel'?'P':d.skin==='image'?'I':'F');showImgInfo();setMode('view')}
function closeEd(){edEl.hidden=true;E=null;if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function fillForm(){const d=E.d;$('edTitle').textContent=`#${String(E.id).padStart(3,'0')} · ${d.name}`;$('edName').value=d.name;$('edType').value=d.type;$('edType2').value=d.type2||'';$('edTier').value=d.tier;$('edC1').value=d.look.c1;$('edC2').value=d.look.c2;$('edSize').value=d.look.size;for(const k in SHAPES)$('ed_'+k).value=d.look[k];$('edSkin').value=d.skin;$('pxSym').setAttribute('aria-pressed',E.sym)}
$('edName').addEventListener('input',e=>{E.d.name=e.target.value;$('edTitle').textContent=`#${String(E.id).padStart(3,'0')} · ${e.target.value||'…'}`});
$('edType').addEventListener('input',e=>{E.d.type=e.target.value;if(E.d.type2===E.d.type){E.d.type2=null;$('edType2').value=''}});$('edType2').addEventListener('input',e=>{E.d.type2=e.target.value&&e.target.value!==E.d.type?e.target.value:null;e.target.value=E.d.type2||''});$('edTier').addEventListener('input',e=>E.d.tier=e.target.value);
$('edC1').addEventListener('input',e=>E.d.look.c1=e.target.value);$('edC2').addEventListener('input',e=>E.d.look.c2=e.target.value);$('edSize').addEventListener('input',e=>E.d.look.size=+e.target.value);
$('edSkin').addEventListener('input',e=>E.d.skin=e.target.value);
const setSkin=v=>{E.d.skin=v;$('edSkin').value=v};
$('edRand').addEventListener('click',()=>{E.d.look=randomLook(E.d.type,E.d.tier,Math.random);E.d.skin='formes';fillForm()});
$('edReset').addEventListener('click',async()=>{const id=E.id;await Store.removeCustom(id);rebuild();updateCard(id);updCount();applyFilter();openEd(id)});
$('edClose').addEventListener('click',closeEd);$('edCancel').addEventListener('click',()=>{const id=E.id;openEd(id)});
const edStep=dir=>{let id=E.id;for(let k=0;k<151;k++){id=id+dir;if(id<1)id=151;if(id>151)id=1;if(revealed(id))return openEd(id)}};$('edPrevB').addEventListener('click',()=>edStep(-1));$('edNextB').addEventListener('click',()=>edStep(1));
$('edSave').addEventListener('click',async()=>{const id=E.id,d=E.d,file=E.imgFile,pixd=E.arr.join(''),hasPix=/[0-9a-f]/.test(pixd),local=d.img&&d.img.local;setMode('view');
 let img=d.img;if(file){setState('Envoi de l\'image…');img=await storeImage(file);if(img&&local){const e=imgCache.get(local);if(e&&img.a)imgCache.set('/_blob/'+img.a,e)}}else if(local)img=null;
 const rec=sanitize({name:d.name||sp(id).name,type:d.type,type2:d.type2||null,tier:d.tier,look:d.look,pix:hasPix?{pal:d.pix.pal,d:pixd}:null,skin:d.skin,img});await Store.saveCustom(id,rec);rebuild();updateCard(id);updCount();applyFilter();if(E&&E.id===id&&!edEl.hidden)openEd(id)});
/* ---- fiche détaillée (lecture) ; l'éditeur ne s'ouvre qu'avec « Modifier l'apparence » ---- */
let ctx0=null;
function setMode(m){if(!E)return;E.mode=m;$('edView').hidden=m!=='view';$('edEdit').hidden=m!=='edit';$('edStats').hidden=m==='view';
 if(m==='view'){renderView();const b=$('edModB');if(b)b.focus()}else $('edName').focus()}
const SHOTN={single:'Tir simple',duo:'Double tir',bounce:'Tir rebondissant',big:'Gros projectile',rapid:'Rafale rapide',punch:'Coup de poing',home:'Tir à tête chercheuse',twin:'Tirs jumeaux',pierce:'Tir perçant'};
let statMax=null;
function stMax(){if(statMax)return statMax;const m={hp:0,spd:0,dmg:0,cad:0,ss:0,rng:0};for(let i=1;i<=151;i++){const s=sp(i).st;m.hp=Math.max(m.hp,s.hp);m.spd=Math.max(m.spd,s.spd);m.dmg=Math.max(m.dmg,s.dmg);m.cad=Math.max(m.cad,1/s.rate);m.ss=Math.max(m.ss,s.ss);m.rng=Math.max(m.rng,s.ss*s.range)}return statMax=m}
function evoChain(id){const e=EVO[id],root=e.root;if(root===133)return{line:[133],branch:[134,135,136]};const l=[];for(let i=root;i<root+e.len;i++)l.push(i);return{line:l,branch:null}}
function monThumb(id,sh){const c=document.createElement('canvas');c.width=c.height=144;const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);const d=sp(id);
 if(revealed(id))drawMon(g,d,36,46,1.05,{still:true,dir:'front',sh});else if(seenMon(id))greyMon(g,d);else{g.fillStyle='#241c30';g.beginPath();g.arc(36,38,22,0,7);g.fill();g.fillStyle='#5d5470';g.font='700 30px sans-serif';g.textAlign='center';g.fillText('?',36,49)}return c}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function typeChip(t){const c=el('span','chip',TD[t].n);c.style.background=TD[t].c;return c}
function renderView(){const v=$('edView'),id=E.id,d=sp(id),st=d.st,M=stMax(),cap=!!Store.caught[id],shc=!!(Store.shiny&&Store.shiny[id]);v.textContent='';
 // identité
 {const s=el('div','vsec'),c=el('div','chips');[d.type,d.type2].filter(Boolean).forEach(t=>c.append(typeChip(t)));const ti=el('span','chip o',TIERS[d.tier].n);ti.style.color=TIERS[d.tier].c;c.append(ti);
  c.append(el('span','chip o',cap?'✓ Capturée':'Pas encore capturée'));if(shc){const x=el('span','chip o','✦ Capturée en chromatique');x.style.color='#ffd84a';c.append(x)}s.append(c);
  if(shc){const tg=el('div','shtg');tg.style.marginTop='10px';[['Normal',false],['✦ Chromatique',true]].forEach(([n,val])=>{const b=el('button',null,n);b.type='button';b.setAttribute('aria-pressed',!!E.sh===val);b.addEventListener('click',()=>{E.sh=val;renderView()});tg.append(b)});s.append(tg)}
  v.append(s)}
 // statistiques de base
 {const s=el('div','vsec');s.append(el('h4',null,'Statistiques de base'));const tc=TD[d.type].c;
  const rows=[['PV',st.hp,M.hp,`${st.hp}`],['Vitesse',st.spd,M.spd,`${Math.round(st.spd)}`],['Force',st.dmg,M.dmg,st.dmg.toFixed(2)],['Cadence de tir',1/st.rate,M.cad,`${(1/st.rate).toFixed(1)} /s`],['Vitesse des tirs',st.ss,M.ss,`${Math.round(st.ss)}`],['Portée',st.ss*st.range,M.rng,`${Math.round(st.ss*st.range)}`]];
  for(const[n,val,mx,txt]of rows){const r=el('div','st'),bar=el('div','bar'),i=el('i');i.style.width=Math.max(4,Math.round(val/mx*100))+'%';i.style.background=tc;bar.append(i);r.append(el('span',null,n),bar,el('b',null,txt));s.append(r)}
  const sh=el('p','wk');sh.append(el('b',null,'Tir :'),document.createTextNode(SHOTN[st.shot]||st.shot));s.append(sh);v.append(s)}
 // évolutions
 {const s=el('div','vsec');s.append(el('h4',null,'Évolutions'));const ch=evoChain(id),w=el('div','evo');
  const node=i=>{const b=el('button');b.type='button';b.setAttribute('aria-current',i===id);b.append(monThumb(i,E.sh&&i===id),el('span',null,revealed(i)?`#${String(i).padStart(3,'0')} ${sp(i).name}`:`#${String(i).padStart(3,'0')} ???`));if(revealed(i)&&i!==id)b.addEventListener('click',()=>openEd(i));else b.disabled=i!==id&&!revealed(i);return b};
  const arrow=t=>{const a=el('div','ar');a.innerHTML='';a.append(document.createTextNode('→'),el('br'),document.createTextNode(t));return a};
  if(ch.line.length===1&&!ch.branch)w.append(el('span','wk','Cette créature n\'évolue pas.'));
  else{ch.line.forEach((i,k)=>{if(k)w.append(arrow(`Nv ${evoLevel(ch.line[k-1])}`));w.append(node(i))});
   if(ch.branch){const bx=el('div');bx.style.display='grid';bx.style.gap='6px';const lab={134:'Ondes (breloque Eau)',135:'Étincelles (breloque Électrik)',136:'Braises (breloque Feu)'};ch.branch.forEach(i=>{const r=el('div','evo');r.append(arrow(`Nv ${evoLevel(133)}`),node(i),el('span','wk',`en tenant ${BRE[{134:'t_eau',135:'t_elec',136:'t_feu'}[i]][0]} (sinon au hasard)`));bx.append(r)});w.append(bx)}}
  s.append(w);v.append(s)}
 // types
 {const s=el('div','vsec');s.append(el('h4',null,'Faiblesses et résistances'));const W2=[],R2=[],Z=[];for(const a of TK){const e=effOn(a,d);if(e>1)W2.push([a,e>2]);else if(e===0)Z.push(a);else if(e<1)R2.push(a)}
  for(const[lab,l]of[['Faible',W2.map(x=>x[0])],['Résiste',R2],['Immunisé',Z]]){if(!l.length&&lab!=='Faible')continue;const p=el('div','chips');p.style.margin='4px 0';p.append(el('b',null,lab+' :'));if(!l.length)p.append(el('span','wk','rien'));l.forEach(t=>{const c=typeChip(t);if(lab==='Faible'&&W2.find(x=>x[0]===t&&x[1]))c.textContent+=' ×4';p.append(c)});s.append(p)}v.append(s)}
 // pouvoirs
 {const s=el('div','vsec');s.append(el('h4',null,'Pouvoirs'));const P1=el('p','wk');P1.append(el('b',null,'Capacités :'),document.createTextNode(abList(d).map(i=>abGet(i).n).join(', ')||'—'));const P2=el('p','wk');P2.append(el('b',null,'Passifs :'),document.createTextNode(pasList(d).map(i=>pasGet(i).n).join(', ')||'—'));
  const P3=el('p','wk');P3.append(el('b',null,'Nouveau pouvoir aux niveaux :'),document.createTextNode(learnLevels(d).slice(0,8).join(', ')+'…'));
  const P4=el('p','wk');P4.append(el('b',null,'Jouée :'),document.createTextNode(PLAY[d.type]));const P5=el('p','wk');P5.append(el('b',null,'Familier :'),document.createTextNode(FAM[d.type]));s.append(P1,P2,P3,P4,P5);v.append(s)}
 // bouton modifier
 {const r=el('div','row');r.style.justifyContent='flex-end';const b=el('button',null,'✎ Modifier l\'apparence');b.type='button';b.id='edModB';b.addEventListener('click',()=>setMode('edit'));r.append(b);v.append(r)}}
function setTab(t){for(const k of'FPI'){$('tab'+k).setAttribute('aria-selected',t===k);$('p'+k).hidden=t!==k}}
for(const k of'FPI')$('tab'+k).addEventListener('click',()=>setTab(k));
let stKey='';
function renderEd(){if(!E||edEl.hidden)return;const c=$('edPrev'),g=c.getContext('2d'),d={...E.d,id:E.id,pix:{pal:E.d.pix.pal,d:E.arr.join('')}};if(d.skin==='pixel'&&!/[0-9a-f]/.test(d.pix.d))d.skin='formes';
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,600,600);drawMon(g,d,300,330,8,{sh:E.mode==='view'&&E.sh});if(E.mode==='view'&&E.sh)shinySparkle(300,330,8,performance.now()/1000,g);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,520,600,80);drawMon(g,d,540,560,1.3);
 g.fillStyle='#b3a6c6';g.font=F(22);g.textAlign='left';g.fillText('Taille en jeu →',24,568);
 {const an=hasAnim(d),box=$('edAnimBox');if(box.hidden===an)box.hidden=!an;if(an){const ac=$('edAnim'),ag=ac.getContext('2d');ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,0,600,210);ag.fillStyle='#1c1626';ag.fillRect(0,0,600,210);
  ag.fillStyle='#f2c14e';ag.font=F(17,700);ag.textAlign='left';ag.fillText('Animation de marche',16,26);
  [['front','De face'],['back','De dos'],['side','Profil droit'],['side','Profil gauche',1]].forEach(([dir,lab,fl],i)=>{const x=75+i*150;ag.fillStyle='rgba(0,0,0,.25)';ag.fillRect(x-62,38,124,134);drawMon(ag,d,x,132,2.1,{dir,flip:fl,walk:true,noShadow:false,sh:E.mode==='view'&&E.sh});ag.fillStyle='#b3a6c6';ag.font=F(15);ag.textAlign='center';ag.fillText(lab,x,196)})}}
 if(!$('pI').hidden){const ic=$('imgPrev'),ig=ic.getContext('2d');ig.clearRect(0,0,480,480);for(let y=0;y<480;y+=30)for(let x=0;x<480;x+=30){ig.fillStyle=(x+y)/30%2?'#241c30':'#1c1626';ig.fillRect(x,y,30,30)}
  const e=E.d.img&&loadImg(imgSrc(E.d));if(e&&e.st==='ok'){const fr=imgFrame(e,performance.now()/1000),k=Math.min(440/e.w,440/e.h),w=e.w*k,h=e.h*k;ig.imageSmoothingEnabled=Math.max(e.w,e.h)>64;ig.drawImage(fr,240-w/2,240-h/2,w,h)}}
 const k=E.id+E.d.type+E.d.type2+E.d.tier;if(k!==stKey){stKey=k;const st=evoBoost(E.id,statsOf({...E.d,id:E.id}));$('edStats').textContent='';[`${tname(E.d)} · ${TIERS[E.d.tier].n} · ${st.hp} PV de base`,(()=>{const b=BASE[E.id-1];return b.stage>1?`Stade ${b.stage} de sa lignée (commence au #${String(b.root).padStart(3,'0')} ${sp(b.root).name})`:EVO[E.id].len>1?'Premier stade de sa lignée':'Pas de lignée d\'évolution'})(),weakText(E.d),`Jouée : ${PLAY[E.d.type]}`,`Familier : ${FAM[E.d.type]}`,Store.caught[E.id]?'Déjà capturée':'Pas encore capturée'].forEach(t=>{const s=document.createElement('span');s.textContent=t;$('edStats').append(s)})}}
setInterval(renderEd,33);
/* pixel art */
const px=$('px'),pg=px.getContext('2d');
function buildPal(){const p=$('pal');p.textContent='';E.d.pix.pal.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.setAttribute('aria-label','Couleur '+(i+1));b.setAttribute('aria-pressed',i===E.col);b.addEventListener('click',()=>{E.col=i;if(E.tool==='erase'||E.tool==='pick')setTool('pen');buildPal()});p.append(b)});$('palC').value=E.d.pix.pal[E.col]}
$('palC').addEventListener('input',e=>{E.d.pix.pal[E.col]=e.target.value;$('pal').children[E.col].style.background=e.target.value;drawPix()});
function setTool(t){E.tool=t;for(const b of $('tools').children)b.setAttribute('aria-pressed',b.dataset.t===t)}
$('tools').addEventListener('click',e=>{const t=e.target.closest('button');if(t)setTool(t.dataset.t)});
$('pxSym').addEventListener('click',()=>{E.sym=!E.sym;$('pxSym').setAttribute('aria-pressed',E.sym);drawPix()});
function drawPix(){const s=24;pg.clearRect(0,0,768,768);for(let i=0;i<1024;i++){const x=i%32,y=i/32|0,ch=E.arr[i];pg.fillStyle=ch==='.'?((x+y)%2?'#241c30':'#1c1626'):E.d.pix.pal[parseInt(ch,16)];pg.fillRect(x*s,y*s,s,s)}
 pg.strokeStyle='rgba(255,255,255,.06)';pg.lineWidth=1;for(let i=1;i<32;i++){pg.beginPath();pg.moveTo(i*s+.5,0);pg.lineTo(i*s+.5,768);pg.moveTo(0,i*s+.5);pg.lineTo(768,i*s+.5);pg.stroke()}
 if(E.sym){pg.strokeStyle='rgba(242,193,78,.6)';pg.lineWidth=2;pg.beginPath();pg.moveTo(384,0);pg.lineTo(384,768);pg.stroke()}}
function cellOf(e){const b=px.getBoundingClientRect();return[clamp(Math.floor((e.clientX-b.left)/b.width*32),0,31),clamp(Math.floor((e.clientY-b.top)/b.height*32),0,31)]}
function fill(x,y,ch){const from=E.arr[y*32+x];if(from===ch)return;const st=[[x,y]];while(st.length){const[a,b]=st.pop();if(a<0||a>31||b<0||b>31||E.arr[b*32+a]!==from)continue;E.arr[b*32+a]=ch;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}}
function applyAt(x,y){const ch=E.tool==='erase'?'.':E.col.toString(16);
 if(E.tool==='pick'){const c=E.arr[y*32+x];if(c!=='.'){E.col=parseInt(c,16);setTool('pen');buildPal()}return}
 if(E.tool==='fill'){fill(x,y,ch);if(E.sym)fill(31-x,y,ch)}else{E.arr[y*32+x]=ch;if(E.sym)E.arr[y*32+31-x]=ch}
 if(E.d.skin!=='pixel')setSkin('pixel');drawPix()}
let drawing=false;
px.addEventListener('pointerdown',e=>{drawing=true;px.setPointerCapture(e.pointerId);applyAt(...cellOf(e))});
px.addEventListener('pointermove',e=>{if(drawing&&(E.tool==='pen'||E.tool==='erase'))applyAt(...cellOf(e))});
px.addEventListener('pointerup',()=>drawing=false);px.addEventListener('pointercancel',()=>drawing=false);
$('pxClear').addEventListener('click',()=>{E.arr.fill('.');drawPix()});
function fromImageData(im){const cnt=new Map();for(let i=0;i<1024;i++){if(im[i*4+3]<110)continue;const k=(im[i*4]>>4)<<8|(im[i*4+1]>>4)<<4|im[i*4+2]>>4,e=cnt.get(k)||{n:0,r:0,g:0,b:0};e.n++;e.r+=im[i*4];e.g+=im[i*4+1];e.b+=im[i*4+2];cnt.set(k,e)}
 const top=[...cnt.values()].sort((a,b)=>b.n-a.n).slice(0,16).map(e=>[e.r/e.n|0,e.g/e.n|0,e.b/e.n|0]);if(!top.length)return false;
 const pal=top.map(c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''));while(pal.length<16)pal.push(DEFPAL[pal.length]);
 const rgb=pal.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
 for(let i=0;i<1024;i++){if(im[i*4+3]<110){E.arr[i]='.';continue}let best=0,bd=1e9;for(let j=0;j<16;j++){const c=rgb[j],d=(c[0]-im[i*4])**2+(c[1]-im[i*4+1])**2+(c[2]-im[i*4+2])**2;if(d<bd){bd=d;best=j}}E.arr[i]=best.toString(16)}
 E.d.pix.pal=pal;E.col=0;setSkin('pixel');buildPal();drawPix();return true}
$('fromShape').addEventListener('click',()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const z=E.d.look.size||1;drawMon(g,{...E.d,id:E.id,skin:'formes'},16,20,.62/Math.max(1,z*.95),{still:true,noShadow:true});fromImageData(g.getImageData(0,0,32,32).data)});
$('pxImgB').addEventListener('click',()=>$('pxFile').click());
$('pxFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const bm=await createImageBitmap(f),c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),s=Math.min(32/bm.width,32/bm.height),w=bm.width*s,h=bm.height*s;g.drawImage(bm,(32-w)/2,(32-h)/2,w,h);if(!fromImageData(g.getImageData(0,0,32,32).data))alertBox('Image vide','Cette image ne contient aucun pixel opaque.')}catch(err){alertBox('Image illisible','Le fichier n\'a pas pu être lu comme une image.')}});
/* image importée */
let localN=0,assetsP=null;
function getAssets(){if(!assetsP)assetsP=(async()=>{if(!(window.claude&&typeof window.claude.use==='function'))return null;return Promise.race([window.claude.use('assets'),new Promise(r=>setTimeout(()=>r(null),10000))])})().catch(()=>null);return assetsP}
const toDataURL=blob=>new Promise((ok,ko)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=ko;fr.readAsDataURL(blob)});
function showImgInfo(t){if(t){$('imgInfo').textContent=t;return}const e=E.d.img&&loadImg(imgSrc(E.d));$('imgInfo').textContent=!E.d.img?'Aucune image pour cette créature. Choisis un fichier ou dépose-le ici.':e&&e.st==='err'?'Image introuvable : choisis-en une autre.':e&&e.frames&&e.frames.length>1?`GIF animé, ${e.frames.length} images.`:'Image en place.'}
async function pickImage(f){if(!f||!E)return;if(!/^image\/(png|jpeg|gif|webp)$/.test(f.type)){showImgInfo('Format non pris en charge : utilise PNG, JPEG, WebP ou GIF.');return}if(f.size>20*1024*1024){showImgInfo('Fichier trop lourd : 20 Mo maximum.');return}
 try{const dec=await decodeBytes(await f.arrayBuffer(),f.type),key='local:'+(++localN);imgCache.set(key,{...dec,st:'ok'});E.d.img={local:key};E.imgFile=f;setSkin('image');
  showImgInfo(`${f.name}${dec.frames.length>1?` · GIF animé, ${dec.frames.length} images`:''}. Il sera enregistré avec la créature.`)}catch(e){showImgInfo('Ce fichier n\'a pas pu être lu comme une image.')}}
async function storeImage(f){const as=await getAssets();
 if(as){for(let t=0;t<2;t++){try{const r=await as.upload(f);return{a:r.id}}catch(e){if(!e||e.code!=='store_unavailable')break;await new Promise(r=>setTimeout(r,900))}}}
 if(f.size<=150000)return{u:await toDataURL(f)};
 try{const bm=await createImageBitmap(f),s=Math.min(1,160/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  let u=c.toDataURL('image/png');if(u.length>200000)u=c.toDataURL('image/webp',.85);setState('Image enregistrée en version réduite et fixe : l\'envoi de fichiers n\'est pas disponible ici');return u.length<210000?{u}:null}catch(e){setState('L\'image n\'a pas pu être enregistrée');return null}}
$('imgPick').addEventListener('click',()=>$('imgFile').click());
$('imgFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';pickImage(f)});
$('imgDel').addEventListener('click',()=>{E.d.img=null;E.imgFile=null;if(E.d.skin==='image')setSkin('formes');showImgInfo()});
const dz=$('imgDrop');dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('over')});dz.addEventListener('dragleave',()=>dz.classList.remove('over'));
dz.addEventListener('drop',e=>{e.preventDefault();dz.classList.remove('over');pickImage(e.dataTransfer.files[0])});
/* export / import */
let boxMode='';
function alertBox(t,p,ta=''){boxMode='info';$('boxT').textContent=t;$('boxP').textContent=p;$('boxTa').value=ta;$('boxTa').hidden=!ta;$('boxOk').hidden=true;boxEl.hidden=false;$('boxCancel').focus()}
const exportText=()=>JSON.stringify({format:'capture-donjon-bestiaire',v:1,custom:Store.custom});
$('exp').addEventListener('click',async()=>{const t=exportText();try{await navigator.clipboard.writeText(t);setState(`Export copié (${Object.keys(Store.custom).length} créatures modifiées)`)}catch(e){alertBox('Copier l\'export','Sélectionne tout le texte ci-dessous et copie-le pour le garder ou le partager.',t);$('boxTa').select()}});
$('imp').addEventListener('click',()=>{boxMode='import';$('boxT').textContent='Importer un bestiaire';$('boxP').textContent='Colle ici un export de Capture Donjon. Les créatures qu\'il contient remplaceront tes versions actuelles.';$('boxTa').value='';$('boxTa').hidden=false;$('boxOk').hidden=false;boxEl.hidden=false;$('boxTa').focus()});
$('boxCancel').addEventListener('click',()=>{boxEl.hidden=true});
$('boxOk').addEventListener('click',async()=>{let o;try{o=JSON.parse($('boxTa').value)}catch(e){$('boxP').textContent='Ce texte n\'est pas un export valide.';return}
 if(!o||o.format!=='capture-donjon-bestiaire'||typeof o.custom!=='object'){$('boxP').textContent='Ce texte n\'est pas un export de Capture Donjon.';return}
 let n=0;$('boxOk').disabled=true;for(const k of Object.keys(o.custom)){const id=+k,s=sanitize(o.custom[k]);if(s&&id>=1&&id<=151){await Store.saveCustom(id,s);n++}}$('boxOk').disabled=false;
 rebuild();refreshAll();boxEl.hidden=true;setState(`${n} créature${n>1?'s':''} importée${n>1?'s':''}`)});
function confirmBtn(b,label,fn){if(b.dataset.armed){fn();return}b.dataset.armed='1';const t=b.textContent;b.textContent=label;setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t}},3500)}
function renderData(){const w=$('slotRows');w.textContent='';for(const n of[1,2,3]){const k=Object.keys(Store.slots[n]).length,row=document.createElement('div');row.className='row';row.style.margin='0 0 10px';
  const lab=document.createElement('span');lab.style.flex='1';lab.textContent=`Sauvegarde ${n}${Store.slot===n?' (active)':''} · ${k?k+'/151 capturées':'aucune capture'}${Store.runs[n]?' · partie en cours (couche '+Store.runs[n].floor+')':''}`;if(Store.slot===n)lab.style.color='var(--gold)';
  const use=document.createElement('button');use.type='button';use.textContent=Store.slot===n?'Active':'Choisir';use.disabled=Store.slot===n;use.addEventListener('click',()=>{switchSlot(n);renderData()});
  const del=document.createElement('button');del.type='button';del.textContent='Effacer';del.disabled=!k&&!Store.runs[n];del.addEventListener('click',()=>confirmBtn(del,'Confirmer l\'effacement ?',async()=>{await eraseSlot(n);renderData()}));row.append(lab,use,del);w.append(row)}
 const m=Object.keys(Store.custom).length;$('lookInfo').textContent=m?`${m} créature${m>1?'s':''} modifiée${m>1?'s':''} dans le bestiaire`:'Aucune apparence modifiée';$('resetLooks').disabled=!m}
$('dataB').addEventListener('click',()=>{renderData();$('dataBox').hidden=false;$('dataClose').focus()});
$('dataClose').addEventListener('click',()=>{$('dataBox').hidden=true});
$('resetLooks').addEventListener('click',e=>confirmBtn(e.currentTarget,'Confirmer : tout réinitialiser ?',async()=>{await resetLooks();renderData()}));
$('newRun').addEventListener('click',()=>{askNew();cv.focus()});
/* panneau de la sauvegarde : bestiaire et encyclopédie, ouverts depuis le menu de la sauvegarde */
function spTab(t){$('dex').hidden=t!=='dex';$('encyclo').hidden=t!=='ency';$('spDex').setAttribute('aria-pressed',t==='dex');$('spEncy').setAttribute('aria-pressed',t==='ency')}
function openPanel(t){$('spT').textContent=`Sauvegarde ${Store.slot}`;spTab(t);try{if(t==='ency')encyRender()}catch(_){}const P=$('savePanel');P.hidden=false;P.scrollTop=0;P.focus()}
function closePanel(){$('savePanel').hidden=true;try{$('game').focus()}catch(_){}}
$('spDex').addEventListener('click',()=>spTab('dex'));$('spEncy').addEventListener('click',()=>{spTab('ency');try{encyRender()}catch(_){}});$('spClose').addEventListener('click',closePanel);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('dataBox').hidden)$('dataBox').hidden=true;else if(!boxEl.hidden)boxEl.hidden=true;else if(!edEl.hidden)closeEd();else if(!$('savePanel').hidden){closePanel();e.stopPropagation()}}});
