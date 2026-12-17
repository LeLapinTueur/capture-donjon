/* Capture Donjon — jeu/ambiance.js */
/* ================= sol et ambiance des salles : la descente =================
   Plus on descend, plus c'est sombre et inquiétant :
   - couche 1-2 : lumière du jour qui tombe par des fissures du plafond (rais de lumière, poussière dorée), torches chaudes ;
   - couches moyennes : moins de torches, l'obscurité gagne, champignons et cristaux font leur propre lumière ;
   - couches profondes : noir épais, seule la lueur autour de ta créature, braises, yeux qui s'allument dans les coins.
   Le sol est un dallage de roche en pixel art (cellules irrégulières, fissures, cailloux, décor du biome),
   calculé une fois par salle. L'éclairage est une couche d'ombre percée par les sources de lumière. */
const FLOORPX=2,floorCache=new Map();
const depthOf=()=>{const f=G.floor||1;return f>=9?1:Math.min(1,(f-1)/7)};
const hexA=(h)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixC=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
/* ---------- sol pixel art ---------- */
/* essai : sol en pixels de 3 px sur la première couche (2 px ailleurs) */
const floorPx=()=>(G.floor||1)===1?3:FLOORPX;
function floorLayer(r){const FP=floorPx(),FLW=(IX1-IX0)/FP,FLH=(IY1-IY0)/FP,key=G.floor+':'+r.gx+','+r.gy+':'+COLS+'x'+ROWS+':'+FP;let c=floorCache.get(key);if(c)return c;if(floorCache.size>40)floorCache.clear();
 const b=biomeOf(G.floor||1),BI=BIOMES[b],R=mulberry((r.gx*73856+r.gy*19349+(G.floor||1)*83492)|0),dk=depthOf();
 c=document.createElement('canvas');c.width=FLW;c.height=FLH;const g=c.getContext('2d'),im=g.createImageData(FLW,FLH),D=im.data;
 let base=hexA(BI.floor);base=mixC(base,[88,78,92],.35*(1-dk));if(b==='grotte'&&(G.floor||1)<=2)base=mixC(base,[96,84,80],.25);
 /* cellules de roche (Voronoï sur grille irrégulière) */
 const CS=Math.round((b==='base'?24:18)*2/FP),gw=Math.ceil(FLW/CS)+1,gh=Math.ceil(FLH/CS)+1,seeds=[];
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)seeds.push([(i+(b==='base'?.5:.2+R()*.6))*CS,(j+(b==='base'?.5:.2+R()*.6))*CS,(R()-.5)*.16]);
 for(let y=0;y<FLH;y++)for(let x=0;x<FLW;x++){const ci=Math.floor(x/CS),cj=Math.floor(y/CS);let d1=1e9,d2=1e9,v=0;
  if(b==='base'){const ex=x%CS,ey=y%CS;d1=0;d2=Math.min(ex,ey,CS-ex,CS-ey);v=seeds[(cj)*gw+ci][2]*.5}
  else for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const s=seeds[(cj+dj)*gw+(ci+di)];if(!s)continue;const dd=Math.hypot(x-s[0],y-s[1]);if(dd<d1){d2=d1;d1=dd;v=s[2]}else if(dd<d2)d2=dd}
  const edge=b==='base'?d2<1:d2-d1<1.3,n=(R()-.5)*.07;let k=1+v+n;if(edge)k=.62;else if(b!=='base'&&d2-d1<2.4)k*=1.1;
  const p=(y*FLW+x)*4;D[p]=Math.min(255,base[0]*k);D[p+1]=Math.min(255,base[1]*k);D[p+2]=Math.min(255,base[2]*k);D[p+3]=255}
 g.putImageData(im,0,0);
 const px=(x,y,col,w=1,h=1)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const blob=(x,y,rx,ry,col)=>{g.fillStyle=col;for(let yy=-ry;yy<=ry;yy++)for(let xx=-rx;xx<=rx;xx++)if((xx/rx)**2+(yy/ry)**2<=1&&((xx+yy)&1||(xx/rx)**2+(yy/ry)**2<.55))g.fillRect(Math.round(x+xx),Math.round(y+yy),1,1)};
 /* fissures */
 for(let k=0;k<(b==='base'?2:7);k++){let x=R()*FLW,y=R()*FLH;const col=b==='volcan'?'#ff6a2a':'rgba(0,0,0,.45)';for(let s=0;s<6+R()*8;s++){const nx=x+(R()-.5)*8,ny=y+(R()-.3)*6;g.strokeStyle=col;g.lineWidth=1;g.beginPath();g.moveTo(Math.round(x)+.5,Math.round(y)+.5);g.lineTo(Math.round(nx)+.5,Math.round(ny)+.5);g.stroke();x=nx;y=ny}}
 /* cailloux */
 for(let k=0;k<26;k++){const x=R()*FLW,y=R()*FLH,s=R()<.7?1:2,sh=hexA(BI.rock[2]);px(x+1,y+1,'rgba(0,0,0,.35)',s+1,s);px(x,y,`rgb(${sh.map(v=>v*.8|0)})`,s+1,s);px(x,y,'rgba(255,255,255,.18)',1,1)}
 /* décor selon le biome et la profondeur */
 if(b==='grotte'){
  if((G.floor||1)<=2)for(let k=0;k<5;k++){const x=R()*FLW,y=R()*FLH;for(let i=0;i<6;i++)px(x+i*1.5-(R()*2),y-R()*3,R()<.5?'#5a9a4a':'#7ac05a',1,2);if(R()<.6){px(x+3,y-4,'#ffd84a');px(x+2,y-4,'#fff4b0')}}
  for(let k=0;k<2;k++){const x=R()*FLW,y=R()*FLH;blob(x,y,6+R()*5,2+R()*2,'rgba(90,110,150,.45)');px(x-2,y-1,'rgba(200,220,255,.45)',3,1)}
  for(let k=0;k<4;k++){const x=R()*FLW,y=R()*FLH;px(x,y,'#e8dcc0',3,1);px(x+1,y-1,'#e8dcc0');px(x+1,y+1,'#c8b8a0')}}
 else if(b==='mousse'){for(let k=0;k<9;k++)blob(R()*FLW,R()*FLH,5+R()*8,3+R()*4,R()<.5?'rgba(70,130,60,.55)':'rgba(100,160,70,.45)');
  for(let k=0;k<3;k++){const x=R()*FLW,y=R()*FLH;blob(x,y,7+R()*5,2+R()*2,'rgba(40,80,70,.6)');px(x-3,y-1,'rgba(160,230,200,.4)',4,1)}
  for(let k=0;k<7;k++){const x=R()*FLW,y=R()*FLH;px(x,y,'#e8dcc0',1,2);px(x-1,y-1,R()<.5?'#c86ad8':'#7af0c8',3,1)}}
 else if(b==='cristal'){for(let k=0;k<6;k++){let x=R()*FLW,y=R()*FLH;for(let s=0;s<10;s++){px(x,y,'rgba(140,200,255,.35)');x+=(R()-.5)*3;y+=(R()-.5)*3}}
  for(let k=0;k<5;k++){const x=R()*FLW,y=R()*FLH;px(x,y-3,'#8fd3ff',1,4);px(x+1,y-1,'#cfeaff',1,2);px(x-1,y-1,'#4a8ad8',1,2)}}
 else if(b==='volcan'){for(let k=0;k<8;k++)blob(R()*FLW,R()*FLH,4+R()*6,2+R()*3,'rgba(30,20,20,.5)');for(let k=0;k<5;k++){const x=R()*FLW,y=R()*FLH;px(x,y,'#d8c8b0',3,1);px(x+3,y-1,'#d8c8b0',1,1)}}
 else{for(let k=0;k<5;k++){const x=Math.floor(R()*FLW/CS)*CS,y=Math.floor(R()*FLH/CS)*CS;px(x+2,y+2,'rgba(255,255,255,.12)');px(x+CS-3,y+2,'rgba(255,255,255,.12)');px(x+2,y+CS-3,'rgba(255,255,255,.12)');px(x+CS-3,y+CS-3,'rgba(255,255,255,.12)')}
  for(let k=0;k<3;k++)blob(R()*FLW,R()*FLH,4+R()*4,2,'rgba(90,60,30,.35)')}
 floorCache.set(key,c);return c}
