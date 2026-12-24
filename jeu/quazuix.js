/* Capture Donjon — jeu/quazuix.js */
/* ================= légendaires : la quête de Quazuix (étape 1 : la cascade, la grotte et l'orbe de glace) =================
   Voir LEGENDAIRES.md. G.leg = {k:'quazuix', st:'orbe'} une fois l'orbe ramassée.
   · Couche 4 : à la création de la couche, une salle de combat reçoit une grotte cachée derrière un de ses murs sans porte
     (salle 'grotte', cachée comme une salle secrète, mais qu'on n'ouvre pas à la bombe). Sur ce mur coule une cascade.
   · Hors combat seulement (salle nettoyée), une attaque Glace (tir de type Glace, ou capacité Glace lancée près d'elle),
     quel que soit le type de la créature, fige la cascade en arche de glace et ouvre le passage. Si une autre quête légendaire est en cours, elle ne réagit pas.
   · La grotte : un bassin d'eau glaciale que personne ne franchit (même Eau ou Vol). Chaque tir Glace gèle la case d'eau
     qu'il touche ; une capacité Glace gèle l'eau autour de soi. La glace tient pour toujours. Au fond, sur un îlot :
     l'Orbe de glace incomplète.
   · L'orbe : portée par la créature active qui la ramasse, transférable depuis la fiche (touche O). Le porteur subit le
     Feu ×1,5 (couches.js, hurt) et inflige la Glace ×1,3. Elle se brise si son porteur est K.O. (legendaires.js). */
const CASC_F=4,ORB_ICE_K=1.3;
const quaOn=()=>!!(G.leg&&G.leg.k==='quazuix');
/* ---- placer la grotte à la création de la couche 4 ---- */
function placeGrotto(rooms){const K=(x,y)=>x+','+y,cand=[];for(const r of Object.values(rooms)){if(r.type!=='combat')continue;for(const[dx,dy]of DIRS){const x=r.gx+dx,y=r.gy+dy;if(rooms[K(x,y)])continue;
  if(DIRS.some(([a,b])=>{const k=K(x+a,y+b);return rooms[k]&&rooms[k]!==r}))continue;cand.push([r,dx,dy,x,y])}}
 if(!cand.length)return false;const[r,dx,dy,x,y]=pick(cand);rooms[K(x,y)]={gx:x,gy:y,type:'grotte',hidden:true,cleared:true,from:[-dx,-dy]};r.casc=[dx,dy];return true}
{const o=genFloor;genFloor=function(){let res=o.apply(this,arguments);if(!legOpen()||G.floor!==CASC_F||!G.rooms||Object.values(G.rooms).some(r=>r.type==='grotte'))return res;
 for(let k=0;k<12;k++){if(placeGrotto(G.rooms))break;res=o.apply(this,arguments)}return res}}/* sans mur libre isolé, on refait le plan de la couche */
/* le type 'grotte' passe la vérification de la sauvegarde sous le nom 'secret' */
{const o=sanitizeFloor;sanitizeFloor=function(f){const sw=[];try{for(const r of Object.values((f&&f.rooms)||{}))if(r&&r.type==='grotte'){r.type='secret';r._g=1;sw.push(r)}}catch(_){}
 const res=o(f);for(const r of sw){r.type='grotte';delete r._g}if(res&&res.rooms)for(const r of Object.values(res.rooms))if(r._g){r.type='grotte';delete r._g;if(!Array.isArray(r.ice))r.ice=[]}return res}}
