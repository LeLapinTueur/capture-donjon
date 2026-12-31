/* Capture Donjon — jeu/starters2.js */
/* ================= les trois starters de la génération 2 =================
   Décidé par l'auteur : un par oiseau capturé (Pétaix : Clapet, Oumoark : Fossette, Quazuix : Pandouce), jouables sur les deux routes.
   Mêmes règles que les autres : deux succès en Aguerrie (un pouvoir, sa version chromatique), chromatique introuvable ailleurs.
   « Tous champions » reste sur les 10 premiers personnages. */
const ST2=[[162,'petaix'],[159,'oumoark'],[165,'quazuix']];
/* ---- trois pouvoirs ---- */
CTS.ombre=psAdd('tenebres',['Double d\'ombre','ombre',{dur:8,m:.8},18,'Ton ombre se lève pendant 8 s : elle prend l\'ennemi à revers, tire avec toi et avale les tirs qui la touchent']);
CTS.moul=psAdd('fee',['Moulinet','moul',{dur:3,r:78,m:.9},13,'Un bâton tourne autour de toi pendant 3 s : il frappe de près et renvoie les tirs ennemis']);
TIRS_ST.clou='T:acier:3';TIRX[TIRS_ST.clou]=['Tir clou','Chaque tir plante un clou dans sa cible : au 5e, la foudre lui tombe dessus',{clou:1}];
Object.assign(KIND,{ombre:'Allié',moul:'Barrière'});
PST.ombre=(m,A,d)=>{G.fxs.ombre={t:A.p.dur,d0:A.p.dur,x:P.x,y:P.y,a:0,d:d*A.p.m,cd:.4};atkSnd('warble');burst(P.x,P.y,'#6a4ac0',22,150)};
PST.moul=(m,A,d)=>{G.fxs.moul={t:A.p.dur,d0:A.p.dur,r:A.p.r,d:d*A.p.m,cd:new Map()};atkSnd('wind',null,null,1);burst(P.x,P.y,'#ff9ad0',18,170)};
{const o=psUpd;psUpd=function(dt){o(dt);const X=G.fxs;if(!X)return;let F;
 if(F=X.ombre){F.t-=dt;let e=null,bd=1e9;for(const q of foes()){const v=dist(q.x,q.y,P.x,P.y);if(v<bd){bd=v;e=q}}
  /* sa place : de l'autre côté de l'ennemi le plus proche ; personne : derrière toi */
  let tx=P.x-P.ax*34,ty=P.y-P.ay*34;if(e){const q=bd||1,k=clamp(bd,60,150)+e.r*.5;tx=e.x+(e.x-P.x)/q*k;ty=e.y+(e.y-P.y)/q*k}
  tx=clamp(tx,IX0+14,IX1-14);ty=clamp(ty,IY0+14,IY1-14);const v=dist(tx,ty,F.x,F.y),s=Math.min(v,300*dt);F.mv=v>6;if(v>.5){F.x+=(tx-F.x)/v*s;F.y+=(ty-F.y)/v*s}
  F.a=e?Math.atan2(e.y-F.y,e.x-F.x):Math.atan2(P.ay,P.ax);F.cd-=dt;
  if(e&&F.cd<=0&&dist(e.x,e.y,F.x,F.y)<430){F.cd=.5;const c=Math.cos(F.a),n=Math.sin(F.a);G.pb.push({x:F.x+c*12,y:F.y+n*12,vx:c*390,vy:n*390,l:1.2,dmg:F.d,base:F.d,type:'tenebres',pierce:false,home:1.5,bounce:0,r:7,hit:new Set(),fx:null,col:'#8f7ae0',ab:true,own:true});shotSnd('tenebres',false)}
  for(const b of G.eb)if(b.l>0&&dist(b.x,b.y,F.x,F.y)<20+(b.r||5)){b.l=0;b.imp=1;burst(b.x,b.y,'#6a4ac0',5,70)}
  if(F.t<=0){burst(F.x,F.y,'#6a4ac0',18,120);delete X.ombre}}
 if(F=X.moul){F.t-=dt;for(const e of foes()){const q=dist(e.x,e.y,P.x,P.y)||1;if(q>=F.r+e.r)continue;if(psTick(F,e,dt,.35)){abHit(e,F.d,'fee',{});if(!psBig(e))knock(e,(e.x-P.x)/q*14,(e.y-P.y)/q*14)}}
  for(const b of G.eb){if(!(b.l>0)||dist(b.x,b.y,P.x,P.y)>F.r)continue;b.l=0;const s=Math.max(300,Math.hypot(b.vx||0,b.vy||0)*1.3),L=foes().sort((a,c)=>dist(a.x,a.y,b.x,b.y)-dist(c.x,c.y,b.x,b.y)),e=L[0],a=e?Math.atan2(e.y-b.y,e.x-b.x):Math.atan2(b.y-P.y,b.x-P.x);
   G.pb.push({x:b.x,y:b.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1.3,dmg:F.d*1.2,base:F.d*1.2,type:'fee',pierce:false,home:2,bounce:0,r:8,hit:new Set(),fx:null,col:TD.fee.c,ab:true,own:true});burst(b.x,b.y,'#ffd0ea',5,90);atkSnd('tink',b.x,b.y,.4)}
  if(F.t<=0)delete X.moul}}}
