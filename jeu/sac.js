/* Capture Donjon — jeu/sac.js */
/* ================= onglet Sac : inventaire partagé (breloques, CT et tirs, vitamines) =================
   Breloque : on la fait glisser sur une créature (ou clic puis clic sur la créature).
   CT et vitamine : on la sélectionne puis on choisit la créature (clic, glisser, ou Entrée). */
const INV_Y0=64,INV_CH=150,INV_CELL=52,INV_GAP=6;
function invCards(){const n=G.team.length||1,gap=14,w=Math.min(420,(W-80-(n-1)*gap)/n),x0=SCX-(n*w+(n-1)*gap)/2;return G.team.map((m,i)=>({x:x0+i*(w+gap),y:INV_Y0,w,h:INV_CH,i}))}
const invHeld=c=>({x:c.x+c.w-62,y:c.y+38,w:48,h:48});
const invPend=(c,k)=>({x:c.x+14+k*((c.w-34)/2+6),y:c.y+c.h-40,w:(c.w-34)/2,h:30});
const INV_BAG={x:40,y:226,w:W-80,h:290},INV_INFO={x:40,y:524,w:W-80,h:84};
/* trois rubriques ; chaque objet sur une ligne avec son nom et son effet ; la liste défile */
const INV_TABS=[['bre','Breloques'],['ct','CT et tirs'],['vit','Vitamines et bonbons']];
const invN=k=>k==='bre'?(G.charms||[]).length:k==='ct'?(G.cts||[]).length:(G.vits||[]).length+(G.candies||0);
const ITB=i=>({x:INV_BAG.x+14+i*286,y:INV_BAG.y+10,w:278,h:30});
const INV_ROW=46,INV_LY=INV_BAG.y+50,INV_LH=INV_BAG.h-58;
/* rangement des breloques par effet */
const INV_CAT=[['Force','#ff9f68'],['Vitesse','#7dff8a'],['Survie','#ff7a9a'],['Capacités','#9be7ff'],['Capture et butin','#f2c14e']];
function charmCat(k){const e=(BRE[k]&&BRE[k][2])||{};if(k==='fiole'||k==='noyau'||e.cap||e.disc||e.magnet||e.xp||e.lure||e.prism||e.seek||e.compass)return 4;if(e.cdr||e.abdmg||k==='joker')return 3;if(e.dmg||e.rate||e.crit||e.ty||e.lowhp||e.rage||e.solo||e.clan||e.rainb)return 0;if(e.hp||e.dodge||e.endure||e.roomShield||e.berry||e.killHeal||e.killHealPc||e.block||e.stub)return 2;return e.spd||e.ss?1:4}
function invRows(tab){tab=tab||G.invTab||'bre';const L=[],add=(k,id,i,o)=>{const q=k!=='bre'&&L.find(x=>x.k===k&&x.id===id);if(q){q.n++;return}L.push({k,id,i,n:1,...o})};
 if(tab==='bre'){(G.charms||[]).forEach((id,i)=>add('bre',id,i,{o:charmCat(id)*100}));L.sort((a,b)=>a.o-b.o||a.i-b.i);for(const x of L){x.t=BRE[x.id][0];x.d=BRE[x.id][1];const c=INV_CAT[charmCat(x.id)];x.tag=c[0];x.tc=c[1]}}
 else if(tab==='ct'){(G.cts||[]).forEach((id,i)=>{const A=cardGet(id);if(A)add('ct',id,i,{t:A.n,d:A.desc,tag:A.tir?'Tir':A.pas?'Passif':'Capacité',tc:TD[A.ty].c,o:A.tir?0:A.pas?2:1})});L.sort((a,b)=>a.o-b.o||a.i-b.i)}
 else{(G.vits||[]).forEach((id,i)=>add('vit',id,i,{t:vitName(id),d:(G.vitKnown||[]).includes(id)?VIT[id].d:'Effet inconnu : +1 ou −1 sur une statistique',tag:'Vitamine',tc:'#ffd6f5'}));for(let i=0;i<(G.candies||0);i++)add('candy','candy',i,{t:'Super Bonbon',d:'+1 niveau à la créature de ton choix',tag:'Bonbon',tc:'#ffd6f5'})}
 return L}