/* partie commencée avant le verrou : une cascade encore fermée disparaît (sauf si la quête est déjà lancée) */
{const o=newGame;newGame=function(id,snap){o(id,snap);if(!snap||legOpen()||(G.leg&&G.leg.k==='quazuix')||!G.rooms)return;for(const k in G.rooms){const g=G.rooms[k];if(g.type==='grotte'&&g.hidden&&k!==G.cur)delete G.rooms[k]}for(const r of Object.values(G.rooms))if(r.casc&&!G.rooms[(r.gx+r.casc[0])+','+(r.gy+r.casc[1])])delete r.casc}}
const grottoOf=r=>{if(!r||!r.casc)return null;const n=G.rooms[(r.gx+r.casc[0])+','+(r.gy+r.casc[1])];return n&&n.type==='grotte'?n:null};
/* ---- la grotte ---- */
{const o=initRoom;initRoom=function(r){if(r.type!=='grotte')return o(r);initGrotto(r)}}
function grottoMap(r){const f=r.from||[-1,0],dx=-f[0],dy=-f[1],hor=dx!==0,L=hor?COLS:ROWS,Wd=hor?ROWS:COLS;
 const at=(u,v)=>{let c,w;if(dx===1){c=u;w=v}else if(dx===-1){c=COLS-1-u;w=v}else if(dy===1){w=u;c=v}else{w=ROWS-1-u;c=v}return w*COLS+c};return{L,Wd,at}}
function initGrotto(r){r.init=true;r.enemies=[];r.pick=[];r.items=[];r.cleared=true;r.ice=r.ice||[];const N=COLS*ROWS,g=new Array(N).fill(0);r.grid=g;r.reach=null;const{L,Wd,at}=grottoMap(r),led=L>9?3:2,isl=L>9?3:3,mid=(Wd-1)/2,R0=mulberry(r.gx*31+r.gy*17+5);
 for(let u=0;u<L;u++)for(let v=0;v<Wd;v++){const i=at(u,v);if(u>=led&&u<L-isl)g[i]=3;if((v===0||v===Wd-1)&&(u<led-1||u>=L-isl+1)&&R0()<.7)g[i]=1}
 for(let k=0;k<3;k++){const u=led+1+Math.floor(R0()*(L-led-isl-2)),v=R0()<.5?Math.floor(R0()*2):Wd-1-Math.floor(R0()*2);g[at(u,v)]=1}
 const oi=at(L-2,Math.round(mid));g[oi]=0;r.orbI=oi;for(const i of r.ice)if(g[i]===3)g[i]=0}
const cellXY=i=>[IX0+(i%COLS+.5)*TS,IY0+((i/COLS|0)+.5)*TS];
{const o=playerMask;playerMask=function(){const m=o();const r=R();return r&&r.type==='grotte'?(m|M_WATER):m}}
function freezeCell(r,i,fx){if(r.grid[i]!==3)return false;r.grid[i]=0;if(!r.ice.includes(i))r.ice.push(i);r.iceT=r.iceT||{};r.iceT[i]=performance.now();const[x,y]=cellXY(i);if(fx){burst(x,y,'#e8fbff',10,110);burst(x,y,'#9be7ff',6,80)}return true}
/* ---- geler : la cascade et l'eau de la grotte ---- */
function cascWall(r){const d=r.casc;return[d[0]?(d[0]<0?IX0:IX1):CX,d[1]?(d[1]<0?IY0:IY1):CY]}
function freezeCascade(r,n){if(!r.cleared){if(G.hintCd<=0){msg('Le froid se perd dans le tumulte du combat… La cascade coule toujours.');G.hintCd=2}const[x,y]=cascWall(r);burst(x,y,'#9be7ff',5,70);return}if(G.leg){if(!r.cascDeaf){r.cascDeaf=1;msg('L\'eau reste sourde à ton appel…')}return}if(!n.hidden)return;n.hidden=false;n.found=true;r.cascT=performance.now();const[x,y]=cascWall(r);
 G.shake=Math.max(G.shake||0,.3);burst(x,y,'#e8fbff',30,220);burst(x,y,'#9be7ff',20,170);atkSnd('tink');atkSnd('ring');try{jingle('level')}catch(_){}msg('La cascade se fige en une arche de glace… un passage s\'ouvre !');saveRun()}
{const o=crackHit;crackHit=function(r,b,force){let d=null;const w=DH+10;if(b.x<IX0&&Math.abs(b.y-CY)<w)d=[-1,0];else if(b.x>IX1&&Math.abs(b.y-CY)<w)d=[1,0];else if(b.y<IY0&&Math.abs(b.x-CX)<w)d=[0,-1];else if(b.y>IY1&&Math.abs(b.x-CX)<w)d=[0,1];
 if(d&&r.casc&&d[0]===r.casc[0]&&d[1]===r.casc[1]){const n=grottoOf(r);if(n&&n.hidden){if(!force&&b.type==='glace')freezeCascade(r,n);else{const[x,y]=cascWall(r);burst(x,y,'#9be7ff',4,60)}return}}o(r,b,force)}}
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),before=m&&m.cds?m.cds[i]:1;o(i);if(!A||A.ty!=='glace'||!(before<=0&&m.cds&&m.cds[i]>0))return;const r=R();
 if(r.type==='grotte'){let n=0;for(let k=0;k<r.grid.length;k++){const[x,y]=cellXY(k);if(dist(x,y,P.x,P.y)<130&&freezeCell(r,k,true))n++}if(n)atkSnd('tink')}
 const g=grottoOf(r);if(g&&g.hidden){const[x,y]=cascWall(r);if(dist(P.x,P.y,x,y)<240)freezeCascade(r,g)}}}
