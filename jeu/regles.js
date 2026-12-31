/* Capture Donjon — jeu/regles.js */
/* ================= données ================= */
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
const W=960,H=640,TOP=84,WT=44,TS=48,IX0=(W-15*TS)/2,IY0=TOP+(H-TOP-9*TS)/2,DH=40;
/* géométrie de la salle courante : 15×9 cases par défaut ; les grandes salles (r.sz) s'étendent à droite et/ou en bas,
   et la caméra (CAM) suit la créature. SCX/SCY/SIY1 restent les repères de l'écran pour l'interface. */
let COLS=15,ROWS=9,IX1=IX0+COLS*TS,IY1=IY0+ROWS*TS,CX=(IX0+IX1)/2,CY=(IY0+IY1)/2;
const SCX=W/2,SCY=CY,SIY1=IY1,SIX1=IX1,CAM={x:0,y:0};
const RSZ={wide:[25,9],tall:[15,15],big:[25,15]};
function setGeo(r){const d=(r&&RSZ[r.sz])||[15,9];if(COLS===d[0]&&ROWS===d[1])return;COLS=d[0];ROWS=d[1];IX1=IX0+COLS*TS;IY1=IY0+ROWS*TS;CX=(IX0+IX1)/2;CY=(IY0+IY1)/2}
const worldW=()=>IX1+IX0,worldH=()=>IY1+(H-SIY1);
function updCam(snap){const tx=clamp(P.x-W/2,0,Math.max(0,worldW()-W)),ty=clamp(P.y-(TOP+(H-TOP)/2),0,Math.max(0,worldH()-H));if(snap){CAM.x=tx;CAM.y=ty}else{CAM.x+=(tx-CAM.x)*.18;CAM.y+=(ty-CAM.y)*.18}}
/* charte : une seule police, Pixelify Sans (pixel), partout ; Rubik ne sert que de secours */
/* petit écran (jeu/tactile.js) : les petits textes grossissent, les grands ne bougent pas */
let TZK=0;const TZ=s=>TZK&&s<20?Math.round((s+(20-s)*TZK)*2)/2:s;
const F=(s,w=400)=>`${w>=600?(w>=700?700:600):400} ${TZ(s)}px "Pixelify Sans",Rubik,system-ui,sans-serif`;
/* police « grimoire » pour les titres, chiffres et étiquettes de la fiche (repli : serif) */
const FF=(s,w=700)=>`${w>=600?600:400} ${TZ(s)}px "Pixelify Sans",Rubik,system-ui,sans-serif`;
try{if(document.fonts)for(const w of[400,600,700])document.fonts.load(`${w} 16px "Pixelify Sans"`).catch(()=>{})}catch(_){}
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const DIRS=[[0,-1],[0,1],[-1,0],[1,0]];
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shade(h,a){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);return'#'+[r,g,b].map(v=>Math.round(v+(t-v)*p).toString(16).padStart(2,'0')).join('')}
const TD={
 normal:{n:'Normal',c:'#c8c0a8',dmg:1.4,rate:.4,shot:'single',ss:440,range:.75,hp:1,spd:0,pat:'boulder',play:'Équilibré, tirs simples',fam:'tirs solides, sans effet'},
 feu:{n:'Feu',c:'#ff7a3d',dmg:.88,/* par flamme : le tir en envoie deux */rate:.42,shot:'duo',ss:420,range:.42,hp:0,spd:0,pat:'fan',play:'Tir duo : deux flammes collées, courte portée',fam:'tirs qui brûlent'},
 eau:{n:'Eau',c:'#3fa7ff',dmg:1.6,rate:.5,shot:'bounce',ss:460,range:1.1,hp:1,spd:-10,pat:'ring',play:'Longue portée, tirs qui rebondissent',fam:'tirs qui ralentissent'},
 plante:{n:'Plante',c:'#5ccf63',dmg:2.2,rate:.62,shot:'big',ss:380,range:.8,hp:3,spd:-35,pat:'seeds',play:'Lent mais robuste, gros tirs',fam:'les ennemis vaincus lâchent parfois un petit cœur (+1 PV)'},
 elec:{n:'Électrik',c:'#ffd23f',dmg:.8,rate:.23,shot:'rapid',ss:560,range:.6,hp:-4,spd:45,pat:'dash',play:'Très rapide, tirs en rafale',fam:'tirs qui paralysent'},
 glace:{n:'Glace',c:'#8fe3f0',dmg:1.4,rate:.48,shot:'single',ss:430,range:.85,hp:0,spd:-5,pat:'ring',onhit:'slow',play:'Tirs qui ralentissent la cible',fam:'tirs qui gèlent'},
 combat:{n:'Combat',c:'#d0533a',dmg:2.8,rate:.45,shot:'punch',ss:520,range:.22,hp:2,spd:20,pat:'dash',play:'Coups puissants au corps à corps',fam:'tirs qui frappent double'},
 poison:{n:'Poison',c:'#b05ad8',dmg:1.1,rate:.4,shot:'single',ss:420,range:.8,hp:0,spd:0,pat:'seeds',onhit:'poison',play:'Tirs qui empoisonnent',fam:'tirs qui empoisonnent'},
 sol:{n:'Sol',c:'#d8b25a',dmg:2.4,rate:.65,shot:'big',ss:320,range:.9,hp:2,spd:-20,pat:'boulder',play:'Gros tirs lents et lourds',fam:'bouclier : bloque un coup toutes les 12 s'},
 vol:{n:'Vol',c:'#9ab8f0',dmg:1.2,rate:.32,shot:'single',ss:560,range:.8,hp:-1,spd:55,pat:'dash',play:'Très mobile, tirs rapides',fam:'+15 % de vitesse de déplacement'},
 psy:{n:'Psy',c:'#ff6fa8',dmg:1.4,rate:.48,shot:'home',ss:380,range:1.2,hp:0,spd:0,pat:'blink',play:'Tirs à tête chercheuse',fam:'tes tirs deviennent un peu chercheurs'},
 insecte:{n:'Insecte',c:'#a8c83a',dmg:.85,rate:.36,shot:'twin',ss:470,range:.7,hp:-1,spd:20,pat:'seeds',play:'Double tir parallèle',fam:'tire deux fois plus souvent'},
 roche:{n:'Roche',c:'#b8a070',dmg:2.6,rate:.7,shot:'big',ss:340,range:.8,hp:3,spd:-30,pat:'boulder',play:'Très résistant, tirs massifs',fam:'tirs qui repoussent et étourdissent'},
 spectre:{n:'Spectre',c:'#a77bff',dmg:1.5,rate:.45,shot:'pierce',ss:440,range:.9,hp:0,spd:15,pat:'blink',play:'Tirs perçants',fam:'rend tes tirs perçants'},
 dragon:{n:'Dragon',c:'#6f6bff',dmg:1.9,rate:.5,shot:'twin',ss:460,range:.8,hp:2,spd:10,pat:'fan',play:'Double tir puissant',fam:'tirs 50 % plus forts'},
 tenebres:{n:'Ténèbres',c:'#6b5a6e',dmg:1.5,rate:.42,shot:'single',ss:480,range:.8,hp:0,spd:15,pat:'blink',onhit:'crit',play:'Tirs à coups critiques (25 %)',fam:'15 % de critiques sur tes tirs'},
 acier:{n:'Acier',c:'#aab4c4',dmg:1.6,rate:.52,shot:'single',ss:430,range:.8,hp:4,spd:-25,pat:'boulder',play:'Blindé, beaucoup de PV',fam:'armure : 25 % de coups bloqués'},
 fee:{n:'Fée',c:'#ffa8e0',dmg:1.3,rate:.45,shot:'home',ss:400,range:1.1,hp:1,spd:0,pat:'seeds',play:'Tirs chercheurs enchantés',fam:'+1 PV à chaque salle nettoyée'}};
