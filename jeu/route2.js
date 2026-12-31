/* Capture Donjon — jeu/route2.js */
/* ================= la route 2 : la Forêt de nuit, le Cœur de la forêt, la Forge abandonnée, la Fonderie noire, le Cimetière des dragons, le Grand Ossuaire, le Seuil de la source, puis la Source (perdu.js) (mode test, onglet « Boss ») =================
   Actif quand G.rt existe et G.floor===G.rt.fl (la couche remplace une couche ordinaire de même difficulté).
   Une fiche RTL par couche : nom, types des ennemis, ennemis par vague (vagues 1-3, 4-6, 7-9, 10), vague des formes évoluées, plan des salles.
   out:'trou' : pas de porte en haut, le sol s'ouvre et on descend (changement de décor) ; chute:true : on arrive d'en haut.
   inv : types des invités, des créatures de la génération 1 qui se glissent plus rarement dans les vagues (rtInv).
   On passe d'une couche à l'autre par la porte du haut ou le gouffre (rtNext) : l'équipe et ses PV suivent, tout le reste est neuf ;
   les géants sont tirés au départ (G.rt.bosses), jamais deux fois le même.
   · Grande salle centrale (25×15), un cristal noir au milieu ; petites salles : boutique, breloque,
     CT derrière une grille (Passe-partout) ; leur place dépend de la couche. En haut, la porte vers la suite, fermée jusqu'au boss.
   · 10 vagues de 6 à 10 ennemis, en groupes de 3 ou 4 (un toutes les RTG2 s, d'un autre côté), annoncés au sol RTAV s avant.
     Vague vidée : la suivante part aussitôt. Pas finie en RTC s : la suivante arrive quand même (RTMX en même temps au plus).
   · Pauses après les vagues 3, 6, 9 et 10, une fois la salle vide : portes ouvertes, butin ; frapper le cristal relance.
   · Première couche, après la vague 3 (demandé par l'auteur) : une créature commune apparaît seule dans la salle, à capturer (phase 'commun'),
     puis vient la pause. Un départ se fait souvent avec un starter seul.
   · Puis le cristal se brise : un boss géant (geant-combat.js). Vaincu, la porte s'ouvre.
   · Vague bonus facultative : on voit la silhouette et les types avant ; réussie, la créature sauvage vient se faire capturer.
   · plus : espèces ajoutées aux types de la couche (Bisonceau dans la Forge). '…':'fusion' dans le plan : la machine de fusion (5e couche),
     ouverte, une seule fusion ; son tirage est fait à l'arrivée dans la couche (F.fus).
   · Défaite seulement si toute l'équipe est K.O. Boss, créature bonus, breloque et CT sont tirés à l'arrivée dans la couche.
   La partie normale est mise de côté (RTB) et revient telle quelle à la sortie. Sauvegarde pendant la route : route2-sauvegarde.js. */
const RTL=[
 {n:'Forêt de nuit',v:'route:',bio:'foret',ty:['tenebres','insecte','plante'],inv:['insecte','plante','poison'],nb:[6,8,10,10],ev:5,xp:.37,loot:.29,plan:{'-1,0':'shop','1,0':'charm','0,1':'ct'}},
 {n:'Cœur de la forêt',v:'route2:',bio:'foret',out:'trou',ty:['tenebres','spectre','psy'],inv:['spectre','psy','fee'],nb:[7,9,10,10],ev:4,xp:.35,loot:.29,plan:{'1,0':'shop','-1,0':'charm','-2,0':'ct'}},
 {n:'Forge abandonnée',v:'forge:',bio:'forge',chute:true,ty:['acier','elec','combat'],plus:[230,231],inv:['elec','combat','feu'],nb:[6,8,10,10],ev:4,xp:.4,loot:.34,plan:{'0,1':'shop','1,0':'charm','-1,0':'ct'}},
 {n:'Fonderie noire',v:'forge2:',bio:'forge',out:'trou',ty:['acier','tenebres','combat'],inv:['feu','combat','spectre'],nb:[8,10,10,10],ev:3,xp:.35,loot:.3,plan:{'-1,0':'shop','1,0':'charm','2,0':'ct'}},
 {n:'Cimetière des dragons',v:'cim:',bio:'cimetiere',chute:true,ty:['dragon','glace','sol'],inv:['glace','dragon','fee'],nb:[6,8,10,10],ev:4,xp:.4,loot:.36,plan:{'-1,0':'shop','0,1':'charm','1,0':'ct','0,2':'fusion'}},
 {n:'Grand Ossuaire',v:'cim2:',bio:'cimetiere',out:'trou',ty:['dragon','tenebres','glace'],inv:['dragon','spectre','glace'],nb:[8,10,10,10],ev:3,xp:.35,loot:.32,plan:{'-1,0':'ct','1,0':'charm','2,0':'shop'}},
 {n:'Seuil de la source',v:'seuil:',bio:'seuil',chute:true,ty:['fee','tenebres','psy'],inv:['spectre','fee','psy'],nb:[8,10,10,10],ev:3,xp:.35,loot:.32,plan:{'1,0':'shop','0,1':'charm','-1,0':'ct'}},
 {n:'La Source',v:'source:',bio:'seuil',fin:true,ty:['tenebres'],inv:['spectre'],nb:[0,0,0,0],ev:1,xp:1,loot:1,plan:{'-1,0':'shop'}}];
const RTW=10,RTG2=3.5,RTAV=1.1,RTC=15,RTMX=20,RTP=[3,6,9],RTBN=12;const rtL=()=>RTL[G.rt.i];
let RTB=null,rtKill=false;const rtOn=()=>!!(G&&G.rt&&G.floor===G.rt.fl),rtMain=()=>rtOn()&&G.rooms&&R().type==='vague';
{const o=biomeOf;biomeOf=function(f){return rtOn()&&f===G.rt.fl?rtL().bio:o(f)}}
/* ---- entrer, recommencer, sortir ---- */
/* par = 'passage' : arrivée au début de la couche 1, souvent seul au Nv 1. Difficulté de la couche 1 au lieu de la 2 */
/* vagues qui grossissent : 6 ennemis (1 à 3), 8 (4 à 6), 10 ensuite à la première couche ; 7, 9 puis 10 à la deuxième ; 6, 8 puis 10 à la troisième, dont les ennemis sont plus solides ; 8 puis 10 à la quatrième ; demandé par l'auteur après essai (3 à 6 : « bien trop peu ») */
const rtNb=w=>rtL().nb[Math.min(3,Math.floor((w-1)/3))];
function rtStart(help,lv=1,par=null,de=0){if(par!=='passage')G.test=true;/* par le passage : la partie garde son état, et la route compte (succes-route.js) */if(!RTB){saveRun();RTB=JSON.stringify(Store.runs[Store.slot])}
 if(lv>1)for(const m of G.team)while(m.lvl<lv){levelUp(m);m.xp=0}
 if(help)while(G.team.length<3){const own=new Set(G.team.map(m=>m.id)),l=G2N.filter(i=>sp(i).stage===1&&EVO[i].len>1&&!own.has(i));G.team.push(joinMon(pick(l),act().lvl))}
 for(const m of G.team){m.ko=false;m.hp=m.max}
 const bosses=Object.keys(GTD);for(let i=bosses.length-1;i>0;i--){const j=ri(0,i);[bosses[i],bosses[j]]=[bosses[j],bosses[i]]}
 G.leg=null;G.geant=null;G.rt={help,lv,par,de,bosses,T:0,kills:0,hits0:G.bossHits||0};rtLayer(de);G.floor=G.rt.fl;genFloor();rtArrive()}