function grottoUpd(){const r=R();if(!r||r.type!=='grotte'||G.mode!=='play')return;
 for(const b of G.pb){if(b.l<=0||b.type!=='glace')continue;const c=Math.floor((b.x-IX0)/TS),w=Math.floor((b.y-IY0)/TS);if(c<0||w<0||c>=COLS||w>=ROWS)continue;const i=w*COLS+c;if(freezeCell(r,i,true)){b.l=0;atkSnd('tink',b.x,b.y)}}
 if(!r.orbTaken&&r.orbI!=null){const[x,y]=cellXY(r.orbI);if(dist(P.x,P.y,x,y)<30)takeIceOrb(r,x,y)}}
{const o=update;update=function(dt){o(dt);try{grottoUpd()}catch(e){logErr('grotte',e)}}}
function takeIceOrb(r,x,y){if(G.leg){r.orbTaken=true;return}r.orbTaken=true;const m=act();G.leg={k:'quazuix',st:'orbe'};m.orb='glace';G.legFx={k:'pose',t0:performance.now(),x,y:y-30,i:G.act};
 atkSnd('chime');setTimeout(()=>{if(quaOn()&&G.leg.st==='orbe')msg('Un froid ancien s\'éveille…')},700);
 setTimeout(()=>{if(quaOn()&&G.leg.st==='orbe')msg(`L'Orbe de glace incomplète se pose sur ${sp(m.id).name} (fiche : touche O pour la confier à une autre créature)`)},2200);saveRun()}
/* ---- l'orbe renforce la Glace de son porteur ---- */
{const o=hit;hit=function(t,b,wild){const m=act();if(b&&b.own&&b.type==='glace'&&m&&m.orb==='glace'&&typeof b.dmg==='number'){const d0=b.dmg;b.dmg=d0*ORB_ICE_K;try{return o(t,b,wild)}finally{if(b.dmg===d0*ORB_ICE_K)b.dmg=d0}}return o(t,b,wild)}}
/* ---- confier l'orbe depuis la fiche (touche O) ---- */
function iceOrbCarrier(){return(G.team||[]).find(m=>m.orb==='glace')||null}
function giveIceOrb(){const c=iceOrbCarrier(),to=G.team[G.menuSel];if(!c||!to)return;if(to===c){msg(`${sp(c.id).name} porte déjà l'Orbe de glace`);return}if(to.ko){msg('Une créature K.O. ne peut pas porter l\'orbe');return}
 c.orb=null;to.orb='glace';try{uiSnd('ok');atkSnd('chime')}catch(_){}msg(`${sp(to.id).name} porte maintenant l'Orbe de glace`);saveRun()}
