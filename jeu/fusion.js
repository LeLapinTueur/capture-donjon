/* Capture Donjon — jeu/fusion.js */
/* ================= la salle de fusion (remplace la pension) =================
   Deux créatures de l'équipe entrent dans la machine, UNE seule ressort. Deux tirages, montrés l'un après l'autre :
   1) 30 % (50 % si l'une des deux tient le Noyau de fusion, consommé) : l'exclusive de la recette sort, les deux parents
      disparaissent. Sans recette, ce tirage n'a pas lieu.
   2) sinon un parent est perdu, l'autre ressort ; 40 % : il gagne un tir (tir de fusion si la paire a une recette, sinon
      un tir modifié du type du parent perdu).
   Les nombres sont tirés à la création de la salle (r.fus) et le résultat est enregistré AVANT l'animation :
   recharger la page ne change rien. */
const FUS_P=.3,FUS_PC=.5,FUS_T=.4;
const FUSR=[{id:152,t:['feu','elec'],s:FTIR.rocket},{id:153,t:['glace','feu'],s:FTIR.thermo},{id:154,t:['eau','elec'],s:FTIR.circ},{id:155,t:['vol','acier'],s:FTIR.sawf},{id:156,t:['spectre','psy'],s:FTIR.ghand},{id:157,t:['plante','poison'],s:FTIR.spore}];
BRE.noyau=['Noyau de fusion','Tenu par une créature qui entre dans la machine : 50 % de réussite au lieu de 30 %. Se brise après usage',{},'#7af0e0'];
{const o=charmIcon;charmIcon=function(k,r){if(k!=='noyau')return o(k,r);const u=r/4;ctx.save();const q=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x*u,y*u,w*u,h*u)};q(-2,-4,4,8,'#10121e');q(-4,-2,8,4,'#10121e');q(-3,-3,6,6,'#10121e');q(-3,-2,3,4,'#ff8a3d');q(-2,-3,2,6,'#ff8a3d');q(0,-3,2,6,'#7af0e0');q(0,-2,3,4,'#7af0e0');q(-1,-1,2,2,'#ffffff');q(-2,-2,1,1,'#ffe0b0');q(1,1,1,1,'#2a9a90');ctx.restore()}}
/* attaque et K.O. de chacune (voir anim-px.js) */
for(const[id,n,st]of[[152,'mastobus',['braise','#ffd84a','#ff7a2a','eteint']],[153,'givraise',['splash','#c8f0ff','#ffffff','tombe']],[154,'voltocampe',['arcs','#fff6c0','#7af0ff','dos']],[155,'faucisaille',['slash','#ffffff','#c8d4e4','plumes:#c8d4e4:#ffffff']],[156,'marionombre',['psy','#ff8ae0','#c0b8f8','lumiere']],[157,'veneflore',['spores','#d8f04a','#dc84ec','fane']]]){MFAM[id]=n;FSTY[n]=st}
/* ---- règles ---- */
function fusRoll(r){if(!r.fus)r.fus={a:Math.random(),b:Math.random(),c:Math.random(),d:Math.random(),e:Math.random(),used:false};return r.fus}
const fusLast=m=>{const e=EVO[m.id];return!!e&&e.stage>=e.len};
/* pourquoi une créature ne peut pas entrer ('' = elle peut) */
function fusNo(m){const d=sp(m.id);if(isFus(d))return'Déjà une fusion';if(d.id===CHAM)return'Bigarou : refusé';if(isMythe(d)||m.id===CROO_ID)return'Légendaire : refusée';if(m.ko)return'K.O.';if(m.orb)return'Porte un orbe';if(!fusLast(m))return'Pas encore à sa dernière évolution';return''}
/* recettes possibles : un type chez l'une, l'autre type chez l'autre */
function fusRecs(a,b){const A=sp(a.id),B=sp(b.id);return FUSR.filter(({t:[x,y]})=>(hasT(A,x)&&hasT(B,y))||(hasT(A,y)&&hasT(B,x)))}
const fusBoost=(a,b)=>a.held==='noyau'||b.held==='noyau';
/* Fiole dorée tenue par l'une des deux : meilleur second tirage */
const fusT=(a,b)=>a.held==='fiole'||b.held==='fiole'?.6:FUS_T;
const fusChance=(a,b)=>fusRecs(a,b).length?(fusBoost(a,b)?FUS_PC:FUS_P):0;
const fusPick=(l,u)=>l[Math.min(l.length-1,Math.floor(u*l.length))];
/* tir gagné par le parent qui ressort */
function fusShot(keep,lost,rec,u){if(rec&&!keep.pas.includes(rec.s))return rec.s;const d=sp(lost.id),own=id=>!keep.pas.includes(id)&&!!pasGet(id)&&!lockedId(id);let l=[];for(const t of[d.type,d.type2])if(t)l.push('T:'+t+':0','T:'+t+':1','T:'+t+':2');l=l.filter(own);if(!l.length)l=TK.map(t=>'T:'+t+':0').filter(own);return l.length?fusPick(l,u):null}
/* la fusion : applique le résultat sur l'équipe et l'enregistre ; renvoie de quoi le raconter */
function fuse(r,i,j){const F=fusRoll(r),a=G.team[i],b=G.team[j];if(F.used||!a||!b||a===b||fusNo(a)||fusNo(b))return null;
 const recs=fusRecs(a,b),rec=recs.length?fusPick(recs,F.d):null,p=fusChance(a,b),boost=!!rec&&fusBoost(a,b),active=G.team[G.act];F.used=true;
 const S=m=>({id:m.id,sh:!!m.shiny,lvl:m.lvl}),res={pt:fusT(a,b),a:S(a),b:S(b),p,u1:F.a,u2:F.b,boost,rec:rec?rec.id:0};
 /* breloques : elles reviennent dans le sac, sauf le noyau qui se brise (un seul) */
 let broke=!boost;const give=m=>{if(!m.held)return;if(m.held==='noyau'&&!broke){broke=true;m.held=null;return}(G.charms=G.charms||[]).push(m.held);m.held=null};
 if(boost)G.charmSeen=(G.charmSeen||[]).filter(k=>k!=='noyau');
 let out;
 if(rec&&F.a<p){give(a);give(b);const lv=Math.round((a.lvl+b.lvl)/2),nm=makeMon(rec.id,lv);
  /* elle garde la première capacité et les passifs de ses deux parents, plus son tir de fusion */
  const ab=[...new Set([a.ab[0],b.ab[0],a.ab[1],b.ab[1],...nm.ab])].filter(Boolean).slice(0,2),pas=[...new Set([...a.pas,...b.pas,rec.s])];
  nm.max=nm.hp=sp(rec.id).st.hp+Math.floor((lv-1)/2);nm.ab=[];nm.pas=[];ab.forEach(x=>learnCard(nm,x));pas.forEach(x=>learnCard(nm,x));
  const np=(a.shiny?1:0)+(b.shiny?1:0);if(np?F.e<np*.5:F.e<SHINY_P*(ownedCharms().includes('prisme')?2*dexMul():dexMul())){nm.shiny=true;nm.chroma=(a.shiny&&a.chroma)||(b.shiny&&b.chroma)||rollChroma()}
  nm.fx=P.x;nm.fy=P.y;const k=Math.min(i,j);G.team=G.team.filter(m=>m!==a&&m!==b);G.team.splice(k,0,nm);out=nm;res.ok=true;res.isNew=!Store.caught[rec.id];res.shot=rec.s;
  if(!G.test){Store.caught[rec.id]=true;if(nm.shiny&&Store.shiny)Store.shiny[rec.id]=true;Store.saveProgress();if(typeof updateCard==='function'){updateCard(rec.id);updCount()}}
  G.act=active===a||active===b?G.team.indexOf(nm):G.team.indexOf(active);onTeamJoin(nm)}
 else{const keep=F.c<.5?a:b,lost=keep===a?b:a;give(lost);if(!broke&&keep.held==='noyau')give(keep);res.ok=false;res.keep=keep===a?0:1;res.lost=lost.id;G.team=G.team.filter(m=>m!==lost);out=keep;
  if(F.b<res.pt){const id=fusShot(keep,lost,rec,F.d);if(id){learnCard(keep,id);res.shot=id;res.won=true;know('c:'+id)}}
  G.act=active===lost?G.team.indexOf(keep):G.team.indexOf(active)}
 res.out=S(out);res.out.chroma=out.chroma||null;r.fus.res={ok:res.ok,won:!!res.won};P.inv=Math.max(P.inv||0,1);saveRun();return res}
