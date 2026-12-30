/* Capture Donjon — jeu/forge.js */
/* ================= la Forge abandonnée (route 2, troisième couche) =================
   Même principe que foret.js : forgeMake() dessine toute la salle une fois et rend les mêmes choses que foretMake()
   (image, pénombre, halos, obstacles, doorAt), qui l'appelle quand FORMODE commence par 'forge'.
   Dalles et plaques de fer, murs de briques, fours presque éteints, rigoles de métal refroidi vers la fosse de coulée,
   enclumes, charbon, wagonnet de Cupules noircies, chaînes, étincelles qui montent. */
BIOMES.forge={n:'Forge abandonnée',floor:'#343743',wall:'#1a141a',line:'rgba(255,170,90,.04)',rock:['#4a4650','#221f28','#7c7684'],pit:'rgba(255,120,40,.5)',door:'#ff9a4a'};
function forgeMake(key){const DO=FORMODE.split(':')[1],big=COLS>20,has=c=>DO.includes(c);
const ww=worldW(),wh=worldH(),LW=Math.ceil(ww/3),LH=Math.ceil(wh/3),X0=IX0/3,Y0=Math.round(IY0/3),X1=IX1/3,Y1=Math.round(IY1/3),MX=Math.round(CX/3),MY=Math.round(CY/3);
const rn=mulberry(big?4242:991),BA=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],cv=document.createElement('canvas');cv.width=LW;cv.height=LH;const g=cv.getContext('2d');
const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)},pick1=l=>l[Math.floor(rn()*l.length)];
px(0,0,'#0b090d',LW,LH);
/* ---- sol : dalles décalées, plaques rivetées ---- */
const SL=['#2c2f3a','#31343f','#353844','#2f313c'];
for(let j=0,y=Y0;y<Y1;y+=16,j++)for(let x=X0-(j%2?12:0);x<X1;x+=24){const a=Math.max(X0,x),b=Math.min(X1,x+24),w=b-a,h=Math.min(16,Y1-y);if(w<=0)continue;const pl=w===24&&rn()<.13,c=pl?'#3b414f':pick1(SL);px(a,y,'#181a22',w,h);px(a+1,y+1,c,w-1,h-1);px(a+1,y+1,pl?'#525a6c':'#3f4350',w-2,1);px(a+1,y+h-1,'#23252f',w-1,1);
 if(pl){for(const[u,v]of[[3,3],[20,3],[3,12],[20,12]]){px(a+u,y+v,'#1c1f28',2,2);px(a+u,y+v,'#7c869c')}for(let k=0;k<3;k++)px(a+7,y+5+k*3,'#2c313d',11,1)}
 else{for(let k=0;k<5;k++)px(a+1+rn()*(w-2),y+2+rn()*(h-3),rn()<.5?'#282a34':'#3b3e4b',1+Math.floor(rn()*2),1);if(rn()<.16){let u=a+4+rn()*(w-8),v=y+2;for(let k=0;k<9&&v<y+h-1;k++){px(u,v,'#15161d');v+=1;u+=rn()<.5?1:-1}}}
 /* joints où la braise couve encore */
 if(rn()<.09){const n=5+Math.floor(rn()*9);for(let k=0;k<n&&k<w-2;k++)px(a+2+k,y,k%4===1?'#ff9a4a':k%2?'#c2521e':'#7a2c14')}}
