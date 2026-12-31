/* Capture Donjon — jeu/gen2.js */
/* ================= génération 2 : 105 créatures (n° 159 à 263), accessibles seulement en mode test =================
   Elles vivent dans la table G2 (regles.js), pas dans DEX : aucun tirage au sort (rencontres, œufs, échanges, boss…), aucun
   compteur des 151 ne les voit ; leur page du bestiaire est à part (jeu/bestiaire2.js). sp(id), les capacités, les évolutions et la sauvegarde les connaissent.
   Dessins et familles : data/gen2.js, fabriqué par outils/gen2_vers_jeu.py. */
/* une ligne par famille, dans l'ordre de G2FAM : effet d'attaque, deux couleurs, façon de tomber K.O. (voir FSTY, anim-px.js) */
const G2STY=[
 ['claws','#ffffff','#b79cff','tombe'],['arcs','#ffe66a','#7af0ff','grisaille'],['punch','#ffffff','#ff9ad0','tombe:etoiles'],
 ['tongue','#d0508e','#fff0a8','dos'],['dirt','#aab6cc','#ff8a5a','tombe:etoiles'],['punch','#ffffff','#e6d8b8','tombe:#e6d8b8:#c8b48a'],['braise','#7af0ff','#3ac8e8','plumes:#c8f0ff:#7ae0f0'],['stars','#ffaede','#c8fbff','plumes:#f08ac8:#c8fbff'],['dirt','#aeeaff','#ffffff','tombe'],
 ['slash','#ffd9f0','#b88ed0','dos'],['arcs','#ffe066','#ffffff','grisaille'],['spores','#7ad15a','#8a6a4a','terre'],['dirt','#e4b056','#fff0c0','terre'],
 ['punch','#ffe08a','#6affd8','dos'],['stars','#ff9ad4','#8af4e4','lumiere'],['gust','#f2e6c8','#8affc8','plumes:#f2e6c8:#c4b08a'],
 ['gust','#b9a4d8','#ffe27a','plumes:#7c66b4:#4c3a78'],['gust','#d2e0ea','#f0a868','plumes:#d2e0ea:#c8703a'],['stars','#b49cff','#7af0e0','tombe:#f2a6cc:#b49cff'],['ring','#8af0e4','#dcfffa','dos'],
 ['arcs','#ffd84a','#7ae8ff','grisaille'],['psy','#b06aff','#e4c4ff','tombe'],['arcs','#e05ae0','#fff06a','tombe'],['stars','#8adcf8','#ff9ac4','tombe:#ffffff:#8adcf8'],['claws','#7ae0ff','#ffffff','tombe'],
 ['punch','#e8f2fa','#ffe06a','dos'],['punch','#ffffff','#e84a5a','tombe:etoiles'],['punch','#ffffff','#ffe08a','plumes:#645a80:#38324a'],['braise','#ffd45a','#ff7a2a','eteint'],['psy','#c8b0ff','#fff0b0','lumiere'],['spores','#a4e49a','#ffc8f0','dos'],['punch','#e2faff','#86e0ff','dos'],['dirt','#7af0ff','#e84646','dos'],
 ['throw','#e8c460','#ffeaa0','tombe:#e8c460:#ffeaa0'],['claws','#c4c8d4','#ff6a4a','tombe:#7a7c90:#aeb2c4'],['ring','#7ae8ff','#dceefc','lumiere'],['stars','#ffb8d8','#f2c14e','grisaille'],['gust','#f0ecfa','#e86a9a','plumes:#f0ecfa:#7a6ae0'],['braise','#ffd040','#ff5a2a','eteint'],['stars','#94e4ff','#ffd6e8','plumes:#f4f6ff:#94e4ff'],['punch','#ffffff','#ff8a6a','dos'],['arcs','#ffd634','#fff6b0','plumes:#7e7060:#ffd634'],['braise','#fff4b0','#ffc23a','eteint'],['arcs','#ffe05a','#7ae8ff','grisaille'],['punch','#c8a0ff','#7affd8','lumiere'],
 ['ball','',''],['claws','#ffffff','#7ae8ff','tombe'],['gust','#ffc83a','#8a6ad8','plumes:#2e2c3e:#5a5874'],['psy','#ff7ac0','#f0c04a','tombe:etoiles'],['punch','#ffffff','#ff8ab8','tombe:etoiles'],['punch','#e4fbff','#8ae4ff','dos'],['gust','#d4ecff','#8ae84a','tombe'],['ring','#7ad4fa','#b8a8ff','plumes:#d8f8ff:#7a6ae0'],['arcs','#ffe04a','#7af4f8','plumes:#3ad08a:#7af4f8'],['braise','#ffd040','#6af0e0','eteint'],['arcs','#ffd83a','#ffffff','grisaille'],['gust','#e8dcc0','#e0703a','plumes:#c4b494:#e0703a']];
