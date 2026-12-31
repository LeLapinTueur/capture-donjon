/* Capture Donjon — jeu/succes.js */
/* ================= succès et déblocages =================
   Succès par emplacement de sauvegarde (rien ne compte en mode test). Chacun débloque un ajout : personnage jouable,
   capacité (CT), breloque, tir ou objet de boss. Les légendaires et Croo ajoutent les leurs. Suivi : defis.js. */
Store.achSlots={1:{},2:{},3:{}};Store.ach=Store.achSlots[1];Store.statSlots={1:{},2:{},3:{}};Store.stat=Store.statSlots[1];
const ACH=[
 /* --- personnages jouables : un exploit chacun --- */
 {id:'final',n:'Libératrice',d:'Vaincre le Grand Croquetteur pour la première fois',u:{k:'starter',id:133}},
 {id:'roc',n:'Roc inébranlable',d:'Terminer la couche 6 sans aucun K.O. dans l\'équipe',u:{k:'starter',id:74}},
 {id:'muraille',n:'Passe-muraille',d:'Trouver la salle secrète de 6 couches dans une même partie',u:{k:'starter',id:92}},
 {id:'eclair3',n:'Éclair insaisissable',d:'Vaincre 3 boss sans prendre un seul coup, dans une même partie',u:{k:'starter',id:25}},
 {id:'gladiateur',n:'Gladiateur parfait',d:'Remporter une arène sans être touché, à partir de la couche 5',u:{k:'starter',id:66}},
 {id:'dex100',n:'Collectionneuse',d:'Avoir 100 espèces dans le bestiaire',u:{k:'starter',id:124}},
 {id:'finalhard',n:'Légende du donjon',d:'Vaincre le Grand Croquetteur en Aguerrie',u:{k:'starter',id:147}},
 /* --- le donjon --- */
 {id:'couche5',n:'Mi-chemin',d:'Terminer la couche 4',u:{k:'rel',id:'gourde'}},
 {id:'couche8',n:'Grandes profondeurs',d:'Atteindre la couche 8',u:{k:'ct',id:'feu:3'}},
 {id:'dex40',n:'Encyclopédiste',d:'Avoir 40 espèces dans le bestiaire',u:{k:'ct',id:'glace:3'}},
 {id:'champ10',n:'Chasseuse de champions',d:'Vaincre 10 champions',u:{k:'rel',id:'metronome'}},
 {id:'secret3',n:'Spéléologue',d:'Découvrir 3 salles secrètes',u:{k:'rel',id:'lentille'}},
 {id:'nohit',n:'Intouchable',d:'Vaincre un boss sans prendre de coup',u:{k:'tir',id:'T:elec:1'}},
 {id:'prison',n:'Libération',d:'Libérer un prisonnier de la Team Croquette',u:{k:'bre',id:'oeil'}},
 {id:'arene',n:'Gloire de l\'arène',d:'Remporter les 3 vagues d\'une arène',u:{k:'tir',id:'T:feu:1'}},
 {id:'oeuf',n:'Éclosion',d:'Faire éclore l\'œuf de l\'autel',u:{k:'ct',id:'dragon:3'}},
 {id:'shiny',n:'Éclat rare',d:'Capturer une créature chromatique',u:{k:'bre',id:'plume'}},
 {id:'fus1',n:'Alchimiste',d:'Réussir une première fusion',u:{k:'rel',id:'de'}},
 {id:'fus6',n:'Grand œuvre',d:'Obtenir les 6 créatures de fusion',u:{k:'bre',id:'fiole'}},
 {id:'tal3',n:'Au sommet de son art',d:'Monter un talent au rang III',u:{k:'rel',id:'ailes'}},
 {id:'esprit5',n:'Esprit d\'équipe',d:'Avoir 5 talents d\'équipe différents en même temps',u:{k:'tir',id:'T:fee:1'}},
 {id:'legend',n:'Mythe vivant',d:'Capturer les quatre légendaires',u:{k:'bre',id:'etoile'}},
 {id:'mains',n:'Les mains vides',d:'Vaincre le boss final sans prendre aucun objet de boss',u:{k:'rel',id:'couronne'}}];
