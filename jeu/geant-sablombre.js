/* Capture Donjon — jeu/geant-sablombre.js */
/* Sablombre, la gueule du désert (moteur : jeu/geant-combat.js) :
   · Tourbillon : il s'enterre, gueule ouverte, et la salle entière tourne vers lui. Si tu t'approches, il MORD l'endroit où tu
     es (cercle rouge). S'il te rate, ses crocs se plantent dans le sable ; deux fois : ENSABLÉ (affaibli). Rester loin est plus
     sûr, mais ne l'affaiblit pas. · Nage : sa bosse traverse la salle et projette du sable des deux côtés.
   · Tempête : le vent te pousse, des rangées de sable traversent la salle avec des passages. · Geysers : zones au sol.
   · En colère : trois morsures à éviter, de plus en plus vives. */
GTD.sablombre={id:'sablombre',n:'Sablombre',sub:'La gueule du désert',ty:'sol',acc:'#e4b056',eb:'#e4b056',rows:{repos:0,tourbillon:1,plonge:2,ensable:3},poses:{nage:'plonge',tempete:'tourbillon',geysers:'repos'},roar:'tourbillon',weak:'ensable',weakT:4.8,weakMsg:'Ensablé ! Frappe !',count:'Ensablé',hpK:46,intro:'chute',fast:['tourbillon','tempete'],noRage:['tourbillon','nage'],port:[14,6,52,41],
 win:'Le sable retombe. On entend enfin le silence.',lose:'Sablombre t\'a englouti…',
 init(F){F.n=0;F.bt=null;F.pl=0;F.wind=0;F.grains=[]},clear(F){F.bt=null;F.wind=0},onRage(F){F.wind=0},
 next(F){if(F.n>=2){F.n=0;return'tourbillon'}F.n++;return pick(['nage','tempete','geysers'].filter(k=>k!==F.last))},
 hit(F,t,b,g){return F.st==='tourbillon'?.35:F.st==='nage'?.5:g?2:.75},
 note:F=>F.st==='tourbillon'?'attire sa morsure, puis évite-la !':F.wind?'le vent te pousse !':'',bar:F=>F.st==='tourbillon'?{l:'Crocs plantés',q:F.pl/(F.rage?3:2)}:null,
 strike(s,p,t){if(s.kind!=='mord')return;const k=p*p,r=s.r;for(let i=0;i<14;i++){const a=i*.4488,q=r*(1.05-.55*k),x=s.x+Math.cos(a)*q,y=s.y+Math.sin(a)*q;ctx.fillStyle='#26140e';ctx.fillRect(GR(x)-6,GR(y)-6,15,15);ctx.fillStyle='#fffbe2';ctx.fillRect(GR(x)-3,GR(y)-3,9,9)}},
 ai:{
  geysers(F,e){const N=F.rage?5:4,g=F.rage?.38:.5;if(F.s<.4){F.sq=.18;return}if(F.k<N&&F.s-.4>F.k*g){const n=F.k++,a=gtAim(e.x,e.y+30)+(n-(N-1)/2)*.42;atkSnd('rumble',e.x,e.y,.35);F.sq=.15;for(let i=0;i<9;i++){const q=105+i*62,x=e.x+Math.cos(a)*q,y=e.y+40+Math.sin(a)*q;if(x>IX0+10&&x<IX1-10&&y>IY0+10&&y<IY1-10)strike(x,y,34,.6+i*.06,'sol',e.lvl,'fente')}strike(P.x,P.y,46,.95,'sol',e.lvl,'fente')}if(F.s>1.4+N*g)gtRest(F,.8)},
  nage(F,e,dt){if(!F.k){F.k=1;F.nb=F.rage?3:2;F.w=.65;burst(e.x,e.y+60,'#d8ac58',26,190);atkSnd('rumble',e.x,e.y,.8)}if(F.w>0){F.w-=dt;if(F.w>.22){F.a=Math.atan2(P.y-e.y-30,P.x-e.x);const L=gtRay(e.x,e.y+30,F.a,0)[1];F.x1=L[0];F.y1=L[1]}F.tr=0;return}
   const v=(F.rage?520:440)*dt;e.x+=Math.cos(F.a)*v;e.y+=Math.sin(F.a)*v;F.tr+=v;F.gone=false;if(F.tr>62){F.tr=0;for(const s of[-1,1])gtShotAt(e.x,e.y+50,F.a+s*Math.PI/2,150,8,4);burst(e.x,e.y+70,'#d8ac58',8,140);atkSnd('souffle',e.x,e.y,.2)}
   if(e.x<=IX0+101||e.x>=IX1-101||e.y<=IY0+61||e.y>=IY1-81){G.shake=.25;atkSnd('thud',e.x,e.y);if(--F.nb>0){F.w=F.rage?.5:.65;return}gtRest(F,.9)}},
  tempete(F,e,dt){const N=F.rage?6:5,g=F.rage?.62:.8;if(!F.k){F.k=1;F.dir=pick([-1,1]);F.wind=F.dir;F.gp=P.y;atkSnd('wind',null,null,1)}if(F.s<.7)return;const up=F.s<.7+N*g+1;F.wind=up?F.dir:0;if(up&&!P.dash)moveP(F.dir*(F.rage?78:62)*dt,0);
   if(F.k-1<N&&F.s-.7>(F.k-1)*g){F.k++;F.gp=clamp(F.gp+rnd(-190,190),IY0+75,IY1-75);const x=F.dir>0?IX0+8:IX1-8;for(let y=IY0+18;y<IY1-8;y+=40){if(Math.abs(y-F.gp)<62)continue;gtShotAt(x,y,F.dir>0?0:Math.PI,F.rage?260:215,9,7)}atkSnd('wind',null,null,.4)}if(F.s>.7+N*g+1.6){F.wind=0;gtRest(F,.6)}},
  tourbillon(F,e,dt){const T=F.rage?8.5:7.5,mx=e.x,my=e.y+30;if(!F.k){F.k=1;F.pl=0;F.bt=null;F.bc=1.1;atkSnd('rumble',null,null,1);cryGt(.7);burst(mx,my+30,'#d8ac58',30,220)}if(F.s<.7)return;
   const d=dist(P.x,P.y,mx,my)||1,f=(F.rage?92:78)*Math.min(1,(F.s-.7)/.5),nx=(mx-P.x)/d,ny=(my-P.y)/d;if(!P.dash&&d>60)moveP((nx*f-ny*f*.55)*dt,(ny*f+nx*f*.55)*dt);
   if(F.bt){const B=F.bt;B.t-=dt;if(B.t<=0){F.bt=null;F.sq=.28;atkSnd('thud',B.x,B.y);G.shake=.35;e.x=clamp(B.x,IX0+101,IX1-101);e.y=clamp(B.y-40,IY0+61,IY1-81);burst(B.x,B.y,'#f0d084',26,220);if(dist(P.x,P.y,B.x,B.y)<B.r+P.r-6){hurt('sol',e.lvl,e);if(F.ph!=='fight')return;P.inv=Math.max(P.inv||0,.8);const h=Math.atan2(P.y-B.y,P.x-B.x)||0;moveP(Math.cos(h)*70,Math.sin(h)*70);F.bc=1.3}else{F.pl++;txt(B.x,B.y-60,F.pl<(F.rage?3:2)?'Raté !':'','#f8d488');if(F.pl>=(F.rage?3:2)){gtStun(F,e);return}F.bc=.75}}return}
   F.bc-=dt;if(F.bc<=0&&d<215&&F.s<T-.6){const t=[.76,.64,.56][F.pl];F.bt={x:clamp(P.x,IX0+40,IX1-40),y:clamp(P.y,IY0+40,IY1-40),r:84,t};strike(F.bt.x,F.bt.y,84,t+.01,'rien',e.lvl,'mord');atkSnd('warble',e.x,e.y,.5)}
   if(F.s>T-2.2&&F.s-dt<=T-2.2&&!F.pl)gtSay(e,'Il attend que tu approches…','#f8d488');
   if((F.sc=(F.sc||0)-dt)<=0&&d>250){F.sc=.5;const a=gtAim(mx,my);for(let i=-1;i<2;i++)gtShot(e,a+i*.2,200,8)}
   if(F.s>T)gtRest(F,.7)}},
 under(F,e,t){
  if(F.st==='nage'&&F.w>0&&F.x1!=null){const c=Math.cos(F.a),s=Math.sin(F.a),L=dist(e.x,e.y+30,F.x1,F.y1);ctx.fillStyle=F.w<.22?'#ff5040':'#f0d084';for(let q=70;q<L;q+=21)for(const w of[-54,54])ctx.fillRect(GR(e.x+c*q-s*w),GR(e.y+30+s*q+c*w),9,6)}
  if(F.wind){ctx.fillStyle='rgba(240,208,132,.34)';for(let i=0;i<46;i++){const w=IX1-IX0,x=IX0+((i*137+t*F.dir*(380+i%5*70))%w+w)%w,y=IY0+(i*71%(IY1-IY0));ctx.fillRect(GR(x),GR(y),18+i%4*9,3)}}},
 over(F,e,t){if(F.st==='tourbillon'){const x=e.x,y=e.y+70;for(let a=0;a<5;a++)for(let k=0;k<44;k++){const q=60+k*11,h=a*1.257+k*.07+t*2.6,X=x+Math.cos(h)*q,Y=y+Math.sin(h)*q*.72;if(X<IX0||X>IX1||Y<IY0||Y>IY1||(k+Math.floor(t*8))%4===0)continue;if(dist(X,Y,e.x,e.y)<92)continue;ctx.fillStyle=['rgba(216,172,88,.8)','rgba(240,208,132,.85)','rgba(138,100,40,.8)'][k%3];ctx.fillRect(GR(X),GR(Y),k%2?9:12,k%3?3:6)}
   const p=.22+.2*Math.abs(Math.sin(t*5));ctx.fillStyle=`rgba(255,80,64,${p})`;for(let i=0;i<72;i++){const h=i*.0873;if(i%3)ctx.fillRect(GR(x+Math.cos(h)*215),GR(e.y+30+Math.sin(h)*215),6,6)}}}};
