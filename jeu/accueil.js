/* Capture Donjon — jeu/accueil.js */
/* ================= écran d'accueil vivant =================
   1) Décor en pixel art (une image basse résolution 320×214 agrandie ×3), en plans qui glissent avec la souris :
      ciel tramé et lune, montagnes, collines, forêt de sapins, brume, falaise en gueule de roche
      (crocs de pierre, arc de runes violettes qui pulsent, yeux dans le noir), sol, torches.
   2) Scène vivante : les créatures capturées dans la sauvegarde se promènent, sautent, dorment ;
      toutes les 14 à 22 s, une petite scène (ronde d'un sbire, capture à la Cupule, chromatique en coup de vent).
   3) Logo « CAPTURE DONJON » en blocs de pierre taillés, une Cupule à la place du premier O, reflet doré et braises.
   Remplace homeBg / homeDeco de menus.js ; le logo est dessiné par homeLogo (appelé par drawMenus). */

const HLW=320,HLH=214,HLM=12,HLX=HLW+2*HLM; /* basse résolution ; marge pour la parallaxe */
const HS={px:0,last:0,actors:null,slot:null,ev:null,nextEv:6,star:null,nextStar:3,hopT:{}};
const hxRgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function hlCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function hlRidge(w,base,amp,seed,step){const r=mulberry(seed),p=new Array(w);let n=Math.ceil(w/step)+1;const k=[];for(let i=0;i<=n;i++)k.push(base-r()*amp);
 for(let x=0;x<w;x++){const i=Math.floor(x/step),f=(x%step)/step,s=f*f*(3-2*f);p[x]=Math.round(k[i]+(k[i+1]-k[i])*s+(r()-.5)*2)}return p}

