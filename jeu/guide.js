/* Capture Donjon — jeu/guide.js */
/* ================= Guide dans le jeu (remplace l'écran « Règles » et tout ce qui était hors du canevas) =================
   Onglets : Commandes (touches dessinées), Le jeu (histoire et règles), Types (table des 18 types), Corrompus
   (guide des créatures corrompues). ← → ou clic : onglet · ↑ ↓ ou molette : faire défiler · Échap : retour.
   Accès : menu de départ et pause (Guide, ouvert sur les commandes). Menu d'une sauvegarde : « Effacer la sauvegarde »
   avec confirmation dans le jeu. */
const GTABS=['Commandes','Le jeu','Types','Corrompus'],GP={x:40,y:122,w:W-80,h:H-122-46};
const GKEYS=[[['Z','Q','S','D'],'Se déplacer (ou W A S D)'],[['↑','←','↓','→'],'Tirer (ou clic gauche vers la souris)'],[['Espace'],'Prendre une Cupule en main, puis une flèche pour la lancer'],[['Clic droit'],'Lancer une Cupule directement vers la souris'],
 [['C'],'Changer de type de Cupule'],[['A','E'],'Capacités de la créature jouée'],[['V'],'Inverser les capacités A et E'],[['X'],'Passer à la créature suivante'],[['1','2','3','4'],'Choisir la créature jouée'],
 [['B'],'Poser une Baie Boum'],[['F'],'Fiche : améliorations, pouvoirs, sac (pause)'],[['Tab'],'Onglet suivant dans la fiche'],[['Échap'],'Pause'],[['R'],'Nouvelle partie (avec confirmation)'],[['M'],'Couper ou remettre la musique']];
/* même page sur téléphone et tablette (jeu/tactile.js) */
const GTOUCH=[[['Pouce gauche'],'Se déplacer'],[['Pouce droit'],'Viser et tirer, tant que le doigt reste posé'],[['Cupule'],'La prendre en main, puis viser du pouce droit et relâcher'],[['Sorte'],'Changer de sorte de Cupule'],[['A','E'],'Capacités de la créature jouée'],[['Changer'],'Passer à la suivante (ou toucher son portrait)'],[['Baie Boum'],'La poser'],
 [['Équipe'],'Fiche : améliorations, pouvoirs, sac (pause)'],[['Carte'],'L\'ouvrir ; toucher l\'écran la referme'],[['Pause'],'En haut à droite'],[['Flèche'],'En haut à gauche : revenir ou fermer'],[['Glisser'],'Faire défiler une liste'],[['Plein écran'],'En haut à droite des menus, et dans les Options']];
