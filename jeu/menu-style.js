/* Capture Donjon — jeu/menu-style.js */
/* ================= habillage vivant des menus =================
   Mêmes menus, même disposition ; ce fichier remplace seulement leur dessin :
   plaques à rivets avec relief, icône par entrée, ball-curseur qui glisse d'un choix à l'autre,
   reflet doré et étincelles sur le choix, entrée en cascade, bandeaux de titre, touches dessinées,
   et les créatures de l'accueil qui sautent quand on change de choix. */
const MS={key:'',t0:0,curY:null,lastSel:-1,hop:{i:-1,at:0},hopN:0};
const msEase=p=>1-Math.pow(1-Math.max(0,Math.min(1,p)),3);
function msTrack(k){if(MS.key!==k){MS.key=k;MS.t0=performance.now();MS.curY=null;MS.lastSel=-1}}
/* ---------- icônes (dessinées, ~22 px) ---------- */
const MICON=[['Jouer','ball'],['Reprendre','play'],['Continuer','play'],['Nouvelle partie','egg'],['Règles','book'],['Options','gear'],['Quitter','door'],['Bestiaire','paw'],['Encyclopédie','scroll'],['Succès','trophy'],['Retour','back'],['Menu principal','home'],['Volume général','speaker'],['Musique','note'],['Effets sonores','burst'],["Sons d'interface",'bell'],['Tremblements','wave'],['Sauvegardes','chest']];
const iconFor=t=>{for(const[p,k]of MICON)if(t.startsWith(p))return k;return'ball'};
function drawIcon(k,x,y,col,t){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.lineCap='round';ctx.lineJoin='round';const P=()=>ctx.beginPath();
 switch(k){
  case'ball':ctx.restore();drawBall(x,y,10,'basic',Math.sin(t*3)*.25);return;
  case'play':P();ctx.moveTo(-6,-9);ctx.lineTo(9,0);ctx.lineTo(-6,9);ctx.closePath();ctx.fill();break;
  case'egg':P();ctx.ellipse(0,1,8,10.5,0,0,7);ctx.fill();ctx.fillStyle='#14101c';P();ctx.arc(-3,-2,1.8,0,7);ctx.arc(3,4,1.4,0,7);ctx.fill();ctx.fillStyle=col;msStar(10,-9,3.2+Math.sin(t*5),0);break;
  case'book':ctx.fillRect(-9,-8,8,16);ctx.fillRect(1,-8,8,16);ctx.fillStyle='#14101c';ctx.fillRect(-1,-8,2,16);ctx.fillRect(-7,-4,4,1.5);ctx.fillRect(-7,0,4,1.5);ctx.fillRect(3,-4,4,1.5);ctx.fillRect(3,0,4,1.5);break;
  case'gear':ctx.rotate(t*.8);for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.fillRect(-2.2,-11,4.4,5)}P();ctx.arc(0,0,7.5,0,7);ctx.fill();ctx.fillStyle='#14101c';P();ctx.arc(0,0,3,0,7);ctx.fill();break;
  case'door':P();ctx.moveTo(-7,10);ctx.lineTo(-7,-3);ctx.arc(0,-3,7,Math.PI,0);ctx.lineTo(7,10);ctx.closePath();ctx.fill();ctx.fillStyle='#14101c';P();ctx.arc(3.5,2,1.6,0,7);ctx.fill();ctx.fillRect(-10,9.5,20,2);break;
  case'paw':P();ctx.ellipse(0,4,6,5,0,0,7);ctx.fill();for(const[a,b]of[[-6,-4],[0,-7],[6,-4]]){P();ctx.ellipse(a,b,2.6,3.2,0,0,7);ctx.fill()}break;
  case'scroll':ctx.fillRect(-6,-8,12,16);P();ctx.arc(-6,-8,3,0,7);ctx.arc(6,8,3,0,7);ctx.fill();ctx.fillStyle='#14101c';for(const yy of[-4,0,4])ctx.fillRect(-3,yy-.7,7,1.4);break;
  case'trophy':P();ctx.moveTo(-7,-9);ctx.lineTo(7,-9);ctx.quadraticCurveTo(7,3,0,4);ctx.quadraticCurveTo(-7,3,-7,-9);ctx.fill();ctx.fillRect(-1.5,3,3,4);ctx.fillRect(-5,7,10,3);ctx.lineWidth=1.8;P();ctx.arc(-8,-5,3,Math.PI*.5,Math.PI*1.5);ctx.stroke();P();ctx.arc(8,-5,3,-Math.PI*.5,Math.PI*.5);ctx.stroke();break;
  case'back':ctx.lineWidth=2.6;P();ctx.arc(1,1,7,-Math.PI*.9,Math.PI*.6);ctx.stroke();P();ctx.moveTo(-10,-5);ctx.lineTo(-6,-1);ctx.lineTo(-2,-6);ctx.stroke();break;
  case'home':P();ctx.moveTo(-10,0);ctx.lineTo(0,-9);ctx.lineTo(10,0);ctx.closePath();ctx.fill();ctx.fillRect(-7,0,14,9);ctx.fillStyle='#14101c';ctx.fillRect(-2,3,4,6);break;
  case'speaker':ctx.fillRect(-9,-3.5,5,7);P();ctx.moveTo(-4,-3.5);ctx.lineTo(2,-8);ctx.lineTo(2,8);ctx.lineTo(-4,3.5);ctx.fill();P();ctx.arc(3,0,5,-.8,.8);ctx.stroke();P();ctx.arc(3,0,9,-.8,.8);ctx.stroke();break;
  case'note':P();ctx.ellipse(-3,6,4,3,-.4,0,7);ctx.fill();ctx.fillRect(0,-9,2,15);P();ctx.moveTo(2,-9);ctx.quadraticCurveTo(9,-6,7,0);ctx.stroke();break;
  case'burst':ctx.rotate(t*1.5);msStar(0,0,10,0);break;
  case'bell':P();ctx.moveTo(-8,5);ctx.quadraticCurveTo(-7,-9,0,-9);ctx.quadraticCurveTo(7,-9,8,5);ctx.closePath();ctx.fill();P();ctx.arc(0,7,2.4,0,7);ctx.fill();break;
  case'wave':ctx.lineWidth=2.4;ctx.translate(Math.sin(t*30)*.8,0);P();ctx.moveTo(-10,0);for(let k=1;k<=5;k++)ctx.lineTo(-10+k*4,k%2?-5:5);ctx.stroke();break;
  case'chest':ctx.fillRect(-9,-2,18,10);P();ctx.moveTo(-9,-2);ctx.quadraticCurveTo(-9,-9,0,-9);ctx.quadraticCurveTo(9,-9,9,-2);ctx.fill();ctx.fillStyle='#14101c';ctx.fillRect(-9,-2.5,18,1.6);ctx.fillRect(-1.6,-2,3.2,4)}
 ctx.restore()}
