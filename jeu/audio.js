/* Capture Donjon — jeu/audio.js */
/* ================= musique 8 bits (synthèse Web Audio, mélodies originales) ================= */
const SND={ctx:null,on:true,vol:.5,cur:null,want:null,next:0,step:0,timer:null,duck:0};
try{const a=JSON.parse(localStorage.getItem('cd.audio')||'null');if(a){SND.on=a.on!==false;if(a.vol>=0&&a.vol<=1)SND.vol=a.vol}}catch(e){}
const saveAudio=()=>{try{localStorage.setItem('cd.audio',JSON.stringify({on:SND.on,vol:SND.vol}))}catch(e){}};
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function nf(n){const m=n.match(/^([A-G])(#|b)?(\d)$/);if(!m)return 0;const s=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),midi=12*(+m[3]+1)+s;return 440*Math.pow(2,(midi-69)/12)}
function chordNotes(c,o){const m=c.match(/^([A-G])(#|b)?(m?)$/),r=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),q=m[3]?3:4;return[r,r+q,r+7].map(s=>440*Math.pow(2,(12*(o+1)+s-69)/12))}
const TRK={
 menu:{bpm:138,drum:'pop',bars:[['C','E5 . . . G5 . . . C6 . . . B5 . A5 .'],['Am','G5 . . . E5 . . . A5 . . . . . - -'],['F','F5 . . . A5 . . . C6 . . . D6 . C6 .'],['G','B5 . . . G5 . . . D6 . . . . . - -'],
  ['C','E5 . G5 . C6 . E6 . D6 . . . C6 . B5 .'],['Am','A5 . . . C6 . . . E6 . . . . . - -'],['F','F5 . A5 . C6 . F6 . E6 . D6 . C6 . A5 .'],['G','G5 . . . B5 . . . C6 . . . . . - -']]},
 cave:{bpm:84,drum:'none',amb:true,echo:true,gain:.42,sec:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]],bars:[
  ['Am','A4 . . . . . . . - - - - C5 . . .'],['F','- - - - - - - - E5 . . . D5 . . .'],['G','C5 . . . . . . . B4 . . . . . . .'],['Em','- - - - - - - - - - - - - - - -'],
  ['Dm','F5 . . . . . . . E5 . . . D5 . . .'],['Am','C5 . . . . . . . - - - - - - - -'],['Dm','D5 . . . F5 . . . A5 . . . . . . .'],['E','G#5 . . . . . . . . . . . - - - -'],
  ['F','- - - - A5 . . . G5 . . . F5 . . .'],['G','E5 . . . . . . . D5 . . . . . . .'],['Am','C5 . . . E5 . . . A4 . . . . . . .'],['Am','- - - - - - - - - - - - - - - -'],
  ['Am','- - - - - - - - - - - - - - - -'],['G','- - - - - - - - - - - - - - - -'],['F','- - - - - - - - E5 . . . . . . .'],['E','- - - - - - - - - - - - - - - -']]},
 battle:{bpm:164,drum:'drive',gain:.7,bars:[['Em','E5 . E5 . G5 . E5 . B5 . . . A5 . G5 .'],['C','E5 . E5 . C6 . B5 . A5 . . . G5 . . .'],['D','F#5 . F#5 . A5 . F#5 . D6 . . . C6 . A5 .'],['B','B5 . . . D#6 . . . F#6 . . . D#6 . B5 .'],
  ['Em','E6 . D6 . B5 . G5 . E5 . G5 . B5 . E6 .'],['C','C6 . B5 . A5 . G5 . E5 . . . G5 . . .'],['Am','A5 . . . C6 . . . E6 . . . C6 . A5 .'],['B','B5 . . . D#6 . F#6 . B6 . . . - - - -']]},
 shop:{bpm:120,drum:'pop',gain:.6,bars:[['F','A5 . C6 . A5 . F5 . G5 . A5 . . . - -'],['C','G5 . E5 . C5 . E5 . G5 . . . - - - -'],['Dm','F5 . A5 . D6 . C6 . A5 . F5 . . . - -'],['C','E5 . G5 . C6 . . . - - - - - - - -']]},
 mousse:{bpm:104,drum:'none',idrum:'soft',lead:.25,gain:.8,arp:'slow',bars:[
  ['F','A5 . . . C6 . . . A5 . G5 . F5 . . .','F4 . . . . . . . C5 . . . . . . .'],['C','G5 . . . E5 . . . C5 . . . . . - -','E4 . . . . . . . G4 . . . . . . .'],
  ['Dm','F5 . . . A5 . . . D6 . C6 . A5 . . .','D4 . . . . . . . A4 . . . . . . .'],['Bb','D6 . . . C6 . A5 . F5 . . . . . - -','F4 . . . . . . . D4 . . . . . . .'],
  ['F','C6 . A5 . C6 . F6 . E6 . . . D6 . C6 .'],['C','E5 . G5 . C6 . . . B5 . G5 . . . - -'],
  ['Bb','D6 . . . C6 . . . A5 . G5 . F5 . . .','Bb4 . . . . . . . D5 . . . . . . .'],['C','G5 . . . . . . . E5 . . . . . - -','C5 . . . . . . . . . . . . . . .']]},
 cristal:{bpm:112,drum:'none',idrum:'pop',lead:.125,echo:true,gain:.75,arp:'sparkle',bars:[
  ['Em','B5 . . . . . G5 . . . E5 . . . . .'],['C','E6 . . . D6 . . . C6 . B5 . . . - -'],['G','D6 . . . B5 . . . G5 . . . D6 . . .'],['D','F#6 . . . E6 . . . D6 . . . . . - -'],
  ['Em','G6 . . . F#6 . E6 . B5 . . . . . . .','E5 . . . . . . . G5 . . . . . . .'],['C','C6 . . . E6 . . . G6 . . . E6 . . .','C5 . . . . . . . E5 . . . . . . .'],
  ['Am','A5 . . . C6 . . . E6 . D6 . C6 . . .','A4 . . . . . . . C5 . . . . . . .'],['B','D#6 . . . . . . . B5 . . . . . - -','B4 . . . . . . . F#5 . . . . . . .']]},
 volcan:{bpm:150,drum:'soft',idrum:'heavy',lead:.5,bass:'drive',gain:.8,bars:[
  ['Dm','D5 . D5 . F5 . D5 . A5 . . . G5 . F5 .'],['Dm','E5 . . . D5 . . . C5 . D5 . . . - -'],['Bb','D5 . F5 . Bb5 . . . A5 . G5 . F5 . . .'],['C','E5 . G5 . C6 . . . Bb5 . A5 . G5 . - -'],
  ['Dm','A5 . . . D6 . . . C6 . A5 . F5 . . .','D5 . . . . . . . F5 . . . . . . .'],['Gm','G5 . Bb5 . D6 . . . C6 . Bb5 . A5 . . .','G4 . . . . . . . Bb4 . . . . . . .'],
  ['A','C#6 . . . E6 . . . A5 . . . G5 . . .','A4 . . . . . . . C#5 . . . . . . .'],['A','E5 . . . C#5 . . . A4 . . . . . - -','E4 . . . . . . . . . . . . . . .']]},
 base:{bpm:124,drum:'march',idrum:'heavy',lead:.25,gain:.8,arp:'slow',bars:[
  ['Cm','C5 . . C5 C5 . . . Eb5 . . . G5 . . .'],['Cm','F5 . . . Eb5 . . . D5 . . . C5 . - -'],['Ab','Eb5 . . Eb5 Eb5 . . . Ab5 . . . C6 . . .'],['Bb','Bb5 . . . Ab5 . . . G5 . . . F5 . - -'],
  ['Cm','G5 . . G5 G5 . . . C6 . . . Bb5 . Ab5 .','C4 . . . . . . . G4 . . . . . . .'],['Fm','Ab5 . . . G5 . F5 . Eb5 . . . F5 . . .','F4 . . . . . . . Ab4 . . . . . . .'],
  ['G','D5 . . . G5 . . . B5 . . . D6 . . .','G4 . . . . . . . B4 . . . . . . .'],['G','B5 . . . . . . . G5 . . . . . - -','D5 . . . . . . . . . . . . . . .']]},
 boss:{bpm:160,drum:'drive',lead:.25,bass:'drive',bars:[
  ['Am','A5 . . . E5 . A5 . C6 . . . B5 . A5 .'],['F','C6 . . . A5 . . . F5 . . . A5 . C6 .'],['G','D6 . . . B5 . G5 . D6 . . . E6 . D6 .'],['E','B5 . . . G#5 . . . E5 . . . . . - -'],
  ['Am','E6 . . . D6 . C6 . A5 . . . C6 . E6 .','A4 . . . . . . . E5 . . . . . . .'],['F','F6 . . . E6 . C6 . A5 . . . C6 . . .','F4 . . . . . . . A4 . . . . . . .'],
  ['G','D6 . B5 . G5 . B5 . D6 . E6 . F6 . . .','G4 . . . . . . . B4 . . . . . . .'],['E','E6 . . . . . . . G#5 . . . B5 . . .','E4 . . . . . . . G#4 . . . . . . .']]},
 porte:{bpm:66,drum:'none',style:'organ',lead:'triangle',echo:true,gain:.9,bars:[
  ['Am','E5 . . . . . . . A5 . . . . . . .'],['F','C6 . . . . . . . A5 . . . . . . .'],['C','G5 . . . . . . . E5 . . . C5 . . .'],['G','D5 . . . . . . . . . . . - - - -'],
  ['Am','A5 . . . . . . . C6 . . . . . . .'],['Dm','D6 . . . . . . . F6 . . . E6 . D6 .'],['E','E6 . . . . . . . B5 . . . . . . .'],['E','G#5 . . . . . . . . . . . - - - -']]},
 chef:{bpm:150,drum:'heavy',lead:.5,bass:'drive',arp:'sparkle',bars:[
  ['Em','E5 . E5 . G5 . E5 . B5 . . . A5 . G5 .','E4 . . . . . . . B4 . . . . . . .'],['C','E5 . . . G5 . . . C6 . . . B5 . . .','C5 . . . . . . . G4 . . . . . . .'],
  ['D','F#5 . A5 . D6 . . . C6 . B5 . A5 . . .','D5 . . . . . . . A4 . . . . . . .'],['B','B5 . . . A5 . . . F#5 . . . D#5 . - -','B4 . . . . . . . D#5 . . . . . . .'],
  ['Em','B5 . . . E6 . . . D6 . B5 . G5 . B5 .','G4 . . . . . . . B4 . . . . . . .'],['Am','C6 . . . E6 . . . A6 . . . G6 . E6 .','A4 . . . . . . . C5 . . . . . . .'],
  ['C','G6 . . . E6 . C6 . E6 . G6 . C7 . . .','E5 . . . . . . . G5 . . . . . . .'],['B','B6 . . . . . . . F#6 . D#6 . B5 . . .','F#5 . . . . . . . D#5 . . . . . . .']]},
 /* machine de fusion : un ostinato d'alambic, mineur et curieux */
 fusion:{bpm:104,drum:'soft',lead:.25,gain:.8,arp:'slow',echo:true,bars:[
  ['Am','A5 . E5 . A5 . C6 . B5 . . . E5 . . .'],['F','A5 . F5 . A5 . C6 . D6 . . . C6 . . .'],['Dm','D6 . A5 . D6 . F6 . E6 . . . D6 . . .'],['E','G#5 . B5 . E6 . . . D6 . B5 . G#5 . - -'],
  ['Am','C6 . B5 . A5 . E5 . A5 . C6 . E6 . . .','A4 . . . . . . . C5 . . . . . . .'],['F','F6 . E6 . D6 . C6 . A5 . . . C6 . . .','F4 . . . . . . . A4 . . . . . . .'],
  ['Dm','D6 . F6 . A6 . F6 . E6 . D6 . A5 . . .','D5 . . . . . . . F4 . . . . . . .'],['E','B5 . . . G#5 . . . E5 . . . . . - -','E4 . . . . . . . G#4 . . . . . . .']]},
 secret:{bpm:76,drum:'none',amb:true,echo:true,gain:.5,bars:[
  ['Dm','D6 . . . . . . . - - - - A5 . . .'],['Bb','- - - - F5 . . . . . . . D6 . . .'],['Gm','Bb5 . . . . . . . A5 . . . G5 . . .'],['A','C#6 . . . . . . . - - - - - - - -'],
  ['Dm','F6 . . . E6 . . . D6 . . . . . . .'],['F','C6 . . . . . . . A5 . . . F5 . . .'],['C','G5 . . . E5 . . . C6 . . . . . . .'],['A','E6 . . . . . . . C#6 . . . - - - -']]},
 arene:{bpm:176,drum:'drive',lead:.125,bass:'drive',bars:[
  ['Bm','B5 . B5 . D6 . B5 . F#6 . . . E6 . D6 .'],['G','D6 . . . B5 . . . G5 . . . B5 . D6 .'],['A','C#6 . . . E6 . . . A6 . . . G6 . F#6 .'],['F#','F#6 . . . . . . . C#6 . . . A#5 . - -'],
  ['Bm','D6 . C#6 . B5 . F#5 . B5 . D6 . F#6 . . .'],['G','G6 . . . F#6 . E6 . D6 . . . B5 . . .'],['A','A5 . C#6 . E6 . A6 . G6 . F#6 . E6 . . .'],['F#','F#6 . . . . . . . A#5 . . . C#6 . . .']]},
 victoire:{bpm:132,drum:'pop',lead:.25,arp:'sparkle',bars:[
  ['C','C5 . E5 . G5 . C6 . . . G5 . C6 . E6 .'],['F','F6 . . . E6 . . . D6 . . . C6 . . .'],['G','B5 . . . D6 . . . G6 . . . F6 . E6 .'],['C','E6 . . . . . . . C6 . . . . . - -'],
  ['Am','A5 . C6 . E6 . A6 . . . G6 . E6 . . .','A4 . . . . . . . C5 . . . . . . .'],['F','F6 . . . A6 . . . G6 . F6 . E6 . D6 .','F4 . . . . . . . A4 . . . . . . .'],
  ['G','D6 . E6 . F6 . G6 . . . B5 . D6 . . .','G4 . . . . . . . B4 . . . . . . .'],['C','C6 . . . . . . . G5 . . . C6 . . .','E4 . . . . . . . G4 . . . . . . .']]},
 defaite:{bpm:76,drum:'none',lead:.25,echo:true,gain:1,arp:'slow',bars:[
  ['Am','E5 . . . D5 . C5 . B4 . . . A4 . . .','A3 . . . . . . . E4 . . . . . . .'],['F','A4 . . . C5 . . . F5 . . . E5 . . .','F3 . . . . . . . C4 . . . . . . .'],
  ['Dm','D5 . . . F5 . . . A5 . . . G5 . F5 .','D4 . . . . . . . F4 . . . . . . .'],['E','E5 . . . . . . . G#4 . . . B4 . . .','E4 . . . . . . . B3 . . . . . . .'],
  ['Am','C5 . . . E5 . . . A5 . . . G5 . . .','A3 . . . . . . . C4 . . . . . . .'],['F','F5 . . . E5 . . . D5 . . . C5 . . .','F3 . . . . . . . A3 . . . . . . .'],
  ['Dm','D5 . . . C5 . . . B4 . . . G#4 . . .','D4 . . . . . . . E4 . . . . . . .'],['Am','A4 . . . . . . . - - - - - - - -','A3 . . . . . . . . . . . . . . .']]},
};
for(const k in TRK)TRK[k].bars=TRK[k].bars.map(([c,l,m])=>({c,t:l.split(' '),cm:m?m.split(' '):null}));
const JING={chroma:{s:.055,n:['E6','B6','G#6','E7','.','B6','E7','.','.','.']},capture:['C5','E5','G5','C6','.','.','G5','C6','.','.','.','.'],level:['G5','B5','D6','G6','.','.'],floor:['E5','G5','B5','E6','.','.'],over:{s:.15,n:['E5','.','D#5','.','D5','.','.','C#5','C5','.','.','B4','.','A#4','.','A4','.','.','.','.','E4','.','A3','.','.','.','.','.']},
 intro:{s:.17,n:['A4','.','C5','E5','A5','.','G5','E5','F5','.','E5','D5','E5','.','.','.','C5','.','D5','E5','G5','.','F5','E5','D5','.','C5','D5','E5','.','.','.','A4','C5','E5','A5','C6','.','B5','.','A5','.','.','.','.','.']},
 over2:{s:.1,n:['E5','C5','A4','.','.','.']},
 restart:{s:.1,n:['C5','E5','G5','.','C6','.','G5','C6','.','.','.']},
 resume:{s:.11,n:['E5','G5','.','B5','.','A5','G5','E5','.','D5','E5','.','.','.']}};
function audioInit(){if(SND.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=new C();SND.ctx=a;SND.master=a.createGain();SND.master.connect(a.destination);SND.music=a.createGain();SND.music.connect(SND.master);SND.fx=a.createGain();SND.fx.connect(SND.master);SND.uiB=a.createGain();SND.uiB.connect(SND.master);setVol();
 const nb=a.createBuffer(1,a.sampleRate*.4,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.noise=nb;
 SND.pw={};for(const du of[.125,.25,.5]){const n=40,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)re[k]=2/(k*Math.PI)*Math.sin(Math.PI*k*du);SND.pw[du]=a.createPeriodicWave(re,im)}
 SND.timer=setInterval(schedule,25)}catch(e){SND.ctx=null}}
function setVol(){if(!SND.master)return;const t=SND.ctx.currentTime;SND.master.gain.setTargetAtTime(SND.on?SND.vol*.6:0,t,.05);if(SND.fx)SND.fx.gain.setTargetAtTime(OPT.fv,t,.05);if(SND.uiB)SND.uiB.gain.setTargetAtTime(OPT.uv,t,.05)}
function tone(t,f,dur,wave,v,dest){const a=SND.ctx,o=a.createOscillator(),g=a.createGain();if(SND.pw[wave])o.setPeriodicWave(SND.pw[wave]);else o.type=wave;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+Math.max(.01,dur-.04));g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(dest||SND.music);o.start(t);o.stop(t+dur+.02)}
function noise(t,dur,v,hp){const a=SND.ctx,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=SND.noise;f.type=hp?'highpass':'bandpass';f.frequency.value=hp?7000:1800;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(SND.music);s.start(t);s.stop(t+dur+.02)}
function kick(t,v){const a=SND.ctx,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(SND.music);o.start(t);o.stop(t+.17)}
/* variations du thème des lieutenants : tempo, tonalité, timbre, batterie */
const BMUS={brute:{bpm:148,tr:-2,lead:.5,drum:'heavy'},pyra:{bpm:170,tr:1,lead:.25,drum:'drive'},toxi:{bpm:142,tr:-1,lead:.125,drum:'pop'},volt:{bpm:184,tr:2,lead:.125,drum:'drive',arp:'sparkle'},
 givra:{bpm:128,tr:-3,lead:'triangle',drum:'soft',echo:true,arp:'sparkle'},spectra:{bpm:136,tr:-4,lead:'triangle',drum:'soft',echo:true},bombix:{bpm:156,tr:0,lead:.5,drum:'heavy'},croc:{bpm:166,tr:3,lead:.25,drum:'gallop'}};
function echoBus(){const a=SND.ctx;if(SND.echoIn)return SND.echoIn;const i=a.createGain(),d=a.createDelay(1),fb=a.createGain(),w=a.createGain();i.gain.value=1;d.delayTime.value=.27;fb.gain.value=.38;w.gain.value=.32;i.connect(d);d.connect(fb);fb.connect(d);d.connect(w);w.connect(SND.music);SND.echoIn=i;return i}
function lead(t,f,dur,wave,v,echo){tone(t,f,dur,wave,v);if(echo)tone(t,f,dur,wave,v*.9,echoBus())}
function drums(kind,i,t,v){if(kind==='drive'){if(i%4===0)kick(t,.5*v);if(i===4||i===12)noise(t,.12,.25*v);noise(t,.03,.06*v,true)}
 else if(kind==='pop'){if(i===0||i===8)kick(t,.4*v);if(i===4||i===12)noise(t,.1,.18*v);if(i%2)noise(t,.025,.04*v,true)}
 else if(kind==='soft'){if(i===0)kick(t,.3*v);if(i===8)noise(t,.15,.08*v);if(i%4===2)noise(t,.02,.025*v,true)}
 else if(kind==='heavy'){if(i%4===0||i===10)kick(t,.6*v);if(i===4||i===12){noise(t,.16,.3*v);kick(t,.2*v)}if(i%2===0)noise(t,.03,.07*v,true)}
 else if(kind==='march'){if(i===0||i===8)kick(t,.45*v);if(i===4||i===12)noise(t,.1,.2*v);if(i===14||i===15)noise(t,.05,.12*v);if(i%4===2)noise(t,.02,.05*v,true)}
 else if(kind==='gallop'){if(i%4===0||i%4===3)kick(t,.42*v);if(i===4||i===12)noise(t,.1,.22*v);if(i%2)noise(t,.025,.05*v,true)}}
/* ordre des parties : T.form (jeu/musiques.js) commence par le premier ordre, puis en change à chaque tour ; sinon, parties mélangées */
function musOrd(T,first){if(!T.form)return[...T.sec].sort(()=>Math.random()-.5).flat();let k=0;if(!first){do k=Math.floor(Math.random()*T.form.length);while(T.form.length>1&&k===SND.fk)}SND.fk=k;return T.form[k].flatMap(i=>T.sec[i])}
/* musiques d'ambiance : elles reprennent où elles en étaient après un combat ou un passage en boutique */
const MUS_RES=['menu','cave','mousse','cristal','volcan','base','labo','shop','secret','fusion'];
function schedule(){const a=SND.ctx;if(!a||a.state!=='running')return;
 if(SND.want!==SND.cur){const M=SND.mem=SND.mem||{};if(MUS_RES.includes(SND.cur)&&SND.ord)M[SND.cur]={s:SND.step-SND.step%16,o:SND.ord};SND.cur=SND.want;const m=MUS_RES.includes(SND.cur)&&M[SND.cur];SND.step=m?m.s:0;SND.next=a.currentTime+.08;SND.ord=m?m.o:null;if(m)SND.ordCur=SND.cur;if(SND.music)SND.music.gain.setValueAtTime(0,a.currentTime)}
 if(!SND.cur)return;const[base,vk]=SND.cur.split(':'),T=TRK[base];if(!T)return;const V=(vk&&BMUS[vk])||{};
 const bpm=(V.bpm||T.bpm)*(SND.bpmK||1),s16=60/bpm/4,g0=T.gain||1,tr=Math.pow(2,(V.tr||0)/12),lw=V.lead!=null?V.lead:T.lead!=null?T.lead:.25,ec=!!(V.echo||T.echo),arp=V.arp||T.arp||'std',hot=!!SND.intense;
 const drum=V.drum||(hot&&T.idrum?T.idrum:T.drum);
 SND.music.gain.setTargetAtTime(g0*OPT.mv*(SND.duck>a.currentTime?.25:(G.mode==='pause'||G.mode==='options'||(G.mode==='ach'&&G.team)?.45:1)),a.currentTime,.08);
 const NS=T.steps||16;
 while(SND.next<a.currentTime+.12){const st=SND.step,i=st%NS,t=SND.next;let bi;
  if(T.sec){if(!SND.ord||SND.ordCur!==SND.cur){SND.ordCur=SND.cur;SND.ord=musOrd(T,true)}bi=SND.ord[Math.floor(st/NS)%SND.ord.length]}else bi=Math.floor(st/NS)%T.bars.length;
  const b=T.bars[bi],tok=b.t[i],lv=b.lw!=null&&V.lead==null?b.lw:lw,dk=b.calm&&drum!=='none'&&drum!=='valse'?'soft':drum,cn=(c,o)=>chordNotes(c,o).map(f=>f*tr);
  if(T.amb){
   if(tok&&tok!=='.'&&tok!=='-'&&Math.random()<.85){let n=1;while(b.t[i+n]==='.')n++;lead(t,nf(tok)*tr,n*s16*.95,'triangle',.13,ec)}
   if(i===0){const ch=cn(b.c,3);ch.forEach((f,k)=>tone(t+k*.06,f*(k===0?2:1),16*s16*.98,'triangle',.05));tone(t,cn(b.c,2)[0],16*s16*.98,'triangle',.12)}
   if(i===8&&Math.random()<.4){const ch=cn(b.c,5);tone(t,ch[Math.floor(Math.random()*3)],s16*3,.125,.025)}}
  else if(T.style==='organ'){
   if(tok&&tok!=='.'&&tok!=='-'){let n=1;while(b.t[i+n]==='.')n++;lead(t,nf(tok)*tr,n*s16*.97,lv,.14,ec)}
   if(i===0){cn(b.c,4).forEach(f=>tone(t,f,16*s16*.99,.5,.035));cn(b.c,3).forEach(f=>tone(t,f,16*s16*.99,'triangle',.06));tone(t,cn(b.c,2)[0],16*s16*.99,'triangle',.16)}
   if(i===8)tone(t,cn(b.c,2)[0]*2,8*s16*.95,'triangle',.07)}
  else if(T.style==='valse'){/* valse à trois temps : basse sur le 1er temps, accords sur les 2e et 3e */
   if(tok&&tok!=='.'&&tok!=='-'){let n=1;while(b.t[i+n]==='.')n++;lead(t,nf(tok)*tr,n*s16*.95,lv,.15,ec)}
   const ch=cn(b.c,4),r0=cn(b.c,2)[0];if(i===0)tone(t,r0,s16*3.6,'triangle',.24);if(i===4||i===8)ch.forEach(f=>tone(t,f,s16*1.4,.5,.04));if(i%2===0)tone(t,ch[(i/2)%3]*4,s16*.5,.125,.022)}
  else{
   if(tok&&tok!=='.'&&tok!=='-'){let n=1;while(b.t[i+n]==='.')n++;lead(t,nf(tok)*tr,n*s16*.95,lv,.16,ec)}
   if(b.cm){const c2=b.cm[i];if(c2&&c2!=='.'&&c2!=='-'){let n=1;while(b.cm[i+n]==='.')n++;tone(t,nf(c2)*tr,n*s16*.95,.5,.065)}}
   const ch=cn(b.c,4);
   if(arp==='std')tone(t,ch[i%3]*(i%6<3?1:2),s16*.8,.125,.045);
   else if(arp==='slow'){if(i%2===0)tone(t,ch[(i/2)%3]*(i%8<4?1:2),s16*1.6,.125,.04)}
   else if(arp==='sparkle'){tone(t,ch[i%3]*(i%4<2?2:4),s16*.6,.125,.03)}
   const bs=b.calm?'oct':T.bass||'oct',r0=cn(b.c,2)[0];
   if(bs==='drive')tone(t,i%2?r0*2:r0,s16*.9,'triangle',.22);
   else if(i%2===0)tone(t,i%4===2?r0*2:r0,s16*1.8,'triangle',.22)}
  drums(dk,i,t,1);
  SND.next+=s16;SND.step=st+1;if(SND.step>=(T.sec?SND.ord:T.bars).length*NS){SND.step=0;if(T.sec)SND.ord=musOrd(T)}}}
/* bruitages d'impact */
function sfx(k,x){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const t=a.currentTime+.005;
 if(k==='hurt'){const o=a.createOscillator(),g=a.createGain();o.setPeriodicWave(SND.pw[.5]);o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(70,t+.18);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(SND.fx||SND.master);o.start(t);o.stop(t+.22);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();s.buffer=SND.noise;f.type='lowpass';f.frequency.value=1400;g2.gain.setValueAtTime(.22,t);g2.gain.exponentialRampToValueAtTime(.001,t+.14);s.connect(f);f.connect(g2);g2.connect(SND.fx||SND.master);s.start(t);s.stop(t+.15)}
 else if(k==='hit'){const now=performance.now();if(now-(SND.lastHit||0)<70)return;SND.lastHit=now;const o=a.createOscillator(),g=a.createGain(),f0=x>1?1300:x<1?520:850;o.setPeriodicWave(SND.pw[.25]);o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.55,t+.04);g.gain.setValueAtTime(x>1?.05:.032,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(SND.fx||SND.master);o.start(t);o.stop(t+.06)}
 else if(k==='kill'){const o=a.createOscillator(),g=a.createGain();o.setPeriodicWave(SND.pw[.125]);o.frequency.setValueAtTime(700,t);o.frequency.exponentialRampToValueAtTime(330,t+.07);o.frequency.setValueAtTime(480,t+.08);o.frequency.exponentialRampToValueAtTime(140,t+.22);
  g.gain.setValueAtTime(.06,t);g.gain.setValueAtTime(.06,t+.07);g.gain.linearRampToValueAtTime(.05,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g);g.connect(SND.fx||SND.master);o.start(t);o.stop(t+.25);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();s.buffer=SND.noise;f.type='bandpass';f.frequency.setValueAtTime(1400,t+.05);f.frequency.exponentialRampToValueAtTime(250,t+.25);g2.gain.setValueAtTime(.06,t+.05);g2.gain.exponentialRampToValueAtTime(.001,t+.26);s.connect(f);f.connect(g2);g2.connect(SND.fx||SND.master);s.start(t+.05);s.stop(t+.27)}}
/* sons d'attaque : annonce (charge) puis déclenchement, atténués avec la distance */
function atkSnd(k,x,y,dur){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on||!k)return;const now=performance.now(),key='as'+k;if(now-(SND[key]||0)<110)return;SND[key]=now;
 const d=x==null?0:dist(x,y,P.x,P.y),v=clamp(1-d/750,.35,1),t=a.currentTime+.005,out=a.createGain();out.gain.value=v;out.connect(SND.fx||SND.master);dur=Math.max(.12,dur||.3);
 const osc=(w,f0,f1,dd,vv,t0=t)=>{const o=a.createOscillator(),g=a.createGain();if(SND.pw[w])o.setPeriodicWave(SND.pw[w]);else o.type=w;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+dd);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vv,t0+Math.min(.03,dd/4));g.gain.setValueAtTime(vv,t0+dd*.75);g.gain.linearRampToValueAtTime(0,t0+dd);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+dd+.02);return o};
 const nz=(type,f0,f1,dd,vv,q)=>{const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=SND.noise;s.loop=true;f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dd);if(q)f.Q.value=q;g.gain.setValueAtTime(vv,t);g.gain.exponentialRampToValueAtTime(.001,t+dd);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+dd+.02)};
 switch(k){
 case'rise':osc('sine',220,900,dur,.035);osc(.125,440,1800,dur,.012);break;
 case'buzz':{const o=osc(.25,110,140,dur,.03);const l=a.createOscillator(),lg=a.createGain();l.frequency.value=22;lg.gain.value=60;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur);nz('highpass',4000,6000,dur,.015);break}
 case'rumble':nz('lowpass',220,500,dur,.07);osc('triangle',55,75,dur,.06);break;
 case'wind':nz('bandpass',400,1600,dur,.05,2);break;
 case'zap':osc('sawtooth',1600,180,.22,.05);nz('highpass',3000,1200,.15,.04);break;
 case'ring':nz('bandpass',2500,600,.3,.09,1.5);osc(.25,880,220,.25,.035);break;
 case'whoosh':nz('bandpass',600,2600,.25,.07,1.2);break;
 case'thud':osc('sine',140,40,.25,.18);nz('lowpass',600,120,.2,.08);break;
 case'breath':nz('lowpass',900,400,dur,.06);nz('bandpass',1500,700,dur,.03,1);break;
 case'spit':osc(.25,500,900,.08,.03);nz('bandpass',1800,900,.08,.03,2);break;
 case'chime':osc('triangle',660,990,.18,.06);osc('triangle',990,1320,.22,.04,t+.06);break;
 case'blip':osc(.25,900,600,.07,.035);break;
 case'warble':{const o=osc('sine',500,700,.35,.05);const l=a.createOscillator(),lg=a.createGain();l.frequency.value=14;lg.gain.value=120;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+.35);break}}}
