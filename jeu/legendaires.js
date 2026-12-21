/* Capture Donjon — jeu/legendaires.js */
/* ================= légendaires : la quête de Pétaix =================
   Voir LEGENDAIRES.md. État de la partie dans G.leg = {k:'petaix', st, tk, tx, ty} :
   · 'orbe'    : le boss de la couche 3 a été achevé par une attaque Électrik ; l'Orbe d'orage est fixé
                 sur la créature qui a porté le coup (m.orb), il ne peut pas être retiré.
                 Cette créature subit les attaques Sol ×1,5 (couches.js, hurt). Si elle meurt, l'orbe se brise.
   · 'brise'   : l'orbe s'est brisé, Pétaix est perdu pour la partie (rien d'autre ne se passe).
   · 'tornade' : le boss de la couche 5 est vaincu avec l'orbe intact : l'orbe frappe le plafond, qui se fend,
                 et une tornade se forme dans la salle du boss (G.leg.tk, tx, ty). Y entrer emporte au ciel ;
                 prendre l'escalier normal laisse passer l'orage ('passe').
   · 'ciel'    : la couche 6 est remplacée par la couche de l'orage (étape 2).
   · 'fini'    : la couche de l'orage est terminée.
   Une seule quête par partie : la première épreuve réussie fixe le légendaire. */
const LEGQ={petaix:{id:145,orbF:3,doorF:5,ty:'elec',orb:'Orbe d\'orage',c:'#7af0ff',c2:'#ffd84a',sky:'Les Hauteurs de l\'Orage'},
 oumoark:{id:146,orbF:2,doorF:4,ty:'feu',orb:'Orbe de feu',c:'#ff8a2a',c2:'#ffe08a',sky:'Le Cœur du Volcan'},
 quazuix:{id:144,orbF:4,doorF:7,ty:'glace',orb:'Orbe de glace',c:'#9be7ff',c2:'#ffffff',sky:'Le Cœur du Glacier'}};
/* couleurs de l'orbe selon la quête : m.orb = 'orage' ou 'feu' */
const ORBC={orage:{c:'#7af0ff',hi:'#e8fdff',g:'122,240,255',sp:'#ffd84a'},feu:{c:'#ff8a2a',hi:'#ffe08a',g:'255,140,50',sp:'#ff5040'},glace:{c:'#9be7ff',hi:'#ffffff',g:'155,231,255',sp:'#e8fbff'}};
const orbK=()=>G.leg&&G.leg.k==='oumoark'?'feu':G.leg&&G.leg.k==='quazuix'?'glace':'orage';
const LEGP=3,TOR_T=2.9;
/* ---- qui a porté le dernier coup au dresseur ---- */
{const o=hit;hit=function(t,b,wild){if(t&&t.kind==='trainer'&&b&&b.own)G.lastTr={ty:b.type,i:G.act,t:performance.now()};return o(t,b,wild)}}
function orbCarrier(){return[...(G.team||[]),G.pension].find(m=>m&&m.orb)||null}
{const o=bossEnd;bossEnd=function(r,won){const b=r.boss,was=!b||b.ph==='done',tr=r.enemies.find(e=>e.kind==='trainer'),lh=G.lastTr,tx=tr?tr.x:CX,ty=tr?tr.y:CY-60;o(r,won);if(was||!b||b.final||!won)return;legBossWon(r,lh,tx,ty)}}
function legBossWon(r,lh,tx,ty){const now=performance.now(),Q=LEGQ.petaix;
 if(G.floor===Q.orbF&&!G.leg&&lh&&lh.ty===Q.ty&&now-lh.t<400){const m=G.team[lh.i];if(!m||m.ko)return;
  G.leg={k:'petaix',st:'orbe'};m.orb='orage';G.legFx={k:'pose',t0:now,x:tx,y:ty,i:lh.i};
  setTimeout(()=>{if(G.leg&&G.leg.st==='orbe'){msg('Un orage gronde au loin…');atkSnd('rumble',null,null,1.2)}},900);
  setTimeout(()=>{if(G.leg&&G.leg.st==='orbe')msg(`${Q.orb} se fixe sur ${sp(m.id).name} : il ne peut plus être retiré`)},2400);saveRun();return}
 if(G.floor===Q.doorF&&G.leg&&G.leg.k==='petaix'&&G.leg.st==='orbe'){const c=orbCarrier();if(!c||c.ko||!G.team.includes(c))return;
  const[x,y]=torSpot(r);Object.assign(G.leg,{st:'tornade',tk:G.cur,tx:x,ty:y,t0:now+1600});G.legFx={k:'plafond',t0:now+1600,x,y};
  setTimeout(()=>{if(G.leg&&G.leg.st==='tornade'){msg('L\'orbe d\'orage s\'agite…');atkSnd('buzz',null,null,.9)}},1500);saveRun()}}
