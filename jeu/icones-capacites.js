/* Capture Donjon — jeu/icones-capacites.js */
/* ================= icônes des capacités =================
   Chaque capacité a son icône peinte : une forme selon son genre (ruée, rayon, onde, souffle, projectiles…)
   dans la matière de son type (dégradé clair → sombre, contour, reflet), avec l'emblème de l'élément
   (flamme, goutte, feuille, éclair, cristal…). Quelques capacités ont un dessin à elles (Vague, Morsure…).
   Les icônes sont peintes une fois dans un petit canevas en cache, puis recopiées. */
const ICC={};let IX=null;
function abMat(ty){const c=(TD[ty]||TD.normal).c;return{l:shade(c,.62),m:c,d:shade(c,-.42),k:shade(c,-.82)}}
const ipoly=p=>{IX.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)IX.lineTo(p[i],p[i+1]);IX.closePath()};
/* forme pleine : contour sombre dessous, dégradé, reflet brillant */
function solid(M,path,b,o={}){
 IX.save();IX.lineJoin='round';IX.lineCap='round';
 if(o.a!=null)IX.globalAlpha*=o.a;
 IX.beginPath();path();IX.lineWidth=(o.lw||1.2)*2;IX.strokeStyle=o.k||M.k;IX.stroke();
 const g=IX.createLinearGradient(b[0],b[1],b[2],b[3]);g.addColorStop(0,o.l||M.l);g.addColorStop(.5,o.m||M.m);g.addColorStop(1,o.d||M.d);
 IX.beginPath();path();IX.fillStyle=g;IX.fill();
 if(o.gloss!==false){IX.save();IX.beginPath();path();IX.clip();const w=b[2]-b[0],h=b[3]-b[1],hx=b[0]+w*.3,hy=b[1]+h*.22,hr=Math.max(Math.abs(w),Math.abs(h),4)*.5;
  const hg=IX.createRadialGradient(hx,hy,0,hx,hy,hr);hg.addColorStop(0,'rgba(255,255,255,.6)');hg.addColorStop(1,'rgba(255,255,255,0)');IX.fillStyle=hg;IX.fillRect(-20,-20,40,40);IX.restore()}
 IX.restore()}
