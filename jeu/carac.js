/* Capture Donjon — jeu/carac.js */
/* ================= onglet Statistiques de la fiche (menu F) =================
   Pour chaque stat : la base de l'espèce, ce qui s'y ajoute (niveau, points, vitamines, passifs, breloque, chromatique)
   et la valeur actuelle ; à droite, les moyens concrets de renforcer la créature. */
const ptsLab=v=>v>0?`Points ×${v}`:v<0?`Points −${-v}`:'Points';
const pctT=v=>`${v>=0?'+':'−'}${Math.abs(Math.round(v*100))} %`;
function caracRows(m){const d=sp(m.id),b=d.st,u=m.up||{},k=n=>Math.max(.5,1+UPP[n]*(u[n]||0)),ps=PS(m),lvK=1+.015*(m.lvl-1),lvHp=Math.floor((m.lvl-1)/2),f=v=>Math.round(v*100)/100;
 const srcs=(arr)=>arr.filter(([,v])=>Math.abs(v)>.004);
 return[
  {n:'PV max',c:'#ff6b7a',base:b.hp,now:m.max,fmt:v=>`${Math.round(v)}`,absSrc:true,src:srcs([['Niveau',lvHp],['Vitamines, évolution…',m.max-b.hp-lvHp]])},
  {n:'Force',c:'#ff6b5a',base:b.dmg,now:b.dmg*lvK*k('dmg')*ps.dmg,fmt:v=>f(v).toFixed(2),src:srcs([['Niveau (+1,5 %/niv.)',lvK-1],[ptsLab(u.dmg),k('dmg')-1],['Passifs, breloque, ✦',ps.dmg-1]])},
  {n:'Cadence',c:'#f2c14e',base:1/b.rate,now:k('rate')*ps.rate/b.rate,fmt:v=>`${v.toFixed(1)} /s`,src:srcs([[ptsLab(u.rate),k('rate')-1],['Passifs, breloque',ps.rate-1]])},
  {n:'Vitesse',c:'#7dff8a',base:b.spd,now:b.spd*k('spd')*ps.spd,fmt:v=>`${Math.round(v)}`,src:srcs([[ptsLab(u.spd),k('spd')-1],['Passifs, breloque, ✦',ps.spd-1]])},
  {n:'Vitesse des tirs',c:'#9be7ff',base:b.ss,now:b.ss*k('ss')*ps.ss,fmt:v=>`${Math.round(v)}`,src:srcs([[ptsLab(u.ss),k('ss')-1],['Passifs, breloque, ✦',ps.ss-1]])},
  {n:'Portée',c:'#b98cff',base:b.ss*b.range,now:b.ss*b.range*reachK(m)*ps.ss,fmt:v=>`${Math.round(v)}`,src:srcs([[ptsLab(u.range),reachK(m)-1],['Passifs, breloque, ✦',ps.ss-1]]),note:reachFull(m)?'Elle tire déjà aussi loin que possible':undefined}]}