/* emplacement de la tornade : à gauche de l'escalier central, sur une case libre */
function torSpot(r){const x=Math.max(IX0+70,CX-230),y=CY;if(r&&r.grid){const c0=Math.floor((x-40-IX0)/TS),c1=Math.floor((x+40-IX0)/TS),w0=Math.floor((y-40-IY0)/TS),w1=Math.floor((y+40-IY0)/TS);for(let w=w0;w<=w1;w++)for(let c=c0;c<=c1;c++)if(c>=0&&c<COLS&&w>=0&&w<ROWS)r.grid[w*COLS+c]=0}return[x,y]}
/* ---- l'orbe se brise si sa créature meurt ou quitte l'équipe ---- */
function breakOrb(m,why){const L=G.leg;L.st='brise';if(L.k==='quazuix'){if(m)m.orb=null;burst(P.x,P.y,'#9be7ff',26,200);burst(P.x,P.y,'#ffffff',14,140);atkSnd('tink');atkSnd('ring');G.shake=Math.max(G.shake||0,.2);msg(why||'L\'Orbe de glace se brise… L\'hiver s\'éloigne');saveRun();return}
 if(L.k==='oumoark'){if(m)m.orb=null;burst(P.x,P.y,'#ff8a2a',26,200);burst(P.x,P.y,'#3a3a3a',14,120);atkSnd('souffle');G.shake=Math.max(G.shake||0,.2);msg(why||'L\'Orbe de feu s\'éteint… La braise n\'est plus que cendre');saveRun();return}
 if(m)m.orb=null;burst(P.x,P.y,'#7af0ff',26,200);burst(P.x,P.y,'#ffffff',12,120);atkSnd('ring');G.shake=Math.max(G.shake||0,.2);
 msg('L\'Orbe d\'orage se brise… L\'orage s\'éloigne');saveRun()}
function legUpd(dt){const L=G.leg;if(!L)return;
 if(L.st==='orbe'){const c=orbCarrier();if(!c||c.ko)breakOrb(c);return}
 if(L.st==='tornade'&&G.cur===L.tk&&G.mode==='play'){const now=performance.now();if(now-L.t0>TOR_T*1000&&dist(P.x,P.y,L.tx,L.ty)<26)startTornado();
  if(now>L.t0+TOR_T*1000&&Math.random()<dt*1.2)atkSnd('wind',L.tx,L.ty,.8)}}
{const o=update;update=function(dt){o(dt);try{legUpd(dt)}catch(e){logErr('leg',e)}}}
/* ---- passage d'une couche à l'autre ---- */
{const o=nextFloor;nextFloor=function(){const L=G.leg;
 if(L&&(L.st==='tornade'||(L.st==='orbe'&&G.floor>=LEGQ[L.k].doorF)||L.st==='porte')){const fe=L.k==='oumoark';L.st='passe';const c=orbCarrier();if(c)c.orb=null;setTimeout(()=>msg(fe?'Derrière toi, la lave se refige et referme le passage…':'L\'orage s\'est éloigné sans toi…'),2600)}
 else if(L&&L.st==='ciel'&&G.floor>=6&&!L.inSky){L.st='fini';const c=orbCarrier();if(c)c.orb=null}
 if(L)L.inSky=false;o()}}