/* ---- la salle ---- */
/* la machine entière est solide : on en fait le tour (un passage reste libre derrière, devant la porte du haut) */
const FUSY=CY-48,FPL={x:CX,y:CY+88},FBOX={x0:CX-138,x1:CX+138,y0:FUSY+24-128,y1:FUSY+24+36};
function fusOut(o,kx,ky,rad){const x=o[kx],y=o[ky],l=x-(FBOX.x0-rad),r=FBOX.x1+rad-x,u=y-(FBOX.y0-rad),d=FBOX.y1+rad-y;if(!(l>0&&r>0&&u>0&&d>0))return;const m=Math.min(l,r,u,d);if(m===l)o[kx]-=l;else if(m===r)o[kx]+=r;else if(m===d)o[ky]+=d;else o[ky]-=u}
{const o=initRoom;initRoom=function(r){o(r);if(r.type==='fusion')fusRoll(r)}}
{const o=specialUpd;specialUpd=function(r,dt){o(r,dt);if(r.type!=='fusion')return;fusRoll(r);fusOut(P,'x','y',P.r);for(const m of G.team)if(m!==act())fusOut(m,'fx','fy',8);
 for(const b of G.pb||[])if(b.l>0&&!b.held&&!b.ghost&&b.x>FBOX.x0&&b.x<FBOX.x1&&b.y>FBOX.y0&&b.y<FBOX.y1){b.l=0;burst(b.x,b.y,'#c2d4e6',4,70);atkSnd('tink',b.x,b.y,.3)}
 const on=Math.abs(P.x-FPL.x)<30&&Math.abs(P.y-FPL.y)<22;if(on&&!r.onF&&G.mode==='play'&&!r.fus.used)openFusion(r);r.onF=on}}