function drawFloorTex(r){const c=floorLayer(r);ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(c,IX0,IY0,IX1-IX0,IY1-IY0);ctx.restore()}
/* ---------- torches murales ---------- */
function torchSpots(){const f=G.floor||1,b=biomeOf(f),n=f>=9?2:b==='base'?2:f<=2?6:f<=4?4:f<=6?3:2;
 const all=[[IX0+150,IY0-WT*.55,0],[IX1-150,IY0-WT*.55,0],[IX0-WT*.55,IY0+90,1],[IX1+WT*.55,IY1-90,1],[IX0+150,IY1+WT*.55,2],[IX1-150,IY1+WT*.55,2]];return all.slice(0,n)}
function drawTorches(t){const f=G.floor||1,b=biomeOf(f),lamp=b==='base',broken=f>=8&&!lamp;
 for(const[i,[x,y,side]]of torchSpots().entries()){const fl=broken&&i===1?(Math.sin(t*23)>.3?1:.15):1;
  ctx.save();ctx.translate(x,y);ctx.fillStyle='#2a2024';ctx.fillRect(-3,-2,6,12);ctx.fillStyle='#4a3a30';ctx.fillRect(-5,-4,10,4);
  if(lamp){ctx.fillStyle=`rgba(255,80,60,${.5+.4*Math.sin(t*3+i)})`;ctx.beginPath();ctx.arc(0,-8,5,0,7);ctx.fill();ctx.fillStyle='#ffd0c8';ctx.fillRect(-1,-9,2,2)}
  else{const s=Math.sin(t*13+i*2)*1.2,h=10+Math.sin(t*9+i)*2;ctx.globalAlpha=fl;ctx.fillStyle='#ff7a2a';ctx.beginPath();ctx.moveTo(-5,-4);ctx.quadraticCurveTo(-5+s,-4-h*.6,0+s,-4-h);ctx.quadraticCurveTo(5+s,-4-h*.6,5,-4);ctx.fill();
   ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.moveTo(-2.5,-4);ctx.quadraticCurveTo(-2+s*.6,-4-h*.4,s*.6,-4-h*.65);ctx.quadraticCurveTo(2+s*.6,-4-h*.4,2.5,-4);ctx.fill()}
  ctx.restore()}}