window.addEventListener('keydown',e=>{if(typeof G!=='undefined'&&G.mode==='menu'&&e.code==='KeyO'&&iceOrbCarrier())giveIceOrb()});
{const o=drawMenu;drawMenu=function(){o();const c=iceOrbCarrier();if(!c||!G.team)return;const to=G.team[G.menuSel],t=performance.now()/1000;ctx.save();
 const s=to===c?`${sp(c.id).name} porte l'Orbe de glace (Feu reçu ×1,5 · Glace infligée ×1,3)`:`O : confier l'Orbe de glace à ${sp(to.id).name}`,w0=ctx.measureText(s).width;ctx.font=F(12,700);const w=ctx.measureText(s).width+44,x=SCX-w/2,y=H-44;
 ctx.fillStyle='rgba(18,13,26,.9)';rr(x,y,w,24,8);ctx.fill();ctx.strokeStyle='#9be7ff';ctx.lineWidth=1.5;rr(x,y,w,24,8);ctx.stroke();drawOrbPx(x+16,y+12,.75,t,1,'glace');ctx.fillStyle='#e8fbff';ctx.textAlign='left';ctx.fillText(s,x+32,y+16.5);ctx.restore()}}
/* ---- dessin : la cascade, l'arche de glace, la grotte ---- */
const QP=3;
function drawCascadeAt(r,t){const d=r.casc,p=QP,hw=DH+6,[wx,wy]=cascWall(r),vert=d[0]!==0;
 /* la zone du mur couverte : un rectangle ; l'eau y tombe vers le bas de l'écran */
 const x0=vert?(d[0]<0?wx-WT:wx):wx-hw,y0=vert?wy-hw:(d[1]<0?wy-WT:wy),w=vert?WT:hw*2,h=vert?hw*2:WT;
 for(let y=0;y<h;y+=p)for(let x=0;x<w;x+=p){const col=Math.floor(x/p),sp0=110+(col*37%5)*14,f=((y-t*sp0+col*13)%21+21)%21,edge=x<p||x>=w-p;
  ctx.fillStyle=edge?'#2a5a88':y<p*2?'#e8fbff':f<2?'#ffffff':f<6?'#8fd4f6':(col%3?'#4a9ad0':'#5ab0e4');ctx.fillRect(x0+x,y0+y,p,p)}
 /* écume au pied, et éclaboussures */
 const fy=y0+h;for(let k=0;k<Math.floor(w/p)+4;k++){const x=x0-p*2+k*p,o=Math.abs(Math.sin(t*7+k*1.3))*7;ctx.fillStyle=k%3?'#ffffff':'#bfe8ff';ctx.fillRect(x,Math.round((fy-2-o*.4)/p)*p,p,p*2);if(k%4===0){ctx.globalAlpha=.7;ctx.fillRect(x,Math.round((fy+4+o)/p)*p,p,p);ctx.globalAlpha=1}}
 ctx.fillStyle='rgba(90,170,230,.25)';ctx.beginPath();ctx.ellipse(x0+w/2,fy+10,w/2+12,10,0,0,7);ctx.fill();
 if(vert){ctx.fillStyle='rgba(90,170,230,.2)';ctx.beginPath();ctx.ellipse(wx-d[0]*12,wy,14,hw,0,0,7);ctx.fill();for(let k=0;k<12;k++){const a=(k/11-.5)*hw*1.8,o=Math.abs(Math.sin(t*5+k*2.1))*8;ctx.fillStyle=k%2?'#ffffff':'#bfe8ff';ctx.globalAlpha=.8;ctx.fillRect(Math.round((wx-d[0]*(4+o))/p)*p,Math.round((wy+a)/p)*p,p,p)}ctx.globalAlpha=1}
 /* l'éclat de givre qui scintille parfois dans l'eau */
 if(Math.sin(t*1.3)>.93){const x=x0+w/2+Math.sin(t*5)*w*.25,y=y0+h*.4;ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p-p,p,p*3);ctx.fillRect(Math.round(x/p)*p-p,Math.round(y/p)*p,p*3,p)}}