const GRULES=[['L\'histoire','Ta créature s\'aventure seule dans une grotte contrôlée par la Team Croquette, qui a corrompu les créatures qui y vivent. Chaque étage est une couche plus profonde, jusqu\'à la grande porte de la couche 9.'],
 ['Les ennemis','Ce sont des créatures du bestiaire corrompues (aura violette, yeux rouges). Leur type annonce leur attaque, et chaque attaque dangereuse est signalée avant de partir : l\'onglet « Corrompus » les détaille.'],
 ['Les boss','Au bout de chaque couche, un membre de la Team Croquette garde l\'escalier : bats ses créatures, puis lui avant qu\'il ne s\'enfuie. Chacun lâche une clé : il en faut 8 pour ouvrir la grande porte. S\'il est vaincu, trois objets apparaissent : un seul à prendre, il monte une stat et en baisse une autre pour toute l\'équipe.'],
 ['La capture','Les salles de capture et les prisons cachent une créature saine. Affaiblis-la : sous 25 % de PV, elle est épuisée et plus facile à capturer. Le coup qui devrait la mettre K.O. l\'étourdit à la place : tu as alors 3 essais de Cupule, avec une meilleure chance et sans limite de temps. Plus aucune Cupule, ou tu quittes la salle : elle s\'évanouit. Tant qu\'elle n\'est pas étourdie, le temps est compté : elle finit par s\'enfuir.'],
 ['L\'équipe','Jusqu\'à 4 créatures : une jouée, les autres en familiers qui t\'aident. Toute l\'équipe K.O. : la partie est perdue, mais les captures restent au bestiaire.'],
 ['Les niveaux','Chaque ennemi vaincu donne de l\'expérience. Chaque niveau donne un point à dépenser dans la fiche (F) ; certains niveaux apprennent un pouvoir : capacité (touches A et E), passif ou talent (« Individuel » pour elle seule, « Équipe » pour tout le groupe), et rarement un tir. Une créature évolue au niveau indiqué, à la fin d\'une salle.'],
 ['Les obstacles','Un type Vol survole l\'eau, les trous et les rochers ; un type Eau nage ; un type Roche brise les rochers en tirant dessus. Les doubles types cumulent. Les murs fissurés cachent des salles secrètes : une Baie Boum les ouvre.'],
 ['Les trouvailles','Salles au trésor (un tir, une breloque ou une CT), boutiques, arènes, machines de fusion, œufs, breloques à équiper (une par créature), vitamines dont la couleur change à chaque partie… Les légendaires, eux, ne se montrent qu\'à ceux qui remplissent leur condition.'],
 ['Les 18 types','Ils suivent la table des faiblesses de l\'onglet « Types », double type compris : un coup super efficace fait plus mal, un coup résisté fait moitié moins mal, une immunité presque rien : tes attaques passent au quart, celles des ennemis sont annulées. Chaque type tire à sa façon et donne un effet en familier.']];
function guideOpen(tab,back){if(G.team)Object.assign(G,{mode:'rules',back,gtab:tab,gscroll:0});else G={mode:'rules',back,gtab:tab,gscroll:0}}
function gTabR(i){const w=176,g=10,x0=SCX-(GTABS.length*w+(GTABS.length-1)*g)/2;return{x:x0+i*(w+g),y:70,w,h:40}}
function guideKey(e){const c=e.code;if(c==='ArrowLeft'||c==='KeyA'||c==='KeyQ'){G.gtab=(G.gtab+GTABS.length-1)%GTABS.length;G.gscroll=0;try{uiSnd('move')}catch(_){}return}
 if(c==='ArrowRight'||c==='KeyD'||c==='Tab'){G.gtab=(G.gtab+1)%GTABS.length;G.gscroll=0;try{uiSnd('move')}catch(_){}return}
 if(c==='ArrowUp'||c==='KeyW'||c==='KeyZ'){G.gscroll=Math.max(0,(G.gscroll||0)-60);return}if(c==='ArrowDown'||c==='KeyS'){G.gscroll=Math.min(G.gmax||0,(G.gscroll||0)+60);return}
 if(['Escape','Backspace','Enter','Space','NumpadEnter'].includes(c))backRules()}
function guideClick(p){for(let i=0;i<GTABS.length;i++)if(inR(p,gTabR(i))){G.gtab=i;G.gscroll=0;try{uiSnd('move')}catch(_){}return}if(!inR(p,GP))backRules()}
document.getElementById('game').addEventListener('wheel',e=>{if(G&&G.mode==='rules'){e.preventDefault();G.gscroll=clamp((G.gscroll||0)+Math.sign(e.deltaY)*50,0,G.gmax||0)}},{passive:false});
function keycap(x,y,t){ctx.font=F(15,700);const w=Math.max(34,ctx.measureText(t).width+20),h=32;ctx.fillStyle='#0e0b14';ctx.fillRect(x,y+3,w,h);ctx.fillStyle='#4a3d60';ctx.fillRect(x,y,w,h);ctx.fillStyle='#2e2640';ctx.fillRect(x+3,y+3,w-6,h-8);ctx.fillStyle='#5a4c74';ctx.fillRect(x+3,y+3,w-6,3);
 ctx.fillStyle='#fff4e0';ctx.textAlign='center';ctx.fillText(t,x+w/2,y+21);return w}
