/* Capture Donjon — jeu/musiques.js */
/* ================= musiques longues =================
   Chaque morceau garde son thème (partie A, écrite près de son moteur) et reçoit ici une deuxième partie (B : autre
   mélodie, parfois un autre timbre) et un passage calme (C : batterie légère, basse posée, son doux).
   Une boucle dure de 30 à 45 s. L'ordre des parties change à chaque tour (T.form), le premier commence par A.
   Écriture : une mesure = accord | 8 croches | 4 noires de contre-chant (facultatif). « . » tient la note, « - » se tait.
   Le moteur (jeu/audio.js) lit T.sec (parties), T.form (ordres possibles), et sur chaque mesure calm (passage calme)
   et lw (timbre de la mélodie). */
const MUSX=(s,k)=>s.trim().split(/\s+/).flatMap(x=>[x,...Array(k-1).fill(x==='-'?'-':'.')]);
const musBars=(L,o)=>L.trim().split('\n').map(l=>{const[c,m,k]=l.split('|').map(x=>x.trim());return{c,t:MUSX(m,2),cm:k?MUSX(k,4):null,...o}});
function musLong(name,B,C,o={}){const T=TRK[name],A=T.bars,b=musBars(B,o.lb!=null?{lw:o.lb}:{}),c=musBars(C,{calm:true,lw:o.lc!=null?o.lc:'triangle'});const at=(n,l)=>l.map((_,i)=>n+i);
 T.sec=[at(0,A),at(A.length,b),at(A.length+b.length,c)];T.bars=[...A,...b,...c];T.form=o.form||[[0,1,2],[0,2,1],[1,2,0]]}