const G2N=[];/* tous les numéros, dans l'ordre */
G2FAM.forEach(([n0,ty,names,src],f)=>{const[type,t2]=ty.split('/'),type2=t2||null,len=names.length,fam='g2_'+n0,S=G2STY[f];FSTY[fam]=S;
 names.forEach((name,i)=>{const id=n0+i,E0=src&&EVO[src],stage=src?E0.stage+1:i+1;PIXART[id]={pal:G2ART[id].pal,d:unrle(G2ART[id].d)};PIXANIM[id]=G2ANIM[id];MFAM[id]=fam;G2N.push(id);
  EVO[id]=src?{stage,root:E0.root,len:stage,prev:src}:{stage,root:n0,len};if(src)G2EV[src]=id;
  const tier=src||len===1?'rare':len===3?['commun','peu','rare'][i]:['commun','peu'][i],size=src?1.16:len===1?1.12:len===3?[.92,1.06,1.18][i]:[.96,1.12][i];
  G2[id]={id,name,type,type2,tier,stage,root:EVO[id].root,look:{body:'rond',c1:TD[type].c,c2:TD[type2||type].c,ears:'aucune',top:'aucun',tail:'aucune',eyes:'normaux',mouth:'aucune',motif:'aucun',wings:'aucune',size},pix:{pal:[...PIXART[id].pal],d:PIXART[id].d},skin:'pixel',img:null}})});
/* statistiques : mêmes règles que les autres (type, rareté, gain à chaque évolution), recalculées avec le bestiaire */
function g2Stats(){for(const id of G2N)G2[id].st=statsOf(G2[id]);for(const id of G2N)G2[id].st=evoBoost(id,G2[id].st)}
{const o=rebuild;rebuild=function(){o();g2Stats()}}