function msStar(x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr2=i%2?r*.38:r;ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}ctx.closePath();ctx.fill();ctx.restore()}
/* ---------- plaque (bouton, carte) ---------- */
function drawPlate(x,y,w,h,on,dis,t,rad=12){ctx.save();
 ctx.fillStyle='#07050b';rr(x,y+4,w,h,rad);ctx.fill();
 if(on){ctx.shadowColor='rgba(242,193,78,.45)';ctx.shadowBlur=18}
 const g=ctx.createLinearGradient(0,y,0,y+h);if(dis){g.addColorStop(0,'#15101c');g.addColorStop(1,'#0f0b15')}else if(on){g.addColorStop(0,'#3d2c57');g.addColorStop(1,'#231936')}else{g.addColorStop(0,'#251c35');g.addColorStop(1,'#171021')}
 ctx.fillStyle=g;rr(x,y,w,h,rad);ctx.fill();ctx.shadowBlur=0;
 ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+rad,y+1.5);ctx.lineTo(x+w-rad,y+1.5);ctx.stroke();
 if(on){ctx.save();rr(x,y,w,h,rad);ctx.clip();const p=((t*.45)%1.7)-.35,bx=x+p*w,sg=ctx.createLinearGradient(bx-50,y,bx+50,y+h);sg.addColorStop(0,'rgba(255,236,190,0)');sg.addColorStop(.5,'rgba(255,236,190,.16)');sg.addColorStop(1,'rgba(255,236,190,0)');ctx.fillStyle=sg;ctx.fillRect(x,y,w,h);ctx.restore()}
 if(on){const bg=ctx.createLinearGradient(x,y,x+w,y+h);bg.addColorStop(0,'#ffe08a');bg.addColorStop(.5,'#f2c14e');bg.addColorStop(1,'#c98a2b');ctx.strokeStyle=bg;ctx.lineWidth=2.5}else{ctx.strokeStyle=dis?'#221a2e':'#3a2e52';ctx.lineWidth=2}
 rr(x,y,w,h,rad);ctx.stroke();
 ctx.fillStyle=on?'#f2c14e':dis?'#241c30':'#4a3d62';for(const[a,b]of[[x+9,y+9],[x+w-9,y+9],[x+9,y+h-9],[x+w-9,y+h-9]]){ctx.beginPath();ctx.arc(a,b,2,0,7);ctx.fill()}
 ctx.restore()}