const TELE_SND={normal:'rise',glace:'rise',elec:'buzz',sol:'rumble',roche:'rumble',dragon:'rumble',combat:'wind',poison:'spit',plante:'blip',feu:'wind',tenebres:'wind',acier:'rise',fee:'chime',psy:'warble',spectre:'warble',insecte:'blip'};
const FIRE_SND={normal:'zap',elec:'ring',sol:'thud',roche:'thud',emerge:'thud',combat:'whoosh',dive:'whoosh',tenebres:'whoosh',dragon:'breath',glace:'zap',acier:'blip',fee:'chime',poison:'spit',psy:'blip',tp:'warble'};
/* sons d'interface : petits « bloups » ronds façon marimba, doux et discrets */
function uiSnd(k){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on||!k)return;const now=performance.now();if(now-(SND.lastUi||0)<35)return;SND.lastUi=now;
 const V=.08*(SND.uiVol??1),t0=a.currentTime+.004;
 const note=(f,dt,d,v,bend)=>{const t=t0+dt;for(const[m,g0,dd]of[[1,1,d],[4.01,.18,d*.35]]){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(f*m*(bend?.86:1),t);if(bend)o.frequency.exponentialRampToValueAtTime(f*m,t+.035);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*g0*V,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dd);o.connect(g);g.connect(SND.uiB||SND.master);o.start(t);o.stop(t+dd+.02)}};
 switch(k){case'tap':note(1320,0,.06,.5,1);break;
  case'move':note(1046,0,.08,.75,1);break;
  case'tab':note(784,0,.08,.7,1);note(1175,.05,.1,.6);break;
  case'ok':note(880,0,.07,.7,1);note(1109,.045,.07,.6);note(1319,.09,.14,.6);break;
  case'back':note(988,0,.07,.6);note(740,.05,.12,.55);break;
  case'open':note(660,0,.07,.6,1);note(990,.05,.13,.55);break;
  case'close':note(990,0,.06,.5);note(660,.045,.12,.5);break}}