/* ================= mode test : onglet « Gén. 2 » ================= */
TST_TABS.push('Gén. 2');
const G2C=15,g2Tab=()=>tstTab===TST_TABS.indexOf('Gén. 2'),G2X0=TST_X+24,G2CW=(TST_W-48)/G2C,G2Y0=TST_Y+68,G2CH=40;let g2Sel=0;
const g2Cell=i=>({x:G2X0+(i%G2C)*G2CW,y:G2Y0+Math.floor(i/G2C)*G2CH,w:G2CW-3,h:G2CH-3});
const g2Btn=i=>({x:G2X0+350+i*135,y:G2Y0+7*G2CH+6,w:129,h:32});
const G2ACT=[['Rejoint l\'équipe',id=>{if(G.team.length>=4){tstSay('Équipe pleine : « Remplace la jouée »');return}G.mode='play';joinTeam(id,act().lvl,'arrive');G.mode='test';tstSay(`${sp(id).name} rejoint l'équipe, Nv ${act().lvl}`)}],
 ['Remplace la jouée',id=>{const a=act(),m=makeMon(id,a.lvl);m.fx=P.x;m.fy=P.y;if(a.held)G.charms.push(a.held);G.team[G.act]=m;tstSay(`${sp(id).name} prend la place de ${sp(a.id).name}`)}],
 ['Sauvage ici',id=>{G.tstSpawn='g2';G.tstG2=id;tstSay(`${sp(id).name} apparaît en fermant ce menu`)}],
 ['Ennemi ici',id=>{const r=R(),[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>170);r.enemies.push(mkMonEnemy(id,x,y,act().lvl));r.cleared=false;tstSay(`${sp(id).name} corrompu dans la salle`)}]];
{const o=tstCols;tstCols=function(){return g2Tab()?[]:o()}}
{const o=tstClick;tstClick=function(p){if(g2Tab()){for(let i=0;i<G2N.length;i++)if(inR(p,g2Cell(i))){g2Sel=i;uiSnd('tab');return}for(let i=0;i<4;i++)if(inR(p,g2Btn(i))){G.test=true;uiSnd('ok');G2ACT[i][1](G2N[g2Sel]);saveRun();return}}o(p)}}
/* une créature choisie apparaît : même chemin que « Créature sauvage ici » */
{const o=closeTest;closeTest=function(){const id=G.tstSpawn==='g2'&&G.tstG2;if(!id){o();return}G.tstSpawn=null;o();const r=R();if(r.wild){msg('Une créature sauvage est déjà là');return}r.encSeen=false;r.wsh=false;spawnWild(r,id);if(r.wild&&(r.type!=='combat'||!G.enc))openEncounter(r,'wild')}}
{const o=drawTest;drawTest=function(){o();if(!g2Tab())return;const t=performance.now()/1000;let hv=-1;
 for(let i=0;i<G2N.length;i++){const c=g2Cell(i),d=sp(G2N[i]),on=i===g2Sel,h=inR(mouse,c);if(h)hv=i;ctx.fillStyle=on?'#3a2c52':h?'#2c2140':'#1d1628';ctx.fillRect(c.x,c.y,c.w,c.h);ctx.strokeStyle=on?'#f2c14e':h?'#ff9f68':'#33284a';ctx.lineWidth=on?2.5:1.5;ctx.strokeRect(c.x+.5,c.y+.5,c.w-1,c.h-1);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(animSprite(d,'front',on||h?Math.floor(t*7)%4:0,false),c.x+c.w/2-17,c.y+1,35,35);ctx.restore()}
 const i=hv>=0?hv:g2Sel,d=sp(G2N[i]),y=g2Btn(0).y+21,nx=evoNext(d.id),pv=EVO[d.id].prev||(EVO[d.id].stage>1?d.id-1:0);ctx.textAlign='left';ctx.font=F(17,700);ctx.fillStyle='#fff4e0';ctx.fillText(d.name,G2X0,y-3);let x=G2X0+ctx.measureText(d.name).width+10;for(const k of[d.type,d.type2])if(k)x+=badge(x,y-4,k,true,11)+5;
 ctx.textAlign='left';ctx.font=F(11.5);ctx.fillStyle='#b3a6c6';ctx.fillText(nx?`Évolue en ${sp(nx).name} au Nv ${evoLevel(d.id)}`:pv?`Évolution de ${sp(pv).name}`:'Sans évolution',G2X0,y+12);
 G2ACT.forEach(([n],k)=>{const b=g2Btn(k),h=inR(mouse,b);ctx.fillStyle=h?'#3a2c52':'#1d1628';rr(b.x,b.y,b.w,b.h,8);ctx.fill();ctx.strokeStyle=h?'#ff9f68':'#5a4a78';ctx.lineWidth=1.5;rr(b.x,b.y,b.w,b.h,8);ctx.stroke();ctx.fillStyle='#e8dff5';ctx.font=F(12.5,600);ctx.textAlign='center';ctx.fillText(n,b.x+b.w/2,b.y+21)})}}