function openFusion(r){if(G.team.length<2){msg('La machine a besoin de deux créatures');return}G.mode='fusion';G.fus={r,s:[],ph:'pick',t0:performance.now(),sure:false};for(const k in keys)keys[k]=false;mouse.down=false;uiSnd('open')}
function closeFusion(){G.fus=null;uiSnd('close');resumePlay()}
/* ---- la machine, au pixel : deux cuves d'entrée et une grande cuve de sortie ---- */
const FMP={o:'#10121e',d:'#2a3448',m:'#4a5a72',l:'#7e94ae',h:'#c2d4e6',b:'#a87a34',B:'#e8b85a',c:'#7af0e0',C:'#2a9a90',p:'#dc84ec'};
function fusTube(q,i0,w,h,on,col,t,inside,front){const x=i0-w/2,y=-h;
 q(x-1,y-6,w+2,7,FMP.o);q(x,y-5,w,5,FMP.m);q(x,y-5,w,1,FMP.h);q(x,y-1,w,1,FMP.d);q(x+w/2-3,y-8,6,3,FMP.o);q(x+w/2-2,y-7,4,2,on?col:FMP.d);
 q(x,y+1,w,h-1,FMP.o);q(x+1,y+1,w-2,h-1,'#141c2c');if(on){ctx.save();ctx.globalAlpha*=.24+.05*Math.sin(t*3+i0);q(x+1,y+1,w-2,h-1,col);ctx.restore()}
 if(on)for(let k=0;k<5;k++){const f=(t*.35+k*.21+i0*.013)%1;ctx.save();ctx.globalAlpha*=(1-f)*.8;q(Math.round(x+3+((k*7+3)%(w-6))),Math.round(-2-f*(h-5)),k%2?1:2,k%2?1:2,col);ctx.restore()}
 if(inside)inside();
 ctx.save();ctx.globalAlpha*=.35;q(x+2,y+3,1,h-8,'#ffffff');q(x+4,y+3,1,h-16,'#ffffff');ctx.restore();if(front)front();
 q(x-1,0,w+2,5,FMP.o);q(x,0,w,4,FMP.m);q(x,0,w,1,FMP.l);q(x,3,w,1,FMP.d);for(const k of[2,w-3])q(x+k,1,1,1,FMP.B)}
function fusMachine(X,Y,s,t,o={}){const on=o.on!==false,q=(i,j,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(X+i*s),Math.round(Y+j*s),Math.ceil(w*s),Math.ceil(h*s))};
 ctx.save();ctx.globalAlpha*=.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(X,Y+11*s,48*s,5*s,0,0,7);ctx.fill();ctx.restore();
 /* tuyaux entre les cuves */
 for(const sx of[-1,1]){const x0=sx<0?-22:12;q(x0-1,-27,12,5,FMP.o);q(x0-1,-26,12,3,FMP.b);q(x0-1,-26,12,1,FMP.B);q(x0-1,-11,12,5,FMP.o);q(x0-1,-10,12,3,FMP.m);q(x0-1,-10,12,1,FMP.l);
  if(on&&o.flow){const k=(t*14)%5;for(let n=0;n<3;n++){const u=n*4+k*.8;q(sx<0?x0+u:x0+9-u,-25,2,1,FMP.c);q(sx<0?x0+u:x0+9-u,-9,2,1,FMP.p)}}}
 fusTube(q,-32,20,30,on,'#ff9f5a',t,o.a);fusTube(q,32,20,30,on,'#7ad3ff',t+1,o.b);fusTube(q,0,24,36,on,FMP.c,t+2,o.out,o.front);
 /* socle */
 q(-46,5,92,7,FMP.o);q(-45,6,90,5,FMP.d);q(-45,6,90,1,FMP.l);q(-45,10,90,1,'#1a2234');for(let k=-42;k<44;k+=12)q(k,8,1,1,FMP.B);
 for(let k=0;k<7;k++){const f=on&&Math.sin(t*4+k*1.3)>.1;q(-9+k*3,8,1,1,f?(k%2?FMP.p:FMP.c):'#1a2234')}
 if(!on){for(let k=0;k<3;k++){const f=(t*.3+k*.33)%1;ctx.save();ctx.globalAlpha*=.35*(1-f);q(-4+k*4,Math.round(-44-f*16),3,3,'#8a8fa0');ctx.restore()}}}
