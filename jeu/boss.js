/* Capture Donjon — jeu/boss.js */
/* ================= boss : membre de la Team Croquette ================= */
const GRUNTS=['Sbire Granule','Sbire Croquant','Sbire Biscotte','Sbire Pâtée','Sbire Kibble','Sbire Gamelle'],ADMINS=['Admin Croc-Mou','Admin Pâtée-Royale','Admin Grand-Bol'];
const TAUNT=['Halte ! Cette grotte appartient à la Team Croquette !','Tiens, une créature libre… Plus pour longtemps !','Personne ne descend plus bas. Ordre de la Team Croquette !','Mes créatures corrompues vont te réduire en miettes !','Un pas de plus et tu finis en croquette !','Tu as battu nos créatures ? Voyons si tu tiens face aux miennes !'];
const RAGE=['Bande d\'incapables ! Je m\'en charge moi-même !','Grr… Tu vas me le payer !','Pas mal… Mais maintenant, c\'est moi ton adversaire !'];
const BCOL='#b07a3c';
/* ================= les 8 chefs de la Team Croquette + le Grand Croquetteur ================= */
const BOSSES={
 brute:{n:'Brutus le Cogneur',ty:'combat',c:'#e0703a',body:'#3a2a24',trim:'#e0703a',gt:['combat','sol','roche'],acc:'band',intro:'Brutus pas parler beaucoup. Brutus cogner. Toi prêt ?',rage:'BRUTUS. ÉCRASER.',flee:'Brutus… revenir plus fort !'},
 pyra:{n:'Pyra l\'Incendiaire',ty:'feu',c:'#ff7a3d',body:'#40201c',trim:'#ff9f43',gt:['feu','dragon'],acc:'flame',intro:'Cette grotte est bien trop froide… Laisse-moi la réchauffer un peu !',rage:'Tout va brûler !',flee:'Tu as éteint mon feu… pour l\'instant !'},
 toxi:{n:'Toxine la Chimiste',ty:'poison',c:'#b05ad8',body:'#2a1c34',trim:'#c87aff',gt:['poison','insecte'],acc:'goggles',intro:'Oh, un cobaye volontaire ! Mes nouvelles formules ont besoin d\'essais…',rage:'Passons à la formule n°13 !',flee:'Mes notes ! Il faut que je note tout ça !'},
 volt:{n:'Volt le Survolté',ty:'elec',c:'#ffd23f',body:'#262a3a',trim:'#ffd23f',gt:['elec','acier'],acc:'antenna',intro:'Bzzt ! Tu tombes à pic, il me fallait une cible pour mes éclairs !',rage:'Puissance maximale !',flee:'Court-circuit ! Repli, repli !'},
 givra:{n:'Givra la Glaciale',ty:'glace',c:'#8fe3f5',body:'#1e2a3a',trim:'#8fe3f5',gt:['glace','eau'],acc:'crown',intro:'Encore un intrus… Je vais te figer pour l\'éternité.',rage:'Que tout gèle !',flee:'Ce n\'est que partie remise… brrr.'},
 spectra:{n:'Spectra l\'Ombre',ty:'spectre',c:'#9a7aff',body:'#1a1428',trim:'#9a7aff',gt:['spectre','tenebres','psy'],acc:'hood',intro:'Tu ne me vois pas… mais moi, je te vois très bien.',rage:'Ici… Non, là !',flee:'Je disparais… comme toujours.'},
 bombix:{n:'Bombix le Dynamiteur',ty:'sol',c:'#e0524a',body:'#3a2a1c',trim:'#e0524a',gt:['sol','roche','feu'],acc:'helmet',intro:'Attention aux oreilles, ça va faire BOUM !',rage:'Méga-mèche allumée !',flee:'Plus de dynamite ! Je file !'},
 croc:{n:'Croc le Maître-chien',ty:'normal',c:'#c8a060',body:'#2e2418',trim:'#c8a060',gt:['normal','vol'],acc:'ears',intro:'Ma meute a faim. Et toi, tu sens drôlement la croquette…',rage:'À l\'attaque, la meute !',flee:'Au pied ! On se replie !'},
 chef:{n:'Le Grand Croquetteur',ty:'tenebres',c:'#f2c14e',body:'#1a0f1c',trim:'#f2c14e',gt:[],acc:'cape',intro:'Huit clés… Tu as donc battu tous mes lieutenants. Impressionnant. Mais derrière cette porte, c\'est MOI qui commande. Voyons si ton équipe survit à mes six champions !',rage:'Assez joué. Je vais m\'occuper de toi personnellement !',flee:''}};
