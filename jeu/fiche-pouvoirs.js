/* Capture Donjon — jeu/fiche-pouvoirs.js */
/* ================= onglet « Pouvoirs » de la fiche (F) =================
   Tout ce que la créature sait faire, avec l'effet écrit en entier : capacités, tirs (ceux de fusion d'abord),
   passifs, breloque et bonus chromatique. Deux colonnes, défilement s'il y en a beaucoup. */
const PVB={x:690,y:458,w:226,h:26},PVR={x:40,y:132,w:W-80,h:478};
const pouvSum=m=>{const t=m.pas.filter(isTir).length,p=m.pas.length-t,k=Object.keys(m.tal||{}).length,g=(G.rel||[]).length;return[t?`${t} tir${t>1?'s':''}`:'',p?`${p} passif${p>1?'s':''}`:'',k?`${k} talent${k>1?'s':''}`:'',g?`${g} objet${g>1?'s':''}`:''].filter(Boolean).join(' · ')};
/* de quoi remplir l'onglet : pouvoirs, talents, objets de boss */
const pouvN=m=>m.pas.length+Object.keys(m.tal||{}).length+(G.rel||[]).length;
/* bouton de la Fiche qui ouvre l'onglet */
function pouvBtn(m){const c=PVB,h=inR(mouse,c);woodBtn(c.x,c.y,c.w,c.h,h,false,performance.now()/1000,8,431);ctx.textAlign='center';{let z=13;const s=`${pouvSum(m)}  ▸`;ctx.font=F(z,700);while(ctx.measureText(s).width>c.w-44&&z>8){z-=.5;ctx.font=F(z,700)}}ctx.fillStyle=h?'#fff6d8':'#f2c14e';ctx.fillText(`${pouvSum(m)}  ▸`,c.x+c.w/2,c.y+18)}
function pouvList(m){const T=m.pas.filter(isTir),S=[];
 S.push({n:'Capacités',c:'#9be7ff',l:[0,1].map(k=>({ab:m.ab[k],key:k?'E':'A'}))});
 T.sort((a,b)=>isFTir(b)-isFTir(a));S.push({n:'Tirs',c:'#ff9f68',l:T.map(id=>({pas:id})),none:'Aucun tir modifié pour l\'instant'});
 S.push({n:'Passifs',c:'#f2c14e',l:m.pas.filter(id=>!isTir(id)).map(id=>({pas:id})),none:'Aucun passif pour l\'instant'});
 S.push({n:'Talents',c:TC2,l:Object.keys(m.tal||{}).map(k=>({tal:'K:'+k,r:m.tal[k]})).sort((a,b)=>talGet(a.tal).team-talGet(b.tal).team),none:'Aucun talent pour l\'instant : ils se choisissent en montant de niveau'});
 const o=[];if(m.held&&BRE[m.held])o.push({charm:m.held});if(m.shiny&&CHROMA[m.chroma])o.push({chroma:m.chroma});S.push({n:'Breloque'+(m.shiny?' et bonus chromatique':''),c:'#c49bff',l:o,none:'Aucune breloque tenue'});if((G.rel||[]).length)S.push({n:'Objets de boss (toute l\'équipe)',c:'#f2c14e',l:G.rel.map(k=>({rel:k}))});return S}
function pouvLines(s,w){const L=[];let c='';for(const x of s.split(' ')){const t=c?c+' '+x:x;if(c&&ctx.measureText(t).width>w){L.push(c);c=x}else c=t}if(c)L.push(c);return L}
/* contenu d'une case : nom, étiquette, sous-titre, effet */
function pouvInfo(e,m){if(e.ab){const A=abGet(e.ab);return{n:A.n,ty:A.ty,s:`${KIND[A.k]} · ${abCdTxt(m,A)}`+(offType(m,A.ty)?(isHealAb(A)?' · hors type':' · hors type −25 %'):''),d:A.desc,A}}
 if(e.pas){const A=pasGet(e.pas),fu=isTir(e.pas)&&isFTir(e.pas);return{n:A.n,ty:A.tir?A.tt:A.ty,s:fu?'Tir de fusion':A.tir?'Tir modifié · cumulable':'Passif · permanent',d:A.desc,A,fu}}
 if(e.tal){const A=talGet(e.tal);return{n:A.n,ty:A.ty,s:`Talent ${A.team?'d\'équipe':'individuel'} · rang ${ROM[e.r]}`,d:['peau','prot'].includes(A.k)&&e.r>1?`${talDesc(e.tal,e.r)} (${e.r} fois)`:talDesc(e.tal,e.r),c:A.c,A}}
 if(e.rel){const E=RELS[e.rel];return{n:E.n,s:'Objet de boss · permanent',d:`${E.u} · ${E.v}`,c:'#f2c14e'}}
 if(e.charm){const B=BRE[e.charm];return{n:B[0],s:'Breloque tenue',d:B[1],c:B[3]}}
 if(e.chroma){const C=CHROMA[e.chroma];return{n:'✦ '+C.n,s:'Créature chromatique',d:C.d,c:'#fff6c8'}}
 return null}
