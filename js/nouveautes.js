/* Curio · Numéro de version (CURIO_V) et notes de mise à jour (NEWS) */
/* Seules les mises à jour importantes vont dans NEWS (et donc dans la cloche) ; les petites changent juste CURIO_V. */
function vlt(a,b){var x=String(a||"0").split("."),y=String(b).split(".");for(var i=0;i<3;i++){var p=+x[i]||0,q=+y[i]||0;if(p!==q)return p<q}return false}
const CURIO_V="1.0.0";
const NEWS=[
  {v:"1.0.0",d:"2026-12-14",t:"Installe Curio sur ton écran d'accueil",s:"Installe Curio sur ton écran d'accueil pour ne rien perdre de ta progression.",items:["Curio est une app web : ta progression est enregistrée sur ce téléphone, dans ton navigateur.","Pour ne rien perdre, ouvre Curio depuis ton écran d'accueil. Dans Safari, touche Partager, puis « Sur l'écran d'accueil ». Sur Android : menu ⋮, puis « Ajouter à l'écran d'accueil ».","Tu as déjà commencé dans Safari ? Fais une copie dans Réglages, Mes données et aide, puis restaure-la dans l'app installée.","Évite la navigation privée et n'efface pas ton historique. Une sauvegarde en ligne arrive dans les prochaines semaines."]}];