/* ---------- particules d'ambiance ---------- */
const AMB={parts:[],floor:-1,room:''};
function ambParts(dt){const f=G.floor||1,b=biomeOf(f),key=f+':'+G.cur;if(AMB.room!==key){AMB.room=key;AMB.parts=[]}
 const want=b==='base'?10:28;while(AMB.parts.length<want){const kind=f<=2&&b==='grotte'?'dust':b==='mousse'?'spore':b==='cristal'?'glint':b==='volcan'?'ember':b==='base'?'ash':'dust';
  AMB.parts.push({k:kind,x:IX0+Math.random()*(IX1-IX0),y:IY0+Math.random()*(IY1-IY0),vx:(Math.random()-.5)*8,vy:kind==='ember'?-10-Math.random()*14:kind==='ash'?6+Math.random()*6:(Math.random()-.5)*6,l:Math.random()*6,ph:Math.random()*6})}
 for(const p of AMB.parts){p.x+=(p.vx+Math.sin(p.ph+p.l)*4)*dt;p.y+=p.vy*dt;p.l+=dt;if(p.y<IY0-4||p.y>IY1+4||p.x<IX0||p.x>IX1||p.l>14)Object.assign(p,{x:IX0+Math.random()*(IX1-IX0),y:p.k==='ember'?IY1:p.k==='ash'?IY0:IY0+Math.random()*(IY1-IY0),l:0})}}
function drawAmbParts(t){for(const p of AMB.parts){const a=Math.min(1,p.l/1.5)*Math.min(1,(14-p.l)/2);
  if(p.k==='dust'){ctx.fillStyle=`rgba(255,236,190,${.35*a*(.5+.5*Math.sin(t*2+p.ph))})`;ctx.fillRect(p.x,p.y,2,2)}
  else if(p.k==='spore'){ctx.fillStyle=`rgba(170,255,140,${.4*a*(.5+.5*Math.sin(t*1.6+p.ph))})`;ctx.fillRect(p.x,p.y,2,2)}
  else if(p.k==='glint'){const s=.5+.5*Math.sin(t*4+p.ph);ctx.fillStyle=`rgba(180,230,255,${.6*a*s})`;ctx.fillRect(p.x-1,p.y,3,1);ctx.fillRect(p.x,p.y-1,1,3)}
  else if(p.k==='ember'){ctx.fillStyle=`rgba(255,${120+Math.sin(p.ph+t*5)*60|0},40,${.75*a})`;ctx.fillRect(p.x,p.y,2,2)}
  else{ctx.fillStyle=`rgba(180,170,170,${.3*a})`;ctx.fillRect(p.x,p.y,2,2)}}}
