/* Capture Donjon — jeu/test.js */
/* ================= mode test (touche ² ou F9 en jeu) =================
   Pour essayer tout le contenu sans devoir tout réussir. Une partie où il a servi est marquée « MODE TEST » :
   ses captures ne s'inscrivent pas au bestiaire, pour garder la vraie collection propre. */
const TST_W=936,TST_H=500,TST_X=SCX-TST_W/2,TST_Y=TOP+(H-TOP-TST_H)/2;
function tstMon(){return act()}
function tstSay(t){G.tstMsg={t,t0:performance.now()}}
const TST_ACTS=[
 ['Créature active',[
  ['+1 niveau',()=>{const m=tstMon();levelUp(m);m.xp=0;tstSay(`${sp(m.id).name} passe Nv ${m.lvl}`)}],
  ['+5 niveaux',()=>{const m=tstMon();for(let k=0;k<5;k++)levelUp(m);m.xp=0;tstSay(`${sp(m.id).name} passe Nv ${m.lvl}`)}],
  ['+5 points de stats',()=>{const m=tstMon();m.pts=(m.pts||0)+5;tstSay('+5 points à répartir (onglet Progression)')}],
  ['Rendre chromatique ✦',()=>{const m=tstMon();m.shiny=true;m.chroma=rollChroma();shinyFx(P.x,P.y);tstSay(`✦ ${CHROMA[m.chroma].n}`)}],
  ['Soigner l\'équipe',()=>{G.team.forEach(m=>{m.hp=m.max;m.ko=false});tstSay('Équipe soignée')}],
  ['Invincible : ',()=>{G.god=!G.god;tstSay(G.god?'Invincible activé':'Invincible désactivé')},()=>G.god?'OUI':'non']]],
 ['Objets',[
  ['+50 pièces',()=>{G.coins+=50;tstSay('+50 pièces')}],
  ['+5 de chaque cupule',()=>{BK.forEach(k=>G.balls[k]=(G.balls[k]||0)+5);tstSay('+5 cupules de chaque sorte')}],
  ['+3 bombes et +3 clés',()=>{G.bombs=(G.bombs||0)+3;G.pkeys=(G.pkeys||0)+3;tstSay('+3 Baies Boum, +3 clés')}],
  ['Breloque au hasard',()=>{gainCharm(rollCharm(),P.x,P.y);tstSay('Breloque ajoutée au sac')}],
  ['CT au hasard',()=>{gainCT(rollCT(),P.x,P.y);tstSay('CT ajoutée au sac')}],
  ['Vitamine au hasard',()=>{(G.vits=G.vits||[]).push(rollVit());tstSay('Vitamine ajoutée au sac')}],
  ['Les 8 clés de boss',()=>{(G.bossOrder||BOSS_IDS).slice(0,8).forEach(id=>{G.keys=G.keys||[];if(!G.keys.includes(id))G.keys.push(id)});tstSay('8 clés sur 8')}]]],
 ['Salle et carte',[
  ['Vaincre les ennemis',()=>{const r=R();(r.enemies||[]).forEach(e=>{e.hp=0});tstSay('Ennemis vaincus')}],
  ['Créature sauvage ici',()=>{G.tstSpawn='n';tstSay('Elle apparaît en fermant ce menu')}],
  ['Chromatique sauvage ✦',()=>{G.tstSpawn='s';tstSay('Elle apparaît en fermant ce menu')}],
  ['Créature dans l\'équipe',()=>{if(G.team.length>=4){tstSay('Équipe pleine (4)');return}const id=pickSpecies();joinTeam(id,act().lvl,'test');tstSay(`${sp(id).name} rejoint l'équipe`)}],
  ['Champion dans la salle',()=>{const r=R(),c=(r.enemies||[]).filter(e=>e.kind==='mon'&&!e.boss&&!e.champ);let e=c[0];if(!e){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>160);e=mkMonEnemy(enemySpecies(),x,y,act().lvl);r.enemies.push(e);r.cleared=false}makeChampion(e,pick(Object.keys(CHAMP)));tstSay(`Champion ${CHAMP[e.champ].n} !`)}],
  ['+1 Super Bonbon',()=>{G.candies=(G.candies||0)+1;tstSay('Super Bonbon rangé dans le sac')}],
  ['Révéler la carte',()=>{Object.values(G.rooms).forEach(r=>{r.visited=true;r.hidden=false});tstSay('Carte révélée')}]]]];
/* trois onglets : le jeu (3 colonnes), les quêtes légendaires (4 colonnes) et Croo (le reste) */
const TST_TABS=['Général','Légendaires','Croo','Tirs'];let tstTab=0;
function tstCols(){return tstTab===3?TST_ACTS.slice(11):tstTab===2?TST_ACTS.slice(7,11):tstTab?TST_ACTS.slice(3,7):TST_ACTS.slice(0,3)}
const tstTabR=i=>({x:TST_X+TST_W-24-(TST_TABS.length-i)*72+4,y:TST_Y+16,w:68,h:29});
/* onglet où se trouve un bouton (pour les tests automatiques) */
function tstFind(lab){for(let k=0;k<TST_TABS.length;k++){tstTab=k;const b=tstButtons().find(b=>b.lab.startsWith(lab));if(b)return b}return null}
function tstButtons(){const out=[],A=tstCols(),nc=A.length,cw=(TST_W-48-12*(nc-1))/nc;A.forEach(([sec,list],c)=>list.forEach(([lab,fn,st],i)=>out.push({x:TST_X+24+c*(cw+12),y:TST_Y+96+i*37,w:cw,h:31,lab,fn,st})));
 for(let f=1;f<=9;f++)out.push({x:TST_X+24+(f-1)*((TST_W-48)/9),y:TST_Y+TST_H-86,w:(TST_W-48)/9-8,h:40,lab:f===9?'★':String(f),fl:f});return out}