/* tir clou */
{const o=fire;fire=function(){if(!PS().tm.clou)return o();const old=new Set(G.pb);o();for(const b of G.pb)if(!old.has(b))b.clou=1}}
{const o=shotFx;shotFx=function(b,t,w){o(b,t,w);if(!b.clou||!t||!(t.hp>0))return;t.clou=(t.clou||0)+1;t.clouT=6;if(t.clou<5)return;t.clou=0;const d=(b.d0||b.dmg)*3.5;G.fxs=G.fxs||{};G.fxs.foudre={t:.35,d0:.35,x:t.x,y:t.y};txt(t.x,t.y-t.r-22,'Foudre !','#ffe066');burst(t.x,t.y,'#ffe066',18,180);atkSnd('zap',t.x,t.y);G.shake=Math.max(G.shake||0,.1);abHit(t,d,'elec',psBig(t)?{}:{fx:'para',pc:.6})}}
{const o=psUpd;psUpd=function(dt){o(dt);const X=G.fxs;if(X&&X.foudre&&(X.foudre.t-=dt)<=0)delete X.foudre;const W=R().wild;for(const e of W?[...R().enemies,W]:R().enemies)if(e.clou&&(e.clouT-=dt)<=0)e.clou=0}}
/* ---- dessin ---- */
{const o=psDraw;psDraw=function(t){o(t);const X=G.fxs||{};let F;ctx.save();
 if(F=X.ombre){const k=Math.min(1,F.t/.4,(F.d0-F.t)/.25);ctx.globalAlpha=.3*k;ctx.fillStyle='#4a2c9a';ctx.beginPath();ctx.ellipse(F.x,F.y+12,20,8,0,0,7);ctx.fill();ctx.save();ctx.globalAlpha=.82*k;try{ctx.filter='brightness(.38) saturate(1.4) hue-rotate(20deg)'}catch(_){}drawMon(ctx,sp(act().id),F.x,F.y+4,SPR_K,{lx:Math.cos(F.a),ly:Math.sin(F.a),walk:F.mv,noShadow:true});ctx.restore();
  for(let i=0;i<8;i++){const v=(t*.8+i/8)%1,a=i*2.4;ctx.globalAlpha=(1-v)*k;psP(F.x+Math.cos(a)*15,F.y+12-v*44,i%2?'#b79cff':'#5a3cb0')}ctx.globalAlpha=1}
 if(F=X.moul){const k=Math.min(1,F.t/.25,(F.d0-F.t)/.15),w=t*11;for(let j=0;j<7;j++){const a=w-j*.16;ctx.globalAlpha=k*(1-j/7);for(let q=-F.r*.94;q<=F.r*.94;q+=6){const e=Math.abs(q)>F.r*.8;psP(P.x+Math.cos(a)*q-3,P.y-4+Math.sin(a)*q*.9-3,j?(e?'#ff9ad0':'#ffd0ea'):e?'#ff5aa8':Math.round(q/6)%4?'#9ad85a':'#5a9a34',2,2)}}ctx.globalAlpha=1}
 if(F=X.foudre){ctx.globalAlpha=F.t/F.d0;let x=F.x;for(let y=F.y;y>F.y-210;y-=6){psP(x-3,y,'#ffe066',3,2);psP(x,y,'#ffffff',1,2);x+=Math.sin(y*1.7+F.x)*7}ctx.globalAlpha=1}
 for(const e of R().enemies)if(e.clou>0&&e.hp>0)for(let i=0;i<e.clou;i++)psP(e.x-14+i*8,e.y-e.r-14,i%2?'#d8e2f0':'#aab6cc',2,2);
 ctx.restore()}}
