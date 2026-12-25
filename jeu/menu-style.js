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
  case'bolt':P();ctx.moveTo(3,-10);ctx.lineTo(-6,2);ctx.lineTo(-1,2);ctx.lineTo(-3,10);ctx.lineTo(6,-2);ctx.lineTo(1,-2);ctx.closePath();ctx.fill();break;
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
/* ---------- matière : pierre usée, bords ébréchés, ferrures, fissures, mousse ---------- */
const mHash=n=>{n=Math.imul(n^61^(n>>>16),9);n^=n>>>4;n=Math.imul(n,0x27d4eb2d);n^=n>>>15;return(n>>>0)/4294967296};
const STONE=(()=>{const c=document.createElement('canvas');c.width=c.height=180;const g=c.getContext('2d'),R=mulberry(41);
 for(let i=0;i<900;i++){const x=R()*180,y=R()*180,s=R()<.85?1:2;g.fillStyle=R()<.5?`rgba(255,240,220,${.03+R()*.06})`:`rgba(0,0,0,${.12+R()*.2})`;g.fillRect(x,y,s,s)}
 for(let i=0;i<14;i++){const x=R()*180,y=R()*180,r=6+R()*16;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,R()<.5?'rgba(255,230,200,.05)':'rgba(0,0,0,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
 g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=1;for(let i=0;i<7;i++){let x=R()*180,y=R()*180;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*20;y+=R()*10;g.lineTo(x,y)}g.stroke()}
 let pat=null;return()=>pat||(pat=ctx.createPattern(c,'repeat'))})();
function roughPath(x,y,w,h,ch,seed,amp=1.2){const P=[[x+ch,y],[x+w-ch,y],[x+w,y+ch],[x+w,y+h-ch],[x+w-ch,y+h],[x+ch,y+h],[x,y+h-ch],[x,y+ch]];ctx.beginPath();let k=0;
 for(let i=0;i<8;i++){const[a,b]=P[i],[c,d]=P[(i+1)%8],L=Math.hypot(c-a,d-b)||1,n=Math.max(1,Math.round(L/13)),nx=(d-b)/L,ny=-(c-a)/L;
  for(let j=0;j<n;j++){const u=j/n,r=mHash(seed*131+k++);let o=(r-.5)*2*amp;if(r>.955&&L>40)o=-amp*3.2;const px=a+(c-a)*u+nx*o,py=b+(d-b)*u+ny*o;if(!i&&!j)ctx.moveTo(px,py);else ctx.lineTo(px,py)}}ctx.closePath()}
function bracket(x,y,sx,sy,col,len=14){ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(1,2,len,5);ctx.fillRect(1,2,5,len);
 const g=ctx.createLinearGradient(0,0,len,len);g.addColorStop(0,shade(col,.35));g.addColorStop(1,shade(col,-.3));ctx.fillStyle=g;ctx.fillRect(0,0,len,4.5);ctx.fillRect(0,0,4.5,len);
 ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(0,0,len,1);ctx.fillStyle=shade(col,-.55);ctx.beginPath();ctx.arc(2.3,2.3,1.5,0,7);ctx.fill();ctx.restore()}
