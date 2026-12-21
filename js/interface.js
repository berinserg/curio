/* Curio · Petits utilitaires communs : $, toast, échappement, feuilles */
/* ---------- Utilitaires ---------- */
const $=s=>document.querySelector(s);
const root=$("#root");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let tt=0;
/* Le message passe à la ligne s'il est long (voir .toast) et reste affiché plus longtemps */
function toast(m){const e=$("#ts");e.style.width="";e.textContent=m;const r=document.createRange();r.selectNodeContents(e);e.style.width=Math.ceil(r.getBoundingClientRect().width+34)+"px";e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),Math.max(1900,900+String(m).length*45))}
const meta=l=>DIRS[l.dir].t+" · "+l.tags.slice(0,2).map(t=>DOMAINS[t]).join(", ");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function ask(title,text,ok,danger){return new Promise(res=>{const m=document.createElement("div");m.className="sheet";
 m.innerHTML='<div class="card"><h2>'+esc(title)+'</h2><p class="tp">'+esc(text)+'</p><div class="duo"><button class="fromb" data-r="0">Annuler</button><button class="pbtn" data-r="1"'+(danger?' style="background:var(--bad);color:#fff"':'')+'>'+esc(ok)+'</button></div></div>';
 m.onclick=e=>{const b=e.target.closest("[data-r]");if(b||e.target===m){m.remove();res(!!(b&&b.dataset.r==="1"))}};document.body.appendChild(m)})}
/* Après « Suivant », on ignore 0,25 s d'appuis : un double appui ne répond plus par erreur à l'écran d'après */
const hold=el=>{el.classList.add("hold");setTimeout(()=>el.classList.remove("hold"),250)};
