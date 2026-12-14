/* Capture Donjon — jeu/icones-stats.js */
/* ================= icônes des statistiques =================
   Peintes comme les icônes de capacités (dégradé, contour, reflet) : cœur (PV), poing (Force),
   sablier (Cadence), botte ailée (Vitesse), comète (Vitesse des tirs), cible fléchée (Portée).
   Peintes une fois dans un canevas en cache. */
const SICC={};
const SMAT={hp:{l:'#ffb3bc',m:'#e8364c',d:'#7a1020',k:'#24060a'},dmg:{l:'#ffc2a8',m:'#e0603a',d:'#7a2410',k:'#240a04'},rate:{l:'#fff0b0',m:'#f2c14e',d:'#8a5a10',k:'#2a1a04'},
 spd:{l:'#c8ffd0',m:'#4fcf6a',d:'#1a6a2a',k:'#06200c'},ss:{l:'#d8f6ff',m:'#5ab8f0',d:'#1a4a8a',k:'#06142a'},range:{l:'#e8d4ff',m:'#a77bff',d:'#4a2a8a',k:'#140a2a'}};
const BRZ={l:'#ffe2a0',m:'#c98a2b',d:'#5a3a10',k:'#1a0f04'},STEEL={l:'#ffffff',m:'#c4ccd8',d:'#6a7484',k:'#1a1e28'};
const STATK={spd:'spd',dmg:'dmg',rate:'rate',ss:'ss','PV max':'hp',Force:'dmg',Cadence:'rate',Vitesse:'spd','Vitesse des tirs':'ss','Portée':'range'};
function statShape(k){const M=SMAT[k];
 switch(k){
 case'hp':solid(M,()=>{IX.moveTo(0,14);IX.bezierCurveTo(-18,2,-13,-14,0,-6);IX.bezierCurveTo(13,-14,18,2,0,14);IX.closePath()},[-15,-13,15,14]);
  L2([-9,-5,-6,-8],'#fff',1.6,.75);sparkle(11,-11,3,'#fff',.9);
  IX.save();IX.strokeStyle='rgba(255,255,255,.55)';IX.lineWidth=1.3;IX.beginPath();IX.moveTo(-10,1);IX.lineTo(-5,1);IX.lineTo(-3,-3);IX.lineTo(0,5);IX.lineTo(2,-1);IX.lineTo(4,1);IX.lineTo(9,1);IX.stroke();IX.restore();break;
 case'dmg':/* éclat d'impact derrière un poing serré */
  solid(SMAT.rate,()=>{for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?8:15.5;i?IX.lineTo(Math.cos(a)*r+3,Math.sin(a)*r-3):IX.moveTo(Math.cos(a)*r+3,Math.sin(a)*r-3)}IX.closePath()},[-12,-18,18,12],{a:.9,gloss:false});
  solid(M,()=>{IX.roundRect(-10,-6,18,16,4)},[-10,-6,8,10]);
  for(const x of[-7.5,-3,1.5,6])solid(M,()=>IX.ellipse(x,-6,2.6,3.4,0,0,7),[x-2,-9,x+2,-3]);
  solid(M,()=>{IX.roundRect(-12,1,12,5,2.4)},[-12,1,0,6]);
  L2([-5.5,-3,-5.5,0],M.k,.9,.6);L2([-1,-3,-1,0],M.k,.9,.6);L2([3.5,-3,3.5,0],M.k,.9,.6);
  solid(SMAT.dmg,()=>IX.rect(-8,10,14,4),[-8,10,6,14],{l:'#8a5a3a',m:'#5a3a22',d:'#2e1e10',gloss:false});break;
 case'rate':/* sablier de bronze */
  solid(BRZ,()=>IX.roundRect(-11,-15,22,4,1.6),[-11,-15,11,-11]);solid(BRZ,()=>IX.roundRect(-11,11,22,4,1.6),[-11,11,11,15]);
  for(const x of[-9,9])solid(BRZ,()=>IX.rect(x-1.2,-11,2.4,22),[x-1,-11,x+1,11],{gloss:false});
  IX.save();IX.beginPath();IX.moveTo(-7,-11);IX.lineTo(7,-11);IX.quadraticCurveTo(7,-3,1.2,0);IX.quadraticCurveTo(7,3,7,11);IX.lineTo(-7,11);IX.quadraticCurveTo(-7,3,-1.2,0);IX.quadraticCurveTo(-7,-3,-7,-11);IX.closePath();
  IX.fillStyle='rgba(200,230,255,.18)';IX.fill();IX.strokeStyle='rgba(220,240,255,.7)';IX.lineWidth=1;IX.stroke();IX.clip();
  const sg=IX.createLinearGradient(0,-11,0,11);sg.addColorStop(0,M.l);sg.addColorStop(1,M.d);IX.fillStyle=sg;IX.fillRect(-8,-6,16,5);IX.beginPath();IX.moveTo(-8,11);IX.lineTo(0,4);IX.lineTo(8,11);IX.closePath();IX.fill();IX.fillRect(-.6,-1,1.2,7);IX.restore();
  L2([-5,-9,-5,-4],'#fff',1,.5);break;
 case'spd':/* botte ailée */
  solid({l:'#ffffff',m:'#e0f6e4',d:'#8ab894',k:'#10301a'},()=>{IX.moveTo(-4,-6);IX.bezierCurveTo(-14,-14,-17,-4,-16,2);IX.bezierCurveTo(-13,-1,-11,0,-12,4);IX.bezierCurveTo(-9,2,-7,3,-8,7);IX.bezierCurveTo(-6,5,-4,4,-3,4);IX.closePath()},[-16,-12,-3,7]);
  solid(M,()=>{IX.moveTo(-5,-14);IX.lineTo(5,-14);IX.lineTo(5,2);IX.quadraticCurveTo(13,2,15,8);IX.lineTo(15,11);IX.lineTo(-6,11);IX.lineTo(-6,4);IX.closePath()},[-6,-14,15,11]);
  solid(BRZ,()=>IX.rect(-6,-15.5,12,3.5),[-6,-16,6,-12],{gloss:false});solid({l:'#5a4a3a',m:'#3a2e22',d:'#1a140e',k:'#0a0604'},()=>IX.rect(-6.5,10,22,3.6),[-6,10,15,14],{gloss:false});
  for(const y of[-3,4])L2([-20,y+4,-17,y+4],'#fff',1.2,.4);L2([-1,-8,3,-8],M.k,.8,.5);break;
 case'ss':/* comète */
  {IX.save();const g=IX.createLinearGradient(-16,12,4,-4);g.addColorStop(0,M.m+'00');g.addColorStop(1,M.m+'ee');IX.fillStyle=g;IX.beginPath();IX.moveTo(-17,15);IX.lineTo(0,-8);IX.lineTo(9,2);IX.closePath();IX.fill();IX.restore()}
  for(const[a,b,c,d]of[[-14,4,-6,-3],[-9,14,-2,7],[-16,9,-10,4]])L2([a,b,c,d],'#fff',1.2,.55);
  solid(M,()=>IX.arc(5,-5,8.5,0,7),[-3,-13,13,3]);dot(5,-5,4,'#fff',.85);sparkle(14,-14,3,'#fff',.9);break;
 case'range':/* cible et flèche plantée */
  solid(M,()=>IX.arc(-2,2,13,0,7),[-15,-11,11,15]);
  dot(-2,2,9.6,'#f4f0fa');dot(-2,2,6.4,M.m);dot(-2,2,3.2,'#f4f0fa');dot(-2,2,1.4,M.d);
  IX.save();IX.translate(-2,2);IX.rotate(-.75);
  solid(STEEL,()=>ipoly([0,0,-3,-1.6,-3,1.6]),[-3,-2,0,2],{gloss:false});
  L2([-3,0,-18,0],'#8a6a42',2.2);L2([-3,0,-18,0],'#d8a650',1);
  for(const s of[-1,1])solid({l:'#ffd0d8',m:'#e8506a',d:'#8a1a2a',k:'#2a0608'},()=>ipoly([-14,0,-19,s*4.5,-20,s*4,-17,0]),[-20,-4,-14,4],{gloss:false});IX.restore();break}}
function statIconImg(k){if(SICC[k])return SICC[k];const cv=document.createElement('canvas');cv.width=cv.height=96;const c=cv.getContext('2d');IX=c;c.translate(48,48);c.scale(2.6,2.6);try{statShape(k)}catch(e){console.warn('icône stat',k,e)}IX=null;return SICC[k]=cv}
/* remplace l'ancien pictogramme : k = clé (spd, dmg, rate, ss, hp, range) ou nom de ligne ; taille ~34 px × s */
function statIcon(k,x,y,s){k=STATK[k]||k;if(!SMAT[k])return;const sz=36*s;ctx.save();ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=4;ctx.shadowOffsetY=1;ctx.drawImage(statIconImg(k),x-sz/2,y-sz/2,sz,sz);ctx.restore()}
