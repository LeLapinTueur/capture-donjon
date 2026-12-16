/* Capture Donjon — jeu/humains-rendu.js */
/* ================= personnages en pixel art =================
   Les sprites 64×64 (proportions réalistes) (data/humains.js, générés par outils/humains.py) remplacent les dessins vectoriels :
   - marchands : animation d'attente (Gaspard tapote son marteau, Mélisse balance sa fiole, la lanterne d'Orsin vacille) ;
   - dresseurs : attente, marche, coup reçu (yeux en croix, recul, éclair blanc), et une attaque propre à chacun :
     préparation pendant l'élan (e.wind), puis le coup ; Brutus garde la pose pendant sa charge et frappe pendant la ruée.
   Les admins portent une cape rouge (sprite à part, dessiné derrière). */
const HCV={},HW=typeof HUMW!=='undefined'?HUMW:40,humUnrle=d=>d.replace(/(.)~([0-9a-f]+)~/g,(m,c,n)=>c.repeat(parseInt(n,16)));
function humImg(k,an,f,white){const key=k+'|'+an+'|'+f+(white?'|w':'');if(HCV[key])return HCV[key];const H=HUMS[k];if(!H)return null;const A=H.A[an]||H.A.idle,d=humUnrle(A[f%A.length]);
 const cv=document.createElement('canvas');cv.width=cv.height=HW;const g=cv.getContext('2d');
 for(let i=0;i<d.length;i++){const ch=d[i];if(ch==='.')continue;g.fillStyle=white?'#ffffff':H.pal[parseInt(ch,32)];g.fillRect(i%HW,i/HW|0,1,1)}
 return HCV[key]=cv}
/* dessine le sprite : (x,y) = point d'ancrage, ay = ligne du sprite placée sur y, k = taille d'un pixel */
function drawHum(k,an,f,x,y,px,ay,flip,o={}){const im=humImg(k,an,f);if(!im)return;ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(Math.round(x),Math.round(y));if(flip)ctx.scale(-1,1);
 const h=HW/2;ctx.drawImage(im,-h*px,-ay*px,HW*px,HW*px);if(o.white>0){ctx.globalAlpha=Math.min(1,o.white);ctx.drawImage(humImg(k,an,f,true),-h*px,-ay*px,HW*px,HW*px)}ctx.restore()}
/* ---------- marchands ---------- */
const MSEQ=[0,1,0,1,0,1,2,3,2,3,2,1];
function drawMerchant(i,x,y,s,t,o={}){const f=MSEQ[Math.floor(t*4+i*3)%MSEQ.length],px=s*.85;drawHum('m'+i,'idle',f,x,y,px,39,false);
 if(i===2){/* halo de la lanterne */ctx.save();ctx.globalCompositeOperation='lighter';const fl=.75+.25*Math.sin(t*9)*Math.sin(t*3.3),lx=x+12*px,ly=y-2*px;const g=ctx.createRadialGradient(lx,ly,0,lx,ly,9*px);g.addColorStop(0,`rgba(255,190,110,${.35*fl})`);g.addColorStop(1,'rgba(255,190,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,9*px,0,7);ctx.fill();ctx.restore()}}
/* ---------- dresseurs ---------- */
function trainerAnim(e,big){const now=performance.now(),t=now/1000;
 if(big)return['idle',Math.floor(t*4)%4];
 if(e._n!==e.n){e._n=e.n;e.atkT=now}
 if(e.flash>0)return['hurt',e.flash>.09?0:1];
 if(e.charge)return['atk',Math.floor(t*8)%2];
 if(e.dash)return['atk',2];
 if(e.wind>0)return['atk',e.wind>.22?0:1];
 if(e.atkT&&now-e.atkT<380)return['atk',now-e.atkT<170?2:3];
 const dx=e.x-(e._px??e.x),dy=e.y-(e._py??e.y);e._px=e.x;e._py=e.y;const v=Math.hypot(dx,dy);e._v=(e._v||0)*.8+v*.2;
 if(e._v>.35)return['walk',Math.floor(t*8)%4];
 return['idle',Math.floor(t*4)%4]}
function drawTrainer(e,big){const t=performance.now()/1000,s=big||1,ad=e.admin,D=BOSSES[e.bk],k=D&&HUMS[e.bk]?e.bk:'grunt';
 if(!big&&e.charge){const l=320,p=1-e.charge.t/.7;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.charge.a);ctx.fillStyle=`rgba(255,60,60,${.12+.2*p})`;ctx.fillRect(0,-e.r,l,2*e.r);ctx.strokeStyle=`rgba(255,80,80,${.4+.4*p})`;ctx.lineWidth=2;ctx.strokeRect(0,-e.r,l,2*e.r);ctx.restore()}
 if(!big&&e.dash){ctx.fillStyle='rgba(224,112,58,.25)';for(let q=1;q<4;q++){ctx.beginPath();ctx.arc(e.x-e.dash.vx*.02*q,e.y-e.dash.vy*.02*q,e.r*(1-q*.15),0,7);ctx.fill()}}
 ctx.save();if(!big&&e.bk==='spectra')ctx.globalAlpha=e.fade>0?.15:.6+.3*Math.sin(t*3);if(!big&&e.bk==='chef')glowAt(e.x,e.y,60,'242,193,78',.25);
 if(!big){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(e.x,e.y+22,16,5,0,0,7);ctx.fill()}
 const[an,f]=trainerAnim(e,big),px=.95*s*(e.bk==='chef'&&!big?1.2:1),flip=e.face<0,fy=e.y+23*s;
 if(ad&&e.bk!=='chef')drawHum('cape',an==='atk'?'idle':an,f,e.x,fy,px,60,flip);
 drawHum(k,an,f,e.x,fy,px,60,flip,{white:e.flash>0?e.flash*5:0});
 ctx.restore();
 if(!big&&e.shield){ctx.strokeStyle=`rgba(155,231,255,${.45+.2*Math.sin(t*5)})`;ctx.fillStyle='rgba(155,231,255,.08)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(e.x,e.y-4,32,0,7);ctx.fill();ctx.stroke()}
 if(!big)statusTags(e)}
