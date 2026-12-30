/* Capture Donjon — jeu/geant-miroitelle.js */
/* Miroitelle, la reine des reflets (moteur : jeu/geant-combat.js) :
   · Plumes : des rosaces de plumes de verre. · Rayon : un trait te vise, puis la lumière part et rebondit sur les bords.
   · Renvoi : ses miroirs brillent, chaque tir reçu repart vers toi. Il faut arrêter de tirer.
   · Reflets : elle disparaît et revient avec deux copies. Seule la vraie a une ombre. Une copie frappée éclate en morceaux
     de verre ; la vraie, assez touchée, se FÊLE (affaiblie). Trop tard : les copies tirent toutes ensemble.
   · En colère : trois copies, un rayon qui rebondit deux fois. */
GTD.miroitelle={id:'miroitelle',tys:['fee','psy'],n:'Miroitelle',sub:'La reine des reflets',ty:'psy',fem:true,acc:'#f08ac8',eb:'#ffaede',rows:{repos:0,reflets:1,eclat:2,fele:3},poses:{rayon:'repos',plumes:'repos',renvoi:'eclat',cache:'repos'},roar:'eclat',weak:'fele',weakT:4.8,weakMsg:'Fêlée ! Frappe !',count:'Fêlée',hpK:52,intro:'lueur',hover:6,fast:['eclat','renvoi'],noRage:['reflets','cache'],port:[16,8,48,38],
 win:'Ses miroirs ne montrent plus que les étoiles.',lose:'Tu es resté dans le miroir…',
 init(F){F.beams=[];F.seen=0;F.n=0},clear(F){F.beams=[];F.gone=false},onRage(F){F.beams=[];for(const o of gtObjs('reflet'))gtDel(o)},
 next(F){if(F.n>=(F.last==='reflets'?3:2)){F.n=0;return'cache'}F.n++;return pick(['plumes','rayon','renvoi'].filter(k=>k!==F.last))},
 hit(F,t,b,g){if(F.st==='cache')return null;if(F.st==='renvoi'&&F.s>.45){b.l=0;b.imp=1;if(!(F.rc>0)){F.rc=.15;const a=gtAim(t.x,t.y)+rnd(-.12,.12);gtShot(t,a,250,8,4,'#a8ecff');atkSnd('chime',t.x,t.y,.2);burst(b.x??t.x,b.y??t.y,'#dcfbff',5,130)}return null}
  if(F.st==='reflets'){F.seen+=b.dmg;if(F.seen>=F.dps*.95){for(const o of gtObjs('reflet')){burst(o.x,o.y,'#a8ecff',26,240);gtDel(o)}gtStun(F,t);atkSnd('chime');return 1}return.6}return g?2:.75},
 objHit(F,o,b){o.q=(o.q||0)+b.dmg;if(o.q<F.dps*.28)return;burst(o.x,o.y,'#a8ecff',34,280);burst(o.x,o.y,'#ffffff',14,200);atkSnd('chime',o.x,o.y);txt(o.x,o.y-100,'Un reflet !','#a8ecff');const n=F.rage?16:12,a0=Math.random()*6.28;for(let i=0;i<n;i++)gtShotAt(o.x,o.y+4,a0+i*2*Math.PI/n,185,8,4,'#a8ecff');gtDel(o)},
 note:F=>F.st==='renvoi'?'elle renvoie tes tirs !':F.st==='reflets'?'laquelle est la vraie ?':'',
 cam:F=>F.st==='reflets'||F.st==='cache'||gtObjs('reflet').length?[CX,CY-10]:null,
 lights:F=>gtObjs('reflet').map(o=>[o.x/3,(o.y-10)/3,70,.9]),
 step(F,e,dt){F.rc=Math.max(0,(F.rc||0)-dt);for(const B of F.beams){B.t-=dt;if(B.t<=0&&!B.on){B.on=1;B.t=.32;atkSnd('zap',B.p[0][0],B.p[0][1]);G.shake=Math.max(G.shake,.15)}else if(B.t<=0)B.end=1;else if(B.on&&!B.hit&&B.p.some((q,i)=>i&&gtSeg(P.x,P.y,...B.p[i-1],...q)<P.r+9)){B.hit=1;hurt('psy',e.lvl,e);if(F.ph!=='fight')return}else if(!B.on&&B.t>.32&&B.o)B.p=gtRay(B.o.x,B.o.y+20,gtAim(B.o.x,B.o.y+20)+B.d,B.n)}F.beams=F.beams.filter(b=>!b.end)},
 fire(F,o,d,T){const n=F.rage?2:1;F.beams.push({o,d,n,t:T,T,p:gtRay(o.x,o.y+20,gtAim(o.x,o.y+20)+d,n)})},
 ai:{
  repos(F,e,dt){F.pose='repos';F.cd-=dt;const tx=clamp(P.x+Math.sin(performance.now()/1300)*170,IX0+130,IX1-130),ty=clamp(P.y-210,IY0+110,IY1-190);e.x+=clamp(tx-e.x,-1,1)*70*dt;e.y+=clamp(ty-e.y,-1,1)*46*dt;if(F.cd<=0)gtNext()},
  plumes(F,e){const N=F.rage?6:4,g=F.rage?.42:.6;if(F.s<.4)return;if(F.k<N&&F.s-.4>F.k*g){const n=F.k++,m=F.rage?16:14;F.gulp=.14;atkSnd('chime',e.x,e.y,.3);for(let i=0;i<m;i++){const a=i*2*Math.PI/m+n*.2,v=125+45*Math.abs(Math.sin(i*Math.PI*2.5/m*2));gtShot(e,a,v,8,6)}}if(F.s>.6+N*g)gtRest(F,.8)},
  rayon(F,e){const N=F.rage?4:3,g=F.rage?.62:.85;F.pose=F.s>.2?'eclat':'repos';if(F.k<N&&F.s>.25+F.k*g){F.k++;gtD().fire(F,e,0,.85)}if(F.s>.25+N*g+.9)gtRest(F,.7)},
  renvoi(F,e){if(!F.k){F.k=1;gtSay(e,'Ses miroirs s\'illuminent…','#a8ecff');atkSnd('warble')}if(F.s>.9+(F.k-1)*.75&&F.k<4){F.k++;const a=gtAim(e.x,e.y+4);for(let i=-1;i<2;i++)gtShot(e,a+i*.32,185,8,5)}if(F.s>3)gtRest(F,.5)},
  cache(F,e){F.al=clamp(1-F.s/.35,0,1);e.under=true;if(!F.k){F.k=1;atkSnd('whoosh',e.x,e.y);burst(e.x,e.y,'#ffaede',30,220);burst(e.x,e.y,'#a8ecff',20,160)}if(F.s>.35)F.gone=true;if(F.s<.8)return;
   const n=F.rage?4:3,a0=rnd(0,6.28),L=[...Array(n)].map((_,i)=>({x:clamp(CX+Math.cos(a0+i*2*Math.PI/n)*265,IX0+120,IX1-120),y:clamp(CY-20+Math.sin(a0+i*2*Math.PI/n)*150,IY0+105,IY1-125)})),k=Math.floor(Math.random()*n);F.al=1;F.gone=false;e.under=false;gtGo('reflets');F.seen=0;F.ctr=L.map((_,i)=>a0+i*2*Math.PI/n);F.me=k;L.forEach((q,i)=>{burst(q.x,q.y,'#ffffff',22,200);if(i===k){e.x=q.x;e.y=q.y}else gtObj('reflet',q.x,q.y,62,{i})});atkSnd('chime')},
  reflets(F,e,dt){const w=(F.rage?.3:.2)*F.s,put=(o,i)=>{const a=F.ctr[i]+w;o.x+=(clamp(CX+Math.cos(a)*265,IX0+120,IX1-120)-o.x)*Math.min(1,dt*4);o.y+=(clamp(CY-20+Math.sin(a)*150,IY0+105,IY1-125)-o.y)*Math.min(1,dt*4)};put(e,F.me);const L=gtObjs('reflet');for(const o of L){put(o,o.i);if(dist(o.x,o.y+16,P.x,P.y)<o.r+P.r-4){hurt('psy',e.lvl,e);if(F.ph!=='fight')return;const d=dist(P.x,P.y,o.x,o.y+16)||1;moveP((P.x-o.x)/d*260*dt,(P.y-o.y-16)/d*260*dt)}}
   const g=F.rage?.75:1;if(F.s>1.1+F.k*g){const A=[e,...L].sort((a,b)=>(a.i??F.me)-(b.i??F.me)),o=A[F.k++%A.length],a=gtAim(o.x,o.y+4);for(let i=-1;i<2;i++)gtShotAt(o.x,o.y+4,a+i*.3,180,8,5)}
   if(F.s>7){for(const o of[e,...L])gtD().fire(F,o,0,.9);for(const o of L)o.bye=1;gtGo('eclat')}},
  eclat(F,e){if(F.s>1.35){for(const o of gtObjs('reflet')){burst(o.x,o.y,'#a8ecff',18,180);gtDel(o)}gtRest(F,.7)}}},
 objDraw(o,t,F){gtSprite('miroitelle',F.pose,o.x,o.y-6-Math.sin(t*2.6)*6,{f:Math.floor(t*(F.st==='eclat'?9:F.rage?7:5))%4,a:1,wh:o.flash>0?.32:0})},
 over(F,e,t){for(const B of F.beams){const L=B.p,seg=(w,c)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke()};if(!B.on){ctx.setLineDash([9,9]);ctx.lineDashOffset=-t*90;seg(3,B.t<.32?(Math.sin(t*40)>0?'#ff5040':'#ffffff'):'rgba(168,236,255,.75)');ctx.setLineDash([])}else{const k=Math.min(1,B.t/.12);seg(GR(30*k)+3,'rgba(240,138,200,.55)');seg(GR(18*k)+3,'#a8ecff');seg(GR(6*k)+3,'#ffffff')}for(let i=1;i<L.length-1;i++){ctx.fillStyle='#ffffff';ctx.fillRect(GR(L[i][0])-6,GR(L[i][1])-6,15,15)}}}};
/* distance d'un point à un segment ; trajet d'un rayon avec n rebonds sur les bords de la salle */
function gtSeg(x,y,a,b,c,d){const X=c-a,Y=d-b,k=clamp(((x-a)*X+(y-b)*Y)/(X*X+Y*Y||1),0,1);return dist(x,y,a+k*X,b+k*Y)}
function gtRay(x,y,a,n){const L=[[x,y]];let dx=Math.cos(a),dy=Math.sin(a);for(let i=0;i<=n;i++){const tx=dx>0?(IX1-x)/dx:dx<0?(IX0-x)/dx:1e9,ty=dy>0?(IY1-y)/dy:dy<0?(IY0-y)/dy:1e9,k=Math.min(tx,ty);x+=dx*k;y+=dy*k;L.push([x,y]);if(tx<ty)dx=-dx;else dy=-dy;x+=dx*.01;y+=dy*.01}return L}