const TYPES=TD,TK=Object.keys(TD);
/* table des types : super efficace / peu efficace / sans effet */
const CHART={normal:['','roche acier','spectre'],feu:['plante glace insecte acier','feu eau roche dragon',''],eau:['feu sol roche','eau plante dragon',''],plante:['eau sol roche','feu plante poison vol insecte dragon acier',''],
 elec:['eau vol','plante elec dragon','sol'],glace:['plante sol vol dragon','feu eau glace acier',''],combat:['normal glace roche tenebres acier','poison vol psy insecte fee','spectre'],poison:['plante fee','poison sol roche spectre','acier'],
 sol:['feu elec poison roche acier','plante insecte','vol'],vol:['plante combat insecte','elec roche acier',''],psy:['combat poison','psy acier','tenebres'],insecte:['plante psy tenebres','feu combat poison vol spectre acier fee',''],
 roche:['feu glace vol insecte','combat sol acier',''],spectre:['psy spectre','tenebres','normal'],dragon:['dragon','acier','fee'],tenebres:['psy spectre','combat tenebres fee',''],acier:['glace roche fee','feu eau elec acier',''],fee:['combat dragon tenebres','feu poison acier','']};
const EFF={};for(const a of TK){EFF[a]={};for(const d of TK)EFF[a][d]=1;const[se,nv,im]=CHART[a].map(x=>x.split(' ').filter(Boolean));se.forEach(d=>EFF[a][d]=2);nv.forEach(d=>EFF[a][d]=.5);im.forEach(d=>EFF[a][d]=0)}
const effOn=(a,d)=>EFF[a][d.type]*(d.type2?EFF[a][d.type2]:1);
const tname=d=>TD[d.type].n+(d.type2?' / '+TD[d.type2].n:'');
const TIERS={commun:{n:'Commun',cr:.45,hp:5,m:1,c:'#b3a6c6'},peu:{n:'Peu commun',cr:.32,hp:6,m:1.1,c:'#6fdca0'},rare:{n:'Rare',cr:.2,hp:7,m:1.2,c:'#5aa9ff'},legend:{n:'Légendaire',cr:.08,hp:9,m:1.35,c:'#e08a2e'},fabuleux:{n:'Fabuleux',cr:.06,hp:9,m:1.4,c:'#ff7ad8'}},TIK=Object.keys(TIERS);TIERS.fusion={n:'Fusion',cr:.05,hp:9,m:1.35,c:'#7af0e0'};TIERS.unique={n:'Unique',cr:.05,hp:7,m:1.2,c:'#f2c14e'};