/* tirages de la couche i, faits à l'arrivée */
/* créatures rares : celles qu'aucune vague n'amène (sans évolution, et nouvelles évolutions de la génération 1, dès la 2e couche).
   Une vague bonus sur RTRP les propose, selon les types de la couche, d'abord celles qui manquent au bestiaire */
const RTRP=4,rtRareP=()=>(Store.ach||{}).g2_105?2:RTRP/* Pacte de la nuit */,rtRare=i=>!!G2[i]&&(EVO[i].len===1||!!EVO[i].prev),rtRares=k=>G2N.filter(i=>rtRare(i)&&(k>0||!EVO[i].prev)&&RTL[k].ty.some(t=>hasT(sp(i),t)));
function rtBonusId(k){const L=RTL[k],r=rtRares(k);if(r.length&&Math.random()*rtRareP()<1){const n=r.filter(i=>!Store.caught[i]);return pick(n.length?n:r)}return pick(G2N.filter(i=>i>=168&&EVO[i].len>1&&!rtRare(i)&&(L.ty.some(t=>hasT(sp(i),t))||(L.plus||[]).includes(i))&&sp(i).stage<=2))}
function rtLayer(i){for(const k in FORS)delete FORS[k];/* décors de la couche quittée : mémoire rendue */const L=RTL[i],F=G.rt;
 Object.assign(F,{i,fl:Math.min(8,(F.par?1:2)+i)/* la couche 9 du jeu ordinaire a ses propres règles */,ph:L.fin?'per0':'attente',enc0:0,k:0,cur:null,lib:0,cu:[],dit:0,dit3:0,boum:0,ecl:0,enc:0,w:0,t:0,wt:0,next:0,q:[],cd:1,ck:0,off:0,warn:0,exit:false,bord:0,ban:0,brk:0,boss:F.bosses[i],bonus:rtBonusId(i),fus:fusRoll({}),com:i?0:pick(G2N.filter(k=>k>=168&&sp(k).tier==='commun'&&L.ty.some(t=>hasT(sp(k),t)))),comSh:rollShiny(),bonusSh:rollShiny(),charm:rollCharm(),ct:rollCT()})}
function rtArrive(){const F=G.rt,L=rtL();enter('0,0',null);P.x=CX;P.y=IY1-120;for(const f of G.team){f.fx=P.x;f.fy=P.y}G.pb=[];G.eb=[];updCam(true);resumePlay();G.msgs=[];G.texts=[];G.enc=null;F.in=performance.now();
 if(L.fin){msg('Quelqu\'un se tient au bord du puits');msg('Une boutique est restée ouverte, à gauche');return}msg(`Route 2 · ${L.n} : dix vagues, puis un géant`);msg(L.bio==='seuil'?'Plus de couleurs, plus de bruit. Les lieux que tu as traversés s\'effacent ici, un à un':L.chute&&L.bio==='cimetiere'?'Le sable a amorti la chute. Ici dorment les dragons, et ceux qu\'on a oubliés':L.chute?'Loin au-dessus, le gouffre se referme. Ici, les fours couvent encore':F.i?'Le chemin s\'est refermé derrière toi. Le cristal noir t\'attend':'Frappe le cristal noir pour réveiller la première vague')}
/* avancer : même règles qu'entre deux couches ordinaires (nextFloor), l'équipe garde ses blessures */
function rtNext(){rtLayer(G.rt.i+1);G.geant=null;G.floor=G.rt.fl-1;nextFloor();rtArrive()}
/* descendre : le puits qui défile du jeu ordinaire (descente.js) ; la couche change pendant la chute */
const RTT={get x(){return CX},get y(){return IY0+100}};
function rtFall(){if(G.rt.i+1>=RTL.length){rtEnd(true);return}const T=RTT;G.trap={x:T.x,y:T.y,side:0};startDescend();G.trap=null;if(G.desc)G.desc.rt=true}
{const o=nextFloor;nextFloor=function(){const d=G.desc;if(!d||!d.rt||d.fait)return o();d.fait=true;rtNext();G.rt.in=0}}
function rtRestore(){const c=RTB;RTB=null;const s=c&&sanitizeRun(JSON.parse(c));if(!s){G={mode:'home',msel:0};return false}newGame(null,s);Store.runs[Store.slot]=JSON.parse(c);G.intro=null;resumePlay();return true}
function rtEnd(win){const F=G.rt;if(F.res)return;F.win=win;F.res=performance.now();G.mode='rtfin';for(const k in keys)keys[k]=false;mouse.down=false;if(win)jingle('victoire')}
/* rien n'est effacé pendant la route, et on n'écrit que par route2-sauvegarde.js */
let rtEcrit=false;
{const o=saveRun;saveRun=function(){if(rtOn()&&!rtEcrit)return;o()}}
{const o=clearRun;clearRun=function(){if(rtOn())return;o()}}
{const o=tstFloor;tstFloor=function(f){if(G.rt)G.rt=null;o(f)}}
/* ---- plan et salles ---- */
{const o=genFloor;genFloor=function(){if(!rtOn())return o.apply(this,arguments);G.rooms={'0,0':{gx:0,gy:0,type:'vague',sz:'big',cleared:true}};for(const[k,t]of Object.entries(rtL().plan)){const[gx,gy]=k.split(',').map(Number);G.rooms[k]=t==='shop'?{gx,gy,type:'shop',cleared:true}:t==='fusion'?{gx,gy,type:'fusion',cleared:true}:{gx,gy,type:'tresor',rk:t,cleared:true,...(t==='ct'?{locked:true}:{})}}G.roomsFloor=G.floor;G.trap=null;G.rumor=false}}
{const o=initRoom;initRoom=function(r){if(!rtOn()||gtOn())return o(r);const F=G.rt;
 if(r.type==='shop'){o(r);r.grid=new Array(COLS*ROWS).fill(0);connected(r);return}
 if(r.type==='fusion')r.fus=F.fus;
 r.init=true;r.enemies=[];r.pick=[];r.items=[];r.grass=[];r.fires=[];r.gift=null;r.grid=new Array(COLS*ROWS).fill(0);rtMode(r);
 for(const i of foretMake().cells)if(i>=0&&i<r.grid.length)r.grid[i]=1;connected(r);
 if(r.rk==='charm'&&F.charm){r.pick.push({x:CX,y:CY,k:'charm',id:F.charm,ped:true});msg('Une breloque repose sur un piédestal')}
 if(r.rk==='ct'&&F.ct){r.pick.push({x:CX,y:CY,k:'ct',id:F.ct,ped:true});msg('Une CT repose sur un piédestal')}}}