/* l'arche de glace épouse l'arche de pierre : a = le long du mur, s = profondeur dans le mur (0 = bord de la salle).
   Deux montants et un cintre au fond, sur le mur ; rien au sol, le passage reste ouvert. */
function drawIceArch(cx,cy,d,t,u){const p=QP,vert=d[0]!==0,k0=Math.min(1,u),A=57,S=63,ai=39,si=45,E=2.7,sg=vert?d[0]:d[1];
 const put=(a,s,c)=>{ctx.fillStyle=c;if(vert)ctx.fillRect(cx+(sg>0?s:-s-p),cy+a,p,p);else ctx.fillRect(cx+a,cy+(sg>0?s:-s-p),p,p)};
 const F=(a,s,x,y)=>Math.pow(Math.abs(a+p/2)/x,E)+Math.pow((s+p/2)/y,E);
 ctx.save();for(let a=-60;a<60;a+=p)for(let s=0;s<66;s+=p){const o=F(a,s,A,S),i=F(a,s,ai,si);if(o>1||i<1)continue;
  /* le givre monte des montants jusqu'au sommet du cintre */
  const h=Math.max(0,1-Math.abs(a)/A)*.6+s/S*.4;if(h>k0*1.05)continue;ctx.globalAlpha=1;
  const ang=Math.atan2(s,a),bl=Math.abs(((ang*4.2)%1+1)%1-.5)>.44,edO=F(a+(a<0?-p:p),s+p,A,S)>1,edI=F(a-(a<0?-p:p),s-p,ai,si)<1,n=Math.sin(a*1.7+s*2.3);
  put(a,s,edO?'#3a78a8':edI?'#5aa6d4':bl?'#7abde4':o>.72?(n>.2?'#ffffff':'#e8fbff'):n>.75?'#ffffff':i<1.7?'#9bd4f0':'#c4eafb')}
 /* stalactites sous le cintre : elles pendent vers le bas de l'écran */
 if(k0>=1){if(!vert&&sg<0)for(const[a,L]of[[-27,9],[-15,15],[-3,9],[9,18],[21,12]]){const e=si*Math.pow(1-Math.pow(Math.abs(a)/ai,E),1/E);for(let l=0;l<L;l+=p)put(a,Math.round((e-l)/p)*p-p,l>L-p*2?'#ffffff':'#bfe6fa')}
  if(vert)for(const[s,L]of[[6,9],[15,15],[24,9],[33,12]]){const e=ai*Math.pow(1-Math.pow(s/si,E),1/E);for(let l=0;l<L;l+=p)put(Math.round((-e+l)/p)*p,s,l>L-p*2?'#ffffff':'#bfe6fa')}
  if(Math.sin(t*2+cx)>.7){const q=Math.floor(t/3)%3,a=[-48,0,45][q],s=[21,51,24][q];for(const[i,j]of[[0,0],[p,0],[-p,0],[0,p],[0,-p]])put(a+i,s+j,'#ffffff')}}
 ctx.restore()}
{const o=drawCrack;drawCrack=function(cx,cy,rot,hits,seek,t){const r=R(),g=grottoOf(r);if(g&&g.hidden){const d=r.casc,ex=d[0]?(d[0]<0?IX0-WT/2:IX1+WT/2):CX,ey=d[1]?(d[1]<0?IY0-WT/2:IY1+WT/2):CY;if(Math.abs(ex-cx)<2&&Math.abs(ey-cy)<2)return}return o(cx,cy,rot,hits,seek,t)}}
{const o=drawRoom;drawRoom=function(r){o(r);const t=performance.now()/1000;try{const g=grottoOf(r);if(g){if(g.hidden)drawCascadeAt(r,t);else{const[x,y]=cascWall(r);drawIceArch(x,y,r.casc,t,r.cascT?(performance.now()-r.cascT)/600:1)}}
 if(r.type==='grotte')drawGrotto(r,t)}catch(e){logErr('cascD',e)}}}
