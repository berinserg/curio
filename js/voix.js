/* Curio · Écouter : la leçon lue à voix haute par la voix française du téléphone, phrase par phrase (rien n'est envoyé en ligne) */
const voice={ok:"speechSynthesis" in window&&"SpeechSynthesisUtterance" in window,v:null};
const frVoices=()=>voice.ok?speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang)):[];
const vQual=v=>/premium/i.test(v.voiceURI+v.name)?"Premium":/enhanced|amélior/i.test(v.voiceURI+v.name)?"Améliorée":"Standard";
const vRank=v=>(vQual(v)==="Premium"?3:vQual(v)==="Améliorée"?2:0)+(/fr[-_]FR/i.test(v.lang)?1:0);
function pickVoice(){if(!voice.ok)return;const vs=frVoices();voice.v=vs.find(v=>v.voiceURI===S.settings.voiceURI)||vs.slice().sort((a,b)=>vRank(b)-vRank(a))[0]||null}
if(voice.ok){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch(e){}}
/* Ce que la voix lirait mal : siècles en chiffres romains, abréviations */
const ROM={I:1,V:5,X:10};
const romN=s=>[...s].reduce((t,c,i,a)=>t+(ROM[c]<(ROM[a[i+1]]||0)?-ROM[c]:ROM[c]),0);
const vxNet=t=>t.replace(/\bIer(?=\s)/g,"premier").replace(/\b([IVX]+)e(?=[\s,.;:)]|$)/g,(m,r)=>romN(r)+"e").replace(/(\p{Lu}\p{Ll}+) ([IVX]{2,})(?![\p{L}\p{N}])/gu,(m,a,r)=>a+" "+romN(r)).replace(/\b(av|apr)\.\s*J\.-C\.(?=(\s+\p{Lu}|\s*$)?)/gu,(m,a,z)=>(a==="av"?"avant":"après")+" Jésus-Christ"+(z!=null?".":"")).replace(/₂/g,"2").replace(/\benv\.\s/g,"environ ").replace(/[«»]/g," ").replace(/\s+/g," ").trim();
/* Découpe en phrases : [début, fin] dans le texte affiché. Un point d'abréviation ou d'initiale ne coupe pas. */
function vxPhr(t){const o=[],re=/[.!?…]+(?:\s*»[.!?]?)?(?=\s|$)/g;let d=0,m;
 while((m=re.exec(t))){const f=m.index+m[0].length;if(f<t.length&&(/(^|[\s(«’'-])(av|apr|env|[A-ZÉ]|J\.-C|St|Mme|Dr)$/.test(t.slice(d,m.index))||/^\s*[a-zà-ÿ]/.test(t.slice(f))))continue;o.push([d,f]);d=f}
 if(t.slice(d).trim())o.push([d,t.length]);return o}
/* Lecture en cours : q = phrases, i = phrase lue, tk = jeton (une lecture arrêtée ne relance plus rien) */
const LEC={on:false,pause:false,i:0,q:[],tk:0,el:null,u:null,doigt:0};
const LECV=[.8,1,1.2],lecR=()=>LECV.includes(S.settings.rate)?S.settings.rate:1,lecRt=()=>String(lecR()).replace(".",",")+"×";
const LECS=".ltitle,.read h3,.read p,.box h2,.box p,.memo>div,.keys li,#exb .q,#exb .opt,#exb .pt,#exb .pd,#exb .fb";
/* Coupée par défaut : réglage « Lecture à voix haute » (S.settings.lect) */
const lecBtn=t=>voice.ok&&S.settings.lect?'<button class="lcb" data-lec>'+ic("sound",18)+(t||"Écouter")+'</button>':"";
/* Fin d'un titre ou d'une case : un point, pour que la voix marque une pause */
function lecQ(el){const q=[];el.querySelectorAll(LECS).forEach(n=>{const t=n.textContent;
  if(n.matches(".memo>div")){q.push({n,d:0,f:t.length,t:vxNet([...n.children].map(x=>x.textContent).join(" : "))});return}
  if(n.matches(".q")&&n.querySelector("u")){const c=n.cloneNode(true),u=c.querySelector("u");if(!u.textContent.trim())u.textContent=" quoi ";q.push({n,d:0,f:t.length,t:vxNet(c.textContent)});return}
  vxPhr(t).forEach(([d,f])=>{const s=vxNet(t.slice(d,f));if(/[\p{L}\p{N}]/u.test(s))q.push({n,d,f,t:/[.!?…:]$/.test(s)?s:s+"."})})});return q}
/* Phrase lue bien visible, le reste du paragraphe en retrait */
function lecMark(x){if(LEC.n&&LEC.n!==(x&&x.n))LEC.n.classList.remove("lcn");LEC.n=x&&x.n;
 const H=window.Highlight&&window.CSS&&CSS.highlights;if(H)CSS.highlights.delete("lec");if(!x)return;x.n.classList.add("lcn");
 if(!H)return;const w=document.createTreeWalker(x.n,NodeFilter.SHOW_TEXT),r=[];let p=0,k;
 while((k=w.nextNode())){const a=Math.max(x.d-p,0),b=Math.min(x.f-p,k.length);if(a<b){const g=document.createRange();g.setStart(k,a);g.setEnd(k,b);r.push(g)}p+=k.length}
 CSS.highlights.set("lec",new Highlight(...r))}
/* L'écran suit la voix, sauf si on vient de le faire défiler soi-même */
function lecSuit(x){if(Date.now()-LEC.doigt<5000)return;const el=LEC.el,r=x.n.getBoundingClientRect(),h=el.clientHeight;if(r.top<90||r.bottom>h-120)el.scrollTo({top:el.scrollTop+r.top-Math.max(100,Math.min(h*.28,h-140-r.height)),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
function lecDit(){const x=LEC.q[LEC.i];if(!x||!x.n.isConnected){stopVoice();return}
 const tk=++LEC.tk,u=LEC.u=new SpeechSynthesisUtterance(x.t);u.lang="fr-FR";if(!voice.v)pickVoice();if(voice.v)u.voice=voice.v;u.rate=lecR();
 u.onend=()=>{if(tk!==LEC.tk)return;LEC.i++;LEC.i<LEC.q.length?lecDit():stopVoice()};
 u.onerror=()=>{if(tk!==LEC.tk)return;stopVoice();toast("La voix s'est arrêtée")};
 lecMark(x);lecSuit(x);try{speechSynthesis.speak(u)}catch(e){stopVoice()}}
/* Couper puis reprendre : iOS a besoin d'un court instant entre les deux */
function lecRe(){LEC.tk++;try{speechSynthesis.cancel()}catch(e){}const tk=LEC.tk;setTimeout(()=>{if(tk===LEC.tk&&LEC.on&&!LEC.pause)lecDit()},80)}
function lecBar(){const b=LEC.bar;if(!b)return;const p=b.querySelector("[data-lp]");swapIn(p,ic(LEC.pause?"play":"pause",20));p.setAttribute("aria-label",LEC.pause?"Reprendre la lecture":"Mettre en pause");
 b.querySelector("span").textContent=LEC.pause?"En pause":"Lecture en cours";const v=b.querySelector("[data-lv]");v.textContent=lecRt();v.setAttribute("aria-label","Vitesse de lecture : "+lecRt())}
function lecture(el){if(!voice.ok)return;stopVoice();const q=lecQ(el);if(!q.length)return;
 Object.assign(LEC,{on:true,pause:false,i:0,q,el,doigt:0});el.classList.add("lec");
 const b=LEC.bar=document.createElement("div");b.className="lcbar";b.setAttribute("role","group");b.setAttribute("aria-label","Lecture à voix haute");
 b.innerHTML='<button class="lcp" data-lp></button><span></span><button class="lcv" data-lv></button><button class="lcx" data-lx aria-label="Arrêter la lecture">'+ic("x",18)+'</button>';
 b.querySelector("[data-lp]").onclick=()=>{LEC.pause=!LEC.pause;lecBar();if(LEC.pause){LEC.tk++;try{speechSynthesis.cancel()}catch(e){}}else lecRe()};
 b.querySelector("[data-lv]").onclick=()=>{S.settings.rate=LECV[(LECV.indexOf(lecR())+1)%LECV.length];save();lecBar();if(!LEC.pause)lecRe()};
 b.querySelector("[data-lx]").onclick=()=>stopVoice();
 el.querySelector(".lw").appendChild(b);lecBar();try{speechSynthesis.cancel()}catch(e){}lecDit()}
function stopVoice(){if(!LEC.on)return;LEC.on=false;LEC.tk++;try{speechSynthesis.cancel()}catch(e){}lecMark(null);if(LEC.bar)LEC.bar.remove();if(LEC.el)LEC.el.classList.remove("lec");LEC.bar=LEC.el=LEC.u=null;LEC.q=[]}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-lec]");if(b)lecture(b.closest(".lsn"))});
document.addEventListener("touchmove",()=>{LEC.doigt=Date.now()},{passive:true});document.addEventListener("wheel",()=>{LEC.doigt=Date.now()},{passive:true});
/* App quittée : pause, on reprend d'un appui. Page fermée : silence. */
document.addEventListener("visibilitychange",()=>{if(document.hidden&&LEC.on&&!LEC.pause)LEC.bar.querySelector("[data-lp]").click()});
addEventListener("pagehide",()=>{try{if(voice.ok)speechSynthesis.cancel()}catch(e){}});