const PLAY=Object.fromEntries(TK.map(k=>[k,TD[k].play]));
const FAM=Object.fromEntries(TK.map(k=>[k,TD[k].fam]));
const SHAPES={body:['rond','goutte','fantome','bloc','haricot'],ears:['aucune','pointues','rondes','lapin'],top:['aucun','flamme','feuille','corne','antenne','crete','couronne'],tail:['aucune','eclair','boule','nageoire','spirale'],eyes:['normaux','grands','mechants','endormis','cyclope'],mouth:['aucune','sourire','crocs','o'],motif:['aucun','ventre','taches','rayures'],wings:['aucune','ailes']};
const SHL={body:'Corps',ears:'Oreilles',top:'Sur la tête',tail:'Queue',eyes:'Yeux',mouth:'Bouche',motif:'Motif',wings:'Ailes'};
const SHN={rond:'Rond',goutte:'Goutte',fantome:'Fantôme',bloc:'Bloc',haricot:'Haricot',aucune:'Aucune',aucun:'Aucun',pointues:'Pointues',rondes:'Rondes',lapin:'Lapin',flamme:'Flamme',feuille:'Feuille',corne:'Corne',antenne:'Antennes',crete:'Crête',couronne:'Couronne',eclair:'Éclair',boule:'Boule',nageoire:'Nageoire',spirale:'Spirale',normaux:'Normaux',grands:'Grands',mechants:'Méchants',endormis:'Endormis',cyclope:'Cyclope',sourire:'Sourire',crocs:'Crocs',o:'Ronde',ventre:'Ventre clair',taches:'Taches',rayures:'Rayures',ailes:'Ailes'};
const PAL=Object.fromEntries(TK.map(k=>{const c=TD[k].c;return[k,[c,shade(c,-.15),shade(c,.2),shade(c,-.3),shade(c,.35)]]}));
const ACC=['#fff4d6','#2b2330','#ff5e7e','#ffd23f','#5ce1e6','#ff9f43','#7dff8a','#c49bff','#f4c49b','#e94444'];
const DEFPAL=['#000000','#1b1422','#ffffff','#9aa4b0','#ff7a3d','#e94444','#ffd23f','#5ccf63','#2f9e44','#3fa7ff','#1d5fbf','#a77bff','#6b2f8a','#f4c49b','#8a5a3c','#ff9ad5'];
function randomLook(type,tier,r){const p=a=>a[Math.floor(r()*a.length)],is=(...t)=>t.includes(type);
 return{body:is('spectre')&&r()<.6?'fantome':is('eau','glace')&&r()<.4?'goutte':is('roche','acier')&&r()<.5?'bloc':is('sol','normal')&&r()<.35?'haricot':p(['rond','rond','bloc','haricot','goutte']),c1:p(PAL[type]),c2:p(ACC),
  ears:is('elec')&&r()<.5?'pointues':is('fee','normal')&&r()<.4?p(['rondes','lapin']):p(['aucune','aucune','pointues','rondes','lapin']),
  top:tier==='legend'&&r()<.6?'couronne':is('feu')&&r()<.5?'flamme':is('plante')&&r()<.5?'feuille':is('insecte','psy')&&r()<.5?'antenne':is('dragon','roche','sol','combat')&&r()<.45?'corne':is('glace','vol')&&r()<.4?'crete':p(['aucun','aucun','corne','antenne','crete']),
  tail:is('elec')&&r()<.5?'eclair':is('eau')&&r()<.4?'nageoire':is('dragon')&&r()<.4?'spirale':p(['aucune','aucune','boule','spirale','nageoire']),
  eyes:is('combat','tenebres','dragon')&&r()<.5?'mechants':is('psy')&&r()<.35?'cyclope':p(['normaux','normaux','grands','mechants','endormis','cyclope']),mouth:p(['aucune','aucune','sourire','crocs','o']),
  motif:is('poison')&&r()<.5?'taches':p(['aucun','aucun','ventre','taches','rayures']),
  wings:(tier==='legend'&&r()<.6)||(is('vol','dragon','insecte','fee')&&r()<.55)||r()<.06?'ailes':'aucune',size:+((tier==='legend'?1.15:.85)+r()*.25).toFixed(2)}}
