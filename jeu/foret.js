/* Capture Donjon — jeu/foret.js */
/* ================= la Forêt de nuit (route 2) =================
   Décor d'une grande salle : sol, arbres, champignons pâles, camp abandonné, lucioles, pénombre tramée.
   Sert à l'arène des boss géants (geant-combat.js) et à la route 2 (route2.js), qui choisit les ouvertures par FORMODE.
   foretMake() dessine tout une fois ; foretDark() recalcule la pénombre 20 fois par seconde, seulement autour de ce qui bouge. */
BIOMES.foret={n:'Forêt de nuit',floor:'#273654',wall:'#0b1220',line:'rgba(160,220,200,.05)',rock:['#38334a','#1a1730','#6a627c'],pit:'rgba(120,90,230,.5)',door:'#a45ce0'};
/* FORMODE : 'geant' (haut fermé de ronces, bas ouvert) ou 'route:' suivi des côtés ouverts (h, b, g, d) */
const FORS={};let FORMODE='geant';
function foretMake(){const key=worldW()+'x'+worldH()+FORMODE;if(FORS[key])return FORS[key];const RTM=FORMODE!=='geant',DO=RTM?FORMODE.slice(6):'hb',big=COLS>20,has=c=>DO.includes(c);
const ww=worldW(),wh=worldH(),LW=Math.ceil(ww/3),LH=Math.ceil(wh/3),X0=IX0/3,Y0=Math.round(IY0/3),X1=IX1/3,Y1=Math.round(IY1/3),MX=Math.round(CX/3),MY=Math.round(CY/3);
const rn=mulberry(77),BA=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
const cv0=document.createElement('canvas');cv0.width=LW;cv0.height=LH;const g=cv0.getContext('2d');
const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
/* bruit doux */
const NG=[...Array(64*64)].map(()=>rn());const ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,q=(a,b)=>NG[((b&63)<<6)|(a&63)],s=t=>t*t*(3-2*t),su=s(u),sv=s(v);return(q(i,j)*(1-su)+q(i+1,j)*su)*(1-sv)+(q(i,j+1)*(1-su)+q(i+1,j+1)*su)*sv};
const fb=(x,y)=>ns(x,y)*.6+ns(x*2.1+9,y*2.1+4)*.28+ns(x*4.3+3,y*4.3+7)*.12;
/* sol */
const EARTH=['#182036','#1f2a44','#273654','#304264'],MOSS=['#17323c','#1f4448','#2b5a54','#3a7262'];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const d=(BA[y&3][x&3]+.5)/16-.5,v=fb(x/26,y/20),m=fb(x/40+20,y/30+8),pd=Math.hypot((x-MX)/1.35,y-MY);
 const path=(Math.abs(x-MX+Math.sin(y/15)*3)<9||Math.abs(y-MY+Math.sin(x/19)*3)<8||pd<27)?.16:0,ms=m+d*.1>.56&&!path;
 const k=Math.max(0,Math.min(3,Math.floor((v+path-.28)*6.2+d*1.1)));px(x,y,(ms?MOSS:EARTH)[k])}
