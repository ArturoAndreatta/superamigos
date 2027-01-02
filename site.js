/* Páginas, interativos, receitas, busca e status do server. O que aparece vem do resumo.js; o texto completo (conteudo.js) só entra na busca e abre na wiki. Fotos do vale em mundo.js. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const raiz=document.documentElement,pag=$("#pagina"),calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
const CATN={tool:["Ferramentas e armas","advancednetherite:netherite_diamond_sword"],arm:["Armaduras","advancednetherite:netherite_gold_chestplate"],food:["Comida","farmersdelight:hamburger"],item:["Itens","explorerscompass:explorerscompass"],block:["Blocos","farmersdelight:cooking_pot"]};
const ST={craft:["Bancada de trabalho","minecraft:crafting_table"],shapeless:["Bancada de trabalho","minecraft:crafting_table"],smelting:["Fornalha","minecraft:furnace"],blasting:["Alto-forno","minecraft:blast_furnace"],smoking:["Defumador","minecraft:smoker"],campfire_cooking:["Fogueira","minecraft:campfire"],smithing:["Bancada de ferraria","minecraft:smithing_table"],stonecutting:["Cortador de pedra","minecraft:stonecutter"],cooking:["Panela","farmersdelight:cooking_pot"],cutting:["Tábua de corte","farmersdelight:cutting_board"],brewing:["Suporte de poções",null],carving:["Ossuário (entalhe em osso)","graveyard:ossuary"],runes:["Altar de runas","runes:crafting_altar"]};
const SV={sol:'<path d="M8 8h8v8H8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',lua:'<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500 8 8 0 1 0 19.500 14.500z"/>',seta:'<path d="M5 12h14M13 6l6 6-6 6"/>',baixo:'<path d="M6 9l6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',lupa:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',como:'<path d="M6 3.5l12 8.2-5.4 1.1 3 5.7-2.6 1.4-3-5.8-4 3.8z"/>',cuida:'<path d="M12 4L2.8 19.5h18.4z"/><path d="M12 10v4.4M12 17v.1"/>',eu:'<path fill="#f4d7b8" stroke="none" d="M6 3h12v10H6z"/><path fill="#4a2f1d" stroke="none" d="M6 3h12v3H6z"/><path fill="#1f6f9c" stroke="none" d="M5 13h14v9H5z"/><path fill="#2b2320" stroke="none" d="M8.500 8h2v2h-2zM13.500 8h2v2h-2z"/>'};
const sv=n=>`<svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV[n]}</svg>`;
const guarda={le:(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}},poe:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

let D=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nm=id=>D.names[id]||(D.items[id]&&D.items[id][0])||id.split(":")[1].replace(/_/g," ");
const icon=(id,z)=>{const i=D.icons[id],t=z?`--z:${z}px;`:"";return i===undefined||i<0?`<i class="ic none" style="${t}"></i>`:`<i class="ic" style="${t}--x:${i%D.cols};--y:${Math.floor(i/D.cols)}"></i>`};
const enOf=id=>(D.en&&D.en[id])||"";
/* receitas do mesmo lugar ficam juntas; nas runas, a comum vem antes da forte */
const recOf=id=>{const l=D.recipes.filter(r=>r.o[0]===id);return id.startsWith("runes:")?l.sort((a,b)=>(a.t==="runes")-(b.t==="runes")||a.o[1]-b.o[1]):l};
const usesOf=id=>{const out=[];for(const r of D.recipes){const s=JSON.stringify([r.g,r.i,r.c,r.tool]);if(s.includes('"'+id+'"')||Object.entries(D.tags).some(([t,l])=>l.includes(id)&&s.includes('"#'+t+'"'))){if(!out.includes(r.o[0])&&r.o[0]!==id)out.push(r.o[0])}}return out};
const norm=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const dsc=id=>D.desc[id]||"";
/* números e habilidades que a dica do jogo mostra */
const doJogo=id=>{const[n,h]=D.jogo&&D.jogo[id]||[];return n?`<div class="jogo">${n.length?`<ul class="nums">${n.map(x=>{const i=x.lastIndexOf(" ");return`<li>${esc(x.slice(0,i))} <b>${esc(x.slice(i+1))}</b></li>`}).join("")}</ul>`:""}${h?`<dl>${h.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b[0].toUpperCase()+b.slice(1))}</dd>`).join("")}</dl>`:""}</div>`:""};
const ITEM=/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
const chip=(id,l)=>`<button type="button" class="chip" data-id="${esc(id)}">${icon(id,22)}${esc(l||nm(id))}</button>`;
/* a pontuação anda junto com o item, pra vírgula não cair sozinha na linha de baixo */
const texto=t=>t.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]([,.;:)!?]+)?/g,(m,id,l,p)=>p?`<span class="jn">${chip(id,l)}${p}</span>`:chip(id,l));
const puro=t=>t.replace(ITEM,(m,id,l)=>l||nm(id)).replace(/<[^>]+>/g,"").replace(/&quot;/g,'"').replace(/&gt;/g,">");
const lista=a=>a.length>1?a.slice(0,-1).join(", ")+" ou "+a[a.length-1]:a[0];
const vaiAteh=t=>{t.scrollIntoView({behavior:calmo?"auto":"smooth",block:"start"})};
let avisoT;const avisa=t=>{const a=$("#aviso");a.textContent=t;a.classList.add("on");clearTimeout(avisoT);avisoT=setTimeout(()=>a.classList.remove("on"),2200)};
async function copia(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement("textarea"),f=document.activeElement;a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();const ok=document.execCommand("copy");a.remove();if(f)f.focus();return ok}}

/* ---------- comida: n fome e s saturação em pontos (2 = 1 coxinha), t segundos, a come de barriga cheia, e efeitos, x extras, p porção ---------- */
const num=v=>String(v).replace(".",","),BAD=["Fome","Veneno","Náusea","Fraqueza"];
const dur=s=>s<60?s+" s":Math.floor(s/60)+" min"+(s%60?" "+s%60+" s":"");
const foodOf=id=>{const f=D.food&&D.food[id];return f&&f.p?{...D.food[f.p],part:f.p}:f};
const hunger=n=>`<span class="hg" role="img" aria-label="${num(n/2)} ${n>2?"coxinhas":"coxinha"} de fome">${"<i></i>".repeat(n>>1)}${n%2?'<i class="h"></i>':""}</span>`;
const effTxt=e=>`${e[0]}${e[1]>1?" "+["","I","II","III","IV"][e[1]]:""} por ${dur(e[2])}${e[3]<100?` (${e[3]}% de chance)`:""}`;
function foodBox(id){
 const f=foodOf(id);if(!f)return"";const bebe=!f.n,row=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;let h="";
 if(f.n)h+=row("Fome",`${hunger(f.n)}${num(f.n/2)} ${f.n>2?"coxinhas":"coxinha"}`);else h+=row("Fome","Não enche");
 const fx=[...(f.e||[]).map(e=>`<div${BAD.includes(e[0])?' class="bad"':""}>${esc(effTxt(e))}</div>`),...(f.x||[]).map(x=>`<div>${esc(x)}</div>`)];if(fx.length)h+=row("Efeito",fx.join(""));
 if(f.a&&f.n)h+=row("Barriga cheia","Dá pra comer mesmo assim");
 return`<div class="eat"><b>${f.part?(f.part.endsWith("_slice")?"Cada fatia":"Cada porção"):bebe?"Ao tomar":"Ao comer"}</b><dl>${h}</dl></div>`}
const foodTip=id=>{const f=foodOf(id);return f?(f.n?hunger(f.n):"")+[...(f.e||[]).map(effTxt),...(f.x||[])].map(t=>`<small>${esc(t)}</small>`).join(""):""};

/* ---------- lugares ---------- */
const LUG=[...CH.map(c=>({id:c[0],ic:c[1],cor:c[2],nome:c[3],tit:c[4],c})),
 {id:"inventario",ic:"minecraft:crafting_table",cor:"#b0703a",nome:"Todos os itens",tit:"Tudo que o pack adiciona"},
 {id:"teclas",ic:"minecraft:tripwire_hook",cor:"#5f7f6a",nome:"Teclas",tit:"Cola de teclas"}];
const ATALHO={habilidades:["arvore"],altares:["chefes","w-altares"],peixes:["pesca","w-peixes"],baixar:["mapa","baixar"],jogar:["mapa","jogar"],lista:["mapa","lista"]};
const acha=id=>LUG.find(l=>l.id===id);
let foi=new Set(guarda.le("visitados",[]).filter(acha)),atual=null,proximo=null;
const visita=id=>{if(!acha(id)||foi.has(id))return;foi.add(id);guarda.poe("visitados",[...foi]);conta()};
const conta=()=>{$("#quantos").textContent=`${foi.size} de ${LUG.length}`;$$(".pino").forEach(p=>p.classList.toggle("ja",foi.has(p.dataset.l)))};
const grupos=()=>{const g=[];for(const l of LUG){const n=GROUPS.find(x=>x[0]===l.id);if(n)g.push([n[1],[]]);g[g.length-1][1].push(l)}
 return g.map(([n,ls])=>`<div class="grupo"><h3>${n}</h3><ul>${ls.map(l=>`<li><a class="lug${foi.has(l.id)?" ja":""}" href="#${l.id}"${l.id===atual?' aria-current="page"':""}>${icon(l.ic)}<div><b>${l.nome}</b><span>${l.tit}</span></div>${foi.has(l.id)?sv("ok").replace('aria-hidden="true"','role="img" aria-label="Já visitado"'):""}</a></li>`).join("")}</ul></div>`).join("")};

/* ---------- blocos de leitura ---------- */
/* no site (e no servidor de teste) a wiki mora do lado; no artifact e no arquivo offline, abre a do site */
const SITE="https://arturoandreatta.github.io/superamigos",PERTO=location.pathname.startsWith("/superamigos/"),WIKI=(PERTO?"":SITE+"/")+"wiki/",FORA=PERTO?"":' target="_blank" rel="noopener"';
const wikiItem=id=>D.items[id]?WIKI+"item/"+id.split(":").map(x=>x.split("/").map(encodeURIComponent).join("/")).join("/"):"";
const limpo=t=>t.replace(/^\d+\. /,"");
const cartao=(cap,[n,ic,t,x,como])=>{const ns=[n].flat();return`<article class="tp" id="t${ns[0]}">${ns.slice(1).map(i=>`<i id="t${i}"></i>`).join("")}${icon(ic,44)}<div><h3>${t}</h3><p>${texto(x)}</p>${como?`<div class="como">${sv("como")}<div>${como}</div></div>`:""}<a class="mais" href="${WIKI}mecanica/${cap}-${ns[0]}"${FORA} aria-label="Ver ${esc(t)} na wiki">Ver na wiki ${sv("seta")}</a></div></article>`};
const frase=t=>(/^.*?[.!?](?=\s|$)/.exec(t)||[t])[0];
function monta(l){
 const c=l.c,T=c[7],usados=new Set(),sec=[];let s=null;const abre=n=>{s={n,b:[]};sec.push(s)};
 for(const b of RESUMO[l.id]||[]){
  if(b[0]==="h"){abre(b[1]);continue}if(!s)abre(l.tit);
  if(b[0]==="w")s.b.push(`<div class="pal rv" data-w="${b[1]}" id="w-${b[1]}"></div>`),b.slice(2).forEach(i=>usados.add(i));
  else{[b[0]].flat().forEach(i=>usados.add(i));s.b.push([cartao(l.id,b)])}}
 /* assunto novo que ainda não tem cartão */
 const novos=T.map((t,i)=>i).filter(i=>T[i]&&!usados.has(i));
 if(novos.length){abre("E mais");novos.forEach(i=>s.b.push([cartao(l.id,[i,l.ic,limpo(T[i][0]),frase(T[i][1])])]))}
 for(const x of sec){x.h="";let g=[];const fecha1=()=>{if(g.length)x.h+=`<div class="cartoes">${g.join("")}</div>`;g=[]};for(const b of x.b){if(Array.isArray(b))g.push(b[0]);else{fecha1();x.h+=b}}fecha1()}
 if(c[8])s.h+=`<aside class="dica rv">${icon(l.ic)}<p>${texto(c[8])}</p></aside>`;
 return sec}

/* ---------- interativos. Cada um recebe a caixa vazia e se monta ---------- */
const desl=(id,rot,min,max,val,passo=1)=>`<div class="desliza"><label for="${id}"><span>${rot}</span><output for="${id}"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${passo}" value="${val}"></div>`;
const ligaD=(e,f)=>{const i=$("input[type=range]",e),o=$("output",e);const g=()=>{i.style.setProperty("--v",(i.value-i.min)/(i.max-i.min)*100+"%");f(+i.value,o,i)};i.addEventListener("input",g);g()};
const aperta=(bs,b)=>bs.forEach(x=>x.setAttribute("aria-pressed",x===b));
const W={
horizonte(e){e.className="seg";e.setAttribute("role","group");e.setAttribute("aria-label","Comparar o horizonte");e.innerHTML='<button type="button" aria-pressed="false">Sem o pack</button><button type="button" aria-pressed="true">Com o pack</button>';const b=$$("button",e);b.forEach((x,i)=>x.onclick=()=>{aperta(b,x);Mundo.nevoa(!i)})},
zoom(e){e.innerHTML='<button type="button" class="bt">Segure pra dar zoom</button>';const b=$("button",e),v=x=>Mundo.zoom(x?2.6:1);b.onpointerdown=ev=>{b.setPointerCapture(ev.pointerId);v(1)};b.onpointerup=b.onpointercancel=()=>v(0);b.oncontextmenu=ev=>ev.preventDefault();b.onkeydown=ev=>{if(ev.key===" "||ev.key==="Enter"){ev.preventDefault();v(1)}};b.onkeyup=b.onblur=()=>v(0)},
altares(e){
 e.innerHTML=`<div class="seg" role="group" aria-label="Altar">${ALTARES.map((a,i)=>`<button type="button" aria-pressed="${!i}">${a.t}</button>`).join("")}</div><div class="altar"><canvas role="img"></canvas><div><h3></h3><p class="sub">Clique num passo pra ver como fica até ali.</p><ol></ol></div></div>`;
 const cv=$("canvas",e),im=new Image();im.src="atlas.webp?v=695ca64a29";let a=ALTARES[0],ate=a.passos.length;
 const des=()=>desenhaAltar(cv,im,D.icons,D.cols,a,ate);
 const tudo=()=>{$("h3",e).textContent=a.onde;cv.setAttribute("aria-label",a.t+" montado");$("ol",e).innerHTML=a.passos.map((p,i)=>`<li><button type="button" class="passo" aria-pressed="${i===ate-1}">${icon(p[1],40)}<span><b>${p[0]} ${esc(nm(p[1]))}</b><br>${p[2]}</span></button></li>`).join("");des()};
 $(".seg",e).onclick=ev=>{const t=ev.target.closest("button");if(!t)return;const bs=$$(".seg button",e);aperta(bs,t);a=ALTARES[bs.indexOf(t)];ate=a.passos.length;tudo()};
 $("ol",e).onclick=ev=>{const t=ev.target.closest(".passo");if(!t)return;const bs=$$(".passo",e);ate=bs.indexOf(t)+1;aperta(bs,t);des()};
 im.onload=des;new ResizeObserver(des).observe(cv);tudo()},
classes(e){e.innerHTML=`<div class="seg" role="group" aria-label="Classe">${D.skills.classes.map((c,i)=>`<button type="button" data-k="${c.id}" aria-pressed="${!i}">${icon(c.r.i,24)}${SKN[c.id]}</button>`).join("")}</div><div class="ficha"></div>`;
 const v=id=>{const c=D.skills.classes.find(x=>x.id===id),t=CLASSE[id]&&acha("classes").c[7][CLASSE[id]],f=$(".ficha",e),g=GASTA[id],ft=[...new Set(c.t.flatMap(t=>t.s.map(s=>s.b)).filter(Boolean))];f.innerHTML=`<button type="button" class="slot" data-id="${c.r.i}" aria-label="${esc(nm(c.r.i))}">${icon(c.r.i)}</button><div><h3>${SKN[id]}</h3>${t?`<p>${texto(frase(t[1]))}</p>`:""}<dl><dt>Livro</dt><dd>${chip(c.r.i)}</dd><dt>Gasta</dt><dd>${g?chip(g):"Nada, é só usar"}</dd><dt>Feitiços que a árvore melhora</dt><dd>${ft.map(esc).join(", ")}</dd></dl><p style="margin-top:14px"><a href="#arvore" data-cls="${id}">Montar a árvore de ${SKN[id].toLowerCase()}</a></p>${t?`<a class="mais" href="${WIKI}mecanica/classes-${CLASSE[id]}"${FORA}>Ver as habilidades na wiki ${sv("seta")}</a>`:""}</div>`;f.classList.remove("muda");void f.offsetWidth;f.classList.add("muda")};
 e.addEventListener("click",ev=>{const l=ev.target.closest("[data-cls]");if(l){const s=guarda.le("arvore",{});s.m="classes";s.foco=l.dataset.cls;guarda.poe("arvore",s);return}const b=ev.target.closest(".seg button");if(b){aperta($$(".seg button",e),b);v(b.dataset.k)}});v(D.skills.classes[0].id)},
runas(e){let r=1,m=0,alt=true,q=8;
 e.innerHTML=`<h3>Quantas runas isso rende?</h3><div class="linha-u"><div class="seg" role="group" aria-label="Runa" data-g="r">${RUNES.map((x,i)=>`<button type="button" aria-pressed="${i===r}">${icon(x[0],26)}${x[1]}</button>`).join("")}</div><div class="seg" role="group" aria-label="Onde fazer" data-g="a"><button type="button" aria-pressed="false">${icon("minecraft:crafting_table",24)}Na mão</button><button type="button" aria-pressed="true">${icon("runes:crafting_altar",24)}No altar</button></div></div><div class="mesa"><div><h4>Com qual material</h4><div class="mats"></div>${desl("qt","Quantos você tem",1,64,q)}<div class="conta-r"></div></div><div class="rende" aria-live="polite"></div></div>`;
 const des=()=>{const x=RUNES[r],ms=[...x[2].map(i=>[i,2]),...x[3].map(i=>[i,4])];if(m>=ms.length)m=0;$(".mats",e).innerHTML=ms.map((k,i)=>`<button type="button" aria-pressed="${i===m}">${icon(k[0],32)}${esc(nm(k[0]))}</button>`).join("");const n=ms[m][1]*(alt?4:1);$(".conta-r",e).innerHTML=`${icon("minecraft:cobblestone",40)}<b>${q}</b> + ${icon(ms[m][0],40)}<b>${q}</b>`;$(".rende",e).innerHTML=`${icon(x[0])}<b>${q*n}</b><span>${n} de cada vez</span>`};
 e.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const g=b.parentNode,i=[...g.children].indexOf(b);if(g.dataset.g==="r"){r=i;m=0;aperta([...g.children],b)}else if(g.dataset.g==="a"){alt=!!i;aperta([...g.children],b)}else if(g.className==="mats"){m=i;des();$$(".mats button",e)[i].focus();return}else return;des()});
 ligaD(e,(v,o)=>{q=v;o.textContent=v;des()})},