const S1=['Bra','Gou','Ka','Zu','Mo','Ki','Lu','Ro','Ti','Pa','Né','Vo','Cha','Gri','Plu','Bou','Fla','Ra','So','Ny','Té','Mi','Qua','Ze','Dro','Ver','Sal','Tor','Bri','Fu','Pé','Glo','Cro','Sni','Ou','Ar','El','Is'],S2=['','','li','ra','mo','ni','ta','zu','pi','lo','ri','ba','go'],S3=['ou','on','ik','el','ix','a','in','or','us','ette','ard','o','ax','é','yne','ol','ark','i'];
/* ordre et types du Pokédex (1re génération, types modernes) */
const DEXT='plante/poison,plante/poison,plante/poison,feu,feu,feu/vol,eau,eau,eau,insecte,insecte,insecte/vol,insecte/poison,insecte/poison,insecte/poison,normal/vol,normal/vol,normal/vol,normal,normal,normal/vol,normal/vol,poison,poison,elec,elec,sol,sol,poison,poison,poison/sol,poison,poison,poison/sol,fee,fee,feu,feu,normal/fee,normal/fee,poison/vol,poison/vol,plante/poison,plante/poison,plante/poison,insecte/plante,insecte/plante,insecte/poison,insecte/poison,sol,sol,normal,normal,eau,eau,combat,combat,feu,feu,eau,eau,eau/combat,psy,psy,psy,combat,combat,combat,plante/poison,plante/poison,plante/poison,eau/poison,eau/poison,roche/sol,roche/sol,roche/sol,feu,feu,eau/psy,eau/psy,elec/acier,elec/acier,normal/vol,normal/vol,normal/vol,eau,eau/glace,poison,poison,eau,eau/glace,spectre/poison,spectre/poison,spectre/poison,roche/sol,psy,psy,eau,eau,elec,elec,plante/psy,plante/psy,sol,sol,combat,combat,normal,poison,poison,sol/roche,sol/roche,normal,plante,normal,eau,eau,eau,eau,eau,eau/psy,psy/fee,insecte/vol,glace/psy,elec,feu,insecte,normal,eau,eau/vol,eau/glace,normal,normal,eau,elec,feu,normal,roche/eau,roche/eau,roche/eau,roche/eau,roche/vol,normal,glace/vol,elec/vol,feu/vol,dragon,dragon,dragon/vol,psy,psy'.split(',');
const LINES='1-3,4-6,7-9,10-12,13-15,16-18,19-20,21-22,23-24,25-26,27-28,29-31,32-34,35-36,37-38,39-40,41-42,43-45,46-47,48-49,50-51,52-53,54-55,56-57,58-59,60-62,63-65,66-68,69-71,72-73,74-76,77-78,79-80,81-82,84-85,86-87,88-89,90-91,92-94,96-97,98-99,100-101,102-103,104-105,109-110,111-112,116-117,118-119,120-121,129-130,138-139,140-141,147-149';
const EVO={};for(let i=1;i<=151;i++)EVO[i]={stage:1,root:i,len:1};
for(const x of LINES.split(',')){const[a,b]=x.split('-').map(Number);for(let i=a;i<=b;i++)EVO[i]={stage:i-a+1,root:a,len:b-a+1}}
EVO[133]={stage:1,root:133,len:2};for(const i of[134,135,136])EVO[i]={stage:2,root:133,len:2};
const STARTL=[1,2,4,5,7,8];
function evoNext(id,m){if(g2Evo(id))return g2Evo(id);const e=EVO[id];if(!e||e.stage>=e.len)return null;if(id===133){const h=m&&m.held,map={t_eau:134,t_elec:135,t_feu:136};return map[h]||[134,135,136][Math.floor(Math.random()*3)]}const n=EVO[id+1];return n&&n.root===e.root?id+1:null}
/* évolutions nouvelles de créatures de la génération 1 : sur la route 2 (et en mode test) */
const G2EV={},g2Evo=id=>typeof G!=='undefined'&&G&&(G.test||typeof rtOn==='function'&&rtOn())&&G2EV[id]||0;
function evoLevel(id){if(g2Evo(id))return EVO[id].len===2?20:16;const e=EVO[id];if(!e||e.stage>=e.len)return null;if(id===133)return 10;const off=STARTL.includes(id)||id>=159&&id<=167?0:(id*37)%3;return e.len===3?(e.stage===1?7:16)+off:9+off}
const canEvo=m=>{const L=evoLevel(m.id);return L!=null&&m.lvl>=L&&!m.evoHold&&!m.ko};
function evoQueue(){if(!G.team)return;G.evoQ=G.team.filter(canEvo);if(G.evoQ.length&&G.mode==='play')startEvo()}
function startEvo(){const m=G.evoQ.shift();if(!m)return;const to=evoNext(m.id,m);if(!to)return;G.evo={m,from:m.id,to,t0:performance.now(),ph:'anim'};G.mode='evolve';for(const k in keys)keys[k]=false;mouse.down=false;markSeen(to);jingle('level')}
function finishEvo(cancel){const E2=G.evo;if(!E2)return;const m=E2.m;if(cancel){m.evoHold=true;E2.ph='cancel';E2.t1=performance.now();return}
 const s0=sp(E2.from).st,s1=sp(E2.to).st,dh=s1.hp-s0.hp+1;E2.gain=[['Force',s1.dmg/s0.dmg-1,1],['PV max',dh,0],['Cadence',s0.rate/s1.rate-1,1],['Vitesse',s1.spd/s0.spd-1,1]].filter(x=>Math.abs(x[1])>=.01);m.id=E2.to;m.max=Math.max(1,m.max+dh);m.hp=Math.min(m.max,m.hp+Math.max(1,dh));refreshOffer(m);
 if(!Store.caught[E2.to]&&!G.test){Store.caught[E2.to]=true;Store.saveProgress();if(typeof updateCard==='function'){updateCard(E2.to);updCount()}}
 shinyLog();
 E2.ph='done';E2.t1=performance.now();jingle('capture');burst(P.x,P.y,'#ffffff',30,200)}