function gongSnd(){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const t=a.currentTime+.01;
 for(const[f,v,d]of[[98,1,3.2],[154,.7,2.6],[211,.5,2.2],[287,.35,1.8],[402,.25,1.3],[530,.15,.9]]){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(f*1.02,t);o.frequency.exponentialRampToValueAtTime(f,t+.4);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16*v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(SND.fx||SND.master);if(SND.echo)g.connect(SND.echo);o.start(t);o.stop(t+d+.05)}
 const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=SND.noise;fl.type='bandpass';fl.frequency.value=1800;fl.Q.value=.8;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);s.connect(fl);fl.connect(g);g.connect(SND.fx||SND.master);s.start(t);s.stop(t+.3)}
function uiKeySnd(e){const m=G.mode,c=e.code,arrow=/^Arrow|^Key[WASD]$/.test(c),ok=c==='Enter'||c==='NumpadEnter'||c==='Space',esc=c==='Escape';
 if(['intro','cine','descend','over','win','test'].includes(m)&&!MENUS[m])return;
 if(m==='play'){if(esc)uiSnd('open');return}
 if(m==='menu'){if(c==='Tab')uiSnd('tab');else if(c==='ArrowLeft'||c==='ArrowRight')uiSnd('move');else if(esc&&(G.pendCT!=null||G.pendCard!=null||G.invSel))uiSnd('back');else if(ok&&G.invSel)uiSnd('ok');return}
 if(m==='encounter'){if(ok||esc)uiSnd('ok');return}
 if(m==='talk'){if(ok||esc)uiSnd('tap');return}
 if(arrow)uiSnd('move');else if(ok)uiSnd('ok');else if(esc)uiSnd('back')}