/* ouvertures de la salle affichée */
const RTS=[['h',0,-1],['b',0,1],['g',-1,0],['d',1,0]],rtSides=r=>RTS.map(([s,a,b])=>[s,G.rooms[(r.gx+a)+','+(r.gy+b)]]).filter(x=>x[1]);
/* côtés ouverts de la grande salle : petites salles, porte du haut (sauf gouffre), chemin d'arrivée (sauf chute) */
const rtOuv=()=>{const L=rtL(),p=L.plan;return(L.out||L.fin?'':'h')+(p['0,1']||!L.chute?'b':'')+(p['-1,0']?'g':'')+(p['1,0']?'d':'')};
function rtMode(r){FORMODE=(G.rt.lib?'sourcelib:':rtL().v)+(r.type==='vague'?rtOuv():rtSides(r).map(x=>x[0]).join(''))}
const RTD={h:['#7af0e0','#1c4a4c'],shop:['#6fdca0','#1c4a34'],charm:['#ffd84a','#5a3c1a'],ct:['#9be7ff','#1c3a5a'],fusion:['#dc84ec','#46204e'],ret:['#c8c0e8','#2c2448'],no:['#a45ce0','#2c1744']};
function rtDoors(r){const f=foretMake(),V=r.type==='vague',shut=!r.cleared&&!dazeOut(r,true),L=rtSides(r).map(([s,n])=>[s,Math.abs(n.gx)+Math.abs(n.gy)<Math.abs(r.gx)+Math.abs(r.gy)?RTD.ret:RTD[n.rk||n.type],shut?'ronces':n.locked?'grille':'']);
 if(V){const O=rtOuv();if(O.includes('h'))L.push(['h',RTD.h,!G.rt.exit||shut?'ronces':'']);if(O.includes('b')&&!L.some(x=>x[0]==='b'))L.push(['b',RTD.no,'ronces'])/* le chemin d'où l'on vient */}
 const key=L.map(x=>x[0]+x[2]+x[1][0]).join();if(f.dk0===key)return;f.dk0=key;for(const[s,c,k]of L)f.doorAt(s,k==='ronces'?RTD.no:c,k)}
/* ---- vagues ---- */
/* deux espèces par vague, d'un même type ; formes évoluées à partir de la vague ev de la fiche */
function rtSpecies(w){const L=RTL[G.rt.i],t=L.ty[(w+G.rt.ck)%L.ty.length],all=G2N.filter(i=>i>=168&&EVO[i].len>1&&!EVO[i].prev&&(hasT(sp(i),t)||(L.plus||[]).includes(i))),st=x=>all.filter(i=>sp(i).stage===x);const a=pick(st(1)),b=pick(w>=L.ev?st(2):st(1))||a;return rtMix(a,b,w)}
/* « lourds », Acier (en groupe, un mur de boucliers) et Roche (en groupe, une pluie de rochers) : une seule de ces espèces par vague, en second, une créature sur trois ou quatre (rtGroup) */
const rtAc=i=>hasT(sp(i),'acier')||hasT(sp(i),'roche');
function rtMix(a,b,w){if(rtAc(a)&&rtAc(b)){const L=rtL(),l=G2N.filter(i=>i>=168&&EVO[i].len>1&&!EVO[i].prev&&!rtAc(i)&&sp(i).stage===(w>=L.ev?2:1)&&L.ty.some(t=>hasT(sp(i),t)));a=pick(l)}return rtAc(a)?[b,a]:[a,b]}
/* invités de la génération 1, décidé par l'auteur (« plus rarement, pour combler et varier ») : une vague sur deux, une espèce, une créature par groupe, soit environ un ennemi sur sept.
   Jamais d'Acier ni de Roche, de légendaire ni de forme finale */
const RTINV=.5;
function rtInv(w){if(Math.random()>=RTINV)return 0;const L=rtL(),st=w>=L.ev&&Math.random()<.6?2:1,l=DEX.filter(d=>d.id<=151&&!isMythe(d)&&d.stage===st&&!rtAc(d.id)&&L.inv.some(t=>hasT(d,t)));return l.length?pick(l).id:0}
function rtGroup(ids,n,side,t,w){const r=R(),lx=IX1-IX0,ly=IY1-IY0,near=(x,y)=>side===0?x<IX0+lx*.34:side===1?x>IX1-lx*.34:side===2?y<IY0+ly*.36:y>IY1-ly*.36;
 for(let k=0;k<n;k++){let c=null;for(const d of[230,170,120]){c=freeCell(r,(x,y)=>near(x,y)&&dist(x,y,P.x,P.y)>d&&dist(x,y,CX,CY)>90);if(near(...c)&&dist(c[0],c[1],P.x,P.y)>110)break}const L=rollLvl();
  G.rt.q.push({x:c[0]+rnd(-9,9),y:c[1]+rnd(-9,9),id:k===1&&ids[2]?ids[2]:ids[(rtAc(ids[1])?k%3===2:k%2&&Math.random()<.8)?1:0],l:Math.max(1,L.l+(w>7?1:0)),el:!!L.elite&&w>3,t:t+k*.12,on:false,champ:w===RTW&&k===0&&t===0})}}