/* brins, feuilles, cailloux */
for(let i=0;i<900;i++){const x=X0+rn()*(X1-X0),y=Y0+rn()*(Y1-Y0);if(fb(x/40+20,y/30+8)>.55){const c=rn()<.5?'#4a8a70':'#356a5c';px(x,y,c,1,2);if(rn()<.5)px(x+1,y+1,'#1f4448')}else if(rn()<.22){px(x,y,rn()<.5?'#5a4a5c':'#6a5648',2,1);px(x+1,y+1,'#141a2c')}else if(rn()<.12){px(x,y,'#485a7c',2,1);px(x,y+1,'#111828',2,1)}}
/* racines qui entrent dans la salle */
const root=(x,y,a,n,w)=>{for(let i=0;i<n;i++){const q=Math.max(1,Math.round(w*(1-i/n)));px(x,y+q,'#0b0f1c',q+1,1);px(x,y,'#2c2838',q,q);px(x,y,'#4a4356',Math.max(1,q-1),1);x+=Math.cos(a);y+=Math.sin(a);a+=(rn()-.5)*.35}};
for(let k=0;k<11;k++)root(X0+15+k*37+rn()*12,Y0-2,Math.PI/2+(rn()-.5)*1.4,16+rn()*20,4);
for(let k=0;k<6;k++){root(X0-1,Y0+18+k*38,(rn()-.5)*1.2,14+rn()*16,4);root(X1,Y0+20+k*38,Math.PI+(rn()-.5)*1.2,14+rn()*16,4)}
/* forêt autour : nuit, puis troncs */
const inR=(x,y)=>x>=X0&&x<X1&&y>=Y0&&y<Y1;
const edge=(x,y)=>{const e=fb(x/9+40,y/9+2)*7-2;return x<X0-e||x>=X1+e||y<Y0-e||y>=Y1+e*.6};
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++)if(edge(x,y)){const d=(BA[y&3][x&3])/16,v=fb(x/7,y/5);px(x,y,v+d*.12>.62?'#14202e':v+d*.12>.48?'#0e1624':'#090e1a')}
const trunk=(x,yb,h,w,far)=>{const C=far?['#0d1322','#141c30','#1b2640']:['#15131f','#2b2838','#454056'];x=Math.round(x);yb=Math.round(yb);
 for(let i=0;i<h;i++){const f=i<6?Math.round((6-i)*.8):0,sw=Math.round(Math.sin(i/11+x)*1.2),q=w+f*2,l=x-Math.floor(w/2)-f+sw;px(l-1,yb-i,'#070a14',q+2,1);px(l,yb-i,C[1],q,1);px(l+q-Math.ceil(q*.38),yb-i,C[0],Math.ceil(q*.38),1);if((i*7+x)%5!==0)px(l+1,yb-i,C[2],Math.max(1,Math.floor(q*.22)),1);if((i+x)%9===0)px(l+Math.floor(q/2),yb-i,'#0a0d18',2,1)}
 if(!far){const by=yb-Math.round(h*.45),s=x%2?1:-1;px(x-2,by,'#0a0c16',5,6);px(x-1,by+1,'#04060c',3,4);for(let i=0;i<9;i++){px(x+s*(w/2+i),yb-h*.7-i*.6,C[1],1,2);if(i>4)px(x+s*(w/2+i),yb-h*.7-i*.6-2,C[1],1,2)}}};
