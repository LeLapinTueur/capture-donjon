/* Capture Donjon — jeu/ambiance-px.js */
/* ================= particules d'ambiance propres à chaque couche (pixels de 3 px) =================
   1 La Gueule de la Grotte : poussière dorée, chauve-souris de passage
   2 Les Galeries Suintantes : gouttes qui tombent du plafond et éclaboussent, poussière
   3 Le Bois Englouti : spores vertes, lucioles
   4 Les Racines Mortes : feuilles mortes qui tournoient, spores grises
   5 L'Avant-poste Croquette : fumée des machines, étincelles
   6 La Veine de Cristal : éclats qui scintillent, poussière bleue
   7 Les Échos Gelés : flocons de neige, brume froide
   8 La Forge Noire : braises qui montent, cendres
   9 La Grande Porte : cendres et lueurs violettes
   Remplace ambParts / drawAmbParts de ambiance.js. */
const APX=3,aps=v=>Math.round(v/APX)*APX;
const AMBK={1:[['dust',22],['bat',1]],2:[['drip',7],['dust',12]],3:[['spore',20],['fly',8]],4:[['leaf',14],['grey',10]],5:[['smoke',10],['spark',6]],6:[['glint',16],['blue',14]],7:[['snow',30],['mist',4]],8:[['ember',26],['ash',10]],9:[['ash',16],['purple',12]]};
function ambNew(k,fresh){const x=IX0+Math.random()*(IX1-IX0),y=IY0+Math.random()*(IY1-IY0),p={k,x,y,l:fresh?Math.random()*6:0,ph:Math.random()*6,vx:0,vy:0,L:10+Math.random()*6};
 switch(k){case'dust':case'blue':p.vx=(Math.random()-.5)*8;p.vy=(Math.random()-.5)*6;break;
  case'bat':p.x=Math.random()<.5?IX0-30:IX1+30;p.vx=(p.x<IX0?1:-1)*(110+Math.random()*50);p.y=IY0+30+Math.random()*(IY1-IY0)*.5;p.L=99;p.wait=fresh?4+Math.random()*8:6+Math.random()*10;break;
  case'drip':p.L=.9;p.wait=Math.random()*(fresh?3:4);break;
  case'spore':case'grey':case'purple':p.vx=(Math.random()-.5)*6;p.vy=-4-Math.random()*6;break;
  case'fly':p.vx=0;p.vy=0;break;
  case'leaf':p.y=fresh?y:IY0-10;p.vy=18+Math.random()*12;p.vx=(Math.random()-.5)*10;p.L=20;break;
  case'smoke':p.y=fresh?y:IY1+10;p.vy=-14-Math.random()*10;p.vx=(Math.random()-.5)*6;p.L=12;break;
  case'spark':p.L=.6;p.wait=Math.random()*3;p.vx=(Math.random()-.5)*80;p.vy=-40-Math.random()*60;break;
  case'glint':p.L=2+Math.random()*2;break;
  case'snow':p.y=fresh?y:IY0-6;p.vy=16+Math.random()*16;p.big=Math.random()<.2;p.L=30;break;
  case'mist':p.vx=6+Math.random()*6;p.L=18;break;
  case'ember':p.y=fresh?y:IY1+6;p.vy=-16-Math.random()*18;p.vx=(Math.random()-.5)*10;p.L=12;break;
  case'ash':p.y=fresh?y:IY0-6;p.vy=8+Math.random()*8;p.vx=(Math.random()-.5)*8;p.L=24;break}
 return p}
function ambParts(dt){const f=Math.min(9,Math.max(1,G.floor||1)),key=f+':'+G.cur+':'+COLS;if(AMB.room!==key){AMB.room=key;AMB.parts=[];for(const[k,n]of AMBK[f])for(let i=0;i<n;i++)AMB.parts.push(ambNew(k,true))}
 for(let i=0;i<AMB.parts.length;i++){const p=AMB.parts[i];if(p.wait>0){p.wait-=dt;continue}p.l+=dt;
  if(p.k==='fly'){p.x+=Math.sin(p.ph+p.l*.9)*14*dt;p.y+=Math.cos(p.ph*1.3+p.l*.7)*10*dt}
  else{p.x+=(p.vx+(p.k==='leaf'||p.k==='snow'||p.k==='ash'?Math.sin(p.ph+p.l*1.6)*14:Math.sin(p.ph+p.l)*3))*dt;p.y+=p.vy*dt;if(p.k==='spark')p.vy+=160*dt}
  const out=p.x<IX0-40||p.x>IX1+40||p.y<IY0-20||p.y>IY1+20;if(p.l>p.L||(out&&p.k!=='bat')||(p.k==='bat'&&(p.x<IX0-40||p.x>IX1+40)&&p.l>1))AMB.parts[i]=ambNew(p.k,false)}}