const UNLOCK={};ACH.forEach(a=>{UNLOCK[a.u.k+':'+a.u.id]=a.id});
const achOf=(k,id)=>ACH.find(a=>(a.u.k===k&&a.u.id===id)||(a.u2&&a.u2.k===k&&a.u2.id===id));/* u2 : seconde récompense */
const isLockedU=(k,id)=>{const a=achOf(k,id);return!!a&&!(Store.ach||{})[a.id]&&!(Store.ach||{})['x:'+k+':'+id]};/* « x: » : récompense acquise avec les anciennes conditions (defis.js) */
function unlockName(u){if(u.k==='perm'||u.k==='mode'||u.k==='chro')return winName(u);if(u.k==='rel')return`Objet : ${RELS[u.id].n}`;if(u.k==='starter')return`Starter : ${sp(u.id).name}`;if(u.k==='bre')return`Breloque : ${BRE[u.id][0]}`;if(u.k==='ct')return`CT : ${abGet(u.id).n}`;if(u.k==='tir'){const t=pasGet(u.id);return`Tir : ${t?t.n:'?'}`}return''}
/* contenu ajouté (verrouillé tant que le succès n'est pas obtenu) */
AB.feu.push(['Pluie de météores','blast',{dist:190,r:90,m:3.5,delay:.6},11,'Des météores enflammés s\'écrasent devant toi']);
AB.glace.push(['Tempête de grêle','zone',{at:'self',r:135,dur:4,m:.7,fx:'slow'},11,'Grêle glacée autour de toi pendant 4 s, qui ralentit']);
AB.dragon.push(['Météore draco','strike',{m:3,top:3},14,'Frappe les 3 ennemis les plus forts de la salle']);
BRE.etoile=['Étoile filante','+12 % de dégâts et de cadence',{dmg:1.12,rate:1.12},'#ffe066'];
BRE.plume=['Plume légère','+15 % de vitesse et 10 % d\'esquive',{spd:1.15,dodge:.1},'#cdeffa'];
BRE.oeil=['Œil de faucon','15 % de chances de coup critique',{crit:.15},'#ff9f68'];
const TIRX={'T:feu:1':['Tir comète','Tes tirs grossissent en volant puis explosent à l\'impact',{grow:1,boom:1}],
 'T:elec:1':['Tir orage','Tes tirs rebondissent sur les murs et un arc électrique saute vers un ennemi proche',{bnc:2,chain:1}],
 'T:fee:1':['Tir arc-en-ciel','Tes tirs ondulent et un ennemi vaincu libère 3 étoiles chercheuses',{wave:1,stars:1}]};
