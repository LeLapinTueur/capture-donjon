/* Capture Donjon — jeu/passage.js */
/* ================= le passage vers la route 2 =================
   Décidé par l'auteur : dans la salle de départ de la couche 1, une fois les trois oiseaux légendaires capturés (Pétaix, Quazuix,
   Oumoark, cumulés sur la sauvegarde). On ne peut le prendre qu'au tout début : dès qu'on quitte la salle, il se referme.
   Rien à enregistrer : il est ouvert tant qu'aucune autre salle de la couche n'a été visitée.
   PAS_OUVERT : false tant que la route n'est pas finie. En attendant (demandé par l'auteur), l'arche se voit avec les trois oiseaux capturés,
   mais elle est barrée par des planches et un panneau « En construction », partout, mode test compris. La route se lance alors par l'onglet « Boss ». */
let PAS_OUVERT=false;/* let : les tests l'ouvrent */
const PAS_NOMS=['Pétaix','Quazuix','Oumoark'],PAS_IDS=PAS_NOMS.map(n=>(DEX.find(d=>d.name===n)||{}).id);
const pasOiseaux=()=>PAS_IDS.every(i=>i&&Store.caught[i]);
const pasIci=r=>!!(r&&r.type==='start'&&G.floor===1&&!(typeof rtOn==='function'&&rtOn())&&!G.geant&&!G.labo&&pasOiseaux());
const pasLibre=r=>Object.values(G.rooms).every(q=>q===r||!q.visited);
const pasX=()=>CX+128;/* entre la barre d'objets et la carte */
/* arche de racines dans le mur du haut, pixels de 3 : la forêt derrière, ou des ronces une fois fermée */
const PASCV={};function pasCv(ok){if(PASCV[ok])return PASCV[ok];const w=38,h=27,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),px=(x,y,q,l=1,m=1)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),l,m)},mx=19,rnd1=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(77);
 const inn=(x,y)=>{const dx=(x-mx+.5)/11,dy=(y-14)/11;return y>=14?Math.abs(dx)<1:dx*dx+dy*dy<1};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!inn(x,y))continue;const v=y/h;px(x,y,v<.3?'#0c1830':v<.52?'#10243c':v<.72?'#143042':'#1c4a4c')}
 if(ok){for(const[x,k]of[[11,15],[15,19],[23,17],[27,14]])for(let y=4;y<k+6;y++)if(inn(x,y)){px(x,y,'#070d1c');if(inn(x+1,y))px(x+1,y,'#0a1428')}for(let y=20;y<h;y++)for(let x=mx-3-(y-20);x<mx+3+(y-20);x++)if(inn(x,y))px(x,y,(x+y)%3?'#3a6a68':'#4e8a80');for(const[x,y]of[[13,9],[20,12],[25,8],[17,6]])px(x,y,'#dffff0')}
 else for(let k=0;k<9;k++){let x=8+k*2.6,y=2,d=k%2?1:-1;for(let i=0;i<30;i++){if(inn(x,y)){px(x,y,'#1a1030',2,2);px(x,y,i%5===2?'#c9a0ff':'#5a3a86')}y+=1;x+=d*(.55+rnd1()*.5);if(rnd1()<.16)d=-d}}
 /* racines du cadre */
 for(let i=0;i<=60;i++){const a=Math.PI+i/60*Math.PI,x=mx-.5+Math.cos(a)*13,y=14+Math.sin(a)*12.6;px(x-1.5,y-1.5,'#120c10',5,5)}for(const s of[-1,1])for(let y=13;y<h;y++)px(mx-.5+s*13-1.5,y,'#120c10',5,1);
 for(let i=0;i<=60;i++){const a=Math.PI+i/60*Math.PI,x=mx-.5+Math.cos(a)*13,y=14+Math.sin(a)*12.6;px(x-.5,y-.5,i%7<3?'#6a4c36':'#4e3626',3,3);if(i%7===1)px(x,y-.5,'#96714e')}for(const s of[-1,1])for(let y=13;y<h;y++){px(mx-.5+s*13-.5,y,y%5<2?'#6a4c36':'#4e3626',3,1);if(y%6===0)px(mx-.5+s*13,y,'#96714e')}
 for(const[x,y]of[[6,5],[30,4],[17,0],[3,14],[33,16]]){px(x,y,'#2a5a3c',3,2);px(x+1,y,'#5aa86a')}
 return PASCV[ok]=c}
