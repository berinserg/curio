/* Curio · État de l'app (S), chargement, copie de sécurité, migrations, enregistrement (localStorage), dates */
/* ---------- Données ---------- */
const KEY="curio-v1";
const blank=()=>({v:2,onboarded:false,profile:{name:"",why:[],dirs:[],domains:[],epochs:[],improve:[],level:"decouverte",style:"mix",deep:"",lang:["ortho","vocab","expr"],minutes:"10"},
 path:[],pos:0,results:{},words:{},summaries:{},week:{n:1,days:[]},bilans:[],review:[],skills:{},boost:{},start:"",xp:0,dxp:{},lxp:{},expert:{},mastered:{},lcards:{},langIdx:0,qod:{},settings:{demo:false,theme:"auto",voice:true,music:true,voiceURI:"",rate:1,sound:true,accent:"lavande",remind:"19:00"},notice:""});
/* Sécurité des données : avant toute migration ou tout ajout de contenu, on garde une copie
   de la progression telle qu'elle était (2 copies maximum : la dernière et la précédente). */
const DATA_V=3;
const RAW0=(()=>{try{return localStorage.getItem(KEY)}catch(e){return null}})();
let copied=false;
function safeCopy(why){if(copied||!RAW0)return;copied=true;try{const p=localStorage.getItem(KEY+"-copie");if(p)localStorage.setItem(KEY+"-copie-prec",p);localStorage.setItem(KEY+"-copie",JSON.stringify({date:new Date().toISOString(),why,data:RAW0}))}catch(e){}}
let S;
try{S=JSON.parse(RAW0)||blank()}catch(e){S=blank()};
/* 1.6.4 : le mode test est retiré pour le lancement ; on le coupe pour tout le monde. */
try{if(S&&S.settings)S.settings.demo=false}catch(e){};
if(RAW0&&(S.dv||0)<DATA_V)safeCopy("donnees-v"+DATA_V);
S=Object.assign(blank(),S);
S.settings=Object.assign(blank().settings,S.settings||{});
S.profile=Object.assign(blank().profile,S.profile||{});
if(S.v!==2){ /* migration v0.1 → v0.2 : anciens domaines et époques */
 const md={monde:["eco","politique","societe"],histoire:["histoire"],sciences:["sciences"],arts:["arts"],tech:["tech"]};
 S.profile.domains=[...new Set((S.profile.domains||[]).flatMap(d=>md[d]||[d]))];
 S.profile.epochs=[...new Set((S.profile.epochs||[]).flatMap(e=>e==="renaissance"?["moyenage","renaissance"]:[e]))];
 S.v=2;
};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if((S.dv||0)<DATA_V){S.dv=DATA_V;if(RAW0)save()};
/* ---------- Dates (heure locale) ---------- */
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const a=s.split("-");return new Date(+a[0],+a[1]-1,+a[2])};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date());
const yest=()=>addD(today(),-1);
const WDS=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],WDL=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
const dayLong=s=>{const d=parse(s);return WDL[d.getDay()]+" "+d.getDate()+" "+["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][d.getMonth()]};
const nextMonday=()=>{const d=new Date();const k=(8-d.getDay())%7||7;d.setDate(d.getDate()+k);return iso(d)};