const lockedId=id=>id.startsWith('T:')?isLockedU('tir',id):isLockedU('ct',id);
/* sauvegarde par emplacement */
function achSlotLoad(v,slot){for(const n of[1,2,3]){Store.achSlots[n]={};Store.statSlots[n]={};const a=v&&v.ach&&v.ach[n];if(Array.isArray(a))a.forEach(k=>{if(ACH.some(x=>x.id===k))Store.achSlots[n][k]=true});const s=v&&v.stat&&v.stat[n];if(s&&typeof s==='object')for(const k of['champ','secret'])if(Number.isInteger(s[k])&&s[k]>=0)Store.statSlots[n][k]=Math.min(s[k],99999)}Store.ach=Store.achSlots[slot];Store.stat=Store.statSlots[slot]}
function achSlotData(){return{ach:{1:Object.keys(Store.achSlots[1]),2:Object.keys(Store.achSlots[2]),3:Object.keys(Store.achSlots[3])},stat:{1:Store.statSlots[1],2:Store.statSlots[2],3:Store.statSlots[3]}}}
/* obtention */
const ACH_Q=[];
function ach(id){if(typeof G==='undefined'||G.test||funRun())return;const a=ACH.find(x=>x.id===id);if(!a||Store.ach[id])return;Store.ach[id]=true;ACH_Q.push({a,t0:0});try{jingle('level')}catch(_){}setTimeout(()=>{Store.saveProgress();try{encyRender()}catch(_){}},300)}
function statAdd(k,n=1){if(G.test||(funRun()&&/^(champ|secret|win)/.test(k)))return;Store.stat[k]=(Store.stat[k]||0)+n;if(k==='champ'&&Store.stat.champ>=10)ach('champ10');if(k==='secret'&&Store.stat.secret>=3)ach('secret3');clearTimeout(statAdd.t);statAdd.t=setTimeout(()=>Store.saveProgress(),800)}
function achDex(){const n=dexNb(Store.caught);if(n>=100)ach('dex100');if(n>=40)ach('dex40');if(n>=151)ach('dex151')}
function achCapture(id,sh){achDex();if([144,145,146,150].every(i=>i===id||Store.caught[i]))ach('legend');if(sh)ach('shiny')}
function achFloor(f){if(f>=5)ach('couche5');if(f>=8)ach('couche8')}
/* bannière */
function drawAchToast(){const q=ACH_Q[0];if(!q)return;const now=performance.now();if(!q.t0)q.t0=now;const t=(now-q.t0)/1000;if(t>4.2){ACH_Q.shift();return}
 const a=Math.min(1,t*4,(4.2-t)*3),w=440,h=62,x=SCX-w/2,y=TOP+10-(1-Math.min(1,t*4))*30;ctx.save();ctx.globalAlpha=Math.max(0,a);frame(x,y,w,h,'#f2c14e',{r:12,lw:3,top:'#3a2a18',bot:'#1a120c'});
 ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(x+34,y+31,17,0,7);ctx.fill();ctx.fillStyle='#3a2a18';ctx.font=F(18,700);ctx.textAlign='center';ctx.fillText('★',x+34,y+38);
 ctx.textAlign='left';ctx.fillStyle='#f2c14e';ctx.font=F(12,700);ctx.fillText('SUCCÈS OBTENU',x+62,y+20);ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(q.a.n,x+62,y+38);ctx.fillStyle='#d8cde8';ctx.font=F(12);let s='Débloqué · '+unlockName(q.a.u)+(q.a.u2?' + '+unlockName(q.a.u2):'');while(ctx.measureText(s).width>w-80&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,x+62,y+54);ctx.restore()}
/* écran des succès (menu d'accueil) */
const ACR=i=>({x:40+(i%3)*298,y:118+Math.floor(i/3)*96,w:286,h:86});
function drawAchScreen(){const t=performance.now()/1000;homeBg(t);ctx.fillStyle='rgba(8,5,12,.8)';ctx.fillRect(0,0,W,H);const got=ACH.filter(a=>Store.ach[a.id]).length;
 ctx.textAlign='center';ctx.fillStyle='#f2c14e';ctx.font=F(32,700);ctx.fillText(`Succès · ${got} / ${ACH.length}`,SCX,62);ctx.fillStyle='#b3a6c6';ctx.font=F(13);ctx.fillText(`Sauvegarde ${Store.slot} · chaque succès débloque un ajout pour tes prochaines parties`,SCX,88);
 ACH.forEach((a,i)=>{const c=ACR(i),ok=!!Store.ach[a.id];frame(c.x,c.y,c.w,c.h,ok?'#f2c14e':'#4a3d60',{r:10,lw:2,noRivets:true,top:ok?'#2e2418':'#1d1628',bot:ok?'#17110c':'#120d1a'});
  ctx.fillStyle=ok?'#f2c14e':'#33284a';ctx.beginPath();ctx.arc(c.x+28,c.y+30,15,0,7);ctx.fill();ctx.fillStyle=ok?'#3a2a18':'#6d6380';ctx.font=F(16,700);ctx.textAlign='center';ctx.fillText(ok?'★':'?',c.x+28,c.y+36);
  ctx.textAlign='left';ctx.fillStyle=ok?'#fff':'#b3a6c6';ctx.font=F(14,700);ctx.fillText(a.n,c.x+52,c.y+26);ctx.fillStyle=ok?'#d8cde8':'#8a7da0';ctx.font=F(11.5);ctx.fillText(a.d,c.x+52,c.y+44);
  ctx.fillStyle=ok?'#7dff8a':'#6d6380';ctx.font=F(11,700);let s=(ok?'✓ ':'🔒 ')+unlockName(a.u);while(ctx.measureText(s).width>c.w-60&&s.length>4)s=s.slice(0,-2)+'…';ctx.fillText(s,c.x+52,c.y+68)});
 ctx.textAlign='center';ctx.fillStyle='#6d6380';ctx.font=F(13);ctx.fillText('Échap ou clic : retour',SCX,H-14)}
