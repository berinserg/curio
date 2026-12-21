/* Curio · Téléchargements (rappel Calendrier .ics, fichiers) */
/* ---------- Rappel quotidien dans Calendrier (comme MonBudget) ---------- */
var DLNS=null;
try{if(window.claude&&claude.use)claude.use("downloads").then(d=>{DLNS=d}).catch(()=>{})}catch(e){};
function dlSave(fn,data,okMsg){
 if(window.claude&&claude.use){const p=DLNS?Promise.resolve(DLNS):claude.use("downloads");p.then(d=>{if(!d)return toast("Téléchargement indisponible ici");return d.save({filename:fn,data:data}).then(()=>toast(okMsg),()=>toast("Ouvre Curio dans Safari pour l'ajouter"))}).catch(()=>toast("Téléchargement impossible ici"));return}
 try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:/\.ics$/.test(fn)?"text/calendar;charset=utf-8":"text/plain;charset=utf-8"}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);toast(okMsg)}catch(e){toast("Téléchargement impossible ici")}}
function icsText(){const n=new Date(),p=x=>String(x).padStart(2,"0"),hm=(S.settings.remind||"19:00").split(":"),d=n.getFullYear()+p(n.getMonth()+1)+p(n.getDate()),st=n.getUTCFullYear()+p(n.getUTCMonth()+1)+p(n.getUTCDate())+"T"+p(n.getUTCHours())+p(n.getUTCMinutes())+"00Z";
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Berinserg//Curio//FR","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:curio-rappel-quotidien@berinserg","DTSTAMP:"+st,"DTSTART:"+d+"T"+hm[0]+hm[1]+"00","DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:Curio : ta séance du jour","DESCRIPTION:10 minutes pour un peu plus de culture : vidéo\\, lecture et exercices.","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Curio : ta séance du jour","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")+"\r\n"}