/* planches clouées en croix, bande de chantier et panneau */
let pasBarC=null;function pasBar(){if(pasBarC)return pasBarC;const w=48,h=30,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),q=(x,y,k,l=1,m=1)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),l,m)};
 for(const s of[1,-1])for(let i=0;i<=34;i++){const x=7+i,y=s>0?4+i*.62:25-i*.62;q(x,y-1,'#120c10',1,7);q(x,y,'#b07c48');q(x,y+1,'#8a5a34',1,3);q(x,y+4,'#5e3c24');if(i===3||i===31)q(x,y+2,'#d8dce8',1,1)}
 q(1,9,'#120c10',46,13);q(2,10,'#2a2230',44,11);for(let x=2;x<46;x++)for(const y of[10,11,19,20])q(x,y,((x+(y>15?y-19:y-10))>>2)%2?'#f2c14e':'#1a1410');for(const x of[4,43]){q(x,14,'#8a94aa',2,2)}
 return pasBarC=c}
function drawPassage(r,t){if(!PAS_OUVERT){const c=pasCv(true),b=pasBar(),X=GR(pasX()),x=GR(X-c.width*1.5),y=GR(IY0+6-c.height*3),yb=y-3;ctx.save();ctx.imageSmoothingEnabled=false;ctx.filter='brightness(.55)';ctx.drawImage(c,x,y,c.width*3,c.height*3);ctx.filter='none';ctx.drawImage(b,X-72,yb,144,90);ctx.font=F_(13);ctx.textAlign='center';ctx.fillStyle='#ffe2a0';ctx.fillText('En construction',X,yb+51);ctx.restore();return}
 const ok=pasLibre(r),c=pasCv(ok),x=GR(pasX()-c.width*1.5),y=GR(IY0+6-c.height*3);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x,y,c.width*3,c.height*3);
 if(ok){const X=pasX(),pu=.5+.5*Math.sin(t*2.2);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,IY0,6,X,IY0+10,110);g.addColorStop(0,`rgba(122,240,224,${.2+.1*pu})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(X-110,IY0-90,220,220);ctx.globalCompositeOperation='source-over';
  for(let k=0;k<7;k++){const q=(t*.16+k/7)%1;ctx.globalAlpha=Math.sin(q*Math.PI)*.9;ctx.fillStyle=k%3?'#a8ffd8':'#ffffff';ctx.fillRect(GR(X+Math.sin(k*2.3+t*.7)*(18+q*46)),GR(IY0-26+q*96),3,3)}}ctx.restore()}
{const o=drawRoom;drawRoom=function(r){o(r);if(pasIci(r))try{drawPassage(r,performance.now()/1000)}catch(e){logErr('passage D',e)}}}
/* entrer : on marche dans l'arche */
function pasUpd(){const r=R();if(!pasIci(r))return;const X=pasX(),d=dist(P.x,P.y,X,IY0+20);
 if(!PAS_OUVERT){if(!r.pasVu&&d<120){r.pasVu=1;msg('Passage en construction : une autre route se prépare derrière');atkSnd('blip')}return}
 if(!pasLibre(r))return;
 if(!r.pasVu&&d<170){r.pasVu=1;msg('Un air de forêt, la nuit… Ce passage mène à une autre route');msg('Il se referme dès que tu quittes cette salle : c\'est maintenant ou jamais')}
 if(Math.abs(P.x-X)<30&&P.y<=IY0+P.r+3){atkSnd('chime');burst(P.x,P.y-16,'#7af0e0',26,190);rtStart(false,1,'passage')}}
{const o=update;update=function(dt){o(dt);if(G.team&&G.rooms&&G.mode==='play')try{pasUpd()}catch(e){logErr('passage',e)}}}
/* quitter la salle : il se referme */
{const o=enter;enter=function(k,d){const a=G.rooms&&G.rooms[G.cur],was=PAS_OUVERT&&a&&k!==G.cur&&G.cur&&pasIci(a)&&pasLibre(a);o(k,d);if(was&&!rtOn()&&G.rooms[k]&&G.rooms[k].visited){msg('Derrière toi, les ronces ont refermé le passage');atkSnd('rumble',null,null,.4)}}}