function drawAmbParts(t){const P2=(x,y,c,s=1)=>{ctx.fillStyle=c;ctx.fillRect(aps(x),aps(y),APX*s,APX*s)};ctx.save();
 for(const p of AMB.parts){if(p.wait>0)continue;const fade=Math.min(1,p.l/1.2)*Math.min(1,(p.L-p.l)/1.2);let a=Math.max(0,fade);
  switch(p.k){
   case'dust':ctx.globalAlpha=.4*a*(.5+.5*Math.sin(t*2+p.ph));P2(p.x,p.y,'#ffe8b0');break;
   case'blue':ctx.globalAlpha=.45*a*(.5+.5*Math.sin(t*2+p.ph));P2(p.x,p.y,'#9ad8ff');break;
   case'bat':{ctx.globalAlpha=.85;const fl=Math.floor(t*10+p.ph)%2,x=aps(p.x),y=aps(p.y+Math.sin(p.l*7)*6),s=p.vx<0?-1:1,F=fl?['x...x','.xxx.','..x..']:['.....','xxxxx','..x..'];
    for(let r=0;r<3;r++)for(let c=0;c<5;c++)if(F[r][c]==='x')P2(x+(c-2)*APX*s,y+r*APX,'#1a1424');ctx.globalAlpha=.9;P2(x+APX*s,y+APX,'#ff5a5a');break}
   case'drip':{const q=p.l/p.L;if(q<.55){const k=q/.55;ctx.globalAlpha=.85;P2(p.x,p.y-70*(1-k)-APX,'#c8ecff');P2(p.x,p.y-70*(1-k),'#6ab4e8')}else{const k=(q-.55)/.45;ctx.globalAlpha=.8*(1-k);for(const[dx,dy]of[[-1,0],[1,0],[-1,-1],[1,-1]])P2(p.x+dx*APX*(1+k*2),p.y+dy*APX*(1+k),'#8ad0ff');ctx.globalAlpha=.35*(1-k);ctx.fillStyle='#8ad0ff';const rw=aps(6+k*18);ctx.fillRect(aps(p.x)-rw,aps(p.y)+APX,rw*2,APX)}break}
   case'spore':ctx.globalAlpha=.5*a*(.5+.5*Math.sin(t*1.6+p.ph));P2(p.x,p.y,'#a8ff8a');break;
   case'grey':ctx.globalAlpha=.35*a;P2(p.x,p.y,'#a8a098');break;
   case'purple':{const v=.5+.5*Math.sin(t*2+p.ph);ctx.globalAlpha=.6*a*v;P2(p.x,p.y,'#c88aff');ctx.globalAlpha=.18*a*v;const g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,12);g.addColorStop(0,'#a050e0');g.addColorStop(1,'rgba(160,80,224,0)');ctx.fillStyle=g;ctx.fillRect(p.x-12,p.y-12,24,24);break}
   case'fly':{const v=Math.max(0,Math.sin(t*2.3+p.ph*3));if(v<.15)break;ctx.globalAlpha=v;const g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,14);g.addColorStop(0,'rgba(216,255,138,.45)');g.addColorStop(1,'rgba(216,255,138,0)');ctx.fillStyle=g;ctx.fillRect(p.x-14,p.y-14,28,28);P2(p.x,p.y,'#e8ffb0');break}
   case'leaf':{ctx.globalAlpha=.9*a;const r=Math.floor(t*4+p.ph)%4,c=p.ph>3?'#c87a3a':'#a8682a';if(r===0||r===2){P2(p.x,p.y,c);P2(p.x+APX,p.y,c);P2(p.x+APX*2,p.y-APX,'#e0a050')}else{P2(p.x,p.y,c);P2(p.x,p.y+APX,'#7a4a20')}break}
   case'smoke':{const k=p.l/p.L;ctx.globalAlpha=.28*a*(1-k*.5);P2(p.x,p.y,'#8a8494',k>.5?2:1);break}
   case'spark':{ctx.globalAlpha=1-p.l/p.L;P2(p.x,p.y,p.l<.2?'#fff6a0':'#ff9a3d');break}
   case'glint':{const s=Math.sin(p.l/p.L*Math.PI);ctx.globalAlpha=s;P2(p.x,p.y,'#ffffff');if(s>.6){ctx.globalAlpha=s*.7;P2(p.x-APX,p.y,'#9ad8ff');P2(p.x+APX,p.y,'#9ad8ff');P2(p.x,p.y-APX,'#9ad8ff');P2(p.x,p.y+APX,'#9ad8ff')}break}
   case'snow':ctx.globalAlpha=.85*a;P2(p.x,p.y,'#f4f8ff',p.big?2:1);break;
   case'mist':{ctx.globalAlpha=.07*a;ctx.fillStyle='#c8e4ff';const x=aps(p.x),y=aps(p.y);for(let k=0;k<6;k++)ctx.fillRect(x+k*APX*4,y+((k%2)*APX),APX*10,APX*2);break}
   case'ember':ctx.globalAlpha=.85*a;P2(p.x,p.y,Math.sin(p.ph+t*6)>0?'#ffb040':'#ff6a2d');break;
   case'ash':ctx.globalAlpha=.4*a;P2(p.x,p.y,'#9a9098');break}}
 ctx.restore()}
