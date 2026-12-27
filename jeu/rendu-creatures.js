/* Capture Donjon — jeu/rendu-creatures.js */
/* ================= images importées (PNG, JPEG, WebP, GIF animé) ================= */
function lzw(minSize,data,npix){const out=new Uint8Array(npix),clear=1<<minSize,eoi=clear+1,pre=new Int32Array(4096),suf=new Uint8Array(4096),stack=new Uint8Array(4097);
 for(let i=0;i<clear;i++){pre[i]=-1;suf[i]=i}let size=minSize+1,mask=(1<<size)-1,next=eoi+1,old=-1,bits=0,cur=0,dp=0,op=0,first=0;
 while(op<npix){while(bits<size){if(dp>=data.length)return out;cur|=data[dp++]<<bits;bits+=8}const code=cur&mask;cur>>>=size;bits-=size;
  if(code===clear){size=minSize+1;mask=(1<<size)-1;next=eoi+1;old=-1;continue}if(code===eoi)break;
  if(old===-1){if(code>=clear)break;out[op++]=suf[code];old=first=code;continue}
  let sp=0,c=code;if(code>=next){stack[sp++]=first;c=old}while(c>=clear&&sp<4096){stack[sp++]=suf[c];c=pre[c]}if(c<0)break;first=c;stack[sp++]=c;
  while(sp>0&&op<npix)out[op++]=stack[--sp];
  if(next<4096){pre[next]=old;suf[next]=first;next++;if(next>mask&&size<12){size++;mask=(1<<size)-1}}old=code}
 return out}
function decodeGif(buf){const b=new Uint8Array(buf);let p=6;const u8=()=>b[p++],u16=()=>{const v=b[p]|b[p+1]<<8;p+=2;return v},ct=n=>{const t=[];for(let i=0;i<n;i++)t.push([u8(),u8(),u8()]);return t};
 const GW=u16(),GH=u16(),f=u8();p+=2;const gct=f&128?ct(1<<((f&7)+1)):null;if(!GW||!GH)throw 0;
 const sc=Math.min(1,160/Math.max(GW,GH)),ow=Math.max(1,Math.round(GW*sc)),oh=Math.max(1,Math.round(GH*sc));
 const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const g=cv.getContext('2d',{willReadFrequently:true});const frames=[];let gce={d:100,t:-1,disp:0};
 const skip=()=>{let n;while(p<b.length&&(n=u8()))p+=n};
 while(p<b.length&&frames.length<150){const c=u8();if(c===0x3b)break;
  if(c===0x21){const lab=u8();if(lab===0xf9){u8();const pk=u8(),d=u16(),ti=u8();u8();gce={d:d<2?100:d*10,t:pk&1?ti:-1,disp:pk>>2&7}}else skip()}
  else if(c===0x2c){const x=u16(),y=u16(),w=u16(),h=u16(),pk=u8(),lct=pk&128?ct(1<<((pk&7)+1)):null,inter=pk&64,mcs=u8(),data=[];let n;while(p<b.length&&(n=u8())){for(let i=0;i<n;i++)data.push(b[p++])}
   if(!w||!h)continue;const idx=lzw(mcs,data,w*h),tab=lct||gct||[];const prev=gce.disp===3?g.getImageData(0,0,GW,GH):null;
   const rows=[];if(inter){for(const[s0,st]of[[0,8],[4,8],[2,4],[1,2]])for(let r=s0;r<h;r+=st)rows.push(r)}else for(let r=0;r<h;r++)rows.push(r);
   const im=g.getImageData(x,y,w,h),dd=im.data;
   for(let i=0;i<rows.length;i++){const ry=rows[i];for(let xx=0;xx<w;xx++){const k=idx[i*w+xx];if(k===gce.t||!tab[k])continue;const o=(ry*w+xx)*4;dd[o]=tab[k][0];dd[o+1]=tab[k][1];dd[o+2]=tab[k][2];dd[o+3]=255}}
   g.putImageData(im,x,y);const fc=document.createElement('canvas');fc.width=ow;fc.height=oh;fc.getContext('2d').drawImage(cv,0,0,ow,oh);frames.push({c:fc,d:gce.d});
   if(gce.disp===2)g.clearRect(x,y,w,h);else if(prev)g.putImageData(prev,0,0);gce={d:100,t:-1,disp:0}}
  else break}
 return{w:ow,h:oh,frames,total:frames.reduce((a,f)=>a+f.d,0)}}