/* inscrit au bestiaire les chromatiques de l'équipe (évolution, échange, œuf, parties d'avant) */
function shinyLog(){if(!G||!G.team||G.test||!Store.shiny)return;let n=0;for(const m of G.team)if(m.shiny&&!Store.shiny[m.id]){Store.shiny[m.id]=true;Store.caught[m.id]=true;n++;if(typeof updateCard==='function'){updateCard(m.id);updCount()}}if(n)Store.saveProgress()}
function endEvo(){G.evo=null;resumePlay();if(G.evoQ&&G.evoQ.length)startEvo()}
const siloCache=new Map();function silo(d){let c=siloCache.get(d.id);if(c)return c;c=document.createElement('canvas');c.width=c.height=200;const g=c.getContext('2d');drawMon(g,d,100,140,4,{still:true,dir:'front',noShadow:true});g.globalCompositeOperation='source-atop';g.fillStyle='#ffffff';g.fillRect(0,0,200,200);siloCache.set(d.id,c);return c}
function drawEvolve(){const E2=G.evo;if(!E2)return;const t=(performance.now()-E2.t0)/1000,A=sp(E2.from),Bn=sp(E2.to),cx=SCX,cy=SCY+30;
 const g0=ctx.createRadialGradient(cx,cy-20,10,cx,cy-20,420);g0.addColorStop(0,'#3a2a5a');g0.addColorStop(1,'#07050c');ctx.fillStyle=g0;ctx.fillRect(0,TOP,W,H-TOP);
 for(let k=0;k<24;k++){const a=k*0.26+t*0.6,r=120+((k*53)%90)+Math.sin(t*2+k)*10;ctx.globalAlpha=.25+.25*Math.sin(t*4+k);ctx.fillStyle=k%3?'#9be7ff':'#f2c14e';ctx.fillRect(cx+Math.cos(a)*r,cy-20+Math.sin(a)*r*.7,3,3)}ctx.globalAlpha=1;
 let txt1='',txt2='';
 if(E2.ph==='anim'){
  if(t<1){drawMon(ctx,A,cx,cy,4,{still:true,dir:'front',sh:E2.m&&E2.m.shiny});txt1=`Quoi ? ${A.name} évolue !`}
  else if(t<4.6){const u=(t-1)/3.6,per=.55*(1-u)+.07,show=Math.floor((t-1)/per)%2===0;const c=silo(show?A:Bn);ctx.globalAlpha=.85+.15*Math.sin(t*20);ctx.drawImage(c,cx-100,cy-140);ctx.globalAlpha=1;
   const gl=ctx.createRadialGradient(cx,cy-30,5,cx,cy-30,140);gl.addColorStop(0,`rgba(255,255,255,${.15+u*.35})`);gl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(cx,cy-30,140,0,7);ctx.fill();txt1=`Quoi ? ${A.name} évolue !`;txt2='Échap : arrêter l\'évolution'}
  else{const f=Math.min(1,(t-4.6)/.35);ctx.fillStyle=`rgba(255,255,255,${1-f*.2})`;ctx.fillRect(0,TOP,W,H-TOP);if(f>=1)finishEvo(false)}}
 else if(E2.ph==='done'){const u=Math.min(1,(performance.now()-E2.t1)/500);drawMon(ctx,Bn,cx,cy,4,{still:true,dir:'front',sh:E2.m&&E2.m.shiny});if(u<1){ctx.fillStyle=`rgba(255,255,255,${1-u})`;ctx.fillRect(0,TOP,W,H-TOP)}
  txt1=`Félicitations ! ${A.name} a évolué en ${Bn.name} !`;
  if(u>=1&&E2.gain){ctx.save();ctx.font=F(15,700);const L=E2.gain.map(([n,v,pc])=>({s:`${n} ${v>0?'+':'−'}${pc?Math.abs(Math.round(v*100))+' %':Math.abs(v)}`,c:v>0?'#7ad15a':'#ff8a8a'})),ws=L.map(l=>ctx.measureText(l.s).width+24),tw=ws.reduce((a,b)=>a+b+10,-10);let x=cx-tw/2;L.forEach((l,i)=>{ctx.fillStyle='rgba(12,9,18,.85)';rr(x,H-158,ws[i],28,8);ctx.fill();ctx.strokeStyle=l.c;ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=l.c;ctx.textAlign='center';ctx.fillText(l.s,x+ws[i]/2,H-138.5);x+=ws[i]+10});ctx.restore()}if(u>=1)txt2='Espace ou clic pour continuer'}
 else{drawMon(ctx,A,cx,cy,4,{still:true,dir:'front',sh:E2.m&&E2.m.shiny});txt1=`Hein ? ${A.name} a arrêté d'évoluer.`;txt2='Espace ou clic pour continuer · il réessaiera au prochain niveau'}
 ctx.textAlign='center';ctx.fillStyle='rgba(12,9,18,.85)';rr(cx-330,H-118,660,74,12);ctx.fill();ctx.strokeStyle='#8e5bd6';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#efe9f7';ctx.font=F(20,600);ctx.fillText(txt1,cx,H-86);if(txt2){ctx.fillStyle='#9be7ff';ctx.font=F(13,600);ctx.fillText(txt2,cx,H-60)}}
function evoKey(cancelKey){const E2=G.evo;if(!E2)return;if(E2.ph==='anim'){if(cancelKey){const t=(performance.now()-E2.t0)/1000;if(t>=1&&t<4.6)finishEvo(true)}return}if(performance.now()-(E2.t1||0)>350)endEvo()}
function evoInfo(m){if(!m)return'';const L=evoLevel(m.id);if(L==null)return'';const nx=m.id===133?null:evoNext(m.id,m);return` · Évolue au Nv ${L}${nx&&Store.caught[nx]?' en '+sp(nx).name:''}${m.evoHold?' (arrêtée : au prochain niveau)':''}`}
const SPR_K=1.5;
/* légendaires et fabuleux : jamais dans les rencontres classiques (capture, prison, combat, œufs) */
const FAB=[151],isFus=d=>!!d&&d.tier==='fusion',/* « hors des rencontres » : légendaires, fabuleux et créatures de fusion */isMythe=d=>!!d&&(d.id===158||d.tier==='legend'||d.tier==='fabuleux'||d.tier==='fusion');
const LEG=[144,145,146,150,151],RARE=[113,115,123,127,128,130,131,132,134,135,136,137,142,143,148,149],PEU=[133,147];
const animCache=new Map(),unrle=v=>v.replace(/(.)~([0-9a-z]{2})/g,(m,c,n)=>c.repeat(parseInt(n,36)));
function animSprite(d,dir,i,cor){const A=PIXANIM[d.id];const k=d.id+'|'+dir+'|'+i+'|'+(cor?1:0);let c=animCache.get(k);if(!c){const src=unrle(A[dir][i]),pal=(A.pals&&A.pals[dir])||d.pix.pal;c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');for(let p=0;p<1024;p++){const ch=src[p];if(ch==='.')continue;g.fillStyle=pal[parseInt(ch,16)];g.fillRect(p%32,p/32|0,1,1)}if(cor){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(70,10,100,.42)';g.fillRect(0,0,32,32)}animCache.set(k,c)}return c}
const hasAnim=d=>PIXANIM[d.id]&&d.skin==='pixel'&&d.pix&&PIXART[d.id]&&d.pix.d===PIXART[d.id].d;
function animPick(o,x,y,t){if(o.dir)return{dir:o.dir,flip:!!o.flip,i:o.walk?Math.floor(t*9)%4:0,mv:!!o.walk};let lx=o.lx||0,ly=o.ly||0,mv=false;const en=o.ent;if(en){const dx=x-(en._ax??x),dy=y-(en._ay??y);en._ax=x;en._ay=y;const sp2=Math.hypot(dx,dy);if(sp2>.25){en._mt=t;en._mx=dx;en._my=dy}mv=t-(en._mt||-9)<.12;if(mv&&!o.aimLock){lx=en._mx;ly=en._my}}
 const dir=Math.abs(ly)>Math.abs(lx)*1.1?(ly>0?'front':'back'):'side';let i=mv?Math.floor(t*9)%4:0;if(mv&&o.aimLock&&en&&(en._mx||0)*lx+(en._my||0)*ly<0)i=(4-i)%4;/* recule en tirant : marche à reculons */
 return{dir,flip:dir==='side'&&lx<-.01,i,mv}}