const invMax=()=>Math.max(0,Math.ceil(invRows().length/2)*INV_ROW-INV_LH);
function invScroll(d){G.invS=clamp((G.invS||0)+d,0,invMax())}
function invSetTab(k){G.invTab=k;G.invS=0;G.invSel=null;try{uiSnd('tab')}catch(_){}}
/* lignes visibles ; tab : rubrique voulue (celle affichée par défaut) */
function invLayout(tab){const all=invRows(tab),S=tab&&tab!==(G.invTab||'bre')?0:clamp(G.invS||0,0,invMax()),w=(INV_BAG.w-48)/2;
 return{rows:all,cells:all.map((x,j)=>({...x,x:INV_BAG.x+14+(j%2)*(w+8),y:INV_LY+Math.floor(j/2)*INV_ROW-S,w,h:INV_ROW-5})).filter(c=>c.y+c.h>INV_LY+2&&c.y<INV_LY+INV_LH-2)}}
document.getElementById('game').addEventListener('wheel',e=>{if(G&&G.mode==='menu'&&G.menuTab==='inv'){e.preventDefault();invScroll(Math.sign(e.deltaY)*INV_ROW)}},{passive:false});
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
function invHit(p){const L=invLayout();if(p.y>=INV_LY&&p.y<=INV_LY+INV_LH)for(const c of L.cells)if(inR(p,c))return{k:c.k,i:c.i};const cs=invCards();for(const c of cs){const m=G.team[c.i];if(m.held&&inR(p,invHeld(c)))return{k:'held',mi:c.i}}return null}
function invCardAt(p){const c=invCards().find(c=>inR(p,c));return c?c.i:-1}
function invDown(p){if(G.pendCT!=null){const cs=invCards(),c=cs[G.pendCTm!=null?G.pendCTm:G.menuSel];if(c)for(let k=0;k<2;k++)if(inR(p,invPend(c,k))){placeCT(k);G.pendCTm=null;return}G.pendCT=null;G.pendCTm=null}
 for(let i=0;i<3;i++)if(inR(p,ITB(i))){invSetTab(INV_TABS[i][0]);return}
 const h=invHit(p);if(h){G.drag={...h,x0:p.x,y0:p.y,moved:false};return}
 const mi=invCardAt(p);if(mi>=0){if(G.invSel)invApply(G.invSel,mi);else G.menuSel=mi;return}G.invSel=null}
function invMove(p){const d=G.drag;if(d&&!d.moved&&Math.hypot(p.x-d.x0,p.y-d.y0)>6)d.moved=true}
function invUp(p){const d=G.drag;G.drag=null;if(!d)return;const s={k:d.k,i:d.i,mi:d.mi};
 if(d.moved){const mi=invCardAt(p);if(mi>=0)invApply(s,mi);else if(d.k==='held'&&inR(p,INV_BAG)){unequipCharm(G.team[d.mi]);saveRun()}return}
 const same=G.invSel&&G.invSel.k===s.k&&G.invSel.i===s.i&&G.invSel.mi===s.mi;G.invSel=same?null:s}
function invKey(code){const m1=code.match(/^(?:Digit|Numpad)([123])$/);if(m1){invSetTab(INV_TABS[+m1[1]-1][0]);return true}
 if(code==='ArrowDown'||code==='ArrowUp'){const L=invRows();if(!L.length)return true;let j=G.invSel?L.findIndex(x=>x.k===G.invSel.k&&x.i===G.invSel.i):-1;j=j<0?0:clamp(j+(code==='ArrowDown'?1:-1),0,L.length-1);G.invSel={k:L[j].k,i:L[j].i};const y=Math.floor(j/2)*INV_ROW;G.invS=clamp(G.invS||0,Math.max(0,y+INV_ROW-INV_LH),y);uiSnd('move');return true}
 if(code==='Enter'||code==='NumpadEnter'||code==='Space'){if(G.invSel)invApply(G.invSel,G.menuSel);return true}
 if(G.pendCT!=null&&(code==='KeyQ'||code==='KeyE')){placeCT(code==='KeyQ'?0:1);G.pendCTm=null;return true}return false}
