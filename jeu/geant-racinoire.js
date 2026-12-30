/* Capture Donjon — jeu/geant-racinoire.js */
/* Racinoire, le gardien enraciné (moteur : jeu/geant-combat.js) :
   · Terrier : il s'enfonce et te suit sous terre. Quand la butte affleure, on peut lui tirer dessus : assez touché, il est
     DÉTERRÉ, son cœur vert à nu (affaibli). Sinon il surgit sous tes pieds. Il plonge plus profond par moments (fissures).
   · Racines : elles sortent là où tu marches, l'une après l'autre. · Haie : un mur de racines avec un seul passage traverse
     la salle. · Feuilles : deux spirales qui tournent.
   · En colère : terrier plus rapide, il laisse des racines derrière lui, haies plus serrées. */
GTD.racinoire={id:'racinoire',tys:['plante','spectre'],n:'Racinoire',sub:'Le gardien enraciné',ty:'plante',acc:'#7ad15a',eb:'#7ad15a',rows:{repos:0,terre:1,racines:2,coeur:3},poses:{haie:'racines',feuilles:'racines',surgit:'terre'},roar:'racines',weak:'coeur',weakT:4.8,weakMsg:'Déterré ! Vise le cœur !',count:'Déterré',hpK:50,intro:'lueur',fast:['terre'],noRage:['terre','surgit'],port:[16,2,48,38],
 win:'Ses racines se détendent. Il s\'endort, le cœur léger.',lose:'Racinoire t\'a planté là…',
 init(F){F.pou=[];F.haies=[];F.n=0;F.need=F.dps*1.5;F.fill=0},clear(F){F.pou=[];F.haies=[];F.gone=false},onRage(F){F.haies=[]},
 next(F){if(F.n>=2){F.n=0;return'terre'}F.n++;return pick(['racines','haie','feuilles'].filter(k=>k!==F.last))},
 hit(F,t,b,g){if(F.st==='terre'){b.l=0;b.imp=1;if(F.gone)return null;F.fill+=b.dmg||1;t.flash=.1;atkSnd('blip',t.x,t.y,.12);burst(b.x??t.x,b.y??t.y,'#8a5026',4,120);return null}return F.st==='surgit'?null:g?2:.75},
 note:F=>F.st==='terre'?(F.gone?'où va-t-il sortir ?':'tire sur la butte !'):'',bar:F=>F.st==='terre'?{l:'Déterrer',q:F.fill/F.need}:null,
 lights:F=>F.pou.map(q=>[q.x/3,q.y/3,14,.35]),
 root(F,x,y,T,r=32){strike(x,y,r,T,'plante',F.e.lvl,'racine');F.pou.push({x,y,t:-T,s:Math.random()*6,r})},
 step(F,e,dt){for(const q of F.pou)q.t+=dt;F.pou=F.pou.filter(q=>q.t<.65);
  for(const h of F.haies){h.t+=dt;if(h.t<.9)continue;h.d+=h.v*dt;const c=h.h?IX0+(h.s>0?h.d:IX1-IX0-h.d):IY0+(h.s>0?h.d:IY1-IY0-h.d),a=h.h?P.x:P.y,o=h.h?P.y:P.x;if(Math.abs(a-c)<14+P.r-6&&Math.abs(o-h.g)>h.w){hurt('plante',e.lvl,e);if(F.ph!=='fight')return}}F.haies=F.haies.filter(h=>h.d<(h.h?IX1-IX0:IY1-IY0))},
 ai:{
  racines(F,e){const N=F.rage?14:10,g=F.rage?.2:.27;if(F.s<.4)return;while(F.k<N&&F.s-.4>F.k*g){const n=F.k++;gtD().root(F,P.x,P.y,.62,34);if(n%3===2)for(let i=0;i<(F.rage?3:2);i++){const a=rnd(0,6.28),q=rnd(80,190);gtD().root(F,clamp(P.x+Math.cos(a)*q,IX0+20,IX1-20),clamp(P.y+Math.sin(a)*q,IY0+20,IY1-20),.75,34)}}if(F.s>1.2+N*g)gtRest(F,.8)},
  haie(F,e){const N=F.rage?3:2,g=F.rage?1.05:1.35;if(F.k<N&&F.s>.3+F.k*g){const n=F.k++,h=(n+(F.hh??=Math.round(Math.random())))%2===0,lo=h?IY0:IX0,hi=h?IY1:IX1,w=F.rage?62:74;atkSnd('rumble',null,null,.7);F.haies.push({h,s:pick([-1,1]),d:0,v:F.rage?285:235,t:0,g:clamp((h?P.y:P.x)+rnd(-230,230),lo+w+10,hi-w-10),w})}if(F.k>=N&&F.s>.3+N*g+1.9){F.hh=null;gtRest(F,.5)}},
  feuilles(F,e){const D=F.rage?3.2:2.8,g=F.rage?.1:.125;if(F.s<.4)return;while(F.s-.4>F.k*g&&F.s<.4+D){const n=F.k++,a=n*.29*(F.rage&&n>16?-1:1);for(let i=0;i<(F.rage?3:2);i++)gtShot(e,a+i*2*Math.PI/(F.rage?3:2),165,8,5);if(n%4===0)atkSnd('wind',e.x,e.y,.2)}if(F.s>.8+D)gtRest(F,.8)},
  terre(F,e,dt){const T=F.rage?6:6.4;if(!F.k){F.k=1;F.fill=0;F.gone=false;F.vt=0;atkSnd('rumble',e.x,e.y,.9);G.shake=.25;burst(e.x,e.y+60,'#8a5026',26,190)}if(F.s<.5)return;F.vt+=dt;const c=F.rage?1.75:2,on=F.vt%c<c*.62;
   if(on===F.gone){F.gone=!on;burst(e.x,e.y+60,'#60341a',14,150);atkSnd(on?'thud':'whoosh',e.x,e.y,.4)}e.under=F.gone;
   const tx=P.x,ty=P.y-30,d=dist(e.x,e.y,tx,ty)||1,v=F.gone?(F.rage?235:200):(F.rage?95:78);if(d>(F.gone?130:20)){e.x+=(tx-e.x)/d*v*dt;e.y+=(ty-e.y)/d*v*dt}F.tr=(F.tr||0)+v*dt;if(F.tr>34){F.tr=0;F.fx.push({x:e.x+rnd(-30,30),y:e.y+75+rnd(-8,8),vx:0,vy:rnd(-40,-10),t:.6,c:pick(['#60341a','#8a5026']),w:9});if(F.rage&&!F.gone&&Math.random()<.35)gtD().root(F,e.x+rnd(-60,60),e.y+80,.8)}
   if(F.fill>=F.need){F.gone=false;e.under=false;burst(e.x,e.y+40,'#8a5026',40,300);atkSnd('rumble',e.x,e.y,1);gtStun(F,e);return}
   if(F.s>T){F.gone=true;e.under=true;F.sx=clamp(P.x,IX0+110,IX1-110);F.sy=clamp(P.y,IY0+100,IY1-70);gtGo('surgit');atkSnd('rumble',null,null,1);strike(F.sx,F.sy,98,.95,'plante',e.lvl,'fente')}},
  surgit(F,e){if(F.s<.95){F.gone=true;e.under=true;G.shake=Math.max(G.shake,.12);return}if(!F.k){F.k=1;e.x=F.sx;e.y=clamp(F.sy-30,IY0+60,IY1-80);F.gone=false;e.under=false;F.pose='racines';F.sq=.28;burst(e.x,e.y+60,'#8a5026',40,300);const n=F.rage?16:12,o=Math.random();for(let i=0;i<n;i++)gtShot(e,o+i*2*Math.PI/n,F.rage?190:165,8,5);if(F.rage)for(let i=0;i<8;i++)gtD().root(F,e.x+Math.cos(i*.785)*150,e.y+20+Math.sin(i*.785)*150,.6)}if(F.s>1.5)gtRest(F,1)}},
 under(F,e,t){if(F.gone){/* fissures au-dessus de lui */const x=F.st==='surgit'?F.sx:e.x,y=F.st==='surgit'?F.sy:e.y+70;ctx.fillStyle='rgba(96,52,26,.8)';for(let i=0;i<12;i++){const a=i*.524+Math.sin(i*7)*.2,q=16+(i*13+Math.floor(t*8)*5)%26;ctx.fillRect(GR(x+Math.cos(a)*q*1.5),GR(y+Math.sin(a)*q*.7),9,3)}ctx.fillStyle='#4ae08a';if(Math.sin(t*9)>.2)ctx.fillRect(GR(x)-3,GR(y),6,3)}
  for(const h of F.haies)if(h.t<.9){const c=h.h?(h.s>0?IX0+6:IX1-18):(h.s>0?IY0+6:IY1-18);ctx.fillStyle=`rgba(255,80,64,${.35+.35*Math.sin(t*22)})`;h.h?ctx.fillRect(c,IY0,12,IY1-IY0):ctx.fillRect(IX0,c,IX1-IX0,12);ctx.fillStyle='rgba(122,240,224,.28)';h.h?ctx.fillRect(IX0,GR(h.g-h.w),IX1-IX0,GR(h.w*2)):ctx.fillRect(GR(h.g-h.w),IY0,GR(h.w*2),IY1-IY0)}},
 strike(){},
 over(F,e,t){for(const q of F.pou)if(q.t>0)gtRoot(q.x,q.y,Math.min(1,q.t/.09)*(q.t>.45?1-(q.t-.45)/.2:1),q.s,1);
  for(const h of F.haies){if(h.t<.9)continue;const c=h.h?(h.s>0?IX0+h.d:IX1-h.d):(h.s>0?IY0+h.d:IY1-h.d),lo=h.h?IY0:IX0,hi=h.h?IY1:IX1;for(let o=lo+12;o<hi;o+=24){if(Math.abs(o-h.g)<h.w)continue;const x=h.h?c:o,y=h.h?o:c;gtRoot(x,y+6,.72+.14*Math.sin(t*12+o),o,.8)}ctx.fillStyle='#7af0e0';for(const s of[-1,1]){const o=h.g+s*h.w;h.h?ctx.fillRect(GR(c)-3,GR(o)-3,9,9):ctx.fillRect(GR(o)-3,GR(c)-3,9,9)}}}};
/* racine pointue qui sort du sol, avec une feuille */
function gtRoot(x,y,k,s,z){if(k<=.05)return;const X=GR(x),Y=GR(y)+9,n=Math.round(17*k*z);ctx.fillStyle='#1e100a';ctx.fillRect(X-15,Y,33,6);ctx.fillStyle='#60341a';ctx.fillRect(X-12,Y-3,27,6);for(let j=0;j<n;j++){const w=Math.max(0,Math.round(3.2*(1-j/n))),o=Math.round(Math.sin(j*.45+s)*1.4),x0=X+(o-w)*3;ctx.fillStyle='#1e100a';ctx.fillRect(x0-3,Y-j*3,(2*w+3)*3,3);ctx.fillStyle='#8a5026';ctx.fillRect(x0,Y-j*3,(2*w+1)*3,3);ctx.fillStyle='#d89a56';ctx.fillRect(x0,Y-j*3,3,3)}if(n>9){ctx.fillStyle='#4a9a3c';ctx.fillRect(X+6,Y-24,12,6);ctx.fillStyle='#7ad15a';ctx.fillRect(X+9,Y-27,9,3)}}