/* ---- la tornade : on s'envole ---- */
const TW_SPIN=1.7,TW_GEN=2.1,TW_OPEN=4.6,TW_END=5.1;
function startTornado(){if(G.mode!=='play'||G.desc)return;const L=G.leg;G.mode='descend';atkSnd('whoosh');atkSnd('wind',null,null,1.6);
 G.desc={storm:true,t:0,from:G.floor,to:G.floor+1,gen:false,hideP:true,px:P.x,py:P.y,tx:L.tx,ty:L.ty,id:act().id,sh:act().shiny,
  clouds:Array.from({length:16},(_,i)=>({x:Math.random()*W,y:Math.random()*H,v:rnd(160,420),s:rnd(.6,1.5),k:i%4})),gusts:Array.from({length:30},()=>({x:Math.random()*W,y:Math.random()*H,v:rnd(500,1000),l:rnd(30,90)}))};
 for(const k in keys)keys[k]=false;mouse.down=false}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.storm){o(dt);return}d.t+=dt;
 if(!d.gen&&d.t>=TW_GEN){d.gen=true;d.hideP=false;G.leg.st='ciel';G.leg.inSky=true;G.mode='play';nextFloor();G.mode='descend';d.flash=0}
 for(const c of d.clouds){c.y+=c.v*dt;if(c.y>H+80){c.y=-80-rnd(0,60);c.x=Math.random()*W}}
 for(const s of d.gusts){s.y+=s.v*dt;s.x+=s.v*.25*dt;if(s.y>H+s.l){s.y=-s.l-rnd(0,80);s.x=Math.random()*W-100}}
 if(d.gen&&Math.random()<dt*.9){d.flash=1;atkSnd('rumble',null,null,.7)}if(d.flash>0)d.flash=Math.max(0,d.flash-dt*4);
 if(d.t>=TW_END){G.desc=null;resumePlay();msg(`${LEGQ.petaix.sky} : le vent souffle par rafales…`)}}}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.storm){if(d.gen&&d.t<TW_OPEN)d.t=TW_OPEN;return}o()}}
