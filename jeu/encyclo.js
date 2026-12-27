/* Capture Donjon — jeu/encyclo.js */
/* ================= encyclopédie : objets, breloques, capacités, passifs et tirs, vitamines =================
   Une entrée n'est révélée qu'une fois obtenue au moins une fois dans cet emplacement de sauvegarde ; sinon « ? ».
   Les parties en mode test ne révèlent rien. */
Store.knowSlots={1:{},2:{},3:{}};Store.know=Store.knowSlots[1];
let knowSaveT=null;
function know(k){if(!k||(typeof G!=='undefined'&&G.test))return;const kn=Store.know||(Store.know=Store.knowSlots[Store.slot||1]);if(kn[k])return;kn[k]=true;clearTimeout(knowSaveT);knowSaveT=setTimeout(()=>{Store.saveProgress();encyRender()},400)}
function knowSync(){if(!G||!G.team)return;for(const m of G.team.concat(G.pension?[G.pension]:[])){(m.ab||[]).forEach(id=>id&&know('c:'+id));(m.pas||[]).forEach(id=>know('c:'+id));if(m.held)know('b:'+m.held)}
 (G.charms||[]).forEach(k=>know('b:'+k));(G.cts||[]).forEach(id=>know('c:'+id));(G.vitKnown||[]).forEach(i=>know('v:'+i));if(G.egg)know('i:egg');if((G.keys||[]).length)know('i:key')}
const PICK_KNOW={coin:'coin',coin5:'coin5',heart:'heart',miniheart:'miniheart',ball:'basic',superball:'super',bomb:'bomb',pkey:'pkey',key:'key',vit:'vit',candy:'candy'};
const ENCY_ITEMS=[
 ['coin','Pièce','+1 pièce, à dépenser à la boutique',()=>coin(32,32,17,false)],
 ['coin5','Grosse pièce','+5 pièces d\'un coup',()=>coin(32,32,19,true)],
 ['heart','Cœur','Rend 2 PV à la créature jouée',()=>heart(32,35,15,'#ff4d6a')],
 ['miniheart','Petit cœur','Rend 1 PV à la créature jouée',()=>heart(32,35,11,'#7dff8a')],
 ['basic','Cupule','La cupule de base pour capturer une créature affaiblie',()=>drawBall(32,32,13,'basic')],
 ['super','Super Cupule','Chances de capture ×1,5 (chapeau d\'argent)',()=>drawBall(32,32,13,'super')],
 ['hyper','Hyper Cupule','Chances de capture ×3,2 (chapeau d\'or) ; rare et chère en boutique',()=>drawBall(32,32,13,'hyper')],
 ['bomb','Baie Boum','Pose-la avec B : elle explose, brise les rochers et ouvre les murs secrets',()=>drawBomb(32,34,1.7,false)],
 ['pkey','Passe-partout','Ouvre une salle verrouillée ou un coffre en fer',()=>drawPKey(32,32,2)],
 ['chest','Coffre','En bois : s\'ouvre au contact. En fer : il faut un passe-partout, mais le butin est meilleur',()=>{ctx.fillStyle='#8a5a2a';rr(16,22,32,22,4);ctx.fill();ctx.fillStyle='#b07a3c';rr(16,16,32,10,4);ctx.fill();ctx.fillStyle='#ffd84a';ctx.fillRect(29,26,6,7)}],
 ['potion','Potion','Boutique : +4 PV à toute l\'équipe',()=>itemIcon('potion',32,32)],
 ['rappel','Rappel','Boutique : ranime la créature K.O. de ton choix avec la moitié de ses PV',()=>itemIcon('rappel',32,32)],
 ['nectar','Nectar','Boutique : rend tous ses PV à la créature debout de ton choix',()=>itemIcon('nectar',32,32)],
 ['festin','Grand festin','Boutique : toute l\'équipe est remise debout, avec tous ses PV. Un seul par partie',()=>itemIcon('festin',32,32)],
 ['vit','Vitamine','+1 ou −1 sur une stat : on ne sait pas laquelle avant de l\'avaler',()=>drawVit(32,32,2.2,0)],
 ['candy','Super Bonbon','+1 niveau à la créature de ton choix, même K.O. (sans la ranimer)',()=>drawCandy(32,32,1.6)],
 ['egg','Œuf mystère','Gagné à l\'autel d\'offrande : il éclot après 4 salles',()=>{ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.ellipse(32,33,11,14,0,0,7);ctx.fill();ctx.fillStyle='#e0b8ff';ctx.beginPath();ctx.arc(28,30,3,0,7);ctx.arc(36,38,2.5,0,7);ctx.fill()}],
 ['key','Clé de boss','Chaque boss la lâche en tombant ou en fuyant : il en faut 8 pour la Grande Porte',()=>{ctx.fillStyle='#ffe066';ctx.beginPath();ctx.arc(26,32,7,0,7);ctx.fill();ctx.fillRect(30,30,16,4);ctx.fillRect(40,34,3,5);ctx.fillRect(44,34,3,4);ctx.fillStyle='#1b1422';ctx.beginPath();ctx.arc(26,32,3,0,7);ctx.fill()}]];