const BOSS_IDS=['brute','pyra','toxi','volt','givra','spectra','bombix','croc'];
const bossOfFloor=f=>{const o=G.bossOrder&&G.bossOrder.length===8?G.bossOrder:BOSS_IDS;return o[(f-1)%8]};
function themedSpecies(types){const f=G.floor,ms=f<=1?1:f<=3?2:3,pool=DEX.filter(d=>!isMythe(d)&&(d.stage||1)<=ms&&types.some(t=>d.type===t||d.type2===t));return pool.length?pick(pool).id:enemySpecies()}
/* les six champions : des créatures ordinaires à leur dernière évolution, de types différents ; jamais de légendaire */
const finalStrong=()=>DEX.filter(d=>!isMythe(d)&&EVO[d.id].stage>=EVO[d.id].len&&(EVO[d.id].len>1||d.tier==='rare'));
function finalPool(){const out=[],used=new Set(),L=finalStrong();for(let k=0;k<200&&out.length<6;k++){const d=pick(L);if(!used.has(d.type)){used.add(d.type);out.push(d.id)}}while(out.length<6)out.push(pick(L).id);return out}
function bshot(e,a,v,r,kind,life,ty,c){const b={x:e.x,y:e.y-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,l:life||4,c:c||TD[ty].c,home:false,ty,lv:e.lvl,kind,t2:0};G.eb.push(b);return b}
function strike(x,y,rad,d,ty,lv,kind){(G.strikes=G.strikes||[]).push({x:clamp(x,IX0+14,IX1-14),y:clamp(y,IY0+14,IY1-14),r:rad,t:d,d,ty,lv,kind})}
function updStrikes(dt){if(!G.strikes)return;for(const s of G.strikes){s.t-=dt;if(s.t<=0){s.done=true;const big=s.kind==='bomb';burst(s.x,s.y,s.kind==='bolt'?'#fff6a0':big?'#ff9f43':'#cdeffa',big?26:16,big?220:150);G.shake=Math.max(G.shake,big?.25:.12);(G.fxr=G.fxr||[]).push({x:s.x,y:s.y,R:6,max:s.r,l:.3,c:s.kind==='bolt'?'#ffe066':big?'#ff7a3d':'#9be7ff'});if(s.kind==='bolt')(G.bolts=G.bolts||[]).push({x1:s.x+rnd(-10,10),y1:TOP,x2:s.x,y2:s.y,l:.22,c:'#fff6a0'});atkSnd(big?'rumble':'blip',s.x,s.y);if(dist(s.x,s.y,P.x,P.y)<s.r+P.r-6){G._hb=s;hurt(s.ty,s.lv);G._hb=null}}}G.strikes=G.strikes.filter(s=>!s.done)}
function drawStrikes(t){for(const s of G.strikes||[]){const p=1-s.t/s.d,c=s.kind==='bolt'?'255,224,102':s.kind==='bomb'?'255,90,60':'155,231,255';ctx.save();ctx.fillStyle=`rgba(${c},${.08+.18*p})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();ctx.fillStyle=`rgba(${c},${.25+.3*p})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r*p,0,7);ctx.fill();ctx.strokeStyle=`rgba(${c},${.6+.4*Math.sin(t*20)*p})`;ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.stroke();ctx.setLineDash([]);
 if(s.kind==='bomb'){const by=s.y-4;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(s.x,s.y+8,11,4,0,0,7);ctx.fill();const g=ctx.createRadialGradient(s.x-4,by-4,1,s.x,by,11);g.addColorStop(0,'#6a6a7a');g.addColorStop(1,'#15151c');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,by,10,0,7);ctx.fill();ctx.fillStyle='#3a3a44';ctx.fillRect(s.x-3,by-14,6,5);ctx.strokeStyle='#c8a060';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(s.x,by-14);ctx.quadraticCurveTo(s.x+6,by-20,s.x+4,by-24);ctx.stroke();if(Math.floor(t*(6+p*14))%2){glowAt(s.x+4,by-24,10,'255,200,80',.9)}ctx.fillStyle=p>.7&&Math.floor(t*12)%2?'#ff5050':'#fff';ctx.font=F(11,700);ctx.textAlign='center';ctx.fillText(Math.ceil(s.t),s.x,by+4)}
 else if(s.kind==='bolt'){ctx.strokeStyle=`rgba(255,246,160,${.3*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x,s.y-60*p);ctx.stroke()}
 ctx.restore()}}
function bossAttack(r,e){const k=e.bk,D=BOSSES[k],a=Math.atan2(P.y-e.y,P.x-e.x),n=e.n,ad=e.admin,sh=(ang,v,rad,kind,life,c)=>bshot(e,ang,v,rad,kind,life,D.ty,c||D.c);
 switch(k){
 case'brute':if(n%2){e.charge={a,t:.7};txt(e.x,e.y-48,'!!','#ff5050')}else{for(const o of ad?[-.45,-.22,0,.22,.45]:[-.3,0,.3])sh(a+o,250,8,null,3,'#e0703a');G.rings.push({x:e.x,y:e.y,R:e.r,max:ad?140:110,lv:e.lvl,ty:'sol',hit:false})}break;
 case'pyra':if(n%3===0){const o=rnd(0,1),m=ad?16:12;for(let i=0;i<m;i++)sh(o+i*2*Math.PI/m,165,8,null,3,'#ff7a3d')}else for(const o of ad?[-.5,-.25,0,.25,.5]:[-.3,0,.3])sh(a+o,230,8,'fire',.95);break;
 case'toxi':{const m=ad?4:3;for(let i=0;i<m;i++){const tx=i?P.x+rnd(-90,90):P.x,ty=i?P.y+rnd(-70,70):P.y;G.lobs.push({x0:e.x,y0:e.y,tx:clamp(tx,IX0+20,IX1-20),ty:clamp(ty,IY0+20,IY1-20),t:0,d:.8+i*.14,lv:e.lvl})}if(n%2){const o=rnd(0,1);for(let i=0;i<10;i++)sh(o+i*Math.PI/5,140,7,null,3,'#b05ad8')}break}
 case'volt':if(n%2===0){const m=ad?6:4;strike(P.x,P.y,38,.95,'elec',e.lvl,'bolt');for(let i=1;i<m;i++)strike(P.x+rnd(-140,140),P.y+rnd(-110,110),38,.95+i*.12,'elec',e.lvl,'bolt')}else for(const o of ad?[-.2,-.1,0,.1,.2]:[-.12,0,.12])sh(a+o,420,4,'sting',1.2);break;
 case'givra':if(n%3===2){const o=rnd(0,1),m=ad?16:12;for(let i=0;i<m;i++)sh(o+i*2*Math.PI/m,150,7,null,3,'#bdefff')}else for(const o of ad?[-.4,-.2,0,.2,.4]:[-.25,0,.25])sh(a+o,280,7,'ice',1.1);break;
 case'spectra':{for(let q=0;q<14;q++){const[x,y]=freeCell(r);if(dist(x,y,P.x,P.y)>200){burst(e.x,e.y,'#9a7aff',14,120);e.x=x;e.y=y;e.tx=x;e.ty=y;e.fade=.5;burst(x,y,'#9a7aff',14,120);break}}const a2=Math.atan2(P.y-e.y,P.x-e.x),m=ad?5:3;for(let i=0;i<m;i++){const b=sh(a2+(i-(m-1)/2)*.45,125,7,'orb',4.5,'#b48cff');b.home=true}if(n%3===2){const o=rnd(0,1);for(let i=0;i<10;i++)sh(o+i*Math.PI/5,120,8,'wave',4,'#a77bff')}break}
 case'bombix':{const m=ad?4:3;strike(P.x,P.y,64,1.5,'sol',e.lvl,'bomb');for(let i=1;i<m;i++){const[x,y]=freeCell(r);strike(x,y,64,1.5+i*.2,'sol',e.lvl,'bomb')}if(n%2)for(const o of[-.25,0,.25])sh(a+o,220,8,null,3,'#c8a070');break}
 case'croc':{const alive=r.enemies.filter(m=>m.kind==='mon'&&m.hp>0&&!m.boss).length;if(n%2===0&&alive<(ad?4:3)){for(let i=0;i<(ad?2:1);i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>150),m=mkMonEnemy(themedSpecies(['normal','vol']),x,y,lvlRef(),false);r.enemies.push(m);burst(x,y,'#c8a060',14,120)}txt(e.x,e.y-48,'Attaque !','#ff9f68')}else for(const o of ad?[-.35,0,.35]:[-.2,.2])sh(a+o,260,8,'disc',4).bnc=2;break}
 case'chef':{const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(ph!==e.cph){e.cph=ph;if(ph>1){txt(e.x,e.y-52,ph===2?'Tu commences à m\'agacer…':'ASSEZ !','#f2c14e');G.shake=.3;burst(e.x,e.y,'#f2c14e',30,220)}}
  if(ph===1){if(n%2){const o=rnd(0,1);for(let i=0;i<14;i++)sh(o+i*2*Math.PI/14,160,8,null,3.5,'#c06aff')}else for(const o of[-.4,-.2,0,.2,.4])sh(a+o,240,8,null,3,'#f2c14e')}
  else if(ph===2){if(n%3===0){strike(P.x,P.y,64,1.4,'tenebres',e.lvl,'bomb');for(let i=0;i<2;i++){const[x,y]=freeCell(r);strike(x,y,64,1.6,'tenebres',e.lvl,'bomb')}}else if(n%3===1){for(let i=0;i<4;i++){const b=sh(a+(i-1.5)*.5,130,7,'orb',4.5,'#b48cff');b.home=true}}else{const alive=r.enemies.filter(m=>m.kind==='mon'&&m.hp>0).length;if(alive<2){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>160),m=mkMonEnemy(enemySpecies(),x,y,lvlRef()+2,false);r.enemies.push(m);burst(x,y,'#7a2a9a',14,120)}for(const o of[-.3,0,.3])sh(a+o,260,8,'fire',1)}}
  else{G.rings.push({x:e.x,y:e.y,R:e.r,max:170,lv:e.lvl,ty:'tenebres',hit:false});if(n%2){strike(P.x,P.y,40,.8,'elec',e.lvl,'bolt');for(let i=0;i<4;i++)strike(P.x+rnd(-150,150),P.y+rnd(-120,120),40,.9+i*.1,'elec',e.lvl,'bolt')}else{const o=rnd(0,1);for(let i=0;i<18;i++)sh(o+i*2*Math.PI/18,175,8,null,3.5,'#f2c14e')}}
  e.cd=ph===3?1.05:ph===2?1.25:1.45;break}}}
/* ---- clés ---- */
function drawKey(x,y,s,c,spin){ctx.save();ctx.translate(x,y);ctx.scale(s*(spin==null?1:Math.cos(spin)),s);const g=ctx.createLinearGradient(-8,-10,8,10);g.addColorStop(0,'#fff3b0');g.addColorStop(.5,'#e8b830');g.addColorStop(1,'#8a6210');ctx.fillStyle=g;ctx.strokeStyle='#5a3e08';ctx.lineWidth=1.2;
 ctx.beginPath();ctx.arc(0,-7,6.5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=c||'#ff4d6a';ctx.beginPath();ctx.arc(0,-7,3,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-1.5,-9,1.5,1.5);
 ctx.fillStyle=g;ctx.fillRect(-1.8,-1,3.6,14);ctx.strokeRect(-1.8,-1,3.6,14);ctx.fillRect(1.8,7,4,2.4);ctx.fillRect(1.8,10.6,3,2.4);ctx.restore()}
function gainKey(id,x,y){G.keys=G.keys||[];if(!G.keys.includes(id))G.keys.push(id);G.keyFx={t0:performance.now(),id,x,y,slot:G.keys.indexOf(id)};jingle('capture');burst(x,y,'#ffe066',28,200);msg(`Clé de ${BOSSES[id]?BOSSES[id].n:'boss'} obtenue ! (${G.keys.length}/8)`);if(G.keys.length>=8)msg('Les 8 clés sont réunies : la grande porte t\'attend au fond de la couche 9 !')}
const keySlot=i=>[IX1-8*24+12+i*24,IY1+WT/2+2];
function drawKeysHud(t){const n=(G.keys||[]).length;ctx.font=F(11,600);ctx.textAlign='right';ctx.fillStyle=n?'#f2c14e':'#5d5470';ctx.fillText(`Clés ${n}/8`,IX1-8*24-4,IY1+WT/2+6);
 const fx=G.keyFx,ft=fx?(performance.now()-fx.t0)/1000:9;for(let i=0;i<8;i++){const[x,y]=keySlot(i),id=G.keys&&G.keys[i];ctx.fillStyle='rgba(12,9,18,.7)';rr(x-10,y-12,20,24,5);ctx.fill();ctx.strokeStyle=id?'#8a6a20':'#2f2640';ctx.lineWidth=1;rr(x-10,y-12,20,24,5);ctx.stroke();
  if(id&&!(fx&&fx.slot===i&&ft<1.5))drawKey(x,y+1,.75,BOSSES[id]?BOSSES[id].c:'#ff4d6a');else if(!id){ctx.globalAlpha=.18;drawKey(x,y+1,.75,'#000');ctx.globalAlpha=1}
  if(fx&&fx.slot===i&&ft>=1.5&&ft<2.3){const q=1-(ft-1.5)/.8;glowAt(x,y,26*q+8,'255,224,102',.8*q)}}}
function drawKeyFx(){const fx=G.keyFx;if(!fx)return;const ft=(performance.now()-fx.t0)/1000;if(ft>2.4){G.keyFx=null;return}const c=BOSSES[fx.id]?BOSSES[fx.id].c:'#ff4d6a',[sx,sy]=keySlot(fx.slot);
 if(ft<1){const e=Math.min(1,ft/.5),x=P.x,y=P.y-40-26*e,s=1+1.6*e;ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<10;k++){const an=k/10*Math.PI*2+ft*1.5;ctx.strokeStyle=`rgba(255,224,102,${.35*e})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*16,y+Math.sin(an)*16);ctx.lineTo(x+Math.cos(an)*(40+10*Math.sin(ft*8+k)),y+Math.sin(an)*(40+10*Math.sin(ft*8+k)));ctx.stroke()}ctx.restore();glowAt(x,y,50,'255,224,102',.6*e);drawKey(x,y,s,c,ft*9);
  ctx.textAlign='center';ctx.font=F(16,700);ctx.fillStyle=`rgba(242,193,78,${e})`;ctx.fillText('Clé obtenue !',x,y-44)}
 else if(ft<1.5){const q=(ft-1)/.5,ease=q*q*(3-2*q),x0=P.x,y0=P.y-66,x=x0+(sx-x0)*ease,y=y0+(sy-y0)*ease-Math.sin(q*Math.PI)*60;for(let k=1;k<6;k++){const qq=Math.max(0,ease-k*.05);glowAt(x0+(sx-x0)*qq,y0+(sy-y0)*qq-Math.sin(Math.max(0,q-k*.05)*Math.PI)*60,10,'255,224,102',.35/k)}drawKey(x,y,2.6-1.85*ease,c,ft*12)}}