/* son de tir du joueur : un petit « plop » discret, teinté par le type, jamais deux fois en 45 ms */
const SHOT_SND={feu:'fwip',eau:'bulle',glace:'tink',elec:'zip',plante:'bois',insecte:'bois',sol:'sourd',roche:'sourd',acier:'tink',poison:'bulle',fee:'clair',psy:'clair',spectre:'clair',dragon:'souffle',tenebres:'souffle',combat:'sourd',vol:'fwip',normal:'plop'};
const SHOT_GAIN={plop:2.7,bulle:2.9,fwip:6,tink:4.8,zip:8,bois:4.6,sourd:2,clair:3.6,souffle:3.7};
function shotSnd(ty,big){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const now=performance.now();if(now-(SND.lastShot||0)<45)return;SND.lastShot=now;
 const t=a.currentTime+.003,j=1+(Math.random()-.5)*.12,b=big?.72:1,k=SHOT_SND[ty]||'plop',V=.045*(SHOT_GAIN[k]||3)*(SND.shotVol??1);
 const o=(w,f0,f1,d,v)=>{const os=a.createOscillator(),g=a.createGain();if(SND.pw[w])os.setPeriodicWave(SND.pw[w]);else os.type=w;os.frequency.setValueAtTime(f0*j*b,t);os.frequency.exponentialRampToValueAtTime(f1*j*b,t+d);g.gain.setValueAtTime(v*V,t);g.gain.exponentialRampToValueAtTime(.0008,t+d*1.25);os.connect(g);g.connect(SND.fx||SND.master);os.start(t);os.stop(t+d*1.25+.02)};
 const n=(type,f,q,d,v)=>{const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=SND.noise;fl.type=type;fl.frequency.value=f*b;fl.Q.value=q;g.gain.setValueAtTime(v*V,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(fl);fl.connect(g);g.connect(SND.fx||SND.master);s.start(t,Math.random()*.5);s.stop(t+d+.02)};
 switch(k){case'plop':o('sine',620,240,.07,1);n('bandpass',2400,2,.025,.5);break;
  case'bulle':o('sine',340,980,.06,.9);o('sine',700,1400,.04,.4);break;
  case'fwip':n('bandpass',1400,1.2,.09,1.3);o('triangle',300,180,.05,.4);break;
  case'tink':o('triangle',1900,1500,.07,.55);o('sine',2850,2500,.05,.25);break;
  case'zip':o(.125,1800,700,.045,.35);n('highpass',5000,.7,.03,.4);break;
  case'bois':o('triangle',520,380,.05,.8);n('bandpass',900,3,.03,.5);break;
  case'sourd':o('sine',200,90,.08,1.3);n('lowpass',700,.7,.05,.6);break;
  case'clair':o('sine',1100,820,.08,.6);o('sine',1650,1230,.06,.25);break;
  case'souffle':n('lowpass',800,1,.1,1.3);o('sine',160,110,.08,.6);break}}
/* sons de ramassage */
function pickSnd(k){const a=SND.ctx;if(!a||a.state!=='running'||!SND.on)return;const now=performance.now();if(now-(SND.lastPick||0)<60)return;SND.lastPick=now;const t=a.currentTime+.005;
 const n=(w,f,t0,d,v,f1)=>{const o=a.createOscillator(),g=a.createGain();if(SND.pw[w])o.setPeriodicWave(SND.pw[w]);else o.type=w;o.frequency.setValueAtTime(f,t0);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t0+d);g.gain.setValueAtTime(v,t0);g.gain.setValueAtTime(v,t0+d*.6);g.gain.linearRampToValueAtTime(0,t0+d);o.connect(g);g.connect(SND.fx||SND.master);o.start(t0);o.stop(t0+d+.02)};
 if(k==='coin'){n(.25,nf('B5'),t,.06,.05);n(.25,nf('E6'),t+.06,.14,.05)}
 else if(k==='coin5'){n(.25,nf('E6'),t,.05,.05);n(.25,nf('G#6'),t+.05,.05,.05);n(.25,nf('B6'),t+.1,.16,.05)}
 else if(k==='ball'||k==='superball'){const b=k==='ball'?1:1.25;n(.5,300*b,t,.09,.05,700*b);n('triangle',600*b,t+.09,.12,.06,900*b);n('triangle',900*b,t+.2,.08,.03)}
 else if(k==='heart'){n('triangle',nf('C5'),t,.1,.08);n('triangle',nf('G5'),t+.1,.1,.08);n(.125,nf('C6'),t+.2,.2,.03)}
 else if(k==='buy'){n(.25,nf('G5'),t,.06,.045);n(.25,nf('C6'),t+.06,.06,.045);n(.25,nf('E6'),t+.12,.16,.045)}}