function drawGrotto(r,t){const p=QP,f=r.from||[-1,0];
 /* eau glaciale : teinte froide, glaçons, brume */
 for(let i=0;i<r.grid.length;i++){const[x,y]=cellXY(i),x0=x-TS/2,y0=y-TS/2;if(r.grid[i]===3){ctx.fillStyle='rgba(160,220,255,.22)';ctx.fillRect(x0,y0,TS,TS);if(((i*7)%5)===0){ctx.fillStyle='rgba(235,250,255,.7)';ctx.fillRect(Math.round((x0+10+Math.sin(t+i)*4)/p)*p,Math.round((y0+18)/p)*p,p*3,p*2)}}
  else if(r.ice.includes(i)){const k=r.iceT&&r.iceT[i]?Math.min(1,(performance.now()-r.iceT[i])/300):1;ctx.globalAlpha=k;for(let yy=0;yy<TS;yy+=p)for(let xx=0;xx<TS;xx+=p){const n=volNoise((x0+xx)>>1,(y0+yy)>>1,13);ctx.fillStyle=yy<p||xx<p?'#e8fbff':n<.08?'#ffffff':n<.55?'#bfe6fa':'#a8daf4';ctx.fillRect(x0+xx,y0+yy,p,p)}
   ctx.fillStyle='rgba(120,170,210,.6)';for(let k2=0;k2<4;k2++){const sx=x0+6+((i*13+k2*11)%36),sy=y0+6+((i*7+k2*17)%36);ctx.fillRect(Math.round(sx/p)*p,Math.round(sy/p)*p,p*3,p)}ctx.globalAlpha=1}}
 for(let k=0;k<26;k++){const s=(k*.137+t*.15)%1,x=IX0+((k*97.3)%(IX1-IX0)),y=IY1-s*(IY1-IY0);ctx.globalAlpha=(1-s)*.35;ctx.fillStyle='#e8f6ff';ctx.fillRect(Math.round(x/p)*p,Math.round(y/p)*p,p*3,p)}ctx.globalAlpha=1;
 /* l'arche de glace côté grotte */
 drawIceArch(f[0]?(f[0]<0?IX0:IX1):CX,f[1]?(f[1]<0?IY0:IY1):CY,f,t,1);
 /* l'îlot et l'orbe */
 if(r.orbI!=null){const[x,y]=cellXY(r.orbI);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+12,18,5,0,0,7);ctx.fill();for(let j=0;j<4;j++)for(let i=-4+Math.floor(j/2);i<=4-Math.floor(j/2);i++){ctx.fillStyle=j===0?'#e8fbff':(i+j)%2?'#9ccfe8':'#bfe6fa';ctx.fillRect(Math.round(x/p)*p+i*p,Math.round((y+10)/p)*p-j*p,p,p)}
  if(!r.orbTaken){const by=y-14+Math.sin(t*2)*3,g=ctx.createRadialGradient(x,by,2,x,by,34);g.addColorStop(0,'rgba(190,240,255,.45)');g.addColorStop(1,'rgba(190,240,255,0)');ctx.fillStyle=g;ctx.fillRect(x-34,by-34,68,68);drawOrbPx(x,by,1.6,t,1,'glace');
   if(dist(P.x,P.y,x,y)<200){ctx.globalAlpha=.6+.4*Math.sin(t*4);ctx.fillStyle='#e8fbff';ctx.font=F(12,700);ctx.textAlign='center';ctx.fillText('Orbe de glace incomplète',x,y-46);ctx.globalAlpha=1}}}}