function fusRoomDraw(r,t){const F=fusRoll(r),on=!F.used;if(on)glowAt(CX,FUSY,150,'90,230,220',.16+.05*Math.sin(t*2));
 ctx.save();ctx.globalAlpha=.5;for(const[a,b,w,h]of[[-150,58,300,3],[-150,58,3,40],[147,58,3,40],[-96,64,3,60],[93,64,3,60]]){ctx.fillStyle='#10121e';ctx.fillRect(CX+a,FUSY+b,w,h);ctx.fillStyle=on?'#2a9a90':'#3a4658';ctx.fillRect(CX+a,FUSY+b,w>3?w:1.5,h>3?h:1.5)}ctx.restore();
 fusMachine(CX,FUSY+24,3,t,{on,flow:on});
 const x=FPL.x,y=FPL.y,dn=r.onF;const q=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a*3,y+b*3,w*3,h*3)};q(-10,-5,20,11,FMP.o);q(-9,-4,18,8,dn?FMP.d:FMP.m);if(!dn)q(-9,-4,18,1,FMP.l);q(-7,-2,14,4,on?(Math.sin(t*4)>0?FMP.c:FMP.C):'#1a2234');q(-1,-2,2,4,dn?FMP.d:FMP.m);
 ctx.font=FF(13);ctx.textAlign='center';ctx.fillStyle='#0b0810';const tx=on?'Machine de fusion':'La machine est grillée';ctx.fillText(tx,x+1,y+37);ctx.fillStyle=on?FMP.c:'#8a8fa0';ctx.fillText(tx,x,y+36)}
/* ---- la fenêtre ---- */
const FCD=k=>({x:SCX-(G.team.length*216-12)/2+k*216,y:436,w:204,h:96}),FBT=()=>({x:SCX-216,y:546,w:270,h:42}),FBQ=()=>({x:SCX+72,y:546,w:144,h:42});
function fusToggle(k){const U=G.fus,m=G.team[k];if(!U||!m)return;const i=U.s.indexOf(k);U.sure=false;if(i>=0){U.s.splice(i,1);uiSnd('move');return}if(fusNo(m)){uiSnd('back');U.no={k,t:performance.now()};return}if(U.s.length>=2)U.s.shift();U.s.push(k);uiSnd('ok')}
function fusGo(){const U=G.fus;if(!U||U.s.length<2)return;if(!U.sure){U.sure=true;uiSnd('move');return}const res=fuse(U.r,U.s[0],U.s[1]);if(!res){uiSnd('back');return}U.res=res;U.ph='anim';U.t=0;U.last=performance.now();U.k={};jingle('level')}
function fusClick(p){const U=G.fus;if(!U){resumePlay();return}if(U.ph==='anim'){U.fast=true;return}if(U.ph==='end'){fusEnd();return}
 for(let k=0;k<G.team.length;k++)if(inR(p,FCD(k))){fusToggle(k);return}if(inR(p,FBT()))fusGo();else if(inR(p,FBQ()))closeFusion()}
function fusKey(e){const U=G.fus;if(!U){resumePlay();return}const go=['Enter','Space','NumpadEnter'].includes(e.code);if(U.ph==='anim'){if(go||e.code==='Escape')U.fast=true;return}if(U.ph==='end'){if(go||e.code==='Escape')fusEnd();return}
 const n=e.code.match(/^(Digit|Numpad)(\d)$/);if(e.code==='Escape')closeFusion();else if(n&&+n[2]>=1&&+n[2]<=G.team.length)fusToggle(+n[2]-1);else if(go)fusGo()}
