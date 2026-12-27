/* Curio · Partage d'une carte en image (1080 × 1350, format 4:5) : cartes de leçon et cartes « Le mot juste » */
/* La carte est redessinée sur un canvas avec les mêmes proportions que .hc dans style.css (u = 1 % de la largeur). */
const FRAMES=[[["#e9e2ff",0],["#b0a0ff",.25],["#ffcec4",.5],["#beb0ff",.75],["#ece6ff",1]],[["#e4f0ff",0],["#6ba4ff",.28],["#d6e8ff",.52],["#5a8bf5",.78],["#dbe9ff",1]],[["#ffd3ee",0],["#a26bff",.26],["#ff8fd0",.5],["#8a63ff",.74],["#ffd9f0",1]],[["#fff4c2",0],["#f2b53a",.25],["#fff1b0",.5],["#d49a22",.75],["#ffe58a",1]]];
const GEMC=["#ffffff","#cfe4ff","#ffd6f0","#ffd24a"];
function svgImg(s,w,h,col){return new Promise(r=>{s=s.replace(/<svg([^>]*)>/,(m,a)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"'+a.replace(/ (width|height|xmlns)="[^"]*"/g,"")+'>').replace(/currentColor/g,col||"#fff");
 const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)})}
/* Ce qu'il faut dessiner : d = {t, n, pill, icon, col:{d1,d2,b1,b2}, name | (g, title, sub), art} */
function cardInfo(l){const c=DIRC[l.dir];return {t:rarityOf(l.id),n:LESSONS.indexOf(l)+1,pill:DIRS[l.dir].t,icon:DIRI[l.dir],col:{d1:c.c1,d2:c.c2,b1:c.bg1,b2:c.bg2},name:nbT(l.title),obj:OBJ3D.has(l.id)?"assets/objets/"+l.id+".webp":"",art:cardArt(l).replace(/<circle(?=[^>]*(class="tw"|cx="80" cy="60"))[^>]*\/>/g,"").replace("scale(.62)","scale(.8)"),res:S.results[l.id]||null}}
function langInfo(it){const c=LCC[it.cat]||LCC.expr;return {t:Math.max(0,lRar(it.id)),n:LANG.indexOf(it)+1,pill:LANGCAT[it.cat][0],icon:{ortho:"abc",vocab:"book",expr:"quote"}[it.cat],col:{d1:c.d1,d2:c.d2,b1:c.b1,b2:c.b2},g:LCG[it.cat],name:lcTitle(it),sub:nbT(it.tip||it.rule||"")}}
const cvF=(w,s)=>w+" "+s+"px -apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',system-ui,sans-serif";
const cvA=(h,a)=>{const n=parseInt(h.slice(1),16);return "rgba("+(n>>16)+","+(n>>8&255)+","+(n&255)+","+a+")"};
function cvT(c,t,x,y,font,col,al,ls){c.font=font;c.fillStyle=col;c.textAlign=al||"left";const s="letterSpacing" in c;if(s)c.letterSpacing=(ls||0)+"px";c.fillText(t,x,y);if(s)c.letterSpacing="0px"}
function cvR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
/* Dégradé orienté comme en CSS (angle en degrés) */
function cvLin(c,x,y,w,h,deg){const a=deg*Math.PI/180,s=Math.sin(a),k=-Math.cos(a),n=(Math.abs(w*s)+Math.abs(h*k))/2,X=x+w/2,Y=y+h/2;return c.createLinearGradient(X-s*n,Y-k*n,X+s*n,Y+k*n)}
/* Halo elliptique : centre et rayons en fraction de la boîte, transparent à « end » */
function cvHalo(c,x,y,w,h,cx,cy,rx,ry,col,end,al){c.save();c.translate(x+w*cx,y+h*cy);c.scale(w*rx,h*ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,cvA(col,al||1));g.addColorStop(end,cvA(col,0));c.fillStyle=g;c.fillRect(-9,-9,18,18);c.restore()}
/* Texte coupé proprement en n lignes au plus (… si besoin) */
function cvWrap(c,t,max,n){const L=[];let k="";String(t).split(" ").forEach(w=>{const q=k?k+" "+w:w;if(k&&c.measureText(q).width>max){L.push(k);k=w}else k=q});if(k)L.push(k);
 if(L.length>n){L.length=n;let e=L[n-1];while(e&&c.measureText(e+"…").width>max)e=e.replace(/\s*\S$/,"");L[n-1]=e.replace(/[\s,;:.]+$/,"")+"…"}return L}