/* a árvore do jogo: mesmas posições, ligações e travas (D.skills.mapa, tirado do mod por tools/skills.py). Arrasta, dá zoom e gasta ponto */
arvore(e){
 /* cada ferramenta e cada arma tem os pontos só dela, então é um mapa separado: S.m pode ser classes ou o id de uma delas */
 const TO=D.skills.tools||[],AR=D.skills.arms||[],FE=[...TO,...AR],MS=["classes",...FE.map(t=>t.id)],S={m:"classes",foco:"fire",fer:"minerador",arma:"arma_sword",...guarda.le("arvore",{})};for(const m of MS){const n=D.skills.mapa[m].n.length;if(!Array.isArray(S[m])||S[m].some(i=>!(i>=0&&i<n)))S[m]=[]}if(!MS.includes(S.m))S.m="classes";const fer=()=>FE.find(t=>t.id===S.m),arma=()=>AR.some(t=>t.id===S.m);
 const CL=D.skills.classes,toque=matchMedia("(hover:none)").matches;
 const dado=p=>{let o=S.m==="classes"?CL.find(c=>c.id===p.split(".")[0]):fer().nos;for(const k of p.split(".").slice(1))o=o[k];return o};
 e.classList.remove("pal");e.classList.add("arv");
 e.innerHTML=`<div class="arv-t"><div class="seg" role="group" aria-label="Qual árvore"><button type="button" data-m="classes">${icon("wizards:spell_book/fire",24)}Classes</button><button type="button" data-m="arms">${icon("minecraft:iron_sword",24)}Armas</button>${TO.length?`<button type="button" data-m="tools">${icon("minecraft:diamond_pickaxe",24)}Ferramentas</button>`:""}</div><div class="arv-p"><ol aria-hidden="true"></ol><span role="status"></span></div></div>
 <div class="arv-v" role="application" aria-label="Árvore de habilidades. Setas andam entre as habilidades, Enter pega ou tira."><div class="arv-c"></div><div class="arv-z"><button type="button" data-z="1.35" aria-label="Aproximar">+</button><button type="button" data-z=".74" aria-label="Afastar">-</button></div><div class="arv-d" hidden></div></div>
 <div class="arv-b"><div class="arv-f"></div><div><button type="button" class="lk" data-a="copia">Copiar minha árvore</button><button type="button" class="lk" data-a="zera">Começar de novo</button></div></div>
 <details class="arv-l"><summary><span></span>${sv("baixo")}</summary><div></div></details>`;
 const v=$(".arv-v",e),c=$(".arv-c",e),det=$(".arv-d",e);let G,viz,tra,nd,li,sel=-1,x=0,y=0,z=1;
 const tem=i=>S[S.m].includes(i),trava=i=>tra[i].find(tem),raizes=()=>S[S.m].filter(i=>G.n[i][3]);
 const fechado=i=>trava(i)!==undefined?trava(i):G.uma&&G.n[i][3]&&raizes().length&&!tem(i)?raizes()[0]:undefined;
 /* o mestre das ferramentas só abre com os outros pontos gastos */
 const pede=i=>tem(i)?0:Math.max(0,(G.n[i][4]||0)-S[S.m].length);
 const livre=i=>!tem(i)&&!pede(i)&&fechado(i)===undefined&&(G.n[i][3]||viz[i].some(tem));
 /* caminho mais curto até um nó, sem passar por opção travada; numa dupla livre, vai pela primeira */
 const caminho=i=>{if(fechado(i)!==undefined)return null;const de=new Map([[i,-1]]),f=[i];for(let q=0;q<f.length;q++){const a=f[q];if(livre(a)){const r=[];for(let k=a;k!==-1;k=de.get(k))r.push(k);return r}for(const b of viz[a])if(!de.has(b)&&!tem(b)&&fechado(b)===undefined){de.set(b,a);f.push(b)}}return null};
 const aviso=i=>{const t=fechado(i);if(tem(i))return["tem",toque?"Já tá na sua árvore":"Clique pra tirar"];if(t!==undefined)return["nao",`${G.n[i][3]&&!trava(i)?"Você já escolheu ":"Travada por "}${dado(G.n[t][2]).n}`];if(pede(i))return["nao",`Abre com ${G.n[i][4]} pontos gastos. ${pede(i)>1?"Faltam":"Falta"} ${pede(i)}`];const r=caminho(i),s=G.max-S[S.m].length;if(!r)return["nao","O caminho até aqui tá travado"];if(r.length>s)return["nao",s?`Custa ${r.length} pontos daqui, e só sobrou ${s}`:"Acabaram os pontos"];return["da",r.length>1?`${toque?"O":"Clique e o"} caminho até aqui vai junto: ${r.length} pontos`:toque?"Custa 1 ponto":"Clique pra pegar, custa 1 ponto"]};
 const texto1=i=>{const n=dado(G.n[i][2]),a=aviso(i);return`<b>${esc(n.n)}</b>${n.e&&n.e!==n.n?`<small lang="en">${esc(n.e)}</small>`:""}<small class="dsc">${esc(n.d)}</small>${n.c?`<small class="rc">Recarga: ${num(n.c)} s</small>`:""}<small class="es ${a[0]}">${esc(a[1])}</small>`};
 const tira=i=>{const r=S[S.m].filter(k=>k!==i),ok=new Set(r.filter(k=>G.n[k][3])),f=[...ok];for(let q=0;q<f.length;q++)for(const b of viz[f[q]])if(r.includes(b)&&!ok.has(b)){ok.add(b);f.push(b)}S[S.m]=r.filter(k=>ok.has(k));S[S.m]=S[S.m].filter(k=>!G.n[k][4]||S[S.m].length>G.n[k][4])};
 const mexe=i=>{if(tem(i))tira(i);else{const a=aviso(i);if(a[0]==="nao"){avisa(a[1]);return}S[S.m].push(...caminho(i))}pinta();if(G.n[i][3]&&S.m==="classes"&&tem(i))S.foco=G.n[i][2].split(".")[0];guarda.poe("arvore",S)};
 const pinta=()=>{G.n.forEach((n,i)=>{const s=tem(i)?"on":fechado(i)!==undefined?"no":livre(i)&&S[S.m].length<G.max?"da":"";if(nd[i].dataset.s!==s)nd[i].dataset.s=s;nd[i].setAttribute("aria-pressed",tem(i))});
  G.l.forEach(([a,b],k)=>li[k].setAttribute("class",tem(a)&&tem(b)?"on":(tem(a)||tem(b))&&fechado(a)===undefined&&fechado(b)===undefined?"da":""));
  const n=S[S.m].length;$(".arv-p ol",e).innerHTML=Array.from({length:G.max>20?Math.min(G.max,28*Math.ceil((n+1)/28)):G.max},(_,i)=>`<li${i<n?' class="on"':""}></li>`).join("");$(".arv-p span",e).innerHTML=`Pontos restantes: <b>${G.max-n}/${G.max}</b>`;if(sel>=0)mostra(sel)};
 const mostra=i=>{sel=i;nd.forEach((b,k)=>b.classList.toggle("sel",toque&&k===i));if(!toque)return;const a=aviso(i);det.hidden=false;det.innerHTML=`${icon(dado(G.n[i][2]).i,44)}<div>${texto1(i)}</div><button type="button" class="bt" data-go ${a[0]==="nao"?"disabled":""}>${tem(i)?"Tirar":"Pegar"}</button>`};
 const balao=i=>{tt.innerHTML=texto1(i);tt.classList.add("arv-tt");if(tt.parentNode!==document.body)document.body.append(tt);tt.style.display="block"};
 const some1=()=>{some();tt.classList.remove("arv-tt");c.querySelectorAll(".ex").forEach(l=>l.remove())};
 /* a opção que esse nó trava aparece em vermelho, igual no jogo */
 const riscos=i=>{const sg=$("svg",c);c.querySelectorAll(".ex").forEach(l=>l.remove());for(const b of tra[i]){const l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("class","ex");["x1","y1","x2","y2"].forEach((k,q)=>l.setAttribute(k,G.n[q<2?i:b][q%2]));sg.append(l)}};
 const poe=voa=>{const W=v.clientWidth,H=v.clientHeight,b=G.b,m=90;x=Math.max(Math.min(x,b[2]+m),b[0]-m);y=Math.max(Math.min(y,b[3]+m),b[1]-m);c.classList.toggle("voa",!!voa&&!calmo);c.style.transform=`translate(${(W/2-x*z).toFixed(1)}px,${(H/2-y*z).toFixed(1)}px) scale(${z.toFixed(3)})`;v.style.backgroundPosition=`${50+x/b[2]*12}% ${50+y/b[3]*12}%`};
 const foca=(ids,voa,min=1.15,max=2.1)=>{const X=ids.map(i=>G.n[i][0]),Y=ids.map(i=>G.n[i][1]),a=[Math.min(...X),Math.max(...X),Math.min(...Y),Math.max(...Y)],zz=Math.min((v.clientWidth-40)/(a[1]-a[0]+40),(v.clientHeight-40)/(a[3]-a[2]+40));z=Math.max(min,Math.min(max,zz));x=(a[0]+a[1])/2;y=(a[2]+a[3])/2;
  /* não coube inteiro: começa pela ponta de dentro, onde fica o primeiro ponto */
  if(zz<min){const r=ids.find(i=>G.n[i][3]);if(r!==undefined){const d=Math.hypot(x-G.n[r][0],y-G.n[r][1])||1,q=Math.min(d,d*zz/min);x=G.n[r][0]+(x-G.n[r][0])/d*q;y=G.n[r][1]+(y-G.n[r][1])/d*q}}poe(voa)};
 const daClasse=k=>G.n.map((n,i)=>i).filter(i=>G.n[i][2].startsWith(k+"."));
 const lista=()=>{const l=$(".arv-l",e),f=fer(),q=f?null:CL.find(k=>k.id===S.foco)||CL[0],no=n=>`<div class="no">${icon(n.i)}<span><b>${esc(n.n)}</b>${n.e&&n.e!==n.n?`<span class="en" lang="en">${esc(n.e)}</span>`:""}<span>${esc(n.d)}</span>${n.c?`<small>Recarga: ${num(n.c)} s</small>`:""}</span></div>`;
  $("summary span",l).textContent=`Ler ${f?f.n:SKN[q.id]} em lista`;
  if(arma()){const N=f.nos;l.lastElementChild.innerHTML=`<p><b>Como sobe:</b> mate monstros com a arma na mão. Cada arma tem o nível dela.</p><div class="dois">${["raiz","m1","m2","m3"].map(k=>no(N[k])).join("")}</div>`+[1,2,3].map(i=>`<section class="andar"><h3>Dupla ${i}, escolha 1</h3><div class="dois">${no(N[`p${i}a`])}${no(N[`p${i}b`])}</div></section>`).join("")+`<section class="andar"><h3>No topo</h3><div class="dois">${no(N.mestre)}</div></section>`;return}
  if(f){const N=f.nos,ramo=a=>`<div class="ramo">${no(N[a])}${no(N[a+"x"])}${no(N[a+"y"])}</div>`;l.lastElementChild.innerHTML=`<p><b>Como sobe:</b> ${esc(f.g)}</p><div class="dois">${["raiz","poder1","poder2","poder3"].map(k=>no(N[k])).join("")}</div>`+[1,2,3].map(i=>{const h=["a","b"][i-1];return`<section class="andar"><h3>Andar ${i}</h3><h4>Bônus, escolha 1</h4><div class="dois">${no(N[`p${i}a`])}${no(N[`p${i}b`])}</div>${h?`<h4>Habilidade${i>1?" (Shift + V)":" (tecla V)"}${N[h+2]?", escolha 1 e depois":", e"} 1 melhoria dela</h4><div class="dois">${ramo(h+1)}${N[h+2]?ramo(h+2):""}</div>`:`<h4>No topo</h4><div class="dois">${no(N.mestre)}</div>`}</section>`}).join("");return}
  l.lastElementChild.innerHTML=`<div class="dois">${no(q.r)}${(q.bs||[q.b]).map(no).join("")}</div>`+q.t.map((a,i)=>`<section class="andar"><h3>Andar ${i+1}</h3><h4>Passiva, escolha 1</h4><div class="dois">${a.p.map(no).join("")}</div><h4>Feitiço, escolha 1 e depois 1 melhoria dele</h4><div class="dois">${a.s.map(s=>`<div class="ramo">${no(s.r)}${s.m.map(no).join("")}</div>`).join("")}</div></section>`).join("")};
 const atalhos=()=>{const a=$(".arv-f",e);a.innerHTML=S.m==="classes"?CL.map(k=>`<button type="button" data-f="${k.id}" aria-pressed="${k.id===S.foco}">${icon(k.r.i,24)}${SKN[k.id]}</button>`).join("")+'<button type="button" data-f="">Ver tudo</button>':(arma()?AR:TO).map(t=>`<button type="button" data-f="${t.id}" aria-pressed="${t.id===S.m}">${icon(t.i,24)}${t.n}</button>`).join("")};
 const todos=voa=>foca(G.n.map((n,i)=>i),voa,.2);
 const abre=()=>{G=D.skills.mapa[S.m];sel=-1;det.hidden=true;some1();$$("[data-m]",e).forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===(arma()?"arms":fer()?"tools":S.m)));
  viz=G.n.map(()=>[]);tra=G.n.map(()=>[]);G.l.forEach(([a,b])=>{viz[a].push(b);viz[b].push(a)});G.x.forEach(([a,b])=>{tra[a].push(b);tra[b].push(a)});const X=G.n.map(n=>n[0]),Y=G.n.map(n=>n[1]);G.b=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];
  c.innerHTML=`<svg aria-hidden="true">${G.l.map(([a,b])=>`<line x1="${G.n[a][0]}" y1="${G.n[a][1]}" x2="${G.n[b][0]}" y2="${G.n[b][1]}"/>`).join("")}</svg>${G.n.map((n,i)=>`<button type="button" class="nd" data-k="${i}" tabindex="-1" aria-label="${esc(dado(n[2]).n)}" style="left:${n[0]}px;top:${n[1]}px">${icon(dado(n[2]).i,16)}</button>`).join("")}`;
  nd=$$(".nd",c);li=$$("line",c);nd[G.n.findIndex(n=>n[3]&&(S.m!=="classes"||n[2]===S.foco+".r"))].tabIndex=0;atalhos();lista();pinta()};
 const ir=voa=>S.m==="classes"?foca(daClasse(S.foco),voa):todos(voa);
 const dz=(f,px,py)=>{const r=v.getBoundingClientRect(),ax=px===undefined?0:px-r.left-r.width/2,ay=py===undefined?0:py-r.top-r.height/2,n=Math.max(.25,Math.min(3.2,z*f));x+=ax/z-ax/n;y+=ay/z-ay/n;z=n;poe(px===undefined)};
 const ps=new Map();let andou=0,alvoP=null,dist=0;
 v.addEventListener("pointerdown",ev=>{if(ev.button||ev.target.closest(".arv-z,.arv-d"))return;ps.set(ev.pointerId,[ev.clientX,ev.clientY]);if(ps.size===1){andou=0;alvoP=ev.target.closest(".nd")}else{andou=99;const[a,b]=[...ps.values()];dist=Math.hypot(a[0]-b[0],a[1]-b[1])}v.setPointerCapture(ev.pointerId)});
 v.addEventListener("pointermove",ev=>{const p=ps.get(ev.pointerId);if(!p)return;const dx=ev.clientX-p[0],dy=ev.clientY-p[1];ps.set(ev.pointerId,[ev.clientX,ev.clientY]);andou+=Math.abs(dx)+Math.abs(dy);if(andou<6)return;some1();v.classList.add("pega");x-=dx/z/ps.size;y-=dy/z/ps.size;if(ps.size===2){const[a,b]=[...ps.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist)dz(d/dist,(a[0]+b[0])/2,(a[1]+b[1])/2);dist=d}else poe()});
 const solta1=ev=>{if(!ps.delete(ev.pointerId))return;if(!ps.size)v.classList.remove("pega");if(ev.type==="pointerup"&&andou<6&&!ps.size){if(alvoP){const i=+alvoP.dataset.k;if(toque){mostra(i);riscos(i)}else{mexe(i);balao(i)}}else if(toque){det.hidden=true;sel=-1;nd.forEach(b=>b.classList.remove("sel"));some1()}}};
 v.addEventListener("pointerup",solta1);v.addEventListener("pointercancel",solta1);
 v.addEventListener("wheel",ev=>{if(!ev.ctrlKey&&!ev.metaKey)return;ev.preventDefault();dz(Math.exp(-ev.deltaY*.0025),ev.clientX,ev.clientY)},{passive:false});
 c.addEventListener("pointerover",ev=>{const b=ev.target.closest(".nd");if(!b||ev.pointerType==="touch"||ps.size)return;balao(+b.dataset.k);riscos(+b.dataset.k)});c.addEventListener("pointerout",ev=>{if(ev.target.closest(".nd")&&!ps.size)some1()});
 c.addEventListener("focusin",ev=>{const i=+ev.target.dataset.k;if(!ev.target.matches(":focus-visible"))return;nd.forEach(b=>b.tabIndex=-1);nd[i].tabIndex=0;v.scrollLeft=v.scrollTop=0;x=G.n[i][0];y=G.n[i][1];poe();const r=nd[i].getBoundingClientRect();if(toque)mostra(i);else{balao(i);tt.style.transform=`translate(${Math.min(r.right+10,innerWidth-tt.offsetWidth-8)}px,${Math.min(r.top,innerHeight-tt.offsetHeight-8)}px)`}riscos(i)});c.addEventListener("focusout",some1);
 c.addEventListener("keydown",ev=>{const b=ev.target.closest(".nd");if(!b)return;const i=+b.dataset.k,d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[ev.key];if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();mexe(i);if(!toque)tt.innerHTML=texto1(i);return}if(!d)return;ev.preventDefault();let m=-1,q=1e9;G.n.forEach((n,k)=>{const a=(n[0]-G.n[i][0])*d[0]+(n[1]-G.n[i][1])*d[1],o=Math.abs((n[0]-G.n[i][0])*d[1])+Math.abs((n[1]-G.n[i][1])*d[0]);if(k!==i&&a>2&&a+o*2<q){q=a+o*2;m=k}});if(m>=0)nd[m].focus({preventScroll:true,focusVisible:true})});
 const resumo=()=>{const q=S[S.m].map(i=>G.n[i][2]),f=fer();if(arma()){const N=k=>q.includes(`${f.id}.${k}`)&&f.nos[k].n;return q.length?`${f.n} (${q.length} de 8 pontos): `+["p1a","p1b","p2a","p2b","p3a","p3b","mestre"].map(N).filter(Boolean).join(", "):""}if(f){const N=k=>q.includes(`${f.id}.${k}`)&&f.nos[k].n;return q.length?f.n+"\n"+[1,2,3].map(i=>`Andar ${i}: `+([`p${i}a`,`p${i}b`,...(i<3?[1,2].flatMap(j=>["","x","y"].map(m=>"ab"[i-1]+j+m)):["mestre"])].map(N).filter(Boolean).join(", ")||"falta escolher")).join("\n"):""}if(!q.length)return"";const k=CL.find(o=>o.id===q[0].split(".")[0]);return SKN[k.id]+"\n"+k.t.map((a,i)=>`Andar ${i+1}: `+([...a.p.map((o,j)=>q.includes(`${k.id}.t.${i}.p.${j}`)&&o.n),...a.s.flatMap((o,j)=>[q.includes(`${k.id}.t.${i}.s.${j}.r`)&&o.r.n,...o.m.map((m,w)=>q.includes(`${k.id}.t.${i}.s.${j}.m.${w}`)&&m.n)])].filter(Boolean).join(", ")||"falta escolher")).join("\n")};
 e.addEventListener("click",async ev=>{const b=ev.target.closest("button");if(!b)return;const d=b.dataset;if(d.m){const m=d.m==="tools"?TO.some(t=>t.id===S.fer)?S.fer:TO[0].id:d.m==="arms"?AR.some(t=>t.id===S.arma)?S.arma:AR[0].id:d.m;if(m!==S.m){S.m=m;guarda.poe("arvore",S);abre();ir()}}else if(d.z)dz(+d.z);else if(d.go!==undefined)mexe(sel);else if(d.f!==undefined){if(d.f&&fer()){if(d.f!==S.m){S.m=S[arma()?"arma":"fer"]=d.f;guarda.poe("arvore",S);abre();ir()}}else if(d.f){S.foco=d.f;guarda.poe("arvore",S);$$("[data-f]",e).forEach(k=>k.setAttribute("aria-pressed",k===b));lista();ir(1)}else todos(1)}
  else if(d.a==="zera"){S[S.m]=[];guarda.poe("arvore",S);pinta()}else if(d.a==="copia"){const r=resumo();avisa(!r?S.m==="classes"?"Escolha uma classe antes":"Pegue um ponto antes":await copia(r)?"Árvore copiada. Cole no grupo.":"Não deu pra copiar")}});
 abre();let lg=0;new ResizeObserver(()=>{if(v.clientWidth!==lg){lg=v.clientWidth;if(lg)ir()}}).observe(v)},