/* ---- accueil ---- */
musLong('menu',`F|A5 . C6 . F6 . E6 D6|F4 . A4 .
G|D6 . B5 . G5 . B5 D6|G4 . B4 .
Em|E6 . D6 B5 G5 . B5 .|E4 . G4 .
Am|C6 . B5 A5 E5 . . .|A4 . C5 .
F|F5 A5 C6 . A5 . F6 .|F4 . A4 .
G|E6 . D6 . B5 . D6 .|G4 . D5 .
C|E6 . G6 . E6 D6 C6 .|E4 . G4 .
G|D6 . . . B5 . - -|D4 . G4 .`,`Am|A5 . . . E5 . . .
F|C6 . . . A5 . . .
C|G5 . . . E5 . G5 .
G|D5 . . . G5 . B5 .`,{lb:.5});
/* ---- couches ---- */
musLong('mousse',`Dm|D6 . A5 . F5 . A5 .|D4 . F4 .
Bb|Bb5 . D6 . F6 . D6 .|Bb4 . D5 .
F|C6 . A5 . C6 . F5 .|A4 . C5 .
C|E5 . G5 . C6 . . -|G4 . E4 .`,`Bb|D5 . . . F5 . . .
F|A5 . . . . . G5 F5
Gm|G5 . . . Bb5 . A5 .
C|G5 . . . . . - -`,{lb:.5,form:[[0,1,2],[0,2,1],[2,0,1]]});
musLong('cristal',`G|G5 . B5 . D6 . G6 .|G4 . B4 .
D|F#6 . D6 . A5 . . .|F#4 . A4 .
Am|E6 . C6 . A5 . C6 .|A4 . E5 .
B|B5 . D#6 . F#6 . . -|B4 . D#5 .`,`Em|E5 . . . B5 . . .
C|G5 . . . . . E5 .
Am|A5 . . . E6 . . .
B|D#6 . . . B5 . - -`,{lb:.25,form:[[0,1,2],[0,2,1],[2,0,1]]});
musLong('volcan',`Bb|Bb5 . Bb5 D6 F6 . D6 .|Bb4 . D5 .
C|C6 . C6 E6 G6 . E6 .|C5 . E5 .
Dm|A6 . F6 . D6 . F6 .|D5 . A4 .
Dm|E6 . D6 C6 A5 . . -|D5 . F5 .
Gm|G5 . Bb5 . D6 Bb5 G5 .|G4 . Bb4 .
Bb|F5 . Bb5 . D6 Bb5 F5 .|F4 . Bb4 .
A|E5 . A5 . C#6 A5 E6 .|E4 . A4 .
A|C#6 . . . E6 . . -|A4 . C#5 .`,`Dm|D5 . . . F5 . . .
Gm|G5 . . . F5 . D5 .
Bb|F5 . . . D5 . F5 .
A|E5 . . . C#5 . - -`,{lb:.25});
musLong('base',`Ab|C6 . C6 Bb5 Ab5 . C6 .|Ab4 . C5 .
Bb|D6 . D6 C6 Bb5 . F5 .|Bb4 . D5 .
Cm|Eb6 . D6 C6 G5 . . .|G4 . Eb5 .
Cm|G5 Ab5 G5 F5 Eb5 . - -|C5 . G4 .
Fm|F5 . Ab5 . C6 . Ab5 .|F4 . Ab4 .
Cm|Eb5 . G5 . C6 . G5 .|G4 . C5 .
Ab|Ab5 . C6 . Eb6 . C6 .|Ab4 . Eb5 .
G|D6 . B5 . G5 . - -|B4 . D5 .`,`Cm|C5 . . . G5 . . .
Fm|Ab5 . . . F5 . . .
Ab|Eb5 . . . C5 . Eb5 .
G|D5 . . . B4 . - -`,{lb:.5});
/* ---- lieux ---- */
musLong('shop',`Bb|D6 . F6 D6 Bb5 . D6 .|Bb4 . F4 .
F|C6 . A5 C6 F5 . . -|A4 . C5 .
Gm|Bb5 . D6 Bb5 G5 . Bb5 .|G4 . D5 .
C|C6 . G5 . E5 . - -|E4 . G4 .
Bb|F5 G5 Bb5 . D6 . Bb5 .|D4 . F4 .
F|A5 . C6 . F6 . C6 .|C5 . A4 .
C|E6 . D6 C6 Bb5 . G5 .|G4 . Bb4 .
F|A5 . F5 . F5 . - -|A4 . F4 .`,`Dm|A5 . . . F5 . . .
Bb|D5 . . . F5 . G5 .
F|A5 . . . C6 . A5 .
C|G5 . . . E5 . - -`,{lb:.5});
musLong('secret',`Gm|D6 . . . Bb5 . . .
Dm|A5 . . . F5 . . .`,`Bb|D5 . . . . . F5 .
A|E5 . . . C#5 . - -`,{form:[[0,1,2],[1,0,2],[0,2,1]]});
musLong('fusion',`Dm|F6 . D6 . A5 . D6 .|D4 . F4 .
Am|E6 . C6 . A5 . . .|A4 . C5 .
F|C6 . D6 . C6 A5 F5 .|F4 . A4 .
E|B5 . G#5 . E5 . - -|G#4 . B4 .`,`Am|E5 . . . A5 . . .
F|F5 . . . C6 . . .
Dm|D5 . . . A5 . . .
E|G#5 . . . . . - -`,{lb:.5,form:[[0,1,2],[0,2,1],[2,0,1]]});
/* ---- combats ---- */
musLong('battle',`C|G5 . E5 G5 C6 . G5 .|C4 . E4 .
D|A5 . F#5 A5 D6 . A5 .|D4 . F#4 .
Em|B5 . G5 B5 E6 . B5 .|E4 . G4 .
Em|G6 . F#6 E6 B5 . . -|E4 . B4 .
C|E6 . D6 C6 G5 . C6 .|C5 . G4 .
D|F#6 . E6 D6 A5 . D6 .|D5 . A4 .
Am|E6 . C6 . A5 C6 E6 .|A4 . C5 .
B|F#6 . D#6 . B5 . D#6 .|B4 . D#5 .`,`Em|E5 . . . B5 . . .
C|C6 . . . G5 . . .
Am|A5 . . . E5 . G5 .
B|F#5 . . . D#5 . . .
Em|G5 . . . E5 . B5 .
C|E6 . . . C6 . . .
Am|A5 . B5 . C6 . E6 .
B|D#6 . F#6 . B6 . - -`,{lb:.5});
musLong('boss',`Dm|D6 . F6 D6 A5 . D6 .|D4 . F4 .
Am|C6 . E6 C6 A5 . . .|A4 . E5 .
Dm|F6 . E6 D6 A5 . F6 .|D5 . A4 .
E|E6 . B5 . G#5 B5 E6 .|E4 . G#4 .
F|A5 C6 F6 . C6 . A5 .|F4 . C5 .
G|B5 D6 G6 . D6 . B5 .|G4 . D5 .
Am|C6 E6 A6 . E6 . C6 .|A4 . E5 .
E|B6 . G#6 . E6 . - -|B4 . E5 .`,`Am|A4 . . . E5 . . .
F|F5 . . . C5 . . .
Dm|D5 . . . A5 . F5 .
E|E5 . . . B4 . . .
Am|C5 . . . A5 . . .
F|A5 . . . C6 . . .
G|B5 . . . D6 . . .
E|E6 . . . G#6 . - -`,{lb:.5,lc:.125});
musLong('arene',`G|B5 . D6 . G6 . D6 .
A|C#6 . E6 . A6 . E6 .
Bm|D6 . F#6 . B6 . F#6 .
Bm|A6 . F#6 . D6 . - -
Em|G5 B5 E6 . B5 G5 B5 .
Bm|F#5 B5 D6 . B5 F#5 B5 .
G|G5 B5 D6 . G6 . D6 .
F#|F#6 . C#6 . A#5 . C#6 .`,`Bm|B4 . . . F#5 . . .
G|D5 . . . B4 . D5 .
A|E5 . . . C#5 . E5 .
F#|F#5 . . . C#5 . . .
Bm|B5 . . . F#5 . . .
G|G5 . . . D6 . . .
A|A5 . C#6 . E6 . A6 .
F#|A#6 . . . F#6 . - -`,{lb:.25});
musLong('chef',`Am|E6 . C6 . A5 . C6 E6|A4 . E5 .
Em|G6 . E6 . B5 . . .|G4 . B4 .
Am|A6 . G6 E6 C6 . E6 .|C5 . A4 .
B|F#6 . D#6 . B5 . - -|F#4 . B4 .
C|C6 . E6 . G6 . E6 C6|C5 . E5 .
D|D6 . F#6 . A6 . F#6 D6|D5 . F#5 .
Em|B6 . A6 G6 E6 . G6 .|E5 . G5 .
B|F#6 . . . D#6 . B5 .|D#5 . F#5 .`,`Em|E4 . . . B4 . . .
C|G4 . . . E5 . . .
Am|C5 . . . A4 . . .
B|B4 . . . F#5 . . .
Em|G5 . . . E5 . B5 .
C|C6 . . . G5 . . .
D|A5 . . . D6 . F#6 .
B|B6 . . . F#6 . - -`,{lb:.25,lc:.5});
/* ---- légendaires et Croo ---- */
musLong('petaix',`Gm|G5 . Bb5 G5 D6 . Bb5 .
Dm|F5 . A5 F5 D6 . A5 .
Bb|Bb5 . D6 Bb5 F6 . D6 .
A|E6 . C#6 . A5 . - -
Gm|Bb5 D6 G6 . F6 . D6 .
Dm|A5 D6 F6 . E6 . D6 .
C|G5 C6 E6 . D6 . C6 .
A|C#6 . E6 . A6 . - -`,`Dm|D5 . . . A5 . . .
Bb|F5 . . . D5 . F5 .
Gm|G5 . . . Bb5 . . .
A|A5 . . . . . - -`,{lb:.25});
musLong('oumoark',`Am|A5 . C6 . E6 . C6 A5
Em|G5 . B5 . E6 . B5 G5
Am|C6 . E6 . A6 . E6 C6
B|B5 . F#6 . D#6 . - -
C|E6 E6 . G6 E6 . C6 .
D|F#6 F#6 . A6 F#6 . D6 .
Em|G6 G6 . B6 G6 . E6 .
B|F#6 . D#6 . B5 . - -`,`Em|E5 . . . B5 . . .
C|G5 . . . E5 . . .
Am|A5 . . . C6 . . .
B|B5 . . . D#6 . - -`,{lb:.5});
musLong('quazuix',`C|E6 . G6 . E6 C6
G|D6 . B5 . G5 .
Dm|F6 . A6 . F6 D6
Am|E6 . C6 . A5 .
F|C6 . F6 . A6 .
C|G6 . E6 . C6 .
E|B5 . E6 . G#6 .
Am|A6 . . . - -`,`Am|A5 . . . . .
F|C6 . . . A5 .
Dm|D6 . . . . .
E|B5 . . . G#5 .
Am|E5 . . . A5 .
F|F5 . . . C6 .
E|E6 . . . D6 .
Am|C6 . . . - -`,{form:[[0,1,0,2],[0,2,0,1],[1,0,2,0]]});
musLong('lupior2',`Am|E6 . C6 A5 E5 . A5 .|A3 . C4 .
Em|B5 . G5 E5 B4 . E5 .|E4 . G4 .
C|G5 . C6 . E6 . D6 C6|C4 . E4 .
B|D#6 . F#6 . B5 . - -|B3 . D#4 .
Am|A5 C6 E6 . C6 . A5 .|A3 . E4 .
Em|G5 B5 E6 . B5 . G5 .|E4 . B4 .
F|A5 C6 F6 . E6 . C6 .|F4 . A4 .
B|B5 . D#6 . F#6 . - -|B4 . F#4 .`,`Em|B4 . . . E5 . . .
C|G5 . . . F#5 . . .
Am|E5 . . . C5 . . .
B|D#5 . . . . . - -`,{lb:.25});
musLong('lupior3',`Am|A5 . A5 C6 E6 . D#6 .
Em|E6 . B5 . G5 . F#5 .
F|F5 . F5 A5 C6 . B5 .
B|B5 . D#6 . F#6 . F6 .
C|E6 G6 . E6 C6 . G5 .
B|D#6 F#6 . D#6 B5 . F#5 .
Am|C6 E6 . A6 G#6 . A6 .
B|B6 . A6 . F#6 . D#6 .`,`Em|E5 . . . G5 . . .
F|A5 . . . F5 . . .
Em|B5 . . . G5 . . .
B|F#5 . . . D#5 . . .
Am|A5 . . . C6 . . .
F|C6 . . . A5 . . .
Em|G5 . . . B5 . E6 .
B|D#6 . . . F#6 . - -`,{lb:.25,lc:.125});
musLong('croo',`F|A5 F5 A5 C6 F6 . C6 .
C|G5 E5 G5 C6 E6 . C6 .
Dm|A5 F5 A5 D6 F6 . D6 .
G|B5 . D6 . G6 . - -
F|F6 E6 D6 C6 A5 . C6 .
C|E6 D6 C6 G5 E5 . G5 .
G|D6 C6 B5 A5 G5 . B5 .
C|C6 . E6 . C6 . - -`,`Am|C6 . . . A5 . . .
F|A5 . . . C6 . . .
C|G5 . . . E5 . . .
G|D5 . G5 . B5 . - -`);