/* nuages en pixel art (grille de 3 px), dessinés une fois */
let CLOUDC=null;
function cloudCvs(){if(CLOUDC)return CLOUDC;CLOUDC=[];for(let k=0;k<4;k++){const R0=mulberry(91+k*17),n=4+k,bl=[];for(let i=0;i<n;i++)bl.push([(i-(n-1)/2)*9+R0()*4,R0()*6-3,7+R0()*6]);
  const Wc=n*10+30,Hc=34,cv=document.createElement('canvas');cv.width=Wc*LEGP;cv.height=Hc*LEGP;const g=cv.getContext('2d');
  for(let y=0;y<Hc;y++)for(let x=0;x<Wc;x++){let v=0;for(const[bx,by,br]of bl){const dx=x-Wc/2-bx,dy=(y-Hc/2-by)*1.5;v=Math.max(v,1-Math.hypot(dx,dy)/br)}if(v<=0)continue;
   g.fillStyle=v>.55?'#ffffff':v>.3?'#dfe8f6':v>.12?'#b4c4dc':'#8ea2c2';g.fillRect(x*LEGP,y*LEGP,LEGP,LEGP)}CLOUDC.push(cv)}return CLOUDC}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.storm){o();return}const t=d.t,ease=q=>q*q*(3-2*q),Q=LEGQ.petaix;
 if(t<TW_GEN){// la créature est aspirée et monte en tournoyant, puis l'écran blanchit
  const q=Math.min(1,t/TW_SPIN),e=ease(q),ang=t*14,rad=(1-e)*Math.max(0,dist(d.px,d.py,d.tx,d.ty))*.6+10*(1-e),x=d.tx+Math.cos(ang)*rad-CAM.x,y=d.ty+Math.sin(ang)*rad*.45-170*e*e-CAM.y,sc=1.1*SPR_K*(1-.55*e);
  ctx.save();ctx.translate(0,0);drawTornado(d.tx-CAM.x,d.ty-CAM.y,1+e*.6,performance.now()/1000,1);if(q<1){ctx.globalAlpha=1;drawMon(ctx,sp(d.id),x,y,sc,{sh:d.sh,lx:Math.cos(ang),ly:Math.sin(ang),walk:true})}ctx.restore();
  const f=Math.max(0,(t-TW_SPIN*.7)/(TW_GEN-TW_SPIN*.7));ctx.fillStyle=`rgba(220,236,255,${Math.min(1,f)})`;ctx.fillRect(0,0,W,H);return}
 if(t>=TW_OPEN){ctx.fillStyle=`rgba(220,236,255,${1-ease((t-TW_OPEN)/(TW_END-TW_OPEN))})`;ctx.fillRect(0,0,W,H);return}
 const q=(t-TW_GEN)/(TW_OPEN-TW_GEN),a=Math.min(1,q*5,(1-q)*6);
 {const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16203c');g.addColorStop(.6,'#3d5a8a');g.addColorStop(1,'#8fb0d8');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 const C=cloudCvs();for(const c of d.clouds){const cv=C[c.k],w=cv.width*c.s,h=cv.height*c.s;ctx.globalAlpha=.55+.3*(c.s-.6);ctx.drawImage(cv,Math.round(c.x-w/2),Math.round(c.y-h/2),w,h)}ctx.globalAlpha=1;
 ctx.fillStyle='rgba(255,255,255,.55)';for(const s of d.gusts){for(let k=0;k<s.l;k+=LEGP*2)ctx.fillRect(Math.round((s.x+k*.25)/LEGP)*LEGP,Math.round((s.y+k)/LEGP)*LEGP,LEGP,LEGP*2)}
 {const ang=t*9,x=SCX+Math.cos(ang)*24,y=430+Math.sin(ang)*8-Math.sin(t*2)*6;drawMon(ctx,sp(d.id),x,y,.8*SPR_K,{sh:d.sh,lx:Math.cos(ang),ly:Math.sin(ang),walk:true})}
 if(d.flash>0){ctx.fillStyle=`rgba(240,250,255,${.6*d.flash})`;ctx.fillRect(0,0,W,H)}
 ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle='#d8e6ff';ctx.font=F(15,600);ctx.fillText('Une tornade t\'emporte dans les airs…',SCX,190);
 ctx.fillStyle=Q.c;ctx.font=F(16,700);ctx.fillText(`COUCHE ${d.to}`,SCX,250);ctx.fillStyle='#fff';ctx.font=F(40,700);ctx.fillText(Q.sky,SCX,298);
 ctx.fillStyle='#c8d8f0';ctx.font=F(14);ctx.fillText('Le royaume de l\'orage : vent, éclairs et vide',SCX,330);
 if(t>TW_GEN+1.2){ctx.fillStyle='#6a7fa8';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-40)}ctx.globalAlpha=1}}
/* ---- dessin de la tornade (pixel art, grille de 3 px) ---- */
function drawTornado(x,y,s,t,a){const p=LEGP,N=Math.round(52*s),PAL=['#6f7f9e','#9aabc8','#c4d2e8','#eef4fc'];ctx.save();ctx.globalAlpha=a;
 ctx.fillStyle='rgba(20,24,40,.3)';ctx.beginPath();ctx.ellipse(x,y+4,22*s,7*s,0,0,7);ctx.fill();
 for(let i=0;i<N;i++){const by=Math.round((y-i*p)/p)*p,wd=Math.max(p*2,Math.round((9+i*1.3)*s/p)*p),off=Math.round(Math.sin(t*4.5+i*.11)*(2+i*.28)*s/p)*p;
  for(let xx=-wd;xx<wd;xx+=p){const u=xx/wd,edge=Math.abs(u)>.86,v=.5+.5*Math.sin(u*2.4+t*9-i*.16)+(.25-Math.abs(u)*.3);const k=edge?0:Math.max(0,Math.min(3,Math.floor(v*3.2)));ctx.fillStyle=PAL[k];ctx.globalAlpha=a*(edge?.5:.78);ctx.fillRect(x+off+xx,by,p,p)}}
 ctx.globalAlpha=a;for(let k=0;k<12;k++){const an=t*6+k*.53,h=(k*17+t*90)%(N*p),r=(10+h*.43)*s;ctx.fillStyle=k%3?'#8a7a5a':'#ffffff';ctx.fillRect(Math.round((x+Math.cos(an)*r)/p)*p,Math.round((y-h+Math.sin(an)*r*.3)/p)*p,p,p)}
 ctx.restore()}