/* ---------- éclairage : couche d'ombre percée par les lumières ---------- */
const LQ=4,lightCv=document.createElement('canvas');lightCv.width=W/LQ;lightCv.height=(H-TOP)/LQ;const lg=lightCv.getContext('2d');
function lightSize(){const w=Math.ceil(worldW()/LQ),h=Math.ceil((worldH()-TOP)/LQ);if(lightCv.width!==w||lightCv.height!==h){lightCv.width=w;lightCv.height=h}}
function eyesInDark(t,dk){if(dk<.4)return;const R=mulberry(((G.floor||1)*911+(G.cur||'').length*31)|0);
 for(let i=0;i<3;i++){const side=Math.floor(R()*4),u=R(),per=5+R()*6,ph=R()*per,on=((t+ph)%per)<1.6;if(!on)continue;
  let x=side<2?IX0+40+u*(IX1-IX0-80):(side===2?IX0-WT*.5:IX1+WT*.5),y=side<2?(side?IY1+WT*.5:IY0-WT*.5):IY0+40+u*(IY1-IY0-80);if(Math.abs(x-CX)<70&&side<2||Math.abs(y-CY)<70&&side>=2)continue;
  const bl=((t+ph)%per)>.8&&((t+ph)%per)<.92;ctx.fillStyle=`rgba(255,${60+dk*20|0},60,${.75*dk})`;if(!bl){ctx.fillRect(x-6,y,3,2);ctx.fillRect(x+3,y,3,2)}}}
