/* Capture Donjon — jeu/bestiaire2.js */
/* ================= bestiaire de la génération 2 =================
   Un onglet à part, avec son compteur sur 105 : les 151, leurs succès et leurs jauges ne changent pas.
   L'onglet se montre quand la route 2 se devine (les trois oiseaux capturés), dès qu'une créature de la génération 2 est connue,
   ou à la personne qui a créé le jeu. Rien n'est noté en mode test. L'apparence de ces créatures ne se modifie pas.
   La grille n'est fabriquée que pour l'onglet ouvert : rien de plus au démarrage. */
const dex2Nb=o=>G2N.reduce((n,i)=>n+(o&&o[i]?1:0),0);
const dex2On=()=>Store.owner||pasOiseaux()||G2N.some(seenMon);
/* fiche d'une créature des 151 : sa nouvelle évolution ne se montre qu'une fois rencontrée */
function dex2Vu(id){let a=id;for(let k=0;k<4&&a;k++){if(G2EV[a])return seenMon(G2EV[a]);const q=EVO[a];a=q&&q.stage<q.len&&EVO[a+1]&&EVO[a+1].root===q.root?a+1:0}return false}
function dexTab(g){g=g===2&&dex2On()?2:1;$('dexG1').setAttribute('aria-pressed',g===1);$('dexG2').setAttribute('aria-pressed',g===2);if(g===dexGen)return;dexGen=g;
 $('dex').classList.toggle('g2',g===2);$('dexLes').textContent=g===2?`Les ${G2N.length} créatures de la route 2.`:'Les 151 créatures de la grotte.';
 $('fTier').value='';$('fMod').checked=false;for(const o of $('fTier').options)o.hidden=g===2&&!!o.value&&!G2N.some(i=>sp(i).tier===o.value);
 buildGrid();updCount()}
$('dexG1').addEventListener('click',()=>dexTab(1));$('dexG2').addEventListener('click',()=>dexTab(2));
{const o=updCount;updCount=function(){o();$('dexGens').hidden=!dex2On();if(dexGen!==2)return;if(!dex2On()){dexTab(1);return}
 const s={...Store.seen,...Store.caught};$('dexCount').textContent=`Sauvegarde ${Store.slot} · ${dex2Nb(s)}/${G2N.length} rencontrées · ${dex2Nb(Store.caught)}/${G2N.length} capturées`}}
/* sur la route 2, le bestiaire s'ouvre sur sa page */
{const o=openPanel;openPanel=function(t){updCount();if(t==='dex')dexTab(inRun()&&rtOn()?2:inRun()?1:dexGen);o(t)}}
/* menus : le second compteur, une fois qu'il y a quelque chose à compter */
const dex2Txt=()=>{const n=dex2Nb(Store.caught);return n?` · ${n}/${G2N.length} gén. 2`:''};
for(const k of['pause','slotmenu']){const o=MENUS[k];MENUS[k]=()=>{const L=o(),b=L.find(x=>x.t==='Bestiaire');if(b&&b.sub)b.sub=b.sub.replace(/ capturées.*$/,m=>dex2Txt()?dex2Txt():m);return L}}
/* les géants et les créatures du dresseur perdu comptent comme rencontrés */
{const o=gtFoe;gtFoe=function(id){const r=o(id);if(rtOn()){const n=GTD[id]&&GTD[id].n,k=G2N.find(i=>sp(i).name===n);if(k)markSeen(k)}return r}}
