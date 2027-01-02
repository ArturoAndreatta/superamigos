/* Batalhas: as lutas com chefe que o mod Placar dos Chefes guardou (docs/62). O vigia manda cada uma pro banco e a página lê
   de lá, então a lista anda sozinha, sem publicar o site. Carrega depois do guias.js e antes do wiki.js.
   Tudo que vem do banco passa pelo esc ou vira número. */
const BT_URL="https://netheria-default-rtdb.firebaseio.com/batalhas",BT_MAX=300;
/* os chefes que têm placar e quantas esmeraldas pagam aos três primeiros: igual ao mod-placar-chefes/res/placar_chefes.json */
const BT_PREMIO={"zz_trono:rei":[30,18,12],"zz_abismo:warden":[20,12,8],"zz_ignar:ignar":[20,12,8],"zz_selva:rei":[20,12,8],"zz_enxame:rainha":[20,12,8],"zz_jarl:jarl":[20,12,8],"zz_montanha:roc":[20,12,8],"navios:kraken":[20,12,8],"navios:capitao_pirata":[8,5,3],"minecraft:wither":[20,12,8],"minecraft:ender_dragon":[14,8,5],"adventurez:void_shadow":[20,12,8],"adventurez:the_eye":[20,12,8],"adventurez:blackstone_golem":[14,8,5],"graveyard:lich":[14,8,5],"alexsmobs:void_worm":[8,5,3],"alexsmobs:farseer":[8,5,3],"alexsmobs:warped_mosco":[8,5,3]},BT_CHEFES=Object.keys(BT_PREMIO);
const btPaga=id=>BT_PREMIO[id]&&BT_PREMIO[id].join(", ").replace(/, (\d+)$/," e $1");
let BT={l:null,f:{chefe:"",quem:"",r:""},n:20};
const btTempo=s=>s<60?s+"s":s<3600?`${Math.floor(s/60)}min ${s%60}s`:`${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}min`;
const btData=s=>new Date(s*1000).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
const btN=x=>Number(x)||0,btR=x=>fmt(Math.round(btN(x)));
const btDist=m=>btN(m)>=1000?(btN(m)/1000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" km":btR(m)+" m";
const btLista=x=>Array.isArray(x)?x.filter(Boolean):Object.values(x||{});
/* o Warden comum saiu do placar por não ser chefe: as lutas antigas dele somem da lista, e o link de cada uma ainda abre */
/* arruma o que veio do banco: lista vazia some lá, e número pode faltar. A ordem de quem lutou é a do mod: o primeiro é o MVP */
const btLe=b=>b&&b.chefe&&b.em?{...b,id:String(b.id),chefe:String(b.chefe),dur:Math.max(1,btN(b.dur)),gente:btLista(b.gente).map(p=>({...p,n:String(p.n),armas:btLista(p.armas)}))}:null;
const btNome=b=>X.criaturas[b.chefe]?nomeC(b.chefe):b.nome;
const btHref=b=>BASE+"batalha/"+encodeURIComponent(b.id);
const btSoma=(b,k)=>b.gente.reduce((a,p)=>a+btN(p[k]),0);
const btMvp=p=>btN(p.mvp)?` <b class="bt-mvp" title="O melhor da batalha">MVP</b>`:"";
const btFim=b=>b.venceu?`<span class="bt-r sim">Vitória</span>`:`<span class="bt-r">Derrota</span>`;
const btPega=u=>fetch(u,{cache:"no-store"}).then(r=>{if(!r.ok)throw r.status;return r.json()});
const btEspera=t=>`<div class="carregando" role="status"><span></span>${t}</div>`;
const btTopo=(t,s,m)=>`${migalha(m)}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("minecraft:netherite_sword",44)}</span><h1>${esc(t)}</h1><p class="sub">${s}</p></header>`;

function pBatalhas(q){
 BT.f={chefe:q.get("chefe")||"",quem:q.get("quem")||"",r:q.get("fim")||""};BT.n=20;
 return btTopo("Batalhas","Toda luta com os chefes grandes, ganha ou perdida, com o que cada um fez.",[[url.cat("chefes"),"Chefes"],[null,"Batalhas"]])+`<div class="q-como"><div><b>O que conta</b><p>Dano, cura, distância, golpe segurado e mortes de cada um. No fim da luta sai um resumo no chat, com o link pra página dela.</p></div><div><b>MVP</b><p>Com duas pessoas ou mais, é quem mais ajudou: dano no chefe, cura nos amigos e golpe segurado. Morrer desconta.</p></div><div><b>Esmeraldas</b><p>Na vitória em grupo, os três primeiros ganham de ${btPaga("minecraft:wither")} nos chefes mais difíceis a ${btPaga("alexsmobs:farseer")} nos mais fáceis. O valor de cada um está em <a href="${url.cat("chefes")}">Chefes</a>.</p></div></div><div id="bt-l">${btEspera("Buscando as batalhas...")}</div>`}
function pBatalha(id){
 return btTopo("Batalha","O que cada um fez nessa luta.",[[url.cat("chefes"),"Chefes"],[BASE+"batalhas","Batalhas"],[null,"Batalha"]]).replace('class="titulo','id="bt-t" class="titulo')+`<div id="bt-u" data-id="${esc(id)}">${btEspera("Buscando a batalha...")}</div>`}

const btErro=(t,s)=>`<div class="g-nada"><p><b>${t}</b></p><p>${s}</p></div>`;
const btOp=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}"${k===v?" selected":""}>${esc(t)}</option>`).join("");
function btCartao(b){
 const p=b.gente[0]||{};
 return`<article class="bt-c"><a class="bt-f" href="${btHref(b)}" tabindex="-1" aria-hidden="true">${icC(b.chefe,72)}</a><div class="bt-m"><h3><a href="${btHref(b)}">${esc(btNome(b))}</a></h3><small>${btData(b.em)}, ${btTempo(b.dur)}</small><p class="bt-g">${b.gente.slice(0,6).map(x=>`<span>${esc(x.n)}${btMvp(x)}</span>`).join("")}${b.gente.length>6?`<span>e mais ${b.gente.length-6}</span>`:""}</p></div>
 <div class="bt-x">${btFim(b)}<small>${b.venceu?`${btR(btSoma(b,"dano"))} de dano ${b.gente.length>1?"do grupo":`de ${esc(p.n||"")}`}`:`sobrou ${btN(b.resta)}% da vida`}</small></div></article>`}