peixes(e){const F="fishofthieves:",I=[["","Todos"],["earthworms"],["leeches"],["grubs"]];
 e.innerHTML=`<h3>Com que isca você tá?</h3><div class="linha-u"><div class="seg" role="group" aria-label="Isca">${I.map((i,k)=>`<button type="button" data-i="${i[0]}" aria-pressed="${!k}">${i[0]?icon(F+i[0],24):""}${i[1]||esc(nm(F+i[0]))}</button>`).join("")}</div></div><div class="cardume">${FISH.map(([f,l,i])=>`<div class="peixe" data-i="${i||""}"><button type="button" data-id="${F+f}" aria-label="${esc(nm(F+f))}">${icon(F+f)}</button><div><b>${f[0].toUpperCase()+f.slice(1)}</b><span>${l}</span>${i?chip(F+i):"<small>Sem isca preferida</small>"}</div></div>`).join("")}</div>`;
 $(".seg",e).onclick=ev=>{const b=ev.target.closest("button");if(!b)return;aperta($$(".seg button",e),b);$$(".peixe",e).forEach(p=>p.classList.toggle("nao",!!b.dataset.i&&p.dataset.i!==b.dataset.i))}},
};

/* ---------- páginas ---------- */
const ROD=$("#rodape").innerHTML;
function pMapa(){raiz.style.setProperty("--c","#3a73c8");
 return`<div class="mapa"><section class="abre"><div class="dz entra"><h1>Escolha um lugar e vá</h1><p>Cada canto deste mundo mostra o que dá pra fazer no modpack. O passo a passo fica na <a href="${WIKI}"${FORA}>wiki</a>.<span class="so-cel"> Arraste pro lado pra ver o resto.</span></p><div class="acoes"><a class="bt" href="#mundo">Começar a trilha ${sv("seta")}</a><a class="bt leve" href="#jogar">Entrar no server</a><a class="bt leve so-pc" href="${WIKI}"${FORA}>Abrir a wiki</a></div></div></section>
 <div class="folha">${$("#m-jogar").innerHTML}<section class="roteiro" id="lista"><div class="col"><h2>Todos os lugares</h2><p class="lede">Dá pra ler em qualquer ordem. O que você já visitou fica marcado.</p>${grupos()}</div></section>
 <footer class="rodape"><div class="col">${ROD}</div></footer></div></div>`}