function rtWave(){const F=G.rt,L=RTL[F.i];F.w++;F.ph='vague';F.wt=0;F.next=0;R().cleared=false;const ids=[...rtSpecies(F.w),rtInv(F.w)],s=ri(0,3),d=pick([1,3]);/* groupes de 3 ou 4, chacun d'un autre côté */const nb=rtNb(F.w),ng=Math.ceil(nb/4);for(let g=0,left=nb;g<ng;g++){const c=Math.ceil(left/(ng-g));rtGroup(ids,c,(s+g*d)%4,g*RTG2,F.w);left-=c}
 F.ban=performance.now();atkSnd('rumble',null,null,.6);G.shake=Math.max(G.shake||0,.12)}
const rtAlive=()=>R().enemies.filter(e=>e.hp>0&&!e.dead).length;
function rtQueue(dt){const F=G.rt,r=R();for(const q of F.q){q.t-=dt;if(!q.on&&q.t<=0){q.on=true;q.a=RTAV;q.t0=performance.now()}else if(q.on){q.a-=dt;if(q.a<=0){q.dead=true;/* jamais sur le joueur */if(dist(q.x,q.y,P.x,P.y)<70){const c=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>150&&dist(x,y,q.x,q.y)<330);q.x=c[0];q.y=c[1]}
    const e=mkMonEnemy(q.id,q.x,q.y,q.l,q.el);e.wv=1;if(q.champ)makeChampion(e,pick(['rapide','colosse','explosif']));r.enemies.push(e);burst(q.x,q.y,'#a45ce0',14,140);atkSnd('blip',q.x,q.y)}}}F.q=F.q.filter(q=>!q.dead)}
const RTCOM=3;
function rtCommun(){const F=G.rt,r=R();F.ph='commun';G.eb=[];jingle('level');r.wsh=F.comSh;r.encSeen=false;spawnWild(r,F.com);if(!r.wild){rtPause();return}
 const c=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>150&&dist(x,y,P.x,P.y)<420&&dist(x,y,CX,CY)>130);r.wild.x=c[0];r.wild.y=c[1];addPick(r,CX+52,CY+120,'heart');msg('La forêt se tait… Une créature sauvage s\'approche, seule');openEncounter(r,'wild')}
function rtPause(){const F=G.rt,r=R();F.ph='pause';F.cd=1.3;clearRoom(r);G.eb=[];for(let i=0;i<3;i++)addPick(r,CX-46+i*46,CY+86,'coin');addPick(r,CX,CY+120,'heart');jingle('level');msg(F.w>=RTW?'Les dix vagues sont passées… Quelque chose d\'énorme approche. Prépare-toi, puis frappe le cristal':`Pause : portes ouvertes. Frappe le cristal pour la vague ${F.w+1}`)}
function rtBoss(){const F=G.rt,r=R();F.ph='boss';r.cleared=false;F.brk=performance.now();burst(CX,CY-20,'#a45ce0',40,300);burst(CX,CY-20,'#1a0f30',30,240);atkSnd('thud');G.shake=.5;G.pb=[];G.eb=[];G.geant={id:F.boss,ph:'intro',t:0};gtFoe(F.boss)}
function rtBossDone(){const F=G.rt,r=R();G.geant=null;r.enemies=[];G.noFire=false;G.eb=[];G.strikes=[];G.haz=[];F.exit=true;F.ph='bonus?';F.cd=1;clearRoom(r);gainXp(26,lvlRef()+3,CX,CY);addPick(r,CX-70,CY+90,'coin5');addPick(r,CX+70,CY+90,'superball');addPick(r,CX-24,CY+110,'heart');addPick(r,CX+24,CY+110,'heart');if(rtL().out){for(let k=0;k<4;k++)burst(RTT.x+rnd(-50,50),RTT.y+rnd(-20,20),k%2?'#6c68a0':RTTC[rtL().bio][10],14,200);atkSnd('thud');G.shake=.5}msg(rtL().out?'Le sol s\'effondre : '+RTTC[rtL().bio][12]+' monte du gouffre':'La porte du haut s\'ouvre vers la suite');msg('Un éclat du cristal bat encore : une vague bonus, si tu veux')}
function rtBonus(){const F=G.rt;F.ph='bonus';F.warn=0;R().cleared=false;F.brk=performance.now();burst(CX,CY-14,'#7af0e0',26,220);const ids=rtRare(F.bonus)?rtSpecies(9)/* trop fort à plusieurs : la créature rare vient seule, à la fin */:rtMix(F.bonus,rtSpecies(9)[0],9),s=ri(0,3);for(let g=0;g<3;g++)rtGroup(ids,RTBN/3,(s+g)%4,g*RTG2,9);F.ban=performance.now();G.shake=.3;atkSnd('rumble')}
/* cristal : on le frappe d'un tir ou en le touchant ; la vague bonus demande de le toucher deux fois */
function rtCrystal(dt){const F=G.rt,B=F.ph==='bonus?',rad=B?30:42;if(!['attente','pause','bonus?'].includes(F.ph))return;const near=dist(P.x,P.y,CX,CY)<rad+P.r+3;pushOut(CX,CY,rad+P.r-4);F.cd=Math.max(0,F.cd-dt);if(!near)F.off=1;let h=near&&F.off;
 for(const b of G.pb||[])if(b.l>0&&dist(b.x,b.y,CX,CY-14)<(B?20:32)){b.l=0;burst(b.x,b.y,'#c9a0ff',5,90);if(!B)h=true}
 if(!h||F.cd>0)return;F.cd=.6;F.off=0;if(B){if(!F.warn){F.warn=1;msg('Vague bonus : si toute l\'équipe tombe, c\'est la défaite. Écarte-toi, puis touche encore l\'éclat pour la lancer');atkSnd('chime');return}rtBonus();return}
 atkSnd('chime');burst(CX,CY-20,'#c9a0ff',24,200);G.shake=.2;if(F.w>=RTW)rtBoss();else rtWave()}