function btDesenha(anima){
 const box=$("#bt-l");if(!box||!BT.l)return;const f=BT.f;
 if(!BT.l.length){box.innerHTML=btErro("Nenhuma batalha ainda.","A primeira luta com um chefe grande aparece aqui assim que acabar.");return}
 const l=BT.l.filter(b=>(!f.chefe||b.chefe===f.chefe)&&(!f.quem||b.gente.some(p=>p.n===f.quem))&&(!f.r||(f.r==="vitoria")===!!b.venceu));
 const chefes=[...new Map(BT.l.map(b=>[b.chefe,btNome(b)]))].sort((a,b)=>a[1].localeCompare(b[1])),gente=[...new Set(BT.l.flatMap(b=>b.gente.map(p=>p.n)))].sort((a,b)=>a.localeCompare(b));
 const sel=(k,t,todos,ops)=>`<label class="ordem"><span>${t}</span><select data-bt="${k}">${btOp([["",todos],...ops],f[k])}</select></label>`;
 const v=l.filter(b=>b.venceu).length;
 box.innerHTML=`<div class="g-barra">${sel("chefe","Chefe","Todos",chefes)}${sel("quem","Quem lutou","Todo mundo",gente.map(n=>[n,n]))}${sel("r","Fim","Todos",[["vitoria","Vitória"],["derrota","Derrota"]])}<span id="g-n" role="status">${plural(l.length,"batalha","batalhas")}, ${plural(v,"vitória","vitórias")}</span></div>`+
  (l.length?`<div class="bts${anima&&!calmo?" abrindo":""}">${l.slice(0,BT.n).map(btCartao).join("")}</div>${l.length>BT.n?`<button type="button" class="botao g-mais" data-bt-mais>Mostrar mais ${Math.min(20,l.length-BT.n)} de ${fmt(l.length-BT.n)}</button>`:""}`:btErro("Nenhuma batalha com esse filtro.","Troque o chefe, a pessoa ou o fim da luta."));
 $$("[data-bt]",box).forEach(s=>s.onchange=()=>{const k=s.dataset.bt;f[k]=s.value;BT.n=20;btDesenha(true);$(`[data-bt=${k}]`).focus();
  const u=new URLSearchParams();if(f.chefe)u.set("chefe",f.chefe);if(f.quem)u.set("quem",f.quem);if(f.r)u.set("fim",f.r);const t=u.toString();history.replaceState(null,"",BASE+"batalhas"+(t?"?"+t:""))});
 const m=$("[data-bt-mais]",box);if(m)m.onclick=()=>{const n=BT.n;BT.n+=20;btDesenha(false);const a=$$(".bt-c h3 a",box)[n];if(a)a.focus({preventScroll:true})}}

/* uma linha por número, com barra de quanto cada um fez perto de quem mais fez */
const BT_COL=[["dano","Dano",btR,"Vida que saiu do chefe de verdade, depois da armadura dele."],["dps","Dano por segundo",x=>n1(x),"O dano dividido pelo tempo da luta."],["maior","Maior golpe",btR,"O golpe que mais tirou vida."],["golpes","Golpes",btR,"Quantas vezes acertou o chefe."],
 ["cura","Cura",btR,"Vida devolvida a você e aos outros por habilidade, poção ou comida especial. A que volta sozinha de barriga cheia não conta."],["outros","Cura nos amigos",btR,"A parte da cura que foi pra outra pessoa."],["segurado","Dano segurado",btR,"O que o chefe bateu na pessoa e não saiu da vida: escudo, armadura, habilidade e passiva."],["levado","Dano levado",btR,"Tudo que tirou sua vida durante a luta."],["mortes","Mortes",btR,"Quantas vezes caiu na luta."],["dist","Distância",btDist,"Quanto andou, correu ou voou perto do chefe. Teleporte não conta."],["premio","Esmeraldas",btR,"O prêmio dos três primeiros numa vitória em grupo. Chefe mais difícil paga mais."]];