/* ---- dans la salle : rond de lumière, pluie, cailloux et tornade ---- */
function legRoomFloor(r,t){const L=G.leg;if(!L||L.st!=='tornade'||G.cur!==L.tk)return;const now=performance.now(),u=(now-L.t0)/1000;if(u<.35)return;
 const op=Math.min(1,(u-.35)/.5),x=L.tx,y=L.ty;
 {const g=ctx.createRadialGradient(x,y,4,x,y,74);g.addColorStop(0,`rgba(220,236,255,${.42*op})`);g.addColorStop(.7,`rgba(170,200,240,${.18*op})`);g.addColorStop(1,'rgba(170,200,240,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,74,44,0,0,7);ctx.fill()}
 ctx.fillStyle=`rgba(40,48,70,${.35*op})`;const R0=mulberry(7);for(let k=0;k<9;k++){const an=R0()*6.28,rr=40+R0()*30;ctx.fillRect(Math.round((x+Math.cos(an)*rr)/LEGP)*LEGP,Math.round((y+Math.sin(an)*rr*.6)/LEGP)*LEGP,LEGP*2,LEGP)}
 if(u>TOR_T-1.1){const g=Math.min(1,(u-(TOR_T-1.1))/1.1);drawTornado(x,y,.35+.65*g,t,Math.min(1,g*1.4))}}
function legRoomOver(t){const L=G.leg,now=performance.now(),F0=G.legFx;
 if(F0&&F0.k==='pose'){const u=(now-F0.t0)/1000,m=G.team[F0.i];if(u>2||!m){G.legFx=null}else{const q=Math.min(1,u/1.2),e=q*q*(3-2*q),tx=G.act===F0.i?P.x:m.fx,ty=G.act===F0.i?P.y:m.fy,x=F0.x+(tx-F0.x)*e,y=F0.y+(ty-F0.y)*e-Math.sin(q*Math.PI)*90;
   if(q<1){for(let k=1;k<6;k++){const qq=Math.max(0,q-k*.03),ee=qq*qq*(3-2*qq);drawOrbPx(F0.x+(tx-F0.x)*ee,F0.y+(ty-F0.y)*ee-Math.sin(qq*Math.PI)*90,1.6-k*.22,t,.5-k*.08)}drawOrbPx(x,y,1.8,t,1)}
   else{const v=(u-1.2)/.8;ctx.strokeStyle=`rgba(${ORBC[orbK()].g},${1-v})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(tx,ty,14+v*60,0,7);ctx.stroke();if(!F0.hit){F0.hit=1;burst(tx,ty,ORBC[orbK()].c,24,180);burst(tx,ty,ORBC[orbK()].sp,10,120);atkSnd(orbK()==='feu'?'souffle':'zap');G.shake=Math.max(G.shake||0,.15)}}}}
 if(F0&&F0.k==='plafond'){const u=(now-F0.t0)/1000;if(u>TOR_T+.4)G.legFx=null;else if(u>0){const c=orbCarrier(),cx=c&&G.team[G.act]===c?P.x:c?c.fx:P.x,cy=c&&G.team[G.act]===c?P.y:c?c.fy:P.y;
   if(u<.6){const q=u/.6,e=q*q;drawOrbPx(cx+(F0.x-cx)*e,cy+(F0.y-cy)*e-150*e,1.6+e,t,1)}
   else if(u<.95){if(!F0.bolt){F0.bolt=1;atkSnd('zap');atkSnd('rumble',null,null,1);G.shake=Math.max(G.shake||0,.45);burst(F0.x,F0.y,'#ffffff',30,240);burst(F0.x,F0.y,'#8a7a5a',18,160)}
    const v=(u-.6)/.35;ctx.fillStyle=`rgba(240,250,255,${.55*(1-v)})`;ctx.fillRect(CAM.x-40,CAM.y,W+80,H);ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.beginPath();let bx=F0.x,by=F0.y-150;ctx.moveTo(bx,by);for(let k=1;k<=6;k++){bx=F0.x+(k<6?rnd(-14,14):0);by=F0.y-150+k*25;ctx.lineTo(bx,by)}ctx.stroke();ctx.strokeStyle='#7af0ff';ctx.lineWidth=2;ctx.stroke()}
   else if(u<1.6){const q=(u-.95)/.65,e=q*q*(3-2*q);drawOrbPx(F0.x+(cx-F0.x)*e,F0.y-150+(cy-F0.y+150)*e-Math.sin(q*Math.PI)*40,2.4-e*.8,t,1)}
   if(u>.6&&u<2.2){const R0=mulberry(13);for(let k=0;k<7;k++){const d0=.65+R0()*1.2,v=(u-d0)/.45;if(v<0||v>1)continue;const rx=F0.x+(R0()-.5)*90,ry=F0.y+(R0()-.5)*50,h=(1-v*v)*160;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(rx-4,ry,8,3);ctx.fillStyle=k%2?'#8a7a5a':'#6a5a40';ctx.fillRect(Math.round(rx/LEGP)*LEGP-3,Math.round((ry-h)/LEGP)*LEGP,6,6)}}}}
 if(L&&L.st==='tornade'&&G.cur===L.tk){const u=(now-L.t0)/1000;if(u>.4){const op=Math.min(1,(u-.4)/.6),x=L.tx,y=L.ty,top=Math.max(CAM.y+TOP,IY0-WT);
   const g=ctx.createLinearGradient(0,top,0,y);g.addColorStop(0,`rgba(200,224,255,${.2*op})`);g.addColorStop(1,`rgba(200,224,255,${.06*op})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-46,top);ctx.lineTo(x+46,top);ctx.lineTo(x+70,y);ctx.lineTo(x-70,y);ctx.closePath();ctx.fill();
   ctx.fillStyle=`rgba(210,228,255,${.6*op})`;for(let k=0;k<26;k++){const s=(k*0.137+t*1.9)%1,rx=x-60+((k*37)%120),ry=top+(y-top)*s;ctx.fillRect(Math.round(rx/LEGP)*LEGP,Math.round(ry/LEGP)*LEGP,LEGP,LEGP*3)}
   if(u>TOR_T&&dist(P.x,P.y,x,y)<140){ctx.globalAlpha=Math.min(1,(u-TOR_T)*2)*(.6+.4*Math.sin(t*4));ctx.fillStyle='#d8e6ff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText('Entrer dans la tornade',x,y-150);ctx.globalAlpha=1}}}
 /* l'orbe tourne autour de la créature qui le porte */
 if(L&&(L.st==='orbe'||L.st==='tornade'||L.st==='ciel'||L.st==='porte')&&!(F0&&F0.k==='pose')){G.team.forEach((m,i)=>{if(!m.orb||m.ko)return;const me=i===G.act,x=me?P.x:m.fx,y=me?P.y:m.fy,an=t*2.6+i,rr=me?24:17;drawOrbPx(x+Math.cos(an)*rr,y-6+Math.sin(an)*rr*.45,me?1.2:.9,t,1,m.orb)})}}
/* l'orbe : petite sphère cyan cerclée d'or, pixel art */
function drawOrbPx(x,y,s,t,a,k){const O=ORBC[k||orbK()]||ORBC.orage,p=s>=1.1?3:2,R=s>=1.6?4:3;ctx.save();ctx.globalAlpha=a;
 const g=ctx.createRadialGradient(x,y,1,x,y,p*R*2.6);g.addColorStop(0,`rgba(${O.g},.45)`);g.addColorStop(1,`rgba(${O.g},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,p*R*2.6,0,7);ctx.fill();
 const x0=Math.round(x/p)*p,y0=Math.round(y/p)*p,half=(k||orbK())==='glace'&&!(G.leg&&G.leg.k==='quazuix'&&G.leg.full);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d>R+.3)continue;if(half&&i>((j&1)?0:1))continue;if(half&&i===((j&1)?0:1)&&d<=R-.7){ctx.fillStyle='#ffffff';ctx.fillRect(x0+i*p,y0+j*p,p,p);continue}ctx.fillStyle=d>R-.7?'#c8901a':(i<0&&j<0&&d<R-.6)?'#ffffff':d<1.3?O.hi:O.c;ctx.fillRect(x0+i*p,y0+j*p,p,p)}
 if(Math.sin(t*9+x)>.6){ctx.fillStyle=O.sp;ctx.fillRect(x0+(R+1)*p,y0-p,p,p);ctx.fillRect(x0+(R+2)*p,y0,p,p)}ctx.restore()}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);try{legRoomFloor(r,t)}catch(e){logErr('legF',e)}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{legRoomOver(t)}catch(e){logErr('legO',e)}}}
/* ---- icône de l'orbe sur la carte d'équipe ---- */
{const o=hudTeam;hudTeam=function(t){o(t);if(!G.team)return;G.team.forEach((m,i)=>{if(m.orb)drawOrbPx(8+i*81+75-11,6+12,.75,t,1,m.orb)})}}
/* ---- sauvegarde de la partie ---- */
function packLeg(){const L=G.leg;if(!L)return null;return{k:L.k,st:L.st,tk:L.tk||null,tx:L.tx||0,ty:L.ty||0,dx:L.dx||0,dy:L.dy||0}}
{const o=saveRun;saveRun=function(){o();const s=Store.runs&&Store.runs[Store.slot];if(!s||!G.team)return;s.leg=packLeg();s.orbI=G.team.findIndex(m=>m.orb);s.orbP=!!(G.pension&&G.pension.orb);Store.saveProgress()}}
{const o=sanitizeRun;sanitizeRun=function(x){const r=o(x);if(!r||!x||typeof x!=='object')return r;const L=x.leg;
 if(L&&typeof L==='object'&&LEGQ[L.k]&&['orbe','brise','tornade','ciel','fini','passe','porte','volcan','glacier'].includes(L.st))r.leg={k:L.k,st:L.st,tk:typeof L.tk==='string'?L.tk:null,tx:Number.isFinite(+L.tx)?+L.tx:0,ty:Number.isFinite(+L.ty)?+L.ty:0,dx:clamp(Math.round(+L.dx)||0,-1,1),dy:clamp(Math.round(+L.dy)||0,-1,1)};
 r.orbI=Number.isInteger(x.orbI)&&x.orbI>=0&&x.orbI<r.team.length?x.orbI:-1;r.orbP=!!x.orbP;return r}}
{const o=newGame;newGame=function(id,snap){o(id,snap);G.legFx=null;G.lastTr=null;G.leg=snap&&snap.leg?{...snap.leg}:null;
 if(snap&&G.team){if(snap.orbI>=0&&G.team[snap.orbI])G.team[snap.orbI].orb=orbK();if(snap.orbP&&G.pension)G.pension.orb=orbK()}
 const L=G.leg;if(L&&L.st==='tornade'){if(!L.tk||!G.rooms[L.tk]){L.st='passe'}else L.t0=performance.now()-TOR_T*1000}
 if(L&&L.st==='orbe'&&!orbCarrier())L.st='brise'}}