function rtUpd(dt){const F=G.rt,r=R();if(!rtMain())return;F.T+=dt;if(rtL().fin){perUpd(dt);return}rtQueue(dt);rtCrystal(dt);
 if(F.ph==='vague'){F.wt+=dt;const n=rtAlive(),q=F.q.length,stop=RTP.includes(F.w)||F.w>=RTW;if(!n&&!q){if(stop){if(F.com&&F.w===RTCOM)rtCommun();else rtPause()}else{F.next+=dt;if(F.next>1.1)rtWave()}}else{F.next=0;if(!stop&&F.wt>=RTC&&n+q+rtNb(F.w+1)<=RTMX)rtWave()}}
 else if(F.ph==='commun'){if(!r.wild){F.com=0;rtPause()}}
 else if(F.ph==='bonus'){if(!rtAlive()&&!F.q.length){F.ph='capture';r.wsh=F.bonusSh;r.encSeen=false;spawnWild(r,F.bonus);if(r.wild){r.wild.x=CX;r.wild.y=CY}openEncounter(r,'wild')}}
 else if(F.ph==='capture'&&!r.wild){if(!r.cleared)clearRoom(r);F.bon=(F.bon||0)+1;rtBonFait(F.bon);F.ph='fini';msg(rtL().out?'Le gouffre mène plus bas':'La porte du haut mène plus loin')}
 if(rtL().out){const on=Math.hypot((P.x-RTT.x)/60,(P.y-RTT.y)/32)<1;if(!on)F.bord=1;if(F.exit&&r.cleared&&on&&F.bord&&!G.enc)rtFall();return}
 if(F.exit&&r.cleared&&Math.abs(P.x-CX)<34&&P.y<=IY0+P.r+4&&P.y<IY0+P.r+1){if(F.i+1<RTL.length)rtNext();else rtEnd(true)}}
{const o=update;update=function(dt){o(dt);if(!rtOn()||G.mode!=='play')return;try{rtUpd(dt)}catch(e){logErr('route 2',e)}}}
/* beaucoup d'ennemis : moitié moins d'expérience et de butin chacun, pour gagner autant que dans une couche ordinaire */
{const o=killEnemy;killEnemy=function(e){if(!rtOn()||!e||!e.wv||e.dead)return o(e);const r=R(),n=r.pick.length;rtKill=true;try{o(e)}finally{rtKill=false}G.rt.kills++;for(let i=r.pick.length-1;i>=n;i--)if(r.pick[i].k!=='charm'&&Math.random()>rtL().loot)r.pick.splice(i,1)}}
{const o=gainXp;gainXp=function(b,l,x,y){return o(rtKill?b*rtL().xp:b,l,x,y)}}
/* le boss tombe : la route reprend la main à la place de l'écran d'essai */
{const o=gtResult;gtResult=function(win){if(rtOn()){rtBossDone();return}o(win)}}
/* ---- dessin ---- */
/* cristal noir : éclats à facettes, sur la grille de 3 px ; se fissure au fil des vagues */
const RTCV={};function rtCrystalCv(small,cr){const key=small+'|'+cr;if(RTCV[key])return RTCV[key];const w=small?18:34,h=small?22:40,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),S=small?[[9,20,4,17]]:[[8,37,4,18],[26,37,4,21],[17,38,7,36]];
 for(const[x,y,q,H]of S)for(let j=0;j<=H;j++){const u=j/H,wd=u<.16?q*(.55+u*2.8):u>.62?q*(1-(u-.62)/.38):q,l=Math.round(x-wd),n=Math.round(wd*2);if(n<1)continue;g.fillStyle='#07050f';g.fillRect(l-1,y-j,n+3,1);for(let i=0;i<=n;i++){const v=i/n;g.fillStyle=v<.28?'#6a4a9c':v<.36?'#c9a0ff':v<.7?'#241738':'#130c20';g.fillRect(l+i,y-j,1,1)}}
 if(cr)for(let k=0;k<cr;k++){let x=17+((k*7)%9)-4,y=9+(k*5)%18;for(let i=0;i<6;i++){g.fillStyle=i%2?'#ff7ad8':'#ffd0f4';g.fillRect(x,y,1,1);x+=(k+i)%3-1;y+=1}}
 return RTCV[key]=c}
function drawRtCrystal(t){const F=G.rt,B=F.ph==='bonus?';if(!['attente','pause','vague','commun','bonus?'].includes(F.ph))return;const c=rtCrystalCv(B,B?0:Math.floor(F.w/2)),wait=F.ph!=='vague'&&F.ph!=='commun',fl=B?GR(Math.sin(t*2)*5)-6:0,x=GR(CX-c.width*1.5),y=GR(CY+24-c.height*3)+fl,pu=.5+.5*Math.sin(t*(wait?4:2));ctx.save();ctx.imageSmoothingEnabled=false;ctx.fillStyle='rgba(3,4,14,.5)';ctx.beginPath();ctx.ellipse(CX,CY+24,B?22:48,B?8:15,0,0,7);ctx.fill();ctx.drawImage(c,x,y,c.width*3,c.height*3);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(wait?.2:.1)+.16*pu;const g=ctx.createRadialGradient(CX,CY-20,4,CX,CY-20,B?60:110);g.addColorStop(0,B?'#7af0e0':'#a45ce0');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(CX-110,CY-130,220,220);ctx.restore();
 if(wait&&!B){const yy=GR(y-18-6*pu);ctx.fillStyle='#120d20';ctx.fillRect(GR(CX)-9,yy-3,21,15);ctx.fillStyle='#f2c14e';for(let k=0;k<3;k++)ctx.fillRect(GR(CX)-6+k*3,yy+k*3,15-k*6,3)}
 if(B){/* silhouette et types de la créature à gagner */const d=sp(F.bonus),s=animSprite(d,'front',0,false),k='sil'+d.id;let q=RTCV[k];if(!q){q=document.createElement('canvas');q.width=q.height=32;const h=q.getContext('2d');h.drawImage(s,0,0);h.globalCompositeOperation='source-atop';h.fillStyle='#0b0814';h.fillRect(0,0,32,32);RTCV[k]=q}
  ctx.save();ctx.imageSmoothingEnabled=false;const X=GR(CX-48),Y=GR(CY-190+Math.sin(t*2)*4);for(const[a,b]of[[-3,0],[3,0],[0,-3],[0,3]]){ctx.save();ctx.filter='brightness(0) invert(1)';ctx.globalAlpha=.55+.3*pu;ctx.drawImage(q,X+a,Y+b,96,96);ctx.restore()}ctx.drawImage(q,X,Y,96,96);ctx.restore();ctx.font=F_(12);const ts=[d.type,d.type2].filter(Boolean),ws=ts.map(z=>ctx.measureText(TD[z].n).width+14);let bx=CX-(ws.reduce((a,b)=>a+b,0)+(ts.length-1)*6)/2;for(const z of ts)bx+=badge(bx,Y+112,z,true,12)+6;ctx.textAlign='center';ctx.font=F_(14);ctx.lineWidth=4;ctx.strokeStyle='#120d20';const ra=rtRare(F.bonus),vb=ra?'Vague bonus · créature rare':'Vague bonus';ctx.strokeText(vb,CX,Y-6);ctx.fillStyle=ra?'#f2c14e':'#7af0e0';ctx.fillText(vb,CX,Y-6)}}