const abreCap=(l,intro)=>`<header class="abre"><div class="dz entra"><h1>${l.tit}</h1><p class="intro">${intro}</p>${TOPO[l.id]?`<div class="acoes"><div data-w="${TOPO[l.id]}"></div></div>`:""}</div></header>`;
const segue=l=>{const i=LUG.indexOf(l),n=LUG[i+1];proximo=n?n.id:"mapa";return n?`<a class="segue" href="#${n.id}"><div><p>Próxima parada</p><h2>${n.tit}</h2><span class="bt">Ir pra ${n.nome} ${sv("seta")}</span></div></a>`:`<a class="segue" href="#mapa"><div><p>Fim da trilha</p><h2>Agora é com você</h2><span class="bt">Voltar pro mapa ${sv("seta")}</span></div></a>`};
function pCap(l){const s=monta(l);return`<div class="cap">${abreCap(l,texto(l.c[5]))}<div class="folha fecha"><div class="col miolo"><nav class="trilho" aria-label="Nesta página">${s.map((x,i)=>`<a href="#s${i}" data-s="${i}">${x.n}</a>`).join("")}</nav><div>${s.map((x,i)=>`<section class="sec" id="s${i}"><h2>${x.n}</h2>${x.h}</section>`).join("")}<p class="tudo"><a href="${WIKI}categoria/cap-${l.id}"${FORA}>Ler ${l.nome} completo na wiki ${sv("seta")}</a></p></div></div></div>${segue(l)}</div>`}
function pItens(l){return`<div class="cap">${abreCap(l,"São "+Object.keys(D.items).length.toLocaleString("pt-BR")+" itens, com a textura que você vê no jogo. Clique num deles pra saber pra que serve e como se faz.")}<div class="folha fecha"><div class="col bau"><div class="busca-l"><input class="campo" id="q" type="search" placeholder="Nome em português ou inglês, ou uso" aria-label="Buscar item por nome em português, inglês ou pelo uso" autocomplete="off"><div class="seg" id="tabs" role="group" aria-label="Tipo de item">${[["all","Tudo","minecraft:chest"],...Object.entries(CATN).map(([k,v])=>[k,v[0],v[1]])].map((x,i)=>`<button type="button" data-t="${x[0]}" aria-pressed="${!i}">${icon(x[2],24)}${x[1]}</button>`).join("")}</div><span id="cnt" role="status"></span></div><div class="grade" id="grid"></div></div></div>${segue(l)}</div>`}
const ONDE={R:[0,25],C:[1],I:[2],K:[3],Alt:[6,10,11],F10:[7],F9:[8],F8:[9,10],"' ":[12],M:[13],Z:[14],J:[15],U:[16,25],Y:[17],B:[18],P:[19],F7:[20],N:[21],H:[22],V:[23],Shift:[9,24],F1:[26],W:[27],A:[27],D:[27],G:[28],X:[29],"Espaço":[30],F5:[32],F6:[33],"=":[34],"-":[35],...Object.fromEntries([..."23456789"].map(n=>[n,[5]]))};
function pTeclas(l){return`<div class="cap">${abreCap(l,"As teclas marrons fazem alguma coisa do pack. Clique numa delas, ou aperte no seu teclado.")}<div class="folha fecha"><div class="col bau"><div class="teclado">${TECLADO.map(f=>`<div>${f.map(([k,w,v])=>v?`<i class="v" style="--w:${w}"></i>`:ONDE[k]?`<button type="button" class="tem" data-k="${esc(k)}" aria-pressed="false" style="--w:${w}">${esc(k.trim())}</button>`:`<span style="--w:${w}" aria-hidden="true">${esc(k.trim())}</span>`).join("")}</div>`).join("")}</div><div class="visor" role="status"></div><section class="sec" style="margin-top:72px"><h2>A lista inteira</h2><ul class="teclas">${KEYS.map(k=>`<li><span><kbd>${k[0]}</kbd></span><span>${k[1]}</span></li>`).join("")}</ul><p style="margin-top:28px;max-width:60ch">Dá pra trocar qualquer uma em Opções &gt; Controles.</p></section></div></div>${segue(l)}</div>`}

