/* Curio · Couleur d'accent et thème clair/sombre */
/* ---------- Couleur d'accent (reste dans la palette Berinserg) ---------- */
/* c : pastille du réglage ; l et d : barres de jour et de nuit. Lavande = couleurs de commun.css. Le fond reste toujours celui de l'ouverture. */
const ACC={lavande:{n:"Lavande",c:"#7a68e8"},nuit:{n:"Bleu nuit",c:"#3f5fa8",l:"#5478c9",d:"#8fb0ff"},sauge:{n:"Sauge",c:"#4f8a6e",l:"#4f9a78",d:"#8ed3b2"},rose:{n:"Rose poudré",c:"#b5607e",l:"#c96f90",d:"#f0a9c2"}};
const isDark=()=>{const t=S.settings.theme;return t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)};
function applyAccent(){const a=ACC[S.settings.accent]||ACC.lavande,v=isDark()?a.d:a.l,r=document.documentElement.style;["--bar1","--co-accent"].forEach(k=>v?r.setProperty(k,v):r.removeProperty(k));r.setProperty("--acc",a.c)}
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>applyAccent())}catch(e){};
function applyTheme(){const t=S.settings.theme;if(t==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",t);if(window.hautC)hautC(t);applyAccent();applyDys()}
/* Mode dyslexie : police Lexend et textes plus espacés (classe « dys », styles en fin de style.css) */
const DYS=()=>!!S.settings.dys;
function applyDys(){document.documentElement.classList.toggle("dys",DYS())}