function jingle(k){if(!SND.ctx||SND.ctx.state!=='running'||!JING[k])return;const J0=JING[k],J=Array.isArray(J0)?J0:J0.n,a=SND.ctx,s=J0.s||.085;let t=a.currentTime+.03;SND.duck=t+J.length*s+.2;
 J.forEach((n,i)=>{if(n==='.')return;let d=1;while(J[i+d]==='.')d++;tone(t+i*s,nf(n),d*s*.95,.5,.2,SND.master);tone(t+i*s,nf(n)/2,d*s*.95,'triangle',.18,SND.master)})}
/* cris des créatures : un son propre à chaque espèce, tiré de son numéro */
function cry(d,corrupt,vol){if(!SND.ctx||SND.ctx.state!=='running'||!SND.on||!d)return;const a=SND.ctx,r=mulberry(d.id*733+1),st=d.stage||1,base=(320+r()*520)/(1+.22*(st-1))*(corrupt?.72:1),
 pts=[[1,1.35],[1.3,.8],[1,1.4,.9],[1.2,.85,1.1],[1,1.15,1,1.15,1]][Math.floor(r()*5)],dur=.2+r()*.2+.05*st,du=[.125,.25,.5][Math.floor(r()*3)],vr=6+r()*12,vd=.01+r()*.04,t=a.currentTime+.02,v=(vol||1)*.11;
 const mk=(det,wave,vv)=>{const o=a.createOscillator(),g=a.createGain();if(SND.pw[wave])o.setPeriodicWave(SND.pw[wave]);else o.type=wave;o.detune.value=det;
  pts.forEach((p,i)=>{const tt=t+dur*i/(pts.length-1);if(i===0)o.frequency.setValueAtTime(base*p,tt);else o.frequency.linearRampToValueAtTime(base*p,tt)});
  const l=a.createOscillator(),lg=a.createGain();l.frequency.value=vr;lg.gain.value=base*vd;l.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vv,t+.02);g.gain.setValueAtTime(vv,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(SND.fx||SND.master);o.start(t);o.stop(t+dur+.03);l.start(t);l.stop(t+dur+.03)};
 mk(0,du,v);mk(corrupt?35:-1200,'triangle',v*.7);
 if(corrupt){const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=SND.noise;fl.type='bandpass';fl.frequency.value=base*2;g.gain.setValueAtTime(v*.5,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(SND.fx||SND.master);s.start(t);s.stop(t+dur)}}
function ambientCry(dt){G.cryT=(G.cryT==null?rnd(2,4):G.cryT)-dt;if(G.cryT>0)return;G.cryT=rnd(5,6.5);const r=R(),c=r.enemies.filter(e=>e.kind==='mon'&&!e.under&&e.hp>0);if(r.wild&&!r.cap)c.push(r.wild);if(!c.length)return;
 const e=pick(c),wild=e===r.wild;cry(sp(e.id),!wild,wild?1:.8);txt(e.x+12,e.y-e.r-12,'♪',wild?'#f2c14e':'#c49bff')}
function musicWant(){const m=G.mode;SND.bpmK=1;SND.intense=false;if(!G.team)return m==='quit'?null:'menu';if(m==='over')return performance.now()-(G.overT||0)>4300?'defaite':null;if(m==='win')return'victoire';if(m==='intro')return null;if(m==='descend'&&!(G.desc&&G.desc.t>=DESC_OPEN))return null;const r=G.rooms&&R();if(!r)return'cave';
 if(m==='cine'||G.floor>=9){if(r.type==='final'&&r.boss&&r.boss.final&&r.boss.ph!=='wait'&&r.boss.ph!=='done'){const tr=r.enemies.find(e=>e.kind==='trainer');SND.bpmK=tr&&tr.cph===3?1.2:tr&&tr.cph===2?1.1:1;return'chef'}return'porte'}
 if(r.type==='boss'&&r.boss&&r.boss.ph!=='done'&&r.boss.ph!=='wait')return'boss:'+(r.boss.bk||'brute');
 if(r.wild)return'battle';if(r.type==='shop')return'shop';if(r.type==='fusion')return'fusion';if(r.type==='secret'||r.type==='autel')return'secret';if(r.type==='arene'&&r.ar&&r.ar.ph==='fight')return'arene';
 SND.intense=!r.cleared&&r.enemies.some(e=>e.hp>0);const b=biomeOf(G.floor);return b==='grotte'?'cave':b}
function audioUnlock(){audioInit();if(SND.ctx&&SND.ctx.state==='suspended')SND.ctx.resume().catch(()=>{})}
window.addEventListener('pointerdown',audioUnlock);window.addEventListener('keydown',audioUnlock);
document.addEventListener('visibilitychange',()=>{if(!SND.ctx)return;if(document.hidden)SND.ctx.suspend().catch(()=>{});else SND.ctx.resume().catch(()=>{})});
function toggleMusic(){if(OPT.mv>0){OPT.mvPrev=OPT.mv;OPT.mv=0}else OPT.mv=OPT.mvPrev||1;if(!SND.on)SND.on=true;saveAudio();saveOpts();if(G.team&&G.mode==='play')txt(P.x,P.y-40,OPT.mv>0?'Musique activée':'Musique coupée','#b3a6c6')}
