/* Capture Donjon — jeu/prison.js */
/* ================= prisons de la Team Croquette =================
   Porte : arche de fer rivetée, herse relevée (on voit qu'on peut entrer), chaînes brisées sur les piédroits,
   cadenas ouvert sur la clé de voûte, lueur froide.
   Gardes : petits sbires de la Team Croquette (pas des boss, pas de barre de boss). Chacun a 1 ou 2 créatures
   corrompues, reliées à lui par une chaîne violette. Tant qu'une de ses créatures est debout, le garde est protégé
   (bulle) et tire peu ; ensuite la bulle tombe, il attaque plus fort et il faut le vaincre : il ne fuit pas.
   La cage s'ouvre quand tous les gardes et toutes les créatures sont vaincus. */

/* ---------- porte ---------- */
function prisonPix(hw,sd,RK){const key='pris|'+hw+'|'+sd+'|'+RK[0];if(PXD[key])return PXD[key];const D=pxGrid(hw,26,6),R=mulberry(sd|0),N=9,bnd=[],th=[];
 for(let k=0;k<=N;k++)bnd.push(Math.PI+k*Math.PI/N+(k&&k<N?(R()-.5)*.06:0));for(let k=0;k<N;k++)th.push(k===(N>>1)?18:12+Math.floor(R()*3));
 const jb=[];for(const sx of[-1,1]){const hs=[];let y=-2;while(y<WT/2+3){const h=Math.min(WT/2+3-y,8+Math.floor(R()*4));hs.push([y,y+h,14]);y+=h}jb.push(hs)}
 for(let j=0;j<D.GH;j++)for(let i=0;i<D.GW;i++){const[x,y]=D.xy(i,j),a=ringAt(x,y,hw,bnd,th);if(a){D.set(i,j,a[0]);continue}
  for(let s2=0;s2<2;s2++){const sx=s2?1:-1;jb[s2].forEach(([y0,y1,w],q)=>{const xa=sx>0?hw+1:-hw-1-w;if(y>=y0&&y<y1&&x>=xa&&x<xa+w)D.set(i,j,10+s2*10+q)})}}
 pxErode(D,R,.2,.01);
 const iron='#4a4a5c',base={};for(let k=0;k<N;k++)base[k]=k===(N>>1)?'#6a6a80':shadeC(iron,(R()-.5)*.18);for(let q=0;q<30;q++){base[10+q]=shadeC('#3e3e4e',(R()-.5)*.18);base[20+q]=shadeC('#3e3e4e',(R()-.5)*.18)}
 pxShade(D,base,R);
 /* rivets au milieu de chaque voussoir et des blocs des piédroits */
 for(let k=0;k<N;k++){const am=(bnd[k]+bnd[k+1])/2,mr=1+th[k]/(hw+1)/2,[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);if(k===(N>>1))continue;D.P(ci,cj,'#14121a');D.P(ci,cj-1,'#b8b8c8')}
 for(let s2=0;s2<2;s2++){const sx=s2?1:-1;jb[s2].forEach(([y0,y1])=>{const[ci,cj]=D.ij(sx*(hw+8),(y0+y1)/2);D.P(ci,cj,'#14121a');D.P(ci,cj-1,'#b8b8c8')})}
 /* cadenas ouvert sur la clé de voûte */
 {const am=(bnd[4]+bnd[5])/2,mr=1.2,[ci,cj]=D.ij(Math.cos(am)*(hw+1)*mr,Math.sin(am)*(WT/2+1)*.92*mr-1);
  for(let dj=0;dj<5;dj++)for(let di=-3;di<=3;di++){const e=Math.abs(di)===3||dj===0||dj===4;D.P(ci+di,cj+dj,e?'#3a2a10':di<0?'#ffe08a':'#e8b84a')}D.P(ci,cj+2,'#3a2a10');D.P(ci,cj+3,'#3a2a10');
  for(const[di,dj]of[[-2,-1],[-2,-2],[-2,-3],[-1,-4],[0,-4],[1,-4],[2,-3],[2,-2]])D.P(ci+di,cj+dj-1,'#c8c8d8')}
 /* chaînes brisées pendues aux piédroits */
 for(const sx of[-1,1]){const[ci,cj]=D.ij(sx*(hw+8),-4);for(let k=0;k<9;k++){const o=k%2;D.P(ci+(o?0:-1),cj+k,'#14121a');D.P(ci+(o?1:0),cj+k,'#14121a');D.P(ci,cj+k,o?'#9a9aac':'#c8c8d8')}
  D.P(ci-1,cj+9,'#c8c8d8');D.P(ci+1,cj+10,'#c8c8d8');D.P(ci-2,cj+10,'#9a9aac')}
 return PXD[key]=D}
{const ds=doorStyle;doorStyle=function(kind,hw,time,R0,rot){if(kind!=='prison')return ds(kind,hw,time,R0,rot);const sd=Math.floor(R0()*1e6);
 ctx.save();ctx.globalCompositeOperation='lighter';const pu=.7+.3*Math.sin(time*1.7),lg=ctx.createRadialGradient(0,WT/2,0,0,WT/2,hw*1.15);lg.addColorStop(0,`rgba(170,190,240,${.34*pu})`);lg.addColorStop(1,'rgba(170,180,220,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(0,WT/2,hw*1.15,WT*.7,0,Math.PI,0);ctx.fill();ctx.restore();
 drawPortcullis(hw,.72);pxDraw(prisonPix(hw,sd,BIO().rock),0);return true}}

/* ---------- gardes ---------- */
EXP.garde=10;ECOL.garde='#a050e0';let GARDE_N=0;
function mkGarde(x,y,lv){const hp=(7+G.floor*1.2)*(1+.12*(lv-1));return{kind:'garde',gid:++GARDE_N,x,y,r:16,hp,max:hp,lvl:lv,shield:true,cd:rnd(1.5,2.5),wind:0,n:0,t:0,flash:0,frz:0,slow:0,para:0,burn:0,face:1,tx:x,ty:y,tt:0}}
function gardePets(r,g){return r.enemies.filter(m=>m.gd===g.gid&&m.hp>0&&!m.dead)}
function spawnPrison(r){const n=G.floor<=3?1:G.floor<=6?2:3,L0=rollLvl();
 for(let k=0;k<n;k++){const[x,y]=freeCell(r,(x,y)=>dist(x,y,P.x,P.y)>220&&dist(x,y,CX,CY)>90),lv=L0.l+1,g=mkGarde(x,y,lv);r.enemies.push(g);
  const np=Math.random()<.35+G.floor*.06?2:1;for(let j=0;j<np;j++){const[mx,my]=freeCell(r,(a,b)=>dist(a,b,x,y)<170&&dist(a,b,P.x,P.y)>170&&dist(a,b,CX,CY)>70),m=mkMonEnemy(enemySpecies(),mx,my,lv,false);m.gd=g.gid;r.enemies.push(m)}}}
function updGarde(r,e,dt){const f=(e.frz>0?.3:e.slow>0?.6:1)*(e.para>0?.3:1);e.t+=dt;e.flash=Math.max(0,e.flash-dt);for(const k of['frz','slow','para','burn'])if(e[k]>0)e[k]-=dt;
 const pets=gardePets(r,e),was=e.shield;e.shield=pets.length>0;if(was&&!e.shield){txt(e.x,e.y-44,'Sans défense !','#ff9f68');burst(e.x,e.y,'#c8a8ff',16,140);atkSnd('blip',e.x,e.y);e.cd=Math.min(e.cd,.8)}
 const goto=(tx,ty,s)=>{const d=dist(e.x,e.y,tx,ty);if(d>4){const nx=e.x+(tx-e.x)/d*s*f*dt,ny=e.y+(ty-e.y)/d*s*f*dt;if(!blocked(r,nx,ny,e.r*.7,M_ROCK)){e.x=nx;e.y=ny}else e.tt=0;e.face=tx>e.x?1:-1}};
 /* protégé : reste en retrait derrière ses créatures ; sinon s'approche à mi-distance */
 const want=e.shield?260:150;e.tt-=dt;if(e.tt<=0||dist(e.x,e.y,e.tx,e.ty)<8){for(let k=0;k<14;k++){const[x,y]=freeCell(r);const d=dist(x,y,P.x,P.y);if(Math.abs(d-want)<90){e.tx=x;e.ty=y;break}}e.tt=2.2}
 goto(e.tx,e.ty,e.shield?70:95);e.x=clamp(e.x,IX0+e.r,IX1-e.r);e.y=clamp(e.y,IY0+e.r,IY1-e.r);if(Math.abs(P.x-e.x)>4&&e.wind<=0)e.face=P.x>e.x?1:-1;
 shotLv=e.lvl;const a=Math.atan2(P.y-e.y,P.x-e.x);
 if(e.wind>0){e.wind-=dt;if(e.wind<=0){e.n++;if(e.shield)eshot(e.x,e.y-6,a,165,'#c88a4a',false,'normal',6);else{for(const o of[-.22,0,.22])eshot(e.x,e.y-6,a+o,200,'#c88a4a',false,'normal',6)}atkSnd('blip',e.x,e.y)}}
 else{e.cd-=dt*(e.para>0?.4:1);if(e.cd<=0){e.wind=.4;e.cd=e.shield?2.6:1.5}}
 if(dist(e.x,e.y,P.x,P.y)<e.r+P.r-4)hurt('combat',e.lvl,e)}
function drawGarde(e){const t=performance.now()/1000,r=R();
 /* chaînes vers ses créatures */
 for(const m of gardePets(r,e)){const d=dist(e.x,e.y,m.x,m.y),n=Math.floor(d/9);ctx.save();for(let k=1;k<n;k++){const q=k/n,x=e.x+(m.x-e.x)*q,y=e.y-4+(m.y-e.y+4)*q+Math.sin(q*Math.PI)*10;ctx.fillStyle=k%2?'rgba(160,80,224,.55)':'rgba(200,168,255,.45)';ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)}ctx.restore()}
 drawTrainer(e);
 if(e.shield){const pu=.5+.5*Math.sin(t*3);ctx.save();for(let a=0;a<64;a++){const an=a/64*Math.PI*2,x=e.x+Math.cos(an)*26,y=e.y-6+Math.sin(an)*30;if((a+Math.floor(t*8))%4===0)continue;ctx.fillStyle=`rgba(200,168,255,${.35+.3*pu})`;ctx.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,3,3)}ctx.restore()}
 /* petite barre de vie, pas de barre de boss */
 const w=36,x=e.x-w/2,y=e.y-50;ctx.fillStyle='#0b0810';ctx.fillRect(x-3,y-3,w+6,9);ctx.fillStyle='#2a2034';ctx.fillRect(x,y,w,3);ctx.fillStyle=e.shield?'#8a7da0':'#e94444';ctx.fillRect(x,y,Math.round(w*Math.max(0,e.hp/e.max)/3)*3,3);
 ctx.font=F(10,700);ctx.textAlign='center';ctx.fillStyle=e.shield?'#c8a8ff':'#ff9f68';ctx.fillText(e.shield?'Garde · protégé':'Garde',e.x,y-5)}
{const oU=updEnemy;updEnemy=function(r,e,dt){if(e.kind==='garde'){updGarde(r,e,dt);return}return oU(r,e,dt)};}
{const oD=drawEnemy;drawEnemy=function(e){if(e.kind==='garde'){drawGarde(e);return}return oD(e)};}
{const oK=killEnemy;killEnemy=function(e){if(e.kind==='garde'&&!e.dead){const r=R();oK(e);addPick(r,e.x,e.y,'coin5');txt(e.x,e.y-40,'Garde vaincu !','#ffd36b');const left=r.enemies.filter(m=>m.kind==='garde'&&m.hp>0&&!m.dead).length;if(left)msg(`Un garde de la Team Croquette est vaincu (${left} restant${left>1?'s':''})`);return}return oK(e)};}
