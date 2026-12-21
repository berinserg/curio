/* =====================================================================
   CURIO · VÉRIFICATEUR DE CONTENU
   Usage : node outils/verifier.js            (vérifie socle + tous les lots)
           node outils/verifier.js fichier.js (vérifie en plus un lot pas encore ajouté)
   Ne modifie rien. Affiche les ERREURS (à corriger avant de publier)
   et les AVERTISSEMENTS (à relire).
   ===================================================================== */
const fs=require("fs"),path=require("path"),vm=require("vm");
const ROOT=path.join(__dirname,"..");
/* Le code de l'app est dans js/ (voir CLAUDE.md) : on lit tous ses fichiers */
const html=fs.readdirSync(path.join(ROOT,"js")).filter(f=>f.endsWith(".js")).map(f=>fs.readFileSync(path.join(ROOT,"js",f),"utf8")).join("\n");
/* Référentiels lus dans l'app elle-même, pour rester à jour */
const grab=(re)=>{const m=html.match(re);return m?m[1]:""};
const DOM=[...grab(/const DOMAIN_GROUPS=\[([\s\S]*?)\n\];/).matchAll(/\["([a-z]+)","/g)].map(m=>m[1]).filter(k=>k.length>1);
const EP=[...grab(/const EPOCHS=\[([\s\S]*?)\];/).matchAll(/\["([a-z]+)","/g)].map(m=>m[1]);
const ICO=[...grab(/const ICO=\{([\s\S]*?)\n\};/).matchAll(/(?:^|[\n,])\s*([a-z0-9]+)\s*:\s*\(\)/g)].map(m=>m[1]);
const SCN=["g_hero","g_vs","g_cycle","g_steps","g_count","g_dots","g_time","g_ripple","g_bars","g_gauge","g_orbit","g_quote"];
const SKILLS=["dates","ordre","personnages","mecanismes","vocabulaire","lieux"];
const DIRS=["passe","present","futur"];

/* Charge le contenu comme le fait l'app : socle, puis les lots listés dans lots.js, puis le fichier donné */
const ctx={console};vm.createContext(ctx);
const run=(f,label)=>{const code=fs.readFileSync(f,"utf8");try{vm.runInContext(code,ctx,{filename:label})}catch(e){console.log("ERREUR  "+label+" : le fichier ne se lit pas ("+e.message+")");process.exit(1)}};
run(path.join(ROOT,"contenu/socle.js"),"socle.js");
let lots=[];try{const L=fs.readFileSync(path.join(ROOT,"contenu/lots.js"),"utf8");const m=L.match(/^const LOTS=\[([\s\S]*?)\]/m);if(m)lots=[...m[1].matchAll(/"([^"]+)"/g)].map(x=>x[1])}catch(e){}
lots.forEach(n=>{const f=path.join(ROOT,"contenu","lot-"+n+".js");if(!fs.existsSync(f)){console.log("ERREUR  lots.js annonce lot-"+n+".js, mais ce fichier n'existe pas");process.exitCode=1}else run(f,"lot-"+n+".js")});
if(fs.existsSync(path.join(ROOT,"contenu/glossaire.js")))run(path.join(ROOT,"contenu/glossaire.js"),"glossaire.js");
const extra=process.argv[2];if(extra)run(path.resolve(extra),path.basename(extra));
const F=vm.runInContext("FULL_LESSONS",ctx),O=vm.runInContext("OLD_LESSONS",ctx),W=vm.runInContext("SEMAINES",ctx);
const DS=vm.runInContext("typeof DOSSIERS==='undefined'?[]:DOSSIERS",ctx);

let E=0,A=0;const err=(id,m)=>{E++;console.log("ERREUR  ["+id+"] "+m)},warn=(id,m)=>{A++;console.log("À RELIRE ["+id+"] "+m)};
const isStr=v=>typeof v==="string"&&v.trim().length>0,arr=(v,n)=>Array.isArray(v)&&(n===undefined||v.length>=n);
const ids=new Set(O.map(o=>o.id)),seen=new Set();
F.forEach(l=>{const id=l&&l.id||"?";
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))err(id,"id invalide : minuscules, chiffres et tirets seulement (ex. « grande-muraille »)");
 if(seen.has(id))err(id,"cet id existe déjà : chaque leçon doit avoir un id unique, jamais réutilisé");seen.add(id);ids.add(id);
 if(!DIRS.includes(l.dir))err(id,"dir doit valoir passe, present ou futur");
 if(l.full!==true)err(id,"full doit valoir true");
 if(!arr(l.tags,1))err(id,"tags manquants");else l.tags.forEach(t=>{if(!DOM.includes(t))err(id,"tag inconnu « "+t+" » (possibles : "+DOM.join(", ")+")")});
 if(l.epochs!==undefined){if(!Array.isArray(l.epochs))err(id,"epochs doit être une liste");else l.epochs.forEach(e=>{if(!EP.includes(e))err(id,"époque inconnue « "+e+" » (possibles : "+EP.join(", ")+")")})}
 if(l.dir==="passe"&&!(l.epochs||[]).length)warn(id,"leçon du passé sans époque (epochs)");
 ["title","hook","know","more","today","model"].forEach(k=>{if(!isStr(l[k]))err(id,k+" manquant")});
 if(isStr(l.title)&&l.title.length>48)warn(id,"titre long ("+l.title.length+" caractères, idéal ≤ 40)");
 if(isStr(l.hook)&&l.hook.length>110)warn(id,"accroche longue ("+l.hook.length+" caractères, idéal ≤ 90)");
 if(!arr(l.read,5)||l.read.length>6)err(id,"read : 5 ou 6 parties [titre, texte]");else if(l.read.length<6)warn(id,"NIVEAU : 6 parties de lecture attendues (référence Gutenberg)");else l.read.forEach((r,i)=>{if(!arr(r,2)||!isStr(r[0])||!isStr(r[1]))err(id,"read["+i+"] doit être [\"Titre\",\"Texte\"]");else if(r[1].length<200)warn(id,"read["+i+"] court ("+r[1].length+" caractères)")});
 {const rd=(l.read||[]).reduce((a,r)=>a+((r&&r[1])||"").length,0);if(rd&&rd<1900)warn(id,"NIVEAU : lecture courte ("+rd+" caractères, environ 2 200 attendus)")}
 if(!arr(l.keys,4))err(id,"keys : 4 points clés");else if(l.keys.some(Array.isArray)){if(l.keys.length!==4||!l.keys.every(k=>Array.isArray(k)&&k.length===2&&isStr(k[0])&&isStr(k[1])))err(id,"keys : fiche mémo = 4 lignes [\"repère\",\"texte\"]");else{if(l.keys[3][0]!=="À ne pas confondre")err(id,"keys : la 4e ligne doit être « À ne pas confondre »");l.keys.forEach(k=>{if(k[0].length>20)warn(id,"keys : repère long « "+k[0]+" » (≤ 20)");if(k[1].length>95)warn(id,"keys : texte long « "+k[1].slice(0,30)+"… » (≤ 95)")})}}else warn(id,"keys : ancien format, à convertir en fiche mémo");
 if(!arr(l.words,3))err(id,"words : 3 mots [\"Mot\",\"Définition\"]");else l.words.forEach((w,i)=>{if(!arr(w,2))err(id,"words["+i+"] doit être [\"Mot\",\"Définition\"]")});
 /* Mots expliqués : gloss:[["forme exacte dans le texte","Définition simple.","Ce que ça veut dire dans la leçon."]] (2 à 5) */
 {const G=l.gloss||vm.runInContext("typeof GLOSS==='undefined'?{}:GLOSS",ctx)[id];
  if(!arr(G,2))warn(id,"gloss : 2 à 5 mots expliqués attendus [\"forme\",\"définition\",\"contexte\"]");
  else{if(G.length>5)warn(id,"gloss : "+G.length+" mots, 5 maximum pour ne pas surcharger");
   const T=[...(l.read||[]).map(r=>r&&r[1]),l.know,l.today,l.more].filter(Boolean).join("\n");
   G.forEach((g,i)=>{if(!arr(g,3)||!g.every(isStr))return err(id,"gloss["+i+"] doit être [\"forme\",\"définition\",\"contexte\"]");
    if(!new RegExp("(^|[^\\p{L}\\p{N}])"+g[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}\\p{N}])","iu").test(T))err(id,"gloss : « "+g[0]+" » introuvable tel quel dans le texte de la leçon")})}}
 if(!arr(l.tell,3))err(id,"tell : 3 anecdotes à raconter");
 if(!arr(l.check,3))err(id,"check : 3 idées [\"Idée\",[\"mot-clé\",…]] pour corriger le résumé");else l.check.forEach((c,i)=>{if(!arr(c,2)||!isStr(c[0])||!arr(c[1],2))err(id,"check["+i+"] doit être [\"Idée\",[\"motclé1\",\"motclé2\",…]]");else c[1].forEach(k=>{if(k!==k.toLowerCase())warn(id,"check["+i+"] : mot-clé « "+k+" » à écrire en minuscules")})});
 if(!arr(l.related))err(id,"related : liste (même vide) d'ids de leçons proches");
 const w=l.word||{};["w","nat","def","ex","q","e"].forEach(k=>{if(!isStr(w[k]))err(id,"word."+k+" manquant")});
 if(!arr(w.syn,2))err(id,"word.syn : 2 ou 3 synonymes");if(!arr(w.o,3)||typeof w.a!=="number"||w.a<0||w.a>=(w.o||[]).length)err(id,"word.o / word.a : 3 choix et l'index de la bonne réponse");
 if(isStr(w.q)&&!w.q.includes("___"))err(id,"word.q doit contenir ___ à l'endroit du mot");
 /* Vidéo */
 if(!arr(l.story,8)||l.story.length>10)err(id,"story : 8 à 10 scènes");else{if(l.story.length<10)warn(id,"NIVEAU : 10 scènes de vidéo attendues (référence Gutenberg)");
  l.story.forEach((s,i)=>{const at="story["+i+"]";
   if(s.y!=="scene")err(id,at+" : y doit valoir \"scene\"");
   if(!SCN.includes(s.sc))err(id,at+" : scène inconnue « "+s.sc+" » (possibles : "+SCN.join(", ")+")");
   ["k","big","v"].forEach(k=>{if(!isStr(s[k]))err(id,at+"."+k+" manquant")});
   if(isStr(s.big)&&s.big.length>30)warn(id,at+".big long ("+s.big.length+" caractères, idéal ≤ 24)");
   if(isStr(s.v)&&s.v.length>330)warn(id,at+".v long pour la voix ("+s.v.length+" caractères)");
   if(s.ask!==undefined){const a=s.ask;if(i===0||!arr(a,3)||!isStr(a[0])||!arr(a[1],3)||a[1].length!==3||!a[1].every(isStr)||!(a[2]>=0&&a[2]<3))err(id,at+".ask : [\"Question\",[3 choix],index], jamais sur la 1re scène");else if(a[1].some(o=>o.length>28))warn(id,at+".ask : choix longs (≤ 28)")}
   const p=s.p||{};const ico=x=>{if(x&&!ICO.includes(x))warn(id,at+" : icône « "+x+" » inconnue, l'app mettra une ampoule")};
   if(s.sc==="g_hero"){ico(p.i);if(!arr(p.tags,1))err(id,at+" g_hero : p.tags (1 ou 2 étiquettes)")}
   if(s.sc==="g_vs"){if(!arr(p.a,3)||!arr(p.b,3))err(id,at+" g_vs : p.a et p.b = [\"Titre\",\"Sous-titre\",\"icône\"]");else{ico(p.a[2]);ico(p.b[2])}}
   if(s.sc==="g_cycle"){if(!arr(p.items,3)||p.items.length>4)err(id,at+" g_cycle : p.items, 3 ou 4 éléments (au-delà, ils ne s'affichent pas)");ico(p.i)}
   if(s.sc==="g_steps"&&(!arr(p.items,3)||p.items.length>5))err(id,at+" g_steps : p.items, 3 à 5 étapes");
   if(s.sc==="g_count"){ico(p.i);if(typeof s.count!=="number")warn(id,at+" g_count : pas de count, le grand nombre ne sera pas animé");if(typeof p.pct!=="number")err(id,at+" g_count : p.pct (0 à 100) manquant")}
   if(s.sc==="g_dots"&&(typeof p.k!=="number"||typeof p.total!=="number"||p.k>p.total||p.total>100))err(id,at+" g_dots : p.k ≤ p.total ≤ 100 (nombres)");
   if(s.sc==="g_time"){if(!arr(p.items,3)||p.items.length>5||p.items.some(x=>!arr(x,2)))err(id,at+" g_time : p.items = [[\"date\",\"légende\"],…] (3 à 5)");else if(typeof p.hl!=="number"||p.hl>=p.items.length)err(id,at+" g_time : p.hl = index de l'élément mis en avant")}
   if(s.sc==="g_bars"){if(!arr(p.items,2)||p.items.length>5||p.items.some(x=>!arr(x,2)||typeof x[1]!=="number"))err(id,at+" g_bars : p.items = [[\"légende\",nombre,\"texte affiché\"],…] (2 à 5)");else if(typeof p.hl!=="number"||p.hl>=p.items.length)err(id,at+" g_bars : p.hl = index de la barre mise en avant")}
   if(s.sc==="g_gauge"&&(typeof p.v!=="number"||p.v<0||p.v>1||!isStr(p.l)||!isStr(p.r)))err(id,at+" g_gauge : p.v entre 0 et 1 (ex. 0.33), p.l et p.r (légendes gauche/droite)");
   if(s.sc==="g_orbit"){if(!isStr(p.c)||!isStr(p.s))err(id,at+" g_orbit : p.c (icône au centre), p.s (icône en orbite), p.t (légende)");else{ico(p.c);ico(p.s)}}
   if(s.sc==="g_ripple"&&!isStr(p.label))err(id,at+" g_ripple : p.label");
   if(s.sc==="g_quote"&&(!isStr(p.t)||!isStr(p.who)))err(id,at+" g_quote : p.t (citation) et p.who (auteur)");
  });
  if(!l.story.some(s=>s.ask))warn(id,"NIVEAU : une question « À ton avis ? » attendue dans la vidéo (ask)");
  const kinds=new Set(l.story.map(s=>s.sc));if(kinds.size<7)warn(id,"NIVEAU : vidéo peu variée, "+kinds.size+" types de scènes (7 attendus)");
 }
 /* Exercices */
 const exOk=(x,at,skillNeeded)=>{if(!x||!["qcm","vf","ordre","paires","trous"].includes(x.t)){err(id,at+" : type t inconnu (qcm, vf, ordre, paires, trous)");return}
  if(skillNeeded&&!SKILLS.includes(x.k))err(id,at+" : compétence k inconnue (possibles : "+SKILLS.join(", ")+")");
  if(!isStr(x.q))err(id,at+" : question q manquante");if(!isStr(x.e))err(id,at+" : explication e manquante");
  if(x.t==="qcm"||x.t==="trous"){if(!arr(x.o,3)||x.o.length>4)err(id,at+" : o = 3 ou 4 choix");else if(typeof x.a!=="number"||x.a<0||x.a>=x.o.length)err(id,at+" : a = index (0, 1, 2…) de la bonne réponse");else if(new Set(x.o).size!==x.o.length)err(id,at+" : deux choix identiques")}
  if(x.t==="trous"&&isStr(x.q)&&!x.q.includes("___"))err(id,at+" : une question à trous doit contenir ___");
  if(x.t==="vf"&&typeof x.a!=="boolean")err(id,at+" : a doit valoir true ou false");
  if(x.t==="ordre"&&(!arr(x.items,3)||x.items.length>5))err(id,at+" : items = 3 à 5 éléments, déjà dans le bon ordre");
  if(x.t==="paires"&&(!arr(x.pairs,3)||x.pairs.some(p=>!arr(p,2))))err(id,at+" : pairs = [[\"gauche\",\"droite\"],…] (3 ou 4)")};
 if(!arr(l.ex,8))err(id,"ex : 8 exercices (les 3 premiers servent au format 5 min, les 6 premiers au format 10 min)");else{
  l.ex.forEach((x,i)=>exOk(x,"ex["+i+"]",true));
  const t=new Set(l.ex.map(x=>x.t));["qcm","vf","ordre","paires","trous"].forEach(k=>{if(!t.has(k))warn(id,"aucun exercice de type « "+k+" »")});
  if(!l.ex.slice(0,3).some(x=>x.t==="qcm"||x.t==="vf"))warn(id,"les 3 premiers exercices (format 5 min) devraient contenir un qcm ou un vrai/faux");
 }
 if(!arr(l.expert,3))err(id,"expert : 3 questions pointues (qcm)");else l.expert.forEach((x,i)=>exOk(x,"expert["+i+"]",true));
});
/* Liens et semaines */
F.forEach(l=>(l.related||[]).forEach(r=>{if(!ids.has(r))warn(l.id,"related : « "+r+" » n'est pas (encore) une leçon")}));
const inW=new Map();W.forEach(w=>{if(w.lecons.length>6)err("semaine "+w.n,w.lecons.length+" leçons (6 maximum)");
 w.lecons.forEach(id=>{if(!ids.has(id))err("semaine "+w.n,"« "+id+" » n'existe pas");if(inW.has(id))err("semaine "+w.n,"« "+id+" » est déjà dans la semaine "+inW.get(id));inW.set(id,w.n)});
 const d=w.lecons.map(id=>(F.find(l=>l.id===id)||{}).dir).filter(Boolean);if(w.lecons.length===6&&new Set(d).size<3)warn("semaine "+w.n,"ne mélange pas passé, présent et futur");
 if(w.lecons.length<6)warn("semaine "+w.n,"incomplète : "+w.lecons.length+" leçon(s) sur 6")});
F.forEach(l=>{if(!inW.has(l.id))warn(l.id,"n'est dans aucune semaine : ajoute-la avec semaine(n,[…])")});
const inD=new Map();DS.forEach(d=>{const id="dossier "+d.id;if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.id))err(id,"id invalide");if(!d.titre)err(id,"titre manquant");if(d.titre&&d.titre.length>32)warn(id,"titre long ("+d.titre.length+" caractères, idéal ≤ 28)");
 if(!Array.isArray(d.semaines)||!d.semaines.length)err(id,"semaines : liste des numéros de semaine, ex. [9,10]");else d.semaines.forEach(n=>{if(inD.has(n))err(id,"la semaine "+n+" est déjà dans le dossier « "+inD.get(n)+" »");inD.set(n,d.id);if(!W.some(w=>w.n===n))warn(id,"la semaine "+n+" n'existe pas encore : le dossier s'affichera « Bientôt »")})});
const ns=W.map(w=>w.n);ns.forEach((n,i)=>{if(i&&n!==ns[i-1]+1)err("semaines","il manque la semaine "+(ns[i-1]+1))});
const niv=new Set();F.forEach(l=>{});console.log("\n"+F.length+" leçons complètes · "+W.length+" semaines · "+E+" erreur(s) · "+A+" point(s) à relire");
console.log(E?"À CORRIGER avant de publier.":"OK : le contenu peut être publié.");
process.exitCode=E?1:0;
