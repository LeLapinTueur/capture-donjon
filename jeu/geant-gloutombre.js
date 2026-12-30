/* Capture Donjon — jeu/geant-gloutombre.js */
/* Gloutombre, le crapaud qui avala la nuit (moteur : jeu/geant-combat.js) :
   · Bond : il vise ta place (ombre au sol), retombe et fait jaillir un anneau de gouttes.
   · Avale : gueule ouverte, il aspire tout. Tes tirs vont droit dans sa gueule et ne le blessent pas, mais le nourrissent ;
     des débris traversent la salle et tu es attiré. Assez nourri : GAVÉ (affaibli). Sinon il recrache.
   · Crache : éventails de gouttes, d'autant plus nombreux qu'il a mangé. · Pluie d'encre : zones annoncées au sol.
   · En colère : deux bonds de suite, il recrache en spirale. */
GTD.gloutombre={id:'gloutombre',tys:['tenebres'],n:'Gloutombre',sub:'Le crapaud qui avala la nuit',ty:'tenebres',acc:'#8678c8',eb:'#8a5ae0',rows:{repos:0,avale:1,crache:2,gave:3},poses:{pluie:'crache'},roar:'avale',weak:'gave',weakT:4.5,weakMsg:'Gavé ! Frappe !',count:'Gavé',hpK:52,intro:'chute',fast:['avale'],noRage:['avale'],port:[12,0,56,44],
 win:'La nuit s\'échappe de son ventre et remonte vers le ciel.',lose:'Gloutombre t\'a avalé…',
 init(F){F.need=F.dps*2.3;F.fill=0},
 next(F){const L=F.last==='avale'?['saut','pluie']:F.n%3===2?['avale']:['saut','pluie','avale'].filter(k=>k!==F.last),k=pick(L);F.n=k==='avale'?0:F.n+1;if(k==='saut')F.jumps=F.rage?2:1;if(k==='avale'){F.fill=0;F.deb=.2;cryGt(.8)}return k},
 hit(F,t,b,g){if(F.st!=='avale')return g?2:.75;F.fill+=b.dmg||1;b.l=0;b.imp=1;F.gulp=.12;if(F.fill<F.need)atkSnd('blip',t.x,t.y,.12);return null},
 note:F=>F.st==='avale'?'nourris-le de tes tirs !':'',bar:F=>F.st==='avale'?{l:'Appétit',q:F.fill/F.need}:null,
 wake(F,e){gtSay(e,'Il digère…','#c4b8ee')},
 over(F,e,t){if(F.st==='avale'&&F.s>.45){/* le souffle : traits qui filent vers la gueule */for(let i=0;i<40;i++){const a=i*2.399,u=1-((t*1.3+i*.137)%1),R0=50+u*390,A=a+u*.9,x=e.x+Math.cos(A)*R0,y=e.y+2+Math.sin(A)*R0*.82;if(x<IX0||x>IX1||y<IY0||y>IY1)continue;ctx.fillStyle=`rgba(${i%3?'200,190,255':'122,224,240'},${.55*(1-u*.7)})`;const n=2+Math.round(3*(1-u));for(let k=0;k<n;k++)ctx.fillRect(GR(x+Math.cos(A)*k*6),GR(y+Math.sin(A)*k*5),3,3)}}},
 ai:{
 saut(F,e){const W0=F.rage?.42:.6,D=F.rage?.62:.78;if(F.s<W0){F.sq=.22;return}
  if(!F.air){F.air=true;F.x0=e.x;F.y0=e.y;atkSnd('whoosh',e.x,e.y)}const u=(F.s-W0)/D;if(u<.55){F.tx=clamp(P.x,IX0+110,IX1-110);F.ty=clamp(P.y-24,IY0+70,IY1-90)}
  const q=Math.min(1,u);e.x+=(F.tx-e.x)*Math.min(1,.06+q*q*.5);e.y+=(F.ty-e.y)*Math.min(1,.06+q*q*.5);F.z=Math.sin(q*Math.PI)*210;e.under=F.z>40;
  if(u>=1){e.x=F.tx;e.y=F.ty;F.air=false;e.under=false;gtLand(e,F);if(dist(P.x,P.y,e.x,e.y+16)<98)hurt('tenebres',e.lvl,e);if(G.geant.ph!=='fight')return;const n=F.rage?14:10,o=Math.random();for(let i=0;i<n;i++)gtShot(e,o+i*2*Math.PI/n,F.rage?175:150);
   if(--F.jumps>0){F.s=W0-.3;return}gtRest(F,.95)}},
 avale(F,e,dt){const T=F.rage?3.4:3.8;if(F.s<.55)return;const mx=e.x,my=e.y+2,d=dist(P.x,P.y,mx,my)||1,k=Math.min(1,(F.s-.55)/.4),f=(F.rage?104:86)*k;if(!P.dash&&d>70)moveP((mx-P.x)/d*f*dt,(my-P.y)/d*f*dt);
  for(const b of G.pb){const q=dist(b.x,b.y,mx,my)||1;if(q>430)continue;b.l=Math.max(b.l,.3);b.ret=0;b.home=0;const s=Math.max(380,Math.hypot(b.vx,b.vy)),w=Math.min(1,dt*9);b.vx+=((mx-b.x)/q*s-b.vx)*w;b.vy+=((my-b.y)/q*s-b.vy)*w}
  F.deb-=dt;if(F.deb<=0){F.deb=F.rage?.26:.36;const a=rnd(0,6.283),R0=rnd(380,470),x=clamp(mx+Math.cos(a)*R0,IX0+10,IX1-10),y=clamp(my+Math.sin(a)*R0,IY0+10,IY1-10),h=Math.atan2(my-y,mx-x);if(dist(x,y,P.x,P.y)>110){eshot(x,y,h,F.rage?225:190,'#ffb060',false,null,7);const b=G.eb[G.eb.length-1];b.gd=1;b.lv=e.lvl;b.l=3}}
  for(const b of G.eb)if(b.gd&&dist(b.x,b.y,mx,my)<34){b.l=0;b.imp=1}
  if(F.fill>=F.need){atkSnd('bulle',e.x,e.y,.8);gtStun(F,e);return}
  if(F.s>=.55+T){F.waves=2+Math.round(2*F.fill/F.need)+(F.rage?1:0);gtGo('crache')}},
 crache(F,e){const g=F.rage?.17:.52;if(F.s<.35)return;if(F.s-.35>F.k*g){const n=F.k++;if(F.rage){const a=Math.atan2(P.y-e.y,P.x-e.x)+n*.42;for(let i=0;i<4;i++)gtShot(e,a+i*Math.PI/2,185)}else{const a=Math.atan2(P.y-e.y,P.x-e.x);for(let i=0;i<7;i++)gtShot(e,a+(i-3)*.27+(n%2?.135:0),195)}F.gulp=.14;atkSnd('bulle',e.x,e.y,.25);if(F.k>=(F.rage?F.waves*4:F.waves))gtRest(F,1)}},
 pluie(F,e){if(F.s<.4)return;const N=F.rage?4:3;if(F.s-.4>F.k*.55){const n=F.k++;atkSnd('bulle',e.x,e.y,.3);F.gulp=.14;for(let i=0;i<8;i++)F.fx.push({x:e.x+rnd(-14,14),y:e.y-4,vx:rnd(-120,120),vy:rnd(-620,-460),t:.7});strike(P.x,P.y,58,1.15,'tenebres',e.lvl,'encre');for(let i=0;i<(F.rage?4:3);i++){const a=rnd(0,6.283),q=rnd(95,260);strike(P.x+Math.cos(a)*q,P.y+Math.sin(a)*q,52,rnd(1.1,1.5),'tenebres',e.lvl,'encre')}if(F.k>=N)gtRest(F,1.3)}}}};