const pouvH=(e,m,w)=>{const I=pouvInfo(e,m);if(!I)return 64;ctx.font=F(13);return Math.max(66,50+pouvLines(I.d,w-76).length*16)};
function pouvCell(e,m,x,y,w,h){const I=pouvInfo(e,m),t=performance.now()/1000;
 ctx.fillStyle=I&&I.fu?'#14302f':'#1a1426';ctx.fillRect(x,y,w,h);ctx.strokeStyle=I&&I.fu?'#7af0e0':'#3a3048';ctx.lineWidth=I&&I.fu?2:1.5;ctx.strokeRect(x+1,y+1,w-2,h-2);
 const mx=x+34,my=y+Math.min(h/2,36);
 if(!I){abMedal(null,mx,my,21,e.key);ctx.textAlign='left';ctx.fillStyle='#6d6380';ctx.font=F(14);ctx.fillText('Emplacement libre',x+66,y+h/2+5);return}
 if(e.ab)abMedal(I.A,mx,my,21,e.key,{glow:true});else if(e.pas){if(I.fu||isTir(e.pas))drawCT(e.pas,mx,my,1.35);else pasMedal(I.A,mx,my,20)}else if(e.tal)talMedal(I.A,mx,my,19);else if(e.rel)relIcon(e.rel,mx,my,3);else if(e.charm)drawCharm(e.charm,mx,my,1.15);else{ctx.fillStyle='#fff6c8';ctx.font=FF(28);ctx.textAlign='center';ctx.fillText('✦',mx,my+10)}
 ctx.textAlign='left';ctx.font=F(15,700);ctx.fillStyle=I.fu?'#7af0e0':I.c||'#fff4d6';ctx.fillText(I.n,x+66,y+21);const nw=ctx.measureText(I.n).width;if(I.ty)badge(x+74+nw,y+20,I.ty,true,11);
 ctx.font=F(11.5,600);ctx.fillStyle='#9a8fb0';ctx.fillText(I.s,x+66,y+37);
 ctx.font=F(13);ctx.fillStyle='#d8cde8';pouvLines(I.d,w-76).forEach((l,i)=>ctx.fillText(l,x+66,y+54+i*16))}
function pouvScroll(d){G.pvS=clamp((G.pvS||0)+d,0,G.pvMax||0)}
function drawPouv(m){const R0=PVR,d=sp(m.id);if(G.pvId!==m){G.pvId=m;G.pvS=0}mPanel(R0.x,R0.y,R0.w,R0.h,null,TD[d.type].c);
 const x0=R0.x+18,gap=12,cw=(R0.w-48-gap)/2,top=R0.y+14,vh=R0.h-28;G.pvS=clamp(G.pvS||0,0,G.pvMax||0);
 ctx.save();ctx.beginPath();ctx.rect(R0.x+4,top,R0.w-8,vh);ctx.clip();let y=top-G.pvS;
 for(const s of pouvList(m)){ctx.textAlign='left';ctx.font=FF(17);ctx.fillStyle='#0b0810';const lab=s.l.length&&s.n!=='Capacités'&&!s.n.startsWith('Breloque')&&!s.n.startsWith('Objets')?`${s.n} · ${s.l.length}`:s.n;ctx.fillText(lab,x0+1,y+18);ctx.fillStyle=s.c;ctx.fillText(lab,x0,y+17);const lw=ctx.measureText(lab).width;ctx.globalAlpha=.4;ctx.fillRect(x0+lw+12,y+11,R0.w-60-lw,3);ctx.globalAlpha=1;y+=28;
  if(!s.l.length){ctx.font=F(13);ctx.fillStyle='#6d6380';ctx.fillText(s.none,x0,y+12);y+=28;continue}
  for(let i=0;i<s.l.length;i+=2){const p=s.l.slice(i,i+2),h=Math.max(...p.map(e=>pouvH(e,m,cw)));p.forEach((e,k)=>{if(y+h>top-4&&y<top+vh+4)pouvCell(e,m,x0+k*(cw+gap),y,cw,h)});y+=h+8}y+=6}
 ctx.restore();const tot=y+G.pvS-top;G.pvMax=Math.max(0,Math.ceil(tot-vh));
 if(G.pvMax>0){const bx=R0.x+R0.w-15,bh=vh-8,th=Math.max(40,bh*vh/tot),ty=top+4+(bh-th)*(G.pvS/G.pvMax);ctx.fillStyle='#0b0810';ctx.fillRect(bx,top+4,6,bh);ctx.fillStyle='#c98a2b';ctx.fillRect(bx,ty,6,th);ctx.fillStyle='#ffe2a0';ctx.fillRect(bx,ty,6,3)}}
document.getElementById('game').addEventListener('wheel',e=>{if(G&&G.mode==='menu'&&G.menuTab==='pouv'){e.preventDefault();pouvScroll(Math.sign(e.deltaY)*70)}},{passive:false});