/* itens: a grade entra aos poucos conforme rola, pra não travar celular */
let tab="all",maisObs;
function ligaItens(){
 tab="all";const q=$("#q"),g=$("#grid"),ordem=["tool","arm","food","item","block"];let ids=[],n=0;
 const mais=()=>{g.insertAdjacentHTML("beforeend",ids.slice(n,n+220).map(id=>`<button type="button" class="slot" data-id="${id}" aria-label="${esc(D.items[id][0])}">${icon(id)}</button>`).join(""));n+=220;if(n<ids.length){maisObs.disconnect();maisObs.observe(g.lastChild)}};
 maisObs=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)&&n<ids.length)mais()},{rootMargin:"900px"});
 const faz=()=>{const t=norm(q.value.trim());ids=Object.keys(D.items).filter(id=>(tab==="all"||D.items[id][1]===tab)&&(!t||norm(D.items[id][0]).includes(t)||norm(enOf(id)).includes(t)||(D.desc[id]&&norm(D.desc[id]).includes(t)))).sort((a,b)=>(t?norm(D.items[b][0]).includes(t)-norm(D.items[a][0]).includes(t):0)||ordem.indexOf(D.items[a][1])-ordem.indexOf(D.items[b][1])||D.items[a][0].localeCompare(D.items[b][0],"pt"));
  n=0;g.innerHTML=ids.length?"":`<p class="vazio">Nada com esse nome. Tente em inglês, ou escreva pra que serve.</p>`;if(ids.length)mais();$("#cnt").textContent=`${ids.length} ${ids.length===1?"item":"itens"}`};
 q.oninput=faz;$("#tabs").onclick=e=>{const b=e.target.closest("button");if(b){tab=b.dataset.t;aperta($$("#tabs button"),b);faz()}};faz()}