const L2=(pts,c,w,a=1)=>{IX.save();IX.globalAlpha*=a;IX.strokeStyle=c;IX.lineWidth=w;IX.lineCap='round';IX.lineJoin='round';IX.beginPath();IX.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)IX.lineTo(pts[i],pts[i+1]);IX.stroke();IX.restore()};
const dot=(x,y,r,c,a=1)=>{IX.save();IX.globalAlpha*=a;IX.fillStyle=c;IX.beginPath();IX.arc(x,y,r,0,7);IX.fill();IX.restore()};
function sparkle(x,y,r,c,a=1){IX.save();IX.globalAlpha*=a;IX.translate(x,y);IX.fillStyle=c;IX.beginPath();IX.moveTo(0,-r);IX.quadraticCurveTo(r*.15,-r*.15,r,0);IX.quadraticCurveTo(r*.15,r*.15,0,r);IX.quadraticCurveTo(-r*.15,r*.15,-r,0);IX.quadraticCurveTo(-r*.15,-r*.15,0,-r);IX.fill();IX.restore()}
/* emblèmes des éléments, dessinés dans un carré de ±6 */
const MOTIF={
 normal:()=>{for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?2.8:6.5;i?IX.lineTo(Math.cos(a)*r,Math.sin(a)*r):IX.moveTo(Math.cos(a)*r,Math.sin(a)*r)}IX.closePath()},
 feu:()=>{IX.moveTo(0,-6.8);IX.bezierCurveTo(2,-3.5,6,-1,5,2.6);IX.bezierCurveTo(4.2,5.6,1.8,6.6,0,6.6);IX.bezierCurveTo(-2.6,6.6,-5,5,-5,2.2);IX.bezierCurveTo(-5,-.6,-3,-1.6,-2.4,-3.6);IX.bezierCurveTo(-1.4,-1.8,-.6,-1.6,0,-1.2);IX.bezierCurveTo(.6,-3,.4,-5,0,-6.8);IX.closePath()},
 eau:()=>{IX.moveTo(0,-6.8);IX.quadraticCurveTo(5.4,-.4,5,2.4);IX.arc(0,2.4,5,0,Math.PI,false);IX.quadraticCurveTo(-5.4,-.4,0,-6.8);IX.closePath()},
 plante:()=>{IX.moveTo(-5.5,5.5);IX.quadraticCurveTo(-6.5,-5.5,6,-6);IX.quadraticCurveTo(5.5,5.5,-5.5,5.5);IX.closePath()},
 elec:()=>ipoly([1.8,-6.8,-4.6,.8,-.6,.8,-2.4,6.8,4.8,-1.4,.8,-1.4,3.4,-6.8]),
 glace:()=>ipoly([0,-6.8,3.2,-3.4,5.6,0,3.2,3.4,0,6.8,-3.2,3.4,-5.6,0,-3.2,-3.4]),
 combat:()=>{IX.roundRect(-5,-4.5,10,9.5,2.6);IX.moveTo(-6.2,-.5);IX.roundRect(-6.6,-.8,4.4,5.6,2)},
 poison:()=>{IX.arc(-1.6,1.4,4.4,0,7);IX.moveTo(6.2,-2.6);IX.arc(3.4,-2.6,2.8,0,7);IX.moveTo(5.2,4.4);IX.arc(3.4,4.4,1.8,0,7)},
 sol:()=>ipoly([-6.6,5.2,-3.4,-1.4,-1,1.4,2.6,-5,6.6,5.2]),
 vol:()=>{IX.moveTo(5,-6.4);IX.quadraticCurveTo(-4.6,-3,-5.4,6.4);IX.quadraticCurveTo(5.6,2.6,5,-6.4);IX.closePath()},
 psy:()=>{IX.moveTo(-6.6,0);IX.quadraticCurveTo(0,-6.8,6.6,0);IX.quadraticCurveTo(0,6.8,-6.6,0);IX.closePath()},
 insecte:()=>{IX.ellipse(0,1.4,3.8,5,0,0,7);IX.moveTo(2.2,-4.4);IX.arc(0,-4.4,2.2,0,7)},
 roche:()=>ipoly([-5.8,3,-4.2,-3.6,1,-5.8,5.8,-2.2,5.2,4,-1,5.8]),
 spectre:()=>{IX.moveTo(-5,6.4);IX.lineTo(-5,-1);IX.arc(0,-1,5,Math.PI,0);IX.lineTo(5,6.4);IX.lineTo(3.3,4.8);IX.lineTo(1.7,6.4);IX.lineTo(0,4.8);IX.lineTo(-1.7,6.4);IX.lineTo(-3.3,4.8);IX.closePath()},
 dragon:()=>{for(const i of[-1,0,1]){const o=i*3.6;IX.moveTo(o-1.8,6);IX.quadraticCurveTo(o-2.4,-.5,o+1.8,-6.6);IX.quadraticCurveTo(o+.4,0,o+1.4,6);IX.closePath()}},
 tenebres:()=>{IX.moveTo(1.6,-6.6);IX.bezierCurveTo(-5.6,-6.4,-8,3.4,-2,6);IX.bezierCurveTo(1.6,7.4,5,5.6,6.2,3);IX.bezierCurveTo(1,4.4,-2.6,.6,1.6,-6.6);IX.closePath()},
 acier:()=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;for(const[da,r]of[[-.42,4.8],[-.2,6.6],[.2,6.6],[.42,4.8]]){const x=Math.cos(a+da)*r,y=Math.sin(a+da)*r;(i||da>-.4)?IX.lineTo(x,y):IX.moveTo(x,y)}}IX.closePath()},
 fee:()=>{IX.moveTo(0,-6.8);IX.quadraticCurveTo(1,-1,6.8,0);IX.quadraticCurveTo(1,1,0,6.8);IX.quadraticCurveTo(-1,1,-6.8,0);IX.quadraticCurveTo(-1,-1,0,-6.8);IX.closePath()}};