/* suie tramée le long des murs et par taches */
const soot=(cx,cy,q)=>{for(let y=Math.floor(cy-q);y<cy+q;y++)for(let x=Math.floor(cx-q*1.4);x<cx+q*1.4;x++){if(x<X0||x>=X1||y<Y0||y>=Y1)continue;const d=Math.hypot((x-cx)/1.4,y-cy)/q;if(d<1&&(1-d)*13>BA[y&3][x&3]+1)px(x,y,'rgba(12,10,16,.55)')}};
for(let k=0;k<(big?16:7);k++)soot(X0+rn()*(X1-X0),Y0+rn()*(Y1-Y0),12+rn()*16);
for(let x=X0;x<X1;x++)for(let y=0;y<9;y++)if((9-y)*1.8>BA[y&3][x&3])px(x,Y0+y,'rgba(8,6,10,.5)');
const LIG=[],GLO=[],CRY=[];
/* ---- rigoles et fosse de coulée ---- */
const FX=big?[-128,-72,72,128]:[-62,62];
const rig=(x,y,w,h)=>{px(x-1,y-1,'#14141b',w+2,h+2);px(x,y,'#4b3a3c',w,h);if(w>h){px(x,y+1,'#241618',w,h-2);for(let i=0;i<w;i+=1)if(rn()<.34)px(x+i,y+1+Math.floor(rn()*(h-2)),rn()<.25?'#ff8a3a':rn()<.5?'#a8421a':'#5e2616',1+Math.floor(rn()*3),1)}else{px(x+1,y,'#241618',w-2,h);for(let i=0;i<h;i++)if(rn()<.34)px(x+1+Math.floor(rn()*(w-2)),y+i,rn()<.25?'#ff8a3a':rn()<.5?'#a8421a':'#5e2616',1,1+Math.floor(rn()*2))}};
if(big){for(const s of[-1,1]){rig(MX+s*72-3,Y0+4,6,MY-Y0-1);rig(s<0?MX-72+3:MX+40,MY-1,30,5)}
 for(let y=-34;y<=34;y++)for(let x=-50;x<=50;x++){const d=Math.hypot(x/49,y/33);if(d>1)continue;const a=Math.atan2(y*1.48,x),X=MX+x,Y=MY+4+y;let c;if(d>.97)c='#12131a';else if(d>.84){c=y<0?'#5b6376':'#444b5b';if(d<.865)c='#1b1d26';else if(Math.abs((a*24/6.283)%1)<.1)c='#262934'}else if(d>.79)c='#161720';else{const v=((x*5+y*3)&15)/15;c=d>.74?'#22242e':v<.12?'#343846':'#2a2d38';if(d<.62&&d>.585)c='#4a2a24';if(Math.abs((a*8/6.283)%1)<.035&&d<.74&&d>.3)c='#1b1d26'}px(X,Y,c)}
 for(let k=0;k<24;k++){const a=(k+.5)/24*6.283,x=MX+Math.cos(a)*44.5,y=MY+4+Math.sin(a)*30;px(x-1,y-1,'#1b1d26',3,3);px(x-1,y-1,'#8a94aa',2,1);px(x-1,y,'#646d82',2,1)}
 for(let k=0;k<30;k++){const a=rn()*6.283,q=.6;px(MX+Math.cos(a)*49*q,MY+4+Math.sin(a)*33*q,rn()<.4?'#ff8a3a':'#a8421a',2,1)}}
/* ---- murs ---- */
const brick=(x,y,w,h,dark)=>{const C=dark?['#1c161c','#211a20','#19141a']:['#40343a','#4a3c41','#392e35'];px(x,y,dark?'#100c11':'#1a141a',w,h);for(let j=0;j*6<h;j++)for(let i=-1;i*12<w;i++){const a=Math.max(0,i*12+(j%2?6:0)),b=Math.min(w,i*12+(j%2?6:0)+11),hh=Math.min(5,h-j*6);if(b<=a||hh<1)continue;const c=pick1(C);px(x+a,y+j*6,c,b-a,hh);px(x+a,y+j*6,dark?'#2a2128':'#5c4c50',b-a,1);if(!dark&&rn()<.08)px(x+a+2,y+j*6+2,'#2a2026',3,2)}};
const gate=x=>has('h')&&Math.abs(x-MX)<20;
brick(X0-14,Y0-56,X1-X0+28,24,true);brick(X0-14,Y0-34,X1-X0+28,31,false);
px(X0-14,Y0-36,'#0f0d12',X1-X0+28,5);px(X0-14,Y0-35,'#4b5160',X1-X0+28,3);px(X0-14,Y0-35,'#6d7588',X1-X0+28,1);for(let x=X0-8;x<X1+12;x+=11)px(x,Y0-34,'#1d2029',2,2);
px(X0-2,Y0-4,'#0f0d12',X1-X0+4,4);px(X0-2,Y0-4,'#525869',X1-X0+4,2);px(X0-2,Y0-4,'#7a8398',X1-X0+4,1);
/* piliers de fer */
for(let x=X0+16;x<X1-8;x+=big?56:48){if(gate(x+3)||FX.some(f=>Math.abs(MX+f-x-3)<20))continue;px(x-1,Y0-56,'#0d0b10',9,53);px(x,Y0-56,'#343946',7,53);px(x,Y0-56,'#59617a',2,53);px(x+5,Y0-56,'#22252f',2,53);for(let y=Y0-52;y<Y0-6;y+=9)px(x+3,y,'#8a94aa',1,1);px(x-2,Y0-8,'#0d0b10',11,6);px(x-1,Y0-7,'#4b5160',9,4)}
/* fours presque éteints */
const four=x=>{const w=13,h=22,b=Y0-3;px(x-w-6,b-h-9,'#0d0b10',2*w+13,h+10);px(x-w-5,b-h-8,'#544a4e',2*w+11,h+9);px(x-w-5,b-h-8,'#766a6c',2*w+11,1);for(let j=0;j<5;j++)for(const s of[-1,1])px(s<0?x-w-5:x+w+1,b-h-4+j*5,'#2c262b',5,1);for(let k=-2;k<=2;k++)px(x+k*6-2,b-h-6,'#393237',1,5);
 for(let j=0;j<h;j++)for(let i=-w;i<=w;i++){const q=(i/w)**2+(Math.min(0,j-8)/9)**2;if(q>=1)continue;const u=j/h,n=rn();px(x+i,b-h+j,q>.82?'#1a1216':u<.35?'#0c080b':u<.6?(n<.1?'#4a1a10':'#160c0e'):u<.8?(n<.35?'#6a2412':'#2c1210'):n<.18?'#ffc26a':n<.45?'#f0742a':n<.8?'#a83a16':'#4a1a10')}
 for(let i=-9;i<=9;i+=6){px(x+i,b-9,'#0d0b10',2,9);px(x+i,b-9,'#646d82',1,9)}px(x-w+1,b-10,'#0d0b10',2*w-1,2);px(x-w+1,b-10,'#646d82',2*w-1,1);
 for(let i=0;i<9;i++)px(x-8+rn()*16,b+3+rn()*5,rn()<.4?'#e0662a':'#5a2a1c',1,1);LIG.push([x,b+2,40,.85]);GLO.push([x,b-2,92,'255,130,50',.24])};