function plateSparkles(x,y,w,h,t){ctx.save();ctx.fillStyle='#ffe9a8';for(let k=0;k<6;k++){const ph=(t*.6+k/6)%1,sx=x+30+((k*0.618)%1)*(w-60)+Math.sin(t*2+k)*6,sy=y+h-6-ph*(h+18);ctx.globalAlpha=Math.sin(ph*Math.PI)*.8;msStar(sx,sy,2.2+((k*3)%3)*.6,ph*3)}ctx.restore()}
/* ---------- liste de menu ---------- */
function drawList(mode){const it=MENUS[mode](),now=performance.now(),t=now/1000;msTrack(mode);
 let sel=G.msel||0;it.forEach((o,i)=>{const c=LI(i,mode);if(inR(mouse,c)&&!o.dis&&mouse.moved)G.msel=i});sel=G.msel||0;
 if(sel!==MS.lastSel){if(MS.lastSel>=0&&mode==='home'){MS.hop={i:MS.hopN++%3,at:now}}MS.lastSel=sel}
 const cs=LI(sel,mode),ty=cs.y+cs.h/2;MS.curY=MS.curY==null?ty:MS.curY+(ty-MS.curY)*.28;
 it.forEach((o,i)=>{const c=LI(i,mode),on=sel===i&&!o.dis,a=msEase((now-MS.t0-i*55)/280);if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;ctx.translate(0,(1-a)*22);const lift=on?-2:0,y=c.y+lift,small=c.h<55;
  drawPlate(c.x,y,c.w,c.h,on,o.dis,t);if(on)plateSparkles(c.x,y,c.w,c.h,t);
  /* icône dans son alvéole */
  const ix=c.x+32,iy=y+c.h/2,ik=iconFor(o.t);ctx.fillStyle='#0d0912';ctx.beginPath();ctx.arc(ix,iy,small?16:18,0,7);ctx.fill();ctx.strokeStyle=on?'#f2c14e':'#3a2e52';ctx.lineWidth=1.5;ctx.stroke();
  if(on){const gl=ctx.createRadialGradient(ix,iy,2,ix,iy,20);gl.addColorStop(0,'rgba(242,193,78,.35)');gl.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(ix,iy,20,0,7);ctx.fill()}
  drawIcon(ik,ix,iy+(on?-Math.abs(Math.sin(t*4))*2:0),o.dis?'#3d3350':on?'#ffd36b':'#a99bc0',on?t:0);
  /* texte */
  ctx.textAlign='center';const tx0=o.bar!=null?CX-28:CX+12;ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=4;ctx.fillStyle=o.dis?'#5a5068':on?'#ffd36b':'#efe9f7';{let fs=small?20:22;const mw=c.w-(o.bar!=null?190:110);ctx.font=F(fs,700);while(ctx.measureText(o.t).width>mw&&fs>14){fs--;ctx.font=F(fs,700)}}ctx.fillText(o.t,tx0,y+(o.sub?(small?25:27):(small?33:37)));
  if(o.sub){ctx.font=F(13);ctx.fillStyle=o.dis?'#4d4460':on?'#e2d3b0':'#a99bc0';ctx.fillText(o.sub,tx0,y+(small?42:46))}ctx.shadowBlur=0;
  if(o.bar!=null){const bx=c.x+c.w-78,by=y+c.h/2-4;ctx.fillStyle='#0c0812';rr(bx,by,60,8,4);ctx.fill();const bg=ctx.createLinearGradient(bx,0,bx+60,0);bg.addColorStop(0,on?'#c98a2b':'#5aa7d0');bg.addColorStop(1,on?'#ffe08a':'#9be7ff');ctx.fillStyle=bg;rr(bx,by,Math.max(4,60*o.bar),8,4);ctx.fill();
   if(on){ctx.fillStyle='#f2c14e';ctx.font=F(11,700);ctx.fillText('◀',bx-9,by+8);ctx.fillText('▶',bx+69,by+8)}}
  ctx.restore()});
 /* ball-curseur qui glisse */
 const ca=msEase((now-MS.t0)/300);if(ca>0&&!(it[sel]&&it[sel].dis)){ctx.save();ctx.globalAlpha=ca;const bx=cs.x-24+Math.sin(t*5)*3;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(bx,MS.curY+12,8,3,0,0,7);ctx.fill();drawBall(bx,MS.curY-1,10,'basic',Math.sin(t*5)*.35);ctx.restore()}}