function fusEnd(){const U=G.fus,z=U.res;const n=sp(z.out.id).name;msg(z.ok?`${n} rejoint l'équipe !${z.isNew?' (nouveau dans le bestiaire)':''}`:z.won?`${n} ressort avec un nouveau tir : ${pasGet(z.shot).n}`:`${n} ressort seul de la machine`);U.r.onF=true;G.fus=null;resumePlay()}
/* silhouette d'une couleur unie */
function fusMon(z,x,y,s,o={}){const d=sp(z.id);ctx.save();if(o.a!=null)ctx.globalAlpha*=o.a;if(o.sil){try{ctx.filter='brightness(0) invert(1)'}catch(_){}}drawMon(ctx,d,x,y,s,{dir:'front',walk:!!o.walk,sh:z.sh,noShadow:true});ctx.restore()}
/* jauge d'un tirage : la zone gagnante à gauche, un curseur qui file puis se pose sur le nombre tiré d'avance */
function fusGauge(y,p,u,k,lab,col,done){const x=SCX-240,w=480,h=18;ctx.textAlign='left';ctx.font=FF(15);ctx.fillStyle='#e8dff5';ctx.fillText(lab,x,y-9);ctx.textAlign='right';ctx.fillStyle=col;ctx.fillText(Math.round(p*100)+' %',x+w,y-9);
 uR(x-6,y-6,w+12,h+12,'#0b0810');uR(x-3,y-3,w+6,h+6,'#5a3e18');uR(x-3,y-3,w+6,3,'#e8b85a');uR(x,y,w,h,'#1a1422');const z=ups(w*p);uR(x,y,z,h,col);uR(x,y,z,3,'rgba(255,255,255,.45)');uR(x,y+h-3,z,3,'rgba(0,0,0,.3)');for(let i=1;i<10;i++)uR(x+ups(w*i/10),y,3,h,'rgba(0,0,0,.35)');
 if(k==null)return;/* trajet : 3 allers-retours qui ralentissent */
 const e=1-Math.pow(1-clamp(k,0,1),2.6),tr=(6+u)*e,f=tr%2,pos=f<1?f:2-f,cx=ups(x+clamp(pos,0,1)*(w-3));uR(cx-6,y-12,15,h+24,'#0b0810');uR(cx-3,y-9,9,h+18,done?(u<p?'#7ad15a':'#ff5040'):'#fff6d0');uR(cx,y-6,3,h+12,'#ffffff')}
const FA={in:1.5,g:2.6,r:1.1};
function fusSnd(U,k,fn){if(U.k[k])return;U.k[k]=1;fn()}
function drawFusion(){const U=G.fus;if(!U)return;const now=performance.now(),t=now/1000;ctx.save();/* pendant les tirages, le fond est opaque : la barre du haut montrerait déjà qui reste */ctx.fillStyle=U.ph==='anim'?'#08050c':'rgba(8,5,12,.9)';ctx.fillRect(0,0,W,H);menuPanel(39,54,W-78,H-90);ctx.textAlign='center';
 if(U.ph==='pick')fusDrawPick(U,t,now);else fusDrawAnim(U,t,now);ctx.restore()}