/* gouffre : dalles effondrées, parois qui s'enfoncent, braises au fond ; ronces en travers pendant la vague bonus */
const rtTrouC={},RTTC={foret:['#14102a','#4a4676','#35315c','#2c2850','#6c68a0','#8a86c0','#c2521e','#5e2616','#24101a','255,130,50','#ffb060','#ff7a30','une lueur de braise'],forge:['#0f0e15','#4b5160','#343946','#262934','#646d82','#8a94aa','#d8c48c','#7a6a48','#2a241c','230,205,140','#e8d8a8','#a89468','un vent chargé de sable'],cimetiere:['#150c18','#504052','#3a2c40','#2a2032','#7a6680','#a48cac','#8a4ac8','#4c2880','#1c1028','150,90,240','#e0b8ff','#a45ce0','une lumière violette, froide,']};function rtTrouCv(){const K=rtL().bio;if(rtTrouC[K])return rtTrouC[K];const Z=RTTC[K];const w=66,h=42,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),R0=mulberry(31),B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],bo=[...Array(24)].map(()=>R0()*.2),q=(x,y)=>{const a=((Math.atan2(y-20,x-33)/6.283*24)%24+24)%24,i=Math.floor(a);return Math.hypot((x-33)/27,(y-20)/14)-bo[i]*(1-a+i)-bo[(i+1)%24]*(a-i)+.08};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=q(x,y),d=B[y&3][x&3]/16;let k=null;if(v<1){const u=(y-6)/28,p=q(x,y+7);k=p>=1||y<13&&q(x,y-6)>=1?((x+Math.floor(y/3)*5)%7===0?Z[0]:y%4===0?Z[1]:Z[2]):u+d*.25>1.02?Z[6]:u+d*.3>.93?Z[7]:u+d*.4>.82?Z[8]:u+d*.4>.6?'#120a14':'#05040a';if(q(x,y-6)>=1)k=(x+Math.floor(y/3)*5)%7===0?Z[0]:y%3===0?Z[1]:Z[3];}else if(v<1.1)k=q(x,y-1)<1.0||q(x-1,y)<1?Z[4]:Z[5];else if(v<1.17)k='#0f0c1e';if(k){g.fillStyle=k;g.fillRect(x,y,1,1)}}
 for(let k=0;k<13;k++){const a=R0()*6.283,x=33+Math.cos(a)*30,y=20+Math.sin(a)*17,s=2+Math.floor(R0()*3);g.fillStyle='#0f0c1e';g.fillRect(x-1,y-1,s+2,s+1);g.fillStyle=Z[1];g.fillRect(x,y,s,s-1);g.fillStyle=Z[4];g.fillRect(x,y,s,1)}return rtTrouC[K]=c}
