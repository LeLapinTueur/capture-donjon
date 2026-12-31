/* Capture Donjon — jeu/da-carnet.js */
/* DA du carnet (bestiaire et encyclopédie) : couleur de rareté et chromatique sur les cartes, jauges de progression.
   Le style lui-même est dans index.html (bloc « DA du carnet »). */
{const o=updateCard;updateCard=function(id){o(id);const b=grid.querySelector(`[data-id="${id}"]`);if(!b)return;const d=sp(id),rv=revealed(id);
 if(seenMon(id)&&d.type==='tenebres')b.querySelector('.tg').style.color='#a99bd8';/* la couleur du type est trop sombre sur la carte */
 b.style.setProperty('--tc',rv&&TIERS[d.tier]?TIERS[d.tier].c:'#8a8aa2');b.classList.toggle('shiny',!!(rv&&Store.shiny&&Store.shiny[id]))}}
function carnetGauges(){try{const nc=dexGen===2?dex2Nb(Store.caught)/G2N.length:dexNb(Store.caught)/151;const dx=document.getElementById('dex');if(dx)dx.querySelector('.dexhead').style.setProperty('--p',nc.toFixed(3));
 const cats=encyCats(),kn=Store.know||{};let tot=0,got=0;for(const c of cats){tot+=c.list.length;got+=c.list.filter(e=>kn[e.key]).length}const en=document.getElementById('encyclo');if(en)en.querySelector('.dexhead').style.setProperty('--p',tot?(got/tot).toFixed(3):0)}catch(_){}}
{const o=updCount;updCount=function(){o();carnetGauges()}}
{const o=encyRender;encyRender=function(){o();carnetGauges()}}
