/* Curio · Compagnons : 10 personnages en 3D (assets/compagnons/, 5 poses chacun) et anneau du niveau */
const AVATARS=["Darwin","Galilée","Picasso","Mozart","Cléo","Ada","Jules","Marie","Tesla","Frida"].map(n=>({n,k:n.toLowerCase().replace(/é/g,"e")}));
const myAv=()=>S.profile.avatar==null?0:S.profile.avatar;
/* Poses : profil, salut, lit, bravo, dodo. Toutes les images ont le même cadrage (480 × 442) : même boîte et même échelle pour tous, jamais de recadrage compagnon par compagnon. */
const avSrc=(i,pose)=>"assets/compagnons/"+AVATARS[(i|0)%AVATARS.length].k+"-"+(pose||"profil")+".webp";
function avatarSVG(i,size,ring,pose){
 return '<span class="avt'+(ring==null?"":" avr")+'" style="--s:'+(size||48)+'px" aria-hidden="true">'+(ring==null?"":'<svg viewBox="-42 -42 84 84"><circle r="39" fill="none" stroke="var(--bar)" stroke-width="4"/><circle r="39" fill="none" stroke="var(--bar1)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(2*Math.PI*39*Math.max(.02,ring)).toFixed(1)+' 400" transform="rotate(-90)"/></svg>')+'<img src="'+avSrc(i,pose)+'" alt="" width="480" height="442" decoding="async" draggable="false"></span>'}
/* Pose de l'accueil : il lit pendant une séance commencée, fait la fête une fois la séance faite, dort tard le soir, sinon il salue */
function avPose(){const h=new Date().getHours();if(doneToday())return h>=22||h<5?"dodo":"bravo";const l=started()&&!bilanReady()&&days().length<6&&currentLesson();return l&&resGet(l.id)?"lit":"salut"}