/* ---- couche 9 : la grande porte ---- */
function drawFinalDoor(r,t){const f=r.fin;if(!f)return;const ga=f.gone?1-(performance.now()-f.gone)/1400:1;if(ga<=0)return;ctx.save();ctx.globalAlpha=Math.max(0,ga);if(f.gone)ctx.translate((Math.random()-.5)*4*ga,(1-ga)*36);drawFinalDoor0(r,t,f);ctx.restore()}
function drawFinalDoor0(r,t,f){const op=f.open||0,cx=CX,top=TOP+2,bot=IY0+112,hw=150,ct=G.cine&&G.cine.t||0;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(cx,bot+6,hw+20,14,0,0,7);ctx.fill();
 // arche de pierre
 ctx.fillStyle='#2a2430';ctx.beginPath();ctx.moveTo(cx-hw-28,bot+4);ctx.lineTo(cx-hw-28,top+60);ctx.quadraticCurveTo(cx,top-40,cx+hw+28,top+60);ctx.lineTo(cx+hw+28,bot+4);ctx.closePath();ctx.fill();
 for(let k=0;k<=14;k++){const q=k/14,x=cx-hw-14+q*(2*hw+28),y=top+60-Math.sin(q*Math.PI)*58;ctx.fillStyle=k%2?'#4a4252':'#3c3446';ctx.beginPath();ctx.ellipse(x,y,14,10,q*3-1.5,0,7);ctx.fill();ctx.fillStyle='#f2c14e';ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(x,y-3,1.6,0,7);ctx.fill();ctx.globalAlpha=1}
 // intérieur (lumière quand ouverte)
 ctx.save();ctx.beginPath();ctx.moveTo(cx-hw,bot);ctx.lineTo(cx-hw,top+66);ctx.quadraticCurveTo(cx,top-20,cx+hw,top+66);ctx.lineTo(cx+hw,bot);ctx.closePath();ctx.clip();
 const g=ctx.createRadialGradient(cx,bot-20,10,cx,bot-30,hw*1.3);g.addColorStop(0,`rgba(255,220,140,${.15+.6*op})`);g.addColorStop(.5,`rgba(140,60,170,${.3+.4*op})`);g.addColorStop(1,'#07050a');ctx.fillStyle=g;ctx.fillRect(cx-hw,top-30,2*hw,bot-top+40);
 // battants
 const lw=hw*(1-op*.92);for(const sd of[-1,1]){const x0=sd<0?cx-hw:cx+hw-lw;const gg=ctx.createLinearGradient(x0,0,x0+lw,0);gg.addColorStop(0,'#3a2a3a');gg.addColorStop(.5,'#5a3e50');gg.addColorStop(1,'#2e2030');ctx.fillStyle=gg;ctx.fillRect(x0,top-30,lw,bot-top+30);ctx.fillStyle='rgba(242,193,78,.65)';for(let yy=top+10;yy<bot;yy+=26)ctx.fillRect(x0,yy,lw,3);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(sd<0?x0+lw-4:x0,top-30,4,bot-top+30)}
 ctx.restore();
 // emblème + 8 serrures
 if(op<.3){ctx.globalAlpha=1-op/.3;ctx.fillStyle='#f2c14e';ctx.beginPath();ctx.arc(cx,top+52,14,0,7);ctx.fill();ctx.fillStyle='#1a0f1c';ctx.font=F(14,700);ctx.textAlign='center';ctx.fillText('TC',cx,top+57);ctx.globalAlpha=1}
 ctx.globalAlpha=Math.max(0,1-op*1.6);for(let i=0;i<8&&op<.62;i++){const sd=i<4?-1:1,j=i%4,x=cx+sd*(hw*(.2+j*.2)),y=top+88+(j%2)*18;const id=G.keys&&G.keys[i],ins=f.ph!=='door'&&(f.ph!=='keys'||ct>.6+i*.35);
  ctx.fillStyle='#120c16';ctx.beginPath();ctx.arc(x,y-3,5,0,7);ctx.fill();ctx.fillRect(x-2,y,4,8);
  if(ins&&id){drawKey(x,y-2,.8,BOSSES[id]?BOSSES[id].c:'#f2c14e');if(f.ph==='keys'){const q=ct-(.6+i*.35);if(q<.4)glowAt(x,y,24*(1-q/.4)+6,'255,224,102',.9)}}}
 ctx.globalAlpha=1;
 // clé en vol pendant la cinématique
 if(f.ph==='keys')for(let i=0;i<8;i++){const q=(ct-(.25+i*.35))/.35;if(q<0||q>1)continue;const sd=i<4?-1:1,j=i%4,tx=cx+sd*hw*(.2+j*.2),ty=top+86+(j%2)*18,ease=q*q*(3-2*q),x=P.x+(tx-P.x)*ease,y=P.y-40+(ty-P.y+40)*ease-Math.sin(q*Math.PI)*50;drawKey(x,y,1.6-.8*ease,BOSSES[G.keys[i]]?BOSSES[G.keys[i]].c:'#f2c14e',q*10);glowAt(x,y,16,'255,224,102',.5)}
 ctx.restore()}
function startFinal(r){const f=r.fin;if(!f||f.ph!=='door')return;f.ph='keys';f.open=0;G.cine={r,t:0};G.mode='cine';for(const k in keys)keys[k]=false;mouse.down=false;msg('Les clés réagissent à la grande porte…')}
function updCine(dt){const c=G.cine;if(!c){G.mode='play';return}const r=c.r,f=r.fin;c.t+=dt;
 for(let i=0;i<8;i++){const tt=.6+i*.35;if(c.t-dt<tt&&c.t>=tt){atkSnd('blip',CX,IY0);G.shake=.08}}
 if(c.t>3.6&&c.t<6){G.shake=Math.max(G.shake,.15);f.open=Math.min(1,(c.t-3.8)/2)}
 if(c.t>=3.6&&c.t-dt<3.6)atkSnd('rumble',CX,IY0);
 if(c.t>=6.3){f.open=1;f.ph='open';f.gone=performance.now();G.cine=null;G.mode='play';G.shake=.4;atkSnd('rumble',CX,IY0);for(let k=0;k<6;k++)burst(CX-140+k*56,IY0+40+Math.random()*50,'#5a4a62',14,180);msg('La Grande Porte s\'effondre : place au combat !');const D=BOSSES.chef,lv=lvlRef()+6,hp=4*1.15*(1+.18*(lv-1))*28*(1+.08*(G.floor-1));
  r.boss={ph:'wait',admin:true,bk:'chef',final:true,name:D.n,intro:D.intro};r.enemies.push({kind:'trainer',bk:'chef',x:CX,y:IY0+90,r:22,hp,max:hp,lvl:lv,shield:true,admin:true,cd:2,n:0,sum:1e9,tm:1e9,tx:CX,ty:IY0+90,tt:0,t:0,burn:0,slow:0,para:0,flash:0,frz:0,wind:0,face:1});burst(CX,IY0+90,'#f2c14e',40,240);
  bossTalk(r,D.intro,()=>{r.boss.ph='mons';f.ph='waves';f.w=0;f.next=.8;atkSnd('rumble')})}
}
function finUpd(r,dt){const b=r.boss,f=r.fin;if(!b||!f||b.ph==='done'||b.ph==='wait')return;if(f.ids&&f.ids.some(i=>isMythe(sp(i)))){const L=finalStrong();f.ids=f.ids.map((i,k)=>isMythe(sp(i))?L[(i*7+k)%L.length].id:i)}/* parties d'avant : plus de légendaire */const tr=r.enemies.find(e=>e.kind==='trainer');if(!tr)return;
 if(f.ph==='waves'&&!r.enemies.some(e=>e.boss&&e.kind==='mon'&&e.hp>0)){f.next-=dt;if(f.next<=0){if(f.w<6){const id=(f.ids&&f.ids[f.w])||enemySpecies(),lv=lvlRef()+3+f.w,e=mkMonEnemy(id,CX,IY0+150,lv,true);e.hp=e.max=e.hp*(2.6+f.w*.35);e.r*=1.2;e.boss=true;e.bcd=rnd(2.5,3.5);e.bring=0;r.enemies.push(e);f.w++;burst(CX,IY0+150,'#7a2a9a',30,200);G.shake=.2;msg(`Champion ${f.w}/6 : ${sp(id).name} !`);txt(tr.x,tr.y-48,f.w===6?'Mon ultime champion !':pick(['Suivant !','À toi !','Écrase-le !']),'#f2c14e');f.next=1.2}
  else{f.ph='chief';b.ph='trainer';tr.shield=false;tr.cd=1.4;burst(tr.x,tr.y,'#f2c14e',36,240);G.shake=.3;txt(tr.x,tr.y-48,BOSSES.chef.rage,'#f2c14e');msg('Le Grand Croquetteur entre dans le combat !')}}}}
function finalWin(r,tr){G.eb=[];G.lobs=[];G.haz=[];G.rings=[];G.strikes=[];for(const e of r.enemies){e.hp=0;e.dead=true}G.bWon=(G.bWon||0)+1;burst(tr.x,tr.y,'#f2c14e',60,300);burst(tr.x,tr.y,'#ffffff',40,240);G.shake=.6;G.won=true;finalBye(r,tr)}/* derniers mots, puis la sortie ou l'ascenseur : voir lupior.js */
/* ---- écran de fin ---- */
function drawEnd(win){const t=performance.now()/1000;ctx.fillStyle=win?'rgba(14,10,4,.97)':'rgba(8,5,12,.97)';ctx.fillRect(0,0,W,H);
 if(win){for(let k=0;k<40;k++){const x=(k*137+t*30*(1+k%3))%W,y=(k*71+t*60*(1+k%2))%H;ctx.fillStyle=['#f2c14e','#ff6fa8','#9be7ff','#7ad15a'][k%4];ctx.globalAlpha=.6;ctx.fillRect(x,y,4,7);ctx.globalAlpha=1}glowAt(SCX,120,220,'242,193,78',.25)}
 ctx.textAlign='center';ctx.fillStyle=win?'#f2c14e':'#ff6060';ctx.font=F(48,700);ctx.fillText(win?'Victoire !':'Toute l\'équipe est K.O.',SCX,110);
 ctx.fillStyle='#d8cde8';ctx.font=F(17);ctx.fillText(win?'La Team Croquette est vaincue : la grotte et ses créatures sont libérées !':'La Team Croquette garde la grotte… pour cette fois.',SCX,146);
 const x0=SCX-300,y0=176,w=600,h=200;mPanel(x0,y0,w,h,null,win?'#f2c14e':'#8a7da0');
 const tm=Math.floor(G.time||0),stats=[['Couche atteinte',win?'9 · fin':String(G.floor)],['Temps de jeu',`${Math.floor(tm/60)} min ${String(tm%60).padStart(2,'0')} s`],['Clés réunies',`${(G.keys||[]).length} / 8`],['Créatures capturées',String(G.captures||0)],['Ennemis vaincus',String(G.kills||0)],['Chefs vaincus / en fuite',`${G.bWon||0} / ${G.bFled||0}`]];
 stats.forEach(([l,v],i)=>{const cx=x0+30+(i%2)*300,cy=y0+44+Math.floor(i/2)*56;ctx.textAlign='left';ctx.fillStyle='#8a7da0';ctx.font=F(13,600);ctx.fillText(l.toUpperCase(),cx,cy);ctx.fillStyle='#fff';ctx.font=F(22,700);ctx.fillText(v,cx,cy+26)});
 for(let i=0;i<8;i++){const id=G.keys&&G.keys[i],x=SCX-4*30+15+i*30,y=y0+h+30;if(id)drawKey(x,y,1,BOSSES[id].c);else{ctx.globalAlpha=.12;drawKey(x,y,1,'#000');ctx.globalAlpha=1}}
 const n=G.team.length;G.team.forEach((m,i)=>{const x=SCX-(n-1)*70+i*140,y=y0+h+130;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+18,30,7,0,0,7);ctx.fill();ctx.globalAlpha=m.ko?.45:1;drawMon(ctx,sp(m.id),x,y,1.7,{dir:'front',walk:win,sh:m.shiny});ctx.globalAlpha=1;ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=F(14,700);ctx.fillText(sp(m.id).name,x,y+42);ctx.fillStyle='#b3a6c6';ctx.font=F(12,600);ctx.fillText(`Nv ${m.lvl}`,x,y+58)});
 if(Math.floor(t*2)%2||true){ctx.fillStyle='#9be7ff';ctx.font=F(16,700);ctx.textAlign='center';ctx.fillText('Clic ou Entrée : menu principal',SCX,H-20)}}