function drawGuide(){const t=performance.now()/1000,tab=G.gtab||0;if(G.team){ctx.fillStyle='rgba(8,5,12,.92)';ctx.fillRect(0,0,W,H)}else{homeBg(t);ctx.fillStyle='rgba(8,5,12,.8)';ctx.fillRect(0,0,W,H)}
 goldTxt('Guide',SCX,50,32,'center');
 GTABS.forEach((n,i)=>{const r=gTabR(i),sel=i===tab;drawPlate(r.x,r.y,r.w,r.h,sel,false,t,8,400+i*17);ctx.font=FF(17);ctx.fillStyle=sel?'#f2c14e':'#fff4e0';ctx.textAlign='center';ctx.fillText(n,r.x+r.w/2,r.y+r.h/2+6)});
 pxFramed(GP.x,GP.y,GP.w,GP.h,{fill:'#1a1522'});
 ctx.save();ctx.beginPath();ctx.rect(GP.x+8,GP.y+8,GP.w-16,GP.h-16);ctx.clip();const sy=G.gscroll||0;let used=0;
 if(tab===0){const colW=(GP.w-60)/2;(TC.on?GTOUCH:GKEYS).forEach(([ks,txt],i)=>{const col=i<7?0:1,row=i%7,x=GP.x+24+col*(colW+12),y=GP.y+22+row*60;let xx=x;for(const k of ks)xx+=keycap(xx,y,k)+6;ctx.font=F(14);ctx.fillStyle='#d8cde8';ctx.textAlign='left';const L=achWrap(txt,colW-(xx-x)-14);L.slice(0,2).forEach((l,k)=>ctx.fillText(l,xx+8,y+(L.length>1?13:21)+k*17))});
  ctx.font=F(12);ctx.fillStyle='#8a7da0';ctx.textAlign='center';ctx.fillText(TC.on?'Le jeu se met en pause pendant la fiche, la pause et ce guide.':'Le jeu se met en pause pendant la fiche (F), la pause (Échap) et ce guide.',SCX,GP.y+GP.h-22);used=0}
 if(tab===1){const colW=(GP.w-64)/2;let y=[GP.y+30-sy,GP.y+30-sy];GRULES.forEach(([h,txt],i)=>{const c=y[0]<=y[1]?0:1,x=GP.x+24+c*(colW+16);goldTxt(h,x,y[c],17,'left');ctx.font=F(13);ctx.fillStyle='#d8cde8';ctx.textAlign='left';let yy=y[c]+22;for(const l of achWrap(txt,colW)){ctx.fillText(l,x,yy);yy+=18}y[c]=yy+18});used=Math.max(y[0],y[1])+sy-GP.y}
 if(tab===2){const cw=25,ch=20,lw=92,x0=Math.round(SCX-(lw+18*cw)/2),y0=GP.y+44-sy,ab=k=>TD[k].n.slice(0,3);let hr=-1,hc=-1;
  for(let a=0;a<18;a++)for(let d=0;d<18;d++){const x=x0+lw+d*cw,y=y0+a*ch;if(mouse.x>=x&&mouse.x<x+cw&&mouse.y>=y&&mouse.y<y+ch){hr=a;hc=d}}
  ctx.font=F(10,700);ctx.textAlign='center';TK.forEach((k,d)=>{const x=x0+lw+d*cw;ctx.fillStyle=TD[k].c;ctx.fillRect(x+1,y0-24,cw-2,20);ctx.fillStyle='#14101c';ctx.fillText(ab(k),x+cw/2,y0-10)});
  TK.forEach((a,i)=>{const y=y0+i*ch;ctx.fillStyle=TD[a].c;ctx.fillRect(x0,y+1,lw-4,ch-2);ctx.fillStyle='#14101c';ctx.font=F(11,700);ctx.textAlign='left';ctx.fillText(TD[a].n,x0+6,y+14);
   TK.forEach((d,j)=>{const e=EFF[a][d],x=x0+lw+j*cw,hi=i===hr||j===hc;ctx.fillStyle=e===2?'#2e6a34':e===.5?'#6a4220':e===0?'#0a080e':(hi?'#2e2640':((i+j)%2?'#221c2c':'#1e1928'));ctx.fillRect(x+1,y+1,cw-2,ch-2);if(hi&&e!==1){ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x+1,y+1,cw-2,ch-2)}
    if(e!==1){ctx.fillStyle=e===2?'#9aff9a':e===.5?'#ffb070':'#8a7da0';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(e===2?'2':e===.5?'½':'0',x+cw/2,y+14)}})});
  ctx.font=F(11);ctx.fillStyle='#8a7da0';ctx.textAlign='left';ctx.fillText('Att. \\ Déf.',x0,y0-10);
  const ly=y0+18*ch+22;ctx.textAlign='center';ctx.font=F(12.5);ctx.fillStyle='#d8cde8';ctx.fillText(hr>=0?`${TD[TK[hr]].n} contre ${TD[TK[hc]].n} : ${({2:'super efficace (×2)',.5:'peu efficace (×½)',0:'aucun effet',1:'normal'})[EFF[TK[hr]][TK[hc]]]}`:'Ligne : type de l\'attaque · colonne : type touché. Pour un double type, les deux multiplicateurs se combinent.',SCX,ly);used=ly+20+sy-GP.y}
 if(tab===3){const cols=[[ 'Type',104],['Déplacement',224],['Annonce',250],['Attaque',GP.w-48-104-224-250]],x0=GP.x+24;let y=GP.y+28-sy;let x=x0;ctx.font=F(12,700);ctx.fillStyle='#9be7ff';ctx.textAlign='left';for(const[n,w]of cols){ctx.fillText(n.toUpperCase(),x,y);x+=w}y+=14;
  FOE_G2.forEach(([k,...c],i)=>{ctx.font=F(12);const lines=c.map((s,j)=>achWrap(s,cols[j+1][1]-12)),h=Math.max(...lines.map(l=>l.length))*16+10;ctx.fillStyle=i%2?'#1e1928':'#241e2e';ctx.fillRect(x0-8,y,GP.w-32,h);
   ctx.fillStyle=TD[k].c;ctx.fillRect(x0-8,y,4,h);ctx.font=F(13,700);ctx.fillText(TD[k].n,x0+2,y+18);let xx=x0+cols[0][1];ctx.font=F(12);ctx.fillStyle='#d8cde8';lines.forEach((L,j)=>{L.forEach((l,q)=>ctx.fillText(l,xx,y+17+q*16));xx+=cols[j+1][1]});y+=h+2});
  ctx.font=F(11.5);ctx.fillStyle='#8a7da0';ctx.fillText('Le premier type décide de l\'attaque, le second du déplacement. Un dernier stade attaque plus souvent, avec plus de projectiles.',x0,y+20);used=y+40+sy-GP.y}
 ctx.restore();G.gmax=Math.max(0,used-GP.h+10);if(G.gmax>0){const bh=Math.max(30,GP.h*GP.h/(GP.h+G.gmax)),by=GP.y+8+(GP.h-16-bh)*(sy/G.gmax);ctx.fillStyle='#2a2236';ctx.fillRect(GP.x+GP.w-12,GP.y+8,5,GP.h-16);ctx.fillStyle='#a87a34';ctx.fillRect(GP.x+GP.w-12,by,5,bh)}
 ctx.textAlign='center';ctx.font=F(12);ctx.fillStyle='#6d6380';ctx.fillText(TC.on?(G.gmax>0?'Glisse pour défiler':''):`← → : onglet${G.gmax>0?'     ↑ ↓ ou molette : défiler':''}     Échap : retour`,SCX,H-16)}
{const o=drawMenus;drawMenus=function(){if(G.mode==='rules'){drawGuide();return}if(G.mode==='erase'){drawErase();return}o()}}
/* entrées de menu */
{const o=MENUS.home;MENUS.home=()=>o().map(it=>it.t==='Règles'?{t:'Guide',sub:'Commandes, règles, types, créatures',a:()=>guideOpen(0,'home')}:it)}
{const o=MENUS.pause;MENUS.pause=()=>o().map(it=>it.t==='Règles'?{t:'Guide',sub:'Commandes, règles, types, créatures',a:()=>guideOpen(0,'pause')}:it)}
{const o=MENUS.slotmenu;MENUS.slotmenu=()=>{const L=o(),n=Store.slot,has=slotUsed(n);L.splice(L.length-1,0,{t:'Effacer la sauvegarde',dis:!has,sub:has?'Repartir de zéro sur cet emplacement':'Emplacement vide',a:()=>{G={mode:'erase',msel:1,slot:n}}});return L}}
MICON.unshift(['Guide','book'],['Commandes','gear'],['Effacer','door']);
{const o=backRules;backRules=function(){if(G.back==='pause'&&G.team)G.mode='pause';else G={mode:'home',msel:1}}}
/* confirmation d'effacement, dans le jeu */
const ERB=i=>({x:SCX-200+i*210,y:388,w:190,h:52});
function drawErase(){const t=performance.now()/1000;homeBg(t);ctx.fillStyle='rgba(8,5,12,.82)';ctx.fillRect(0,0,W,H);const x=SCX-300,y=170,w=600,h=300;
 pxFramed(x,y,w,h,{fill:'#1c1420',ring:['#ff8070','#c03a2e','#5a1a14']});goldTxt(G.looks?'Réinitialiser les apparences ?':`Effacer la sauvegarde ${G.slot} ?`,SCX,y+62,26,'center','#ffb0a0');
 ctx.font=F(14);ctx.fillStyle='#d8cde8';ctx.textAlign='center';(G.looks?['Toutes les créatures redessinées dans le bestiaire','reprendront leur apparence d\'origine, dans les trois sauvegardes.','Les captures et les parties ne sont pas touchées.']:['La partie en cours, le bestiaire, l\'encyclopédie, les succès, les statistiques','et les comptines de Dame Brume de cet emplacement seront perdus.','Les deux autres sauvegardes ne sont pas touchées.']).forEach((l,k)=>ctx.fillText(l,SCX,y+104+k*22));
 [G.looks?'Réinitialiser':'Effacer','Annuler'].forEach((n,i)=>{const r=ERB(i),sel=G.msel===i;drawPlate(r.x,r.y,r.w,r.h,sel,false,t,10,900+i*13);ctx.font=FF(19);ctx.fillStyle=sel?(i?'#f2c14e':'#ff8070'):'#fff4e0';ctx.fillText(n,r.x+r.w/2,r.y+r.h/2+7)});
 ctx.font=F(12);ctx.fillStyle='#6d6380';ctx.fillText('← → : choisir     Entrée : valider     Échap : annuler',SCX,H-16)}
function eraseBack(){if(G.back==='saves')openSaves(G.bsel);else G={mode:'slotmenu',msel:0}}
async function eraseGo(){const n=G.slot,looks=G.looks;if(G.back==='saves')G={mode:'saves',msel:looks?7:n-1};else G={mode:'slots',msel:n-1};if(looks)await resetLooks();else await eraseSlot(n);try{uiSnd('back')}catch(_){}}
function eraseKey(e){const c=e.code;if(c==='ArrowLeft'||c==='ArrowRight'||c==='KeyA'||c==='KeyD'||c==='KeyQ'){G.msel=1-G.msel;try{uiSnd('move')}catch(_){}return}if(c==='Escape'||c==='Backspace'){eraseBack();return}if(['Enter','Space','NumpadEnter'].includes(c)){if(G.msel===0)eraseGo();else eraseBack()}}
function eraseClick(p){if(inR(p,ERB(0))){G.msel=0;eraseGo();return}eraseBack()}
