/* Capture Donjon — jeu/geant-enclumor.js */
/* Enclumor, l'enclume qui marche (moteur : jeu/geant-combat.js) :
   · Forge : il frappe le sol, des tas de ferraille tombent du ciel (cercles au sol) et restent là.
   · Tirer sur un tas le chauffe ; plein de chaleur, il devient brûlant et le reste 14 s.
   · Attire : yeux bleus, il aspire toi et toute la ferraille. Un tas froid devient une munition ; un tas BRÛLANT lui explose
     au nez. Deux brûlants dans la même aspiration : SONNÉ (affaibli).
   · Repousse : yeux rouges, il renvoie la ferraille froide et des ondes de choc avec deux ouvertures.
   · Coup de groin : trois fissures partent vers toi. · En colère : ondes plus rapides, un tas de plus. */
GTD.enclumor={id:'enclumor',tys:['acier'],n:'Enclumor',sub:'L\'enclume qui marche',ty:'acier',acc:'#98a2b6',eb:'#aab6cc',rows:{repos:0,attire:1,repousse:2,sonne:3},poses:{forge:'repos',groin:'repos'},roar:'repousse',weak:'sonne',weakT:4.8,weakMsg:'Sonné ! Frappe !',count:'Sonné',hpK:50,intro:'chute',fast:['attire','repousse'],noRage:['attire'],port:[14,6,52,41],
 win:'Sa chaudière s\'éteint. La forêt redevient silencieuse.',lose:'Enclumor t\'a aplati…',
 init(F){F.heat=F.dps*.85;F.fall=[];F.rings=[];F.cold=0;F.cyc=0;F.boom=0},
 clear(F){F.fall=[];F.rings=[]},onRage(F){F.rings=[]},
 next(F){const n=gtObjs('tas').length;if(F.last==='attire')return pick(['groin','forge']);if(n<2&&F.last!=='forge')return'forge';if(F.cyc>=2&&n){F.cyc=0;return'attire'}F.cyc++;return F.last==='onde'?'groin':F.last==='groin'?'onde':pick(['onde','groin'])},
 objHit(F,o,b){if(o.hot>0){o.hot=14;return}o.q+=b.dmg||1;atkSnd('blip',o.x,o.y,.15);if(o.q>=F.heat){o.hot=14;burst(o.x,o.y,'#ff9a3a',18,170);txt(o.x,o.y-34,'Brûlant !','#ffb04a');atkSnd('whoosh',o.x,o.y)}},
 note:F=>F.st==='attire'?(gtObjs('tas').some(o=>o.hot>0)?'la ferraille brûlante arrive…':'il aspire la ferraille !'):'',
 bar(F){const L=gtObjs('tas');return L.length&&!L.some(o=>o.mv)?{l:'Ferraille brûlante',q:L.filter(o=>o.hot>0).length/2}:null},
 lights:F=>gtObjs('tas').filter(o=>o.hot>0||o.q>0).map(o=>[o.x/3,o.y/3,34,o.hot>0?.9:.5*o.q/F.heat]),
 step(F,e,dt){for(const f of F.fall){f.t-=dt;if(f.t<=0&&!f.ok){f.ok=1;gtObj('tas',f.x,f.y,25,{q:0,hot:0,v:f.v});burst(f.x,f.y,'#8a94a8',14,150);G.shake=Math.max(G.shake,.15)}}F.fall=F.fall.filter(f=>!f.ok);
  for(const o of gtObjs('tas'))if(o.hot>0&&!o.mv){o.hot-=dt;if(o.hot<=0){o.q=0;o.hot=0}if(Math.random()<dt*9)F.fx.push({x:o.x+rnd(-14,14),y:o.y-10,vx:rnd(-10,10),vy:rnd(-70,-30),t:.7,c:'#ffb04a'})}
  for(const R0 of F.rings){R0.r+=R0.v*dt;const d=dist(P.x,P.y,R0.x,R0.y);if(!R0.hit&&Math.abs(d-R0.r)<15){const a=Math.atan2(P.y-R0.y,P.x-R0.x);if(!R0.g.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<R0.w)){R0.hit=1;hurt('acier',e.lvl,e);if(F.ph!=='fight')return}}}F.rings=F.rings.filter(q=>q.r<820)},
 wave(F,e,a){(F.rings).push({x:e.x,y:e.y+40,r:50,v:F.rage?270:215,g:[a,a+Math.PI],w:F.rage?.34:.4});atkSnd('thud',e.x,e.y);G.shake=.2;F.sq=.2},
 strike(s,p){if(s.kind!=='tas')return;const y=s.y-(1-p)*(1-p)*560;gtTas(s.x,y,0,0,1)},
 ai:{
  forge(F,e){if(F.s<.45){F.sq=.2;return}if(!F.k){F.k=1;G.shake=.35;atkSnd('rumble',e.x,e.y,1);F.sq=.28;const n=(F.rage?4:3)-gtObjs('tas').length+1,L=gtObjs('tas').map(o=>[o.x,o.y]);for(let i=0;i<Math.max(2,n);i++){let x,y,k=0;do{x=rnd(IX0+90,IX1-90);y=rnd(IY0+80,IY1-80)}while(++k<60&&(dist(x,y,e.x,e.y)<190||dist(x,y,P.x,P.y)<70||L.some(q=>dist(x,y,...q)<120)||isRock(R(),x,y)));L.push([x,y]);const T=1+i*.16;strike(x,y,44,T,'acier',e.lvl,'tas');F.fall.push({x,y,t:T,v:i%3})}}if(F.s>1.6)gtRest(F,.6)},
  groin(F,e,dt){if(F.s<.6){F.sq=.18;F.a=gtAim(e.x,e.y+30);return}const N=11,g=.055;while(F.k<N&&F.s-.6>F.k*g){const n=F.k++;if(!n){atkSnd('thud',e.x,e.y);G.shake=.35;F.sq=.28}const L=F.rage?[-.62,-.31,0,.31,.62]:[-.42,0,.42];for(const d of L){const q=95+n*46,x=e.x+Math.cos(F.a+d)*q,y=e.y+40+Math.sin(F.a+d)*q;if(x>IX0+8&&x<IX1-8&&y>IY0+8&&y<IY1-8)strike(x,y,25,.62,'acier',e.lvl,'fente')}}if(F.s>1.9)gtRest(F,.8)},
  onde(F,e){F.pose=F.s>.35?'repousse':'repos';const N=F.rage?4:3,g=F.rage?.72:.95;if(F.s>.7+F.k*g&&F.k<N){F.k++;F.ga=(F.k===1?gtAim(e.x,e.y+40)+rnd(.35,.7)*pick([-1,1]):F.ga+rnd(.5,.95)*pick([-1,1]));gtD().wave(F,e,F.ga)}if(F.k>=N&&F.s>.7+N*g)gtRest(F,.7)},
  attire(F,e,dt){if(F.s<.8){if(!F.k){F.k=1;F.boom=0;F.cold=0;atkSnd('warble')}return}
   const d=dist(P.x,P.y,e.x,e.y+16)||1,f=F.rage?92:74;if(!P.dash&&d>70)moveP((e.x-P.x)/d*f*dt,(e.y+16-P.y)/d*f*dt);
   for(const o of gtObjs('tas')){o.mv=(o.mv||40)+dt*300;const q=dist(o.x,o.y,e.x,e.y+20)||1;o.x+=(e.x-o.x)/q*o.mv*dt;o.y+=(e.y+20-o.y)/q*o.mv*dt;if(dist(o.x,o.y,P.x,P.y)<o.r+P.r-6){hurt('acier',e.lvl,e);if(F.ph!=='fight')return}
    if(q<84){gtDel(o);if(o.hot>0){F.boom++;burst(o.x,o.y,'#ff9a3a',30,280);burst(o.x,o.y,'#fff4c0',12,200);G.shake=.4;atkSnd('rumble',o.x,o.y,1);e.flash=.15;e.hp=Math.max(1,e.hp-F.dps*1.1);txt(e.x,e.y-100,'Boum !','#ff9a3a')}else{F.cold++;atkSnd('thud',o.x,o.y);burst(o.x,o.y,'#aab6cc',10,140)}}}
   if(F.boom>=2&&!gtObjs('tas').length||F.boom>=2&&F.s>3.4){gtStun(F,e);return}if(!gtObjs('tas').length&&F.s>1.4||F.s>4.6)gtGo('lance')},
  lance(F,e){F.pose='repousse';if(F.s<.45)return;const N=1+F.cold;if(F.k<N&&F.s-.45>F.k*.36){const n=F.k++,a=gtAim(e.x,e.y+4);G.shake=.2;F.sq=.18;atkSnd('whoosh',e.x,e.y);if(!n)gtD().wave(F,e,a+pick([-1,1])*.6);else for(let i=0;i<9;i++)gtShot(e,a+(i-4)*.24+(n%2?.12:0),235,9)}if(F.k>=N&&F.s>.6+N*.36)gtRest(F,1)}},
 /* ferraille : tas de plaques et d'écrous, qui rougit */
 objDraw(o,t){gtTas(o.x,o.y,o.hot>0?1:o.q/(G.geant.heat||1),o.flash,o.v,t)},
 under(F,e,t){if(F.st==='groin'&&F.s<.6){ctx.strokeStyle=`rgba(255,176,122,${.25+.5*F.s})`;ctx.lineWidth=3;ctx.setLineDash([9,9]);for(const d of F.rage?[-.62,-.31,0,.31,.62]:[-.42,0,.42]){ctx.beginPath();ctx.moveTo(e.x+Math.cos(F.a+d)*90,e.y+40+Math.sin(F.a+d)*90);ctx.lineTo(e.x+Math.cos(F.a+d)*520,e.y+40+Math.sin(F.a+d)*520);ctx.stroke()}ctx.setLineDash([])}},
 over(F,e,t){for(const q of F.rings){const n=Math.floor(q.r/2.2),fl=Math.floor(t*14)%2;for(const[d,c,w]of[[6,'#5a1420',15],[0,fl?'#ff7a5a':'#ff9a7a',9],[-3,'#ffe4d8',3]])for(let i=0;i<n;i++){const a=i*2*Math.PI/n;if(q.g.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<q.w))continue;const x=q.x+Math.cos(a)*(q.r-d/2),y=q.y+Math.sin(a)*(q.r-d/2);if(x<IX0||x>IX1||y<IY0||y>IY1)continue;ctx.fillStyle=c;ctx.fillRect(GR(x)-(w-3)/2,GR(y)-(w-3)/2,w,w)}
   /* bornes claires de chaque ouverture */for(const g of q.g)for(const s of[-1,1]){const x=q.x+Math.cos(g+s*q.w)*q.r,y=q.y+Math.sin(g+s*q.w)*q.r;if(x<IX0||x>IX1||y<IY0||y>IY1)continue;ctx.fillStyle='#7af0e0';ctx.fillRect(GR(x)-6,GR(y)-6,15,15);ctx.fillStyle='#ffffff';ctx.fillRect(GR(x),GR(y),3,3)}}
  if(F.st==='attire'&&F.s>.4)for(let i=0;i<36;i++){const a=i*2.399,u=1-((t*1.1+i*.137)%1),q=70+u*420,x=e.x+Math.cos(a)*q,y=e.y+20+Math.sin(a)*q*.85;if(x<IX0||x>IX1||y<IY0||y>IY1)continue;ctx.fillStyle=`rgba(106,200,255,${.6*(1-u*.7)})`;for(let k=0;k<4;k++)ctx.fillRect(GR(x+Math.cos(a)*k*7),GR(y+Math.sin(a)*k*6),3,3)}}};
