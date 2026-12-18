/* Curio · Carte de profil partageable (1080 × 1350, format 4:5 : entière dans les messages et sur Instagram) */
function profileData(){const rk=rankOf(S.xp||0),ok=LESSONS.filter(l=>S.results[l.id]&&S.results[l.id].ok),st=streaks();
 const dirN=d=>ok.filter(l=>l.dir===d).length,dn={passe:dirN("passe"),present:dirN("present"),futur:dirN("futur")};
 const tops=Object.entries(dn).sort((a,b)=>b[1]-a[1]),mx=tops[0][1],mn=tops[2][1];
 const title=ok.length<3?"Nouveau curieux":ok.length>=6&&mx-mn<=1?"Esprit encyclopédique":{passe:"Spécialiste du passé",present:"Expert du présent",futur:"Explorateur du futur"}[tops[0][0]];
 const B=(S.bilans||[]).filter(b=>b.total>0),best=B.length?Math.max(...B.map(b=>Math.round(b.score/b.total*100))):null;
 const rar=LESSONS.map(l=>rarityOf(l.id)),cards=rar.filter(t=>t>=0).length,rares=rar.filter(t=>t>=1).length;
 return {badges:Object.keys(S.badges||{}).length,name:(S.profile.name||"").trim()||"Moi",xp:S.xp||0,rank:rk.name,title,sv:skillView(),done:ok.length,mastered:ok.filter(l=>(S.mastered||{})[l.id]).length,best:st.best,cur:st.cur,test:best,dn,total:LESSONS.length,cards,rares}}
function drawProfileCard(){return new Promise(res=>{
 const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),D=isDark(),P=profileData(),M=84;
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
 lg(M-5,46,56);txt("CURIO",M+62,98,F(700,28),T.ac,"left",6);
 txt(new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}).toUpperCase().replace(".",""),W-M,98,F(600,24),T.mu,"right",3);
 /* Héros : score, nom, niveau, titre, avatar */
 txt(String(P.xp),M-5,300,F(800,fit(String(P.xp),540,800,180)),T.tx,"left",-5);
 txt("POINTS DE SAVOIR",M,344,F(700,24),T.ac,"left",5);
 txt(P.name,M,428,F(800,fit(P.name,540,800,64)),T.tx);
 txt(P.rank,M,478,F(600,36),T.ac);
 c.font=F(700,26);const pw=c.measureText(P.title).width+48;rr(M,504,pw,54,27);c.fillStyle=T.pill;c.fill();txt(P.title,M+24,540,F(700,26),T.pillT);
 const ax=W-M-150,ay=318;c.beginPath();c.arc(ax,ay,150,0,Math.PI*2);c.fillStyle=D?"rgba(255,255,255,.06)":"rgba(255,255,255,.7)";c.fill();
 /* Ce que tu maîtrises */
 line(604);
 if(P.done<3){rr(M,644,W-2*M,300,36);c.fillStyle=T.box;c.fill();if(!D){c.strokeStyle="#e3e0d9";c.lineWidth=2;c.stroke()}
  txt("Ce que tu maîtrises",W/2,764,F(800,44),T.tx,"center",-1);txt("s'affiche après 3 leçons",W/2,814,F(500,28),T.mu,"center");
  txt(P.done+" / 3",W/2,872,F(700,28),T.ac,"center",2)}
 else{const sv=P.sv;txt("Ce que tu maîtrises",M,664,F(800,36),T.tx,"left",-.5);
  /* Résumé : point fort et point à renforcer, réduit si trop long */
  const sg=sv.strong.length?[[(sv.strong.length>1?"Points forts":"Point fort")+" : ",500,T.mu],[sv.strong.join(", "),700,T.tx]].concat(sv.weak?[["   ·   À renforcer : ",500,T.mu],[sv.weak,700,T.tx]]:[]):[["Tes scores apparaissent après 6 questions d'un même type.",500,T.mu]];
  let z=26;const sw=()=>sg.reduce((a,[t,w])=>{c.font=F(w,z);return a+c.measureText(t).width},0);while(sw()>W-2*M&&z>18)z--;
  let sx=M;sg.forEach(([t,w,col])=>{txt(t,sx,708,F(w,z),col);c.font=F(w,z);sx+=c.measureText(t).width});
  /* 6 jauges : nom, % ou « pas encore », barre */
  const gap=56,cw2=(W-2*M-gap)/2;
  sv.it.forEach((x,i)=>{const gx=M+(i%2)*(cw2+gap),gy=774+Math.floor(i/2)*72,nul=x.v==null;
   txt(x.n,gx,gy,F(600,26),nul?T.mu:T.tx);
   if(nul)txt("pas encore",gx+cw2,gy,F(500,24),T.mu,"right");else txt(x.v+" %",gx+cw2,gy,F(800,28),T.tx,"right");
   rr(gx,gy+15,cw2,12,6);c.fillStyle=T.track;c.fill();if(x.v){rr(gx,gy+15,Math.max(12,cw2*x.v/100),12,6);c.fillStyle=T.dir[0];c.fill()}})}
 line(966);
 /* Chiffres clés */
 const K=[[String(P.done),"Leçons","faites"],[String(P.mastered),"Leçons","acquises"],[String(P.best),"Record de","jours de suite"],[P.test==null?null:P.test+" %","Test du","7e jour"]],cw=(W-2*M)/4;
 K.forEach(([v,a,b],i)=>{const x=M+cw*i+cw/2;if(v==null)txt("à venir",x,1036,F(700,34),T.mu,"center");else txt(v,x,1044,F(800,56),T.tx,"center",-1);txt(a,x,1082,F(600,22),T.mu,"center");txt(b,x,1108,F(600,22),T.mu,"center")});
 /* Passé / présent / futur */
 const by=1140,bw=W-2*M;rr(M,by,bw,16,8);c.fillStyle=T.track;c.fill();c.save();rr(M,by,bw,16,8);c.clip();let bx=M;
 [P.dn.passe,P.dn.present,P.dn.futur].forEach((n,i)=>{const w=bw*n/Math.max(1,P.total);c.fillStyle=T.dir[i];c.fillRect(bx,by,w,16);bx+=w});c.restore();
 txt("Passé "+P.dn.passe+" · Présent "+P.dn.present+" · Futur "+P.dn.futur+"  ·  "+P.cards+" carte"+(P.cards>1?"s":"")+(P.rares?" dont "+P.rares+" rare"+(P.rares>1?"s":""):"")+(P.badges?"  ·  "+P.badges+" badge"+(P.badges>1?"s":""):""),M,1190,F(500,24),T.mu);
 /* Défi */
 rr(M,1224,W-2*M,86,28);c.fillStyle=T.box;c.fill();if(!D){c.strokeStyle="#e3e0d9";c.lineWidth=2;c.stroke()}
 txt("Et toi, tu en es où ?",M+32,1280,F(800,34),T.tx,"left",-.5);txt("Curio sur @berinserg",W-M-32,1278,F(500,24),T.mu,"right");
 /* Avatar (dessin vectoriel de l'app) */
 let sv=avatarSVG(myAv(),260,1);if(!/xmlns=/.test(sv))sv=sv.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.onload=()=>{c.drawImage(im,ax-130,ay-130,260,260);res(cv)};im.onerror=()=>res(cv);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sv)})}