function caracTips(m){const d=sp(m.id),L=[],nx=evoNext(m.id,m),el=evoLevel(m.id);
 if(m.pts>0)L.push(['#f2c14e',`${m.pts} point${m.pts>1?'s':''} à répartir`,'Onglet Progression : +15 % par point dans la stat de ton choix (+10 % en Vitesse).']);
 else L.push(['#f2c14e','Points de stats',`1 point à chaque niveau${isSolo(m.id)?', 1 de plus tous les 3 niveaux':''} (et en refusant un pouvoir) : +15 % par point, +10 % en Vitesse.`]);
 L.push(['#9be7ff','Monter de niveau',`+1,5 % de Force par niveau et +1 PV tous les 2 niveaux. Prochain niveau : ${Math.max(0,xpNeed(m.lvl)-m.xp)} XP.`]);
 if(nx&&el){const a=d.st,bb=sp(m.id===133?134:nx).st;const dl=[['PV',bb.hp-a.hp+1,0],['Force',bb.dmg/a.dmg-1,1],['Cadence',a.rate/bb.rate-1,1],['Vitesse',bb.spd/a.spd-1,1]].filter(x=>Math.abs(x[1])>.01).map(([n,v,p])=>p?`${n} ${pctT(v)}`:`${n} ${v>0?'+':''}${v}`).join(', ');
  L.push(['#d08aff',`Évolution au niveau ${el}`,`${m.id===133?'Selon la breloque tenue. ':''}Gains : ${dl||'à découvrir'}.`])}
 else if(isSolo(m.id))L.push(['#d08aff','Sans évolution',`En échange, 1 point de stats bonus tous les 3 niveaux. Prochain : niveau ${(Math.floor(m.lvl/SOLO_LV)+1)*SOLO_LV}.`]);
 else L.push(['#d08aff','Évolution','Forme finale : ses stats de base ne changeront plus.']);
 L.push(['#ffd6f5','Vitamines et Super Bonbons','Vitamine : ±1 point au hasard. Super Bonbon : +1 niveau.']);
 L.push(['#e8dff5','Breloques et CT','Une breloque tenue et les passifs ou tirs appris via les CT s\'ajoutent à la colonne « Passifs ».']);
 if(hasT(d,'plante'))L.push(['#7dff8a','Hautes herbes','En type Plante dans les hautes herbes : +30 % de Force et +12 % de vitesse.']);
 if(m.shiny&&CHROMA[m.chroma])L.push(['#fff6c8',`✦ ${CHROMA[m.chroma].n}`,CHROMA[m.chroma].d+' (déjà compté).']);
 return L}