/* --------- construction des plans (une seule fois) --------- */
let HL=null;
function hlBuild(){const L={};const R=mulberry(2024);
 const img=(w,h,fn)=>{const c=hlCanvas(w,h),g=c.getContext('2d'),d=g.createImageData(w,h),a=d.data;
  const set=(x,y,col,al=255)=>{if(x<0||y<0||x>=w||y>=h)return;const i=(y*w+x)*4;const[r,gg,b]=typeof col==='string'?hxRgb(col):col;a[i]=r;a[i+1]=gg;a[i+2]=b;a[i+3]=al};
  fn(set,(x,y)=>a[(y*w+x)*4+3]>0);g.putImageData(d,0,0);return c};
 /* ciel tramé + lune */
 const stops=[[0,'#0a0617'],[50,'#140b2a'],[95,'#251340'],[128,'#3e1f4e'],[150,'#5c2c55'],[175,'#3a1c40']].map(([y,c])=>[y,hxRgb(c)]);
 L.sky=img(HLX,HLH,(set)=>{for(let y=0;y<HLH;y++){let j=0;while(j<stops.length-2&&y>stops[j+1][0])j++;const[y0,A]=stops[j],[y1,B]=stops[j+1],f=Math.max(0,Math.min(1,(y-y0)/(y1-y0)));
  for(let x=0;x<HLX;x++){const th=(BAYER[y%4][x%4]+.5)/16;set(x,y,f>th?B:A)}}
  /* voile d'aurore tramé */
  for(let x=0;x<HLX;x++){const yy=38+Math.round(Math.sin(x*.035)*7+Math.sin(x*.011)*9);for(let k=0;k<10;k++){const y=yy+k;if((x+y)%(k<3?2:k<6?3:5)===0)set(x,y,k<4?'#3a6a7a':'#2c4258')}}
  const mx=300,my=20,mr=11;for(let y=-24;y<=24;y++)for(let x=-24;x<=24;x++){const d=Math.hypot(x,y);
   if(d<=mr){const cr=[[-3,-2,2.6],[4,3,2],[-1,5,1.6],[3,-5,1.4]].some(([cx,cy,r])=>Math.hypot(x-cx,y-cy)<r);const lit=x*.6+y*.3<4;set(mx+x,my+y,cr?'#cbb994':d>mr-1.3?(lit?'#e8d8b0':'#b8a684'):lit?'#f6ecd0':'#ddd0ae')}
   else if(d<mr+3&&(x+y)%2===0)set(mx+x,my+y,'#4a3a68');else if(d<mr+7&&(x+y*3)%4===0)set(mx+x,my+y,'#36265a')}});
 L.stars=[];for(let i=0;i<70;i++)L.stars.push([Math.floor(R()*HLX),Math.floor(R()*110),R()*6,R()<.15]);
 /* montagnes lointaines (enneigées, éclairées par la lune à droite) */
 const mtn=(base,amp,seed,step,c,hi,snow)=>{const p=hlRidge(HLX,base,amp,seed,step);return img(HLX,HLH,(set)=>{for(let x=0;x<HLX;x++){for(let y=p[x];y<HLH;y++)set(x,y,c);
  const lit=x+1<HLX&&p[x+1]>p[x];if(lit){set(x,p[x],hi);set(x,p[x]+1,hi)}if(snow&&p[x]<snow){set(x,p[x],'#9a8cb8');if(lit)set(x,p[x]+1,'#c8bce0');if(p[x]<snow-6&&(x%3))set(x,p[x]+2,'#7a6c98')}}})};
 L.far=mtn(112,46,3,22,'#2a1a44','#47336c',84);
 L.mid=mtn(140,24,5,14,'#1e1236','#2f2050',0);
 /* forêt de sapins */
 L.forest=img(HLX,HLH,(set)=>{const base=hlRidge(HLX,160,6,9,18);for(let x=0;x<HLX;x++)for(let y=base[x];y<HLH;y++)set(x,y,'#130b22');
  let x=-4;while(x<HLX+4){const h=10+Math.floor(R()*18),w=Math.max(3,Math.floor(h*.35)),b=base[Math.max(0,Math.min(HLX-1,x))]+2;
   for(let k=0;k<h;k++){const half=Math.floor((k/h)*w+((k%4===3)?-1:0));for(let dx=-half;dx<=half;dx++)set(x+dx,b-h+k,dx===half&&k%4<2?'#1f1434':'#130b22')}set(x,b-h-1,'#130b22');for(let k=0;k<3;k++)set(x,b+k,'#0e0818');x+=3+Math.floor(R()*6)}});
 /* falaise en gueule de roche */
 const cx=HLX/2,MY=190,MRX=84,MRY=114,BRX=93,BRY=123;L.mouth={cx,y:MY,rx:MRX,ry:MRY};
 const inMouth=(x,y)=>y<=MY+30&&((x-cx)/MRX)**2+((y-MY)/MRY)**2<1;
 const inBand=(x,y)=>!inMouth(x,y)&&((x-cx)/BRX)**2+((y-MY)/BRY)**2<1;
 const top=hlRidge(HLX,0,10,11,9);const rockTop=x=>{const u=(x-cx)/152;return Math.abs(u)>1?999:Math.round(54+u*u*96+top[x])};
 const pts=[];for(let i=0;i<150;i++)pts.push([Math.floor(R()*HLX),40+Math.floor(R()*180),Math.floor(R()*4)]);
 const cell=(x,y)=>{let b=0,bd=1e9;for(let i=0;i<pts.length;i++){const dx=pts[i][0]-x,dy=(pts[i][1]-y)*1.6,d=dx*dx+dy*dy;if(d<bd){bd=d;b=i}}return b};
 const RK=['#2a2034','#2f2439','#33283e','#282030'];
 L.cliff=img(HLX,HLH,(set,has)=>{const C=new Int16Array(HLX*HLH).fill(-1);
  for(let y=0;y<HLH;y++)for(let x=0;x<HLX;x++){if(y<rockTop(x)||inMouth(x,y))continue;C[y*HLX+x]=cell(x,y)}
  for(let y=0;y<HLH;y++)for(let x=0;x<HLX;x++){const c=C[y*HLX+x];if(c<0)continue;
   if(inBand(x,y)){/* arc de voussoirs */const a=Math.atan2((y-MY)/BRY,(x-cx)/BRX),seg=Math.floor((a+Math.PI)/(Math.PI/13)),ed=Math.abs(((a+Math.PI)/(Math.PI/13))%1-.5)>.44;
    const dIn=((x-cx)/MRX)**2+((y-MY)/MRY)**2;set(x,y,ed?'#16101e':dIn<1.05?'#5a4c70':seg%2?'#463a5a':'#3e3352');continue}
   const up=y>0?C[(y-1)*HLX+x]:-1,dn=y<HLH-1?C[(y+1)*HLX+x]:-1;let col=RK[pts[c][2]];
   if(up<0)col=R()<.45?(R()<.5?'#4f8a4a':'#3a6a3c'):'#5a4c6e';else if(up!==c)col='#463a5a';else if(dn!==c&&dn>=0)col='#1a1322';
   const dm=Math.sqrt(((x-cx)/BRX)**2+((y-MY)/BRY)**2);if(dm<1.18&&up===c&&dn===c&&(x+y)%2===0)col='#241a30';
   set(x,y,col)}
  /* mousse qui pend du haut de la falaise */
  for(let x=0;x<HLX;x++){const t0=rockTop(x);if(t0<HLH&&R()<.18){const n=1+Math.floor(R()*3);for(let k=1;k<=n;k++)set(x,t0+k,k===n?'#2c5232':'#3a6a3c')}}
  /* crocs : stalactites le long de l'arche, stalagmites aux coins */
  const fang=(x0,y0,w,len,dir)=>{for(let k=0;k<len;k++){const hw=Math.max(0,Math.round(w*(1-k/len)));for(let dx=-hw;dx<=hw;dx++){const x=x0+dx,y=y0+dir*k;set(x,y,dx===-hw?'#6a5c80':dx===hw?'#1a1322':k%5===2&&dx===0?'#3a2f4a':'#4a3e5e')}}};
  for(let x=cx-74;x<=cx+74;x+=9+Math.floor(R()*7)){const yy=Math.round(MY-MRY*Math.sqrt(Math.max(0,1-((x-cx)/MRX)**2)));const big=Math.abs(x-cx)>40&&Math.abs(x-cx)<62;fang(x,yy,big?3:2,big?14+Math.floor(R()*5):5+Math.floor(R()*7),1)}
  for(const s of[-1,1]){fang(cx+s*70,MY+2,3,16,-1);fang(cx+s*58,MY+2,2,10,-1);fang(cx+s*79,MY+2,2,8,-1)}
  /* runes gravées (éteintes) */
  L.runes=[];const G3=['010111010010010','111101111100100','101010101010101','110101110101110','111010010010111','100110111110100','011100111001110','111001010100111','101101111101101','010101111101010','110011010110011'];
  for(let i=0;i<11;i++){const a=Math.PI+Math.PI*(i+.5)/11,rx=(MRX+BRX)/2,ry=(MRY+BRY)/2,x=Math.round(cx+Math.cos(a)*rx)-1,y=Math.round(MY+Math.sin(a)*ry)-2,g=G3[i%G3.length];
   if(y<0)continue;L.runes.push([x,y,g]);for(let k=0;k<15;k++)if(g[k]==='1')set(x+k%3,y+Math.floor(k/3),'#1e1628')}
  /* supports de torches */
  L.torches=[[cx-112,122],[cx+112,122]];for(const[tx,ty]of L.torches){for(let k=0;k<9;k++)set(tx,ty+k,'#5a3a22');set(tx-1,ty+2,'#3a2a1a');set(tx+1,ty+2,'#3a2a1a');for(let dx=-2;dx<=2;dx++)set(tx+dx,ty,'#2a1a10')}});
 /* intérieur de la gueule */
 L.inside=img(HLX,HLH,(set)=>{for(let y=0;y<HLH;y++)for(let x=0;x<HLX;x++){if(!inMouth(x,y))continue;const d=Math.sqrt(((x-cx)/MRX)**2+((y-MY)/MRY)**2),th=(BAYER[y%4][x%4]+.5)/16;
  set(x,y,d>.9?(d-.9)*10>th?'#1c1028':'#0e0716':d>.6?(d-.6)*3.3>th?'#0e0716':'#06030b':'#06030b')}});
 /* sol, chemin, champignons */
 L.ground=img(HLX,HLH,(set)=>{const gt=hlRidge(HLX,193,3,13,7);for(let x=0;x<HLX;x++){for(let y=gt[x];y<HLH;y++){const f=(y-gt[x])/18,th=(BAYER[y%4][x%4]+.5)/16;set(x,y,f>th?'#16241b':'#22382a')}
   set(x,gt[x],'#3b6a45');set(x,gt[x]+1,'#2d5236');if(R()<.4){const h=1+Math.floor(R()*4);for(let k=1;k<=h;k++)set(x,gt[x]-k,k===h?'#5a9a5e':'#3b6a45')}}
  for(let y=MY;y<HLH;y++){const k=(y-MY)/(HLH-MY),hw=Math.round(34+k*40);for(let dx=-hw;dx<=hw;dx++){const x=cx+dx,e=Math.abs(dx)>=hw-1;set(x,y,e?'#3a2e26':((x*7+y*13)%23===0)?'#6a5a48':((x+y)%2&&k>.5&&(x*3+y)%5===0)?'#54463a':'#4a3c30')}}
  for(let i=0;i<14;i++){const x=Math.floor(R()*HLX),y=gt[Math.max(0,Math.min(HLX-1,x))]+3+Math.floor(R()*12);if(Math.abs(x-cx)<80)continue;const w=2+Math.floor(R()*3);for(let dx=-w;dx<=w;dx++)for(let dy=0;dy<w;dy++)set(x+dx,y-dy,dy===w-1?'#4a4058':'#2e2838')}
  L.shrooms=[];for(let i=0;i<7;i++){const x=Math.floor(R()*HLX);if(Math.abs(x-cx)<60){i--;continue}const y=gt[Math.max(0,Math.min(HLX-1,x))]+2+Math.floor(R()*6);set(x,y,'#c8c0d0');set(x,y-1,'#c8c0d0');L.shrooms.push([x,y-2])}});
 /* brume tramée */
 L.fog=img(HLX*2,26,(set)=>{for(let y=0;y<26;y++)for(let x=0;x<HLX*2;x++){const v=.5+.5*Math.sin(x*.045+Math.sin(x*.013)*3)*Math.cos(y*.24-1.6),th=(BAYER[y%4][x%4]+.5)/16;if(v*(1-Math.abs(y-13)/13)>th*.9)set(x,y,'#8a7aa8')}});
 L.lr=hlCanvas(HLW,HLH);L.g=L.lr.getContext('2d');return L}