const gate=x=>has('h')&&Math.abs(x-MX)<21,gateB=x=>has('b')&&Math.abs(x-MX)<21,gyG=y=>has('g')&&Math.abs(y-MY)<24,gyD=y=>has('d')&&Math.abs(y-MY)<24;
for(let k=0;k<44;k++){const x=k*11+rn()*6;if(!gate(x))trunk(x,Y0-15+rn()*5,40,4+rn()*3,true)}
for(let k=0;k<26;k++){const x=6+k*19+rn()*6;if(!gate(x))trunk(x,Y0+rn()*3,44,8+Math.floor(rn()*5))}
for(let y=Y0+16;y<Y1+26;y+=17){const a=rn()*3,c=rn()*3,d=rn()*3,e=rn()*3;if(!gyG(y-10))trunk(X0-9-a,y,28,8+c);if(!gyD(y-6))trunk(X1+9+d,y+4,28,8+e);if(!gyG(y-6))trunk(X0-27,y+8,30,7,true);if(!gyD(y-5))trunk(X1+27,y+9,30,7,true)}
/* buissons au bas */
const bush=(x,y,s)=>{for(let j=-s;j<=s;j++)for(let i=-s*1.6;i<=s*1.6;i++){const q=(i/(s*1.6))**2+(j/s)**2+(fb((x+i)/3,(y+j)/3)-.5)*.8;if(q<1)px(x+i,y+j,q>.8?'#070c16':(i+j*2<-s*.7)?((i+j)%2?'#2b5a54':'#1f4448'):j>s*.3?'#0f1e2a':'#17323c')}};
for(let k=0;k<34;k++){const x=k*15+rn()*6;if(!gateB(x))bush(x,Y1+7+rn()*5,7+rn()*4)}
/* ouvertures : arches de racines */
const arch=(x,y,rot,col,lock)=>{const P=(a,b,c,w=1,h=1)=>{if(rot===0)px(x+a,y+b,c,w,h);else if(rot===2)px(x+a,y-b-h,c,w,h);else if(rot===1)px(x-b-h,y+a,c,h,w);else px(x+b,y+a,c,h,w)};
 for(let a=-14;a<=14;a++)for(let b=-15;b<=2;b++){const q=(a/14)**2+(Math.min(0,b+4)/11)**2;if(q<1)P(a,b,q>.7?'#0b0a16':b>-5&&((a+b)&1)?col[1]:b>-2?col[1]:'#05050c')}
 for(let k=0;k<=46;k++){const u=Math.PI*(1+k/46),a=Math.cos(u)*16,b=-3+Math.sin(u)*13;P(Math.round(a)-1,Math.round(b)-1,'#0a0c16',4,4);P(Math.round(a),Math.round(b),k%4<2?'#4a4356':'#38334a',2,2);if(k%7===3){P(Math.round(a),Math.round(b)-1,'#6a627c',2,1);P(Math.round(a*1.15),Math.round(b*1.15)-1,'#3a7262',2,1)}}
 for(const s of[-1,1])for(let b=-4;b<4;b++){P(s*16-1,b,'#0a0c16',4,1);P(s*16,b,'#38334a',2,1)}
 if(lock==='grille')for(let a=-11;a<=11;a+=4)for(let b=-12;b<=2;b++)if((a/14)**2+(Math.min(0,b+4)/11)**2<.8)P(a,b,b%5===0?'#b8c4da':'#7a869c',b%5===0?3:1,1);
 if(lock==='ronces')for(let k=0;k<5;k++)for(let a=-12;a<=12;a++){const b=-11+k*3+Math.round(Math.sin(a/2.4+k*2)*2);P(a,b,'#120c1e',1,2);P(a,b,k%2?'#4c2c6c':'#33204c');if((a+k*3)%5===0)P(a,b-1,'#a45ce0')}
 P(-2,-19,'#0a0c16',5,5);P(-1,-18,col[0],3,3);P(0,-18,'#ffffff')};
if(!RTM){arch(MX,Y0+1,0,['#a45ce0','#2c1744'],'ronces');arch(MX,Y1-1,2,['#ffd27a','#5a3c1a'])}
/* route : les arches se redessinent quand une porte change d'état */
const doorAt=(side,col,lock)=>arch(side==='g'?X0+1:side==='d'?X1-1:MX,side==='h'?Y0+1:side==='b'?Y1-1:MY,{h:0,d:1,b:2,g:3}[side],col,lock);
/* champignons pâles */
const MUSH=[];const mush=(x,y,s)=>{x=Math.round(x);y=Math.round(y);MUSH.push([x,y,s]);const w=Math.round(4*s),h=Math.round(5*s);for(let i=-w-2;i<=w+2;i++)px(x+i,y+1+((i&1)),'rgba(5,8,18,.6)',1,1);
 for(let j=0;j<h;j++){const q=Math.max(1,Math.round(s*1.1));px(x-q-1,y-j,'#0c1420',2*q+3,1);px(x-q,y-j,'#8fa9a4',2*q+1,1);px(x-q,y-j,'#dcefe0',1,1)}
 const R1=Math.round(w*1.5),H1=Math.round(3.4*s);for(let j=0;j<=H1;j++){const q=Math.round(R1*Math.sqrt(Math.max(0,1-(j/(H1+.6))**2)));px(x-q-1,y-h-j,'#0c1420',2*q+3,1);px(x-q,y-h-j,'#7fcfae',2*q+1,1);px(x-q,y-h-j,'#c6f7d8',Math.max(1,Math.round(q*.9)),1);px(x+q-Math.round(q*.4),y-h-j,'#4f9a86',Math.round(q*.4)+1,1)}
 px(x-R1,y-h,'#e8ffe8',2*R1+1,1);for(let k=0;k<Math.round(3*s);k++)px(x-R1*.6+rn()*R1*1.1,y-h-1-rn()*H1*.6,'#f4fff0',s>1.4?2:1,1)};