for(const f of FX)four(MX+f);
/* chaînes, engrenages au mur */
const chain=(x,y,n)=>{for(let i=0;i<n;i++){const s=Math.round(Math.sin(i/9+x)*.8);if(i%2){px(x+s,y+i*3,'#0d0b10',3,4);px(x+s+1,y+i*3,'#8a94aa',1,3)}else{px(x-1+s,y+i*3,'#0d0b10',5,4);px(x+s,y+i*3,'#5c6478',3,3);px(x+1+s,y+i*3+1,'#0d0b10',1,1)}}const Y=y+n*3;px(x-1,Y,'#0d0b10',5,3);px(x,Y,'#5c6478',3,2);for(const[a,b]of[[3,1],[4,2],[4,3],[3,4],[1,5],[-1,4],[-2,3]])px(x+a,Y+b,'#0d0b10',3,3);for(const[a,b]of[[3,1],[4,2],[4,3],[3,4],[1,5],[-1,4],[-2,3]])px(x+a+1,Y+b,'#8a94aa',1,2)};
const gear=(cx,cy,q,n,c)=>{for(let y=-q-4;y<=q+4;y++)for(let x=-q-4;x<=q+4;x++){const d=Math.hypot(x,y),t=((Math.atan2(y,x)*n/6.283)%1+1)%1,R1=t<.5?q+3:q;if(d>R1+1||d<q*.28)continue;px(cx+x,cy+y,d>R1||d<q*.28+1?'#0d0b10':d>q*.8||d<q*.48?(x+y<0?c[2]:c[1]):Math.abs(((Math.atan2(y,x)*4/6.283)%1+1)%1-.5)<.16?c[1]:'#151219')}};
const IRON=['#22252f','#4b5160','#7a8398'],RUST=['#3a2018','#6a3c28','#96603e'];
gear(MX-(big?100:34),Y0-21,8,10,IRON);if(big){gear(MX+100,Y0-20,9,11,RUST);gear(MX+86,Y0-30,5,8,IRON);gear(MX+174,Y0-20,9,11,IRON)}
for(const x of big?[MX-160,MX-44,MX+48,MX+156]:[MX-86,MX+36])chain(x,Y0-32,6+Math.floor(rn()*3));
/* côtés et bas */
for(const[x,s]of[[X0-14,-1],[X1,1]]){brick(x,Y0-4,14,Y1-Y0+22,false);const e=s<0?X0-4:X1;px(e,Y0-4,'#0f0d12',4,Y1-Y0+8);px(e+(s<0?1:0),Y0-4,'#4b5160',3,Y1-Y0+6);px(s<0?X0-1:X1,Y0-4,s<0?'#22252f':'#7a8398',1,Y1-Y0+6);for(let y=Y0+4;y<Y1;y+=12)px(e+1,y,'#8a94aa',1,1);for(let y=Y0-4;y<Y1+18;y++)for(let i=0;i<14;i++){const d=s<0?14-i:i;if(d>BA[y&3][i&3]*.8+3)px(x+i,y,'rgba(8,6,10,.6)')}}
brick(X0-14,Y1+4,X1-X0+28,20,false);px(X0-4,Y1,'#0f0d12',X1-X0+8,6);px(X0-4,Y1+1,'#4b5160',X1-X0+8,4);px(X0-4,Y1+1,'#8a94aa',X1-X0+8,1);for(let x=X0+4;x<X1;x+=12)px(x,Y1+3,'#22252f',2,1);for(let y=Y1+6;y<Y1+24;y++)for(let x=X0-14;x<X1+14;x++)if((y-Y1-6)>BA[y&3][x&3]*.9)px(x,y,'rgba(8,6,10,.7)');
/* tuyau de fonte contre le mur du bas */
for(const[a,b]of big?[[X0+30,MX-40],[MX+44,X1-26]]:[[X0+14,MX-34]]){px(a,Y1-7,'#0d0b10',b-a,7);px(a,Y1-6,'#6a3c28',b-a,5);px(a,Y1-6,'#a8704a',b-a,1);px(a,Y1-2,'#3a2018',b-a,1);for(let x=a+6;x<b;x+=26){px(x,Y1-8,'#0d0b10',6,9);px(x+1,Y1-7,'#96603e',4,7);px(x+1,Y1-7,'#c89060',4,1)}}
/* ---- objets ---- */
const shad=(x,y,w,h)=>{for(let j=-h;j<=h;j++){const q=Math.round(w*Math.sqrt(1-(j/(h+.5))**2));px(x-q,y+j,'rgba(5,4,8,.5)',2*q,1)}};
const prof=(x,y,rows,C)=>{/* silhouette par rangées [décalage, demi-gauche, demi-droite, teinte] */for(const[j,a,b]of rows)px(x-a-1,y+j-1,'#0b0a0f',a+b+3,3);for(const[j,a,b,c]of rows){px(x-a,y+j,C[c],a+b+1,1);px(x-a,y+j,C[Math.min(C.length-1,c+1)],Math.max(1,Math.round((a+b)*.22)),1);px(x+b-Math.round((a+b)*.2),y+j,C[Math.max(0,c-1)],Math.round((a+b)*.2)+1,1)}};
const anvil=(x,y,hot)=>{shad(x,y+6,16,4);/* billot */for(let j=0;j<10;j++){px(x-10,y-3+j,'#0b0a0f',21,1);px(x-9,y-3+j,'#5a3c2c',19,1);px(x-9,y-3+j,'#7c563c',4,1);px(x+5,y-3+j,'#3c281e',5,1);if(j===2||j===7){px(x-9,y-3+j,'#646d82',19,1)}}
 const S=['#20232c','#3a404e','#5a6376','#8a94aa','#c4cedf'],R=[];for(let j=0;j<4;j++)R.push([-7+j,9,9,1]);for(let j=0;j<4;j++)R.push([-11+j,5,5,1]);for(let j=0;j<6;j++)R.push([-17+j,j<4?17-j*3:7,j<5?12:9,2]);prof(x,y,R,S);px(x-17,y-17,'#c4cedf',30,1);if(hot){px(x-4,y-19,'#0b0a0f',12,3);px(x-3,y-19,'#ff9a4a',10,2);px(x-1,y-19,'#ffe0a0',5,1);LIG.push([x+2,y-17,24,.6]);GLO.push([x+2,y-17,52,'255,140,60',.24])}
 /* marteau posé */px(x+4,y-20-(hot?3:0),'#0b0a0f',1,1);px(x+12,y+5,'#0b0a0f',13,4);px(x+13,y+6,'#96603e',11,2);px(x+22,y+2,'#0b0a0f',6,10);px(x+23,y+3,'#5a6376',4,8);px(x+23,y+3,'#8a94aa',4,1)};