function encyCats(){const ab=[],pa=[];for(const t in AB)AB[t].forEach((a,i)=>ab.push(`${t}:${i}`));for(const t in TIR)pa.push(`T:${t}:0`);if(typeof TIRX!=='undefined')for(const k in TIRX)pa.push(k);for(const t in PAS)PAS[t].forEach((a,i)=>pa.push(`P:${t}:${i}`));
 return[
 {k:'obj',n:'Objets',list:ENCY_ITEMS.map(([id,n,d,ic])=>({key:'i:'+id,n,d,ic}))},
 {k:'bre',n:'Breloques',list:Object.keys(BRE).map(k=>({key:'b:'+k,n:BRE[k][0],d:BRE[k][1],ic:()=>drawCharm(k,32,32,1.9),c:BRE[k][3]}))},
 {k:'cap',n:'Capacités',list:ab.map(id=>{const A=abGet(id);return{key:'c:'+id,n:A.n,d:A.desc,tag:`${TD[A.ty].n} · ${KIND[A.k]} · ${isHealAb(A)?'recharge en salles':'recharge '+A.cd+' s'}`,c:TD[A.ty].c,ic:()=>drawCT(id,32,32,1.9)}})},
 {k:'pas',n:'Passifs et tirs',list:pa.map(id=>{const A=pasGet(id);return{key:'c:'+id,n:A.n,d:A.desc,tag:`${TD[A.ty].n} · ${A.tir?'tir modifié':'passif'}`,c:TD[A.ty].c,ic:()=>drawCT(id,32,32,1.9)}})},
 {k:'vit',n:'Vitamines',list:VIT.map((v,i)=>({key:'v:'+i,n:v.n,d:v.d,tag:'Couleur différente à chaque partie',ic:()=>drawVitNeutral(32,32,i),c:v.good===1?'#7dff8a':v.good===2?'#ffe066':'#d08aff'}))}]}
/* icônes dessinées avec les fonctions du jeu, le temps d'un instant, sur un coin du canevas */
const encyIcons=new Map();
function encyIcon(e){let c=encyIcons.get(e.key);if(c)return c;c=document.createElement('canvas');c.width=c.height=64;
 try{ctx.save();ctx.setTransform(1,0,0,1,0,0);const keep=ctx.getImageData(0,0,64,64);ctx.clearRect(0,0,64,64);ctx.textAlign='left';e.ic();c.getContext('2d').drawImage(cv,0,0,64,64,0,0,64,64);ctx.putImageData(keep,0,0);ctx.restore()}catch(_){try{ctx.restore()}catch(__){}}
 encyIcons.set(e.key,c);return c}