/* souches et arbres morts : obstacles isolés */
const stump=(x,y)=>{for(let j=-2;j<4;j++)px(x-11+Math.abs(j),y+4+j,'rgba(5,8,18,.55)',23-2*Math.abs(j),1);for(let j=0;j<11;j++){const q=8+(j<3?3-j:0);px(x-q-1,y+4-j,'#080a14',2*q+3,1);px(x-q,y+4-j,'#38334a',2*q+1,1);px(x+3,y+4-j,'#231f30',q-2,1);if(j%3)px(x-q+1,y+4-j,'#575068',3,1)}for(let j=-4;j<=4;j++){const q=Math.round(8*Math.sqrt(1-(j/4.6)**2));px(x-q-1,y-8+j,'#080a14',2*q+3,1);px(x-q,y-8+j,'#8a7a84',2*q+1,1)}for(let u=0;u<60;u++){const a=u/60*6.283;px(x+Math.cos(a)*5,y-8+Math.sin(a)*2.4,'#5a4e5e');px(x+Math.cos(a)*2,y-8+Math.sin(a),'#5a4e5e')}px(x-7,y-10,'#2b5a54',5,2);px(x-6,y-11,'#4a8a70',3,1)};
if(!big){mush(X0+20,Y0+34,1.6);mush(X0+31,Y0+38,1);mush(X1-24,Y1-18,1.7);mush(X1-37,Y1-13,1)}else{stump(X0+75,Y0+58);stump(X1-78,Y1-52);
mush(X0+22,Y0+40,1.9);mush(X0+34,Y0+45,1.1);mush(X1-28,Y0+38,2.3);mush(X1-44,Y0+43,1.2);mush(X1-24,Y1-26,1.8);mush(X0+150,Y0+20,1.2);mush(X0+142,Y0+24,.8);mush(X1-140,Y1-14,1.3);mush(X1-130,Y1-11,.9);mush(X0+16,Y1-76,1.2)}
/* le camp du dresseur */
if(big){const x=X0+58,y=Y1-34;for(let j=0;j<25;j++){const q=Math.round(j*.82);px(x-q-1,y-24+j,'#080a14',2*q+3,1);px(x-q,y-24+j,j%8<1?'#7a4a3e':'#a4624a',q+1,1);px(x+1,y-24+j,j%8<1?'#543640':'#74464a',q,1);if(j>8){const o=Math.round((j-8)*.42);px(x-o,y-24+j,'#120e1a',2*o+1,1)}}px(x-1,y-27,'#8a7a84',2,4);px(x-24,y+1,'#8a7a84',2,2);px(x+23,y+1,'#8a7a84',2,2);
 const fx=x+42,fy=y-2;for(let k=0;k<9;k++){const a=k/9*6.283;px(fx+Math.cos(a)*8-1,fy+Math.sin(a)*4,'#0b0f1c',4,3);px(fx+Math.cos(a)*8-1,fy+Math.sin(a)*4,'#6a7690',3,2)}px(fx-4,fy-1,'#1a1720',9,3);px(fx-3,fy-2,'#3a3038',7,1);px(fx-1,fy,'#5a5460',2,1);px(fx+2,fy-1,'#8a8494',1,1);
 const bx=x+22,by=y+13;px(bx-1,by-1,'#080a14',20,8);px(bx,by,'#3f5f86',18,6);px(bx,by,'#5f86b0',18,1);px(bx,by,'#d8d0c0',5,6);
 px(x+37,y+9,'#0b0f1c',8,7);px(x+38,y+9,'#e8dfc4',6,6);px(x+39,y+10,'#8a7f70',4,1);px(x+39,y+12,'#8a7f70',3,1)}