function genBase(){const out=[],used=new Set(),r=mulberry(1996),p=a=>a[Math.floor(r()*a.length)];
 const L=o=>Object.assign({body:'rond',c1:'#888888',c2:'#ffffff',ears:'aucune',top:'aucun',tail:'aucune',eyes:'normaux',mouth:'aucune',motif:'aucun',wings:'aucune',size:.95},o);
 const FIXL={1:L({c1:'#5ccf63',c2:'#2f9e44',top:'feuille',motif:'taches'}),4:L({c1:'#ff7a3d',c2:'#ff9b3d',top:'flamme'}),7:L({body:'goutte',c1:'#3fa7ff',c2:'#5ce1e6'}),25:L({c1:'#ffd23f',c2:'#2b2330',ears:'pointues',tail:'eclair'}),92:L({body:'fantome',c1:'#a77bff',c2:'#c49bff'})};
 const FIXN={1:'Feuillon',2:'Feuillarde',3:'Sylvaflor',4:'Braisou',5:'Braisard',6:'Pyrodrake',7:'Goutto',8:'Gouttarin',9:'Torrentor',25:'Zapik',26:'Zapikor',92:'Spectrel',93:'Spectrâme',94:'Spectragor'};
 Object.values(FIXN).forEach(n=>used.add(n));
 const SUF2=['ard','eur','ion','ix','or','ax','in','ark'],SUF3=['orus','agon','aure','ator','onyx','ombe','arque','oth'];
 const stems={},looks={};
 for(let id=1;id<=151;id++){const[type,t2]=DEXT[id-1].split('/'),type2=t2||null,ev=EVO[id];
  const tier=LEG.includes(id)?'legend':RARE.includes(id)?'rare':PEU.includes(id)?'peu':ev.len===3?['commun','peu','rare'][ev.stage-1]:ev.len===2?['commun','peu'][ev.stage-1]:'peu';
  let name=FIXN[id];
  if(!name){if(ev.stage===1){let n=0;do{stems[id]=p(S1)+p(S2);name=stems[id]+p(S3);n++}while((used.has(name)||name.length>10)&&n<200)}
   else{const st=stems[ev.root]||(FIXN[ev.root]||'Ka').slice(0,5);let n=0;do{name=st+p(ev.stage===2?SUF2:SUF3);n++}while(used.has(name)&&n<50);if(used.has(name))name=st+ev.stage+'x'}
   used.add(name)}
  let look;
  if(ev.stage===1)look=FIXL[id]?{...FIXL[id]}:randomLook(type,tier,r);
  else{const b=looks[ev.root],own=TD[type].c!==TD[DEXT[ev.root-1].split('/')[0]].c;look={...b};
   if(own){const o=randomLook(type,tier,r);Object.assign(look,{c1:o.c1,top:o.top,tail:o.tail,ears:o.ears})}
   look.size=+Math.min(1.35,b.size+.13*(ev.stage-1)).toFixed(2);
   if(look.ears==='aucune'&&r()<.5)look.ears=p(['pointues','rondes']);
   if(ev.stage===3){if(look.top==='aucun')look.top=type==='feu'?'flamme':p(['corne','crete','corne']);if(r()<.5)look.eyes='mechants';if(look.motif==='aucun')look.motif='ventre';if(look.mouth==='aucune')look.mouth='crocs'}}
  if(type==='vol'||type2==='vol')look.wings='ailes';
  if(ev.stage===1)looks[id]=look;
  out.push({id,name,type,type2,tier,stage:ev.stage,root:ev.root,look,pix:PIXART[id]?{pal:[...PIXART[id].pal],d:PIXART[id].d}:null,skin:PIXART[id]?'pixel':'formes',img:null})}
 return out}
