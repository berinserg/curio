/* Curio · Démarrage de l'app */
try{checkBadges(false)}catch(e){};
shell();
/* Hors ligne (service worker) et stockage protégé : seulement sur le site publié, pas dans Claude */
try{if(!window.claude&&location.protocol==="https:"){if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}}catch(e){}