const FL=[...Array(38)].map(()=>[X0*3+rn()*(X1-X0)*3,Y0*3+rn()*(Y1-Y0)*3,rn(),rn()*6.28]);
/* pénombre : lumière fixe calculée une fois, bruit de trame compris */
const dk=document.createElement('canvas');dk.width=LW;dk.height=LH;const dg=dk.getContext('2d'),base=new Float32Array(LW*LH),top=new Float32Array(LW*LH);
const ligs=[[MX,MY,60,.5],...(big?[[X0+100,Y1-38,26,.35]]:[]),...(has('b')?[[MX,Y1+4,44,1]]:[]),...(has('h')?[[MX,Y0-6,46,1]]:[]),...(has('g')?[[X0-5,MY,42,1]]:[]),...(has('d')?[[X1+5,MY,42,1]]:[]),...MUSH.map(m=>[m[0],m[1]-5,17+m[2]*13,.7])];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){let L=0;for(const[a,c,q,s]of ligs){const d=Math.hypot(x-a,(y-c)*1.12)/q;if(d<1)L+=s*(1-d*d)}const i=y*LW+x;base[i]=L;top[i]=(x>=X0&&x<X1&&y>=Y0&&y<Y1?.44:.52)}
const im=dg.createImageData(LW,LH);for(let i=0;i<LW*LH;i++){im.data[i*4]=5;im.data[i*4+1]=8;im.data[i*4+2]=24}
/* halos fixes, dessinés une fois */
const hc=document.createElement('canvas');hc.width=ww;hc.height=wh;const hg=hc.getContext('2d'),gl=(x,y,q,c)=>{const G2=hg.createRadialGradient(x,y,0,x,y,q);G2.addColorStop(0,c);G2.addColorStop(1,'rgba(0,0,0,0)');hg.fillStyle=G2;hg.fillRect(x-q,y-q,2*q,2*q)};hg.globalCompositeOperation='lighter';
for(const m of MUSH)gl(m[0]*3,m[1]*3-18*m[2],60+m[2]*42,'rgba(80,200,150,.2)');if(!RTM){gl(CX,IY1-6,90,'rgba(255,190,100,.22)');gl(CX,IY0,90,'rgba(150,80,230,.2)')}
/* obstacles : le camp et les deux souches */
const cells=!big?[]:[[X0+58,Y1-30],[X0+48,Y1-26],[X0+70,Y1-26],[X0+75,Y0+58],[X1-78,Y1-52]].map(([x,y])=>Math.floor((y*3-IY0)/TS)*COLS+Math.floor((x*3-IX0)/TS));
return FORS[key]={key,doorAt,cv:cv0,FL,dk,dg,base,top,im,LW,LH,BA,hc,cells,t:0}}
function foretRoom(){const f=foretMake();ctx.imageSmoothingEnabled=false;ctx.drawImage(f.cv,0,0,f.LW*3,f.LH*3)}
function foretDark(ligs,t){const f=foretMake(),{LW,LH,base,top,im,BA}=f;if(!(t-f.t<.05&&t>=f.t)){f.t=t;const L=f.dyn||(f.dyn=new Float32Array(LW*LH));L.set(base);
  for(const[a,b,q,s]of ligs){const x0=Math.max(0,Math.floor(a-q)),x1=Math.min(LW,Math.ceil(a+q)),y0=Math.max(0,Math.floor(b-q)),y1=Math.min(LH,Math.ceil(b+q));for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const dx=(x-a)/q,dy=(y-b)*1.12/q,d=dx*dx+dy*dy;if(d<1)L[y*LW+x]+=s*(1-d)}}
  const D=im.data;for(let y=0,i=0;y<LH;y++)for(let x=0;x<LW;x++,i++){const v=top[i]*(1-Math.min(1,L[i]));D[i*4+3]=Math.max(0,Math.round((v+(BA[y&3][x&3]/16-.5)*.07)*9)/9)*255}f.dg.putImageData(im,0,0)}
 ctx.imageSmoothingEnabled=false;ctx.drawImage(f.dk,0,0,LW*3,LH*3);ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(f.hc,0,0);
 for(const q of f.FL){const a=q[2]*(.55+.45*Math.sin(t*1.7+q[3])),x=q[0]+Math.sin(t*.5+q[3])*22,y=q[1]+Math.cos(t*.37+q[3]*2)*14,X=Math.round(x/3)*3,Y=Math.round(y/3)*3;ctx.fillStyle=`rgba(190,255,150,${.10+.12*a})`;ctx.fillRect(X-6,Y-3,15,9);ctx.fillRect(X-3,Y-6,9,15);ctx.fillStyle=a>.4?'#e8ffb0':'#9ad07a';ctx.fillRect(X,Y,3,3)}ctx.restore()}