function fromSource(src,w0,h0){const s=Math.min(1,160/Math.max(w0,h0)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w0*s));c.height=Math.max(1,Math.round(h0*s));c.getContext('2d').drawImage(src,0,0,c.width,c.height);return{w:c.width,h:c.height,frames:[{c,d:1e9}],total:1e9}}
async function decodeBytes(buf,type){const h=new Uint8Array(buf,0,Math.min(4,buf.byteLength));if(h[0]===71&&h[1]===73&&h[2]===70){const gf=decodeGif(buf);if(gf.frames.length)return gf}const bm=await createImageBitmap(new Blob([buf],{type:type||'image/png'}));return fromSource(bm,bm.width,bm.height)}
function b64bytes(u){const s=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}
const imgCache=new Map();
const imgSrc=d=>d.img?(d.img.local||(d.img.a?'/_blob/'+d.img.a:d.img.u)):null;
function loadImg(src){let e=imgCache.get(src);if(e)return e;e={st:'load'};imgCache.set(src,e);
 (async()=>{let buf;if(src.startsWith('data:'))buf=b64bytes(src);else{const r=await fetch(src);if(!r.ok)throw 0;buf=await r.arrayBuffer()}Object.assign(e,await decodeBytes(buf),{st:'ok'})})()
 .catch(async()=>{try{const im=new Image();im.src=src;await im.decode();Object.assign(e,fromSource(im,im.naturalWidth,im.naturalHeight),{st:'ok'})}catch(x){e.st='err'}})
 .finally(()=>{if(typeof updateCard==='function')for(const d of DEX)if(imgSrc(d)===src)updateCard(d.id)});return e}
function imgFrame(e,t){if(e.frames.length===1)return e.frames[0].c;let m=(t*1000)%e.total;for(const f of e.frames){if(m<f.d)return f.c;m-=f.d}return e.frames[0].c}