function initBoss(r){const admin=G.floor>=5,bk=r.bk||bossOfFloor(G.floor),D=BOSSES[bk],lv=lvlRef()+(admin?4:3),base=4*1.15*(1+.18*(lv-1))*powK(lv),hp=base*7*(admin?1.5:1)*(1+.08*(G.floor-1));
 r.boss={ph:'wait',admin,bk,name:D.n,intro:D.intro};
 r.enemies.push({kind:'trainer',bk,x:CX,y:IY0+64,r:18,hp,max:hp,lvl:lv,shield:true,admin,cd:2.2,n:0,sum:8,tm:admin?32:26,tx:CX,ty:IY0+64,tt:0,t:0,burn:0,slow:0,para:0,flash:0,frz:0,wind:0,face:1})}
function bossTalk(r,line,done){G.mode='talk';G.talk={who:r.boss.name,admin:r.boss.admin,bk:r.boss.bk,line,t0:performance.now(),done};for(const k in keys)keys[k]=false;mouse.down=false}
/* une seule touche (ou un clic) passe le texte ; le tout premier instant est ignoré, pour ne pas le rater en entrant dans la salle */
const TALK_V=.075,TALK_WAIT=450;
function advanceTalk(){const T=G.talk;if(!T||performance.now()-T.t0<TALK_WAIT)return;resumePlay();G.talk=null;if(T.done)T.done()}
function startBoss(r){const b=r.boss;b.ph='mons';G.bossHits=0;const n=Math.min(5,2+(G.floor>=3)+(G.floor>=6)+(b.admin?1:0)),lv=lvlRef()+2;
 for(let i=0;i<n;i++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>220&&y<CY+60),e=mkMonEnemy(r.guardIds&&r.guardIds[i]?r.guardIds[i]:enemySpecies(),x,y,lv,false);e.hp=e.max=e.hp*2.2;e.r*=1.15;e.boss=true;e.bcd=rnd(3,5);e.bring=0;r.enemies.push(e);(b.guards=b.guards||[]).push(e.id);burst(x,y,'#7a2a9a',16,140)}
 msg(`${b.name} envoie ${n} créatures corrompues !`);atkSnd('rumble')}
function bossUpd(r,dt){const b=r.boss;if(!b||b.ph==='done'||b.ph==='wait')return;const tr=r.enemies.find(e=>e.kind==='trainer');if(!tr)return;
 if(b.ph==='mons'&&!r.enemies.some(e=>e.boss&&e.hp>0)){b.ph='trainer';tr.shield=false;tr.cd=1.2;burst(tr.x,tr.y,'#9be7ff',24,200);G.shake=.2;txt(tr.x,tr.y-44,BOSSES[b.bk]?BOSSES[b.bk].rage:pick(RAGE),'#ff9f68');msg(`${b.name} entre dans le combat ! Bats-le avant qu'il ne s'enfuie`)}
 if(b.ph==='trainer'){tr.tm-=dt;if(tr.tm<=0)bossEnd(r,false)}}
function bossEnd(r,won){const b=r.boss,tr=r.enemies.find(e=>e.kind==='trainer');if(!tr||b.ph==='done')return;b.ph='done';if(won&&!G.bossHits){ach('nohit');defiClean()}if(b.final){finalWin(r,tr);return}const x=CX,y=CY-120;G.eb=[];G.lobs=[];G.haz=[];G.rings=[];G.strikes=[];if(won)G.bWon=(G.bWon||0)+1;else G.bFled=(G.bFled||0)+1;if(b.bk&&BOSSES[b.bk]&&!(G.keys||[]).includes(b.bk))r.pick.push({x:CX,y:CY+30,k:'key',id:b.bk,t0:performance.now()});
 for(const e of r.enemies){e.hp=0;e.dead=true;if(e!==tr)burst(e.x,e.y,'#cfc6ff',10,90)}
 if(won){burst(tr.x,tr.y,BCOL,30,220);burst(tr.x,tr.y,'#7a2a9a',20,160);G.shake=.3;jingle('capture');txt(tr.x,tr.y-44,'Impossible… La Team Croquette se souviendra de toi…','#ff9f68');msg(`${b.name} est vaincu ! Ses créatures sont libérées de la corruption`);gainXp(b.admin?40:25,tr.lvl,x,y);
  relDrop(r);{const c=rollCharm();if(c)r.pick.push({x:CX+120,y:CY+96,k:'charm',id:c})}addPick(r,CX-120,CY+96,'superball');addPick(r,CX-60,CY+112,'coin5');addPick(r,CX+60,CY+112,'heart')}
 else{burst(tr.x,tr.y,'#9a90a8',30,160);txt(tr.x,tr.y-44,BOSSES[b.bk]?BOSSES[b.bk].flee:'Ha ! Tu ne m\'auras pas !','#b3a6c6');msg(`${b.name} s'enfuit… Ses créatures sont libérées, mais il a emporté son butin`);gainXp(b.admin?15:10,tr.lvl,x,y);
  addPick(r,x-20,y+20,'coin');addPick(r,x+20,y+20,'coin')}
 const lure=PS().lure,chance=lure?.5:.25,cr=r.capRand!=null?r.capRand:Math.random();if(cr>=chance){setTimeout(()=>{if(R()!==r||G.mode==='over')return;msg('Ses créatures libérées s\'enfuient dans la grotte…');clearRoom(r)},1400);return}
 const gid=b.guards&&b.guards.length?b.guards[Math.floor(cr*1e4)%b.guards.length]:pickSpecies();setTimeout(()=>{if(R()!==r||G.mode==='over')return;spawnWild(r,gid);saveRun();r.wild.x=CX;r.wild.y=CY+40;burst(CX,CY+40,'#ffffff',22,160);msg(`Libéré de la corruption, ${sp(gid).name} reste là et veut tester ta force !`)},1400)}
function updTrainer(r,e,dt){const b=r.boss,f=(e.frz>0?.3:e.slow>0?.6:1)*(e.para>0?.3:1);e.t+=dt;e.flash=Math.max(0,e.flash-dt);
 const goto=(tx,ty,s)=>{const d=dist(e.x,e.y,tx,ty);if(d>4){e.x+=(tx-e.x)/d*s*f*dt;e.y+=(ty-e.y)/d*s*f*dt;e.face=tx>e.x?1:-1}};
 if(e.fade>0)e.fade-=dt;
 if(e.shield){goto(CX+Math.sin(e.t*.6)*(e.bk==='chef'?120:180),e.bk==='chef'?IY0+90:IY0+64,70);return}
 if(e.charge){e.charge.t-=dt*f;e.face=Math.cos(e.charge.a)>0?1:-1;if(e.charge.t<=0){e.dash={vx:Math.cos(e.charge.a)*540,vy:Math.sin(e.charge.a)*540,t:.5};e.charge=null;atkSnd('thud',e.x,e.y)}if(dist(e.x,e.y,P.x,P.y)<e.r+P.r-4)hurt('combat',e.lvl,e);return}
 if(e.dash){e.dash.t-=dt;const nx=e.x+e.dash.vx*dt,ny=e.y+e.dash.vy*dt,hitW=nx<IX0+e.r||nx>IX1-e.r||ny<IY0+e.r||ny>IY1-e.r||blocked(r,nx,ny,e.r*.7,M_ROCK);if(!hitW){e.x=nx;e.y=ny}if(hitW||e.dash.t<=0){e.dash=null;G.rings.push({x:e.x,y:e.y,R:e.r,max:e.admin?160:130,lv:e.lvl,ty:'sol',hit:false});G.shake=.25;burst(e.x,e.y,'#cdb08a',18,160);if(hitW)e.para=Math.max(e.para,.6);e.cd=1.4}if(dist(e.x,e.y,P.x,P.y)<e.r+P.r-4)hurt('combat',e.lvl,e);return}
 if(e.bk==='pyra'){e.trl=(e.trl||0)-dt;if(e.trl<=0){e.trl=.45;G.haz.push({x:e.x,y:e.y+10,r:14,l:2.2,lv:e.lvl,ty:'feu'})}}
 e.tt-=dt;if(e.tt<=0||dist(e.x,e.y,e.tx,e.ty)<8){for(let k=0;k<12;k++){const[x,y]=freeCell(r);if(dist(x,y,P.x,P.y)>170){e.tx=x;e.ty=y;break}}e.tt=1.8}
 goto(e.tx,e.ty,(e.admin?120:105)*(e.wind>0?.3:1));e.x=clamp(e.x,IX0+e.r,IX1-e.r);e.y=clamp(e.y,IY0+e.r,IY1-e.r);
 const a=Math.atan2(P.y-e.y,P.x-e.x),sh=(ang,v)=>eshot(e.x,e.y-6,ang,v,BCOL,false,'tenebres',7);
 if(e.wind>0){e.wind-=dt;if(e.wind<=0){e.n++;if(e.bk&&BOSSES[e.bk]){bossAttack(r,e)}else if(e.n%3===0){const o=rnd(0,1),k=e.admin?14:11;for(let i=0;i<k;i++)sh(o+i*2*Math.PI/k,170)}else{for(const o of e.admin?[-.36,-.18,0,.18,.36]:[-.3,-.1,.1,.3])sh(a+o,215)}atkSnd('blip',e.x,e.y)}}
 else{e.cd-=dt*(e.para>0?.4:1);if(e.cd<=0){e.wind=.45;e.cd=e.bk==='chef'?(e.cph===3?1.05:e.cph===2?1.25:1.45):e.admin?1.35:1.6}}
 e.sum-=dt;if(e.sum<=0){e.sum=e.bk==='croc'?1e9:9;if(r.enemies.filter(m=>m.kind==='mon'&&m.hp>0).length<2){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>160),m=mkMonEnemy(enemySpecies(),x,y,lvlRef(),false);r.enemies.push(m);burst(x,y,'#7a2a9a',14,120);txt(e.x,e.y-44,'Renfort !','#ff9f68')}}
 if(dist(e.x,e.y,P.x,P.y)<e.r+P.r-4)hurt('tenebres',e.lvl,e)}