function gtTas(x,y,q,fl,v,t){const X=GR(x),Y=GR(y),M=(a,b)=>{const p=k=>parseInt(a.slice(k,k+2),16),r=k=>parseInt(b.slice(k,k+2),16);return`rgb(${[1,3,5].map(k=>Math.round(p(k)+(r(k)-p(k))*q)).join()})`},c1=fl>0?'#ffffff':M('#545d72','#d8481e'),c2=fl>0?'#ffffff':M('#98a2b6','#ffb04a'),c3=M('#6e3220','#ff7a2a'),c0=M('#272c3a','#7a1e10'),B=(x0,y0,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(X+x0*3,Y+y0*3,w*3,h*3)};
 ctx.fillStyle='rgba(3,4,14,.45)';ctx.fillRect(X-27,Y+15,57,9);if(q>=1&&t!=null){const a=.5+.5*Math.sin(t*9);ctx.fillStyle=`rgba(255,140,50,${.18+.14*a})`;ctx.fillRect(X-39,Y-30,81,54);ctx.fillRect(X-30,Y-39,63,72)}
 B(-9,-1,19,8,'#10121c');B(-7,-6,14,6,'#10121c');B(-3,-9,7,4,'#10121c');B(-8,0,8,6,c1);B(-8,0,8,1,c2);B(1,1,8,5,c3);B(1,1,8,1,c2);B(-6,-5,6,4,c3);B(1,-4,5,4,c1);B(1,-4,5,1,c2);B(-2,-8,5,3,c1);B(-2,-8,5,1,c2);B(-6,3,2,2,c0);B(5,3,2,2,c0);B(v===1?-4:3,-3,1,2,c0);if(v===2)B(-5,-9,1,4,c2)}
