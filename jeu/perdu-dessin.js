/* Capture Donjon — jeu/perdu-dessin.js */
/* ================= le dresseur perdu : images =================
   Dessiné pixel par pixel au chargement : planche de 4 images × 6 poses, 80×72 par image (format des géants, affiché ×3).
   Poses : 0 repos, 1 lance une Cupule, 2 appelle la source, 3 à genoux, 4 de dos, 5 libéré (couleurs revenues, sans cristaux). */
const PERW=80,PERH=72;
const PERPAL={cor:{c1:'#231d3a',c2:'#352c56',c3:'#4c4078',t1:'#3a3a4c',t2:'#55556c',s1:'#5c5470',s2:'#8078a0',p1:'#a49cb4',p2:'#cdc6d8',h1:'#6a6680',h2:'#9a96b0',h3:'#c8c4d8',b1:'#1c1828',b2:'#3a3450',e:'#e0b0ff',ou:'#07060f'},
 lib:{c1:'#1c4a44',c2:'#2c6e60',c3:'#48988a',t1:'#6a4a34',t2:'#96704a',s1:'#a83a2c',s2:'#e06a44',p1:'#c98a68',p2:'#f0c09a',h1:'#5a3420',h2:'#8a5430',h3:'#b87a48',b1:'#3a2418',b2:'#6a4630',e:'#2a1a18',ou:'#140c10'}};