function drawTrainer(e,big){const t=performance.now()/1000,s=big||1,ad=e.admin,D=BOSSES[e.bk];
 if(!big&&e.charge){const l=320,p=1-e.charge.t/.7;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.charge.a);ctx.fillStyle=`rgba(255,60,60,${.12+.2*p})`;ctx.fillRect(0,-e.r,l,2*e.r);ctx.strokeStyle=`rgba(255,90,90,${.5+.4*Math.sin(t*30)})`;ctx.lineWidth=2;ctx.setLineDash([10,6]);ctx.strokeRect(0,-e.r,l*p,2*e.r);ctx.setLineDash([]);ctx.restore()}
 if(!big&&e.dash){ctx.fillStyle='rgba(224,112,58,.25)';for(let k=1;k<4;k++){ctx.beginPath();ctx.arc(e.x-e.dash.vx*.02*k,e.y-e.dash.vy*.02*k,e.r*(1-k*.15),0,7);ctx.fill()}}
 ctx.save();if(!big&&e.bk==='spectra')ctx.globalAlpha=e.fade>0?.15:.6+.3*Math.sin(t*3);if(!big&&e.bk==='chef'){glowAt(e.x,e.y,60,'242,193,78',.25)}
 ctx.translate(e.x,e.y);{const cs=e.bk==='chef'&&!big?1.35:1;ctx.scale(s*(e.face<0?-1:1)*cs,s*cs)}
 if(!big){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,22,16,5,0,0,7);ctx.fill()}
 const bob=Math.sin(t*6)*1.2,body=e.flash>0?'#ffffff':D?D.body:ad?'#3a1f33':'#2b2340',trim=D?D.trim:ad?'#f2c14e':'#8e5bd6';
 if(ad||e.bk==='chef'){ctx.fillStyle=e.flash>0?'#fff':e.bk==='chef'?'#5a1838':'#a0303a';ctx.beginPath();ctx.moveTo(-12,-8+bob);ctx.lineTo(12,-8+bob);ctx.lineTo(16,18);ctx.lineTo(-16,18);ctx.closePath();ctx.fill()}
 ctx.fillStyle='#1b1422';ctx.fillRect(-8,10,6,12);ctx.fillRect(2,10,6,12);
 ctx.fillStyle=body;rr(-11,-10+bob,22,24,6);ctx.fill();ctx.fillStyle=trim;ctx.fillRect(-11,6+bob,22,3);
 const kib=(x,y,k)=>{ctx.fillStyle=BCOL;ctx.beginPath();for(let i=0;i<4;i++){const an=i*Math.PI/2+.4;ctx.arc(x+Math.cos(an)*2.2*k,y+Math.sin(an)*2.2*k,2.6*k,0,7)}ctx.fill();ctx.fillStyle='#6e4520';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x-1.6*k+i*1.6*k,y+(i%2?1:-.6)*k,.7*k,0,7);ctx.fill()}};
 kib(0,-1+bob,1.2);
 ctx.fillStyle=body;const up=e.wind>0;ctx.save();ctx.translate(10,-6+bob);ctx.rotate(up?-2.2:.3);rr(-3,0,6,13,3);ctx.fill();ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(0,14,3,0,7);ctx.fill();if(up){kib(0,19,1)}ctx.restore();
 ctx.fillStyle=body;ctx.save();ctx.translate(-10,-6+bob);ctx.rotate(-.3);rr(-3,0,6,13,3);ctx.fill();ctx.restore();
 ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(0,-19+bob,9,0,7);ctx.fill();
 ctx.fillStyle=body;ctx.beginPath();ctx.arc(0,-21+bob,10,Math.PI,0);ctx.fill();ctx.fillRect(-1,-22+bob,14,4);ctx.fillStyle=trim;ctx.fillRect(-10,-22+bob,20,2);kib(-3,-26+bob,.8);
 ctx.strokeStyle='#1b1422';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-1,-20+bob);ctx.lineTo(3,-18.5+bob);ctx.moveTo(5,-18.5+bob);ctx.lineTo(8,-20+bob);ctx.stroke();ctx.beginPath();ctx.moveTo(1,-13.5+bob);ctx.lineTo(6,-14.5+bob);ctx.stroke();

 if(D){const hy=-19+bob;switch(D.acc){
  case'band':ctx.fillStyle=D.trim;ctx.fillRect(-10,hy-4,20,3.5);ctx.beginPath();ctx.moveTo(-10,hy-3);ctx.lineTo(-17,hy-1+Math.sin(t*8)*2);ctx.lineTo(-16,hy+3);ctx.closePath();ctx.fill();break;
  case'flame':for(let k=0;k<4;k++){const x=-7+k*4.6,h=8+3*Math.sin(t*12+k*1.7);ctx.fillStyle=k%2?'#ffe066':'#ff7a3d';ctx.beginPath();ctx.moveTo(x-3,hy-8);ctx.quadraticCurveTo(x,hy-8-h*1.4,x+3,hy-8);ctx.fill()}break;
  case'goggles':ctx.fillStyle='#3a2a44';ctx.fillRect(-10,hy-3,20,3);for(const ox of[-3.5,4.5]){ctx.fillStyle='#d8b8ff';ctx.beginPath();ctx.arc(ox,hy-1.5,3.2,0,7);ctx.fill();ctx.strokeStyle='#5a3a6a';ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(ox-1.5,hy-3,1.2,1.2)}break;
  case'antenna':ctx.strokeStyle='#8a8a9a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,hy-10);ctx.lineTo(0,hy-20);ctx.stroke();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(0,hy-21,2.4,0,7);ctx.fill();if(Math.floor(t*10)%3===0){ctx.strokeStyle='#fff6a0';ctx.beginPath();ctx.moveTo(-6,hy-24);ctx.lineTo(-2,hy-20);ctx.lineTo(-5,hy-18);ctx.moveTo(6,hy-24);ctx.lineTo(2,hy-20);ctx.lineTo(5,hy-18);ctx.stroke()}break;
  case'crown':ctx.fillStyle='#bdefff';for(const[x,h]of[[-6,6],[0,10],[6,6]]){ctx.beginPath();ctx.moveTo(x-3,hy-9);ctx.lineTo(x,hy-9-h);ctx.lineTo(x+3,hy-9);ctx.closePath();ctx.fill()}ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-.5,hy-16,1.2,4);break;
  case'hood':ctx.fillStyle=e.flash>0?'#fff':'#2a1f44';ctx.beginPath();ctx.arc(0,hy-1,12.5,Math.PI*.95,Math.PI*2.05);ctx.lineTo(10,hy+8);ctx.lineTo(-10,hy+8);ctx.closePath();ctx.fill();ctx.fillStyle='#120c1c';ctx.beginPath();ctx.ellipse(1,hy+1,7,6,0,0,7);ctx.fill();ctx.fillStyle='#c8b0ff';ctx.beginPath();ctx.arc(-1.5,hy,1.4,0,7);ctx.arc(4,hy,1.4,0,7);ctx.fill();break;
  case'helmet':ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,hy-5,10.5,Math.PI,0);ctx.fill();ctx.fillRect(-12,hy-6,24,2.5);ctx.fillStyle='#fff6c0';ctx.beginPath();ctx.arc(0,hy-11,2.6,0,7);ctx.fill();break;
  case'ears':ctx.fillStyle=D.trim;for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*4,hy-9);ctx.lineTo(sx*11,hy-18);ctx.lineTo(sx*11,hy-6);ctx.closePath();ctx.fill()}ctx.fillStyle='#e0d0b0';ctx.beginPath();ctx.arc(-7,6+bob,2,0,7);ctx.fill();break;
  case'cape':ctx.fillStyle='#f2c14e';for(const[x,h]of[[-7,5],[-3.5,8],[0,11],[3.5,8],[7,5]]){ctx.beginPath();ctx.moveTo(x-2.4,hy-9);ctx.lineTo(x,hy-9-h);ctx.lineTo(x+2.4,hy-9);ctx.closePath();ctx.fill()}ctx.fillRect(-9,hy-10,18,3);ctx.fillStyle='#ff4d6a';ctx.beginPath();ctx.arc(0,hy-12,1.6,0,7);ctx.fill();break}}
 ctx.restore();
 if(!big&&e.shield){ctx.strokeStyle=`rgba(155,231,255,${.45+.2*Math.sin(t*5)})`;ctx.fillStyle='rgba(155,231,255,.08)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(e.x,e.y-4,32,0,7);ctx.fill();ctx.stroke()}
 if(!big)statusTags(e)}
