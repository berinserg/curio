/* Curio · Carte de profil partageable (1080 × 1350, format 4:5 : entière dans les messages et sur Instagram) */
function profileData(){const rk=rankOf(S.xp||0),ok=LESSONS.filter(l=>S.results[l.id]&&S.results[l.id].ok),st=streaks();
 const dirN=d=>ok.filter(l=>l.dir===d).length,dn={passe:dirN("passe"),present:dirN("present"),futur:dirN("futur")};
 const tops=Object.entries(dn).sort((a,b)=>b[1]-a[1]),mx=tops[0][1],mn=tops[2][1];
 const title=ok.length<3?"Nouveau curieux":ok.length>=6&&mx-mn<=1?"Esprit encyclopédique":{passe:"Spécialiste du passé",present:"Expert du présent",futur:"Explorateur du futur"}[tops[0][0]];
 const B=(S.bilans||[]).filter(b=>b.total>0),best=B.length?Math.max(...B.map(b=>Math.round(b.score/b.total*100))):null;
 const rar=LESSONS.map(l=>rarityOf(l.id)),cards=rar.filter(t=>t>=0).length,rares=rar.filter(t=>t>=1).length;
 return {badges:Object.keys(S.badges||{}).length,name:(S.profile.name||"").trim()||"Moi",xp:S.xp||0,rank:rk.name,title,sv:skillView(),done:ok.length,mastered:ok.filter(l=>(S.mastered||{})[l.id]).length,best:st.best,cur:st.cur,test:best,dn,total:LESSONS.length,cards,rares}}
/* Même style que l'image d'une carte (partage-carte.js) : fond de l'app, en-tête Curio, une carte pleine, le reste en cartes mates */
async function drawProfileCard(){
 const W=1080,H=1350,M=84,IN=44,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),D=isDark(),P=profileData();
 const T=D?{tx:"#ffffff",ac:"#d9d0ff",mu:"rgba(255,255,255,.72)",ln:"rgba(255,255,255,.14)",full:"#27225f",box:"rgba(24,20,66,.5)",pill:"rgba(179,162,255,.26)",sh:"rgba(6,4,28,.5)",track:"rgba(255,255,255,.12)"}
            :{tx:"#1c1845",ac:"#4a3cb0",mu:"#5a5380",ln:"rgba(70,54,180,.14)",full:"#ffffff",box:"rgba(255,255,255,.62)",pill:"rgba(120,100,240,.16)",sh:"rgba(70,54,160,.26)",track:"rgba(70,54,180,.12)"};
 const fit=(t,max,w,s)=>{let z=s;c.font=cvF(w,z);while(c.measureText(t).width>max&&z>28){z-=2;c.font=cvF(w,z)}return z};
 const box=(x,y,w,h,r)=>{cvR(c,x,y,w,h,r||36);c.fillStyle=T.box;c.fill()};
 await cvHead(c,W,H,M,D,T.ac,T.mu);
 const [avi,...ics]=await Promise.all([urlImg(avSrc(myAv(),"salut")),...["passe","present","futur"].map(k=>svgImg(ic(DIRI[k],28),28,28,cvM(DIRC[k].c1,T.tx,.62)))]);
 /* Carte principale : prénom, niveau, points, titre ; compagnon dans son anneau */
 c.save();c.shadowColor=T.sh;c.shadowBlur=60;c.shadowOffsetY=26;cvR(c,M,150,W-2*M,430,48);c.fillStyle=T.full;c.fill();c.restore();
 const x0=M+IN,ax=W-M-IN-140,ay=365,mw=ax-140-24-x0;
 cvT(c,P.name,x0,232,cvF(700,fit(P.name,mw,700,60)),T.tx,"left",-1.5);
 cvT(c,"Niveau "+P.rank,x0,280,cvF(600,fit("Niveau "+P.rank,mw,600,32)),T.ac);
 cvT(c,P.xp.toLocaleString("fr-FR"),x0-4,406,cvF(700,fit(P.xp.toLocaleString("fr-FR"),mw,700,120)),T.tx,"left",-4);
 cvT(c,"points de savoir",x0,450,cvF(500,28),T.mu);
 const pf=cvF(600,26);c.font=pf;const pw=c.measureText(P.title).width+48;cvR(c,x0,482,pw,54,27);c.fillStyle=T.pill;c.fill();cvT(c,P.title,x0+24,518,pf,T.tx);
 c.lineWidth=12;c.beginPath();c.arc(ax,ay,134,0,Math.PI*2);c.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--bar1").trim()||"#7a68e8";c.stroke();
 if(avi)c.drawImage(avi,ax-128,ay-120,256,236);
 /* Mes meilleurs scores : les 3 meilleures compétences (rien de négatif sur une image partagée) */
 cvT(c,"Mes meilleurs scores",M+8,650,cvF(700,34),T.tx,"left",-.8);
 const top=P.sv.it.filter(x=>x.v!=null).sort((a,b)=>b.v-a.v).slice(0,3);
 if(!top.length){box(M,680,W-2*M,152);cvT(c,"Ils apparaissent après quelques leçons",W/2,750,cvF(600,30),T.tx,"center");cvT(c,P.done+" leçon"+(P.done>1?"s":"")+" faite"+(P.done>1?"s":"")+" pour l'instant",W/2,794,cvF(500,26),T.mu,"center")}
 else{const n=top.length,gp=24,bw=(W-2*M-(n-1)*gp)/n;
  top.forEach((x,i)=>{const bx=M+i*(bw+gp),v=x.v+"\u00a0%";box(bx,680,bw,152);cvT(c,v,bx+30,758,cvF(700,60),T.tx,"left",-2);cvT(c,x.n,bx+30,802,cvF(500,26),T.mu)})}
 /* Passé, présent, futur : trois pastilles de même largeur */
 const dw=(W-2*M-48)/3,df=cvF(600,28);[["Passé",P.dn.passe],["Présent",P.dn.present],["Futur",P.dn.futur]].forEach(([nm,v],i)=>{const bx=M+i*(dw+24),t=nm+" · "+v;box(bx,856,dw,72);c.font=df;const w=c.measureText(t).width,sx=bx+(dw-w-42)/2;if(ics[i])c.drawImage(ics[i],sx,878,28,28);cvT(c,t,sx+42,902,df,T.tx)});
 /* 4 chiffres à comparer */
 box(M,952,W-2*M,184);const S4=[[String(P.done),"leçon"+(P.done>1?"s":""),""],[String(P.best),"record de série",""],[String(P.cards),"carte"+(P.cards>1?"s":""),P.rares?"dont "+P.rares+" rare"+(P.rares>1?"s":""):""],[P.test==null?null:P.test+"\u00a0%","test du 7e jour",""]],cw4=(W-2*M)/4;
 S4.forEach(([v,nm,sub],i)=>{const x=M+cw4*i+cw4/2,y=P.rares?0:14;if(v==null)cvT(c,"à venir",x,1026+y,cvF(600,34),T.mu,"center");else cvT(c,v,x,1030+y,cvF(700,60),T.tx,"center",-2);cvT(c,nm,x,1072+y,cvF(500,25),T.mu,"center");if(sub)cvT(c,sub,x,1106,cvF(600,24),T.ac,"center")});
 c.fillStyle=T.ln;[1,2,3].forEach(i=>c.fillRect(M+cw4*i-1,994,2,100));
 /* Défi */
 cvR(c,M,1160,W-2*M,106,36);c.fillStyle=D?"#ebe6fb":"#4f42c9";c.fill();
 cvT(c,"Et toi, tu en es où ?",M+IN,1225,cvF(700,36),D?"#1c1845":"#fff","left",-.8);cvT(c,"Curio sur @berinserg",W-M-IN,1223,cvF(500,27),D?"#4a3cb0":"rgba(255,255,255,.86)","right");
 return cv}