function crack(x,y,w,h,seed){if(mHash(seed*7+3)<.45)return;const R=k=>mHash(seed*53+k);let cx=x+12+R(1)*(w-24),cy=y,dy=1;if(R(2)<.5){cy=y+h;dy=-1}
 ctx.save();ctx.lineCap='round';const pts=[[cx,cy]];for(let k=0;k<4;k++){cx+=(R(10+k)-.5)*14;cy+=dy*(3+R(20+k)*6);pts.push([cx,cy])}
 for(const[col,o]of[['rgba(255,255,255,.07)',1],['rgba(5,3,8,.85)',0]]){ctx.strokeStyle=col;ctx.lineWidth=o?1:1.3;ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a+o,b+o):ctx.moveTo(a+o,b+o));ctx.stroke()}
 if(R(5)>.5){const[a,b]=pts[2];ctx.strokeStyle='rgba(5,3,8,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+(R(6)-.5)*12,b+dy*6);ctx.stroke()}ctx.restore()}
function moss(x,y,w,seed,t,n0=3){if(mHash(seed*11+5)<.5)return;const R=k=>mHash(seed*29+k),n=n0+Math.floor(R(0)*3),x0=x+14+R(1)*(w*.55);ctx.save();
 for(let k=0;k<n;k++){const mx=x0+k*5+R(k+2)*4,hh=3+R(k+9)*6,sw=Math.sin(t*1.5+k+seed)*1.2;ctx.fillStyle=k%2?'#3f7048':'#5a8f4e';ctx.beginPath();ctx.moveTo(mx-2.2,y+1);ctx.quadraticCurveTo(mx+sw,y-hh-1,mx+2.2,y+1);ctx.fill()}
 ctx.fillStyle='#2f5236';ctx.beginPath();ctx.ellipse(x0+n*2.5+2,y+1,n*3+3,2.4,0,0,7);ctx.fill();ctx.restore()}
function drawPlate(x,y,w,h,on,dis,t,rad=12,seed){seed=seed??((x*7+w*3+h)|0);const ch=Math.min(9,rad*.7);ctx.save();
 roughPath(x+1,y+5,w,h,ch,seed);ctx.fillStyle='#050308';ctx.fill();
 if(on){ctx.shadowColor='rgba(242,193,78,.45)';ctx.shadowBlur=18}
 const g=ctx.createLinearGradient(0,y,0,y+h);if(dis){g.addColorStop(0,'#17121e');g.addColorStop(1,'#0f0b15')}else if(on){g.addColorStop(0,'#3f2e58');g.addColorStop(1,'#241a37')}else{g.addColorStop(0,'#2a2038');g.addColorStop(1,'#181122')}
 roughPath(x,y,w,h,ch,seed);ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;
 ctx.save();roughPath(x,y,w,h,ch,seed);ctx.clip();ctx.fillStyle=STONE();ctx.globalAlpha=dis?.6:1;ctx.translate(-(seed%90),-(seed%70));ctx.fillRect(x+(seed%90)-4,y+(seed%70)-4,w+8,h+8);ctx.restore();
 /* biseau : lumière en haut à gauche, ombre en bas à droite */
 ctx.save();roughPath(x,y,w,h,ch,seed);ctx.clip();ctx.lineWidth=3;ctx.strokeStyle='rgba(255,240,220,.07)';ctx.beginPath();ctx.moveTo(x,y+h);ctx.lineTo(x,y+1);ctx.lineTo(x+w,y+1);ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.moveTo(x+w-1,y);ctx.lineTo(x+w-1,y+h-1);ctx.lineTo(x,y+h-1);ctx.stroke();
 if(on){const p=((t*.45)%1.7)-.35,bx=x+p*w,sg=ctx.createLinearGradient(bx-50,y,bx+50,y+h);sg.addColorStop(0,'rgba(255,236,190,0)');sg.addColorStop(.5,'rgba(255,236,190,.15)');sg.addColorStop(1,'rgba(255,236,190,0)');ctx.fillStyle=sg;ctx.fillRect(x,y,w,h)}
 ctx.restore();
 if(!dis)crack(x,y,w,h,seed);
 if(on){const bg=ctx.createLinearGradient(x,y,x+w,y+h);bg.addColorStop(0,'#ffe08a');bg.addColorStop(.5,'#f2c14e');bg.addColorStop(1,'#c98a2b');ctx.strokeStyle=bg;ctx.lineWidth=2.4}else{ctx.strokeStyle=dis?'#221a2e':'#43355c';ctx.lineWidth=1.8}
 roughPath(x,y,w,h,ch,seed);ctx.stroke();
 const bc=on?'#e0b04e':dis?'#3a2e3a':'#8a6a42';bracket(x-1,y-1,1,1,bc);bracket(x+w+1,y-1,-1,1,bc);bracket(x-1,y+h+1,1,-1,bc);bracket(x+w+1,y+h+1,-1,-1,bc);
 if(!dis)moss(x,y+h,w,seed,t);
 ctx.restore()}
function plateSparkles(x,y,w,h,t){ctx.save();ctx.fillStyle='#ffe9a8';for(let k=0;k<6;k++){const ph=(t*.6+k/6)%1,sx=x+30+((k*0.618)%1)*(w-60)+Math.sin(t*2+k)*6,sy=y+h-6-ph*(h+18);ctx.globalAlpha=Math.sin(ph*Math.PI)*.8;msStar(sx,sy,2.2+((k*3)%3)*.6,ph*3)}ctx.restore()}
/* ---------- liste de menu ---------- */
function drawList(mode){const it=MENUS[mode](),now=performance.now(),t=now/1000;msTrack(mode);
 let sel=G.msel||0;it.forEach((o,i)=>{const c=LI(i,mode);if(inR(mouse,c)&&!o.dis&&mouse.moved)G.msel=i});sel=G.msel||0;
 if(sel!==MS.lastSel){if(MS.lastSel>=0&&mode==='home'){MS.hop={i:MS.hopN++%3,at:now}}MS.lastSel=sel}
 const cs=LI(sel,mode),ty=cs.y+cs.h/2;MS.curY=MS.curY==null?ty:MS.curY+(ty-MS.curY)*.28;
 it.forEach((o,i)=>{const c=LI(i,mode),on=sel===i&&!o.dis,a=msEase((now-MS.t0-i*55)/280);if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;ctx.translate(0,(1-a)*22);const lift=on?-2:0,y=c.y+lift,small=c.h<55;
  drawPlate(c.x,y,c.w,c.h,on,o.dis,t,12,i*97+mode.length*13);if(on)plateSparkles(c.x,y,c.w,c.h,t);
  /* icône dans son alvéole */
  const ix=c.x+32,iy=y+c.h/2,ik=iconFor(o.t);ctx.fillStyle='#0d0912';ctx.beginPath();ctx.arc(ix,iy,small?16:18,0,7);ctx.fill();ctx.strokeStyle=on?'#f2c14e':'#3a2e52';ctx.lineWidth=1.5;ctx.stroke();
  if(on){const gl=ctx.createRadialGradient(ix,iy,2,ix,iy,20);gl.addColorStop(0,'rgba(242,193,78,.35)');gl.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(ix,iy,20,0,7);ctx.fill()}
  drawIcon(ik,ix,iy+(on?-Math.abs(Math.sin(t*4))*2:0),o.dis?'#3d3350':on?'#ffd36b':'#a99bc0',on?t:0);
  /* texte */
  ctx.textAlign='center';const tx0=o.bar!=null?SCX-28:SCX+12;ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=4;ctx.fillStyle=o.dis?'#5a5068':on?'#ffd36b':'#efe9f7';{let fs=small?20:22;const mw=c.w-(o.bar!=null?190:110);ctx.font=F(fs,700);while(ctx.measureText(o.t).width>mw&&fs>14){fs--;ctx.font=F(fs,700)}}ctx.fillText(o.t,tx0,y+(o.sub?(small?25:27):(small?33:37)));
  if(o.sub){ctx.font=F(13);ctx.fillStyle=o.dis?'#4d4460':on?'#e2d3b0':'#a99bc0';ctx.fillText(o.sub,tx0,y+(small?42:46))}ctx.shadowBlur=0;
  if(o.bar!=null){const bx=c.x+c.w-78,by=y+c.h/2-4;ctx.fillStyle='#0c0812';rr(bx,by,60,8,4);ctx.fill();const bg=ctx.createLinearGradient(bx,0,bx+60,0);bg.addColorStop(0,on?'#c98a2b':'#5aa7d0');bg.addColorStop(1,on?'#ffe08a':'#9be7ff');ctx.fillStyle=bg;rr(bx,by,Math.max(4,60*o.bar),8,4);ctx.fill();
   if(on){ctx.fillStyle='#f2c14e';ctx.font=F(11,700);ctx.fillText('◀',bx-9,by+8);ctx.fillText('▶',bx+69,by+8)}}
  ctx.restore()});
 /* ball-curseur qui glisse */
 const ca=msEase((now-MS.t0)/300);if(ca>0&&!(it[sel]&&it[sel].dis)){ctx.save();ctx.globalAlpha=ca;const bx=cs.x-24+Math.sin(t*5)*3;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(bx,MS.curY+12,8,3,0,0,7);ctx.fill();drawBall(bx,MS.curY-1,10,'basic',Math.sin(t*5)*.35);ctx.restore()}}
/* ---------- bandeau de titre ---------- */
function menuTitle(txt,y,size=36,sub){ctx.save();ctx.font=F(size,700);const tw=ctx.measureText(txt).width,w=tw+150,h=size+24,x=SCX-w/2,yy=y-size*.78-12;
 const g=ctx.createLinearGradient(0,yy,0,yy+h);g.addColorStop(0,'rgba(40,28,58,.92)');g.addColorStop(1,'rgba(22,15,33,.92)');ctx.fillStyle=g;
 ctx.beginPath();ctx.moveTo(x-18,yy+h/2);ctx.lineTo(x,yy);ctx.lineTo(x+w,yy);ctx.lineTo(x+w+18,yy+h/2);ctx.lineTo(x+w,yy+h);ctx.lineTo(x,yy+h);ctx.closePath();ctx.fill();ctx.save();ctx.clip();ctx.fillStyle=STONE();ctx.fillRect(x-20,yy,w+40,h);ctx.restore();
 ctx.strokeStyle='#c98a2b';ctx.lineWidth=1.5;ctx.stroke();ctx.strokeStyle='rgba(242,193,78,.35)';ctx.beginPath();ctx.moveTo(x+6,yy+5);ctx.lineTo(x+w-6,yy+5);ctx.moveTo(x+6,yy+h-5);ctx.lineTo(x+w-6,yy+h-5);ctx.stroke();
 const t=performance.now()/1000;drawBall(x+22,yy+h/2,9,'basic',Math.sin(t*2)*.3);drawBall(x+w-22,yy+h/2,9,'basic',-Math.sin(t*2)*.3);
 const tg=ctx.createLinearGradient(0,y-size*.8,0,y);tg.addColorStop(0,'#ffe9a8');tg.addColorStop(1,'#e9a93a');ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#1a0f08';ctx.strokeText(txt,SCX,y);ctx.fillStyle=tg;ctx.fillText(txt,SCX,y);
 if(sub){ctx.font=F(15);ctx.fillStyle='#c9bddb';ctx.fillText(sub,SCX,yy+h+24)}ctx.restore()}
/* ---------- touches dessinées en bas d'écran ---------- */
function keyHints(y,L){ctx.save();ctx.font=F(12,700);const parts=L.map(([k,l])=>{ctx.font=F(12,700);const kw=Math.max(24,ctx.measureText(k).width+14);ctx.font=F(13);return{k,l,kw,lw:ctx.measureText(l).width}});
 const tot=parts.reduce((s,p)=>s+p.kw+6+p.lw,0)+(parts.length-1)*22;let x=SCX-tot/2;
 for(const p of parts){ctx.fillStyle='#0a070f';rr(x,y-14,p.kw,22,5);ctx.fill();ctx.fillStyle='#2a2138';rr(x,y-16,p.kw,21,5);ctx.fill();ctx.strokeStyle='#4a3d62';ctx.lineWidth=1;rr(x,y-16,p.kw,21,5);ctx.stroke();
  ctx.fillStyle='#e8def5';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText(p.k,x+p.kw/2,y-1);ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=F(13);ctx.fillText(p.l,x+p.kw+6,y-1);x+=p.kw+6+p.lw+22}ctx.restore()}
/* ---------- cadre de panneau (pause, options en jeu) ---------- */
function menuPanel(x,y,w,h){const seed=(x*3+h)|0,t=performance.now()/1000;ctx.save();roughPath(x+2,y+7,w,h,16,seed,1.8);ctx.fillStyle='#050308';ctx.fill();
 const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#211830');g.addColorStop(1,'#120d1a');roughPath(x,y,w,h,16,seed,1.8);ctx.fillStyle=g;ctx.fill();
 ctx.save();roughPath(x,y,w,h,16,seed,1.8);ctx.clip();ctx.fillStyle=STONE();ctx.fillRect(x,y,w,h);
 const tg=ctx.createRadialGradient(x+w/2,y+h*.35,20,x+w/2,y+h*.35,w*.75);tg.addColorStop(0,`rgba(255,170,60,${.05+.015*Math.sin(t*9)})`);tg.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=tg;ctx.fillRect(x,y,w,h);ctx.restore();
 ctx.strokeStyle='#43355c';ctx.lineWidth=2.2;roughPath(x,y,w,h,16,seed,1.8);ctx.stroke();ctx.strokeStyle='rgba(201,138,43,.35)';ctx.lineWidth=1;roughPath(x+9,y+9,w-18,h-18,11,seed+5,.8);ctx.stroke();
 crack(x,y,w*.5,h,seed+1);crack(x+w*.5,y,w*.5,h,seed+2);
 for(const[a,b,sx,sy]of[[x-2,y-2,1,1],[x+w+2,y-2,-1,1],[x-2,y+h+2,1,-1],[x+w+2,y+h+2,-1,-1]])bracket(a,b,sx,sy,'#8a6a42',24);
 /* lierre qui pend du coin haut gauche, mousse en bas */
 ctx.save();for(let v=0;v<2;v++){const vx=x+30+v*26,len=48+v*30;ctx.strokeStyle='#2f5236';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(vx,y);for(let k=0;k<=len;k+=6)ctx.lineTo(vx+Math.sin(k*.15+t*1.2+v)*3,y+k);ctx.stroke();
  for(let k=8;k<=len;k+=11){const lx=vx+Math.sin(k*.15+t*1.2+v)*3,s=k/11%2?1:-1;ctx.fillStyle=k%22?'#4e8550':'#3b6a45';ctx.beginPath();ctx.ellipse(lx+s*4,y+k,4,2.4,s*.6,0,7);ctx.fill()}}ctx.restore();
 moss(x+w*.55,y+h,w*.4,seed+3,t,5);ctx.restore()}
/* saut des créatures de l'accueil quand le choix change */
function homeHop(k){if(MS.hop.i!==k)return 0;const p=(performance.now()-MS.hop.at)/460;return p<0||p>1?0:-Math.sin(p*Math.PI)*22}