function drawBossBar(r){const b=r.boss;if(!b||b.ph==='done'||b.ph==='wait')return;const tr=r.enemies.find(e=>e.kind==='trainer');if(!tr)return;const x=CX-170,y=IY0-34,w=340;
 ctx.fillStyle='rgba(12,9,18,.85)';rr(x-10,y-16,w+20,b.ph==='trainer'?40:34,8);ctx.fill();ctx.textAlign='center';ctx.font=F(13,700);ctx.fillStyle=b.admin?'#f2c14e':'#ff9f68';
 if(BOSSES[b.bk])ctx.fillStyle=BOSSES[b.bk].c;const left=r.enemies.filter(e=>e.boss&&e.hp>0).length;if(b.final&&b.ph==='mons')ctx.fillText(`${b.name} · Nv ${tr.lvl} · champion ${r.fin?r.fin.w:0} / 6`,CX,y-2);else ctx.fillText(b.ph==='mons'?`${b.name} · Nv ${tr.lvl} · protégé (${left} créature${left>1?'s':''} restante${left>1?'s':''})`:`${b.name} · Nv ${tr.lvl}`,CX,y-2);
 ctx.fillStyle='#000';ctx.fillRect(x,y+4,w,7);ctx.fillStyle=b.ph==='mons'?'#5a6a8a':'#e0524a';ctx.fillRect(x,y+4,w*Math.max(0,tr.hp/tr.max),7);
 if(b.ph==='trainer'&&!b.final){const T=tr.admin?32:26;ctx.fillStyle='#2a2238';ctx.fillRect(x,y+15,w,4);ctx.fillStyle=tr.tm<6?'#ff5050':'#b3a6c6';ctx.fillRect(x,y+15,w*Math.max(0,tr.tm/T),4)}}
function drawTip(){const tip=G.mode==='play'&&G.tip;if(tip){const B=BRE[tip[0]];ctx.font=F(13,600);const w=Math.max(ctx.measureText(B[0]).width,(ctx.font=F(12),ctx.measureText(B[1]).width))+20,x=clamp(tip[1]-w/2,8,W-w-8),y=tip[2]-58;ctx.fillStyle='rgba(16,11,24,.95)';rr(x,y,w,42,8);ctx.fill();ctx.strokeStyle=B[3];ctx.lineWidth=1.5;ctx.stroke();ctx.textAlign='left';ctx.font=F(13,600);ctx.fillStyle='#f2c14e';ctx.fillText(B[0],x+10,y+17);ctx.font=F(12);ctx.fillStyle='#d8d0e6';ctx.fillText(B[1],x+10,y+34)}}
function drawTalk(){const T=G.talk;if(!T)return;const n=Math.floor((performance.now()-T.t0)*TALK_V),txtv=T.line.slice(0,n);
 ctx.fillStyle='rgba(8,5,12,.55)';ctx.fillRect(0,TOP,W,H-TOP);const bx=60,by=H-170,bw=W-120,bh=140;
 frame(bx,by,bw,bh,BOSSES[T.bk]?BOSSES[T.bk].c:T.admin?'#f2c14e':'#8e5bd6',{r:14,lw:4});
 ctx.fillStyle='#231a33';rr(bx+14,by+14,112,112,10);ctx.fill();ctx.save();ctx.beginPath();ctx.rect(bx+14,by+14,112,112);ctx.clip();drawTrainer({x:bx+70,y:by+96,admin:T.admin,bk:T.bk,face:1,flash:0,wind:0},2.4);ctx.restore();
 ctx.textAlign='left';ctx.fillStyle=BOSSES[T.bk]?BOSSES[T.bk].c:T.admin?'#f2c14e':'#ff9f68';ctx.font=F(18,700);ctx.fillText(T.who+' · Team Croquette',bx+146,by+36);
 ctx.fillStyle='#efe9f7';ctx.font=F(17);wrap(txtv,bx+146,by+68,bw-170,24);
 if(performance.now()-T.t0>=TALK_WAIT&&(n<T.line.length||Math.floor(performance.now()/450)%2)){ctx.fillStyle='#9be7ff';ctx.font=F(13,600);ctx.textAlign='right';ctx.fillText(`Une touche ou un clic pour ${T.hint||'combattre'} ▶`,bx+bw-16,by+bh-14)}}
function updEnemy(r,e,dt){shotLv=e.lvl;if(e.kind==='trainer'){updTrainer(r,e,dt);return}
 if(e.boss){if(e.bring>0){e.bring-=dt;if(e.bring<=0){const o=rnd(0,1),c=TD[e.mt].c;for(let i=0;i<8;i++)eshot(e.x,e.y,o+i*Math.PI/4,175,c,false,e.mt,7);atkSnd('thud',e.x,e.y)}}else if(!e.under){e.bcd-=dt;if(e.bcd<=0){e.bcd=rnd(5,6.5);e.bring=.7}}}
 const ox=e.x,oy=e.y,f=(e.frz>0?.3:e.slow>0?.5:1)*(e.para>0?.25:1)*1,cd=dt*(e.para>0?.4:1)*(e.frz>0?.5:1)*(e.kind==='mon'&&hasT(sp(e.id),'plante')&&inGrassAt(r,e.x,e.y)?1.5:1),a=Math.atan2(P.y-e.y,P.x-e.x),mv=(ang,s)=>{e.x+=Math.cos(ang)*s*f*dt;e.y+=Math.sin(ang)*s*f*dt};e.t+=dt;
 const wander=s=>{e.tt-=dt;if(e.tt<=0||dist(e.x,e.y,e.tx,e.ty)<6){[e.tx,e.ty]=freeCell(r);e.tt=2.5}mv(steer(r,e,e.tx,e.ty,e.r*.8,e.mask||M_GROUND),s)};
 switch(e.kind){
 case'chaser':mv(steer(r,e,P.x,P.y,e.r*.8,M_GROUND),100*e.sf);break;
 case'slime':case'slimelet':{const big=e.kind==='slime';
  if(e.st==='jump'){e.jt+=dt*(e.para>0?.4:1);mv(steer(r,e,e.tx,e.ty,e.r*.8,M_GROUND),(big?170:215)*e.sf);e.z=Math.sin(Math.min(1,e.jt/e.jd)*Math.PI)*(big?16:11);
   if(e.jt>=e.jd){e.st='idle';e.z=0;e.hop=rnd(.5,1.2)*(big?1.2:.75);if(big){burst(e.x,e.y+8,'#7dd87d',6,60);for(let i=0;i<4;i++)eshot(e.x,e.y,i*Math.PI/2+Math.PI/4,150,'#7dd87d')}}}
  else{e.hop=(e.hop==null?rnd(.2,1):e.hop)-cd;if(e.hop<=0){[e.tx,e.ty]=freeCell(r,(x,y)=>{const d=dist(x,y,e.x,e.y);return d>50&&d<(big?170:210)});e.st='jump';e.jt=0;e.jd=big?.45:.33}}
  break}
 case'bat':e.jt=(e.jt||0)-dt;if(e.jt<=0){e.jt=rnd(.2,.55);e.off=rnd(-1.6,1.6);e.bs=rnd(80,185)}mv(a+e.off+Math.sin(e.t*9)*.35,e.bs*e.sf);break;
 case'fly':mv(a+Math.sin(e.t*9)*.9,95);break;
 case'shooter':wander(40);e.cd-=cd;if(e.cd<=0){e.cd=Math.max(1.1,1.9/e.sf);eshot(e.x,e.y,a,210,'#d06bff')}break;
 case'turret':e.cd-=cd;if(e.cd<=0){e.cd=2.1;e.flip^=1;for(let i=0;i<4;i++)eshot(e.x,e.y,i*Math.PI/2+(e.flip?Math.PI/4:0),190,'#c9d1dc')}break;
 case'spore':e.cd-=cd;if(e.cd<=0&&dist(e.x,e.y,P.x,P.y)<190){e.cd=2.4;e.puff=.3;for(let i=0;i<8;i++)eshot(e.x,e.y,i*Math.PI/4,160,'#ff8fa0')}e.puff=Math.max(0,(e.puff||0)-dt);break;
 case'nest':e.cd-=cd;if(e.cd<=0){e.cd=4.5;if(r.enemies.filter(x=>x.par===e).length<3){const pool=DEX.filter(d=>d.stage===1&&!isMythe(d)&&SIX.includes(d.type)),k=mkMonEnemy(pick(pool).id,e.x,e.y+18,Math.max(1,e.lvl-1));k.par=e;k.cd=1.5;r.enemies.push(k);burst(e.x,e.y,'#b060ff',10,80)}}break;
 case'mon':updMon(r,e,dt,cd,a,mv,wander);break;
 case'charger':
  if(e.st==='idle'){wander(35);e.cd-=cd;if(e.cd<=0&&(Math.abs(P.x-e.x)<22||Math.abs(P.y-e.y)<22)){e.st='wind';e.t=0;if(Math.abs(P.x-e.x)<22){e.dx=0;e.dy=Math.sign(P.y-e.y)}else{e.dx=Math.sign(P.x-e.x);e.dy=0}}}
  else if(e.st==='wind'){if(e.t>.45)e.st='run'}
  else if(e.st==='run'){e.x+=e.dx*430*dt*(e.slow>0?.6:1);e.y+=e.dy*430*dt*(e.slow>0?.6:1);if(e.x<=IX0+e.r||e.x>=IX1-e.r||e.y<=IY0+e.r||e.y>=IY1-e.r||blocked(r,e.x,e.y,e.r*.8,M_GROUND)){e.st='stun';e.t=0;G.shake=.12;burst(e.x,e.y,'#cdb08a',10)}}
  else if(e.st==='stun'&&e.t>1.1){e.st='idle';e.cd=1.2}
  break}
 e.x=clamp(e.x,IX0+e.r,IX1-e.r);e.y=clamp(e.y,IY0+e.r,IY1-e.r);if(!e.fly&&!(e.dive>0)&&!e.under)settle(e,ox,oy,e.r*.8,e.mask||M_GROUND);
 if(!(e.z>8)&&!e.under&&!(e.ghost>0)&&dist(e.x,e.y,P.x,P.y)<e.r+P.r-4)hurt(e.t1||null,e.lvl,e)}