/* --------- dessin du décor --------- */
function homeBg(t){if(!HL)HL=hlBuild();const L=HL,g=L.g,now=performance.now(),dt=Math.min(.1,HS.last?(now-HS.last)/1000:0);HS.last=now;HS.dt=dt;
 const tgt=mouse&&(mouse.x||mouse.y)?Math.max(-.5,Math.min(.5,mouse.x/W-.5)):0;HS.px+=(tgt-HS.px)*Math.min(1,dt*3);
 const off=d=>Math.round(-HLM-HS.px*2*HLM*d);HS.off=off;
 g.imageSmoothingEnabled=false;g.clearRect(0,0,HLW,HLH);
 g.drawImage(L.sky,off(.08),0);
 for(const[x,y,p,big]of L.stars){const v=.5+.5*Math.sin(t*(1.1+p*.2)+p*7);if(v<.25)continue;const X=x+off(.08);g.fillStyle=v>.85?'#ffffff':v>.55?'#c8c0e8':'#7a70a0';g.fillRect(X,y,1,1);if(big&&v>.8){g.fillStyle='#8a80b8';g.fillRect(X-1,y,1,1);g.fillRect(X+1,y,1,1);g.fillRect(X,y-1,1,1);g.fillRect(X,y+1,1,1)}}
 /* étoile filante */
 HS.nextStar-=dt;if(HS.nextStar<=0&&!HS.star){HS.star={x:40+Math.random()*220,y:8+Math.random()*40,t:0};HS.nextStar=6+Math.random()*8}
 if(HS.star){const s=HS.star;s.t+=dt;const k=s.t/.7;if(k>=1)HS.star=null;else{for(let i=0;i<14;i++){const q=k*60-i*1.6;if(q<0)continue;g.globalAlpha=(1-i/14)*(1-k*.6);g.fillStyle=i<2?'#fff':'#c8d8ff';g.fillRect(Math.round(s.x+q*1.6),Math.round(s.y+q*.6),1,1)}g.globalAlpha=1}}
 g.drawImage(L.far,off(.22),0);g.drawImage(L.mid,off(.38),0);g.drawImage(L.forest,off(.55),0);
 g.globalAlpha=.28;g.drawImage(L.fog,-((t*4)%HLX)+off(.6),146);g.globalAlpha=1;
 const co=off(.82);g.drawImage(L.inside,co,0);
 /* yeux dans le noir */
 const M=L.mouth;for(const[ex,ey,p]of[[-64,178,.3],[58,174,2.1],[-48,186,4.2],[72,184,5.6],[-30,128,3.3],[34,122,1.2]]){const v=Math.sin(t*.7+p);if(v<-.2)continue;const bl=Math.sin(t*2.3+p*3)>.94;if(bl)continue;g.globalAlpha=Math.min(1,(v+.2)*2);g.fillStyle='#c860ff';const X=M.cx+ex+co;g.fillRect(X-3,ey,2,1);g.fillRect(X+2,ey,2,1);g.globalAlpha=1}
 g.drawImage(L.cliff,co,0);
 /* runes : une vague de lumière parcourt l'arche */
 L.runes.forEach(([x,y,gl],i)=>{const v=Math.pow(Math.max(0,Math.sin(t*1.6-i*.55)),3),c=v>.66?'#f0c8ff':v>.33?'#c070ff':v>.08?'#7a3aa8':null;if(!c)return;g.fillStyle=c;for(let k=0;k<15;k++)if(gl[k]==='1')g.fillRect(x+k%3+co,y+Math.floor(k/3),1,1)});
 /* flammes des torches */
 for(const[tx,ty]of L.torches){const X=tx+co,fl=Math.floor(t*12)%3;const F2=[[0,-1,'#ff7a3d'],[-1,-2,'#ff7a3d'],[1,-2,'#ff7a3d'],[0,-2,'#ffe066'],[0,-3,'#ffb040'],[fl-1,-4,'#ff7a3d'],[fl===1?0:-fl+1,-5,'#ff5a2d']];for(const[dx,dy,c]of F2){g.fillStyle=c;g.fillRect(X+dx,ty+dy,1,1)}}
 g.drawImage(L.ground,off(1),0);
 for(const[x,y]of L.shrooms){const v=.6+.4*Math.sin(t*2+x);g.fillStyle=v>.8?'#9af8e8':'#5ad8c8';g.fillRect(x-1+off(1),y,3,1);g.fillRect(x+off(1),y-1,1,1)}
 g.globalAlpha=.18;g.drawImage(L.fog,-((t*7+200)%HLX)+off(1.05),188);g.globalAlpha=1;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(L.lr,0,0,HLW*3,HLH*3);ctx.restore();
 /* lumières douces par-dessus (pleine résolution) */
 ctx.save();ctx.globalCompositeOperation='lighter';
 {const X=(M.cx+co)*3,Y=170*3,pu=.5+.5*Math.sin(t*1.4),gg=ctx.createRadialGradient(X,Y,10,X,Y,260);gg.addColorStop(0,`rgba(150,55,200,${.24+.1*pu})`);gg.addColorStop(1,'rgba(140,50,190,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(X,Y,260,0,7);ctx.fill()}
 for(const[tx,ty]of L.torches){const X=(tx+co)*3+1.5,Y=(ty-3)*3,f=.85+.15*Math.sin(t*13+tx),gg=ctx.createRadialGradient(X,Y,2,X,Y,95*f);gg.addColorStop(0,'rgba(255,160,60,.42)');gg.addColorStop(1,'rgba(255,160,60,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(X,Y,95*f,0,7);ctx.fill()}
 for(const[x,y]of L.shrooms){const X=(x+off(1))*3+1.5,Y=y*3,gg=ctx.createRadialGradient(X,Y,1,X,Y,18);gg.addColorStop(0,'rgba(90,216,200,.35)');gg.addColorStop(1,'rgba(90,216,200,0)');ctx.fillStyle=gg;ctx.fillRect(X-18,Y-18,36,36)}
 /* lucioles (carrés de pixels, halo doux) */
 for(let i=0;i<16;i++){const p=i*1.37,x=((i*173)%W)+Math.sin(t*(.4+i%3*.15)+p)*40+off(.9)*3+36,y=400+((i*97)%200)+Math.cos(t*.5+p)*22,v=.5+.5*Math.sin(t*2.2+p*3);if(v<.2)continue;
  const gg=ctx.createRadialGradient(x,y,1,x,y,12);gg.addColorStop(0,`rgba(216,255,138,${.35*v})`);gg.addColorStop(1,'rgba(216,255,138,0)');ctx.fillStyle=gg;ctx.fillRect(x-12,y-12,24,24);ctx.fillStyle=`rgba(230,255,170,${v})`;ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)}
 ctx.restore();
 /* panneau Team Croquette */
 {const x=W-78+(off(1)+HLM)*3,y=598;ctx.save();ctx.translate(x,y);ctx.scale(.85,.85);ctx.fillStyle='#5a3a22';ctx.fillRect(-3,0,6,50);ctx.rotate(.06);ctx.fillStyle='#8a6a42';rr(-62,-34,124,44,6);ctx.fill();ctx.strokeStyle='#5a3a22';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#2a1a10';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText('TEAM CROQUETTE',8,-16);ctx.fillText('DÉFENSE D\'ENTRER',8,-2);ctx.restore()}}

/* --------- scène vivante --------- */
const HS_Y0=548,HS_Y1=585;
function hsPickIds(){const cau=Object.keys((Store&&Store.caught)||{}).map(Number).filter(id=>DEX[id-1]&&sp(id).tier!=='legend');const out=[];const pool=cau.slice();
 while(out.length<5&&pool.length){const i=Math.floor(Math.random()*pool.length);out.push(pool.splice(i,1)[0])}
 for(const id of[1,4,7])if(out.length<3&&!out.includes(id))out.push(id);return out}
function hsInit(){HS.slot=Store.slot;HS.actors=hsPickIds().map((id,i)=>{const left=i%2===0,x=left?60+i*55:W-70-i*45;return{id,x,y:HS_Y0+((i*17)%(HS_Y1-HS_Y0)),tx:x,ty:0,st:'idle',tm:1+Math.random()*3,flip:!left,hop:0,sh:!!(Store.shiny&&Store.shiny[id]),s:2.1+(i===0?.3:0)}});HS.ev=null;HS.nextEv=7}
function hsTarget(a){const side=Math.random()<.2?'mid':a.x<SCX?'L':'R',x=side==='mid'?SCX-200+Math.random()*400:side==='L'?40+Math.random()*290:W-330+Math.random()*290;a.tx=x;a.ty=HS_Y0+Math.random()*(HS_Y1-HS_Y0)}
function hsUpdate(a,dt,t){a.tm-=dt;if(a.hop>0)a.hop=Math.max(0,a.hop-dt);
 if(a.flee>0){a.flee-=dt;const v=150*dt*a.fd;a.x=Math.max(30,Math.min(W-30,a.x+v));a.flip=a.fd<0;return}
 if(a.st==='walk'){const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy),v=55*dt;if(d<=v){a.x=a.tx;a.y=a.ty;a.st='idle';a.tm=1.5+Math.random()*3}else{a.x+=dx/d*v;a.y+=dy/d*v;a.flip=dx<0}}
 else if(a.tm<=0){const r=Math.random();if(a.st==='sleep'||r<.55){hsTarget(a);a.st='walk'}else if(r<.75){a.st='sleep';a.tm=5+Math.random()*5}else{a.hop=.5;a.tm=1+Math.random()*2;a.st='idle'}}
 if(mouse.moved&&Math.hypot(mouse.x-a.x,mouse.y-(a.y-10))<32&&!(HS.hopT[a.id]>t)){HS.hopT[a.id]=t+1.2;a.hop=.5;if(a.st==='sleep'){a.st='idle';a.tm=1.5}try{cry(sp(a.id),true,1)}catch(_){}}}
function hsDrawActor(a,t,i,gx){const hp=typeof homeHop==='function'&&i<3?homeHop(i):0,h=a.hop>0?-Math.sin((1-a.hop/.5)*Math.PI)*16:0,x=a.x+gx,y=a.y+hp+h,d=sp(a.id);
 if(a.st==='sleep'){drawMon(ctx,d,x,y,a.s,{still:true,dir:'front',sh:a.sh});ctx.save();ctx.font=F(12,700);ctx.textAlign='left';for(let k=0;k<3;k++){const ph=(t*.5+k/3)%1;ctx.globalAlpha=1-ph;ctx.fillStyle='#c8d8ff';ctx.font=F(9+k*3,700);ctx.fillText('z',x+12+ph*14,y-30-ph*26)}ctx.restore()}
 else drawMon(ctx,d,x,y,a.s,{dir:a.st==='walk'||a.flee>0?'side':'front',flip:a.flip,walk:a.st==='walk'||a.flee>0,sh:a.sh});
 if(a.sh)shinySparkle(x,y,a.s*.9,t)}

/* petites scènes */
function hsStartEvent(){const kinds=['grunt','catch','shiny'];HS.evN=(HS.evN||0)+1;const k=kinds[(HS.evN+Math.floor(Math.random()*2))%3];
 if(k==='grunt')HS.ev={k,t:0,x:-60,dir:1,paused:false};
 else if(k==='catch'){const pool=DEX.filter(d=>d.stage===1&&d.tier!=='legend');const id=pool[Math.floor(Math.random()*pool.length)].id,s=Math.random()<.5?-1:1;HS.ev={k,t:0,id,s,tx:SCX+s*(150+Math.random()*60),ty:HS_Y0+18}}
 else{const ids=HS.actors.map(a=>a.id),pool=DEX.filter(d=>d.stage===1&&d.tier!=='legend');HS.ev={k,t:0,id:Math.random()<.5&&ids.length?ids[Math.floor(Math.random()*ids.length)]:pool[Math.floor(Math.random()*pool.length)].id,x:W+50,trail:[]}}}
function hsEvent(dt,t,gx){const e=HS.ev;if(!e)return;e.t+=dt;
 if(e.k==='grunt'){const pause=e.x>SCX-40&&e.x<SCX+40&&e.t<9&&!e.p;if(e.x>SCX-10&&!e.p){e.p=1;e.pt=e.t}const idle=e.p===1&&e.t-e.pt<1.6;if(!idle)e.x+=70*dt;
  for(const a of HS.actors)if(Math.abs(a.x-e.x)<110&&!(a.flee>0)&&a.st!=='sleep'){a.flee=.9;a.fd=a.x<e.x?-1:1;a.st='idle';a.tm=2}
  const H0=HUMS.grunt&&HUMS.grunt.A,an=idle?'idle':'walk',n=(H0&&H0[an]&&H0[an].length)||4;drawHum('grunt',an,Math.floor(t*(idle?4:8))%n,e.x+gx,HS_Y0+44,1.8,60,false);
  if(idle){ctx.save();ctx.font=FF(15);ctx.textAlign='center';const s='…';ctx.fillStyle='#1a1018';rr(e.x+gx-16,HS_Y0-70,32,20,8);ctx.fill();ctx.fillStyle='#efe9f7';ctx.fillText(s,e.x+gx,HS_Y0-55);ctx.restore()}
  if(e.x>W+60)HS.ev=null;return}
 if(e.k==='shiny'){e.x-=420*dt;const y=HS_Y1+12;e.trail.push([e.x,y-14,t]);e.trail=e.trail.filter(p=>t-p[2]<.5);
  for(const[px,py,pt]of e.trail){const a=1-(t-pt)/.5;ctx.fillStyle=`hsla(${(pt*400)%360},90%,75%,${a})`;ctx.fillRect(Math.round(px/3)*3+((pt*997)%3)*3,Math.round((py+((pt*331)%20)-10)/3)*3,3,3)}
  drawMon(ctx,sp(e.id),e.x+gx,y,2,{dir:'side',flip:true,walk:true,sh:true});shinySparkle(e.x+gx,y,2,t);if(e.x<-60)HS.ev=null;return}
 /* capture à la Cupule */
 const d=sp(e.id),T=e.t,cupY=e.ty+26,cx0=e.tx-e.s*44;let mx=e.tx,my=e.ty,ms=2,ma=1,wh=0;
 if(T<1.3){const k=T/1.3,q=1-Math.pow(1-k,2);const sx=SCX+HS.off(.82)*3+HLM*3;mx=sx+(e.tx-sx)*q;my=500+(e.ty-500)*q;ms=.8+1.2*q;ma=Math.min(1,k*2)}
 if(T<3.0){const walk=T<1.3;ctx.save();ctx.globalAlpha=ma;drawMon(ctx,d,mx+gx,my,ms,{dir:walk?'front':'side',flip:e.s>0,walk});ctx.restore();if(T>1.6&&T<2.3){ctx.save();ctx.font=F(16,700);ctx.fillStyle='#f2c14e';ctx.textAlign='center';ctx.fillText('?',mx+gx,my-44);ctx.restore()}}
 let bx=cx0,rot=0,op=0;
 if(T<2.0)bx=null;else if(T<2.8){const k=(T-2)/.8;bx=(e.s<0?-30:W+30)+(cx0-(e.s<0?-30:W+30))*(1-Math.pow(1-k,2));rot=(1-k)*e.s*-10}
 else if(T<3.4){const k=(T-2.8)/.6;op=Math.sin(Math.min(1,k*1.6)*Math.PI/2);if(k<1){const q=Math.min(1,k*1.3);ctx.save();ctx.globalAlpha=1-q;drawMon(ctx,d,e.tx+(cx0-e.tx)*q+gx,e.ty+(cupY-6-e.ty)*q,2*(1-q*.85),{dir:'side',flip:e.s>0,flash:1});ctx.restore();
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,255,230,${.6*(1-q)})`;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(cx0+gx,cupY-6);ctx.lineTo(e.tx+gx,e.ty-10);ctx.stroke();ctx.restore()}}
 else if(T<3.6)op=1-(T-3.4)/.2;
 else if(T<5.0){const k=T-3.6,sh=[.1,.55,1.0].map(s=>Math.max(0,1-Math.abs(k-s)/.12));rot=(sh[0]+sh[1]+sh[2])*.35*Math.sin(k*40)}
 else if(T<5.5){if(!e.burst){e.burst=1;e.bt=t}const k=(t-e.bt)/.5;ctx.save();for(let i=0;i<8;i++){const a=i*Math.PI/4,r2=10+k*26;ctx.fillStyle=i%2?'#fff6c8':'#f2c14e';ctx.globalAlpha=1-k;ctx.fillRect(Math.round((cx0+gx+Math.cos(a)*r2)/3)*3,Math.round((cupY-8+Math.sin(a)*r2)/3)*3,3,3)}ctx.restore()}
 else{const k=(T-5.5)/1.1;bx=cx0+(e.s<0?-1:1)*-1*0+(e.s>0?1:-1)*k*k*500;rot=(e.s>0?1:-1)*k*14;if(k>=1){HS.ev=null;return}}
 if(bx!=null)drawCupule(ctx,bx+gx,cupY-12,13,'basic',rot,op)}

function homeDeco(t){if(!HL)HL=hlBuild();if(!HS.actors||HS.slot!==Store.slot)hsInit();const dt=HS.dt||0,gx=HS.off?(HS.off(1)+HLM)*3:0;
 /* créature corrompue qui rôde au bord de la gueule */
 {const co=HS.off?(HS.off(.82)+HLM)*3:0,x=812+co+Math.sin(t*.6)*10,y=470+Math.sin(t*1.3)*6,g=ctx.createRadialGradient(x,y,4,x,y,80);g.addColorStop(0,'rgba(110,20,140,.5)');g.addColorStop(1,'rgba(110,20,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,80,0,7);ctx.fill();drawMon(ctx,sp(92),x,y,2.5,{corrupt:true,angry:true,lx:-1,ly:.2})}
 HS.nextEv-=dt;if(!HS.ev&&HS.nextEv<=0){hsStartEvent();HS.nextEv=14+Math.random()*8}
 for(const a of HS.actors)hsUpdate(a,dt,t);
 const order=HS.actors.map((a,i)=>[a,i]).sort((p,q)=>p[0].y-q[0].y);for(const[a,i]of order)hsDrawActor(a,t,i,gx);
 hsEvent(dt,t,gx)}

/* --------- logo en blocs de pierre --------- */
const HLG={C:['.#####.','##...##','##.....','##.....','##.....','##.....','##.....','##...##','.#####.'],A:['..###..','.##.##.','##...##','##...##','#######','##...##','##...##','##...##','##...##'],
 P:['######.','##...##','##...##','##...##','######.','##.....','##.....','##.....','##.....'],T:['######','######','..##..','..##..','..##..','..##..','..##..','..##..','..##..'],
 U:['##...##','##...##','##...##','##...##','##...##','##...##','##...##','##...##','.#####.'],R:['######.','##...##','##...##','##...##','######.','##.##..','##..##.','##...##','##...##'],
 E:['#######','##.....','##.....','##.....','######.','##.....','##.....','##.....','#######'],D:['#####..','##..##.','##...##','##...##','##...##','##...##','##...##','##..##.','#####..'],
 O:['.#####.','##...##','##...##','##...##','##...##','##...##','##...##','##...##','.#####.'],N:['##...##','###..##','####.##','##.####','##..###','##...##','##...##','##...##','##...##'],
 J:['..#####','.....##','.....##','.....##','.....##','.....##','##...##','##...##','.#####.'],' ':['....','....','....','....','....','....','....','....','....']};
let HLOGO=null;
function hlLogoBuild(){const txt='CAPTURE DONJON',S=2,cells=[];let cx=0,cup=null,oN=0;
 for(const ch of txt){const gl=HLG[ch];if(ch==='O'&&!oN++){cup={x:cx,w:7};cx+=8;continue}gl.forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]==='#')cells.push([cx+x,y])});cx+=gl[0].length+1}
 const CW=cx-1,PW=CW*S+4,PH=9*S+5,c=hlCanvas(PW,PH),g=c.getContext('2d'),m=new Uint8Array(PW*PH);
 for(const[x,y]of cells)for(let a=0;a<S;a++)for(let b=0;b<S;b++)m[(y*S+b+1)*PW+x*S+a+1]=1;
 const on=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&m[y*PW+x]===1,R=mulberry(77),d=g.createImageData(PW,PH),A=d.data;
 const put=(x,y,h)=>{const[r,gg,b]=hxRgb(h),i=(y*PW+x)*4;A[i]=r;A[i+1]=gg;A[i+2]=b;A[i+3]=255};
 for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){
  if(on(x,y)){const f=y/(PH-4),n=R();let col=f<.35?(n<.3?'#d6c8e2':'#c4b4d4'):f<.7?(n<.3?'#ae9cc2':'#9e8cb4'):(n<.3?'#8a78a2':'#7c6a94');
   if(!on(x,y-1))col=R()<.3?'#6aa860':'#f0e6f6';else if(!on(x-1,y))col='#d8cce6';else if(!on(x,y+1))col='#5a4a70';else if(!on(x+1,y))col='#6e5c86';else if(R()<.06)col='#5e4e74';
   put(x,y,col)}
  else{const side=on(x,y-1)||on(x-1,y-1)||on(x,y-2)||on(x-1,y-2);if(side)put(x,y,on(x,y-1)||on(x-1,y-1)?'#3a2c50':'#241a34');
   else{let nb=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(on(x+dx,y+dy)||on(x+dx,y+dy-1))nb=true;if(nb)put(x,y,'#0a0610')}}}
 g.putImageData(d,0,0);
 const mk=hlCanvas(PW,PH),mg=mk.getContext('2d'),md=mg.createImageData(PW,PH);for(let i=0;i<PW*PH;i++)if(m[i]){md.data[i*4]=255;md.data[i*4+1]=255;md.data[i*4+2]=255;md.data[i*4+3]=255}mg.putImageData(md,0,0);
 return{c,mk,tmp:hlCanvas(PW,PH),PW,PH,S,cup:{x:(cup.x*S+1+cup.w*S/2),y:1+9*S/2}}}
function homeLogo(t){if(!HLOGO)HLOGO=hlLogoBuild();const L=HLOGO,K=3,w=L.PW*K,h=L.PH*K,x0=Math.round((SCX-w/2)/3)*3,y0=36+Math.round(Math.sin(t*1.2)*1)*3;
 ctx.save();ctx.imageSmoothingEnabled=false;
 /* lueur chaude derrière */
 {const gg=ctx.createRadialGradient(SCX,y0+h/2,10,SCX,y0+h/2,w*.55);gg.addColorStop(0,'rgba(242,150,40,.22)');gg.addColorStop(1,'rgba(242,150,40,0)');ctx.fillStyle=gg;ctx.fillRect(SCX-w*.6,y0-60,w*1.2,h+120)}
 ctx.drawImage(L.c,x0,y0,w,h);
 /* reflet doré qui balaie les lettres toutes les 5 s */
 const ph=(t%5)/1.2;if(ph<1){const g=L.tmp.getContext('2d');g.clearRect(0,0,L.PW,L.PH);g.globalCompositeOperation='source-over';g.drawImage(L.mk,0,0);g.globalCompositeOperation='source-in';
  const bx=-20+ph*(L.PW+40);g.fillStyle='#ffe9a0';for(let y=0;y<L.PH;y++){g.fillRect(Math.round(bx-y*.6),y,3,1)}g.fillStyle='#fff8dc';for(let y=0;y<L.PH;y++)g.fillRect(Math.round(bx-y*.6)+1,y,1,1);
  ctx.globalAlpha=.85;ctx.drawImage(L.tmp,x0,y0,w,h);ctx.globalAlpha=1}
 /* la Cupule à la place du O */
 const cxp=x0+L.cup.x*K,cyp=y0+L.cup.y*K,wob=Math.sin(t*2.2)*.12,open=Math.max(0,Math.sin(t*.9))**8*.35;
 {const gg=ctx.createRadialGradient(cxp,cyp,4,cxp,cyp,40);gg.addColorStop(0,'rgba(255,220,140,.3)');gg.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=gg;ctx.fillRect(cxp-40,cyp-40,80,80)}
 drawCupule(ctx,cxp,cyp-4,24,'basic',wob,open);
 /* braises */
 for(let i=0;i<16;i++){const p=(t*.35+i*.173)%1,x=x0+((i*131)%w)+Math.sin(t*1.5+i)*8,y=y0+h+10-p*(h+70);ctx.globalAlpha=(1-p)*.8;ctx.fillStyle=i%3?'#ff9a3d':'#ffe066';ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)}
 ctx.globalAlpha=1;ctx.restore();
 /* devise */
 ctx.save();ctx.textAlign='center';ctx.font=FF(18);ctx.lineWidth=4;ctx.strokeStyle='#0b0810';ctx.lineJoin='round';const l1='La Team Croquette a corrompu les créatures de la grotte.',l2='Descends, purifie, capture.';
 ctx.strokeText(l1,SCX,y0+h+30);ctx.fillStyle='#e8def5';ctx.fillText(l1,SCX,y0+h+30);ctx.font=FF(19);ctx.strokeText(l2,SCX,y0+h+54);ctx.fillStyle='#f2c14e';ctx.fillText(l2,SCX,y0+h+54);ctx.restore()}