function fusHead(t1,t2,c){ctx.textAlign='center';ctx.font=FF(27);ctx.fillStyle='#0b0810';ctx.fillText(t1,SCX+2,96);ctx.fillStyle=c||FMP.c;ctx.fillText(t1,SCX,94);if(t2){ctx.font=FF(15);ctx.fillStyle='#d8cde8';ctx.fillText(t2,SCX,117)}}
const FMX=i=>SCX+i*32*4,FMY=296,FMS=4;
function fusDrawPick(U,t,now){const T=G.team,[i,j]=U.s,a=T[i],b=T[j];fusHead('Machine de fusion','Deux créatures entrent, une seule ressort.');
 const put=(m,k)=>m?()=>fusMon({id:m.id,sh:m.shiny},FMX(k),FMY-44+Math.sin(t*2+k)*4,1.9,{walk:true}):()=>{ctx.fillStyle='rgba(255,255,255,.35)';ctx.font=FF(34);ctx.fillText('?',FMX(k),FMY-46)};
 fusMachine(SCX,FMY,FMS,t,{a:put(a,-1),b:put(b,1),flow:!!(a&&b),out:()=>{ctx.fillStyle=a&&b?FMP.c:'rgba(255,255,255,.2)';ctx.font=FF(44);ctx.fillText('?',SCX,FMY-54)}});
 ctx.textAlign='center';if(a&&b){const p=fusChance(a,b),bo=p&&fusBoost(a,b),rec=fusRecs(a,b),kn=rec.filter(r=>Store.caught[r.id]);
  const l1=p?`Créature nouvelle : ${Math.round(p*100)} %`:'Créature nouvelle : impossible',l2=`Sinon, un des deux parents est perdu. Celui qui ressort a ${Math.round(fusT(a,b)*100)} % de chances de gagner un tir.`;
  ctx.font=FF(19);ctx.fillStyle=p?FMP.c:'#9a90a8';ctx.fillText(l1,SCX,368);ctx.font=FF(14);ctx.fillStyle=bo?'#ffd98a':'#b3a6c6';ctx.fillText(p?(bo?'Le Noyau de fusion pousse les chances, puis se brise.':kn.length?`Recette connue : ${kn.map(r=>sp(r.id).name).join(' ou ')}`:'Leurs types réagissent entre eux…'):'Leurs types ne réagissent pas, mais un tir reste possible.',SCX,389);
  ctx.fillStyle='#e8dff5';ctx.font=FF(14);ctx.fillText(l2,SCX,412)}
 else{ctx.font=FF(16);ctx.fillStyle='#d8cde8';ctx.fillText(a?'Choisis la seconde créature':'Choisis deux créatures de ton équipe',SCX,376);ctx.font=FF(14);ctx.fillStyle='#9a90a8';ctx.fillText('Les légendaires et les créatures qui peuvent encore évoluer sont refusées.',SCX,400)}
 T.forEach((m,k)=>{const c=FCD(k),on=U.s.includes(k),no=fusNo(m),hv=inR(mouse,c),d=sp(m.id),sk=U.no&&U.no.k===k&&now-U.no.t<300?Math.sin(now/18)*4:0;ctx.save();ctx.translate(sk,0);drawPlate(c.x,c.y,c.w,c.h,(hv&&!no)||on,!!no);
  if(on){ctx.strokeStyle='#f2c14e';ctx.lineWidth=3;ctx.strokeRect(c.x+1.5,c.y+1.5,c.w-3,c.h-3)}ctx.save();if(no)ctx.globalAlpha=.45;drawMon(ctx,d,c.x+42,c.y+56,1.25,{dir:'front',walk:hv&&!no,sh:m.shiny,still:!!no,noShadow:true});ctx.restore();
  ctx.textAlign='left';ctx.fillStyle=no?'#9a90a8':'#fff';let z=16;ctx.font=FF(z);while(ctx.measureText(d.name).width>c.w-90&&z>11){z-=.5;ctx.font=FF(z)}ctx.fillText(d.name,c.x+80,c.y+28);ctx.font=FF(13);ctx.fillStyle='#b3a6c6';ctx.fillText(`Nv ${m.lvl} · ${pvTxt(m.hp)}/${m.max} PV`,c.x+80,c.y+47);
  if(no){ctx.fillStyle='#ff8a7a';ctx.font=FF(12);wrap(no,c.x+80,c.y+65,c.w-88,14)}else{let x=c.x+80;for(const ty of[d.type,d.type2])if(ty){ctx.font=FF(12);const w=ups(ctx.measureText(TD[ty].n).width+12);uR(x,c.y+56,w,18,TD[ty].c);ctx.fillStyle='#1a1420';ctx.fillText(TD[ty].n,x+6,c.y+69);x+=w+3}if(m.held){ctx.save();ctx.beginPath();ctx.rect(c.x,c.y,c.w,c.h);ctx.clip();drawCharm(m.held,c.x+c.w-18,c.y+82,.6);ctx.restore()}}
  ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=FF(12);ctx.fillText(String(k+1),c.x+12,c.y+20);ctx.restore()});
 const B=FBT(),Q=FBQ(),rd=U.s.length===2;ctx.textAlign='center';woodBtn(B.x,B.y,B.w,B.h,rd&&(inR(mouse,B)||U.sure),!rd,t,0);ctx.font=FF(17);ctx.fillStyle=rd?(U.sure?'#ffb0a0':'#fff0c4'):'#8a7a68';ctx.textAlign='center';ctx.fillText(U.sure&&rd?'Sûr ? C\'est définitif':'Lancer la fusion',B.x+B.w/2,B.y+27);
 woodBtn(Q.x,Q.y,Q.w,Q.h,inR(mouse,Q),false,t,0);ctx.font=FF(17);ctx.fillStyle='#fff0c4';ctx.textAlign='center';ctx.fillText('Partir',Q.x+Q.w/2,Q.y+27)}
