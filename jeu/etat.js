/* Capture Donjon — jeu/etat.js */
/* ================= état du jeu ================= */
/* couches où une salle de capture est garantie (ex. [1,4,6]) */
const CAP_SURE=[1];
const SHOPY=[CY-165,CY-62,CY+42];
const ITEMN={basic:'Cupule',super:'Super Cupule',hyper:'Hyper Cupule',potion:'Potion',rappel:'Rappel',nectar:'Nectar',festin:'Grand festin',bomb:'Baie Boum',pkey:'Passe-partout',candy:'Super Bonbon'};
/* les « balls » du jeu sont des Cupules : coque colorée, chapeau de métal quadrillé qui bascule sur une charnière, fermoir en gemme */
const BALLS={basic:{n:'Cupule',c:'#e94444',m:1},super:{n:'Super Cupule',c:'#3f7bff',m:1.5},hyper:{n:'Hyper Cupule',c:'#8a4ad8',m:3.2}},BK=['basic','super','hyper'];
/* points de compétence : +15 % par point ; la vitesse de déplacement reste à +10 %, pour garder une créature maniable */
const UPK=[['spd','Vitesse','+10 % de vitesse de déplacement',.1],['dmg','Force','+15 % de dégâts',.15],['rate','Cadence de tir','+15 % de tirs par seconde',.15],['ss','Vitesse des tirs','+15 % de vitesse des projectiles',.15],['range','Portée','+15 % de distance d\'attaque',.15]],UPP=Object.fromEntries(UPK.map(u=>[u[0],u[3]])),LV_CAP=3;
/* ce qu'on peut améliorer avec les points : la vitesse des tirs ne monte plus que par les vitamines */
const UPS=UPK.filter(u=>u[0]!=='ss');
const xpNeed=l=>Math.round(10+4*l+.3*l*l);
function makeMon(id,lvl){const m=sp(id).st.hp+Math.floor((lvl-1)/2),up={spd:0,dmg:0,rate:0,ss:0,range:0};const mon={id,lvl,xp:0,up,pts:lvl-1+soloPts(id,lvl),max:m,hp:m,ko:false,ups:0,fx:CX,fy:CY,fcd:rnd(.3,1),heal:9,ab:[],pas:[],cds:[0,0],rcd:[0,0],offers:[]};
 for(const L of learnLevels(sp(id)))if(L<=lvl){const pool=[...(mon.ab.length<2?abList(sp(id)):[]),...pasList(sp(id))].filter(x=>!mon.ab.includes(x)&&!mon.pas.includes(x));if(pool.length)learnCard(mon,pick(pool))}
 return mon}
/* une créature qui rejoint l'équipe (capture, prison, œuf, échange) arrive avec ses points déjà répartis au hasard ;
   ceux qu'elle gagne ensuite se placent à la main. Le starter et les créatures de fusion gardent leurs points. */
function rollPts(m){let n=m.pts||0;while(n-->0){const L=UPS.filter(u=>!(u[0]==='range'&&reachFull(m)));m.up[pick(L)[0]]++}m.pts=0;m.rp=1;return m}
const ptsTxt=m=>UPS.filter(u=>m.up[u[0]]).map(u=>`${u[1].split(' ')[0]} +${m.up[u[0]]}`).join(' · ');
const joinMon=(id,lvl)=>rollPts(makeMon(id,lvl));
function ptsMsg(m){const s=ptsTxt(m);if(s)msg(`Ses points : ${s}`)}
/* portée gagnée par les points : au-delà de REACH_MAX (la largeur d'une salle), un point de plus ne servirait à rien */
const REACH_MAX=760;
function reachK(m){const b=sp(m.id).st,r=b.ss*b.range,k=Math.max(.5,1+UPP.range*((m.up&&m.up.range)||0));return Math.min(k,Math.max(1,REACH_MAX/r))}
const reachFull=m=>{const b=sp(m.id).st;return b.ss*b.range*reachK(m)>=REACH_MAX-.5};
/* PV des ennemis : suivent la moitié de la puissance gagnée avec des points à +15 % au lieu de +10 % */
const powK=lv=>(1+.075*(Math.max(1,lv)-1))/(1+.05*(Math.max(1,lv)-1));
function mst(m){const b=sp(m.id).st,u=m.up||{},k=n=>Math.max(.5,1+UPP[n]*(u[n]||0)),ps=PS(m);const gb=G.rooms&&G.cur&&G.team&&m===act()&&hasT(sp(m.id),'plante')&&inGrassAt(R(),P.x,P.y);return{...b,spd:b.spd*k('spd')*ps.spd*(gb?1.12:1),rate:b.rate/k('rate')/ps.rate,ss:b.ss*k('ss')*ps.ss,range:b.range/k('ss')*reachK(m),dmg:b.dmg*(1+.015*(m.lvl-1))*k('dmg')*ps.dmg*(gb?1.3:1)}}
const monDmg=m=>mst(m).dmg;
let G={mode:'home',msel:0};const P={x:CX,y:CY,r:16,inv:0,cd:0,ax:0,ay:-1,trail:[]};const keys={},mouse={x:0,y:0,down:false};let pity=0;
const R=()=>G.rooms[G.cur],nb=(r,dx,dy)=>{const n=G.rooms[(r.gx+dx)+','+(r.gy+dy)];return n&&!n.hidden?n:undefined},act=()=>G.team[G.act];
function msg(t){const d=G.msgs.find(m=>m.t===t);if(d){d.l=3.2;return}G.msgs.push({t,l:3.2});if(G.msgs.length>3)G.msgs.shift()}
function txt(x,y,t,c){G.texts.push({x,y,t,c,l:.9})}
function burst(x,y,c,n=10,s=140){for(let i=0;i<n;i++)G.parts.push({x,y,vx:rnd(-s,s),vy:rnd(-s,s),l:rnd(.3,.7),c,r:rnd(2,4)})}