let encyTab='obj';
function encyLock(key){if(key.startsWith('c:')&&typeof isFTir==='function'&&isFTir(key.slice(2)))return'🔒 S\'obtient seulement dans la machine de fusion';if(typeof ACH==='undefined')return'';let a=null;if(key.startsWith('c:')){const id=key.slice(2);a=achOf(id.startsWith('T:')?'tir':'ct',id)}else if(key.startsWith('b:'))a=achOf('bre',key.slice(2));else if(key.startsWith('r:'))a=achOf('rel',key.slice(2));return a&&isLockedU(a.u.k,a.u.id)?`🔒 À débloquer : succès « ${a.n} » (${a.d.toLowerCase()})`:''}
function encyRender(){const box=document.getElementById('encyList');if(!box)return;const cats=encyCats(),kn=Store.know||{},tabs=document.getElementById('encyTabs');
 tabs.textContent='';let tot=0,got=0;for(const c of cats){const n=c.list.filter(e=>kn[e.key]).length;tot+=c.list.length;got+=n;const b=document.createElement('button');b.type='button';b.textContent=`${c.n} · ${n}/${c.list.length}`;b.setAttribute('aria-pressed',c.k===encyTab);b.addEventListener('click',()=>{encyTab=c.k;encyRender()});tabs.append(b)}
 document.getElementById('encyCount').textContent=`${got} / ${tot} découverts`;
 const cat=cats.find(c=>c.k===encyTab)||cats[0];box.textContent='';
 for(const e of cat.list){const ok=!!kn[e.key],it=document.createElement('div');it.className='eitem'+(ok?'':' unk');
  if(ok){const ic=encyIcon(e);const cc=document.createElement('canvas');cc.width=cc.height=64;cc.getContext('2d').drawImage(ic,0,0);it.append(cc)}else{const q=document.createElement('div');q.className='eq';q.textContent='?';it.append(q)}
  const tx=document.createElement('div'),nm=document.createElement('b');nm.textContent=ok?e.n:'???';if(ok&&e.c)nm.style.color=e.c;tx.append(nm);
  if(ok&&e.tag){const tg=document.createElement('span');tg.className='etag';tg.textContent=e.tag;tx.append(tg)}
  const d=document.createElement('p');d.textContent=ok?e.d:(encyLock(e.key)||'Pas encore découvert : obtiens-le une fois pour le voir ici.');tx.append(d);it.append(tx);box.append(it)}}

/* vitamine de l'encyclopédie : gélule neutre (l'apparence réelle est mélangée à chaque partie, on ne la montre donc
   jamais ici), avec une flèche verte pour un bonus, violette pour un malus, un « ? » pour la vitamine mystère */
function drawVitNeutral(x,y,i){const v=VIT[i];ctx.save();ctx.translate(x-4,y-3);ctx.rotate(-.6);ctx.scale(1.9,1.9);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1,6,8,2.5,0,0,7);ctx.fill();
 const cap=()=>{ctx.beginPath();ctx.moveTo(-4.5,-4.5);ctx.lineTo(4.5,-4.5);ctx.arc(4.5,0,4.5,-Math.PI/2,Math.PI/2);ctx.lineTo(-4.5,4.5);ctx.arc(-4.5,0,4.5,Math.PI/2,Math.PI*1.5);ctx.closePath()};
 ctx.save();cap();ctx.clip();ctx.fillStyle='#e8e4f0';ctx.fillRect(-10,-6,10,12);ctx.fillStyle='#9a94aa';ctx.fillRect(0,-6,10,12);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-8,-4,9,1.6);ctx.restore();
 cap();ctx.strokeStyle='#3a3048';ctx.lineWidth=1;ctx.stroke();ctx.restore();
 ctx.save();ctx.translate(x+11,y+11);ctx.scale(1.25,1.25);if(v.good===2){ctx.fillStyle='#ffe066';ctx.strokeStyle='#1a1420';ctx.lineWidth=3;ctx.font='700 17px "Pixelify Sans",sans-serif';ctx.textAlign='center';ctx.strokeText('?',0,6);ctx.fillText('?',0,6)}
 else{ctx.fillStyle=v.good?'#7dff8a':'#d08aff';ctx.beginPath();if(v.good){ctx.moveTo(0,-7);ctx.lineTo(7,2);ctx.lineTo(-7,2)}else{ctx.moveTo(0,7);ctx.lineTo(7,-2);ctx.lineTo(-7,-2)}ctx.closePath();ctx.fill();ctx.strokeStyle='#1a1420';ctx.lineWidth=1.5;ctx.stroke()}ctx.restore()}