function update(dt){setGeo(R());updCam();if(typeof slideOn==="function"&&slideOn())return;
 pathCache.clear();
 const r=R(),m=act(),s=mst(m);G.time=(G.time||0)+dt;
 G.swapCd=Math.max(0,G.swapCd-dt);G.hintCd=(G.hintCd||0)-dt;G.shieldCd-=dt;P.inv=Math.max(0,P.inv-dt);P.cd-=dt;G.shake=Math.max(0,G.shake-dt);G.sc-=dt;
 const mx=(keys.KeyD?1:0)-(keys.KeyA?1:0),my=(keys.KeyS?1:0)-(keys.KeyW?1:0);
 updAbilities(dt);if(R()!==r||G.mode!=='play')return;
 G.pshT=(G.pshT||0)-dt;ambientCry(dt);{const ps=PS(m);if(ps.regen&&!m.ko){G.regT=(G.regT||0)+dt;if(G.regT>=ps.regen){G.regT=0;healAct(1)}}}
 if((mx||my)&&!P.dash){const l=Math.hypot(mx,my);const sv=s.spd*(famHas('vol')?1.15:1)*(inWater(r,P.x,P.y)?1.15:1)*(G.buff.spd>0?G.buff.spdM:1);moveP(mx/l*sv*dt,my/l*sv*dt);if(R()!==r)return;P.trail.unshift({x:P.x,y:P.y});if(P.trail.length>90)P.trail.length=90}
 const ax=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),ay=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);let sh=false;
 if(ax||ay){const l=Math.hypot(ax,ay);P.ax=ax/l;P.ay=ay/l;sh=true;P.aimT=performance.now()}
 else if(mouse.down){const dx=mouse.x+CAM.x-P.x,dy=mouse.y+CAM.y-P.y,l=Math.hypot(dx,dy)||1;P.ax=dx/l;P.ay=dy/l;sh=true;P.aimT=performance.now()}
 if(G.noFire){if(ax||ay||mouse.down)sh=false;else G.noFire=false}
 if(G.hold&&(ax||ay))sh=false;
 if(G.hold&&mouse.down){throwBall(mouse.x+CAM.x-P.x,mouse.y+CAM.y-P.y);G.noFire=true;sh=false}
 if(G.hold&&!R().wild)G.hold=false;
 G.shOn=sh;if(sh&&P.cd<=0)fire();
 let k=0;
 G.team.forEach((f,i)=>{if(i===G.act||f.ko)return;k++;const tp=P.trail[Math.min(P.trail.length-1,k*14)]||{x:P.x-24*k,y:P.y+16};
  f.fx+=(tp.x-f.fx)*Math.min(1,dt*7);f.fy+=(tp.y-f.fy)*Math.min(1,dt*7);const ft=sp(f.id).type;
  const fd=sp(f.id),has=t=>fd.type===t||fd.type2===t;
  
  f.fcd-=dt;if(f.fcd<=0){const t=nearest(f.fx,f.fy,380,true);if(t){const a=Math.atan2(t.y-f.fy,t.x-f.fx);
   G.pb.push({x:f.fx,y:f.fy,vx:Math.cos(a)*380,vy:Math.sin(a)*380,l:1,dmg:monDmg(f)*.35*(has('combat')?2:has('dragon')?1.5:1),type:ft,pierce:false,bounce:0,r:5,hit:new Set(),fx:{feu:'burn',eau:'slow',elec:'para',glace:'frz',poison:'poison',roche:'stun'}[ft]||null,col:TD[ft].c});f.fcd=has('insecte')?.62:1.25}else f.fcd=.3}});
 for(const b of G.pb){if(b.home){const t=nearest(b.x,b.y,320);if(t){const sp0=Math.hypot(b.vx,b.vy),cur=Math.atan2(b.vy,b.vx);let d=Math.atan2(t.y-b.y,t.x-b.x)-cur;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const n=cur+clamp(d,-b.home*dt,b.home*dt);b.vx=Math.cos(n)*sp0;b.vy=Math.sin(n)*sp0}}
  if(b.wave&&!b.ret){b.wt+=dt;const sp0=Math.hypot(b.vx,b.vy),a=b.wb+Math.cos(b.wt*11)*.75;b.vx=Math.cos(a)*sp0;b.vy=Math.sin(a)*sp0}
  if(b.grow){if(!b.d0)b.d0=b.dmg;const f=clamp(1-b.l/b.l0,0,1);b.dmg=b.d0*(1+.6*f);b.r=b.r0*(1+.6*f)}
  if(b.ret){const a=Math.atan2(P.y-b.y,P.x-b.x),sp0=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*sp0;b.vy=Math.sin(a)*sp0;if(dist(b.x,b.y,P.x,P.y)<P.r+6)b.l=0}
  const bx0=b.x,by0=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
  if(b.l<=0&&b.boomer&&!b.ret){b.ret=1;b.l=b.l0*1.6;b.hit=new Set()}
  if(b.x<IX0||b.x>IX1){if(b.bounce>0){b.bounce--;b.vx*=-1;b.x=clamp(b.x,IX0,IX1)}else{b.l=0;crackHit(r,b)}}
  if(b.y<IY0||b.y>IY1){if(b.bounce>0){b.bounce--;b.vy*=-1;b.y=clamp(b.y,IY0,IY1)}else if(b.l>0){b.l=0;crackHit(r,b)}}
  for(const q of G.eb)if(q.kind==='bubble'&&q.l>0&&dist(b.x,b.y,q.x,q.y)<q.r+b.r){q.l=0;b.l=0;burst(q.x,q.y,'#bfe6ff',10,90);break}
  if(b.l<=0)continue;
  if(isRock(r,b.x,b.y)&&!(b.ghost&&!b.brk)){{const gi=Math.floor((b.y-IY0)/TS)*COLS+Math.floor((b.x-IX0)/TS);if(r.gift===gi){b.l=0;giftHit(r,gi,b.brk?5:1);continue}}if(b.bnc&&b.bounce>0&&!b.brk){b.bounce--;if(!isRock(r,bx0,b.y))b.vx*=-1;else if(!isRock(r,b.x,by0))b.vy*=-1;else{b.vx*=-1;b.vy*=-1}b.x=bx0;b.y=by0;b.wb=Math.atan2(b.vy,b.vx);continue}b.l=0;if(b.brk){const i=Math.floor((b.y-IY0)/TS)*COLS+Math.floor((b.x-IX0)/TS);r.grid[i]=0;const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;burst(cx,cy,'#8a7fa0',18,160);G.shake=.08;connected(r);if(Math.random()<.12)addPick(r,cx,cy,Math.random()<.2?'ball':'coin')}}
  if(b.l<=0)continue;
  if(fireHit(r,b))continue;
  for(const e of r.enemies){if(e.hp>0&&!b.hit.has(e)&&!e.under&&!(e.ghost>0)&&dist(b.x,b.y,e.x,e.y)<e.r+b.r){b.hit.add(e);if(!b.ap&&e.kind==='mon'&&(e.t1==='acier'||e.mt==='acier')){let df=Math.atan2(b.y-e.y,b.x-e.x)-e.face;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;if(Math.abs(df)<STEEL_ARC){b.l=0;e.shT=performance.now();burst(b.x,b.y,'#dfe6f0',6,80);sfx('blip');txt(e.x,e.y-e.r-10,'Bloqué','#aab4c4');break}}hit(e,b,false);shotFx(b,e,false);if(!b.pierce){if(b.pn>0)b.pn--;else{b.l=0;break}}}}
  const w=r.wild;if(b.l>0&&w&&!r.cap&&!b.hit.has(w)&&dist(b.x,b.y,w.x,w.y)<w.r+b.r){b.hit.add(w);hit(w,b,true);shotFx(b,w,true);if(!b.pierce){if(b.pn>0)b.pn--;else b.l=0}}}
 for(const a of G.arcs||[])a.l-=dt;if(G.arcs)G.arcs=G.arcs.filter(a=>a.l>0);
 for(const b of G.pb)if(b.l<=0&&(b.ex||b.zone)&&!b.exd){b.exd=1;abExplode(b)}
 for(const b of G.pb)if(b.l<=0&&!b.imp){b.imp=1;shotImpact(b,true)}G.pb=G.pb.filter(b=>b.l>0);
 for(const e of [...r.enemies]){tick(e,false,dt);if(e.hp>0)updEnemy(r,e,dt)}
 r.enemies=r.enemies.filter(e=>e.hp>0);
 if(r.type==='boss')bossUpd(r,dt);if(r.type==='final')finUpd(r,dt);
 if(r.type==='prison'&&!r.cleared&&!r.enemies.length&&r.pz&&r.pz.st==='cage'){clearRoom(r);r.pz.st='open';r.pz.t=0;burst(CX,CY,'#ffffff',24,180);msg('Les gardes sont vaincus : la cage s\'ouvre !')}
 if(r.type==='combat'&&!r.cleared&&!r.wild&&!r.enemies.length){
  if(Math.random()<.06)spawnWild(r);
  else{clearRoom(r);const q=Math.random();if(q<.1)r.pick.push({x:CX,y:CY+40,k:'chest',t:Math.random()<.3?'iron':'wood'});else if(q<.5)addPick(r,CX,CY+48,Math.random()<.04?'candy':pick(['coin','coin','heart','heart','bomb','vit']));if(r.keyDrop){r.keyDrop=false;addPick(r,CX+50,CY+48,'pkey')}}}
 const w=r.wild;
 if(w&&!r.cap&&w.daze){wildDazeUpd(r,w,dt)}
 else if(w&&!r.cap){tick(w,true,dt);r.el+=dt;r.timer-=dt;
  if(r.timer<=0){burst(w.x,w.y,'#ccc',20);msg(`Le ${sp(w.id).name} sauvage s'est enfui…`);r.wild=null;clearRoom(r)}
  else{const wd=sp(w.id),wm=hasT(wd,'spectre')?0:M_ROCK|(hasT(wd,'vol')?0:M_PIT)|(hasT(wd,'eau')||hasT(wd,'vol')?0:M_WATER),ox=w.x,oy=w.y,PB=wildPersonality(r,w,dt),ex=w.hp/w.max<.25,f=(w.frz>0?.3:w.slow>0?.55:1)*(w.para>0?.3:1)*(w.enr?1.35:1)*PB.spd*(ex?.75:1);
   if(w.dash>0){w.dash-=dt;w.x+=w.dvx*dt;w.y+=w.dvy*dt}
   else{w.tt-=dt;if(w.tt<=0||dist(w.x,w.y,w.tx,w.ty)<10){[w.tx,w.ty]=freeCell(r);w.tt=2}const a=wm?steer(r,w,w.tx,w.ty,w.r*.75,wm):Math.atan2(w.ty-w.y,w.tx-w.x);w.x+=Math.cos(a)*95*f*dt;w.y+=Math.sin(a)*95*f*dt}
   w.x=clamp(w.x,IX0+w.r,IX1-w.r);w.y=clamp(w.y,IY0+w.r,IY1-w.r);if(wm&&settle(w,ox,oy,w.r*.75,wm))w.dash=0;
   w.cd-=dt*(w.para>0?.5:1)*(w.enr?1.5:1)*PB.atk*(ex?.7:1);if(w.cd<=0)wildAttack(w);
   if(dist(w.x,w.y,P.x,P.y)<w.r+P.r-4)hurt(sp(w.id).type,w.lvl)}}
 if(r.cap){const c=r.cap;c.t+=dt;c.wob=Math.max(0,c.wob-dt);
  if(c.ok){if(c.t>=c.end)finishCap(r)}
  else if(c.t>=c.next){if(Math.random()<c.p){c.sh++;c.wob=.4;if(c.sh===3){c.ok=true;c.end=c.t+.7;burst(c.x,c.y,'#ffe27a',24,160)}else c.next+=.8}
   else{const v=r.wild;v.x=c.x;v.y=c.y;r.cap=null;recupBall(c.k,c.x,c.y);if(v.daze){dazeBreak(r,v,c)}else{v.enr=true;v.cd=1;v.flash=.2;burst(c.x,c.y,'#fff',18);G.shake=.2;msg(`Il s'est libéré après ${c.sh} secousse${c.sh>1?'s':''} ! Il est enragé`)}}}}
 for(const b of G.eb){if(b.home){const spd=Math.hypot(b.vx,b.vy),cur=Math.atan2(b.vy,b.vx);let d=Math.atan2(P.y-b.y,P.x-b.x)-cur;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const n=cur+clamp(d,-1.3*dt,1.3*dt);b.vx=Math.cos(n)*spd;b.vy=Math.sin(n)*spd}
  if(b.kind==='bubble')b.r=Math.min(15,b.r+dt*7);if(b.kind==='wave'){b.t2+=dt;const l=Math.hypot(b.vx,b.vy),w=Math.cos(b.t2*9)*140;b.x+=-b.vy/l*w*dt;b.y+=b.vx/l*w*dt}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
  if(b.kind==='disc'&&b.bnc>0){if(b.x<IX0||b.x>IX1){b.vx*=-1;b.x=clamp(b.x,IX0,IX1);b.bnc--}if(b.y<IY0||b.y>IY1){b.vy*=-1;b.y=clamp(b.y,IY0,IY1);b.bnc--}}
  if(b.x<IX0||b.x>IX1||b.y<IY0||b.y>IY1||(isRock(r,b.x,b.y)&&b.kind!=='leaf'))b.l=0;if(b.l>0&&dist(b.x,b.y,P.x,P.y)<P.r+b.r-4){b.l=0;b.hitP=true;G._hb=b;hurt(b.ty,b.lv);G._hb=null}
  if(b.l<=0&&b.kind==='fire'&&!b.hitP&&!isRock(r,b.x,b.y))G.haz.push({x:clamp(b.x,IX0+10,IX1-10),y:clamp(b.y,IY0+10,IY1-10),r:16,l:2.2,lv:b.lv,ty:'feu'});
  if(b.l<=0&&b.kind==='ice'&&!b.hitP)placeIce(r,b.x-b.vx*.03,b.y-b.vy*.03)}
 for(const L of G.lobs){L.t+=dt;if(L.t>=L.d){L.done=true;G.haz.push({x:L.tx,y:L.ty,r:22,l:3,lv:L.lv,ty:'poison',tr:L.tr});burst(L.tx,L.ty,'#b05ad8',10,90)}}G.lobs=G.lobs.filter(L=>!L.done);
 for(const c of G.ice){c.l-=dt;if(c.l<=0&&r.grid[c.i]===1){r.grid[c.i]=0;burst(IX0+(c.i%COLS+.5)*TS,IY0+((c.i/COLS|0)+.5)*TS,'#cdeffa',10,90);connected(r)}}G.ice=G.ice.filter(c=>c.l>0);
 for(const h of G.haz){h.l-=dt;if(dist(h.x,h.y,P.x,P.y)<h.r+P.r-8){G._hb=h;hurt(h.ty||'feu',h.lv);G._hb=null}}G.haz=G.haz.filter(h=>h.l>0);
 for(const g of G.rings){g.R+=300*dt;if(!g.hit&&Math.abs(dist(g.x,g.y,P.x,P.y)-g.R)<P.r){g.hit=true;G._hb=g;hurt(g.ty||'elec',g.lv);G._hb=null}}G.rings=G.rings.filter(g=>g.R<g.max);updStrikes(dt);
 for(const b of G.eb)if(b.l<=0&&!b.imp){b.imp=1;shotImpact(b,false)}G.eb=G.eb.filter(b=>b.l>0);
 for(const b of G.proj){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;b.rot+=dt*14;const v=r.wild;
  if(v&&!r.cap&&dist(b.x,b.y,v.x,v.y)<v.r+9){b.dead=true;startCap(r,v,b.k)}
  else if(b.t>.85||b.x<IX0||b.x>IX1||b.y<IY0||b.y>IY1||isRock(r,b.x,b.y)){b.dead=true;burst(b.x,b.y,'#ddd',8,90);if(!recupBall(b.k,b.x,b.y))msg('Raté ! La cupule est perdue')}}
 G.proj=G.proj.filter(b=>!b.dead);
 {const mg=PS().magnet;if(mg)for(const p of r.pick)if(p.k!=='charm'&&p.k!=='tir'&&p.k!=='key'&&p.k!=='rel'&&!p.ped&&p.k!=='chest'&&p.k!=='vit'&&p.k!=='candy'){const d=dist(p.x,p.y,P.x,P.y);if(d<200&&d>1&&!(p.k==='heart'&&act().hp>=act().max)){p.x+=(P.x-p.x)/d*260*dt;p.y+=(P.y-p.y)/d*260*dt}}}
 for(const p of r.pick){if(dist(p.x,p.y,P.x,P.y)>=P.r+12)continue;if(PICK_KNOW[p.k])know('i:'+PICK_KNOW[p.k]);
  if(p.k==='coin'){G.coins++;txt(p.x,p.y,'+1','#ffd84a');pickSnd('coin')}else if(p.k==='coin5'){G.coins+=5;txt(p.x,p.y,'+5','#ffd84a');pickSnd('coin5')}
  else if(p.k==='charm'){gainCharm(p.id,p.x,p.y);if(p.grp)for(const q of r.pick)if(q!==p&&q.grp===p.grp){q.dead=true;burst(q.x,q.y,'#9a90a8',10,90)}}
  else if(p.k==='key'){gainKey(p.id,p.x,p.y)}
  else if(p.k==='chest'){if(!p.open)openChest(r,p);continue}
  else if(p.k==='bomb'){G.bombs=(G.bombs||0)+1;txt(p.x,p.y,'+1 Baie Boum','#ff8a9a');pickSnd('ball')}
  else if(p.k==='pkey'){G.pkeys=(G.pkeys||0)+1;txt(p.x,p.y,'+1 passe-partout','#c8d0dc');pickSnd('coin5')}
  else if(p.k==='vit'){pickVit(r,p);continue}
  else if(p.k==='candy'){pickCandy(p);continue}
  else if(p.k==='ct'){gainCT(p.id,p.x,p.y)}
  else if(p.k==='rel'){relTake(r,p);continue}
  else if(p.k==='tir'){const a=act(),pool=tirList().filter(id=>!a.pas.includes(id));if(pool.length){const id=p.id&&!a.pas.includes(p.id)&&pasGet(p.id)?p.id:pick(pool),T=pasGet(id);a.pas.push(id);know('c:'+id);txt(p.x,p.y-10,T.n+' !','#ff9f68');msg(`${sp(a.id).name} obtient ${T.n} : ${T.desc}`)}else{G.coins+=10;txt(p.x,p.y,'+10','#ffd84a')}pickSnd('buy');burst(p.x,p.y,'#ff9f68',18,160)}
  else if(p.k==='ball'){G.balls.basic++;txt(p.x,p.y,'+1 Cupule','#ff9090');pickSnd('ball')}else if(p.k==='superball'){G.balls.super++;txt(p.x,p.y,'+1 Super Cupule','#7aa6ff');pickSnd('superball')}
  else{const a=act();if(a.hp>=a.max)continue;const v=p.k==='miniheart'?1:2;a.hp=Math.min(a.max,a.hp+v);txt(p.x,p.y,`+${v} PV`,p.k==='miniheart'?'#7dff8a':'#ff7a8a');pickSnd('heart')}p.dead=true}
 r.pick=r.pick.filter(p=>!p.dead);
 if(r.type==='shop')shopUpdate(r,dt);
 else r.items=r.items.filter(i=>!i.dead);
 if(r.type==='final'&&!(r.fin&&r.fin.gone)&&Math.abs(P.x-CX)<178&&P.y<IY0+110)P.y=IY0+110;
 specialUpd(r,dt);vitUpd(r);updBombs(r,dt);updFires(r,dt);if(r.grass&&G.haz.length)r.grass=r.grass.filter(i=>{const cx=IX0+(i%COLS+.5)*TS,cy=IY0+((i/COLS|0)+.5)*TS;if(G.haz.some(h=>(h.ty||'feu')==='feu'&&dist(h.x,h.y,cx,cy)<h.r+18)){burst(cx,cy,'#ff9f43',6,80);return false}return true});
 if(grassBoost(act(),P)&&!G.grassMsg){G.grassMsg=1;msg('Dans les hautes herbes, les créatures Plante sont plus fortes (+30 % de dégâts, +12 % de vitesse)')}
 stairsUpd(dt)
}
function updFx(dt){if(!G.parts)return;for(const k of['beams','fxr','bolts'])if(G[k]){for(const o of G[k]){o.l-=dt;if(o.R!=null)o.R+=(o.max-o.R)*Math.min(1,dt*14)}G[k]=G[k].filter(o=>o.l>0)}for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.92;p.vy*=.92;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
 for(const t of G.texts){t.y-=40*dt;t.l-=dt}G.texts=G.texts.filter(t=>t.l>0);msgTick(dt)}