const coal=(x,y)=>{shad(x,y+6,21,5);for(let k=0;k<95;k++){const a=rn()*6.283,q=Math.sqrt(rn()),u=x+Math.cos(a)*q*19,v=y+3-(1-q)*13+Math.sin(a)*q*4,s=3+Math.floor(rn()*3);px(u-s/2-1,v-s/2-1,'#08070b',s+2,s+1);px(u-s/2,v-s/2,rn()<.5?'#1f1d26':'#2a2833',s,s-1);px(u-s/2,v-s/2,'#4a4858',Math.max(1,s-2),1);if(rn()<.1)px(u,v,'#e0662a',1,1)}/* pelle */for(let i=0;i<20;i++){px(x+13+i*.55,y-18+i,'#0b0a0f',3,1);px(x+14+i*.55,y-18+i,'#96603e')}px(x+12,y-22,'#0b0a0f',5,5);px(x+13,y-21,'#5a6376',3,3)};
const CUP=['...s...','.ccccc.','cCCcccc','ccccccd','.bbbbb.','.bBvbb.','..bvb..','...b...'],CUC={s:'#6a6078',c:'#443d50',C:'#7a7090',d:'#2c2636',b:'#2a2532',B:'#4a4456',v:'#c07aff'};
const cup=(x,y)=>{/* Cupule noircie : un gland éteint, fendu de violet */x=Math.round(x)-3;y=Math.round(y)-4;for(const[u,v]of[[-1,0],[1,0],[0,-1],[0,1]])CUP.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')px(x+i+u,y+j+v,'#08070b')}));CUP.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')px(x+i,y+j,CUC[k])}))};
const cart=(x,y)=>{shad(x,y+8,22,4);for(let i=-30;i<34;i+=8){px(x+i,y+9,'#2a1c18',4,5)}px(x-32,y+9,'#0b0a0f',66,2);px(x-32,y+9,'#8a94aa',66,1);px(x-32,y+13,'#0b0a0f',66,2);px(x-32,y+13,'#646d82',66,1);
 for(let j=0;j<16;j++){const q=19-Math.round(j*.35);px(x-q-1,y-10+j,'#0b0a0f',2*q+3,2);px(x-q,y-10+j,j<2?'#8a94aa':j%7===6?'#262934':'#4b5160',2*q+1,1);px(x-q,y-10+j,'#6d7588',4,1);px(x+q-5,y-10+j,'#343946',6,1)}for(const i of[-13,-4,5,14])px(x+i,y-6,'#a4aec4',1,1);
 for(const s of[-11,11])for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j);if(d<4.6)px(x+s+i,y+8+j,d>3.4?'#0b0a0f':d>2?'#646d82':'#22252f')}
 for(const[a,b]of[[-12,-12],[-4,-13],[4,-12],[12,-12],[-8,-16],[0,-17],[8,-16]])cup(x+a,y+b);for(const[a,b]of[[-27,4],[27,2],[31,18]])cup(x+a,y+b)};