function fusDrawAnim(U,t,now){const z=U.res,dt=Math.min(.05,(now-U.last)/1000);U.last=now;U.t+=dt*(U.fast?3.5:1);const T=U.t,g1=z.p>0,a1=FA.in,e1=g1?a1+FA.g:a1,r1=g1?e1+FA.r:a1,a2=r1,e2=z.ok?a2:a2+FA.g,r2=z.ok?a2:e2+.8,end=r2+1.6;
 fusSnd(U,'in',()=>atkSnd('rumble',CX,CY,.5));if(g1&&T>e1)fusSnd(U,'g1',()=>z.ok?jingle('level'):atkSnd('thud',CX,CY));if(!z.ok&&T>e2)fusSnd(U,'g2',()=>z.won?jingle('level'):atkSnd('thud',CX,CY));if(T>r2)fusSnd(U,'out',()=>{jingle('capture');if(z.out.sh)jingle('chroma')});if(T>end&&U.ph!=='end')U.ph='end';
 const shk=T<r2&&T>.6?Math.sin(t*46)*(T>e2-.6||(g1&&T>e1-.6&&T<e1)?2.4:1.1)*(OPT.shake?1:0):0,melt=clamp((T-.4)/1.1,0,1),wh=T>r2?clamp(1-(T-r2)/.7,0,1):0,lostK=z.keep===0?1:0;
 const inA=(m,k,idx)=>()=>{if(T>r2)return;const fade=!z.ok&&T>r1&&idx===lostK?clamp(1-(T-r1)/.9,0,1):1,x=FMX(k)+shk,y=FMY-44+Math.sin(t*3+k)*4;fusMon(m,x,y,1.9,{walk:true,a:fade*(1-melt*.5)});fusMon(m,x,y,1.9,{sil:1,a:fade*melt*(.4+.25*Math.sin(t*9+k))})};
 fusHead(T>r2?(z.ok?'Fusion réussie !':z.won?'Un tir est né de l\'échec':'La fusion a échoué'):'Fusion en cours…',T>r2?null:'',T>r2?(z.ok?'#f2c14e':z.won?'#7ad15a':'#ff8a7a'):null);
 ctx.save();ctx.translate(shk*.4,0);fusMachine(SCX,FMY,FMS,t,{a:inA(z.a,-1,0),b:inA(z.b,1,1),flow:T<r2,out:()=>{if(T<r2){const q=.5+.5*Math.sin(t*8);for(let k=0;k<7;k++){const a=t*(2+k*.3)+k,rr=(10+k*4)*(1-.3*q);uR(ups(SCX+Math.cos(a)*rr),ups(FMY-68+Math.sin(a)*rr*1.3),6,6,k%2?FMP.c:FMP.p)}}else{fusMon(z.out,SCX,FMY-54+Math.sin(t*2)*4,2.3,{walk:true});if(wh>0)fusMon(z.out,SCX,FMY-54+Math.sin(t*2)*4,2.3,{sil:1,a:wh})}}});ctx.restore();
 if(T>r2&&T<r2+.5){ctx.save();ctx.globalAlpha=(1-(T-r2)/.5)*.7;uR(48,63,W-96,H-108,'#ffffff');ctx.restore()}
 if(T<r2){if(g1){fusGauge(392,z.p,z.u1,T<a1?null:(T-a1)/FA.g,'Premier tirage : une créature nouvelle',FMP.c,T>e1);if(T>e1){ctx.textAlign='center';ctx.font=FF(16);ctx.fillStyle=z.ok?'#7ad15a':'#ff8a7a';ctx.fillText(z.ok?'Réussi !':'Raté : un des deux parents est perdu',SCX,436)}}
  else{ctx.textAlign='center';ctx.font=FF(16);ctx.fillStyle='#9a90a8';ctx.fillText('Pas de créature nouvelle possible : un des deux parents est perdu',SCX,398)}
  if(!z.ok&&T>r1-.05){fusGauge(490,z.pt,z.u2,(T-a2)/FA.g,'Second tirage : un tir pour celui qui ressort','#f2c14e',T>e2);if(T>e2){ctx.textAlign='center';ctx.font=FF(16);ctx.fillStyle=z.won?'#7ad15a':'#ff8a7a';ctx.fillText(z.won?'Réussi !':'Raté : il ressort sans rien de plus',SCX,534)}}
  ctx.textAlign='center';ctx.font=FF(12.5);ctx.fillStyle='#8a7da0';ctx.fillText('Clic ou Espace : accélérer',SCX,582)}
 else{const d=sp(z.out.id),x=SCX-270,y=354;pxFramed(x,y,540,z.shot?192:120,{acc:z.ok?'#f2c14e':z.won?'#7ad15a':'#8a7da0',fill:'#211a2e'});ctx.textAlign='center';ctx.font=FF(24);ctx.fillStyle='#fff';ctx.fillText(`${z.out.sh?'✦ ':''}${d.name} · Nv ${z.out.lvl}`,SCX,y+40);ctx.font=FF(15);ctx.fillStyle='#b3a6c6';
  ctx.fillText(z.ok?`${tname(d)} · née de ${sp(z.a.id).name} et ${sp(z.b.id).name}`:`${sp(z.lost).name} est perdu`,SCX,y+64);if(z.ok)ctx.fillText('Elle garde la première capacité et les passifs de ses parents.',SCX,y+84);
  if(z.shot){const A=pasGet(z.shot);uR(x+30,y+99,480,3,'#3a3048');drawCT(z.shot,x+54,y+141,1.6);ctx.textAlign='left';ctx.font=FF(17);ctx.fillStyle=TD[A.ty].c;ctx.fillText(`${isFTir(z.shot)?'Tir de fusion':'Tir modifié'} : ${A.n}`,x+90,y+130);ctx.font=FF(13.5);ctx.fillStyle='#d8cde8';wrap(A.desc,x+90,y+150,424,17)}
  else{ctx.fillStyle='#d8cde8';ctx.font=FF(15);ctx.fillText('Pas de nouveau tir cette fois.',SCX,y+94)}
  if(U.ph==='end'){ctx.textAlign='center';ctx.font=FF(14);ctx.fillStyle=`rgba(242,193,78,${.7+.3*Math.sin(t*4)})`;ctx.fillText('Clic ou Espace : continuer',SCX,582)}}}
