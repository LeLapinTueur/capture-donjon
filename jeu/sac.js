/* Capture Donjon — jeu/sac.js */
/* ================= onglet Sac : inventaire partagé (breloques, CT, vitamines) =================
   Breloque : on la fait glisser sur une créature (ou clic puis clic sur la créature).
   CT et vitamine : on la sélectionne puis on choisit la créature (clic, glisser, ou Entrée). */
const INV_Y0=64,INV_CH=150,INV_CELL=52,INV_GAP=6;
function invCards(){const n=G.team.length||1,gap=14,w=Math.min(420,(W-80-(n-1)*gap)/n),x0=SCX-(n*w+(n-1)*gap)/2;return G.team.map((m,i)=>({x:x0+i*(w+gap),y:INV_Y0,w,h:INV_CH,i}))}
const invHeld=c=>({x:c.x+c.w-62,y:c.y+28,w:48,h:48});
const invPend=(c,k)=>({x:c.x+14+k*((c.w-34)/2+6),y:c.y+c.h-40,w:(c.w-34)/2,h:30});
const INV_BAG={x:40,y:226,w:W-80,h:290},INV_INFO={x:40,y:524,w:W-80,h:84};
function invLayout(){const out=[],sec=[],X0=INV_BAG.x+16,FW=INV_BAG.w-32;let y=INV_BAG.y+14;
 const add=(k,lab,list,empty,x0,w,yy)=>{const per=Math.max(1,Math.floor((w+INV_GAP)/(INV_CELL+INV_GAP)));sec.push({k,lab,y:yy,x:x0,n:list.length,empty});list.slice(0,per).forEach((id,i)=>out.push({k,i,id,x:x0+i*(INV_CELL+INV_GAP),y:yy+20,w:INV_CELL,h:INV_CELL}))};
 const row=INV_CELL+INV_GAP+28;
 add('bre','Breloques',G.charms||[],'aucune breloque en réserve',X0,FW,y);y+=row;
 add('ct','CT',G.cts||[],'aucune CT · les salles au trésor ★ en cachent',X0,FW,y);y+=row;
 const wv=Math.round(FW*.62);add('vit','Vitamines',G.vits||[],'aucune vitamine',X0,wv,y);add('candy','Super Bonbons',Array(G.candies||0).fill('candy'),'aucun · très rare',X0+wv+16,FW-wv-16,y);
 return{cells:out,sec}}
function invItem(k,i){return k==='candy'?(i<(G.candies||0)?'candy':null):k==='bre'?(G.charms||[])[i]:k==='ct'?(G.cts||[])[i]:k==='vit'?(G.vits||[])[i]:null}
function invInfo(s){if(!s)return null;if(s.k==='held'){const m=G.team[s.mi],B=m&&m.held&&BRE[m.held];return B?{n:B[0],d:B[1],c:B[3],how:`Tenue par ${sp(m.id).name} · glisse-la sur une autre créature pour l'échanger, ou dans le sac pour la retirer`}:null}
 const id=invItem(s.k,s.i);if(id==null)return null;
 if(s.k==='bre'){const B=BRE[id];return{n:B[0],d:B[1],c:B[3],how:'Glisse-la sur une créature pour l\'équiper (une par créature, l\'ancienne revient dans le sac)'}}
 if(s.k==='ct'){const A=cardGet(id);return{n:'CT · '+A.n,d:A.desc,c:TD[A.ty].c,tag:`${TD[A.ty].n} · ${A.tir?'tir modifié':A.pas?'passif':'capacité'}`,how:'Usage unique · choisis la créature qui l\'apprend · hors de son type : −25 % de puissance, recharge +40 %'}}
 if(s.k==='candy')return{n:'Super Bonbon',d:'+1 niveau à la créature de ton choix. Une créature K.O. gagne le niveau mais ne se relève pas.',c:'#ffd6f5',how:'Choisis la créature qui le mange'};
 if(s.k==='vit'){const kn=(G.vitKnown||[]).includes(id);return{n:vitName(id),d:kn?VIT[id].d:'Effet inconnu : +1 ou −1 sur une statistique… à tes risques',c:'#ffd6f5',how:'Choisis la créature qui l\'avale (l\'effet est permanent)'}}
 return null}