let solta=null;
function ligaTeclas(){const v=$(".visor"),bs=$$(".teclado .tem");const ver=k=>{bs.forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));v.innerHTML=`<kbd>${esc(k.trim())}</kbd><ul>${ONDE[k].map(i=>`<li>${KEYS[i][0]!==k.trim()&&KEYS[i][0].includes("+")?`<b>${KEYS[i][0]}:</b> `:""}${KEYS[i][1]}</li>`).join("")}</ul>`};
 $(".teclado").onclick=e=>{const b=e.target.closest(".tem");if(b)ver(b.dataset.k)};
 const f=e=>{if(e.ctrlKey||e.metaKey||$("dialog[open]")||/INPUT/.test(e.target.tagName))return;let k=e.key.length===1?e.key.toUpperCase():e.key;if(e.code==="Backquote"||k==="'")k="' ";if(ONDE[k]){if(k[0]==="F"&&k.length>1||k==="Alt")e.preventDefault();ver(k)}};addEventListener("keydown",f);solta=()=>removeEventListener("keydown",f);ver("R")}

const olho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vai");olho.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
let secObs=null;
function desenha(id){
 if(solta){solta();solta=null}if(secObs)secObs.disconnect();if(maisObs)maisObs.disconnect();
 const l=acha(id);atual=id;proximo=null;raiz.dataset.lugar=id;if(l)raiz.style.setProperty("--c",l.cor);
 pag.innerHTML=!l?pMapa():id==="inventario"?pItens(l):id==="teclas"?pTeclas(l):pCap(l);
 document.title=l?`${l.nome} | Manual do Explorador`:"Manual do Explorador";
 $$("[data-w]",pag).forEach(e=>W[e.dataset.w](e));
 if(id==="inventario")ligaItens();if(id==="teclas")ligaTeclas();if(!l){ligaServer();ligaMapa()}
 $$(".rv",pag).forEach(e=>olho.observe(e));
 const tr=$$(".trilho a",pag);if(tr.length){secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)tr.forEach(a=>a.dataset.s===e.target.id.slice(1)?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}),{rootMargin:"-25% 0px -70% 0px"});$$(".sec[id]",pag).forEach(s=>secObs.observe(s))}
 Mundo.nevoa(false);Mundo.zoom(1);Mundo.desloca(l&&innerWidth>900?.3:0);visita(id)}
function rola(id){const t=id&&document.getElementById(id);if(!t)return;t.classList.add("vai");requestAnimationFrame(()=>{vaiAteh(t);if(/^t\d/.test(id)){t.classList.remove("alvo");void t.offsetWidth;t.classList.add("alvo")}})}
let alvoT=null,primeira=true,vez=0;
function rota(){
 let h=decodeURIComponent(location.hash.slice(1))||"mapa",ancora=alvoT;alvoT=null;
 if(/^s\d+$/.test(h)){rola(h);return}
 if(ATALHO[h]){ancora=ancora||ATALHO[h][1];h=ATALHO[h][0]}
 if(!acha(h))h="mapa";
 if(h===atual){if(ancora)rola(ancora);else scrollTo({top:0,behavior:calmo?"auto":"smooth"});return}
 const eu=++vez,seguindo=h===proximo,vai=()=>{if(eu!==vez)return;desenha(h);scrollTo({top:0,behavior:"instant"});pag.classList.remove("troca");Mundo.ir(h,primeira);if(!primeira)pag.focus({preventScroll:true});primeira=false;if(ancora)rola(ancora);aoRolar();if(Mundo.pronto)Mundo.adianta(proximo)};
 if(primeira||calmo||seguindo)vai();else{pag.classList.add("troca");setTimeout(vai,160)}}
/* links do índice rolam sem sujar o endereço */
document.addEventListener("click",e=>{const a=e.target.closest(".trilho a");if(a){e.preventDefault();rola("s"+a.dataset.s);return}
 const h=e.target.closest('a[href^="#"]');if(h){const d=h.closest("dialog");if(d)fecha(d);if(h.dataset.t)alvoT=h.dataset.t;if(h.getAttribute("href")===location.hash){e.preventDefault();rota()}}});
addEventListener("hashchange",rota);

/* a folha cobre o mundo: coberto, para de desenhar; no fim dela, a câmera já vai pro próximo lugar */
const barra=$(".xp i");
let pedido=0;const aoRolar=()=>{if(pedido)return;pedido=requestAnimationFrame(()=>{pedido=0;const f=$(".folha",pag);if(!f)return;const r=f.getBoundingClientRect(),H=innerHeight,cob=r.top<=-2&&r.bottom>=H+34;raiz.classList.toggle("lendo",r.top<60&&r.bottom>60);
 const tot=raiz.scrollHeight-H;barra.style.setProperty("--p",(tot>0?Math.min(100,scrollY/tot*100):0)+"%");
 $("#pinos").style.clipPath=atual==="mapa"?`inset(0 0 ${Math.max(0,H-r.top+26)}px 0)`:"";
 if(cob){if(proximo&&r.top<-H*.2)Mundo.ir(atual,true);Mundo.ver(false)}else{Mundo.ver(true);if(proximo&&r.bottom<H*.82)Mundo.ir(proximo);else if(proximo&&r.top>0)Mundo.ir(atual)}})};
addEventListener("scroll",aoRolar,{passive:true});addEventListener("resize",()=>{Mundo.desloca(acha(atual)&&innerWidth>900?.3:0);aoRolar()});

/* ---------- placas no mapa ---------- */
const PAU={mundo:26,explorar:66,perigo:40,chefes:50,combate:30,classes:20,runas:34,arvore:18,encantar:44,coletar:40,pesca:22,cozinha:34,bichos:24,casa:46,mochila:22,tela:34,som:40,inventario:22,teclas:49},ALTO={explorar:8,perigo:5,chefes:5,classes:16,arvore:17,encantar:7,coletar:7,cozinha:7,casa:8,mochila:3,tela:9,som:5,inventario:8,combate:3,runas:3,mundo:4,bichos:4};
let pinos=[];
function fazPinos(){$("#pinos").innerHTML=LUG.map(l=>`<div class="pino" data-l="${l.id}" style="--pau:${PAU[l.id]||24}px"><a href="#${l.id}">${icon(l.ic,26)}${l.nome}</a></div>`).join("");pinos=$$(".pino");conta()}
const poePinos=proj=>{if(atual!=="mapa")return;for(const p of pinos){const q=proj(p.dataset.l,ALTO[p.dataset.l]||2),a=q&&q.x>-40&&q.x<innerWidth+40;p.style.visibility=a?"":"hidden";if(a){const u=innerWidth<760?(p.dataset.l==="arvore"?70:PAU[p.dataset.l]*.7):PAU[p.dataset.l]+(p.dataset.l==="arvore"&&innerHeight<880?34:0);p.style.setProperty("--pau",u+"px");p.style.transform=`translate(${q.x.toFixed(1)}px,${(q.y-u).toFixed(1)}px)`}}};
function ligaMapa(){const a=$(".mapa .abre");let x=null;a.onpointerdown=e=>{if(e.target.closest("a,button"))return;x=e.clientX;a.setPointerCapture(e.pointerId)};a.onpointermove=e=>{if(x===null)return;Mundo.arrasta(e.clientX-x);x=e.clientX};a.onpointerup=a.onpointercancel=()=>x=null}

/* ---------- dica em cima do item ---------- */
const tt=$("#tt"),dlg=$("#dlg"),mbox=$("#mbox");const ITS=".slot[data-id],.chip[data-id],.arte [data-id],.op[data-id],.peixe>[data-id]";
const some=()=>{tt.style.display="none"};
document.addEventListener("pointerover",e=>{if(e.pointerType==="touch"||!D)return;const s=e.target.closest(ITS);if(!s)return;const id=s.dataset.id,tag=s.dataset.tag,ds=dsc(id);tt.innerHTML=`${esc(nm(id))}${enOf(id)&&enOf(id)!==nm(id)?`<small>${esc(enOf(id))}</small>`:""}${foodTip(id)}${ds&&!(dlg.open&&id===mbox.dataset.id)?`<small class="dsc">${esc(ds.length>150?ds.slice(0,ds.lastIndexOf(" ",147))+"...":ds)}</small>`:""}${tag?`<small>Qualquer item de: ${esc(tag)}</small>`:""}<small>${recOf(id).length?"Clique pra ver a receita":"Clique pra ver mais"}</small>`;const c=dlg.open?dlg:document.body;if(tt.parentNode!==c)c.append(tt);if(tt.style.display!=="block"){tt.style.display="block";tt.classList.remove("in");void tt.offsetWidth;tt.classList.add("in")}});
document.addEventListener("pointermove",e=>{if(tt.style.display!=="block")return;const b=dlg.open?dlg.getBoundingClientRect():{left:0,top:0};tt.style.transform=`translate(${Math.min(e.clientX+16,innerWidth-tt.offsetWidth-8)-b.left*0}px,${Math.min(e.clientY+18,innerHeight-tt.offsetHeight-8)}px)`},{passive:true});
document.addEventListener("pointerout",e=>{if(e.target.closest&&e.target.closest(ITS))some()});

