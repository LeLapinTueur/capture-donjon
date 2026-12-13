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
  {n:'Portée',c:'#b98cff',base:b.ss*b.range,now:b.ss*b.range*ps.ss,fmt:v=>`${Math.round(v)}`,src:srcs([['Passifs, breloque, ✦',ps.ss-1]]),note:'Les points de vitesse des tirs gardent la même portée'}]}
function caracTips(m){const d=sp(m.id),L=[],nx=evoNext(m.id,m),el=evoLevel(m.id);
 if(m.pts>0)L.push(['#f2c14e',`${m.pts} point${m.pts>1?'s':''} à répartir`,'Onglet Progression : +10 % par point dans la stat de ton choix.']);
 else L.push(['#f2c14e','Points de stats','1 point à chaque niveau (et en refusant un pouvoir) : +10 % par point.']);
 L.push(['#9be7ff','Monter de niveau',`+1,5 % de Force par niveau et +1 PV tous les 2 niveaux. Prochain niveau : ${Math.max(0,xpNeed(m.lvl)-m.xp)} XP.`]);
 if(nx&&el){const a=statsOf(d),bb=statsOf(sp(m.id===133?134:nx));const dl=[['PV',bb.hp-a.hp,0],['Force',bb.dmg/a.dmg-1,1],['Cadence',a.rate/bb.rate-1,1],['Vitesse',bb.spd/a.spd-1,1]].filter(x=>Math.abs(x[1])>.01).map(([n,v,p])=>p?`${n} ${pctT(v)}`:`${n} ${v>0?'+':''}${v}`).join(', ');
  L.push(['#d08aff',`Évolution au niveau ${el}`,`${m.id===133?'Selon la breloque tenue. ':''}Nouvelle base : ${dl||'à découvrir'}.`])}
 else L.push(['#d08aff','Évolution','Forme finale : ses stats de base ne changeront plus.']);
 L.push(['#ffd6f5','Vitamines et Super Bonbons','Vitamine : ±1 point au hasard (±10 %). Super Bonbon : +1 niveau.']);
 L.push(['#e8dff5','Breloques et CT','Une breloque tenue et les passifs ou tirs appris via les CT s\'ajoutent à la colonne « Passifs ».']);
 if(hasT(d,'plante'))L.push(['#7dff8a','Hautes herbes','En type Plante dans les hautes herbes : +30 % de Force et +12 % de vitesse.']);
 if(m.shiny&&CHROMA[m.chroma])L.push(['#fff6c8',`✦ ${CHROMA[m.chroma].n}`,CHROMA[m.chroma].d+' (déjà compté).']);
 return L}
function wrapTxt(t,w){const out=[];let line='';for(const wd of t.split(' ')){const tt=line?line+' '+wd:wd;if(ctx.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt}if(line)out.push(line);return out}
function drawCarac(m){const d=sp(m.id),tc=TD[d.type].c,rows=caracRows(m),lx=40,lw=560,ty=132;
 mPanel(lx,ty,lw,478,`Statistiques · ${d.name} Nv ${m.lvl}`,tc);
 ctx.font=F(11,600);ctx.fillStyle='#8a7da0';ctx.textAlign='left';ctx.fillText('BASE DE L\'ESPÈCE',lx+150,ty+48);ctx.textAlign='right';ctx.fillText('ACTUEL',lx+lw-18,ty+48);
 rows.forEach((r,i)=>{const y=ty+62+i*68,bx=lx+150,bw=lw-150-110,mx=Math.max(r.now,r.base)*1.15||1;
  ctx.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.045)';rr(lx+10,y-4,lw-20,62,8);ctx.fill();
  ctx.textAlign='left';ctx.fillStyle=r.c;ctx.font=F(15,700);ctx.fillText(r.n,lx+22,y+18);ctx.fillStyle='#8a7da0';ctx.font=F(12,600);ctx.fillText(`base ${r.fmt(r.base)}`,lx+22,y+36);
  // barre : base + gain
  ctx.fillStyle='#120d1a';rr(bx,y+6,bw,14,6);ctx.fill();const wb=bw*Math.min(r.base,r.now)/mx,wn=bw*r.now/mx;ctx.fillStyle=r.c+'66';rr(bx,y+6,wb,14,6);ctx.fill();
  if(r.now>r.base){ctx.fillStyle=r.c;rr(bx+wb-2,y+6,wn-wb+2,14,6);ctx.fill()}else if(r.now<r.base){ctx.strokeStyle='#d08aff';ctx.lineWidth=2;ctx.setLineDash([3,3]);rr(bx+wn,y+6,wb-wn,14,6);ctx.stroke();ctx.setLineDash([])}
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(bx+2,y+8,Math.max(0,wn-4),3);
  // sources
  let cx=bx;ctx.font=F(11,600);if(!r.src.length){ctx.fillStyle='#5a4d70';ctx.fillText(r.note||'Aucun bonus pour l\'instant',cx,y+40)}
  for(const[n,v]of r.src){const t=r.absSrc?`${n} ${v>0?'+':'−'}${Math.abs(v)}`:`${n} ${pctT(v)}`,w=ctx.measureText(t).width+14;if(cx+w>bx+bw+100)break;ctx.fillStyle=v>=0?r.c+'26':'#d08aff26';rr(cx,y+28,w,18,6);ctx.fill();ctx.fillStyle=v>=0?'#e8dff5':'#d08aff';ctx.fillText(t,cx+7,y+41);cx+=w+6}
  ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font=F(20,700);ctx.fillText(r.fmt(r.now),lx+lw-18,y+20);const g=r.now/r.base-1;if(Math.abs(g)>.004){ctx.font=F(12,700);ctx.fillStyle=g>0?r.c:'#d08aff';ctx.fillText(pctT(g),lx+lw-18,y+38)}});
 // conseils
 const rx=lx+lw+14,rw=W-40-rx;mPanel(rx,ty,rw,478,'Pour le renforcer','#f2c14e');let y=ty+48;
 for(const[c,h,t]of caracTips(m)){ctx.textAlign='left';ctx.fillStyle=c;ctx.font=F(13,700);ctx.fillText(h,rx+16,y);y+=16;ctx.fillStyle='#b3a6c6';ctx.font=F(12);for(const l of wrapTxt(t,rw-32)){ctx.fillText(l,rx+16,y);y+=15}y+=10;if(y>ty+468)break}}