/* une image : O = {pose, f} ; dessinée à plat, puis cernée de sombre */
function perFrame(pose,f){const L=pose===5,P=PERPAL[L?'lib':'cor'],w=PERW,h=PERH,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),px=(x,y,k,a=1,b=1)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),a,b)};
 const dos=pose===4,gen=pose===3,b=gen?[0,0,1,1][f]:[0,1,1,0][f],Y=(gen?9:0)+b,cx=40,sw=[0,1,2,1][f],air=pose===1||pose===2;
 /* cape, derrière */
 const cap=(x0,y,wi,k)=>px(x0,y,k,wi,1);
 for(let y=27;y<=(gen?50:55);y++){const u=(y-27)/28,s=air?u*(3+sw*1.5):u*sw*.6,l=Math.round(8+u*(air?11:7)),X=cx-l+Math.round(s*(pose===2?0:1)),W=l*2+1,yy=y+Y;if(y>50&&((y*7+3)%5+(f&1))>3&&!gen)continue;cap(X,yy,W,P.c1);cap(X,yy,3,P.c2);cap(X+W-4,yy,2,P.c2);if(y>48)for(let i=0;i<W;i+=5)if((i+y)%3===0)px(X+i,yy,P.ou,2,1)}
 /* jambes */
 if(gen){px(cx-9,56,P.b2,18,4);px(cx-9,56,P.t1,18,1);px(cx-11,58,P.b1,6,3);px(cx+5,58,P.b1,6,3)}
 else{const d=air?1:0;for(const[x,k]of[[cx-6,0],[cx+2,1]]){px(x,48+b,P.t1,5,8-b);px(x,48+b,P.t2,2,8-b);px(x-(k?0:1),55+d,P.b1,6,4);px(x-(k?0:1),55+d,P.b2,5,1)}}
 /* tronc */
 if(!dos){for(let y=28;y<=47;y++){const q=y>42?6:5;px(cx-q,y+Y,P.t1,q*2+1,1);px(cx-q,y+Y,P.t2,4,1)}px(cx-6,42+Y,P.b1,13,2);px(cx-1,42+Y,L?'#f2c14e':'#8a94aa',3,2);/* sacoche en bandoulière */for(let i=0;i<13;i++)px(cx+5-i*.8,29+i+Y,P.b2,2,1);px(cx-10,41+Y,P.b2,6,7);px(cx-10,41+Y,L?'#96704a':'#554c70',6,2);px(cx-8,44+Y,L?'#f2c14e':'#8a94aa',2,1)}
 /* pans de cape devant */
 for(let y=28;y<=46;y++){const u=(y-28)/18,q=Math.round(3+u*2);if(dos){const l=Math.round(8+u*5);px(cx-l,y+Y,P.c2,2*l+1,1);px(cx-l,y+Y,P.c3,3,1);px(cx-1,y+Y,P.c1,2,1);if(y%6===0)px(cx+3,y+Y,P.c1,4,1)}else{px(cx-7-Math.round(u*3),y+Y,P.c2,q,1);px(cx-7-Math.round(u*3),y+Y,P.c3,1,1);px(cx+5+Math.round(u*2),y+Y,P.c2,q,1);px(cx+4+q+Math.round(u*2),y+Y,P.c1,1,1)}}
 /* bras */
 const bras=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;px(x-1.5,y-1.5,i>n-4?P.p1:P.t1,4,4);px(x-1.5,y-1.5,i>n-4?P.p2:P.t2,2,2)}};
 if(pose===1){const q=[[56,20],[58,16],[62,26],[60,30]][f];bras(cx+7,31+Y,...q);bras(cx-7,32+Y,cx-12,40+Y)}
 else if(pose===2){bras(cx+7,31+Y,cx+17,18+[0,-1,-2,-1][f]);bras(cx-7,31+Y,cx-17,18+[0,-1,-2,-1][f])}
 else if(gen){bras(cx+7,32+Y,cx+3,41+Y);bras(cx-7,32+Y,cx-10,48+Y)}
 else if(L){bras(cx+7,32+Y,cx+11,42+Y)}
 /* tête */
 const hy=20+Y+(gen?2:0);
 for(let j=-7;j<=7;j++){const q=Math.round(6.5*Math.sqrt(1-(j/7.6)**2));px(cx-q,hy+j,dos?P.h1:P.p1,2*q+1,1);if(!dos)px(cx-q,hy+j,P.p2,q+2,1)}
 /* cheveux en bataille */
 const H=[[-8,-3,4,6],[-7,-7,5,6],[-3,-10,5,6],[1,-10,5,6],[4,-7,4,6],[6,-3,3,5]];for(const[a,d,l,m]of H){px(cx+a,hy+d,P.h1,l,m);px(cx+a,hy+d,P.h2,Math.max(1,l-1),m-2);px(cx+a+1,hy+d,P.h3,2,1)}
 for(const[a,d]of[[-9,-6],[-6,-10],[-1,-12],[4,-11],[7,-7],[-10,-1],[8,-1]])px(cx+a,hy+d,P.h1,2,2);
 if(dos){for(let j=-3;j<=7;j++){const q=Math.round(7*Math.sqrt(1-(j/8.4)**2));px(cx-q,hy+j,P.h1,2*q+1,1);px(cx-q+1,hy+j,P.h2,q,1)}for(const a of[-5,-1,3])px(cx+a,hy+5+(a&1),P.h1,2,4)}
 else{for(const[a,l,m]of[[-6,3,3],[-3,2,4],[0,3,3],[4,3,3]]){px(cx+a,hy-5,P.h2,l,m);px(cx+a+l-1,hy-5,P.h1,1,m-1)}
  if(gen){px(cx-4,hy+1,P.h1,3,1);px(cx+2,hy+1,P.h1,3,1)}else if(L){px(cx-4,hy,P.e,2,3);px(cx+3,hy,P.e,2,3);px(cx-4,hy,'#ffffff',1,1);px(cx+3,hy,'#ffffff',1,1);px(cx-1,hy+4,'#a86048',3,1);px(cx-6,hy+3,'#e89a7a',2,1);px(cx+5,hy+3,'#e89a7a',2,1)}
  else{px(cx-4,hy,'#2c1848',3,3);px(cx+2,hy,'#2c1848',3,3);px(cx-4,hy+1,P.e,2,1);px(cx+3,hy+1,P.e,2,1);px(cx-4,hy+(f&1?0:1),'#ffffff',1,1);px(cx-1,hy+5,'#7a7088',3,1)}}
 /* écharpe, bout au vent */
 px(cx-7,26+Y,P.s1,15,5);px(cx-7,26+Y,P.s2,14,2);px(cx-4,29+Y,P.s1,8,2);{const d=air?1:0;for(let i=0;i<(gen?7:12);i++){const y=28+Y+i*(air?.25:.75)+Math.sin(i*.7+f*1.57)*(1.2+d);px(cx+6+i*(air?1:.55),y,i>9?P.s1:P.s2,3,3);px(cx+6+i*(air?1:.55),y+2,P.s1,3,1)}}
 /* cristaux de corruption : épaule, bras, tempe */
 if(!L){const pic=(x,y,dx,H2,q)=>{for(let j=0;j<H2;j++){const u=j/H2,k=u>.5?q*(1-(u-.5)/.5):q,l=Math.round(k*2);for(let i=0;i<=l;i++){const v=i/(l||1);px(x+dx*j-k+i,y-j,v<.3?'#7a56b4':v<.5?'#d8b8ff':v<.8?'#2c1c48':'#160e26')}}};pic(cx-9,30+Y,-.45,10,2.2);pic(cx-6,29+Y,-.12,13,2.6);pic(cx-12,33+Y,-.8,7,1.8);if(!dos){pic(cx-7,hy-1,-.5,6,1.4);px(cx-8,34+Y,'#a45ce0',1,3);px(cx-7,37+Y,'#a45ce0');px(cx-5,38+Y,'#6a4a9c',1,2)}if(pose===2)pic(cx+10,29+Y,.35,9,1.8);
  if(gen){px(cx-1,34+Y,'#ffffff',2,3);px(cx-3,33+Y,'#e0b0ff',2,2);px(cx+1,37+Y,'#c07aff',2,2)}}
 /* Cupule noire en main */
 if(pose===1&&f<2){const[x,y]=[[57,14],[60,10]][f];px(x-3,y-2,'#443d50',7,3);px(x-3,y-2,'#7a7090',3,1);px(x-2,y+1,'#2a2532',5,3);px(x-1,y+4,'#2a2532',3,1);px(x,y-4,'#6a6078');px(x,y+1,'#c07aff',1,2)}
 /* cerne */
 const D=g.getImageData(0,0,w,h),A=D.data,al=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&A[(y*w+x)*4+3]>0;const pts=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!al(x,y)&&(al(x-1,y)||al(x+1,y)||al(x,y-1)||al(x,y+1)))pts.push([x,y]);for(const[x,y]of pts)px(x,y,P.ou);
 return c}
const PERCV=(()=>{const c=document.createElement('canvas');c.width=PERW*4;c.height=PERH*6;const g=c.getContext('2d');for(let p=0;p<6;p++)for(let f=0;f<4;f++)g.drawImage(perFrame(p,f),f*PERW,p*PERH);return c})();
/* x, y = pieds */
function drawPerdu(pose,x,y,f,a=1,k=3){ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha*=a;ctx.drawImage(PERCV,f*PERW,pose*PERH,PERW,PERH,Math.round(x/3)*3-40*k,Math.round(y/3)*3-60*k,PERW*k,PERH*k);ctx.restore()}