function invIcon(k,id,x,y,s){if(k==='bre'||k==='held')drawCharm(id,x,y,1.25*s);else if(k==='ct')drawCT(id,x,y,1.35*s);else if(k==='vit')drawVit(x,y,1.9*s,id);else if(k==='candy')drawCandy(x,y,1.3*s)}
function drawInv(){const t=performance.now()/1000,sel=G.invSel,drag=G.drag&&G.drag.moved?G.drag:null,act2=drag||sel,pulse=.5+.5*Math.sin(t*6);
 // créatures : cibles
 for(const c of invCards()){const m=G.team[c.i],d=sp(m.id),tc=TD[d.type].c,cur=c.i===G.menuSel,hv=inR(mouse,c),ok=act2&&act2.k!=='held'?invOk(act2,m):act2&&act2.k==='held'&&act2.mi!==c.i;
  drawPlate(c.x,c.y,c.w,c.h,cur&&!act2,false,t,12,400+c.i*37);{ctx.save();roughPath(c.x,c.y,c.w,c.h,8,400+c.i*37);ctx.clip();const gl=ctx.createRadialGradient(c.x+46,c.y+58,4,c.x+46,c.y+58,110);gl.addColorStop(0,tc+(hv&&act2&&ok?'66':'3a'));gl.addColorStop(1,tc+'00');ctx.fillStyle=gl;ctx.fillRect(c.x,c.y,c.w,c.h);ctx.restore()}
  if(act2){ctx.strokeStyle=ok?`rgba(242,193,78,${.45+.5*pulse})`:'rgba(0,0,0,.4)';ctx.lineWidth=ok?2.5:1.5;rr(c.x+2,c.y+2,c.w-4,c.h-4,10);ctx.stroke()}
  ctx.globalAlpha=m.ko?.4:1;drawMon(ctx,d,c.x+44,c.y+72,1.2,{still:!cur,dir:'front',sh:m.shiny});ctx.globalAlpha=1;
  ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(16,700);let nm=(m.shiny?'✦ ':'')+d.name;let nf=16;while(ctx.measureText(nm).width>c.w-28&&nf>11){nf--;ctx.font=F(nf,700)}ctx.fillText(nm,c.x+14,c.y+23);
  ctx.fillStyle='#b3a6c6';ctx.font=F(12,600);ctx.fillText(`Nv ${m.lvl}${m.ko?' · K.O.':c.i===G.act?' · jouée':''}`,c.x+14,c.y+39);mBar(c.x+82,c.y+62,Math.max(34,c.w-156),7,m.hp/m.max,'#ff4d6a','#ff8a9a');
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
 const tab=G.invTab||'bre';INV_TABS.forEach(([k,n],i)=>{const c=ITB(i),on=k===tab,hv=inR(mouse,c),q=invN(k);woodBtn(c.x,c.y,c.w,c.h,on||hv,false,t,8,740+i*13);ctx.textAlign='center';ctx.font=FF(14);ctx.fillStyle=on?'#ffe9a0':'#ecd9b8';ctx.fillText(`${n}${q?' · '+q:''}`,c.x+c.w/2,c.y+20)});
 if(!L.rows.length){ctx.textAlign='center';ctx.fillStyle='#8a7da0';ctx.font=F(14);ctx.fillText({bre:'Aucune breloque en réserve',ct:'Aucune CT ni aucun tir · les salles au trésor ★ en cachent',vit:'Aucune vitamine, aucun Super Bonbon'}[tab],SCX,INV_LY+INV_LH/2)}
 let hov=null;const inL=mouse.y>=INV_LY&&mouse.y<=INV_LY+INV_LH;ctx.save();ctx.beginPath();ctx.rect(INV_BAG.x+6,INV_LY,INV_BAG.w-12,INV_LH);ctx.clip();
 for(const c of L.cells){const isSel=sel&&sel.k===c.k&&sel.i===c.i,hv=inL&&inR(mouse,c),dr=drag&&drag.k===c.k&&drag.i===c.i;if(hv)hov={k:c.k,i:c.i};
  ctx.fillStyle=isSel?'#3a2a4e':hv?'#2a2039':'#130e1c';rr(c.x,c.y,c.w,c.h,8);ctx.fill();ctx.strokeStyle=isSel?'#f2c14e':hv?'#9be7ff':'rgba(138,106,66,.55)';ctx.lineWidth=isSel?2.4:1.2;rr(c.x+.6,c.y+.6,c.w-1.2,c.h-1.2,8);ctx.stroke();ctx.fillStyle=c.tc;ctx.fillRect(c.x+3,c.y+9,3,c.h-18);
  ctx.globalAlpha=dr?.3:1;invIcon(c.k,c.id,c.x+28,c.y+c.h/2,.95);ctx.textAlign='right';ctx.font=F(11,700);ctx.fillStyle=c.tc;const tw=ctx.measureText(c.tag).width;ctx.fillText(c.tag,c.x+c.w-10,c.y+16);
  ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font=F(14,700);let nm=c.t+(c.n>1?` ×${c.n}`:'');while(ctx.measureText(nm).width>c.w-72-tw&&nm.length>4)nm=nm.slice(0,-2)+'…';ctx.fillText(nm,c.x+52,c.y+17);
  ctx.fillStyle='#c8bcd8';ctx.font=F(12);let d=c.d;while(ctx.measureText(d).width>c.w-62&&d.length>4)d=d.slice(0,-2)+'…';ctx.fillText(d,c.x+52,c.y+33);ctx.globalAlpha=1}
 ctx.restore();
 {const mx=invMax();if(mx>0){const x=INV_BAG.x+INV_BAG.w-14,h=INV_LH*INV_LH/(INV_LH+mx),y=INV_LY+(INV_LH-h)*(clamp(G.invS||0,0,mx)/mx);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x,INV_LY,5,INV_LH);ctx.fillStyle='#c98a2b';ctx.fillRect(x,y,5,h)}}
 if(!hov)for(const c of invCards()){const m=G.team[c.i];if(m.held&&inR(mouse,invHeld(c)))hov={k:'held',mi:c.i}}
 // détail
 {const b=INV_INFO,info=invInfo(hov||sel);mPanel(b.x,b.y,b.w,b.h,null,info&&info.c&&info.c.length===7?info.c:'#8a7da0');ctx.textAlign='left';
  if(info){ctx.fillStyle='#fff';ctx.font=F(16,700);ctx.fillText(info.n,b.x+18,b.y+24);if(info.tag){const w=ctx.measureText(info.n).width;ctx.fillStyle=info.c;ctx.font=F(12,700);ctx.fillText(info.tag,b.x+28+w,b.y+24)}
   ctx.fillStyle='#d8cde8';ctx.font=F(13);let d=info.d;while(ctx.measureText(d).width>b.w-36&&d.length>4)d=d.slice(0,-2)+'…';ctx.fillText(d,b.x+18,b.y+46);
   ctx.fillStyle=sel&&!hov?'#f2c14e':'#8a7da0';ctx.font=F(12,600);ctx.fillText(sel&&(!hov||(hov.k===sel.k&&hov.i===sel.i&&hov.mi===sel.mi))?`Sélectionnée · clique sur une créature (ou Entrée pour ${sp(G.team[G.menuSel].id).name}) · Échap : annuler`:info.how,b.x+18,b.y+68)}
  else{ctx.fillStyle='#8a7da0';ctx.font=F(13);ctx.fillText('Glisse un objet sur une créature, ou clique-le puis choisis la créature. Molette ou ↑ ↓ : parcourir · 1, 2, 3 : rubrique.',b.x+18,b.y+46)}}
 // objet tenu à la souris
 if(drag){const id=drag.k==='held'?G.team[drag.mi].held:invItem(drag.k,drag.i);if(id!=null){ctx.globalAlpha=.9;invIcon(drag.k,id,mouse.x,mouse.y,1.1);ctx.globalAlpha=1}}}