/* Fenêtre de partage commune (profil et cartes) : aperçu, puis partage ou enregistrement */
function shareImage(title,file,draw){const m=document.createElement("div");m.className="sheet lvl prf shr";m.innerHTML='<div class="card" style="text-align:left"><div class="nfh"><h2>'+esc(title)+'</h2><button class="nfx" data-r="0" aria-label="Fermer">'+ic("x",18)+'</button></div><div class="prfw"><div class="prfl">Création de l\'image…</div></div></div>';
 m.onclick=e=>{if(e.target===m||e.target.closest("[data-r]"))m.remove()};document.body.appendChild(m);
 const ko=()=>{const p=m.querySelector(".prfl");if(p)p.textContent="L'image n'a pas pu être créée. Réessaie dans un instant."};
 draw().then(cv=>cv.toBlob(b=>{if(!b)return ko();const u=URL.createObjectURL(b),f=new File([b],file,{type:"image/png"}),can=navigator.canShare&&navigator.canShare({files:[f]});
  m.querySelector(".prfw").innerHTML='<img class="prfi" src="'+u+'" alt="'+esc(title)+'"><button class="pbtn" data-sh="1">'+ic("share",18)+(can?'Partager ou enregistrer':'Enregistrer l\'image')+'</button><p class="mut prfh">'+(can?'Choisis « Enregistrer l\'image » pour la garder dans Photos, ou envoie-la directement.':'Sur iPhone, tu peux aussi appuyer longuement sur l\'image puis choisir « Enregistrer dans Photos ».')+'</p>';
  m.querySelector("[data-sh]").onclick=()=>{if(can)navigator.share({files:[f],title}).catch(()=>{});else{const a=document.createElement("a");a.href=u;a.download=file;document.body.appendChild(a);a.click();a.remove()}}},"image/png")).catch(ko)}
const shareProfile=()=>shareImage("Mon profil Curio","curio-profil.png",drawProfileCard);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-act="shareprof"]');if(b)shareProfile()});