/* détails dessinés par-dessus l'emblème */
const MOTIF2={
 feu:(M,mono)=>{if(mono)return;IX.save();IX.translate(0,2.4);IX.scale(.5,.5);IX.beginPath();MOTIF.feu();IX.fillStyle='#ffe58a';IX.fill();IX.restore()},
 plante:(M,mono)=>L2([-5,5,3.6,-3.6],mono?'rgba(0,0,0,.3)':M.k,.8,.7),
 glace:(M,mono)=>{L2([0,-6.8,0,6.8],'rgba(255,255,255,.55)',.6);L2([-5.6,0,5.6,0],'rgba(255,255,255,.35)',.6)},
 combat:(M,mono)=>{for(const x of[-2.2,.4,3])L2([x,-4.3,x,-1.2],mono?'rgba(0,0,0,.3)':M.k,.7,.8)},
 psy:(M,mono)=>{dot(0,0,2.6,mono?'rgba(0,0,0,.45)':'#2a0c1c');dot(-.8,-.8,.8,'#fff')},
 insecte:(M,mono)=>{L2([0,-2,0,6],mono?'rgba(0,0,0,.3)':M.k,.6);for(const s of[-1,1])L2([s*3.4,0,s*6,-1.6],mono?'rgba(255,255,255,.7)':M.k,.8)},
 roche:(M,mono)=>{L2([-4.2,-3.6,-.4,-.4,5.8,-2.2],'rgba(0,0,0,.28)',.6);L2([-.4,-.4,-1,5.8],'rgba(0,0,0,.28)',.6)},
 spectre:(M,mono)=>{dot(-1.8,-1,1.1,mono?'rgba(0,0,0,.5)':'#1a0f2e');dot(1.8,-1,1.1,mono?'rgba(0,0,0,.5)':'#1a0f2e')},
 acier:(M,mono)=>dot(0,0,2,mono?'rgba(0,0,0,.4)':M.k),
 vol:(M,mono)=>L2([4.6,-5.8,-4.6,5.8],mono?'rgba(0,0,0,.25)':M.k,.6,.7),
 fee:(M,mono)=>sparkle(4.6,-4.6,2.2,mono||'#fff',.9),
 eau:(M,mono)=>dot(-1.8,1.6,1.2,'#fff',.7),
 poison:(M,mono)=>dot(-2.8,0,1.1,'#fff',.6)};
function motif(ty,x,y,r,mono){const M=abMat(ty),f=MOTIF[ty]||MOTIF.normal;IX.save();IX.translate(x,y);IX.scale(r/6.5,r/6.5);
 if(mono){IX.beginPath();f();IX.fillStyle=mono;IX.fill();IX.lineWidth=.8;IX.strokeStyle='rgba(0,0,0,.35)';IX.stroke()}
 else solid(M,()=>f(),[-6,-6,6,6],{lw:1.1});
 if(MOTIF2[ty])MOTIF2[ty](M,mono);IX.restore()}