const tub=(x,y)=>{shad(x,y+7,14,3);for(let j=0;j<14;j++){const q=11+(j>3&&j<10?1:0);px(x-q-1,y-6+j,'#0b0a0f',2*q+3,1);px(x-q,y-6+j,j===3||j===10?'#646d82':'#5a3c2c',2*q+1,1);px(x-q,y-6+j,j===3||j===10?'#8a94aa':'#7c563c',4,1);if(j!==3&&j!==10)for(const i of[-5,1,6])px(x+i,y-6+j,'#3c281e')}for(let j=-4;j<=4;j++){const q=Math.round(11*Math.sqrt(1-(j/4.6)**2));px(x-q-1,y-7+j,'#0b0a0f',2*q+3,1);px(x-q,y-7+j,j<-1?'#0e1a26':'#1c3a4e',2*q+1,1)}px(x-5,y-8,'#4a86a0',6,1);px(x+1,y-6,'#2c5a72',5,1)};
const cr=(x,y,s)=>{foretCryst(px,x,y,s);CRY.push([x,y,s])};
const at=(c,r)=>[X0+c*16+8,Y0+r*16+8];
const CE=big?[[5,4],[19,10],[5,10],[6,10],[18,4],[19,4],[20,4],[24,11]]:DO==='h'?[]:[[0,0]];
if(big){anvil(...at(5,4),false);anvil(...at(19,10),true);coal(at(5,10)[0]+8,at(5,10)[1]);cart(...at(19,4));tub(...at(24,11));cr(X0+20,Y1-22,.85);cr(X1-20,Y0+22,.8);cr(X0+150,Y1-14,.6);cr(X0+18,Y0+30,.7);for(let k=0;k<9;k++)cup(X0+40+rn()*(X1-X0-80),Y0+20+rn()*(Y1-Y0-40))}
else{if(DO!=='h')tub(X0+13,Y0+9);cr(X1-20,Y1-20,.75);cr(X0+16,Y1-20,.55);cup(X1-34,Y0+22);cup(X1-26,Y0+28);cup(X0+40,Y1-22)}
/* ---- portes : cadre de fer riveté ; fermées par un rideau d'acier ---- */
const arch=(x,y,rot,col,lock)=>{const P=(a,b,c,w=1,h=1)=>{if(rot===0)px(x+a,y+b,c,w,h);else if(rot===2)px(x+a,y-b-h,c,w,h);else if(rot===1)px(x-b-h,y+a,c,h,w);else px(x+b,y+a,c,h,w)};
 P(-18,-22,'#0b0a0f',37,26);P(-17,-21,'#4b5160',35,24);P(-17,-21,'#7a8398',35,1);P(-13,-17,'#0b0a0f',27,21);P(-12,-16,'#07060a',25,19);
 for(let b=-6;b<3;b++)for(let a=-12;a<=12;a++)if(b>-2||((a+b)&1))P(a,b,col[1]);
 for(const s of[-1,1])for(let b=-18;b<2;b+=6)P(s*15,b,'#a4aec4',1,1);for(let a=-9;a<=9;a+=6)P(a,-19,'#a4aec4',1,1);
 if(lock==='grille')for(let a=-10;a<=10;a+=4)for(let b=-15;b<=2;b++)P(a,b,b%5===0?'#b8c4da':'#7a869c',b%5===0?3:1,1);
 if(lock==='ronces'){for(let b=-15;b<=2;b++)P(-12,b,((b+15)%4)===3?'#14151c':((b+15)%4)===0?'#646d82':'#3a404e',25,1);for(let b=-5;b<=5;b++){const q=Math.round(4*(1-Math.abs(b)/6));P(-q,-7+b,'#1a0f28',2*q+1,1);if(q>0){P(-q+1,-7+b,'#6a4a9c',q,1);P(0,-7+b,'#c9a0ff')}}}
 P(-3,-25,'#0b0a0f',7,6);P(-2,-24,col[0],5,4);P(-1,-23,'#ffffff',2,1)};