/* ================= rendu d'une créature ================= */
function drawMon(g,d,x,y,s,o={}){
 const L=o.sh&&d.look?shinyLook(d):d.look,t=o.still?0:performance.now()/1000,z=L.size||1;
 g.save();g.translate(x,y);g.scale(s,s);
 if(!o.noShadow){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,16,14*z,5,0,0,7);g.fill()}
 if(isMythe(d)&&!isFus(d)&&d.id!==158&&!o.ko&&!o.noAura&&typeof legendAura==='function')legendAura(g,z,o.corrupt,d.tier==='fabuleux');
 const pxA=d.skin==='pixel'&&d.pix&&hasAnim(d);if(!pxA)g.translate(0,o.still?0:Math.sin(t*6+x*.01)*1.5);
 if(d.skin==='image'&&d.img){const e=loadImg(imgSrc(d));if(e.st==='ok'){const fr0=imgFrame(e,o.still?0:performance.now()/1000),fr=o.sh?shinyCv(fr0,d):fr0,k=Math.min(46/e.w,46/e.h)*z,w=e.w*k,h=e.h*k;g.imageSmoothingEnabled=Math.max(e.w,e.h)>64;g.drawImage(fr,-w/2,15-h,w,h);if(o.flash){g.globalCompositeOperation='lighter';g.globalAlpha*=.6;g.drawImage(fr,-w/2,15-h,w,h)}g.restore();return}}
 if(d.skin==='pixel'&&d.pix){g.imageSmoothingEnabled=false;if(o.ko&&pxA){koDraw(g,d,o,z);g.restore();return}let SPR;let big=false;if(pxA){const tt=performance.now()/1000,an=animPick(o,x,y,tt),st=pxState(o,an,tt,x);SPR=pxFrame(d,an.dir,st.kind,st.k,o.corrupt);big=true;if(an.flip)g.scale(-1,1);if(st.shake)g.translate(st.shake*1.25*z,0)}else if(hasAnim(d)){const an=animPick(o,x,y,performance.now()/1000);SPR=animSprite(d,an.dir,an.i,o.corrupt);if(an.flip)g.scale(-1,1)}else{SPR=o.corrupt?spriteC(d):sprite(d);if(o.lx<-.2)g.scale(-1,1)}if(o.sh)SPR=shinyCv(SPR,d);const ox=big?-25:-20,oy=big?-29:-24,sz=big?50:40;g.drawImage(SPR,ox*z,oy*z,sz*z,sz*z);if(o.flash){g.globalCompositeOperation='lighter';g.globalAlpha*=.6;g.drawImage(SPR,ox*z,oy*z,sz*z,sz*z)}g.restore();return}
 g.translate(0,16-16*z);g.scale(z,z);
 const c1=L.c1,c2=L.c2,dk=shade(c1,-.45),lt=shade(c1,.45);g.lineWidth=2.5;g.strokeStyle=dk;g.lineJoin='round';g.lineCap='round';
 if(L.wings==='ailes'){const f=1+Math.sin(t*14)*.25;for(const sd of[-1,1]){g.save();g.translate(sd*13,-4);g.rotate(sd*.5);g.scale(1,f);g.fillStyle=shade(c2,.25);g.beginPath();g.ellipse(sd*8,0,11,6,0,0,7);g.fill();g.stroke();g.restore()}}
 if(L.tail==='eclair'){g.strokeStyle=c2;g.lineWidth=4;g.beginPath();g.moveTo(12,6);g.lineTo(22,0);g.lineTo(17,-3);g.lineTo(27,-12);g.stroke()}
 else if(L.tail==='boule'){g.beginPath();g.moveTo(12,6);g.lineTo(20,10);g.stroke();g.fillStyle=c2;g.beginPath();g.arc(22,10,5,0,7);g.fill();g.stroke()}
 else if(L.tail==='nageoire'){g.fillStyle=c2;g.beginPath();g.moveTo(12,2);g.lineTo(26,-8);g.lineTo(24,10);g.closePath();g.fill();g.stroke()}
 else if(L.tail==='spirale'){g.strokeStyle=c2;g.lineWidth=4;g.beginPath();g.arc(19,8,6,Math.PI,Math.PI*2.6);g.stroke()}
 g.strokeStyle=dk;g.lineWidth=2.5;
 for(const sd of[-1,1]){
  if(L.ears==='pointues'){g.fillStyle=c1;g.beginPath();g.moveTo(sd*4,-12);g.lineTo(sd*15,-27);g.lineTo(sd*13,-8);g.closePath();g.fill();g.stroke();g.fillStyle=c2;g.beginPath();g.moveTo(sd*12.6,-22);g.lineTo(sd*15,-27);g.lineTo(sd*14.4,-20);g.fill()}
  else if(L.ears==='rondes'){g.fillStyle=c1;g.beginPath();g.arc(sd*10,-12,6,0,7);g.fill();g.stroke();g.fillStyle=c2;g.beginPath();g.arc(sd*10,-12,3,0,7);g.fill()}
  else if(L.ears==='lapin'){g.fillStyle=c1;g.beginPath();g.ellipse(sd*6,-24,4.5,11,sd*.15,0,7);g.fill();g.stroke();g.fillStyle=c2;g.beginPath();g.ellipse(sd*6,-24,2,7,sd*.15,0,7);g.fill()}}
 if(L.top==='flamme'){[[-7,9],[0,15],[7,9]].forEach(([ox,h],i)=>{const f=Math.sin(t*12+i*2)*2;g.fillStyle=c2;g.beginPath();g.moveTo(ox-6,-9);g.quadraticCurveTo(ox-3,-14-h/2,ox,-12-h-f);g.quadraticCurveTo(ox+3,-14-h/2,ox+6,-9);g.fill();g.fillStyle=shade(c2,.55);g.beginPath();g.moveTo(ox-3,-10);g.lineTo(ox,-12-h*.6-f);g.lineTo(ox+3,-10);g.fill()})}
 else if(L.top==='feuille'){g.strokeStyle=shade(c2,-.3);g.beginPath();g.moveTo(0,-14);g.lineTo(2,-21);g.stroke();g.fillStyle=c2;g.beginPath();g.ellipse(9,-23,9,4.5,-.5,0,7);g.fill();g.strokeStyle=dk}
 else if(L.top==='corne'){g.fillStyle='#f3ead2';g.strokeStyle='#8a7a5a';g.beginPath();g.moveTo(-4,-12);g.lineTo(0,-28);g.lineTo(4,-12);g.closePath();g.fill();g.stroke();g.strokeStyle=dk}
 else if(L.top==='antenne'){for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*4,-13);g.lineTo(sd*9,-27);g.stroke();g.fillStyle=c2;g.beginPath();g.arc(sd*9,-28,3.5,0,7);g.fill()}}
 else if(L.top==='crete'){g.fillStyle=c2;g.strokeStyle=shade(c2,-.4);for(const[a,b]of[[-6,-14],[0,-16],[6,-14]]){g.beginPath();g.arc(a,b,5,0,7);g.fill();g.stroke()}g.strokeStyle=dk}
 const body=()=>{g.beginPath();
  if(L.body==='goutte'){g.moveTo(0,-24);g.bezierCurveTo(9,-12,16,-3,16,4);g.bezierCurveTo(16,15,-16,15,-16,4);g.bezierCurveTo(-16,-3,-9,-12,0,-24)}
  else if(L.body==='fantome'){g.moveTo(-15,13);g.lineTo(-15,-2);g.arc(0,-2,15,Math.PI,0);g.lineTo(15,13);for(let i=0;i<4;i++){const xx=15-(i+1)*7.5;g.lineTo(xx+3.75,9+Math.sin(t*8+i)*2);g.lineTo(xx,13)}}
  else if(L.body==='bloc'){if(g.roundRect)g.roundRect(-15,-14,30,29,8);else g.rect(-15,-14,30,29)}
  else if(L.body==='haricot')g.ellipse(0,2,18,12.5,0,0,Math.PI*2);
  else g.arc(0,0,15,0,Math.PI*2);g.closePath()};
 body();g.fillStyle=c1;g.fill();if(o.corrupt){g.fillStyle='rgba(55,0,75,.32)';g.fill()}
 if(L.motif!=='aucun'){g.save();body();g.clip();
  if(L.motif==='ventre'){g.fillStyle=lt;g.beginPath();g.ellipse(0,8,10,7,0,0,7);g.fill()}
  else if(L.motif==='taches'){g.fillStyle=c2;for(const[a,b,rr]of[[-8,-6,3],[7,-9,2.5],[9,4,3],[-5,8,2.5]]){g.beginPath();g.arc(a,b,rr,0,7);g.fill()}}
  else{g.strokeStyle=c2;g.lineWidth=3;for(const a of[-8,0,8]){g.beginPath();g.moveTo(a-3,-18);g.lineTo(a+1,-7);g.stroke()}}
  g.restore()}
 body();g.strokeStyle=dk;g.lineWidth=2.5;g.stroke();
 g.fillStyle=lt;g.globalAlpha*=.5;g.beginPath();g.ellipse(-6,-6,4.5,3,-.5,0,7);g.fill();g.globalAlpha*=2;
 if(L.top==='couronne'){g.fillStyle='#f2c14e';g.strokeStyle='#9a6400';g.lineWidth=2;g.beginPath();g.moveTo(-10,-12);g.lineTo(-10,-22);g.lineTo(-5,-16);g.lineTo(0,-25);g.lineTo(5,-16);g.lineTo(10,-22);g.lineTo(10,-12);g.closePath();g.fill();g.stroke()}
 const lx=(o.lx||0)*1.6,ly=(o.ly==null?.4:o.ly)*1.6,pc=o.corrupt?'#ff2040':d.type==='spectre'?'#d0213a':'#1b1422';
 if(L.eyes==='cyclope'){g.fillStyle='#fff';g.beginPath();g.arc(0,-2,7,0,7);g.fill();g.fillStyle=pc;g.beginPath();g.arc(lx*1.3,-2+ly*1.3,3.5,0,7);g.fill()}
 else if(L.eyes==='endormis'){g.strokeStyle='#1b1422';g.lineWidth=2;for(const ex of[-5.5,5.5]){g.beginPath();g.arc(ex,-2,3.5,.2,Math.PI-.2);g.stroke()}}
 else{const big=L.eyes==='grands',er=big?5.6:4.2,pr=big?3.2:2.2;for(const ex of[-5.8,5.8]){g.fillStyle='#fff';g.beginPath();g.arc(ex,-1,er,0,7);g.fill();g.fillStyle=pc;g.beginPath();g.arc(ex+lx,-1+ly,pr,0,7);g.fill();if(big){g.fillStyle='#fff';g.beginPath();g.arc(ex+lx-1,-2+ly,1.1,0,7);g.fill()}}}
 if(L.eyes==='mechants'||o.angry){g.strokeStyle='#1b1422';g.lineWidth=2;g.beginPath();g.moveTo(-10,-8);g.lineTo(-3,-5);g.moveTo(10,-8);g.lineTo(3,-5);g.stroke()}
 g.strokeStyle='#1b1422';g.lineWidth=2;
 if(L.mouth==='sourire'){g.beginPath();g.arc(0,4,4,.3,Math.PI-.3);g.stroke()}
 else if(L.mouth==='crocs'){g.beginPath();g.moveTo(-4,6);g.lineTo(4,6);g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(-3,6);g.lineTo(-2,9);g.lineTo(-1,6);g.moveTo(1,6);g.lineTo(2,9);g.lineTo(3,6);g.fill()}
 else if(L.mouth==='o'){g.fillStyle='#1b1422';g.beginPath();g.arc(0,6,2.2,0,7);g.fill()}
 if(o.flash){g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(0,0,18,0,7);g.fill()}
 g.restore()}