/* dessins propres à certaines capacités */
const ABSP={
 'eau:1':M=>{for(const[y,a]of[[-6,.55],[1,.8],[8,1]]){solid(M,()=>{IX.moveTo(-15,y+4);IX.bezierCurveTo(-11,y-6,-3,y-7,1,y-2);IX.bezierCurveTo(-3,y-3,-4,y+2,-1,y+3);IX.bezierCurveTo(4,y-1,10,y-1,15,y+4);IX.lineTo(15,y+6);IX.lineTo(-15,y+6);IX.closePath()},[-15,y-7,-15,y+6],{a})}dot(1,-8,1.2,'#fff',.8);dot(6,-1,.9,'#fff',.7)},
 'plante:0':M=>{IX.save();for(let i=0;i<3;i++){IX.rotate(Math.PI*2/3);L2([0,0],M.k,1);IX.beginPath();IX.moveTo(2,0);IX.bezierCurveTo(8,-6,14,2,10,9);IX.lineWidth=4.2;IX.strokeStyle=M.k;IX.lineCap='round';IX.stroke();IX.lineWidth=2.4;IX.strokeStyle=M.m;IX.stroke();IX.lineWidth=.9;IX.strokeStyle=M.l;IX.stroke();IX.save();IX.translate(9,1);IX.rotate(.6);motif('plante',0,0,3.4);IX.restore()}IX.restore();dot(0,0,3.2,M.d);dot(-.8,-.8,1.2,M.l)},
 'roche:1':M=>{for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/2;IX.save();IX.rotate(a+Math.PI/2);solid(M,()=>ipoly([-3,-5,0,-15.5,3,-5]),[-3,-15,3,-5]);IX.restore()}motif('roche',0,0,5.5)},
 'normal:2':M=>{solid(M,()=>{IX.moveTo(-14,-6);IX.lineTo(-7,-6);IX.lineTo(-1,-11);IX.lineTo(-1,11);IX.lineTo(-7,6);IX.lineTo(-14,6);IX.closePath()},[-14,-11,-1,11]);for(const[r,a]of[[5,1],[9.5,.75],[14,.5]]){IX.save();IX.globalAlpha=a;IX.beginPath();IX.arc(-1,0,r,-.8,.8);IX.lineWidth=2.6;IX.strokeStyle=M.k;IX.lineCap='round';IX.stroke();IX.lineWidth=1.4;IX.strokeStyle=M.l;IX.stroke();IX.restore()}},
 'tenebres:0':M=>{for(const s of[-1,1]){IX.save();IX.scale(1,s);solid(M,()=>{IX.moveTo(-13,-3);IX.quadraticCurveTo(0,-15,13,-3);IX.lineTo(9,-4);IX.lineTo(7,1);IX.lineTo(4,-5);IX.lineTo(1,2);IX.lineTo(-2,-5);IX.lineTo(-5,1);IX.lineTo(-7,-4);IX.lineTo(-9,0);IX.closePath()},[-13,-12,13,0],{l:'#f4f0f6',m:'#cfc6d6',d:'#8a7e94',k:'#1a1220'});IX.restore()}solid(M,()=>{IX.moveTo(-14,-2);IX.quadraticCurveTo(0,-17,14,-2);IX.quadraticCurveTo(0,-11,-14,-2);IX.closePath()},[-14,-14,14,-2],{gloss:false});IX.save();IX.scale(1,-1);solid(M,()=>{IX.moveTo(-14,-2);IX.quadraticCurveTo(0,-17,14,-2);IX.quadraticCurveTo(0,-11,-14,-2);IX.closePath()},[-14,-14,14,-2],{gloss:false});IX.restore()},
 'combat:0':M=>{for(const y of[-7,0,7])L2([-15,y,-8,y],'#fff',1.4,.5);IX.save();IX.translate(3,0);IX.scale(1.7,1.7);motif('combat',0,0,6.5);IX.restore()},
 'tenebres:2':M=>{solid(M,()=>{IX.moveTo(-13,12);IX.quadraticCurveTo(-2,-4,13,-13);IX.quadraticCurveTo(2,0,-13,12);IX.closePath()},[-13,-13,13,12]);sparkle(12,-12,4,'#fff',.9);L2([-14,6,-8,1],'#fff',1,.4);L2([-10,13,-4,8],'#fff',1,.4)},
 'spectre:1':M=>{for(const[x,a]of[[-6,.25],[-2,.5]]){IX.save();IX.translate(x,0);IX.scale(1.6,1.6);IX.globalAlpha=a;motif('spectre',0,0,6.5);IX.restore()}IX.save();IX.translate(5,0);IX.scale(1.6,1.6);motif('spectre',0,0,6.5);IX.restore();sparkle(12,-10,3,'#fff',.8)},
 'glace:0':M=>{for(const[x,y,r]of[[-9,-8,4],[8,-9,3.2],[10,7,4.2],[-8,9,3.4],[0,-12,2.6],[-13,1,2.4],[13,-1,2.6]]){IX.save();IX.translate(x,y);snowflake(r,M);IX.restore()}IX.save();snowflake(7.5,M);IX.restore()},
 'elec:0':M=>{solid({l:'#a8a0bc',m:'#6b6480',d:'#3a344a',k:'#16121e'},()=>{IX.arc(-6,-8,5,0,7);IX.moveTo(7,-11);IX.arc(1,-11,6,0,7);IX.moveTo(12.5,-8);IX.arc(8,-8,4.5,0,7);IX.moveTo(12,-6);IX.rect(-11,-8,23,5)},[-11,-17,12,-3]);solid(M,()=>ipoly([3,-6,-4,4,1,4,-2,15,9,0,4,0,7,-6]),[-4,-6,9,15]);solid(M,()=>ipoly([-7,-4,-11,3,-8,3,-10,9,-5,1,-8,1,-5,-4]),[-11,-4,-5,9],{a:.75})}};
