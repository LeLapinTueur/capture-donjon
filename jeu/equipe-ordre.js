/* Capture Donjon — jeu/equipe-ordre.js */
/* ================= changer l'ordre de l'équipe =================
   Dans la fiche (F), on fait glisser la carte d'une créature sur la place voulue (souris ou doigt), ou Maj + ← / →.
   La créature en jeu reste la même ; les touches 1 à 4 et l'affichage du haut suivent le nouvel ordre. */
function teamMove(i,j){const T=G.team;if(!T||i===j||!T[i]||j<0||j>=T.length)return false;const a=T[G.act],s=T[G.menuSel],fx=G.lavaFx&&T[G.lavaFx.ci];T.splice(j,0,T.splice(i,1)[0]);G.act=T.indexOf(a);if(s)G.menuSel=T.indexOf(s);if(fx)G.lavaFx.ci=T.indexOf(fx);G.pendCard=null;uiSnd('move');saveRun();return true}
const teamDropAt=p=>{let b=-1,d=1e9;G.team.forEach((m,i)=>{const c=MT(i),q=Math.abs(p.x-c.x-c.w/2);if(p.y>c.y-50&&p.y<c.y+c.h+70&&q<d){d=q;b=i}});return b};
function teamGrab(p,i){if(G.team.length>1)G.drag={k:'team',i,x0:p.x,y0:p.y,moved:false}}
{const o=invUp;invUp=function(p){const d=G.drag;if(!d||d.k!=='team')return o(p);G.drag=null;if(!d.moved)return;const j=teamDropAt(p);if(j>=0)teamMove(d.i,j)}}
function teamKey(e){if(!e.shiftKey||(e.code!=='ArrowLeft'&&e.code!=='ArrowRight'))return false;teamMove(G.menuSel,G.menuSel+(e.code==='ArrowLeft'?-1:1));return true}
{const o=ficheTeam;ficheTeam=function(){const d=G.drag&&G.drag.k==='team'&&G.drag.moved?G.drag:null;o();const t=performance.now()/1000;
 /* poignée : six points, pour montrer que la carte se déplace */
 if(G.team.length>1)G.team.forEach((m,i)=>{const c=MT(i),on=inR(mouse,c)||i===G.menuSel;ctx.fillStyle=on?'#ffd36b':'#6a4f34';for(let k=0;k<6;k++)ctx.fillRect(ups(c.x+7)+(k%2)*6,ups(c.y+c.h/2-7)+Math.floor(k/2)*6,3,3)});
 if(!d||!G.team[d.i])return;const c0=MT(d.i),j=teamDropAt(mouse);ctx.fillStyle='rgba(8,5,12,.62)';ctx.fillRect(c0.x,c0.y,c0.w,c0.h);
 if(j>=0){const c=MT(j);ctx.strokeStyle=`rgba(242,193,78,${.65+.35*Math.sin(t*8)})`;ctx.lineWidth=3;ctx.strokeRect(ups(c.x)-1.5,ups(c.y)-1.5,ups(c.w)+3,ups(c.h)+3)}
}}
/* la carte tenue passe par-dessus toute la fiche */
{const o=drawMenu;drawMenu=function(){o();const d=G.drag;if(!d||d.k!=='team'||!d.moved||!G.team[d.i]||G.menuTab==='inv')return;const j=teamDropAt(mouse),m=G.team[d.i],x=mouse.x,y=mouse.y;ctx.save();ctx.globalAlpha=.95;ctx.fillStyle='#120d18';ctx.fillRect(ups(x-60),ups(y-36),120,66);ctx.fillStyle='#8a5a2a';ctx.fillRect(ups(x-57),ups(y-33),114,60);ctx.fillStyle='#3a2616';ctx.fillRect(ups(x-54),ups(y-30),108,54);drawMon(ctx,sp(m.id),x,y+8,1.1,{still:true,sh:m.shiny,noAura:true});if(j>=0){ctx.font=F(13,700);ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#120d18';ctx.strokeText(`Place ${j+1}`,x,y+46);ctx.fillStyle='#f2c14e';ctx.fillText(`Place ${j+1}`,x,y+46)}ctx.restore()}}
