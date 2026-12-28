/* Curio · Écrans d'accueil (présentation en 4 écrans à faire glisser) : un visuel, un titre, une phrase. Styles « Présentation » en fin de style.css */
const SHI='<svg class="shi" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
/* Bouton discret du bas : « J'ai déjà un compte » sur le premier écran, « Retour » ensuite. Vide, il garde sa place */
function introTer(i){const c=!(ob.replay||CM||window.claude);return i?'<button class="tbk" data-ib="1">Retour</button>':c?'<button class="tbk" data-ib="0">J’ai déjà un compte</button>':'<span class="tbk"></span>'}
/* Illustration trop haute pour l'écran (barres de Safari ou d'Instagram) : elle rétrécit au lieu de toucher le texte */
function introFit(){document.querySelectorAll("#car .sl-art").forEach(a=>{const k=[...a.children].filter(x=>x.offsetHeight);if(!k.length)return;
 k.forEach(x=>x.style.zoom="");const l=k[k.length-1],h=l.offsetTop+l.offsetHeight-k[0].offsetTop,c=getComputedStyle(a),z=Math.min(1,(a.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom))/h);if(z<1)k.forEach(x=>x.style.zoom=z.toFixed(3))})}
addEventListener("resize",introFit);
function introBind(){const c=$("#car");if(!c)return;
 if(ob.slide)c.scrollLeft=ob.slide*c.clientWidth;
 const f=root.querySelector(".foot"),ter=i=>{const o=f.querySelector(".tbk");if(o)o.remove();f.insertAdjacentHTML("beforeend",introTer(i))};ter(ob.slide||0);introFit();
 f.addEventListener("click",e=>{const b=e.target.closest("[data-ib]");if(!b)return;if(b.dataset.ib==="0")accOpen("in");else introGo((ob.slide||0)-1)});
 let tm=0;c.addEventListener("scroll",()=>{clearTimeout(tm);tm=setTimeout(()=>{const i=Math.round(c.scrollLeft/c.clientWidth);if(!ob||i===ob.slide)return;ob.slide=i;
  c.querySelectorAll(".sl").forEach((x,j)=>x.classList.toggle("vis",j===i));document.querySelectorAll(".cdots i").forEach((x,j)=>x.classList.toggle("on",j===i));
  const b=$("#obx");if(b)b.textContent=i<3?"Suivant":"Commencer";ter(i);snd("tap")},90)},{passive:true})}
function introGo(i){const c=$("#car");if(c)c.scrollTo({left:i*c.clientWidth,behavior:"smooth"})}
function introNext(){introGo((ob.slide||0)+1)}
/* 1 : le compagnon salue */
function introArt1(){return avatarSVG(ob.p.avatar,236,null,"salut")}
/* 2 : la durée choisie et le temps de chaque étape */
function introArt2(){const m=(ob&&ob.p&&ob.p.minutes)||"10",t=TEMPS[m];return '<div class="seg2" role="group" aria-label="Durée de ta séance">'+["5","10","15"].map(x=>'<button class="'+(x===m?"on":"")+'" data-imin="'+x+'">'+x+' min</button>').join("")+'</div><div class="ia2">'+[["play","Regarder","Une vidéo animée en musique"],["book","Lire","L’essentiel, clair et sans jargon"],["pen","S’entraîner","Des exercices variés"],["abc","Le mot juste","Orthographe, vocabulaire, expressions"]].map((r,i)=>'<div class="ia2r"><span class="ia2i">'+ic(r[0],20)+'</span><span class="ia2t"><b>'+r[1]+'</b><small>'+r[2]+'</small></span><span class="ia2n">'+t[i]+'</span></div>').join("")+'</div>'}
/* 3 : six jours, puis le grand test */
function introArt3(){return '<img class="ia3p" src="assets/planete.webp" alt="" draggable="false"><div class="ia3w">'+[1,2,3,4,5,6].map(i=>'<i>'+i+'</i>').join("")+'<i class="tr">'+ic("trophy",16)+'</i></div>'}
function introHTML(){const s=ob.slide||0,st=standalone();
 const sl=[[introArt1(),"Un peu de culture générale, chaque jour","Curio t’apprend un sujet par jour, du passé, du présent ou du futur, pour comprendre le monde et être à l’aise en conversation."],
  [introArt2(),"4 temps, à ton rythme","5, 10 ou 15 minutes par jour. Tu pourras changer quand tu veux."],
  [introArt3(),"6 jours, puis ton bilan","Le 7e jour, un grand test montre ce que tu maîtrises. Chaque leçon réussie te donne une carte à collectionner et à faire briller."],
  st?[appTile("cu"),"C’est bien installé","Ta progression est enregistrée sur ce téléphone : ouvre toujours Curio depuis cette icône et ne la supprime pas. Avec un compte Berinserg, gratuit, elle est aussi gardée en ligne."]:
   [appTile("cu"),"Mets Curio sur ton écran d’accueil","Installe Curio comme une vraie app : ta progression y est enregistrée.",'<ol class="nte tst"><li>Ouvre Curio dans Safari</li><li>Touche Partager '+SHI+'</li><li>Choisis « Sur l’écran d’accueil »</li></ol><p class="ian">Sur Android : menu ⋮, puis « Ajouter à l’écran d’accueil ».</p>']];
 return '<div class="car" id="car">'+sl.map((x,i)=>'<section class="sl'+(i===s?" vis":"")+(x[3]?" ins":"")+'"><div class="sl-art">'+x[0]+'</div><h1>'+x[1]+'</h1><p class="tp">'+nbT(x[2])+'</p>'+(x[3]?nbT(x[3]):"")+'</section>').join("")+'</div><div class="cdots">'+[0,1,2,3].map(i=>'<i class="'+(i===s?"on":"")+'"></i>').join("")+'</div>'}