Object.assign(PSIC,{ombre:['..777....','.77777...','.7w7w7.vv','.77777.vv','..777.vvv','.77777vvv','..7.7.v.v'],moul:['g.......p','.g.....g.','..g...g..','...gyg...','..g...g..','.g.....g.','p.......g']});Object.assign(PSC,{g:'#7ac84a',v:'#4a2c9a'});
for(const k of['ombre','moul'])ABSP[CTS[k]]=()=>{const R0=PSIC[k],g=IX,h=R0.length,w=R0[0].length,u=3,at=(i,j)=>R0[j]&&R0[j][i]&&R0[j][i]!=='.';g.save();for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const x=(i-w/2)*u,y=(j-h/2)*u;if(at(i,j))g.fillStyle=PSC[R0[j][i]];else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1))g.fillStyle='#140f1c';else continue;g.fillRect(x,y,u+.2,u+.2)}g.restore()};
/* ---- personnages et succès ---- */
Object.assign(HARD_U,{159:['ct',CTS.ombre],162:['tir',TIRS_ST.clou],165:['ct',CTS.moul]});
for(const[id,oi]of ST2){const n=G2[id].name;ST_ALL.push(id);STARTERS.push(id);ST_FAM.add(id);
 const A=ACH.find(a=>a.id===oi);A.u2={k:'starter',id};
 ACH.push({id:'a_'+id,n:`${n} l'intrépide`,d:'Aguerrie : le garder jusqu\'au bout',u:{k:HARD_U[id][0],id:HARD_U[id][1]},cat:'start'},{id:'s_'+id,n:`${n}, seul en scène`,d:'Aguerrie : seul, sans capture',u:{k:'chro',id},cat:'start'});
 for(const p of['a_','s_']){ACH_TIP[p+id]=ACH_TIP[p+1];ACHV_ART[p+id]=(x,y)=>{drawMon(ctx,sp(id),x,y+22,1.25*SPR_K,{still:true,noShadow:true,sh:p==='s_'});if(p==='a_')achvMap('crown',x,y-38,30);else achvMap('star',x+34,y-32,26)}}}
for(const a of ACH)for(const u of[a.u,a.u2])if(u)UNLOCK[u.k+':'+u.id]=a.id;
TMAX=null;try{const v=+localStorage.getItem('cd.tsel');if(v>=0&&v<STARTERS.length)tSel=v}catch(_){}
ACH_TIP.clan14='Ténèbres n\'est pas dans le carnet. Pour les types rares, capture plusieurs fois la même.';
/* ---- mode test, onglet « Nouveaux » ---- */
for(const k of['ombre','moul'])TST_NEW[0][1].push([abGet(CTS[k]).n,()=>tstAb(CTS[k])]);
{const id=TIRS_ST.clou;TST_NEW[2][1].push([pasGet(id).n,()=>{const m=act(),on=m.pas.includes(id);if(on)m.pas=m.pas.filter(x=>x!==id);else m.pas.push(id);tstSay(`${pasGet(id).n} : ${on?'retiré':'ajouté'}`)}])}