function wrapTxt(t,w){const out=[];let line='';for(const wd of t.split(' ')){const tt=line?line+' '+wd:wd;if(ctx.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt}if(line)out.push(line);return out}
function drawCarac(m){const d=sp(m.id),tc=TD[d.type].c,rows=caracRows(m),lx=40,lw=560,ty=132;
 mPanel(lx,ty,lw,478,null,tc);{const s=`${d.name} niveau ${m.lvl}`;let fs=20;ctx.font=FF(fs);while(ctx.measureText(s).width>150&&fs>13){fs-=.5;ctx.font=FF(fs)}goldTxt(s,lx+22,ty+44,fs,'left')}
 ctx.save();ctx.font=FF(13,400);ctx.fillStyle='#a89cbc';ctx.textAlign='left';ctx.fillText('base de l\'espèce → actuel',lx+178,ty+44);ctx.textAlign='right';ctx.fillText('actuel',lx+lw-22,ty+44);ctx.restore();
 const t=performance.now()/1000;
 rows.forEach((r,i)=>{const y=ty+58+i*69,bx=lx+182,bw=lw-182-118,mx=Math.max(r.now,r.base)*1.15||1,seed=40+i*37,px=lx+12,pw=lw-24,ph=62;
  /* plaque irrégulière, légèrement décalée d'une ligne à l'autre */
  const off=(i%2?3:-2);ctx.save();roughPath(px+off,y-4,pw-Math.abs(off),ph,7,seed,1.6);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();
  roughPath(px+off,y-6,pw-Math.abs(off),ph,7,seed,1.6);ctx.clip();const g=ctx.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,r.c+'2e');g.addColorStop(.35,'rgba(30,22,42,.75)');g.addColorStop(1,'rgba(20,14,28,.75)');ctx.fillStyle=g;ctx.fillRect(px,y-8,pw+6,ph+6);
  ctx.globalAlpha=.5;ctx.fillStyle=STONE();ctx.fillRect(px,y-8,pw+6,ph+6);ctx.globalAlpha=1;ctx.restore();
  ctx.strokeStyle='rgba(138,106,66,.55)';ctx.lineWidth=1.2;roughPath(px+off,y-6,pw-Math.abs(off),ph,7,seed,1.6);ctx.stroke();crack(px+pw*.55,y-6,pw*.45,ph,seed+3);
  /* médaillon d'icône */
  {const cx=lx+44,cy=y+25,rg=ctx.createLinearGradient(0,cy-21,0,cy+21);rg.addColorStop(0,'#d8a650');rg.addColorStop(1,'#4a3414');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(cx,cy,21,0,7);ctx.fill();ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(cx,cy,18.5,0,7);ctx.fill();const ig=ctx.createRadialGradient(cx,cy-4,1,cx,cy,19);ig.addColorStop(0,r.c+'44');ig.addColorStop(1,r.c+'05');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(cx,cy,18.5,0,7);ctx.fill();statIcon(r.n,cx,cy,.95)}
  ctx.textAlign='left';{let fs=17;ctx.font=FF(fs);while(ctx.measureText(r.n).width>bx-lx-86&&fs>12){fs-=.5;ctx.font=FF(fs)}}ctx.lineWidth=3;ctx.strokeStyle='#0b0810';ctx.strokeText(r.n,lx+74,y+20);ctx.fillStyle=r.c;ctx.fillText(r.n,lx+74,y+20);ctx.fillStyle='#8a7da0';ctx.font=FF(12.5,400);ctx.fillText(`base ${r.fmt(r.base)}`,lx+74,y+38);
  /* barre ornée : base pâle + gain */
  const fb=Math.min(r.base,r.now)/mx,fn=r.now/mx;ornBar(bx,y+7,bw,12,fn,shade(r.c,-.25),r.c,fb);
  if(r.now<r.base){ctx.strokeStyle='#d08aff';ctx.lineWidth=2;ctx.setLineDash([3,3]);ctx.strokeRect(bx+bw*fn,y+7,bw*(r.base/mx-fn),12);ctx.setLineDash([])}
  /* sources, en petits cartouches */
  let cx=bx;ctx.font=F(11,600);if(!r.src.length){ctx.fillStyle='#5a4d70';ctx.font=FF(12,400);ctx.fillText(r.note||'Aucun bonus pour l\'instant',cx,y+42)}
  for(const[n,v]of r.src){const tx=r.absSrc?`${n} ${v>0?'+':'−'}${Math.abs(v)}`:`${n} ${pctT(v)}`,w=ctx.measureText(tx).width+16;if(cx+w>bx+bw+100)break;ctx.save();roughPath(cx,y+29,w,18,4,seed+cx|0,.7);ctx.fillStyle=v>=0?r.c+'30':'#d08aff30';ctx.fill();ctx.strokeStyle=v>=0?r.c+'88':'#d08aff88';ctx.lineWidth=1;ctx.stroke();ctx.restore();ctx.fillStyle=v>=0?'#efe2f8':'#d08aff';ctx.textAlign='left';ctx.fillText(tx,cx+8,y+42);cx+=w+6}
  goldTxt(r.fmt(r.now),lx+lw-22,y+22,23,'right','#fff8e8');const gn=r.now/r.base-1;if(Math.abs(gn)>.004){ctx.font=FF(13);ctx.fillStyle=gn>0?r.c:'#d08aff';ctx.textAlign='right';ctx.fillText(pctT(gn),lx+lw-22,y+40)}});
 // conseils
 const rx=lx+lw+14,rw=W-40-rx;mPanel(rx,ty,rw,478,null,'#f2c14e');goldTxt('Pour le renforcer',rx+18,ty+34,18,'left');let y=ty+60;
 for(const[c,h,t]of caracTips(m)){ctx.textAlign='left';ctx.fillStyle=c;ctx.font=FF(15);ctx.fillText(h,rx+16,y);y+=16;ctx.fillStyle='#b3a6c6';ctx.font=F(12);for(const l of wrapTxt(t,rw-32)){ctx.fillText(l,rx+16,y);y+=15}y+=10;if(y>ty+468)break}}