/* ---- recettes découvertes, dans l'encyclopédie ---- */
{const o=encyCats;encyCats=function(){const l=o();l.push({k:'fus',n:'Fusions',list:FUSR.map(r=>({key:'f:'+r.id,n:sp(r.id).name,d:`Une créature ${TD[r.t[0]].n} et une créature ${TD[r.t[1]].n}, à leur dernière évolution. Tir : ${pasGet(r.s).n}.`,tag:`${TD[r.t[0]].n} + ${TD[r.t[1]].n}`,c:'#7af0e0',ic:()=>drawMon(ctx,sp(r.id),32,40,.95,{still:true,dir:'front',noShadow:true})}))});return l}}
{const o=encyLock;encyLock=function(k){return k.startsWith('f:')?'Réussis cette fusion une fois pour garder sa recette ici.':o(k)}}
{const o=encyRender;encyRender=function(){const kn=Store.know;if(kn)for(const r of FUSR)if(Store.caught&&Store.caught[r.id])kn['f:'+r.id]=true;return o()}}
/* ---- mode test ---- */
const FTM=[['Mastobus',152],['Givraise',153],['Voltocampe',154],['Faucisaille',155],['Marionombre',156],['Véneflore',157]];
function tstFus(ids,F){G.test=true;G.leg=null;const lv=act().lvl;G.team=ids.map(i=>makeMon(i,lv));G.act=0;const r=R();r.type='fusion';r.enemies=[];r.wild=null;r.cleared=true;r.grid=null;r.fus=null;fusRoll(r);if(F)Object.assign(r.fus,F);r.onF=true;P.x=FPL.x;P.y=FPL.y+60;G.mode='play';openFusion(r)}
/* aller dans une vraie salle de fusion de la couche (créée si besoin), avec son équipe ; complète l'équipe s'il manque des créatures acceptées */
function tstFusRoom(){G.test=true;if(Object.values(G.rooms).some(r=>r.type==='legende'||r.type==='final')){G.leg=null;tstFloor(clamp(G.floor,1,8))}
 const L=Object.values(G.rooms);let r=L.find(q=>q.type==='fusion');if(!r){const c=L.filter(q=>q.type==='combat'&&!q.sz&&q!==R());r=pick(c.filter(q=>!q.visited).length?c.filter(q=>!q.visited):c);if(!r){tstSay('Pas de place dans cette couche');return}for(const k in r)if(k!=='gx'&&k!=='gy')delete r[k];r.type='fusion';r.cleared=true}
 r.locked=false;r.hidden=false;r.fus=null;const ok=()=>G.team.filter(m=>!fusNo(m)).length,rec=pick(FUSR);for(const t of rec.t)if(ok()<2&&G.team.length<4){const l=DEX.filter(d=>!isMythe(d)&&EVO[d.id].stage>=EVO[d.id].len&&hasT(d,t)&&!G.team.some(m=>m.id===d.id));G.team.push(makeMon(pick(l).id,act().lvl))}
 G.mode='play';enter(r.gx+','+r.gy,null);fusRoll(r);P.x=FPL.x;P.y=FPL.y+70;r.onF=false;resumePlay();msg('Marche sur la plaque pour ouvrir la machine')}
TST_TABS.push('Fusion');
{const n0=TST_ACTS.length,fin=t=>pick(DEX.filter(d=>!isMythe(d)&&EVO[d.id].stage>=EVO[d.id].len&&hasT(d,t))).id;
 const pr=(x,y)=>{const a=fin(x);let b=fin(y);for(let k=0;k<20&&b===a;k++)b=fin(y);return[a,b]};
 TST_ACTS.push(['Avoir une exclusive',FTM.map(([n,id])=>[n,()=>{const m=makeMon(id,act().lvl),r=FUSR.find(q=>q.id===id);m.pas.push(r.s);if(G.team.length>=4)G.team[G.act]=m;else{G.team.push(m);G.act=G.team.length-1}tstSay(`${n} avec ${pasGet(r.s).n}`)}])],
  ['Machine de fusion',[['Aller dans une salle de fusion',tstFusRoom],['Paire avec recette',()=>tstFus(pr(...pick(FUSR).t))],['Fusion réussie',()=>tstFus(pr(...pick(FUSR).t),{a:.1})],['Ratée, tir gagné',()=>tstFus(pr(...pick(FUSR).t),{a:.9,b:.1})],['Ratée, rien gagné',()=>tstFus(pr(...pick(FUSR).t),{a:.9,b:.9})],['Paire sans recette',()=>tstFus(pr('combat','insecte'),{b:.1})],['Noyau de fusion',()=>{gainCharm('noyau',P.x,P.y);tstSay('Noyau ajouté au sac')}]]]);
 const o=tstCols;tstCols=function(){return tstTab===TST_TABS.indexOf('Fusion')?TST_ACTS.slice(n0,n0+2):tstTab===3?TST_ACTS.slice(11,n0):o()}}
