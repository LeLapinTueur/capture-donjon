/* Capture Donjon — jeu/geant-anneloss.js */
/* Anneloss, le serpent sans fin (moteur : jeu/geant-combat.js) :
   · Os revenants : un éventail d'os part, ralentit, puis revient vers lui.
   · Vertèbres : des files d'os traversent la salle en ondulant (trajet annoncé).
   · Coup de queue : le sol craque autour de lui, puis plus loin.
   · Étreinte : un anneau de vertèbres se referme sur toi en tournant. Une seule est FÊLÉE (elle brille) : la casser à temps
     brise l'anneau et l'assomme (affaibli). Sinon l'anneau se referme et éclate. En colère : deux vertèbres fêlées. */
GTD.anneloss={id:'anneloss',tys:['dragon','roche'],n:'Anneloss',sub:'Le serpent sans fin',ty:'dragon',acc:'#c8b48a',eb:'#e6d8b8',rows:{repos:0,serre:1,crache:2,brise:3},poses:{os:'crache',files:'repos',queue:'repos'},roar:'crache',weak:'brise',weakT:4.8,weakMsg:'Brisé ! Frappe !',count:'Brisé',hpK:50,intro:'chute',fast:['serre'],noRage:['serre'],port:[16,0,48,38],
 win:'Ses os s\'éparpillent. Le serpent a enfin trouvé sa fin.',lose:'Anneloss t\'a refermé dans ses anneaux…',
 init(F){F.files=[];F.an=null;F.n=0},clear(F){F.files=[];F.an=null},onRage(F){F.files=[]},
 next(F){if(F.n>=2){F.n=0;return'serre'}F.n++;return pick(['os','files','queue'].filter(k=>k!==F.last))},
 objHit(F,o,b){if(!o.fe){atkSnd('tink',o.x,o.y,.25);return}o.q-=b.dmg||1;atkSnd('blip',o.x,o.y,.15);if(o.q>0)return;burst(o.x,o.y,'#fff4dc',20,220);burst(o.x,o.y,'#7af0e0',16,180);atkSnd('chime',o.x,o.y);o.fe=0;gtDel(o);if(gtObjs('vert').some(v=>v.fe)){txt(o.x,o.y-34,'Encore une !','#7af0e0');return}for(const v of gtObjs('vert')){burst(v.x,v.y,'#e6d8b8',8,170);gtDel(v)}F.an=null;gtStun(F,F.e)},
 note:F=>F.an?'casse la vertèbre fêlée !':'',bar(F){const L=gtObjs('vert').filter(v=>v.fe);return F.an?{l:'Vertèbre fêlée',q:L.reduce((s,v)=>s+Math.max(0,v.q/v.q0),0)/(F.an.nf||1)}:null},
 cam:F=>F.an?[F.an.x*.75+F.e.x*.25,F.an.y*.75+F.e.y*.25]:null,
 lights:F=>[...gtObjs('vert').filter(v=>v.fe).map(v=>[v.x/3,v.y/3,34,.9]),...(F.an?[[F.an.x/3,F.an.y/3,90,.5]]:[])],
 bone(F,e,a,v){const b=gtShot(e,a,v,9,5,'#fff0cc');b.os=1;b.v0=v;b.a0=a;b.age=0;return b},
 step(F,e,dt){for(const b of G.eb)if(b.os){b.age+=dt;const u=b.age,s=b.v0*(1-u/.95);b.vx=Math.cos(b.a0)*s;b.vy=Math.sin(b.a0)*s;if(u>.95){const h=Math.atan2(e.y-b.y,e.x-b.x),w=Math.min(330,(u-.95)*420);b.vx=Math.cos(h)*w;b.vy=Math.sin(h)*w;if(dist(b.x,b.y,e.x,e.y)<46){b.l=0;b.imp=1}}}
  for(const q of F.files){q.t+=dt;if(q.t<q.w)continue;const L=gtFile(q);for(const[x,y]of L)if(dist(x,y,P.x,P.y)<19+P.r-5){hurt('dragon',e.lvl,e);if(F.ph!=='fight')return;break}}F.files=F.files.filter(q=>(q.t-q.w)*q.v<q.len+q.n*30)},
 ai:{
  os(F,e){const N=F.rage?4:3,g=F.rage?.5:.7;if(F.s<.45)return;if(F.k<N&&F.s-.45>F.k*g){const n=F.k++,a=gtAim(e.x,e.y+4),m=F.rage?9:7;F.gulp=.14;atkSnd('whoosh',e.x,e.y,.6);for(let i=0;i<m;i++)gtD().bone(F,e,a+(i-(m-1)/2)*.3+(n%2?.15:0),rnd(520,560)+n*30)}if(F.s>1.5+N*g)gtRest(F,.8)},
  files(F,e){if(!F.k){F.k=1;atkSnd('rumble',null,null,.7);const N=F.rage?3:2,h=Math.random()<.5;for(let i=0;i<N;i++){const s=i%2?1:-1,o=h?clamp(P.y+(i-(N-1)/2)*165,IY0+60,IY1-60):clamp(P.x+(i-(N-1)/2)*190,IX0+60,IX1-60);F.files.push({h,s,o,t:-i*.35,w:.95,v:F.rage?430:350,n:11,len:h?IX1-IX0:IY1-IY0,p:rnd(0,6)})}}if(F.s>(F.rage?2:2.4))gtRest(F,.9)},
  queue(F,e){if(F.s<.4){F.sq=.18;return}if(!F.k){F.k=1;F.sq=.28;atkSnd('whoosh',e.x,e.y);const W=F.rage?3:2;for(let j=0;j<W;j++){const q=120+j*88,n=Math.round(q*2*Math.PI/62),o=rnd(0,6);for(let i=0;i<n;i++){const a=o+i*2*Math.PI/n,x=e.x+Math.cos(a)*q,y=e.y+20+Math.sin(a)*q;if(x>IX0+8&&x<IX1-8&&y>IY0+8&&y<IY1-8)strike(x,y,33,.75+j*.42,'dragon',e.lvl,'fente')}}}if(F.s>1.9)gtRest(F,.8)},
  serre(F,e,dt){if(!F.k){F.k=1;const n=15,nf=F.rage?2:1,x=clamp(P.x,IX0+215,IX1-215),y=clamp(P.y,IY0+180,IY1-180),q0=F.dps*(F.rage?.75:1.15);F.an={x,y,r:235,a:rnd(0,6),d:pick([-1,1]),nf,sh:1.2};const f0=Math.floor(Math.random()*n);for(let i=0;i<n;i++)gtObj('vert',x+Math.cos(F.an.a+i*2*Math.PI/n)*235,y+Math.sin(F.an.a+i*2*Math.PI/n)*235*.8,25,{i,n,fe:i===f0||nf>1&&i===(f0+7)%n?1:0,q:q0,q0});cryGt(.8)}
   const A=F.an;if(!A)return;/* il glisse hors de l'anneau */{let bx=e.x,by=e.y,bs=-1e9;for(let i=0;i<8;i++){const x=clamp(A.x+Math.cos(i*.785)*350,IX0+100,IX1-100),y=clamp(A.y+Math.sin(i*.785)*330,IY0+60,IY1-80),s=Math.min(330,Math.hypot(x-A.x,(y+16-A.y)/.8))*2-dist(x,y,e.x,e.y)*.5;if(s>bs){bs=s;bx=x;by=y}}const d=dist(e.x,e.y,bx,by)||1,v=Math.min(d,330*dt);e.x+=(bx-e.x)/d*v;e.y+=(by-e.y)/d*v}const T=F.rage?4.6:5,u=clamp((F.s-.9)/T,0,1);A.r=235-175*u;A.a+=A.d*dt*(F.rage?.85:.62);for(const v of gtObjs('vert')){const a=A.a+v.i*2*Math.PI/v.n;v.x=A.x+Math.cos(a)*A.r;v.y=A.y+Math.sin(a)*A.r*.8;v.r=25-6*u}
   const px=P.x-A.x,py=(P.y-A.y)/.8,d=Math.hypot(px,py)||1;if(d<A.r+44&&d>A.r-27&&F.s>.5){if(F.s>.9)hurt('dragon',e.lvl,e);if(F.ph!=='fight')return;const s=d<A.r?-1:1;moveP(px/d*s*300*dt,py/d*s*300*dt)}
   if(F.s>A.sh&&u<.85){A.sh=F.s+(F.rage?.75:1);const h=gtAim(e.x,e.y+4);for(let i=-1;i<2;i+=2)gtShot(e,h+i*.16,190,8,4)}
   if(u>=1){for(const v of gtObjs('vert')){const a=Math.atan2(v.y-A.y,v.x-A.x);burst(v.x,v.y,'#e6d8b8',6,150);gtShotAt(v.x,v.y,a,210,8,4);gtDel(v)}atkSnd('thud',A.x,A.y);G.shake=.4;const k=d<78;F.an=null;if(k)hurt('dragon',e.lvl,e);if(F.ph!=='fight')return;gtRest(F,.8)}}},
 objDraw(o,t){gtVert(o.x,o.y,o.r,o.i,o.flash>0&&o.fe,o.fe?1-o.q/o.q0:-1,t)},
 under(F,e,t){for(const q of F.files)if(q.t<q.w){const a=.55+.4*Math.abs(Math.sin(t*10));ctx.fillStyle=`rgba(255,176,122,${a})`;for(let d=0;d<q.len;d+=15){const[x,y]=gtPath(q,d);ctx.fillRect(GR(x)-3,GR(y)-3,q.s>0?9:9,6)}const[x,y]=gtPath(q,0),X=q.h?x+q.s*24:x,Y=q.h?y:y+q.s*24;ctx.fillStyle='#ff5040';for(let k=0;k<4;k++)q.h?ctx.fillRect(GR(X+q.s*k*3),GR(Y)-(3-k)*3,3,(3-k)*6+3):ctx.fillRect(GR(X)-(3-k)*3,GR(Y+q.s*k*3),(3-k)*6+3,3)}},
 over(F,e,t){for(const q of F.files)if(q.t>=q.w){const L=gtFile(q);L.reverse().forEach(([x,y],i)=>gtVert(x,y,i===L.length-1?24:19,i,false,-1,t))}}};