/* Mélange de deux couleurs, comme color-mix (k = part de la première) */
const cvM=(a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*k+parseInt(b.substr(i,2),16)*(1-k)).toString(16).padStart(2,"0")).join("");
const urlImg=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
/* Lignes de longueurs proches, comme text-wrap:balance */
function cvBal(c,t,max){const n=cvWrap(c,t,max,9).length;let lo=max*.3,hi=max;for(let i=0;i<9;i++){const m=(lo+hi)/2,T=cvWrap(c,t,m,9);if(T.length<=n&&T.every(q=>c.measureText(q).width<=m))hi=m;else lo=m}return cvWrap(c,t,hi,9)}
async function drawHolo(c,d,x,y,w){
 const u=w/100,h=w*88/63,R=11*u,{d1,d2,b1,b2}=d.col,t=d.t,cx=x+w/2;
 const [obj,icon]=await Promise.all([d.obj?urlImg(d.obj):null,svgImg(ic(d.icon,24),192,192)]),art=!obj&&d.art?await svgImg(d.art,1280,960):null;
 /* Ombre puis liseré */
 c.save();c.shadowColor="rgba(10,8,40,.42)";c.shadowBlur=14*u;c.shadowOffsetY=6*u;cvR(c,x,y,w,h,R);c.fillStyle="#b0a0ff";c.fill();c.restore();
 c.save();cvR(c,x,y,w,h,R);c.clip();
 const fr=cvLin(c,x,y,w,h,145);FRAMES[t].forEach(([k,p])=>fr.addColorStop(p,k));c.fillStyle=fr;c.fillRect(x,y,w,h);
 /* Fond : dégradé de la direction, halo clair au centre, halo pêche à droite */
 const ix=x+2.2*u,iy=y+2.2*u,iw=w-4.4*u,ih=h-4.4*u;c.save();cvR(c,ix,iy,iw,ih,8.8*u);c.clip();
 const g=c.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,cvM(b2,"#4a3ab0",.88));g.addColorStop(1,cvM(b1,"#130e38",.62));c.fillStyle=g;c.fillRect(ix,iy,iw,ih);
 cvHalo(c,ix,iy,iw,ih,.82,.56,.46,.32,"#fdba9b",1,.3);cvHalo(c,ix,iy,iw,ih,.5,.4,.62,.44,d2,1,.5);
 const px=ix+6*u,pw=iw-12*u,py=iy+4.8*u,ph=9.6*u,pf=cvF(600,5.2*u);
 /* Pastille et losanges */
 c.font=pf;const tw=c.measureText(d.pill).width;cvR(c,px,py,tw+14.5*u,ph,ph/2);c.fillStyle="rgba(255,255,255,.15)";c.fill();
 if(icon)c.drawImage(icon,px+3*u,py+2.1*u,5.4*u,5.4*u);cvT(c,d.pill,px+10.3*u,py+ph/2+1.85*u,pf,"#fff");
 c.fillStyle=GEMC[t];if(t>=3){const s=7.4*u;c.save();c.translate(px+pw-s,py+(ph-s)/2);c.scale(s/16,s/16);c.fill(new Path2D("M8 0l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L8 12.4 3 15.2l1.2-5.6L0 5.8l5.6-.6z"));c.restore()}
 else for(let i=0;i<=t;i++){const gw=5*u,gh=5.9*u;c.save();c.translate(px+pw-gw-(t-i)*(gw+.8*u),py+(ph-gh)/2);c.scale(gw/12,gh/14);c.fill(new Path2D("M6 0 12 7 6 14 0 7Z"));c.restore()}
 /* Pied : rareté et numéro sous un trait fin */
 const ly=iy+ih-15*u,ff=cvF(600,4.8*u),fc=cvM(d2,"#ffffff",.45);c.fillStyle="rgba(255,255,255,.18)";c.fillRect(px,ly,pw,.4*u);
 cvT(c,RAR[t].n,px,ly+8.7*u,ff,fc);cvT(c,"N° "+String(d.n).padStart(2,"0"),px+pw,ly+8.7*u,ff,fc,"right");
 /* Titre centré, puis explication (Le mot juste) */
 const z=(/\S{15}/.test(d.name)?8.6:d.name.length>32?8.4:10)*u,lh=z*1.14,nf=cvF(700,z);c.font=nf;const T=cvBal(c,d.name,pw+2*u);
 const sf=cvF(400,5*u);c.font=sf;const s=d.sub?cvBal(c,d.sub,pw):[],sh=s.length?s.length*6.9*u+2.4*u:0,bh=Math.max(T.length,2)*lh,ty=ly-5*u-sh-bh;
 s.forEach((q,i)=>cvT(c,q,cx,ly-5*u-sh+2.4*u+i*6.9*u+5.2*u,sf,"rgba(255,255,255,.84)","center"));
 T.forEach((q,i)=>cvT(c,q,cx,ty+(bh-T.length*lh)/2+i*lh+z*.92,nf,"#fff","center",-.025*z));
 /* Objet 3D, illustration ou grand signe, au milieu de la place libre */
 const cy=(py+ph+ty)/2;c.save();
 if(obj){const k=Math.min(62*u/obj.width,50*u/obj.height),W=obj.width*k,H=obj.height*k;c.shadowColor="rgba(8,4,34,.42)";c.shadowBlur=6*u;c.shadowOffsetY=3*u;c.drawImage(obj,cx-W/2,cy-H/2,W,H)}
 else if(art)c.drawImage(art,cx-39*u,cy-29.25*u,78*u,58.5*u);
 else if(d.g){const q=c.createLinearGradient(0,cy-17*u,0,cy+17*u);q.addColorStop(0,"#fff");q.addColorStop(1,cvM(d2,"#ffffff",.72));cvT(c,d.g,cx,cy+12*u,cvF(700,34*u),q,"center",-1.7*u)}
 c.restore();c.restore();
 /* Reflet doux à partir d'Épique */
 if(t>=2){const f=cvLin(c,x-w*.3,y-h*.3,w*1.6,h*1.6,115);(t===2?[["#ff9ed6",0,0],["#ff9ed6",.26,1],["#ffe3a3",.38,1],["#a6f5d8",.5,1],["#9fd0ff",.62,1],["#cbb0ff",.74,1],["#cbb0ff",1,0]]:[["#ffe9a8",.05,0],["#ffe9a8",.34,1],["#ffffff",.48,1],["#ffd36e",.62,1],["#ffd36e",.95,0]]).forEach(([k,p,a])=>f.addColorStop(p,cvA(k,a)));
  c.save();c.globalCompositeOperation="soft-light";c.globalAlpha=t===2?.55:.7;c.fillStyle=f;c.fillRect(x,y,w,h);c.restore()}
 c.restore()}