const doorAt=(side,col,lock)=>arch(side==='g'?X0+1:side==='d'?X1-1:MX,side==='h'?Y0+1:side==='b'?Y1-1:MY,{h:0,d:1,b:2,g:3}[side],col,lock);
/* ---- étincelles, pénombre, halos ---- */
const FL=[...Array(big?34:16)].map(()=>[X0*3+rn()*(X1-X0)*3,Y0*3+rn()*(Y1-Y0)*3,rn(),rn()*6.28]);
const dk=document.createElement('canvas');dk.width=LW;dk.height=LH;const dg=dk.getContext('2d'),base=new Float32Array(LW*LH),top=new Float32Array(LW*LH);
const ligs=[...LIG,[MX,MY,64,.5],...CRY.map(c=>[c[0],c[1]-7,18+c[2]*9,.5]),...(has('b')?[[MX,Y1+4,42,1]]:[]),...(has('h')?[[MX,Y0-6,44,1]]:[]),...(has('g')?[[X0-5,MY,42,1]]:[]),...(has('d')?[[X1+5,MY,42,1]]:[])];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){let L=0;for(const[a,c,q,s]of ligs){const d=Math.hypot(x-a,(y-c)*1.12)/q;if(d<1)L+=s*(1-d*d)}const i=y*LW+x;base[i]=L;top[i]=x>=X0&&x<X1&&y>=Y0&&y<Y1?.4:.54}
const im=dg.createImageData(LW,LH);for(let i=0;i<LW*LH;i++){im.data[i*4]=9;im.data[i*4+1]=6;im.data[i*4+2]=16}
const hc=document.createElement('canvas');hc.width=ww;hc.height=wh;const hg=hc.getContext('2d');hg.globalCompositeOperation='lighter';
for(const[x,y,q,c,a]of[...GLO,...CRY.map(c=>[c[0],c[1]-8*c[2],20+c[2]*14,'164,92,224',.22])]){const Q=q*(q<50?3:1.6),G2=hg.createRadialGradient(x*3,y*3,0,x*3,y*3,Q);G2.addColorStop(0,`rgba(${c},${a})`);G2.addColorStop(1,'rgba(0,0,0,0)');hg.fillStyle=G2;hg.fillRect(x*3-Q,y*3-Q,2*Q,2*Q)}
return FORS[key]={key,doorAt,cv,FL,dk,dg,base,top,im,LW,LH,BA,hc,cells:CE.map(([c,r])=>r*COLS+c),t:0,flc:['255,130,60','#ffb060','#b0562c'],rise:Y1*3-Y0*3,ry:Y0*3}}