/* ---------- bandeau de titre ---------- */
function menuTitle(txt,y,size=36,sub){ctx.save();ctx.font=F(size,700);const tw=ctx.measureText(txt).width,w=tw+150,h=size+24,x=CX-w/2,yy=y-size*.78-12;
 const g=ctx.createLinearGradient(0,yy,0,yy+h);g.addColorStop(0,'rgba(40,28,58,.92)');g.addColorStop(1,'rgba(22,15,33,.92)');ctx.fillStyle=g;
 ctx.beginPath();ctx.moveTo(x-18,yy+h/2);ctx.lineTo(x,yy);ctx.lineTo(x+w,yy);ctx.lineTo(x+w+18,yy+h/2);ctx.lineTo(x+w,yy+h);ctx.lineTo(x,yy+h);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#c98a2b';ctx.lineWidth=1.5;ctx.stroke();ctx.strokeStyle='rgba(242,193,78,.35)';ctx.beginPath();ctx.moveTo(x+6,yy+5);ctx.lineTo(x+w-6,yy+5);ctx.moveTo(x+6,yy+h-5);ctx.lineTo(x+w-6,yy+h-5);ctx.stroke();
 const t=performance.now()/1000;drawBall(x+22,yy+h/2,9,'basic',Math.sin(t*2)*.3);drawBall(x+w-22,yy+h/2,9,'basic',-Math.sin(t*2)*.3);
 const tg=ctx.createLinearGradient(0,y-size*.8,0,y);tg.addColorStop(0,'#ffe9a8');tg.addColorStop(1,'#e9a93a');ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#1a0f08';ctx.strokeText(txt,CX,y);ctx.fillStyle=tg;ctx.fillText(txt,CX,y);
 if(sub){ctx.font=F(15);ctx.fillStyle='#c9bddb';ctx.fillText(sub,CX,yy+h+24)}ctx.restore()}
/* ---------- touches dessinées en bas d'écran ---------- */
function keyHints(y,L){ctx.save();ctx.font=F(12,700);const parts=L.map(([k,l])=>{ctx.font=F(12,700);const kw=Math.max(24,ctx.measureText(k).width+14);ctx.font=F(13);return{k,l,kw,lw:ctx.measureText(l).width}});
 const tot=parts.reduce((s,p)=>s+p.kw+6+p.lw,0)+(parts.length-1)*22;let x=CX-tot/2;
 for(const p of parts){ctx.fillStyle='#0a070f';rr(x,y-14,p.kw,22,5);ctx.fill();ctx.fillStyle='#2a2138';rr(x,y-16,p.kw,21,5);ctx.fill();ctx.strokeStyle='#4a3d62';ctx.lineWidth=1;rr(x,y-16,p.kw,21,5);ctx.stroke();
  ctx.fillStyle='#e8def5';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(p.k,x+p.kw/2,y-1);ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=F(13);ctx.fillText(p.l,x+p.kw+6,y-1);x+=p.kw+6+p.lw+22}ctx.restore()}
/* ---------- cadre de panneau (pause, options en jeu) ---------- */
function menuPanel(x,y,w,h){ctx.save();ctx.fillStyle='#07050b';rr(x,y+6,w,h,20);ctx.fill();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#1d1529');g.addColorStop(1,'#120d1a');ctx.fillStyle=g;rr(x,y,w,h,20);ctx.fill();
 ctx.strokeStyle='#3a2e52';ctx.lineWidth=2;rr(x,y,w,h,20);ctx.stroke();ctx.strokeStyle='rgba(201,138,43,.4)';ctx.lineWidth=1;rr(x+7,y+7,w-14,h-14,15);ctx.stroke();
 ctx.fillStyle='#c98a2b';for(const[a,b]of[[x+16,y+16],[x+w-16,y+16],[x+16,y+h-16],[x+w-16,y+h-16]]){ctx.beginPath();ctx.arc(a,b,3,0,7);ctx.fill()}ctx.restore()}
/* saut des créatures de l'accueil quand le choix change */
function homeHop(k){if(MS.hop.i!==k)return 0;const p=(performance.now()-MS.hop.at)/460;return p<0||p>1?0:-Math.sin(p*Math.PI)*22}