function btDetalhe(b){
 const g=b.gente.map(p=>({...p,dps:btN(p.dano)/b.dur})),tot=btSoma(b,"dano")||1;
 const col=BT_COL.filter(([k])=>k==="dano"||g.some(p=>btN(p[k])>0));
 const nums=[["Tempo",btTempo(b.dur)],["Dano somado",btR(btSoma(b,"dano"))],["Cura somada",btR(btSoma(b,"cura"))],["Mortes",btR(btSoma(b,"mortes"))]];
 return`<div class="bt-topo">${foto(b.chefe,150)}<div>${btFim(b)}<p class="lead">${b.venceu?`${esc(btNome(b))} caiu em ${btTempo(b.dur)}.`:`${esc(btNome(b))} ficou com ${btN(b.resta)}% da vida.`}</p>${X.criaturas[b.chefe]?chip("criatura",b.chefe,"Ver a página do chefe"):""}</div>
 <dl class="bt-n">${nums.map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
 <section class="sec"><h2>Quem lutou</h2><div class="bt-tab" tabindex="0" role="region" aria-label="Números de cada pessoa"><table><thead><tr><th scope="col">Nome</th>${col.map(([,t,,a])=>`<th scope="col">${t} <button type="button" class="bt-i" data-ajuda="${esc(a)}" data-nome="${esc(t)}" aria-label="O que é ${esc(t)}">i</button></th>`).join("")}</tr></thead>
 <tbody>${g.map((p,i)=>`<tr><th scope="row"><i>${i+1}</i>${esc(p.n)}${btMvp(p)}</th>${col.map(([k,,f])=>{const m=Math.max(...g.map(x=>btN(x[k]))),v=btN(p[k]);return`<td${v&&v===m&&g.length>1&&k!=="mortes"&&k!=="levado"?' class="top"':""}>${f(v)}${k==="dano"?`<small>${Math.round(v/tot*100)}%</small><span class="barrinha" style="--v:${m?v/m:0}"><i></i></span>`:""}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>${g.some(p=>btN(p.mvp))?`<p class="nota-r">O MVP é quem mais ajudou o grupo: conta o dano no chefe, a cura nos amigos e o que segurou dos golpes do chefe. Morrer desconta.</p>`:""}</section>
 ${g.some(p=>p.armas.length)?`<section class="sec"><h2>Com o que bateu</h2><p class="nota-r">O que estava na mão na hora de cada golpe. Dano de habilidade conta pra arma que a pessoa segurava.</p><ul class="bt-a">${g.filter(p=>p.armas.length).map(p=>`<li><b>${esc(p.n)}</b><div class="chips">${p.armas.map(a=>{const i=String(a.i);return i==="minecraft:air"?`<span class="chip">Mão vazia <small>${btR(a.d)}</small></span>`:(temItem(i)?chip("item",i):`<span class="chip">${esc(bonito(i))}</span>`)+`<small>${btR(a.d)}</small>`}).join("")}</div></li>`).join("")}</ul></section>`:""}`}

function ligaBatalhas(){
 const l=$("#bt-l"),u=$("#bt-u");
 if(l)btPega(BT_URL+`.json?orderBy=%22%24key%22&limitToLast=${BT_MAX}`).then(d=>{BT.l=Object.values(d||{}).map(btLe).filter(b=>b&&b.chefe!=="minecraft:warden").sort((a,b)=>b.em-a.em);if(l.isConnected)btDesenha(true)}).catch(()=>{if(l.isConnected)l.innerHTML=btErro("Não deu pra buscar as batalhas.","Confere a internet e recarrega a página.")});
 if(!u)return;
 /* quem clica no link do chat pode chegar antes da luta: tenta por um minuto */
 const id=u.dataset.id;if(!/^[a-z0-9]{6,14}$/.test(id)){u.innerHTML=btErro("Essa batalha não existe.",`Veja <a href="${BASE}batalhas">todas as batalhas</a>.`);return}
 let vez=0;const busca=()=>btPega(`${BT_URL}/${id}.json`).then(d=>{if(!u.isConnected)return;const b=btLe(d);
   if(b){const t=(b.venceu?"Vitória contra ":"Derrota contra ")+btNome(b);$("#bt-t h1").textContent=t;$("#bt-t .sub").textContent=btData(b.em);document.title=t+" · Wiki de Netheria";u.innerHTML=btDetalhe(b);if(!calmo)u.classList.add("abrindo");return}
   if(++vez<20){u.innerHTML=btEspera("A batalha ainda está chegando...");setTimeout(()=>u.isConnected&&busca(),3000);return}
   u.innerHTML=btErro("Essa batalha não está aqui.",`Se acabou de acontecer, recarregue daqui a pouco. Ou veja <a href="${BASE}batalhas">todas as batalhas</a>.`)})
  .catch(()=>{if(u.isConnected)u.innerHTML=btErro("Não deu pra buscar a batalha.","Confere a internet e recarrega a página.")});
 busca()}
