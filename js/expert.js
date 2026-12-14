/* Curio · Défi expert */
/* Défi expert : questions pointues, en bonus */
function openExpert(list,title,lid,after){const before=lid?rarityOf(lid):-1;
 const xs=shuffle(list).map(x=>Object.assign({},x));if(!xs.length)return;
 const el=document.createElement("div");el.className="lsn dcol";el.setAttribute("style",(lid?dirStyle(L[lid].dir)+";":"")+"z-index:46");document.body.appendChild(el);
 let xi=0,xst=exState(xs[0]);const res=[];COMBO=0;
 function draw(){let h;
  if(xi<xs.length){const x=xs[xi];h='<div class="eyb">'+esc(title)+' · '+(xi+1)+' sur '+xs.length+'</div><div class="bar" style="margin:4px 0 16px"><i style="width:'+(xi/xs.length*100)+'%"></i></div><div class="xpert">Niveau expert</div><div id="exb">'+exHTML(x,xst)+'</div>'+(xst.done?'<button class="pbtn" id="nx">'+(xi<xs.length-1?"Suivante":"Voir mon score")+'</button>':x.t==="ordre"?'<button class="pbtn" id="val"'+(exReady(x,xst)?"":" disabled")+'>Valider</button>':'')}
  else{const sc=res.filter(Boolean).length;if(lid){const o=S.expert[lid];if(!o||sc>o.sc)S.expert[lid]={sc,tot:xs.length,date:today()}}addXP(sc*5);save();if(sc===xs.length){snd("level");confetti()}else snd("done");
   h='<div class="card" style="text-align:center;margin-top:6vh"><div class="xpert" style="margin:0 auto 8px">Niveau expert</div><div class="score'+(sc===xs.length?" ok":"")+'">'+sc+' / '+xs.length+'</div><p class="mut" style="font-size:15px;line-height:1.5">'+(sc===xs.length?"Sans faute au niveau expert. Impressionnant !":sc?"Ces questions sont volontairement difficiles : chaque bonne réponse rapporte 5 points.":"C'est le niveau le plus exigeant : relis la leçon et retente ta chance.")+'</p><div class="xpline">+'+(sc*5)+' points de savoir</div></div><button class="pbtn" id="dn">Terminer</button>';
   el.innerHTML='<div class="lw"><div class="enter">'+h+'</div></div>';el.querySelector("#dn").onclick=()=>{el.remove();const af=lid?rarityOf(lid):-1,go=()=>{render();after&&after()};if(lid&&af>before)revealCard(L[lid],af,before,go);else go()};flushRank();return}
  el.innerHTML='<div class="lw"><div class="lh"><button class="x" id="cl" aria-label="Fermer">'+ic("x",18)+'</button></div><div class="enter">'+h+'</div></div>';
  el.querySelector("#cl").onclick=()=>{el.remove();render();after&&after()};
  const x=xs[xi],fin=()=>{scoreEx(x,xst,res);const y=el.scrollTop;draw();el.scrollTop=y};
  exBind(el.querySelector("#exb"),x,xst,auto=>{if(auto&&!xst.done&&exReady(x,xst))fin();else{const y=el.scrollTop;draw();el.scrollTop=y}});
  const v=el.querySelector("#val");if(v)v.onclick=fin;
  const nx=el.querySelector("#nx");if(nx)nx.onclick=()=>{xi++;if(xi<xs.length)xst=exState(xs[xi]);draw();el.scrollTop=0};
 }
 draw();
}