function openTest(){if(G.mode!=='play')return;G.mode='test';G.tstSpawn=null;G.tstMsg=null;for(const k in keys)keys[k]=false;mouse.down=false;uiSnd('open')}
function closeTest(){if(G.mode!=='test')return;uiSnd('close');resumePlay();const s=G.tstSpawn;G.tstSpawn=null;if(s){const r=R();if(r.wild){msg('Une créature sauvage est déjà là');return}r.encSeen=false;G.forceShiny=s==='s';r.wsh=s==='s';spawnWild(r);G.forceShiny=false;if(r.type!=='combat'||!G.enc)openEncounter(r,'wild')}}
function tstFloor(f){G.test=true;G.floor=f-1;G.mode='play';nextFloor();G.mode='test';tstSay(f===9?'Couche finale : la Grande Porte':`Couche ${f} : ${coucheNom(f)}`)}
function tstClick(p){for(let k=0;k<TST_TABS.length;k++)if(inR(p,tstTabR(k))){tstTab=k;uiSnd('tab');return}for(const b of tstButtons())if(inR(p,b)){G.test=true;if(b.fl)tstFloor(b.fl);else b.fn();uiSnd('ok');saveRun();return}if(!inR(p,{x:TST_X,y:TST_Y,w:TST_W,h:TST_H}))closeTest()}
function drawTest(){ctx.fillStyle='rgba(5,3,10,.72)';ctx.fillRect(0,0,W,H);frame(TST_X,TST_Y,TST_W,TST_H,'#ff9f68',{r:16,lw:4});
 ctx.textAlign='left';ctx.fillStyle='#ff9f68';ctx.font=F(22,700);ctx.fillText('Mode test',TST_X+24,TST_Y+40);ctx.fillStyle='#b3a6c6';ctx.font=F(12);ctx.fillText('Les captures d\'une partie de test ne comptent pas dans le bestiaire.   ² / F9 / Échap : fermer',TST_X+24,TST_Y+60);
 TST_TABS.forEach((n,k)=>{const b=tstTabR(k),on=k===tstTab,hv=inR(mouse,b);ctx.fillStyle=on?'#ff9f68':hv?'#3a2c52':'#1d1628';rr(b.x,b.y,b.w,b.h,8);ctx.fill();ctx.strokeStyle=on?'#ffd0a8':'#4a3d60';ctx.lineWidth=1.5;rr(b.x,b.y,b.w,b.h,8);ctx.stroke();ctx.fillStyle=on?'#1b1422':'#e8dff5';{let z=12;ctx.font=F(z,700);while(z>8&&ctx.measureText(n).width>b.w-6)ctx.font=F(z-=.5,700)}ctx.textAlign='center';ctx.fillText(n,b.x+b.w/2,b.y+22)});ctx.textAlign='left';
 const A=tstCols();A.forEach(([sec],c)=>{const nc=A.length,cw=(TST_W-48-12*(nc-1))/nc;ctx.fillStyle='#9be7ff';ctx.font=F(12,700);ctx.fillText(sec.toUpperCase(),TST_X+24+c*(cw+12),TST_Y+86)});
 ctx.fillStyle='#9be7ff';ctx.font=F(12,700);ctx.fillText(`ALLER À LA COUCHE (actuelle : ${G.floor>=9?'finale':G.floor})`,TST_X+24,TST_Y+TST_H-96);
 for(const b of tstButtons()){const hv=inR(mouse,b),cur=b.fl&&b.fl===G.floor;ctx.fillStyle=hv?'#3a2c52':cur?'#2c2140':'#1d1628';rr(b.x,b.y,b.w,b.h,8);ctx.fill();ctx.strokeStyle=hv?'#ff9f68':cur?'#f2c14e':'#33284a';ctx.lineWidth=1.5;rr(b.x,b.y,b.w,b.h,8);ctx.stroke();
  ctx.fillStyle=b.fl?(cur?'#f2c14e':'#fff'):'#e8dff5';ctx.font=b.fl?F(16,700):F(13,600);ctx.textAlign=b.fl?'center':'left';const lab=b.lab+(b.st?b.st():'');if(!b.fl){let fz=13;while(fz>9.5&&ctx.measureText(lab).width>b.w-18){fz-=.5;ctx.font=F(fz,600)}}ctx.fillText(lab,b.fl?b.x+b.w/2:b.x+12,b.y+(b.fl?26:20))}
 if(G.tstMsg&&performance.now()-G.tstMsg.t0<2500){ctx.textAlign='center';ctx.fillStyle='#7dff8a';ctx.font=F(14,700);ctx.fillText(G.tstMsg.t,SCX,TST_Y+TST_H-18)}}
function drawTestBadge(){if(!G.test)return;ctx.save();ctx.font=F(10,700);const t=G.god?'MODE TEST · INVINCIBLE':'MODE TEST',w=ctx.measureText(t).width+14;ctx.fillStyle='rgba(255,159,104,.9)';rr(12,H-26,w,16,5);ctx.fill();ctx.fillStyle='#1b1422';ctx.textAlign='left';ctx.fillText(t,19,H-14.5);ctx.restore()}