const invOk=(s,m)=>{if(!s||!m)return false;if(s.k==='candy')return m.lvl<50;if(s.k==='ct'){const id=invItem('ct',s.i);return id&&!m.ab.includes(id)&&!m.pas.includes(id)}return true};
function invApply(s,mi){const m=G.team[mi];if(!s||!m)return;G.menuSel=mi;
 if(s.k==='bre'){const k=invItem('bre',s.i);if(k)equipCharm(m,k)}
 else if(s.k==='held'){const src=G.team[s.mi];if(!src||!src.held||s.mi===mi)return;const k=src.held;src.held=m.held||null;m.held=k;pickSnd('buy');msg(`${sp(m.id).name} prend ${BRE[k][0]}${src.held?` · ${sp(src.id).name} récupère ${BRE[src.held][0]}`:''}`)}
 else if(s.k==='ct'){teachCT(s.i);if(G.pendCT!=null)G.pendCTm=mi}
 else if(s.k==='vit')takeVit(s.i,m);
 else if(s.k==='candy')useCandy(m);
 G.invSel=null;saveRun()}
function invHit(p){const L=invLayout();for(const c of L.cells)if(inR(p,c))return{k:c.k,i:c.i};const cs=invCards();for(const c of cs){const m=G.team[c.i];if(m.held&&inR(p,invHeld(c)))return{k:'held',mi:c.i}}return null}
function invCardAt(p){const c=invCards().find(c=>inR(p,c));return c?c.i:-1}
function invDown(p){if(G.pendCT!=null){const cs=invCards(),c=cs[G.pendCTm!=null?G.pendCTm:G.menuSel];if(c)for(let k=0;k<2;k++)if(inR(p,invPend(c,k))){placeCT(k);G.pendCTm=null;return}G.pendCT=null;G.pendCTm=null}
 const h=invHit(p);if(h){G.drag={...h,x0:p.x,y0:p.y,moved:false};return}
 const mi=invCardAt(p);if(mi>=0){if(G.invSel)invApply(G.invSel,mi);else G.menuSel=mi;return}G.invSel=null}
function invMove(p){const d=G.drag;if(d&&!d.moved&&Math.hypot(p.x-d.x0,p.y-d.y0)>6)d.moved=true}
function invUp(p){const d=G.drag;G.drag=null;if(!d)return;const s={k:d.k,i:d.i,mi:d.mi};
 if(d.moved){const mi=invCardAt(p);if(mi>=0)invApply(s,mi);else if(d.k==='held'&&inR(p,INV_BAG)){unequipCharm(G.team[d.mi]);saveRun()}return}
 const same=G.invSel&&G.invSel.k===s.k&&G.invSel.i===s.i&&G.invSel.mi===s.mi;G.invSel=same?null:s}
function invKey(code){if(code==='Enter'||code==='NumpadEnter'||code==='Space'){if(G.invSel)invApply(G.invSel,G.menuSel);return true}
 if(G.pendCT!=null&&(code==='KeyQ'||code==='KeyE')){placeCT(code==='KeyQ'?0:1);G.pendCTm=null;return true}return false}