/* file de vertèbres : trajet ondulé d'un bord à l'autre */
function gtPath(q,d){const o=q.o+Math.sin(d/95+q.p)*46;return q.h?[q.s>0?IX0+d:IX1-d,o]:[o,q.s>0?IY0+d:IY1-d]}
function gtFile(q){const D=(q.t-q.w)*q.v,L=[];for(let i=0;i<q.n;i++){const d=D-i*30;if(d>=0&&d<=q.len)L.push(gtPath(q,d))}return L}
/* disque sur la grille de 3 px */
function gtDisc(x,y,r,c,k=1){ctx.fillStyle=c;const X=GR(x),Y=GR(y),n=Math.round(r*k/3);for(let j=-n;j<=n;j++){const w=Math.round(r/3*Math.sqrt(Math.max(0,1-(j/(n+.4))**2)));ctx.fillRect(X-w*3,Y+j*3,(2*w+1)*3,3)}}
function gtVert(x,y,r,i,fl,fe,t){ctx.fillStyle='rgba(3,4,14,.4)';ctx.fillRect(GR(x)-GR(r*.8),GR(y+r*.8),GR(r*1.6)+3,6);const g=fe>=0?.5+.5*Math.sin(t*9):0;if(fe>=0)gtDisc(x,y,r+9,`rgba(122,240,224,${.2+.25*g})`);
 /* épine */ctx.fillStyle='#1c1418';ctx.fillRect(GR(x)-6,GR(y-r)-9,15,12);ctx.fillStyle=i%3?'#cdba92':'#c86a4a';ctx.fillRect(GR(x)-3,GR(y-r)-6,9,9);
 gtDisc(x,y,r+1,'#1c1418');gtDisc(x,y,r-3,fl?'#ffffff':fe>=0?'#4ad0c0':i%4===3?'#635658':'#ab9470');gtDisc(x-2,y-3,r-7,fl?'#ffffff':fe>=0?'#a8fff0':i%4===3?'#80706c':'#e6d8b8');gtDisc(x+1,y+1,r*.3,'#4e4038');
 if(fe>=0){ctx.fillStyle='#143c44';const n=2+Math.round(4*fe);for(let k=0;k<n;k++)ctx.fillRect(GR(x-r*.5+k*r*.26),GR(y-r*.4+(k%2?6:0)+k*3),6,3)}}
