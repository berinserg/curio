/* Curio · Carte de profil partageable (1080 × 1920) */
const SKL=[["dates","DATES"],["ordre","CHRONOLOGIE"],["personnages","PERSONNAGES"],["mecanismes","COMPRENDRE"],["vocabulaire","VOCABULAIRE"],["lieux","LIEUX"]];
function profileData(){const rk=rankOf(S.xp||0),ok=LESSONS.filter(l=>S.results[l.id]&&S.results[l.id].ok),st=streaks();
 const dirN=d=>ok.filter(l=>l.dir===d).length,dn={passe:dirN("passe"),present:dirN("present"),futur:dirN("futur")};
 const tops=Object.entries(dn).sort((a,b)=>b[1]-a[1]),mx=tops[0][1],mn=tops[2][1];
 const title=ok.length<3?"Nouveau curieux":ok.length>=6&&mx-mn<=1?"Esprit encyclopédique":{passe:"Spécialiste du passé",present:"Expert du présent",futur:"Explorateur du futur"}[tops[0][0]];
 const sk=SKL.map(([k,n])=>{const v=(S.skills||{})[k];return [n,v&&v[1]>=6?Math.round(v[0]/v[1]*100):null]});
 const B=(S.bilans||[]).filter(b=>b.total>0),best=B.length?Math.max(...B.map(b=>Math.round(b.score/b.total*100))):null;
 const rar=LESSONS.map(l=>rarityOf(l.id)),cards=rar.filter(t=>t>=0).length,rares=rar.filter(t=>t>=1).length;
 return {badges:Object.keys(S.badges||{}).length,name:(S.profile.name||"").trim()||"Moi",xp:S.xp||0,rank:rk.name,title,sk,done:ok.length,mastered:ok.filter(l=>(S.mastered||{})[l.id]).length,best:st.best,cur:st.cur,test:best,dn,total:LESSONS.length,cards,rares}}
function drawProfileCard(){return new Promise(res=>{
 const W=1080,H=1920,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),D=isDark(),P=profileData(),M=96;
 const T=D?{tx:"#ffffff",ac:"#cecbf6",mu:"rgba(255,255,255,.64)",ln:"rgba(255,255,255,.14)",box:"rgba(255,255,255,.08)",track:"rgba(255,255,255,.12)",dir:["#afa9ec","#5dcaa5","#85b7eb"],pill:"rgba(175,169,236,.24)",pillT:"#eeedfe"}
            :{tx:"#111114",ac:"#3c3489",mu:"#6b6b72",ln:"rgba(17,17,20,.10)",box:"#ffffff",track:"#e6e3dc",dir:["#7f77dd","#1d9e75","#378add"],pill:"#eeedfe",pillT:"#3c3489"};
 const F=(w,s)=>w+" "+s+"px -apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',system-ui,sans-serif";
 const txt=(t,x,y,font,col,al,ls)=>{c.font=font;c.fillStyle=col;c.textAlign=al||"left";if(ls&&"letterSpacing" in c)c.letterSpacing=ls+"px";c.fillText(t,x,y);if("letterSpacing" in c)c.letterSpacing="0px"};
 const fit=(t,max,w,s)=>{let z=s;c.font=F(w,z);while(c.measureText(t).width>max&&z>28){z-=2;c.font=F(w,z)}return z};
 const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
 const line=y=>{c.fillStyle=T.ln;c.fillRect(M,y,W-2*M,2)};
 /* Fond */
 if(D){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#26215c");g.addColorStop(1,"#0b0b14");c.fillStyle=g}else c.fillStyle="#f5f3ee";c.fillRect(0,0,W,H);
 const h=c.createRadialGradient(W*.86,0,0,W*.86,0,W*1.05);h.addColorStop(0,D?"rgba(108,99,217,.95)":"rgba(206,203,246,.95)");h.addColorStop(1,D?"rgba(108,99,217,0)":"rgba(206,203,246,0)");c.fillStyle=h;c.fillRect(0,0,W,H);
 /* En-tête : logo Horizon + date */
 const lg=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s/100,s/100);[["M14 80A36 36 0 0 1 86 80H78A28 28 0 0 0 22 80Z",D?"rgba(255,255,255,.6)":"#9a9aa3"],["M28 80A22 22 0 0 1 72 80H64A14 14 0 0 0 36 80Z",D?"rgba(255,255,255,.85)":"#3b3b42"],["M42 80A8 8 0 0 1 58 80Z",D?"#fff":"#0b0b0d"]].forEach(([d,f])=>{c.fillStyle=f;c.fill(new Path2D(d))});c.restore()};
 lg(M-6,92,64);txt("CURIO",M+70,146,F(700,32),T.ac,"left",6);
 txt(new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}).toUpperCase().replace(".",""),W-M,146,F(600,28),T.mu,"right",3);
 /* Héros : score, nom, niveau, titre, avatar */
 txt(String(P.xp),M-6,430,F(800,fit(String(P.xp),560,800,210)),T.tx,"left",-6);
 txt("POINTS DE SAVOIR",M,486,F(700,28),T.ac,"left",5);
 txt(P.name,M,596,F(800,fit(P.name,560,800,76)),T.tx);
 txt(P.rank,M,656,F(600,42),T.ac);
 c.font=F(700,30);const pw=c.measureText(P.title).width+56;rr(M,690,pw,62,31);c.fillStyle=T.pill;c.fill();txt(P.title,M+28,732,F(700,30),T.pillT);
 const ax=W-M-150,ay=470;c.beginPath();c.arc(ax,ay,170,0,Math.PI*2);c.fillStyle=D?"rgba(255,255,255,.06)":"rgba(255,255,255,.7)";c.fill();
 /* Stats de compétences */
 line(810);
 if(P.done<3){rr(M,880,W-2*M,300,40);c.fillStyle=T.box;c.fill();if(!D){c.strokeStyle="#e3e0d9";c.lineWidth=2;c.stroke()}
  txt("Mes 6 compétences",W/2,1000,F(800,50),T.tx,"center",-1);txt("se débloquent après 3 leçons",W/2,1056,F(500,32),T.mu,"center");
  txt(P.done+" / 3",W/2,1118,F(700,30),T.ac,"center",2)}
 else P.sk.forEach(([n,v],i)=>{const col=i%2,row=Math.floor(i/2),x=M+col*((W-2*M)/2),y=930+row*128;
  txt(v==null?"–":String(v),x,y,F(800,86),T.tx,"left",-2);c.font=F(800,86);const w=Math.max(c.measureText(v==null?"–":String(v)).width,96);txt(n,x+w+22,y-12,F(700,26),T.mu,"left",3)});
 line(1222);
 /* Chiffres clés */
 const K=[[P.done,"LEÇONS"],[P.mastered,"MAÎTRISÉES"],[P.best+" j","RECORD"],[P.test==null?"–":P.test+" %","MEILLEUR TEST"]],cw=(W-2*M)/4;
 K.forEach(([v,n],i)=>{const x=M+cw*i+cw/2;txt(String(v),x,1340,F(800,66),T.tx,"center",-1);txt(n,x,1390,F(700,22),T.mu,"center",2)});
 /* Passé / présent / futur */
 const by=1450,bw=W-2*M;rr(M,by,bw,22,11);c.fillStyle=T.track;c.fill();c.save();rr(M,by,bw,22,11);c.clip();let bx=M;
 [P.dn.passe,P.dn.present,P.dn.futur].forEach((n,i)=>{const w=bw*n/Math.max(1,P.total);c.fillStyle=T.dir[i];c.fillRect(bx,by,w,22);bx+=w});c.restore();
 txt("Passé "+P.dn.passe+" · Présent "+P.dn.present+" · Futur "+P.dn.futur+"  ·  "+P.cards+" carte"+(P.cards>1?"s":"")+(P.rares?" dont "+P.rares+" rare"+(P.rares>1?"s":""):"")+(P.badges?"  ·  "+P.badges+" badge"+(P.badges>1?"s":""):""),M,1522,F(500,28),T.mu);
 /* Défi */
 rr(M,1590,W-2*M,190,40);c.fillStyle=T.box;c.fill();if(!D){c.strokeStyle="#e3e0d9";c.lineWidth=2;c.stroke()}
 txt("Et toi, tu en es où ?",W/2,1700,F(800,56),T.tx,"center",-1);txt("Découvre Curio sur @berinserg",W/2,1746,F(500,26),T.mu,"center");
 txt("A BERINSERG PRODUCT",W/2,1868,F(600,18),D?"rgba(255,255,255,.38)":"rgba(17,17,20,.34)","center",4);
 /* Avatar (dessin vectoriel de l'app) */
 let sv=avatarSVG(myAv(),300,1);if(!/xmlns=/.test(sv))sv=sv.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.onload=()=>{c.drawImage(im,ax-150,ay-150,300,300);res(cv)};im.onerror=()=>res(cv);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sv)})}