function invIcon(k,id,x,y,s){if(k==='bre'||k==='held')drawCharm(id,x,y,1.25*s);else if(k==='ct')drawCT(id,x,y,1.35*s);else if(k==='vit')drawVit(x,y,1.9*s,id);else if(k==='candy')drawCandy(x,y,1.3*s)}
function drawInv(){const t=performance.now()/1000,sel=G.invSel,drag=G.drag&&G.drag.moved?G.drag:null,act2=drag||sel,pulse=.5+.5*Math.sin(t*6);
 // créatures : cibles
 for(const c of invCards()){const m=G.team[c.i],d=sp(m.id),tc=TD[d.type].c,cur=c.i===G.menuSel,hv=inR(mouse,c),ok=act2&&act2.k!=='held'?invOk(act2,m):act2&&act2.k==='held'&&act2.mi!==c.i;
  drawPlate(c.x,c.y,c.w,c.h,cur&&!act2,false,t,12,400+c.i*37);{ctx.save();roughPath(c.x,c.y,c.w,c.h,8,400+c.i*37);ctx.clip();const gl=ctx.createRadialGradient(c.x+46,c.y+58,4,c.x+46,c.y+58,110);gl.addColorStop(0,tc+(hv&&act2&&ok?'66':'3a'));gl.addColorStop(1,tc+'00');ctx.fillStyle=gl;ctx.fillRect(c.x,c.y,c.w,c.h);ctx.restore()}
  if(act2){ctx.strokeStyle=ok?`rgba(242,193,78,${.45+.5*pulse})`:'rgba(0,0,0,.4)';ctx.lineWidth=ok?2.5:1.5;rr(c.x+2,c.y+2,c.w-4,c.h-4,10);ctx.stroke()}
  ctx.globalAlpha=m.ko?.4:1;drawMon(ctx,d,c.x+46,c.y+64,1.35,{still:!cur,dir:'front',sh:m.shiny});ctx.globalAlpha=1;
  ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(16,700);let nm=(m.shiny?'✦ ':'')+d.name;while(ctx.measureText(nm).width>c.w-170&&nm.length>3)nm=nm.slice(0,-2)+'…';ctx.fillText(nm,c.x+86,c.y+28);
  ctx.fillStyle='#b3a6c6';ctx.font=F(12,600);ctx.fillText(`Nv ${m.lvl}${m.ko?' · K.O.':c.i===G.act?' · jouée':''}`,c.x+86,c.y+46);mBar(c.x+86,c.y+54,Math.max(40,c.w-170),7,m.hp/m.max,'#ff4d6a','#ff8a9a');
  // breloque tenue
  {const hb=invHeld(c),dr=G.drag&&G.drag.moved&&G.drag.k==='held'&&G.drag.mi===c.i;{const rg=ctx.createLinearGradient(0,hb.y-3,0,hb.y+51);rg.addColorStop(0,'#d8a650');rg.addColorStop(1,'#4a3414');ctx.fillStyle=rg;ctx.beginPath();ctx.arc(hb.x+24,hb.y+24,26.5,0,7);ctx.fill()}ctx.fillStyle='#120d1a';ctx.beginPath();ctx.arc(hb.x+24,hb.y+24,24,0,7);ctx.fill();ctx.strokeStyle=m.held?BRE[m.held][3]:'#4a3d60';ctx.lineWidth=1.5;if(!m.held)ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(hb.x+24,hb.y+24,24,0,7);ctx.stroke();ctx.setLineDash([]);
   if(m.held&&!dr)drawCharm(m.held,hb.x+24,hb.y+24,1.3);else if(!m.held){ctx.fillStyle='#5a4d70';ctx.font=F(9,700);ctx.textAlign='center';ctx.fillText('BRELOQUE',hb.x+24,hb.y+28)}
   if(sel&&sel.k==='held'&&sel.mi===c.i){ctx.strokeStyle='#f2c14e';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(hb.x+24,hb.y+24,27,0,7);ctx.stroke()}}
  // capacités, ou choix A / E quand une CT doit en remplacer une
  const pend=G.pendCT!=null&&(G.pendCTm!=null?G.pendCTm:G.menuSel)===c.i;
  if(pend){ctx.fillStyle='#f2c14e';ctx.font=F(11,700);ctx.textAlign='left';ctx.fillText('Remplacer laquelle ? (A / E, Échap : annuler)',c.x+14,c.y+100);for(let k=0;k<2;k++){const b=invPend(c,k),A=m.ab[k]&&abGet(m.ab[k]),hv2=inR(mouse,b);ctx.fillStyle=hv2?'#4a3560':'#2c2140';rr(b.x,b.y,b.w,b.h,7);ctx.fill();ctx.strokeStyle=pulse>.5?'#f2c14e':'#8a6a2a';ctx.lineWidth=1.5;rr(b.x,b.y,b.w,b.h,7);ctx.stroke();ctx.fillStyle='#fff';ctx.font=F(12,700);let s=`${k?'E':'A'} · ${A?A.n:'—'}`;while(ctx.measureText(s).width>b.w-12&&s.length>4)s=s.slice(0,-2)+'…';ctx.textAlign='center';ctx.fillText(s,b.x+b.w/2,b.y+20)}}
  else{ctx.font=F(12,600);ctx.textAlign='left';for(let k=0;k<2;k++){const A=m.ab[k]&&abGet(m.ab[k]);abMedal(A,c.x+24,c.y+108+k*21,8.5,null);ctx.textAlign='left';ctx.font=F(12,700);ctx.fillStyle='#9be7ff';ctx.fillText(k?'E':'A',c.x+38,c.y+112+k*21);ctx.font=F(12,600);ctx.fillStyle=A?'#e8dff5':'#5a4d70';let s=A?A.n:'libre';while(ctx.measureText(s).width>c.w-66&&s.length>3)s=s.slice(0,-2)+'…';ctx.fillText(s,c.x+52,c.y+112+k*21)}
   if(act2&&!ok&&act2.k==='ct'){ctx.fillStyle='#ff9f68';ctx.font=F(11,700);ctx.textAlign='right';ctx.fillText('déjà connue',c.x+c.w-14,c.y+c.h-12)}}}
 // sac
 mPanel(INV_BAG.x,INV_BAG.y,INV_BAG.w,INV_BAG.h,null,'#9be7ff');const L=invLayout();
 for(const s of L.sec){ctx.textAlign='left';ctx.font=F(12,700);const lab=`${s.lab.toUpperCase()} · ${s.n}`,lw2=ctx.measureText(lab).width;ctx.fillStyle='#1a0f06';ctx.fillText(lab,s.x+1,s.y+13);ctx.fillStyle=s.k==='candy'?'#ffd6f5':'#f2d08a';ctx.fillText(lab,s.x,s.y+12);ctx.strokeStyle='rgba(201,138,43,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(s.x+lw2+8,s.y+8);ctx.lineTo(s.x+lw2+60,s.y+8);ctx.stroke();if(!s.n){ctx.fillStyle='#5a4d70';ctx.font=F(12);ctx.fillText(s.empty,s.x,s.y+20+INV_CELL/2+4)}}
 let hov=null;for(const c of L.cells){const isSel=sel&&sel.k===c.k&&sel.i===c.i,hv=inR(mouse,c),dr=drag&&drag.k===c.k&&drag.i===c.i;if(hv)hov={k:c.k,i:c.i};
  {ctx.fillStyle='rgba(0,0,0,.55)';rr(c.x,c.y+2,c.w,c.h,10);ctx.fill();const g=ctx.createLinearGradient(0,c.y,0,c.y+c.h);g.addColorStop(0,isSel?'#3a2a4e':hv?'#241b33':'#0c0912');g.addColorStop(1,isSel?'#241a34':'#16111f');ctx.fillStyle=g;rr(c.x,c.y,c.w,c.h,10);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2;rr(c.x+1.5,c.y+1.5,c.w-3,c.h-3,9);ctx.stroke();ctx.strokeStyle=isSel?'#f2c14e':hv?'#9be7ff':'rgba(138,106,66,.7)';ctx.lineWidth=isSel?2.4:1.2;rr(c.x,c.y,c.w,c.h,10);ctx.stroke();if(isSel){const pg=ctx.createRadialGradient(c.x+c.w/2,c.y+c.h/2,4,c.x+c.w/2,c.y+c.h/2,c.w*.7);pg.addColorStop(0,'rgba(242,193,78,.25)');pg.addColorStop(1,'rgba(242,193,78,0)');ctx.fillStyle=pg;rr(c.x,c.y,c.w,c.h,10);ctx.fill()}}
  ctx.globalAlpha=dr?.3:1;invIcon(c.k,c.id,c.x+c.w/2,c.y+c.h/2,1);ctx.globalAlpha=1}
 if(!hov)for(const c of invCards()){const m=G.team[c.i];if(m.held&&inR(mouse,invHeld(c)))hov={k:'held',mi:c.i}}
 // détail
 {const b=INV_INFO,info=invInfo(hov||sel);mPanel(b.x,b.y,b.w,b.h,null,info&&info.c&&info.c.length===7?info.c:'#8a7da0');ctx.textAlign='left';
  if(info){ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(info.n,b.x+18,b.y+24);if(info.tag){const w=ctx.measureText(info.n).width;ctx.fillStyle=info.c;ctx.font=F(12,700);ctx.fillText(info.tag,b.x+28+w,b.y+24)}
   ctx.fillStyle='#d8cde8';ctx.font=F(13);let d=info.d;while(ctx.measureText(d).width>b.w-36&&d.length>4)d=d.slice(0,-2)+'…';ctx.fillText(d,b.x+18,b.y+46);
   ctx.fillStyle=sel&&!hov?'#f2c14e':'#8a7da0';ctx.font=F(12,600);ctx.fillText(sel&&(!hov||(hov.k===sel.k&&hov.i===sel.i&&hov.mi===sel.mi))?`Sélectionnée · clique sur une créature (ou Entrée pour ${sp(G.team[G.menuSel].id).name}) · Échap : annuler`:info.how,b.x+18,b.y+68)}
  else{ctx.fillStyle='#8a7da0';ctx.font=F(13);ctx.fillText('Survole un objet pour voir son effet. Glisse une breloque sur une créature ; pour une CT ou une vitamine, clique-la puis choisis la créature.',b.x+18,b.y+46)}}
 // objet tenu à la souris
 if(drag){const id=drag.k==='held'?G.team[drag.mi].held:invItem(drag.k,drag.i);if(id!=null){ctx.globalAlpha=.9;invIcon(drag.k,id,mouse.x,mouse.y,1.1);ctx.globalAlpha=1}}}