const BASE=genBase();let DEX=[];
/* créatures exclusives à la fusion (n° 152 et plus) : jamais dans les rencontres, les œufs, les échanges ou les combats */
const DEXN=158,CHAM=158,FUSD=[[152,'Mastobus','feu','elec'],[153,'Givraise','glace','feu'],[154,'Voltocampe','eau','elec'],[155,'Faucisaille','vol','acier'],[156,'Marionombre','spectre','psy'],[157,'Véneflore','plante','poison']];
for(const[id,name,type,type2]of FUSD){EVO[id]={stage:1,root:id,len:1};BASE.push({id,name,type,type2,tier:'fusion',stage:3,root:id,look:{body:'rond',c1:TD[type].c,c2:TD[type2].c,ears:'aucune',top:'aucun',tail:'aucune',eyes:'normaux',mouth:'aucune',motif:'aucun',wings:type==='vol'?'ailes':'aucune',size:1.24},pix:{pal:[...PIXART[id].pal],d:PIXART[id].d},skin:'pixel',img:null})}
/* Bigarou, le caméléon : jamais rencontré, seulement choisi au départ (Carnet des types complet) ; son type change à chaque couche, voir bigarou.js */
EVO[CHAM]={stage:1,root:CHAM,len:1};BASE.push({id:CHAM,name:'Bigarou',type:'normal',type2:null,tier:'unique',stage:1,root:CHAM,look:{body:'rond',c1:'#b8b0c8',c2:'#f2c14e',ears:'aucune',top:'aucun',tail:'aucune',eyes:'normaux',mouth:'aucune',motif:'aucun',wings:'aucune',size:1},pix:{pal:[...PIXART[CHAM].pal],d:PIXART[CHAM].d},skin:'pixel',img:null});
const dexNb=o=>Object.keys(o||{}).filter(i=>+i<=151).length,fusNb=o=>Object.keys(o||{}).filter(i=>+i>151&&+i<158).length;
const HEX=/^#[0-9a-f]{6}$/i;
function sanitize(o){if(!o||typeof o!=='object')return null;const b={};
 if(typeof o.name==='string'&&o.name.trim())b.name=o.name.trim().slice(0,16);if(TYPES[o.type])b.type=o.type;if('type2'in o)b.type2=TYPES[o.type2]&&o.type2!==(b.type||o.type)?o.type2:null;if(TIERS[o.tier]&&o.tier!=='fusion'&&o.tier!=='unique')b.tier=o.tier;
 if(o.look&&typeof o.look==='object'){const l={};for(const k in SHAPES)if(SHAPES[k].includes(o.look[k]))l[k]=o.look[k];for(const k of['c1','c2'])if(HEX.test(o.look[k]||''))l[k]=o.look[k];const s=+o.look.size;if(s>=.7&&s<=1.4)l.size=s;b.look=l}
 const npal=Array.isArray(o.pix&&o.pix.pal)?o.pix.pal.slice(0,16).map(c=>typeof c==='string'&&/^#[0-9a-f]{3}$/i.test(c)?'#'+[...c.slice(1)].map(h=>h+h).join(''):c):null;if(npal)while(npal.length<16)npal.push(DEFPAL[npal.length]);
 if(o.pix&&npal&&npal.every(c=>HEX.test(c))&&typeof o.pix.d==='string'&&/^[0-9a-f.]{1024}$/.test(o.pix.d))b.pix={pal:npal,d:o.pix.d};
 if(o.img&&typeof o.img==='object'){if(typeof o.img.a==='string'&&/^[A-Za-z0-9_-]{8,64}$/.test(o.img.a))b.img={a:o.img.a};else if(typeof o.img.u==='string'&&o.img.u.length<210000&&/^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(o.img.u))b.img={u:o.img.u}}
 const sk=o.skin||(o.usePix?'pixel':'formes');b.skin=sk==='pixel'&&b.pix?'pixel':sk==='image'&&b.img?'image':'formes';return b}
const SPEED=1.2,RATE=.95; /* SPEED : déplacement et vitesse des projectiles ; RATE : cadence de tir */
function statsOf(d){const r=mulberry(d.id*977+13),tb=TD[d.type],ti=TIERS[d.tier];return{hp:Math.max(tb.hp<=-4?3:4,ti.hp+tb.hp+Math.floor(r()*3)),spd:(185+tb.spd+r()*40)*SPEED,dmg:tb.dmg*(.88+r()*.24)*ti.m,rate:tb.rate/RATE,shot:tb.shot,ss:tb.ss*SPEED,range:tb.range/SPEED}}
const Store={custom:{},caught:{},slots:{1:{},2:{},3:{}},seenSlots:{1:{},2:{},3:{}},seen:{},shinySlots:{1:{},2:{},3:{}},shiny:{},runs:{1:null,2:null,3:null},slot:1,col:null,owner:false,creator:false};Store.caught=Store.slots[1];Store.seen=Store.seenSlots[1];Store.shiny=Store.shinySlots[1];
const revealed=id=>Store.creator||!!Store.caught[id],seenMon=id=>revealed(id)||!!Store.seen[id];
function markSeen(id){if(!okMon(id)||(typeof G!=='undefined'&&G&&G.test)||Store.seen[id]||Store.caught[id])return;Store.seen[id]=true;Store.seenDirty=true;if(typeof updateCard==='function')updateCard(id);if(typeof updCount==='function')updCount()}
setInterval(()=>{if(Store.seenDirty){Store.seenDirty=false;Store.saveProgress()}},4000);
/* chaque évolution se sent : au moins +20 % de Force (et de dégâts par seconde si la cadence change) et +2 PV de base
   par rapport au stade d'avant ; une espèce qui gagne déjà plus garde ses stats */
const EVO_DMG=1.2,EVO_HP=2,evoPrev=id=>{const e=EVO[id];return e&&e.stage>1?e.prev||(e.root===133?133:id-1):0};
function evoBoost(id,st){const p=evoPrev(id),a=p&&sp(p)&&sp(p).st;if(!a)return st;return{...st,hp:Math.max(st.hp,a.hp+EVO_HP),dmg:Math.max(st.dmg,a.dmg*EVO_DMG,a.dmg/a.rate*EVO_DMG*st.rate)}}
/* une créature sans évolution gagne à la place 1 point de stats en plus tous les 3 niveaux */
const SOLO_LV=3,isSolo=id=>!!EVO[id]&&EVO[id].len===1,soloPts=(id,lvl)=>isSolo(id)?Math.floor(lvl/SOLO_LV):0;
function rebuild(){DEX=BASE.map(b=>{const c=Store.custom[b.id];const d=c?{...b,...c,look:{...b.look,...(c.look||{})}}:{...b,look:{...b.look}};d.id=b.id;if(b.tier==='fusion'||b.tier==='unique')d.tier=b.tier;if(FAB.includes(b.id)&&d.tier==='legend')d.tier='fabuleux';d.st=statsOf(d);return d});for(const d of DEX)d.st=evoBoost(d.id,d.st)}
/* génération 2 (n° 159 et plus) : table à part, jamais parcourue par les tirages au sort (jeu/gen2.js) */
const G2={},okMon=id=>Number.isInteger(+id)&&(+id>=1&&+id<=DEXN||!!G2[+id]);
const sp=id=>DEX[id-1]||G2[id];
const spriteCache=new Map();
const spriteCC=new Map();function spriteC(d){const b=sprite(d);let e=spriteCC.get(d.id);if(!e||e.b!==b||e.k!==b.dataset?.k){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(b,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(70,10,100,.42)';g.fillRect(0,0,32,32);e={b,c};spriteCC.set(d.id,e)}return e.c}
function sprite(d){const key=d.pix.pal.join('')+d.pix.d;let e=spriteCache.get(d.id);if(!e||e.k!==key){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');for(let i=0;i<1024;i++){const ch=d.pix.d[i];if(ch==='.')continue;g.fillStyle=d.pix.pal[parseInt(ch,16)];g.fillRect(i%32,i/32|0,1,1)}e={k:key,c};spriteCache.set(d.id,e)}return e.c}