/* Fond et en-tête communs aux images de partage (cartes et profil) */
async function cvHead(c,W,H,M,D,ac,mu){
 /* Fond : celui de l'app, jour ou nuit */
 c.fillStyle=D?"#2a2468":"#e3dcfb";c.fillRect(0,0,W,H);const bg=await urlImg("assets/fond-"+(D?"nuit":"jour")+".webp");if(bg)c.drawImage(bg,0,0,W,H);
 /* En-tête : logo Horizon + date */
 c.save();c.translate(M-5,46);c.scale(.56,.56);[["M14 80A36 36 0 0 1 86 80H78A28 28 0 0 0 22 80Z",D?"rgba(255,255,255,.6)":"#9c90dc"],["M28 80A22 22 0 0 1 72 80H64A14 14 0 0 0 36 80Z",D?"rgba(255,255,255,.85)":"#6553c8"],["M42 80A8 8 0 0 1 58 80Z",D?"#fff":"#3a2f9a"]].forEach(([p,f])=>{c.fillStyle=f;c.fill(new Path2D(p))});c.restore();
 cvT(c,"Curio",M+64,98,cvF(700,36),ac,"left",-.8);
 cvT(c,new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}),W-M,98,cvF(500,28),mu,"right");}
async function drawCardShare(d){
 const W=1080,H=1350,M=84,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),D=isDark();
 const tx=D?"#fff":"#1c1845",ac=D?"#d9d0ff":"#4a3cb0",mu=D?"rgba(255,255,255,.72)":"#5a5380";
 await cvHead(c,W,H,M,D,ac,mu);
 const r=d.res&&d.res.total?d.res:null,cw0=r?620:660;
 await drawHolo(c,d,(W-cw0)/2,r?160:170,cw0);
 const nm=(S.profile.name||"").trim(),y0=r?1128:1202;
 cvT(c,"Carte "+RAR[d.t].n,W/2,y0,cvF(700,72),tx,"center",-2);
 cvT(c,nm?"Dans la collection de "+nm:"Dans ma collection Curio",W/2,y0+56,cvF(600,32),ac,"center");
 /* Résultat à la leçon : de quoi se comparer */
 if(r){const ok=r.score>=r.total,t=ok?"Sans faute · "+r.score+" / "+r.total:r.score+" / "+r.total+" bonnes réponses",f=cvF(700,30);c.font=f;const w=c.measureText(t).width+64,x=(W-w)/2,y=y0+94;
  cvR(c,x,y,w,62,31);c.fillStyle=ok?(D?"#ebe6fb":"#4f42c9"):(D?"rgba(255,255,255,.14)":"rgba(255,255,255,.72)");c.fill();
  cvT(c,t,W/2,y+41,f,ok?(D?"#1c1845":"#fff"):tx,"center")}
 return cv}
const shareLesson=l=>shareImage("Ma carte "+RAR[rarityOf(l.id)].n,"curio-carte-"+l.id+".png",()=>drawCardShare(cardInfo(l)));
const shareLang=it=>shareImage("Ma carte "+RAR[Math.max(0,lRar(it.id))].n,"curio-carte-"+it.id+".png",()=>drawCardShare(langInfo(it)));
const shareBtn=(attr,cls)=>'<button class="'+(cls||"fromb")+'" '+attr+'>'+ic("share",18)+'Partager ma carte</button>';
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-shcard],[data-shlang]");if(!b)return;
 if(b.dataset.shcard){const l=L[b.dataset.shcard];if(l&&rarityOf(l.id)>=0)shareLesson(l)}else{const it=LANG.find(x=>x.id===b.dataset.shlang);if(it)shareLang(it)}});