function drawLighting(r,t){const dk=depthOf(),f=G.floor||1,b=biomeOf(f),shop=r.type==='shop',dark=shop?.1+dk*.1:.12+dk*.6,din=shop?.02:.02+dk*.16;
 lightSize();const w=lightCv.width,h=lightCv.height,L=(x,y,rad,str=1)=>{const X=x/LQ,Y=(y-TOP)/LQ,RR=rad/LQ,gr=lg.createRadialGradient(X,Y,0,X,Y,RR);gr.addColorStop(0,`rgba(0,0,0,${str})`);gr.addColorStop(.55,`rgba(0,0,0,${str*.6})`);gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.beginPath();lg.arc(X,Y,RR,0,7);lg.fill()};
 lg.globalCompositeOperation='source-over';lg.clearRect(0,0,w,h);const tint=b==='volcan'?'14,4,2':b==='mousse'?'2,8,6':b==='cristal'?'2,4,14':b==='base'?'10,4,6':'6,3,10';lg.fillStyle=`rgba(${tint},${dark})`;lg.fillRect(0,0,w,h);
 /* l'aire de jeu reste claire : on y remplace le noir par un voile léger, avec un fondu vers les murs */
 {const x0=IX0/LQ,y0=(IY0-TOP)/LQ,x1=IX1/LQ,y1=(IY1-TOP)/LQ,m=26/LQ;lg.globalCompositeOperation='destination-out';for(let i=0;i<6;i++){const k=i/6;lg.fillStyle=`rgba(0,0,0,${(1-din/dark)*(1/6)})`;lg.fillRect(x0-m+m*k*2,y0-m+m*k*2,(x1-x0)+2*m-4*m*k,(y1-y0)+2*m-4*m*k)}}
 lg.globalCompositeOperation='destination-out';
 L(P.x,P.y-6,230-dk*30,1);
 for(const[i,[x,y]]of torchSpots().entries()){const fl=.85+.15*Math.sin(t*11+i*3);L(x,y,(170-dk*40)*fl,f>=8&&i===1?(Math.sin(t*23)>.3?.9:.1):.9)}
 if(r.wild&&!r.cap)L(r.wild.x,r.wild.y,90,.6);
 for(const s of G.pb||[])L(s.x,s.y,44,.45);
 if(b==='cristal'||b==='volcan'||b==='mousse'){const d=roomDeco(r);for(const o of d.fl.slice(0,10))L(o.x,o.y,b==='volcan'?60:46,.45)}
 if(f<=2&&b==='grotte'){for(let i=0;i<2;i++){const x=IX0+180+i*360;L(x+40,IY0+200,150,.8)}}
 for(const e of r.enemies||[])if(e.kind==='trainer')L(e.x,e.y,90,.5);
 lg.globalCompositeOperation='source-over';
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(lightCv,0,TOP,lightCv.width*LQ,lightCv.height*LQ);
 /* lumières colorées */
 ctx.globalCompositeOperation='lighter';
 for(const[i,[x,y]]of torchSpots().entries()){const fl=.8+.2*Math.sin(t*11+i*3),col=b==='base'?'255,60,40':'255,150,60',gr=ctx.createRadialGradient(x,y,4,x,y,140);gr.addColorStop(0,`rgba(${col},${.22*fl})`);gr.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,140,0,7);ctx.fill()}
 if(f<=2&&b==='grotte'){/* rais de lumière du jour */for(let i=0;i<2;i++){const x=IX0+180+i*360,a=.07+.02*Math.sin(t*.7+i);const gr=ctx.createLinearGradient(x,IY0,x+80,IY1);gr.addColorStop(0,`rgba(255,240,200,${a*1.6})`);gr.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(x-30,IY0);ctx.lineTo(x+30,IY0);ctx.lineTo(x+110,IY0+300);ctx.lineTo(x+10,IY0+300);ctx.closePath();ctx.fill()}}
 if(b==='volcan'){const gr=ctx.createLinearGradient(0,IY1,0,IY1-200);gr.addColorStop(0,`rgba(255,80,20,${.12+.04*Math.sin(t*1.3)})`);gr.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=gr;ctx.fillRect(IX0,IY1-200,IX1-IX0,200)}
 if(b==='base'&&f>=9){ctx.fillStyle=`rgba(255,30,30,${.04+.04*Math.sin(t*2)})`;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0)}
 ctx.globalCompositeOperation='source-over';
 /* étalonnage inquiétant : en profondeur, couleurs plus ternes et plus froides, sans assombrir */
 if(dk>0&&!shop){ctx.save();ctx.beginPath();ctx.rect(IX0,IY0,IX1-IX0,IY1-IY0);ctx.clip();ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${dk*.42})`;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);
  ctx.globalCompositeOperation='soft-light';ctx.fillStyle=b==='volcan'?`rgba(120,20,20,${dk*.5})`:b==='base'?`rgba(110,20,30,${dk*.45})`:`rgba(40,70,90,${dk*.55})`;ctx.fillRect(IX0,IY0,IX1-IX0,IY1-IY0);
  /* brume qui rampe au sol */
  ctx.globalCompositeOperation='source-over';for(let i=0;i<5;i++){const y=IY0+60+i*90+Math.sin(t*.3+i)*20,x=IX0+((t*(12+i*3)+i*170)%(IX1-IX0+400))-200,gr=ctx.createRadialGradient(x,y,10,x,y,190);const mc=b==='volcan'?'90,60,60':b==='mousse'?'120,160,130':b==='base'?'90,50,55':'150,150,175';gr.addColorStop(0,`rgba(${mc},${b==='base'?.05:.06+dk*.07})`);gr.addColorStop(1,`rgba(${mc},0)`);ctx.fillStyle=gr;ctx.fillRect(x-200,y-80,400,160)}
  ctx.restore()}
 /* vignette : surtout sur le pourtour du donjon */
 const vx=CAM.x+W/2,vy=CAM.y+SCY,vg=ctx.createRadialGradient(vx,vy,330,vx,vy,600);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${.3+dk*.45})`);ctx.fillStyle=vg;ctx.fillRect(CAM.x,CAM.y+TOP,W,H-TOP);
 eyesInDark(t,dk);ctx.restore()}
let ambT=performance.now();
function drawAmbiance(r,t){const now=performance.now(),dt=Math.min(.05,(now-ambT)/1000);ambT=now;ambParts(dt);drawAmbParts(t);drawLighting(r,t)}
