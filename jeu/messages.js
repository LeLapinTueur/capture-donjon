/* Capture Donjon — jeu/messages.js */
/* ================= messages en jeu (charte §6) =================
   Une seule ligne à la fois, sur une plaque de pierre en bas de la salle ; les suivants attendent leur tour
   (pastille « +N »). Chaque message dure 2,6 s (1,7 s s'il y en a d'autres en attente), monte en fondu et
   s'efface. Une gemme colorée dit de quoi il s'agit, selon les couleurs de la charte :
   turquoise = capture, or ancien = légendaire, arc-en-ciel = chromatique, rouge = danger, vert = soin,
   doré = progrès (niveau, clé, objet), violet = Team Croquette, bleu pâle = information. */
const MSG_T=2.6,MSG_FAST=1.7,MSG_MAX=6;
function msgKind(t){const s=t.toLowerCase();
 if(t.includes('✦')||s.includes('chromatique'))return'chroma';
 if(s.includes('fabuleu'))return'fabuleux';if(s.includes('légendaire'))return'legend';
 if(/captur|cupule|ball en main/.test(s))return'capture';
 if(/k\.o\.|enfui|enragé|raté|perdue|ne peut pas|il faut|plus de |souci/.test(s))return'danger';
 if(/pension|soign|ranim|pleine forme|rend /.test(s))return'heal';
 if(/niveau|clé|obtient|breloque|pouvoir|acheté|point|trésor|ct /.test(s))return'gain';
 if(/croquette|garde|prison|corromp|vaincu|boss|champion/.test(s))return'team';
 return'info'}
const MSGC={chroma:null,legend:'#e08a2e',fabuleux:'#ff7ad8',capture:'#4fd8d0',danger:'#ff5040',heal:'#7ad15a',gain:'#f2c14e',team:'#a050e0',info:'#9be7ff'};
function msg(t){if(!G.msgs)G.msgs=[];const d=G.msgs.find(m=>m.t===t);if(d){if(d.on)d.l=Math.max(d.l,MSG_T*.6);return}
 G.msgs.push({t,l:MSG_T,k:msgKind(t),on:false,t0:0});
 /* file trop longue : on lâche les plus anciens messages d'information en attente */
 while(G.msgs.length>MSG_MAX){const i=G.msgs.findIndex((m,j)=>j>0&&m.k==='info');G.msgs.splice(i>0?i:1,1)}}
function msgTick(dt){const m=G.msgs&&G.msgs[0];if(!m)return;if(!m.on){m.on=true;m.t0=performance.now();m.l=G.msgs.length>1?MSG_FAST:MSG_T}
 m.l-=dt;if(G.msgs.length>1&&m.l>MSG_FAST)m.l=MSG_FAST;if(m.l<=0)G.msgs.shift()}
function msgWrap(t,maxW){ctx.font=F(16,600);if(ctx.measureText(t).width<=maxW)return[t];const w=t.split(' ');let a='',L=[];for(const x of w){const s=a?a+' '+x:x;if(ctx.measureText(s).width>maxW&&a){L.push(a);a=x}else a=s}L.push(a);return L.slice(0,2)}
function drawMsgLine(){const m=G.msgs&&G.msgs[0];if(!m||!m.on)return;const now=performance.now(),age=(now-m.t0)/1000,t=now/1000;
 const ain=Math.min(1,age/.22),aout=Math.min(1,m.l/.3),A=Math.min(ain,aout),e=1-Math.pow(1-ain,3);
 const L=msgWrap(m.t,600);ctx.font=F(16,600);const tw=Math.max(...L.map(s=>ctx.measureText(s).width)),w=Math.round((tw+62)/3)*3,h=L.length>1?48:30,x=Math.round((SCX-w/2)/3)*3,y=Math.round((SIY1-14-h+(1-e)*12)/3)*3;
 const col=m.k==='chroma'?`hsl(${(t*120)%360},90%,70%)`:MSGC[m.k];
 ctx.save();ctx.globalAlpha=A;
 /* plaque de pierre au pixel : ombre, fond, arêtes claires en haut, sombres en bas, coins coupés */
 const px=3,P=(a,b,c,d,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,c,d)};
 P(x+px,y+px*2,w,h,'rgba(0,0,0,.55)');
 P(x+px,y,w-2*px,h,'#120d1a');P(x,y+px,w,h-2*px,'#120d1a');
 P(x+px,y+px,w-2*px,h-2*px,'#2a2034');ctx.save();ctx.beginPath();ctx.rect(x+px,y+px,w-2*px,h-2*px);ctx.clip();ctx.globalAlpha=A*.55;ctx.fillStyle=STONE();ctx.fillRect(x,y,w,h);ctx.restore();
 P(x+px*2,y+px,w-4*px,px,'#4a3e5e');P(x+px,y+px*2,px,h-4*px,'#3e3352');P(x+px*2,y+h-2*px,w-4*px,px,'#1a1322');P(x+w-2*px,y+px*2,px,h-4*px,'#1a1322');
 /* gemme de catégorie */
 const gx=x+px*6,gy=y+Math.round(h/2/3)*3-px;P(gx-px,gy-px*2,px*3,px*5,'#120a04');P(gx-px*2,gy-px,px*5,px*3,'#120a04');P(gx,gy-px,px,px*3,col);P(gx-px,gy,px*3,px,col);P(gx,gy-px,px,px,'#ffffff');
 ctx.globalAlpha=A*(.25+.2*Math.sin(t*4));ctx.fillStyle=col;ctx.fillRect(gx-px*2,gy-px*2,px*5,px*5);ctx.globalAlpha=A;
 /* texte */
 ctx.textAlign='center';ctx.font=F(16,600);ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeStyle='#0a0610';const tx=x+w/2+px*3;
 L.forEach((s,i)=>{const ty=y+(L.length>1?20+i*19:20);ctx.strokeText(s,tx,ty);ctx.fillStyle='#efe9f7';ctx.fillText(s,tx,ty)});
 /* messages en attente */
 const n=G.msgs.length-1;if(n>0){const bx=x+w-px*2,by=y-px*2;ctx.font=F(12,700);const s='+'+n,bw=Math.round((ctx.measureText(s).width+12)/3)*3;P(bx-bw/2,by,bw,px*6,'#120a04');P(bx-bw/2+px,by+px,bw-2*px,px*4,'#c98a2b');ctx.fillStyle='#1a0f06';ctx.fillText(s,bx,by+px*4+1)}
 ctx.restore()}