/* Fenêtre de partage commune (profil et cartes) : aperçu, puis partage ou enregistrement */
function shareImage(title,file,draw){const m=document.createElement("div");m.className="sheet lvl prf shr";m.innerHTML='<div class="card" style="text-align:left"><div class="lvh"><b>'+esc(title)+'</b><button data-r="0" aria-label="Fermer">'+ic("x",16)+'</button></div><div class="prfw"><div class="prfl">Création de l\'image…</div></div></div>';
 m.onclick=e=>{if(e.target===m||e.target.closest("[data-r]"))m.remove()};document.body.appendChild(m);
 const ko=()=>{const p=m.querySelector(".prfl");if(p)p.textContent="L'image n'a pas pu être créée. Réessaie dans un instant."};
 draw().then(cv=>cv.toBlob(b=>{if(!b)return ko();const u=URL.createObjectURL(b),f=new File([b],file,{type:"image/png"}),can=navigator.canShare&&navigator.canShare({files:[f]});
  m.querySelector(".prfw").innerHTML='<img class="prfi" src="'+u+'" alt="'+esc(title)+'"><button class="pbtn" data-sh="1">'+ic("share",18)+(can?'Partager ou enregistrer':'Enregistrer l\'image')+'</button><p class="mut prfh">'+(can?'Choisis « Enregistrer l\'image » pour la garder dans Photos, ou envoie-la directement.':'Sur iPhone, tu peux aussi appuyer longuement sur l\'image puis choisir « Enregistrer dans Photos ».')+'</p>';
  m.querySelector("[data-sh]").onclick=()=>{if(can)navigator.share({files:[f],title}).catch(()=>{});else{const a=document.createElement("a");a.href=u;a.download=file;document.body.appendChild(a);a.click();a.remove()}}},"image/png")).catch(ko)}
const shareProfile=()=>shareImage("Mon profil Curio","curio-profil.png",drawProfileCard);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-act="shareprof"]');if(b)shareProfile()});