function snowflake(r,M){IX.save();IX.strokeStyle=M.k;IX.lineCap='round';for(const[w,c]of[[2.6*r/7,M.k],[1.3*r/7,'#f4fdff']]){IX.lineWidth=w;IX.strokeStyle=c;for(let i=0;i<3;i++){const a=i*Math.PI/3;IX.beginPath();IX.moveTo(Math.cos(a)*r,Math.sin(a)*r);IX.lineTo(-Math.cos(a)*r,-Math.sin(a)*r);IX.stroke()}for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*r*.6,y=Math.sin(a)*r*.6;for(const s of[-1,1]){IX.beginPath();IX.moveTo(x,y);IX.lineTo(x+Math.cos(a+s*.8)*r*.3,y+Math.sin(a+s*.8)*r*.3);IX.stroke()}}}IX.restore()}
/* formes selon le genre de capacité, dans un carré de ±16 */
function abShape(A){const M=abMat(A.ty),p=A.p||{},ty=A.ty;
 if(ABSP[A.id])return ABSP[A.id](M);
 switch(A.k){
 case'dash':{const gh=p.ghost;
  for(const y of[-8,0,8])L2([-16,y,-9+Math.abs(y)*.3,y],'#fff',1.4,.45);
  if(gh){solid({l:'#a08a64',m:'#6e5a3e',d:'#3e3020',k:'#1a120a'},()=>{IX.moveTo(-15,13);IX.quadraticCurveTo(0,6,15,13);IX.closePath()},[-15,7,15,13],{gloss:false})}
  solid(M,()=>ipoly([-9,-11,-3,-11,6,0,-3,11,-9,11,0,0]),[-9,-11,6,11],{a:gh?.4:.6});
  solid(M,()=>ipoly([0,-12,7,-12,16,0,7,12,0,12,9,0]),[0,-12,16,12],{a:gh?.7:1});
  motif(ty,-11,-10,4.6);break}
 case'beam':{for(let i=0;i<8;i++){const a=i*Math.PI/4;L2([-10+Math.cos(a)*8,Math.sin(a)*8,-10+Math.cos(a)*11,Math.sin(a)*11],M.l,1.2,.8)}
  solid(M,()=>ipoly([-8,-4.5,16,-7,16,7,-8,4.5]),[-8,-7,-8,7]);
  L2([-6,0,16,0],'#fff',2.2,.9);L2([16,-7,16,7],M.l,1.4,.8);
  motif(ty,-10,0,6.8);break}
 case'nova':{for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;IX.save();IX.rotate(a);solid(M,()=>ipoly([12.5,-2,17,0,12.5,2]),[12,-2,17,2],{gloss:false});IX.restore()}
  solid(M,()=>{IX.arc(0,0,12,0,7);IX.moveTo(7.6,0);IX.arc(0,0,7.6,0,Math.PI*2,true)},[-12,-12,12,12]);
  if(ty==='dragon'){for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;L2([Math.cos(a)*7,Math.sin(a)*7,Math.cos(a)*12,Math.sin(a)*12],M.k,1.1)}}
  motif(ty,0,0,6.2);break}
 case'stream':{IX.save();const g=IX.createLinearGradient(-6,0,16,0);g.addColorStop(0,M.l);g.addColorStop(.6,M.m+'cc');g.addColorStop(1,M.m+'22');IX.fillStyle=g;IX.beginPath();IX.moveTo(-6,-2.5);IX.lineTo(14,-12);IX.quadraticCurveTo(19,0,14,12);IX.lineTo(-6,2.5);IX.closePath();IX.fill();IX.restore();
  for(const[x,y,r]of[[2,-2,3.6],[9,5,4.4],[10,-7,3.6],[15,-1,3]])motif(ty,x,y,r);
  motif(ty,-10,0,6.4);break}
 case'proj':{
  if(p.dirs){for(let i=0;i<4;i++){IX.save();IX.rotate(Math.PI/4+i*Math.PI/2);solid(M,()=>{IX.moveTo(3,0);IX.quadraticCurveTo(9,-4,16,0);IX.quadraticCurveTo(9,4,3,0);IX.closePath()},[3,-4,16,4]);IX.restore()}motif(ty,0,0,5);break}
  if(p.home){IX.save();IX.setLineDash([1.5,3]);L2([-14,12,-8,4],M.l,1.4,.8);IX.restore();IX.save();IX.strokeStyle=M.l;IX.globalAlpha=.7;IX.lineWidth=1.4;IX.setLineDash([1.5,3]);IX.beginPath();IX.moveTo(-14,12);IX.bezierCurveTo(-2,12,-6,-4,8,-8);IX.stroke();IX.restore();
   if(p.n>1){motif(ty,-9,8,3.4);motif(ty,-3,1,4.4)}else for(const[x,y,r]of[[-10,10,1.6],[-4,5,2.2]])dot(x,y,r,M.l,.7);
   if(p.n>1){motif(ty,8,-8,6.6)}else{solid(M,()=>IX.arc(6,-6,8.5,0,7),[-2,-14,14,2]);motif(ty,6,-6,5,'#fff')}break}
  if((p.n||1)>1){const P=p.n>4?[[9,-10,4.4],[12,-1,4.6],[8,9,4.4],[1,-5,3.6],[2,5,3.6]]:[[9,-9,5.6],[12,2,5.6],[5,11,5]];
   for(const[x,y]of P)L2([-13,2,x-4,y],M.l,1,.35);
   if(ty==='roche'||ty==='sol')for(const[x,y,r]of P){IX.save();IX.translate(x,y);IX.rotate(x);motif(ty,0,0,r);IX.restore()}
   else if(ty==='poison'){for(const[x,y,r]of P){IX.save();IX.translate(x,y);IX.rotate(Math.atan2(y-2,x+13));solid(M,()=>ipoly([-r*1.4,-1.4,r*1.2,0,-r*1.4,1.4]),[-r,-2,r,2]);IX.restore()}}
   else for(const[x,y,r]of P)motif(ty,x,y,r);
   break}
  /* une seule grosse boule avec sa traînée */
  {IX.save();const g=IX.createLinearGradient(-16,0,4,0);g.addColorStop(0,M.m+'00');g.addColorStop(1,M.m+'dd');IX.fillStyle=g;IX.beginPath();IX.moveTo(-16,0);IX.quadraticCurveTo(-5,-9,4,-9);IX.lineTo(4,9);IX.quadraticCurveTo(-5,9,-16,0);IX.closePath();IX.fill();IX.restore();
   for(const[x,y]of[[-9,-4],[-12,3],[-6,5]])dot(x,y,1.1,M.l,.8);
   if(p.zone){solid(M,()=>IX.arc(4,1,9,0,7),[-5,-8,13,10]);L2([4,-8,6,-13],'#6a5030',1.6);sparkle(7,-14,2.6,'#ffe58a');motif(ty,4,1,5,'rgba(255,255,255,.9)')}
   else if(p.ex){solid(M,()=>IX.arc(4,0,9,0,7),[-5,-9,13,9]);motif(ty,4,0,6)}
   else if(p.pierce){solid(M,()=>{IX.moveTo(16,0);IX.lineTo(2,-7);IX.lineTo(5,0);IX.lineTo(2,7);IX.closePath()},[2,-7,16,7]);motif(ty,-3,0,4.6)}
   else{solid(M,()=>IX.arc(4,0,9,0,7),[-5,-9,13,9]);motif(ty,4,0,5,'rgba(255,255,255,.9)')}}
  break}
 case'orbit':{IX.save();IX.rotate(-.35);IX.strokeStyle=M.k;IX.lineWidth=2.6;IX.beginPath();IX.ellipse(0,0,14,6,0,0,7);IX.stroke();IX.strokeStyle=M.l;IX.lineWidth=1.2;IX.stroke();IX.restore();
  motif(ty,0,0,6.5);const n=Math.min(p.n||2,4);for(let i=0;i<n;i++){const a=i*Math.PI*2/n+.3,x0=Math.cos(a)*14,y0=Math.sin(a)*6,x=x0*Math.cos(-.35)-y0*Math.sin(-.35),y=x0*Math.sin(-.35)+y0*Math.cos(-.35);
   if(ty==='acier')solid(M,()=>IX.arc(x,y,4.4,0,7),[x-4,y-4,x+4,y+4]);else motif(ty,x,y,n>3?3.6:4.4)}break}
 case'strike':if(p.ground){solid({l:'#d8b25a',m:'#a07a38',d:'#5e4420',k:'#22160a'},()=>ipoly([-16,4,-9,0,9,0,16,4,16,12,-16,12]),[-16,0,16,12]);
   L2([-2,1,1,5,-3,8,0,12],'#22160a',1.6);L2([1,5,6,7],'#22160a',1.2);L2([-3,8,-8,10],'#22160a',1.2);
   for(const[x,y,r,a]of[[-8,-6,3.6,.3],[7,-9,3,1.2],[0,-12,2.4,2],[11,-3,2,.8],[-12,-1,2,1.6]]){IX.save();IX.translate(x,y);IX.rotate(a);motif('roche',0,0,r);IX.restore()}
   for(const x of[-8,7])L2([x,-1,x,2],'#fff',1,.4);break}
  if(ty==='elec'){solid(M,()=>ipoly([3,-14,-5,1,0,1,-3,14,8,-3,3,-3,7,-14]),[-5,-14,8,14]);break}
  /* météore : boule de l'élément qui tombe en diagonale */
  {IX.save();const g=IX.createLinearGradient(16,-16,-2,3);g.addColorStop(0,M.m+'00');g.addColorStop(1,M.m+'ee');IX.fillStyle=g;IX.beginPath();IX.moveTo(17,-17);IX.lineTo(3,-3);IX.lineTo(-6,6);IX.lineTo(-2,-6);IX.closePath();IX.moveTo(17,-17);IX.lineTo(6,6);IX.lineTo(-6,6);IX.closePath();IX.fill();IX.restore();
   for(const[x,y]of[[10,-4],[4,-12],[13,-11]])dot(x,y,1.1,M.l,.8);
   IX.save();IX.globalAlpha=.55;IX.fillStyle=M.m;IX.beginPath();IX.ellipse(-4,13,11,2.6,0,0,7);IX.fill();IX.restore();for(const s of[-1,1])L2([-4+s*7,10,-4+s*13,6],M.l,1.3,.8);
   solid(M,()=>IX.arc(-4,3,8,0,7),[-12,-5,4,11]);motif(ty,-4,3,5,'rgba(255,255,255,.9)')}break
 case'blast':{for(const[x,y,r,a]of[[-7,-6,5,.4],[5,-9,4,1.3],[1,2,5.5,2.1]]){if(ty!=='roche'){IX.save();const g=IX.createLinearGradient(x,y-r-9,x,y);g.addColorStop(0,M.m+'00');g.addColorStop(1,M.m+'dd');IX.fillStyle=g;IX.beginPath();IX.moveTo(x-r*.8,y);IX.lineTo(x,y-r-10);IX.lineTo(x+r*.8,y);IX.closePath();IX.fill();IX.restore();motif(ty,x,y-r*.6,r*.7)}else{L2([x-2,y-r-6,x-1,y-r-2],'#fff',1,.4);L2([x+2,y-r-7,x+3,y-r-3],'#fff',1,.4)}IX.save();IX.translate(x,y);IX.rotate(a);motif('roche',0,0,r);IX.restore()}
  IX.save();IX.globalAlpha=.6;IX.fillStyle=M.m;IX.beginPath();IX.ellipse(0,12,14,3,0,0,7);IX.fill();IX.restore();for(const s of[-1,1])L2([s*6,9,s*13,5],M.l,1.4,.8);break}
 case'zone':if(ty==='vol'){for(const[y,w,x]of[[-11,14,0],[-6,11,2],[-1,8.5,1],[4,6,-1],[8.5,4,0],[12,2.4,1]]){IX.save();IX.beginPath();IX.ellipse(x,y,w,2.6,0,0,7);IX.lineWidth=4.6;IX.strokeStyle=M.k;IX.stroke();IX.lineWidth=2.6;IX.strokeStyle=M.m;IX.stroke();IX.lineWidth=1;IX.strokeStyle=M.l;IX.beginPath();IX.ellipse(x,y,w,2.6,0,Math.PI,Math.PI*2);IX.stroke();IX.restore()}break}
  solid(M,()=>{for(const[x,y,r]of[[-7,3,6.5],[0,-3,8],[8,2,6],[1,6,6.5]]){IX.moveTo(x+r,y);IX.arc(x,y,r,0,7)}},[-13,-11,14,12],{a:.92});
  IX.save();IX.strokeStyle='rgba(255,255,255,.55)';IX.lineWidth=1.2;IX.beginPath();IX.arc(0,1,4.5,0,4.6);IX.stroke();IX.restore();
  for(const[x,y,r]of[[-11,-9,3],[11,-9,2.6],[13,10,2.2]])motif(ty,x,y,r);break
 case'blink':{IX.save();IX.strokeStyle=M.l;IX.lineWidth=1.6;IX.setLineDash([1.2,3.2]);IX.lineCap='round';IX.beginPath();IX.moveTo(-12,11);IX.quadraticCurveTo(-8,-2,3,-4);IX.stroke();IX.restore();
  dot(-12,11,4.6,M.m,.3);dot(-12,11,2.6,M.l,.4);
  solid(M,()=>{const r=10,x=5,y=-5;IX.moveTo(x,y-r);IX.quadraticCurveTo(x+1.5,y-1.5,x+r,y);IX.quadraticCurveTo(x+1.5,y+1.5,x,y+r);IX.quadraticCurveTo(x-1.5,y+1.5,x-r,y);IX.quadraticCurveTo(x-1.5,y-1.5,x,y-r);IX.closePath()},[-5,-15,15,5]);
  dot(5,-5,2,'#fff');sparkle(14,6,3,'#fff',.8);sparkle(-3,-13,2.2,'#fff',.7);motif(ty,-11,-9,3.6);break}
 case'buff':
  if(p.heal){solid(M,()=>{IX.moveTo(0,13);IX.bezierCurveTo(-17,2,-12,-13,0,-5.5);IX.bezierCurveTo(12,-13,17,2,0,13);IX.closePath()},[-14,-12,14,13]);
   IX.save();IX.fillStyle='rgba(0,0,0,.25)';IX.fillRect(-1.6,-3,4.2,11);IX.fillRect(-4.6,0,10.2,4.2);IX.fillStyle='#fff';IX.fillRect(-2.1,-3.6,4.2,11);IX.fillRect(-5.1,-.6,10.2,4.2);IX.restore();
   sparkle(11,-10,2.8,'#fff',.9);motif(ty,-11,-11,3.6);break}
  if(p.shield){const sh=()=>{IX.moveTo(0,-14);IX.lineTo(11.5,-9.5);IX.quadraticCurveTo(11.5,6,0,14);IX.quadraticCurveTo(-11.5,6,-11.5,-9.5);IX.closePath()};
   if(p.spd){for(const[x,a]of[[-6,.25],[-3,.45]]){IX.save();IX.translate(x,0);IX.globalAlpha=a;IX.fillStyle=M.m;IX.beginPath();sh();IX.fill();IX.restore()}IX.translate(3,0)}
   solid(M,sh,[-11,-14,11,14]);IX.save();IX.scale(.74,.74);IX.beginPath();sh();IX.strokeStyle='rgba(255,255,255,.5)';IX.lineWidth=1.3;IX.stroke();IX.restore();
   motif(ty,0,-.5,6,'rgba(255,255,255,.92)');break}
  if(p.dmg){IX.save();IX.rotate(Math.PI/4);
    solid(M,()=>ipoly([-2.4,-11,0,-15,2.4,-11,2.4,5,-2.4,5]),[-2.4,-15,2.4,5],{l:'#ffffff',m:'#c4ccd8',d:'#6a7484',k:'#1a1e28'});L2([0,-12,0,4],'rgba(255,255,255,.7)',.7);
    solid(M,()=>{IX.roundRect(-7,4.5,14,3.4,1.4)},[-7,4,7,8]);solid({l:'#8a6a42',m:'#5a3e22',d:'#2e1e0e',k:'#140c04'},()=>IX.rect(-1.6,8,3.2,5.5),[-2,8,2,13],{gloss:false});solid(M,()=>IX.arc(0,15,2.4,0,7),[-2,13,2,17]);IX.restore();
    for(const[x,y,r]of[[10,-11,3.4],[-10,8,2.4],[12,3,2]])sparkle(x,y,r,M.l);if(p.spd)for(const y of[6,10])L2([-15,y,-9,y],'#fff',1.2,.5);motif(ty,-10,-10,4.4);break}
  if(p.rate){for(const[y,a]of[[-7,.5],[0,.78],[7,1]])solid(M,()=>ipoly([-11,y+3.5,0,y-5,11,y+3.5,11,y+8,0,y-.5,-11,y+8]),[-11,y-5,11,y+8],{a});motif(ty,11,-11,3.8);break}
  if(p.spd){solid(M,()=>{IX.moveTo(-13,9);IX.bezierCurveTo(-11,-6,3,-14,15,-12);IX.bezierCurveTo(10,-8,9,-6,12,-4.5);IX.bezierCurveTo(6,-2,4,-.5,8,2);IX.bezierCurveTo(2,4,0,5,3,8.5);IX.bezierCurveTo(-4,9,-8,10,-13,9);IX.closePath()},[-13,-13,15,10]);
   L2([-10,6,-1,-3,10,-10],M.k,.8,.5);for(const y of[11,14])L2([-15,y,-6,y],'#fff',1.2,.5);break}
 default:motif(ty,0,0,10)}}
function abIconImg(A,dim){const key=A.id+(dim?':g':'');if(ICC[key])return ICC[key];
 const cv=document.createElement('canvas');cv.width=cv.height=96;const c=cv.getContext('2d');
 if(dim){const src=abIconImg(A,false);try{c.filter='grayscale(.8) brightness(.7)'}catch(_){}c.drawImage(src,0,0);return ICC[key]=cv}
 IX=c;c.translate(48,48);c.scale(2.6,2.6);try{abShape(A)}catch(e){console.warn('icône',A.id,e)}IX=null;return ICC[key]=cv}
/* dessine l'icône centrée en (x,y) sur une largeur sz ; dim = en recharge (grisée) */
function abIcon(A,x,y,sz,dim){const im=abIconImg(A,!!dim);ctx.save();ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=4;ctx.shadowOffsetY=1;ctx.drawImage(im,x-sz/2,y-sz/2,sz,sz);ctx.restore()}