/* Fenêtre de partage commune (profil et cartes) : aperçu, puis partage ou enregistrement */
function shareImage(title,file,draw){const m=document.createElement("div");m.className="sheet lvl prf shr";m.innerHTML='<div class="card" style="text-align:left"><div class="lvh"><b>'+esc(title)+'</b><button data-r="0" aria-label="Fermer">'+ic("x",16)+'</button></div><div class="prfw"><div class="prfl">Création de l\'image…</div></div></div>';
 m.onclick=e=>{if(e.target===m||e.target.closest("[data-r]"))m.remove()};document.body.appendChild(m);
 const ko=()=>{const p=m.querySelector(".prfl");if(p)p.textContent="L'image n'a pas pu être créée. Réessaie dans un instant."};
 draw().then(cv=>cv.toBlob(b=>{if(!b)return ko();const u=URL.createObjectURL(b),f=new File([b],file,{type:"image/png"}),can=navigator.canShare&&navigator.canShare({files:[f]});
  m.querySelector(".prfw").innerHTML='<img class="prfi" src="'+u+'" alt="'+esc(title)+'"><button class="pbtn" data-sh="1">'+ic("share",18)+(can?'Partager ou enregistrer':'Enregistrer l\'image')+'</button><p class="mut prfh">'+(can?'Choisis « Enregistrer l\'image » pour la garder dans Photos, ou envoie-la directement.':'Sur iPhone, tu peux aussi appuyer longuement sur l\'image puis choisir « Enregistrer dans Photos ».')+'</p>';
  m.querySelector("[data-sh]").onclick=()=>{if(can)navigator.share({files:[f],title}).catch(()=>{});else{const a=document.createElement("a");a.href=u;a.download=file;document.body.appendChild(a);a.click();a.remove()}}},"image/png")).catch(ko)}
const shareProfile=()=>shareImage("Mon profil Curio","curio-profil.png",drawProfileCard);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-act="shareprof"]');if(b)shareProfile()});