function drawRtTrou(t,lock){const c=rtTrouCv(),X=GR(RTT.x),Y=GR(RTT.y),x=X-99,y=Y-60;ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x,y,198,126);
 if(lock)for(let k=0;k<4;k++)for(let i=-24;i<=24;i++){const yy=GR(Y-24+k*15+Math.sin(i/3+k*2)*6);ctx.fillStyle='#120c1e';ctx.fillRect(X+i*3,yy,3,6);ctx.fillStyle=(i+k*3)%5===0?'#a45ce0':'#4c2c6c';ctx.fillRect(X+i*3,yy,3,3)}
 else{ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y+6,4,X,Y,130);g.addColorStop(0,`rgba(${RTTC[rtL().bio][9]},${.16+.06*Math.sin(t*3)})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(X-130,Y-130,260,260);for(let k=0;k<7;k++){const q=(t*.3+k/7)%1;ctx.globalAlpha=Math.sin(q*3.14);ctx.fillStyle=RTTC[rtL().bio][k%2?10:11];ctx.fillRect(GR(X+Math.sin(k*2.4+t)*40),GR(Y+15-q*110),3,3)}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';const b=GR(Y-18+Math.sin(t*4)*5);ctx.fillStyle='#120d20';ctx.fillRect(X-12,b-3,27,18);ctx.fillStyle='#7af0e0';for(let k=0;k<4;k++)ctx.fillRect(X-9+k*3,b+k*3,21-k*6,3)}ctx.restore()}
/* arrivées annoncées : cercle de ronces qui se referme */
function drawRtTele(t){for(const q of G.rt.q){if(!q.on)continue;const p=clamp(1-q.a/RTAV,0,1);ctx.fillStyle=`rgba(164,92,224,${.12+.2*p})`;ctx.beginPath();ctx.ellipse(q.x,q.y+8,30,17,0,0,7);ctx.fill();for(let k=0;k<12;k++){const a=k/12*6.283+t*1.5,R1=34-14*p;ctx.fillStyle=k%3?'#a45ce0':'#e0b0ff';ctx.fillRect(GR(q.x+Math.cos(a)*R1)-3,GR(q.y+8+Math.sin(a)*R1*.56)-3,6,6)}}}
{const o=drawRoom;drawRoom=function(r){if(!rtOn()){o(r);return}rtMode(r);rtDoors(r);const t=performance.now()/1000;ctx.fillStyle='#070a14';ctx.fillRect(-200,0,worldW()+400,worldH()+200);foretRoom();if(r.type!=='vague')return;if(rtL().out&&G.rt.exit){drawRtTrou(t,!r.cleared);drawRtCrystal(t);drawRtTele(t);return}drawRtCrystal(t);drawRtTele(t);
 if(G.rt.exit&&r.cleared){const y=GR(IY0+34+Math.sin(t*4)*5);ctx.fillStyle='#7af0e0';for(let k=0;k<3;k++)ctx.fillRect(GR(CX)-3-k*3,y+k*3,9+k*6,3)}}}
{const o=drawAmbiance;drawAmbiance=function(r,t){if(!rtOn()||gtOn()){o(r,t);return}const F=G.rt,L=[[P.x/3,P.y/3,r.type==='vague'?74:90,1]];if(r.type==='shop'||r.type==='fusion')L.push([CX/3,CY/3-20,120,1]);else if(r.type!=='vague')L.push([CX/3,CY/3,56,1]);else{if(rtL().fin)perLum(L);if(['attente','pause','vague','commun','bonus?'].includes(F.ph))L.push([CX/3,CY/3-6,46,.7]);if(F.exit&&rtL().out)L.push([RTT.x/3,RTT.y/3,40,1]);for(const e of r.enemies)if(e.hp>0)L.push([e.x/3,e.y/3,28,.95]);for(const q of F.q)if(q.on)L.push([q.x/3,q.y/3,18,.6]);if(r.wild)L.push([r.wild.x/3,r.wild.y/3,44,1])}foretDark(L,t)}}
/* ennemis cerclés de clair : ils se détachent du sol sombre (ombre portée nette dans quatre directions, sans flou) */
let rtLis=false;{const o=drawEnemy;drawEnemy=function(e){rtLis=rtOn()&&e.kind==='mon'&&(e.ghost>0?1:4);try{o(e)}finally{rtLis=false}}}
{const o=drawMon;drawMon=function(c,...a){if(rtLis&&c===ctx){const k=Math.max(1,Math.round(2*ctx.getTransform().a));ctx.save();ctx.shadowColor=['#d8c0ff','#ff9ad8','#ffd0a0','#ffd0a0','#ffe8b8','#ffe8b8','#ffffff'][G.rt.i]||'#d8c0ff';ctx.shadowBlur=0;for(const[x,y]of[[k,0],[-k,0],[0,k],[0,-k]].slice(0,rtLis)){/* fantôme insaisissable : un seul passage, il reste pâle */ctx.shadowOffsetX=x;ctx.shadowOffsetY=y;o(c,...a)}ctx.restore()}return o(c,...a)}}
/* carte : toutes les salles visibles dès l'arrivée, chacune avec son dessin (cristal, boutique, breloque, CT) ; flèche quand la sortie est ouverte */
MAPC.vague='#4a3470';
{const o=roomIcon;roomIcon=function(r,x,y,s,big){if(!rtOn()||r.type==='shop'||r.type==='fusion'){o(r,x,y,s,big);return}const F=G.rt;ctx.save();ctx.translate(x,y);s*=big?1.2:1.4;ctx.scale(s,s);const f=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h)};
 if(r.type==='vague'){if(['attente','pause','vague','commun','bonus?'].includes(F.ph)){f('#120d20',-4,-7,8,13);f('#6a4a9c',-3,-4,6,9);f('#c9a0ff',-1,-6,2,11);f('#ffffff',-1,-4,1,3)}else if(F.ph==='boss'||F.ph==='equipe'||F.ph==='seul'){f('#e8dcc8',-4,-5,8,7);f('#e8dcc8',-2,2,4,3);f('#c0303a',-3,-3,2,2);f('#c0303a',1,-3,2,2)}
  else if(rtL().fin){f('#8480a4',-6,-4,12,8);f('#050308',-5,-3,10,6)}
  if(F.exit){const b=Math.sin(performance.now()/250)>0?1:0;if(rtL().out){f('#7af0e0',-1,8+b,2,5);f('#7af0e0',-3,11+b,6,1)}else{f('#7af0e0',-1,-13-b,2,5);f('#7af0e0',-3,-12-b,6,1)}}}
 else if(r.rk==='ct'){f('#120d20',-6,-6,12,12);f('#9be7ff',-5,-5,10,10);f('#2a5a7a',-2,-2,4,4);f('#eaffff',-4,-4,3,1);if(r.locked){f('#120d20',1,0,8,8);f('#f2c14e',2,3,6,4);f('#f2c14e',3,1,1,2);f('#f2c14e',6,1,1,2);f('#f2c14e',3,1,4,1)}}
 else{f('#120d20',-5,-5,10,11);f('#ffd84a',-4,-4,8,2);f('#ffd84a',-4,-2,2,4);f('#ffd84a',2,-2,2,4);f('#ff7ad8',-2,1,4,4);f('#ffffff',-1,2,1,1)}ctx.restore()}}
{const o=drawKeysHud;drawKeysHud=function(t){if(!rtOn())o(t)}}
/* ---- bandeau : vague, ennemis, temps avant la suivante ; flèches vers ce qui est hors de l'écran ---- */
{const o=drawHUD;drawHUD=function(){o();if(rtMain()&&!gtOn()&&G.mode!=='rtfin')try{rtHud()}catch(e){logErr('route 2H',e)}}}
function rtHud(){const F=G.rt,r=R(),t=performance.now()/1000,L=RTL[F.i];if(r.wild)return;if(L.fin){perHud();return}
 if(F.ph==='vague'||F.ph==='bonus')for(const e of r.enemies){if(!(e.hp>0))continue;const sx=e.x-CAM.x,sy=e.y-CAM.y;if(sx>10&&sx<W-10&&sy>TOP+6&&sy<H-10)continue;const X=clamp(sx,24,W-24),Y=clamp(sy,TOP+24,H-86),a=Math.atan2(sy-Y,sx-X);ctx.save();ctx.translate(X,Y);ctx.rotate(a);ctx.fillStyle='#120d20';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-9,-12);ctx.lineTo(-9,12);ctx.fill();ctx.fillStyle=e.elite||e.champ?'#ffd84a':'#ff7ad8';ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-7);ctx.lineTo(-6,7);ctx.fill();ctx.restore()}
 const x=BAN.x,y=banY(),bw=BAN.w,bh=BAN.h,B=F.ph==='bonus',wv=F.ph==='vague',acc=B?'#7af0e0':wv?'#a45ce0':F.ph==='bonus?'||F.ph==='fini'?'#7af0e0':'#f2c14e',lx=x+22,tw=bw-44;foePlate(x,y,bw,bh,acc,523);
 const ti=B?'Vague bonus':wv?`Vague ${F.w} / ${RTW}`:F.ph==='attente'?L.n:F.ph==='pause'?(F.w>=RTW?'Le cristal se fend…':`Pause · ${F.w} vagues sur ${RTW}`):L.out?'Le gouffre est ouvert':'La porte du haut est ouverte';goldTxt(ti,lx,y+20,16,'left','#fff4e0');
 const n=rtAlive()+F.q.length,rt=wv||B?`${n} ennemi${n>1?'s':''}`:F.ph==='bonus?'?'ou touche l\'éclat : vague bonus':F.ph==='fini'?'':'frappe le cristal';ctx.textAlign='right';ctx.font=FF(12.5,400);ctx.fillStyle='#cdc4fa';ctx.fillText(rt,lx+tw,y+19.5);
 const stop=RTP.includes(F.w)||F.w>=RTW;if(wv&&!stop){const q=clamp(1-F.wt/RTC,0,1);ornBar(lx,y+31,tw,11,q,q<.25?'#b03a4a':'#6a4ab8',q<.25?'#ff8a8a':'#b79cff')}else ornBar(lx,y+31,tw,11,(wv?F.w-1:F.w)/RTW,'#8a6a2a','#f2c14e');
 const u=F.ban?(performance.now()-F.ban)/1000:9;if(u<1.6&&(wv||B)){const a=clamp(Math.min(u/.2,(1.6-u)/.4),0,1);ctx.save();ctx.globalAlpha=a;goldTxt(B?'Vague bonus !':F.w===RTW?'Dernière vague !':`Vague ${F.w}`,SCX,TOP+92-10*(1-a),34,'center','#fff4e0');ctx.restore()}}
/* arrivée dans une couche : le noir s'ouvre sur le nom du lieu */
function rtIntro(){const F=G.rt,u=(performance.now()-F.in)/1000;if(u>2.6){F.in=0;return}const a=clamp(1-(u-.5)/.9,0,1),b=clamp(Math.min(u/.25,(2.6-u)/.6),0,1);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#07060f';ctx.fillRect(0,0,W,H);ctx.globalAlpha=b;ctx.textAlign='center';ctx.font=F_(16);ctx.lineWidth=4;ctx.strokeStyle='#120d20';ctx.strokeText((rtL().fin?'Route 2 · dernière couche':`Route 2 · couche ${F.i+1}`),SCX,H/2-128);ctx.fillStyle='#7af0e0';ctx.fillText((rtL().fin?'Route 2 · dernière couche':`Route 2 · couche ${F.i+1}`),SCX,H/2-128);goldTxt(rtL().n,SCX,H/2-88,38,'center','#fff4e0');ctx.restore()}
/* ---- fin ---- */
let rtSel=0;
function rtClick(p){if(performance.now()-G.rt.res<500)return;for(let i=0;i<2;i++)if(inR(p,GTR(i))){const{help,lv,par,de}=G.rt;uiSnd('ok');if(rtRestore()&&!i)rtStart(help,lv,par,de);return}}
function rtKey(e){if(performance.now()-G.rt.res<500)return;if(['ArrowLeft','ArrowRight','KeyA','KeyD','Tab'].includes(e.code)){rtSel^=1;uiSnd('tab')}else if(['Enter','NumpadEnter','Space','Escape'].includes(e.code)){const i=e.code==='Escape'?1:rtSel,{help,lv,par,de}=G.rt;uiSnd('ok');if(rtRestore()&&!i)rtStart(help,lv,par,de)}}
function rtPanel(){const F=G.rt,t=performance.now()/1000,s=Math.floor(F.T),n=(G.bossHits||0)-F.hits0;ctx.fillStyle='rgba(6,6,18,.7)';ctx.fillRect(0,0,W,H);frame(SCX-290,176,580,310,F.win?'#7af0e0':'#a45ce0',{r:16,lw:4});ctx.textAlign='center';goldTxt(F.win?'La route s\'arrête ici':'La nuit t\'a rattrapé',SCX,232,30,'center',F.win?'#fff4e0':'#cdc4fa');ctx.font=F_(16);ctx.fillStyle='#e8dff5';ctx.fillText(F.win?'Il remonte avec ses quatre créatures. La source, elle, attend toujours.':rtL().fin?(F.ph==='equipe'||F.ph==='seul'?'Le dresseur perdu a eu le dernier mot.':'Toute l\'équipe est K.O.'):F.w<=0?'Toute l\'équipe est K.O.':F.ph==='boss'?`${GTD[F.boss].n} a eu le dernier mot.`:F.ph==='bonus'?'La vague bonus était de trop.':`Toute l'équipe est K.O. à la vague ${F.w} · ${rtL().n}`,SCX,268);
 ctx.fillStyle='#b3a6c6';ctx.font=F_(15);ctx.fillText(`Temps : ${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')} s   ·   Ennemis vaincus : ${F.kills}   ·   Coups reçus : ${n}`,SCX,308);ctx.fillStyle='#8a7da0';ctx.font=F_(13);ctx.fillText(G.test?'Partie d\'essai : rien n\'est compté, ta partie reprend où tu l\'avais laissée.':'Ta partie dans le donjon reprend où tu l\'avais laissée.',SCX,346);
 ['Recommencer','Retour au donjon'].forEach((l,i)=>{const b=GTR(i),on=inR(mouse,b)||(!TC.on&&rtSel===i&&!inR(mouse,GTR(1-i)));woodBtn(b.x,b.y,b.w,b.h,on,false,t);ctx.font=F_(18);ctx.textAlign='center';ctx.fillStyle=on?'#fff4e0':'#f0dcc0';ctx.fillText(l,b.x+b.w/2,b.y+34)})}
{const o=draw;draw=function(){if(rtOn()&&G.mode==='over')rtEnd(false);o();if(rtOn()&&G.mode==='play'&&G.rt.in)rtIntro();if(G.mode==='rtfin'&&G.rt)rtPanel()}}
{const o=musicWant;musicWant=function(){if(!G.team||!rtOn()||gtOn()||['win','quit','title'].includes(G.mode))return o();SND.bpmK=1;const F=G.rt,r=R();SND.intense=false;if(G.mode==='rtfin')return F.win?'victoire':'defaite';if(r.type==='shop')return'shop';if(r.type==='fusion')return'fusion';if(r.wild)return'battle';if(F.ph==='vague'||F.ph==='bonus'){SND.bpmK=F.w>=8||F.ph==='bonus'?1.08:1;return'arene'}return'secret'}}
/* ---- mode test : colonne de gauche de l'onglet « Boss » ---- */
TST_GT[0][0]='Niveau de l\'équipe, et route 2';let rtHelp=true;
TST_GT[0][1].push(['Route 2 : deux renforts Gén. 2',()=>{rtHelp=!rtHelp},()=>rtHelp?'  ✔':'']);
/* les couches, réparties sur les trois colonnes (huit lignes au plus, sinon elles passent sous les boutons du bas) */
gtMenu();RTL.forEach((L,i)=>{let c=TST_GT.findIndex(k=>k[1].length<8);if(c<0)c=TST_GT.length-1;if(c)TST_GT[c][0]=c>1?'Géants (suite), et route 2':'Boss géants, et route 2';TST_GT[c][1].push([`▶ Route 2 · ${i+1} : ${L.n}`,()=>{G.tstRt=G.tstRt===i+1?0:i+1;G.tstGt=null;tstSay(G.tstRt?'La route commence en fermant ce menu':'Annulé')},()=>G.tstRt===i+1?'  ✔':''])});
{const o=closeTest;closeTest=function(){const go=!G.tstGt&&G.tstRt;G.tstRt=0;o();if(!go||G.mode!=='play')return;if(rtOn()||gtOn()){msg('Finis d\'abord cet essai');return}rtStart(rtHelp,gtLv,!rtHelp&&gtLv<2&&act().lvl<3?'passage':null,go-1)}}