/* ---------- janelas ---------- */
const fecha=d=>{if(!d.open||d.classList.contains("sai"))return;if(calmo){d.close();return}d.classList.add("sai");setTimeout(()=>{d.classList.remove("sai");d.close()},140)};
$$("dialog").forEach(d=>{d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-fecha]"))fecha(d)});d.addEventListener("cancel",e=>{e.preventDefault();fecha(d)})});

/* ---------- receita ---------- */
let hist=[],cyc=null,ri=0;
const variants=x=>{if(x==null)return[];let v;if(typeof x==="object"&&x.any)v=x.any.flatMap(variants);else if(typeof x==="string"&&x.startsWith("#"))v=D.tags[x.slice(1)]||[];else v=[x];const ok=v.filter(i=>D.icons[i]!==undefined);return ok.length?ok:v};
/* aba: o lugar e, quando há mais de uma receita nele, o material que muda */
const parts=r=>[...new Set([...(r.g||[]).flat(),...(r.i||[])].filter(x=>x!=null).map(x=>JSON.stringify(x)))];
function tabNames(rs){const st=r=>(ST[r.t]||["Receita"])[0];
 const out=rs.map(r=>{if(r.lbl)return r.lbl;const same=rs.filter(o=>!o.lbl&&st(o)===st(r));if(same.length<2)return st(r);const dif=parts(r).filter(p=>!same.every(o=>parts(o).includes(p))).map(p=>{const v=[...new Set(variants(JSON.parse(p)).map(nm))];return v.length>1&&v.length<4?lista(v):v[0]});return st(r)+(dif.length?": "+dif[0]:"")});
 return out.map((n,k)=>out.filter(x=>x===n).length>1?n+" "+out.slice(0,k+1).filter(x=>x===n).length:n)}
/* espaços que aceitam mais de um item, por escrito */
function choices(r){const sets=[...new Set([...parts(r),...[r.c,r.tool].filter(Boolean).map(x=>JSON.stringify(x))].map(p=>[...new Set(variants(JSON.parse(p)).map(nm))]).filter(v=>v.length>1).map(v=>JSON.stringify(v)))].map(x=>JSON.parse(x));
 return sets.map(v=>{const l=v.slice(0,6),m=v.length-l.length;return`<p class="note"><b>Serve qualquer um:</b> ${esc(m?l.join(", ")+` e mais ${m}`:lista(l))}.</p>`}).join("")}
const slot=(x,big,count)=>{if(x==null)return'<div class="slot empty"></div>';const v=variants(x),tag=typeof x==="string"&&x.startsWith("#")?x.slice(1):"";if(!v.length)return`<div class="slot empty" title="${esc(tag)}"></div>`;return`<button type="button" class="slot${big?" big":""}" data-id="${esc(v[0])}" aria-label="${esc(nm(v[0]))}" data-v='${esc(JSON.stringify(v))}'${tag?` data-tag="${esc(tag)}"`:""}>${icon(v[0],big?0:36)}${count>1?`<span class="ct">${count}</span>`:""}</button>`};
const FOGO=["smelting","blasting","smoking","campfire_cooking"];
function layout(r){
 const st=ST[r.t]||["Receita",null],nt=t=>`<span class="note">${t}</span>`,ench=(a,n)=>{a=[...a];while(a.length<n)a.push(null);return a.slice(0,n)};
 let h=`<div class="station">${st[1]?icon(st[1],28):""}${st[0]}${r.lbl?`: ${esc(r.lbl)}`:""}</div><div class="layout">`;
 if(r.t==="craft")h+=`<div class="g3">${[0,1,2].flatMap(y=>[0,1,2].map(x=>(r.g[y]||[])[x]??null)).map(c=>slot(c)).join("")}</div>`;
 else if(r.t==="shapeless")h+=`<div class="g3">${ench(r.i,9).map(x=>slot(x)).join("")}</div>`;
 else if(FOGO.includes(r.t))h+=`<div class="pilha">${slot(r.i[0])}${icon("minecraft:campfire",32)}</div>`;
 else if(r.t==="cooking")h+=`<div class="g3">${ench(r.i,6).map(x=>slot(x)).join("")}</div>${r.c?`<div class="pilha">${nt("pote")}${slot(r.c)}</div>`:""}`;
 else if(r.t==="brewing")h+=`<div class="pilha">${nt("ingrediente")}${slot(r.i[1])}${nt("na poção")}${slot(r.i[0])}</div>`;
 else if(r.t==="cutting")h+=`<div class="fila">${slot(r.i[0])}${nt("com")}${slot(r.tool)}</div>`;
 else if(r.t==="stonecutting"||r.t==="carving")h+=slot(r.i[0]);
 else h+=`<div class="fila">${(r.i||[]).map(x=>slot(x)).join("")}</div>`;
 h+=`<svg class="sv seta" viewBox="0 0 24 24" aria-hidden="true">${SV.seta}</svg>${slot(r.o[0],true,r.o[1])}${(r.x||[]).length?`<div class="extra">${nt("e também")}<div class="fila">${r.x.map(x=>slot(x[0],false,x[1])).join("")}</div></div>`:""}</div>`+choices(r);
 const luck=[[r.o[0],r.o[1],r.p],...(r.x||[])].filter(x=>x[2]),p=t=>h+=`<p class="note">${t}</p>`;if(luck.length)p(luck.map(x=>`${esc(nm(x[0]))}: ${x[2]}% de chance`).join(". ")+".");
 if(r.t==="shapeless")p("Sem forma: os itens podem ir em qualquer lugar da grade.");if(FOGO.includes(r.t))p("Coloque qualquer combustível embaixo.");if(r.t==="brewing")p("Precisa de pó de blaze como combustível no suporte.");if(r.t==="carving")p("Clique direito no ossuário com o bloco de osso na mão.");if(r.t==="runes")p("Pedregulho no primeiro espaço, material no segundo.");if(r.t==="cooking")p("A panela precisa de fogo embaixo.");
 return h}
function openItem(id,push){if(!D)return;if(push!==false&&dlg.open&&hist[hist.length-1]!==id)hist.push(id);else if(!dlg.open)hist=[id];ri=0;draw(id);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function draw(id){
 const rs=recOf(id),us=usesOf(id).slice(0,32),it=D.items[id],tn=tabNames(rs);
 let h=`<div class="mhead"><span class="quadro">${icon(id)}</span><div><h3>${esc(nm(id))}</h3><div class="cat">${enOf(id)&&enOf(id)!==nm(id)?`<span lang="en">${esc(enOf(id))}</span><br>`:""}${it?CATN[it[1]][0]:"Item do Minecraft"}</div></div>${hist.length>1?'<button type="button" class="placa" data-back>Voltar</button>':""}<button type="button" class="placa so" data-fecha aria-label="Fechar">${sv("x")}</button></div>`;
 if(dsc(id))h+=`<p class="what">${esc(dsc(id))}</p>`;h+=doJogo(id)+foodBox(id);
 if(rs.length>1)h+=`<div class="seg rtabs" role="group" aria-label="Receitas">${rs.map((r,k)=>`<button type="button" data-r="${k}" aria-pressed="${k===ri}">${esc(tn[k])}</button>`).join("")}</div>`;
 if(rs.length||D.how[id]||it)h+=`<div class="rec-area">${rs.length?layout(rs[ri]):`<p class="none-txt">${esc(D.how[id]||"Esse não tem receita de craft.")}</p>`}</div>`;
 if(us.length)h+=`<div class="uses"><h4>Usado pra fazer</h4><div class="row">${us.map(u=>`<button type="button" class="slot" data-id="${u}" aria-label="${esc(nm(u))}">${icon(u,36)}</button>`).join("")}</div></div>`;
 if(wikiItem(id))h+=`<p class="tudo"><a href="${wikiItem(id)}"${FORA}>Tudo sobre esse item na wiki ${sv("seta")}</a></p>`;
 mbox.innerHTML=h;mbox.dataset.id=id;clearInterval(cyc);let k=0;
 cyc=setInterval(()=>{k++;$$(".slot[data-v]",mbox).forEach(s=>{const v=JSON.parse(s.dataset.v);if(v.length<2||s.matches(":hover,:focus-visible"))return;const n=v[k%v.length],ct=$(".ct",s);s.dataset.id=n;s.innerHTML=icon(n,s.classList.contains("big")?0:36)+(ct?ct.outerHTML:"")})},1300)}
mbox.addEventListener("click",e=>{if(e.target.closest("[data-back]")){hist.pop();ri=0;draw(hist[hist.length-1]);return}const t=e.target.closest("[data-r]");if(t){ri=+t.dataset.r;draw(mbox.dataset.id);$(`[data-r="${ri}"]`,mbox).focus();return}const s=e.target.closest(".slot[data-id]");if(s&&s.dataset.id!==mbox.dataset.id){some();openItem(s.dataset.id)}});
dlg.addEventListener("close",()=>{clearInterval(cyc);some()});
document.addEventListener("click",e=>{if(dlg.contains(e.target))return;const b=e.target.closest("[data-id]");if(b){some();openItem(b.dataset.id)}});

/* ---------- menu de lugares e busca ---------- */
const menu=$("#menu"),achaD=$("#acha"),bq=$("#bq"),res=$("#res");
$("#abre-menu").onclick=()=>{$("#menu-l").innerHTML=grupos();menu.showModal()};
let idx=null;const indice=()=>idx||(idx=[...CH.flatMap(c=>(RESUMO[c[0]]||[]).filter(b=>b[0]!=="h"&&b[0]!=="w").map(b=>({l:c[0],i:[b[0]].flat()[0],ic:b[1],cap:c[3],t:b[2],x:puro(b[3]+" "+(b[4]||""))}))),...KEYS.map(k=>({l:"teclas",ic:"minecraft:tripwire_hook",cap:"Teclas",t:k[0],x:k[1]})),
 ...CH.flatMap(c=>c[7].map((t,i)=>t&&({w:c[0]+"-"+i,ic:c[1],cap:c[3],t:limpo(t[0]),x:puro(t[1]+" "+(t[2]||"")+" "+(t[3]||""))})).filter(Boolean))].map(o=>({...o,a:norm(o.t),b:norm(o.x+" "+o.cap)})));
const abreBusca=()=>{if(achaD.open)return;if(menu.open)menu.close();if(dlg.open)dlg.close();achaD.showModal();bq.select();procura()};
function procura(){const q=norm(bq.value.trim());if(!q){res.innerHTML=`<h3>Muita gente procura</h3>${[["classes","t0","Mesa de vinculação"],["chefes","w-altares","Como montar os altares"],["runas","w-runas","Quantas runas sai de cada material"],["explorar","t14","O que perco quando morro"]].map(x=>`<a href="#${x[0]}" data-t="${x[1]}">${icon(acha(x[0]).ic,32)}<div><b>${x[2]}</b><span>${acha(x[0]).nome}</span></div></a>`).join("")}`;return}
 const ps=q.split(/\s+/),tem=s=>ps.every(p=>s.includes(p)),A=indice().map(o=>[o,tem(o.a)?3:tem(o.a+" "+o.b)?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),T=A.filter(o=>!o.w).slice(0,5),M=A.filter(o=>o.w).slice(0,5);
 const I=Object.keys(D.items).map(id=>{const n=norm(D.items[id][0]);return[id,n.startsWith(q)?3:tem(n)?2:tem(norm(enOf(id)))?1:0]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||nm(a[0]).length-nm(b[0]).length).slice(0,10);
 res.innerHTML=(T.length?`<h3>No manual</h3>${T.map(o=>`<a href="#${o.l}"${o.i!==undefined?` data-t="t${o.i}"`:""}>${icon(o.ic,32)}<div><b>${esc(o.t)}</b><span>${o.cap}. ${esc(o.x)}</span></div></a>`).join("")}`:"")+(M.length?`<h3>Explicado na wiki</h3>${M.map(o=>`<a href="${WIKI}mecanica/${o.w}"${FORA}>${icon(o.ic,32)}<div><b>${esc(o.t)}</b><span>${o.cap}. ${esc(o.x)}</span></div></a>`).join("")}`:"")+(I.length?`<h3>Itens</h3>${I.map(([id])=>`<button type="button" data-id="${id}">${icon(id,32)}<div><b>${esc(nm(id))}</b><span>${esc(dsc(id)||enOf(id))}</span></div></button>`).join("")}`:"")||"<p>Nada com isso. Tente uma palavra só.</p>";res.scrollTop=0}
bq.oninput=procura;$("#abre-busca").onclick=abreBusca;
achaD.addEventListener("keydown",e=>{const l=$$("a,button",res);if(!l.length)return;const i=l.indexOf(document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();l[Math.min(l.length-1,i+1)].focus()}else if(e.key==="ArrowUp"){e.preventDefault();i<=0?bq.focus():l[i-1].focus()}else if(e.key==="Enter"&&document.activeElement===bq){e.preventDefault();l[0].click()}});
addEventListener("keydown",e=>{if((e.key.toLowerCase()==="k"&&(e.ctrlKey||e.metaKey))||(e.key==="/"&&!/INPUT|TEXTAREA/.test(e.target.tagName))){e.preventDefault();abreBusca()}});

/* ---------- dia e noite ---------- */
const escuro=()=>raiz.dataset.theme==="dark",bd=$("#dia");
const poeDia=ja=>{const n=escuro();bd.setAttribute("aria-label",n?"Fazer amanhecer":"Fazer anoitecer");bd.title=bd.getAttribute("aria-label");bd.innerHTML=sv(n?"sol":"lua");Mundo.dia(n?0:1,ja);$("meta[name=theme-color]").content=n?"#0f1a1c":"#cfe4ea"};
bd.onclick=()=>{raiz.dataset.theme=escuro()?"light":"dark";guarda.poe("tema",raiz.dataset.theme)};
new MutationObserver(()=>{if(!raiz.dataset.theme)raiz.dataset.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";else if(D)poeDia()}).observe(raiz,{attributes:true,attributeFilter:["data-theme"]});

/* ---------- server ao vivo: o PC de quem hospeda grava no banco (tools/vigia.py) e o navegador escuta; sem sinal há 150 s, conta como fechado ---------- */
let st,seen=0,perdido=false,pack=null;
const put=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
const ago=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+" min":Math.floor(m/60)+"h"+String(m%60).padStart(2,"0")};
function mostraServer(){
 const on=!!(st&&st.on&&st.ip&&Date.now()-seen<15e4),s=st===undefined?(perdido?"off":"wait"):on?"on":"off",v=$("#viva"),box=$("#jogar");
 v.dataset.s=s;put($("span",v),on?"Server aberto":"Server fechado");v.hidden=st===undefined;v.setAttribute("aria-label",on?"Server aberto, ver endereço":"Server fechado");
 if(!box)return;box.dataset.s=s;const T=$("#svt"),P=$("#svd");
 if(st===undefined){if(perdido){put(T,"Server");P.innerHTML=`Não deu pra ver daqui se está aberto. O status ao vivo fica em <a href="${SITE}/#jogar" target="_blank" rel="noopener">arturoandreatta.github.io/superamigos</a>.`}return}
 put(T,on?"O server está aberto":"O server está fechado");
 if(on){put($("#ip code"),st.ip);const n=st.jogadores||0;put(P,`${n?n+" jogando":"Ninguém jogando"}, aberto há ${ago(Date.now()-st.desde)}.`)}else put(P,"Quando o mundo abrir, o endereço aparece aqui sozinho. Ele muda a cada vez.")}
function mostraPack(){const p=pack;if(!p||!$("#pkt"))return;put($("#pkt"),"Modpack "+p.versao);put($("#pkd"),`O launcher atualiza tudo sozinho e entra no server num clique. São ${p.mods} mods, shaders, texturas e as teclas já configuradas. Última versão em ${p.data.split("-").reverse().join("/")}.`);$("#mrp").href=SITE+"/"+p.arquivo;put($("#pkm"),` (uns ${p.mb} MB)`);const n=$("#nov");n.hidden=!p.mudancas.length;$("ul",n).innerHTML=[...p.mudancas.map(nota),...(p.anteriores||[]).map(v=>`<li class="ant">Na ${esc(v.versao)}<ul>${v.mudancas.map(nota).join("")}</ul></li>`)].join("")}
// "fix: texto" vira a etiqueta colorida do tipo + o texto (tipos do Conventional Commits, ver docs/10)
function nota(x){const m=/^(feat|fix|perf|style|refactor|docs|chore|revert)(?:\([^)]*\))?!?:\s*/.exec(x);return m?`<li class="nota"><span class="tipo t-${m[1]}">${m[1]}</span> ${esc(x.slice(m[0].length))}</li>`:`<li>${esc(x)}</li>`}
function ligaServer(){mostraServer();mostraPack();const ip=$("#ip");let back;ip.onclick=async()=>{const l=ip.lastElementChild,ok=await copia(ip.firstElementChild.textContent);l.textContent=ok?"Copiado":"Não deu";ip.classList.toggle("ok",ok);clearTimeout(back);back=setTimeout(()=>{l.textContent="Copiar";ip.classList.remove("ok")},1800)}}
try{let es,novo,sumiu=0;
 const got=e=>{const m=JSON.parse(e.data),first=novo;novo=false;if(m.path==="/")st=e.type==="put"?m.data:{...st,...m.data};else st={...st,[m.path.slice(1)]:m.data};seen=first?(st&&st.visto||0):Date.now();mostraServer()};
 const escuta=()=>{es?.close();novo=true;es=new EventSource("https://netheria-default-rtdb.firebaseio.com/status.json");es.addEventListener("put",got);es.addEventListener("patch",got)};escuta();
 /* dentro do jogo a página fica parada enquanto está escondida: na volta escuta de novo, sem dizer que o server fechou */
 document.addEventListener("visibilitychange",()=>{if(document.hidden)sumiu=Date.now();else if(sumiu&&Date.now()-sumiu>3e4){seen=Date.now();escuta()}});
 setTimeout(()=>{if(st===undefined){perdido=true;mostraServer()}},8000)}catch{perdido=true}
setInterval(()=>{if(st!==undefined)mostraServer()},15e3);
fetch("pack.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(p=>{pack=p;mostraPack()}).catch(()=>{});

/* ---------- começo ---------- */
fetch("/superamigos/data.json?v=2a4228ccd0").then(r=>r.json()).then(d=>{
 D=termosNoPack(d);$$("[data-i]").forEach(e=>e.outerHTML=icon(e.dataset.i,+e.dataset.z||24));fazPinos();poeDia(true);rota();mostraServer();
 return Mundo.iniciar({aoQuadro:poePinos}).then(()=>{raiz.dataset.mundo="on";window.chrome?.webview?.postMessage("pronta");aoRolar();Mundo.adianta(proximo)}).catch(e=>{raiz.dataset.mundo="off";console.info("Sem a foto do vale:",e.message)});
}).catch(e=>{console.error(e);pag.innerHTML='<div class="folha" style="margin-top:40vh"><div class="col" style="padding-block:60px"><h1>O manual não carregou</h1><p style="margin:12px 0">Confira a internet e recarregue a página.</p><p><a href="classico.html">Abrir o manual clássico</a></p></div></div>'});
}
