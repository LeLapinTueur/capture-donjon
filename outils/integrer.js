// Capture Donjon — outils/integrer.js : écrit un lot généré (/tmp/lot.json) dans data/sprites.js
const fs=require('fs'),path=require('path');
const F=path.join(__dirname,'..','data','sprites.js'),lot=JSON.parse(fs.readFileSync(process.argv[2]||'/tmp/lot.json','utf8'));
const src=fs.readFileSync(F,'utf8'),L=src.split('\n');
const iA=L.findIndex(l=>l.startsWith('const PIXART=')),iN=L.findIndex(l=>l.startsWith('const PIXANIM='));
const strip=(l,k)=>JSON.parse(l.slice(k.length).replace(/;\s*$/,''));
const PA=strip(L[iA],'const PIXART='),PN=strip(L[iN],'const PIXANIM=');
const PAD=['#000000','#ffffff','#7f7f7f','#bfbfbf','#3f3f3f','#ff0000','#00ff00','#0000ff','#ffff00','#00ffff','#ff00ff','#7f3f00','#003f7f','#7f007f','#3f7f00','#7f7f00'];for(const[id,{pal:p0,A}]of Object.entries(lot)){const pal=[...p0];for(let i=0;pal.length<16;i++)pal.push(PAD[i]);PA[id]={pal,d:A.front[0]};PN[id]={front:A.front,back:A.back,side:A.side}}
L[iA]='const PIXART='+JSON.stringify(PA)+';';L[iN]='const PIXANIM='+JSON.stringify(PN)+';';
fs.writeFileSync(F,L.join('\n'));console.log('intégré',Object.keys(lot).join(','));
