/* Wiki do Super Amigos. Um app só, com rotas de verdade (/wiki/item/ns/id): o Firebase manda toda /wiki/** pra este index.html.
   Dados: /data.json (itens, receitas e textos do Manual), /conteudo.js (mecânicas), /wiki/dados.json (lido dos jars pelo
   tools/wiki_dados.py) e /wiki/textos.js (o que foi escrito à mão). */
"use strict";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const raiz=document.documentElement,main=$("#conteudo"),calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const fmt=n=>Number(n).toLocaleString("pt-BR");
const ROMANO=["","I","II","III","IV","V","VI","VII","VIII","IX","X"];
/* WIKI_OFF: a wiki num arquivo só (tools/make_wiki_offline.py), com os dados embutidos e a rota no # (#/wiki/item/ns/id) */
/* RAIZ: onde o site mora. No GitHub Pages é /superamigos/; sai do endereço do próprio wiki.js (RAIZ/wiki/wiki.js) */
const OFF=!!window.WIKI_OFF,RAIZ=OFF?"":new URL("..",document.currentScript.src).pathname;
const BASE=OFF?"#/wiki/":RAIZ+"wiki/",SITE=OFF?"https://arturoandreatta.github.io/superamigos/":RAIZ;
const rel=c=>!OFF&&RAIZ!=="/"&&c.startsWith(RAIZ)?"/"+c.slice(RAIZ.length):c;
const onde=()=>{if(!OFF)return[rel(location.pathname),location.search];const h=location.hash.startsWith("#/wiki")?location.hash.slice(1):"/wiki/",k=h.indexOf("?");return k<0?[h,""]:[h.slice(0,k),h.slice(k)]};
const doSite=s=>String(s||"").replace(/href="#/g,'href="'+SITE+"#");
let D=null,X=null;

/* ---------------------------------------------------------------- nomes, ícones e links */
const CATN={tool:"Ferramenta ou arma",arm:"Armadura",food:"Comida",item:"Item",block:"Bloco"};
const CATP={tool:"Ferramentas e armas",arm:"Armaduras",food:"Comida",item:"Itens",block:"Blocos"};
const DIMN={overworld:"Mundo normal",nether:"Nether",end:"End"};
const CATC={monster:"Monstro",creature:"Animal",water_creature:"Aquático",water_ambient:"Peixe",underground_water_creature:"Aquático de caverna",ambient:"Ambiente",axolotls:"Aquático de caverna",misc:"Outro"};
const MODN={minecraft:"Minecraft"};
const modDe=ns=>MODN[ns]||(X&&X.mods[ns])||ns;
const nomeItem=id=>{if(id.startsWith("#"))return nomeTag(id);return D.names[id]||(D.items[id]&&D.items[id][0])||(X.itensExtra[id]&&X.itensExtra[id][0])||bonito(id)};
const enItem=id=>(D.en&&D.en[id])||(X.itensExtra[id]&&X.itensExtra[id][1])||"";
const bonito=id=>{const p=id.split(":").pop().split("/").pop().replace(/_/g," ");return p.charAt(0).toUpperCase()+p.slice(1)};
const nomeTag=t=>{if(X.tags&&X.tags[t.slice(1)])return X.tags[t.slice(1)].n;const l=D.tags[t.slice(1)];return l&&l.length?"Qualquer "+nomeItem(l[0]).toLowerCase().replace(/^bloco de /,""):bonito(t)};
const ic=(id,z=32)=>{if(id&&id.startsWith("#")){const l=D.tags[id.slice(1)];id=l&&l[0]||id}const i=D.icons[id];return i===undefined?`<i class="ic none" style="--z:${z}px" aria-hidden="true"></i>`:`<i class="ic" style="--z:${z}px;--x:${i%D.cols};--y:${Math.floor(i/D.cols)}" aria-hidden="true"></i>`};
const icC=(id,z=32)=>{const k=X.ovos.indexOf(id);if(k<0){const n=nomeC(id);return`<i class="ic letra" style="--z:${z}px;--h:${[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%360}" aria-hidden="true">${esc(n.charAt(0))}</i>`}return`<i class="ic ovo" style="--z:${z}px;--x:${k%24};--y:${Math.floor(k/24)}" aria-hidden="true"></i>`};
const nomeC=id=>NOMES[id]||(X.criaturas[id]&&X.criaturas[id].n)||bonito(id);
const nomeE=id=>NOMES_E[id]||(X.estruturas[id]&&X.estruturas[id].n)||bonito(id);
const nomeB=id=>(X.biomas[id]&&X.biomas[id].n)||bonito(id);
const nomeN=id=>(X.encantos[id]&&X.encantos[id].n)||bonito(id);
const caminho=id=>id.replace(":","/");
const url={item:id=>BASE+"item/"+caminho(id),criatura:id=>BASE+"criatura/"+caminho(id),estrutura:id=>BASE+"estrutura/"+caminho(id),bioma:id=>BASE+"bioma/"+caminho(id),
 encanto:id=>BASE+"encantamento/"+caminho(id),mecanica:id=>BASE+"mecanica/"+id,mod:ns=>BASE+"mod/"+ns,cat:c=>BASE+"categoria/"+c};
const temItem=id=>!!(D.items[id]||D.names[id]||X.itensExtra[id]);

/* chip: link com ícone, pra qualquer tipo de página */
function chip(tipo,id,rot){
 if(tipo==="item"){if(id.startsWith("#")){const l=D.tags[id.slice(1)]||(X.tags[id.slice(1)]||{}).l;if(l&&l.length===1)id=l[0];else return`<span class="chip tag" title="${esc((l||[]).map(nomeItem).join(", ")||id)}">${ic(id,22)}${esc(rot||nomeTag(id))}</span>`}return`<a class="chip" href="${url.item(id)}" data-dica="${esc(id)}">${ic(id,22)}${esc(rot||nomeItem(id))}</a>`}
 if(tipo==="criatura")return X.criaturas[id]?`<a class="chip" href="${url.criatura(id)}">${icC(id,22)}${esc(rot||nomeC(id))}</a>`:`<span class="chip">${esc(rot||bonito(id))}</span>`;
 if(tipo==="estrutura")return`<a class="chip" href="${url.estrutura(id)}">${sv("casa")}${esc(rot||nomeE(id))}</a>`;
 if(tipo==="bioma")return`<a class="chip" href="${url.bioma(id)}">${sv("folha")}${esc(rot||nomeB(id))}</a>`;
 if(tipo==="encanto")return`<a class="chip" href="${url.encanto(id)}">${ic("minecraft:enchanted_book",22)}${esc(rot||nomeN(id))}</a>`;
 if(tipo==="mecanica"){const m=MEC[id];return m?`<a class="chip mec" href="${url.mecanica(id)}">${ic(m.ic,22)}${esc(rot||m.t)}</a>`:""}
 if(tipo==="cat"){const c=CATS[id];return c?`<a class="chip cat" href="${url.cat(id)}">${ic(c.ic,22)}${esc(rot||c.t)}</a>`:""}
 return esc(rot||id)}
/* [[ns:item]], [[c:ns:id]] criatura, [[e:]] estrutura, [[b:]] bioma, [[n:]] encanto, [[m:cap-i]] mecânica, [[cat:x]] categoria */
const PREF={c:"criatura",e:"estrutura",b:"bioma",n:"encanto",m:"mecanica",cat:"cat"};
function ref(s){const m=s.match(/^(c|e|b|n|m|cat):(.+)$/);return m?[PREF[m[1]],m[2]]:["item",s]}
const texto=t=>String(t).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(x,id,l)=>{const[tp,i]=ref(id);return chip(tp,i,l)});
const puro=t=>String(t).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(x,id,l)=>{if(l)return l;const[tp,i]=ref(id);return tp==="item"?nomeItem(i):tp==="criatura"?nomeC(i):tp==="mecanica"?(MEC[i]||{}).t||i:bonito(i)}).replace(/<[^>]+>/g,"");
const SV={lupa:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',seta:'<path d="M5 12h14M13 6l6 6-6 6"/>',sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',lua:'<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',casa:'<path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/>',folha:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',como:'<path d="M6 3.5l12 8.2-5.4 1.1 3 5.7-2.6 1.4-3-5.8-4 3.8z"/>',cuida:'<path d="M12 4L2.8 19.5h18.4z"/><path d="M12 10v4.4M12 17v.1"/>',dado:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',baixo:'<path d="M6 9l6 6 6-6"/>',fora:'<path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"/>'};
const sv=n=>`<svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV[n]}</svg>`;
const guarda={le:(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}},poe:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* ---------------------------------------------------------------- índices montados uma vez */
let MEC={},CATS={},IDX=[],REV=null;
function montaMecanicas(){
 for(const c of CH)c[7].forEach((t,i)=>{if(!t)return;const id=c[0]+"-"+i;MEC[id]={id,cap:c[0],capN:c[3],capT:c[4],ic:c[1],cor:c[2],t:t[0].replace(/^\d+\. /,""),x:doSite(t[1]),como:doSite(t[2]),aviso:doSite(t[3])}})}
function montaCategorias(){
 const it=c=>Object.keys(D.items).filter(i=>D.items[i][1]===c);
 CATS={
  itens:{t:"Todos os itens do pack",ic:"minecraft:chest",d:"Itens e blocos que os mods trazem. Item do Minecraft normal tem página quando aparece em alguma receita ou saque.",l:()=>Object.keys(D.items).map(i=>["item",i])},
  tool:{t:"Ferramentas e armas",ic:"minecraft:diamond_sword",l:()=>it("tool").map(i=>["item",i])},
  arm:{t:"Armaduras",ic:"minecraft:iron_chestplate",l:()=>it("arm").map(i=>["item",i])},
  food:{t:"Comida",ic:"farmersdelight:beef_stew",l:()=>it("food").map(i=>["item",i])},
  item:{t:"Itens",ic:"explorerscompass:explorerscompass",l:()=>it("item").map(i=>["item",i])},
  block:{t:"Blocos",ic:"farmersdelight:cooking_pot",l:()=>it("block").map(i=>["item",i])},
  criaturas:{t:"Criaturas",ic:"alexsmobs:animal_dictionary",d:"Todo bicho e monstro do pack, com o que deixa ao morrer e onde nasce.",l:()=>CRIS().map(i=>["criatura",i])},
  chefes:{t:"Chefes",ic:"adventurez:blackstone_golem_heart",d:"Os chefes e os mini-chefes. Os mais fortes só vêm se alguém chamar.",l:()=>CHEFES.filter(c=>X.criaturas[c[0]]).map(c=>["criatura",c[0]])},
  estruturas:{t:"Estruturas",ic:"minecraft:chest",d:"Tudo que aparece no mundo: vilas, castelos, masmorras e ruínas, com o saque dos baús. O nome em inglês é o mesmo que a bússola do explorador mostra.",l:()=>Object.keys(X.estruturas).map(i=>["estrutura",i])},
  biomas:{t:"Biomas",ic:"minecraft:grass_block",d:"Os biomas do pack, com as criaturas e as estruturas de cada um.",l:()=>Object.keys(X.biomas).map(i=>["bioma",i])},
  encantos:{t:"Encantamentos",ic:"minecraft:enchanted_book",d:"Todos os encantamentos, com o que fazem e onde podem ir.",l:()=>Object.keys(X.encantos).map(i=>["encanto",i])},
  mecanicas:{t:"Mecânicas",ic:"minecraft:writable_book",d:"Tudo que funciona diferente do Minecraft normal, por assunto. É o mesmo texto do Manual.",l:()=>Object.keys(MEC).map(i=>["mecanica",i])},
  mods:{t:"Mods",ic:"minecraft:command_block",d:"Os mods que trazem coisa nova pro jogo, com tudo que cada um adiciona.",l:()=>listaMods().map(ns=>["mod",ns])},
  proprios:{t:"Feitos pro pack",ic:"minecraft:name_tag",d:"Mods escritos só pra este pack.",l:()=>[]}};
 for(const c of CH)CATS["cap-"+c[0]]={t:c[4],ic:c[1],d:puro(c[5]),l:()=>c[7].map((t,i)=>t&&["mecanica",c[0]+"-"+i]).filter(Boolean)}}
const CRIS=()=>Object.keys(X.criaturas).filter(i=>!SEM_PAGINA.includes(i));
function listaMods(){const s=new Set([...Object.keys(D.items).map(i=>i.split(":")[0]),...CRIS().map(i=>i.split(":")[0]),...Object.keys(X.estruturas).map(i=>i.split(":")[0]),...Object.keys(X.biomas).map(i=>i.split(":")[0]),...Object.keys(X.encantos).map(i=>i.split(":")[0])]);return[...s].filter(ns=>ns!=="minecraft").sort((a,b)=>modDe(a).localeCompare(modDe(b)))}
/* reverso: item -> quem deixa, em que baú está, em que receita entra */
function reverso(){if(REV)return REV;REV={cai:{},bau:{},usa:{},enc:{},mec:{}};
 for(const[c,v]of Object.entries(X.criaturas)){if(SEM_PAGINA.includes(c))continue;for(const d of v.dr||[])(REV.cai[d[0]]||=[]).push([c,d])}
 const tabEst={};for(const[s,v]of Object.entries(X.estruturas))for(const l of v.l)(tabEst[l]||=[]).push(s);
 for(const[l,its]of Object.entries(X.baus))for(const d of its)for(const s of tabEst[l]||[])(REV.bau[d[0]]||=[]).push([s,l,d]);
 for(const[n,v]of Object.entries(X.encantos))for(const i of v.it)(REV.enc[i]||=[]).push(n);
 for(const m of Object.values(MEC))for(const x of(m.x+m.como+m.aviso).matchAll(/\[\[([^\]|:]+:[^\]|]+)/g))(REV.mec[x[1]]||=new Set()).add(m.id);
 const tagDe={};for(const[t,l]of Object.entries(D.tags))for(const i of l)(tagDe[i]||=[]).push("#"+t);
 D.recipes.forEach((r,k)=>{const ent=new Set([...(r.g||[]).flat(),...(r.i||[]),r.c,r.tool].filter(x=>typeof x==="string"));for(const e of ent){if(e.startsWith("#"))for(const i of D.tags[e.slice(1)]||[])(REV.usa[i]||=new Set()).add(r.o[0]);else(REV.usa[e]||=new Set()).add(r.o[0])}});
 return REV}

/* ---------------------------------------------------------------- busca */
function montaIndice(){
 const add=(t,id,n,e,extra,peso)=>IDX.push({t,id,n,e:e||"",a:norm(n),b:norm(e||""),x:norm(extra||""),p:peso});
 const vistos=new Set();
 for(const[id,v]of Object.entries(D.items)){add("item",id,v[0],D.en[id],id.split(":")[1].replace(/_/g," ")+" "+modDe(id.split(":")[0]),3);vistos.add(id)}
 for(const id of new Set([...Object.keys(D.names),...Object.keys(X.itensExtra)]))if(!vistos.has(id))add("item",id,nomeItem(id),enItem(id),id.split(":")[1].replace(/_/g," "),1);
 for(const id of CRIS()){const c=X.criaturas[id];add("criatura",id,nomeC(id),c.e,(c.n!==nomeC(id)?c.n:"")+" "+id.split(":")[1].replace(/_/g," ")+" "+modDe(id.split(":")[0])+(CHEFES.some(x=>x[0]===id)?" chefe boss":""),CHEFES.some(x=>x[0]===id)?5:4)}
 for(const[id,v]of Object.entries(X.estruturas))add("estrutura",id,nomeE(id),v.e,modDe(id.split(":")[0]),2);
 for(const[id,v]of Object.entries(X.biomas))add("bioma",id,v.n,v.e,"bioma "+DIMN[v.d],2);
 for(const[id,v]of Object.entries(X.encantos))add("encanto",id,v.n,v.e,"encantamento "+v.x,3);
 for(const m of Object.values(MEC))add("mecanica",m.id,m.t,"",m.capN+" "+puro(m.x+" "+m.como+" "+m.aviso),4);
 for(const[k,c]of Object.entries(CATS))add("cat",k,c.t,"","categoria lista",3);
 for(const ns of listaMods())add("mod",ns,modDe(ns),ns,"mod",2)}
/* distância de edição com teto: só precisa saber se é <= max */
function perto(a,b,max){if(Math.abs(a.length-b.length)>max)return false;let ant2=null,ant=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const cur=[i];let menor=i;
  for(let j=1;j<=b.length;j++){let v=Math.min(ant[j]+1,cur[j-1]+1,ant[j-1]+(a[i-1]===b[j-1]?0:1));if(ant2&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,ant2[j-2]+1);cur.push(v);if(v<menor)menor=v}
  if(menor>max)return false;ant2=ant;ant=cur}
 return ant[b.length]<=max}
const palavras=s=>s.split(/[^a-z0-9]+/).filter(Boolean);
function busca(q,lim=12){
 q=norm(q).trim();if(!q)return[];const ts=palavras(q);if(!ts.length)return[];const out=[];
 for(const o of IDX){
  o.w||(o.w=[palavras(o.a),palavras(o.b),palavras(o.x)]);let tot=0,ok=true;
  for(const t of ts){let m=0;
   for(const[k,ws]of o.w.entries()){const f=k===2?.35:k===1?.85:1;
    for(const w of ws){let s=0;if(w===t)s=3;else if(w.startsWith(t))s=2.3;else if(t.length>=3&&w.includes(t))s=1.2;else if(t.length>=4){const max=t.length>=8?2:1;if(perto(t,w.slice(0,t.length+1),max)||perto(t,w,max))s=.9}if(s*f>m)m=s*f}}
   if(!m){ok=false;break}tot+=m}
  if(!ok)continue;
  if(o.a===q||o.b===q)tot+=6;else if(o.a.startsWith(q)||o.b.startsWith(q))tot+=3;
  out.push([o,tot+o.p*.35-o.a.length*.004])}
 return out.sort((a,b)=>b[1]-a[1]).slice(0,lim).map(x=>x[0])}
const TIPO={item:"Item",criatura:"Criatura",estrutura:"Estrutura",bioma:"Bioma",encanto:"Encantamento",mecanica:"Mecânica",cat:"Categoria",mod:"Mod"};
const hrefDe=o=>o.t==="cat"?url.cat(o.id):o.t==="mod"?url.mod(o.id):url[o.t](o.id);
const icDe=(o,z)=>o.t==="item"?ic(o.id,z):o.t==="criatura"?icC(o.id,z):o.t==="encanto"?ic("minecraft:enchanted_book",z):o.t==="mecanica"?ic(MEC[o.id].ic,z):o.t==="cat"?ic(CATS[o.id].ic,z):o.t==="estrutura"?`<i class="ic sim" style="--z:${z}px">${sv("casa")}</i>`:o.t==="bioma"?`<i class="ic sim" style="--z:${z}px">${sv("folha")}</i>`:`<i class="ic sim" style="--z:${z}px">${sv("dado")}</i>`;
const subDe=o=>o.t==="item"?(D.items[o.id]?CATN[D.items[o.id][1]]:"Minecraft")+" · "+modDe(o.id.split(":")[0]):o.t==="criatura"?(CHEFES.some(c=>c[0]===o.id)?"Chefe":"Criatura")+" · "+modDe(o.id.split(":")[0]):o.t==="mecanica"?"Mecânica · "+MEC[o.id].capN:o.t==="estrutura"?"Estrutura · "+(X.estruturas[o.id].d.map(d=>DIMN[d]).join(", ")):o.t==="bioma"?"Bioma · "+DIMN[X.biomas[o.id].d]:TIPO[o.t];

/* caixa de sugestões, usada no topo e na página inicial */
function ligaBusca(form){
 const inp=$("input",form),box=$(".sug",form);let sel=-1,itens=[];
 const fecha=()=>{form.classList.remove("aberta");inp.setAttribute("aria-expanded","false");sel=-1};
 const desenha=()=>{const q=inp.value;itens=busca(q,8);
  if(!q.trim()){fecha();return}
  box.innerHTML=itens.length?itens.map((o,k)=>`<a role="option" id="${box.id}-${k}" href="${hrefDe(o)}" aria-selected="false">${icDe(o,28)}<span><b>${esc(o.n)}</b><small>${esc(subDe(o))}${o.b&&o.b!==o.a?` · <i lang="en">${esc(o.e)}</i>`:""}</small></span></a>`).join("")+`<a class="todas" href="${BASE}busca?q=${encodeURIComponent(q)}">Ver todos os resultados ${sv("seta")}</a>`:`<p class="nada">Nada com "${esc(q)}". Tente outro nome, em português ou inglês.</p>`;
  form.classList.add("aberta");inp.setAttribute("aria-expanded","true");sel=-1};
 inp.addEventListener("input",desenha);inp.addEventListener("focus",()=>inp.value.trim()&&desenha());
 inp.addEventListener("keydown",e=>{const os=$$("[role=option]",box);
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(!os.length)return;e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:-1)+os.length)%os.length;os.forEach((o,k)=>o.setAttribute("aria-selected",k===sel));inp.setAttribute("aria-activedescendant",os[sel].id);os[sel].scrollIntoView({block:"nearest"})}
  else if(e.key==="Escape"){fecha();inp.blur()}});
 form.addEventListener("submit",e=>{e.preventDefault();const os=$$("[role=option]",box);const alvo=sel>=0?os[sel]:itens.length&&norm(itens[0].n)===norm(inp.value.trim())?os[0]:null;fecha();inp.blur();vai(alvo?alvo.getAttribute("href"):`${BASE}busca?q=${encodeURIComponent(inp.value)}`)});
 document.addEventListener("pointerdown",e=>{if(!form.contains(e.target))fecha()});
 box.addEventListener("click",()=>{fecha();inp.value="";inp.blur()})}

/* ---------------------------------------------------------------- receitas (mesmo formato do Manual) */
const ST={craft:["Bancada de trabalho","minecraft:crafting_table"],shapeless:["Bancada de trabalho, sem forma","minecraft:crafting_table"],smelting:["Fornalha","minecraft:furnace"],blasting:["Alto-forno","minecraft:blast_furnace"],smoking:["Defumador","minecraft:smoker"],campfire_cooking:["Fogueira","minecraft:campfire"],smithing:["Bancada de ferraria","minecraft:smithing_table"],stonecutting:["Cortador de pedra","minecraft:stonecutter"],cooking:["Panela","farmersdelight:cooking_pot"],cutting:["Tábua de corte","farmersdelight:cutting_board"],brewing:["Suporte de poções","minecraft:brewing_stand"],carving:["Ossuário","graveyard:ossuary"],runes:["Altar de runas","runes:crafting_altar"]};
const variantes=x=>{if(x==null)return[];if(typeof x==="object"&&x.any)return x.any.flatMap(variantes);if(typeof x==="string"&&x.startsWith("#"))return D.tags[x.slice(1)]||[x];return[x]};
function slot(x,grande,qt){if(x==null)return'<span class="slot vazio"></span>';const v=variantes(x),id=v[0];if(!id)return'<span class="slot vazio"></span>';
 const nome=v.length>1?`${nomeItem(id)} (ou ${v.length-1} ${v.length>2?"outros":"outro"})`:nomeItem(id);
 return`<a class="slot${grande?" grande":""}" href="${url.item(id)}" aria-label="${esc(nome)}" data-dica="${esc(id)}"${v.length>1?` data-v='${esc(JSON.stringify(v.slice(0,40)))}'`:""}>${ic(id,grande?44:34)}${qt>1?`<span class="qt">${qt}</span>`:""}</a>`}
function receita(r){
 const st=ST[r.t]||["Receita",null],pad=(a,n)=>{a=[...(a||[])];while(a.length<n)a.push(null);return a.slice(0,n)},nota=t=>`<span class="nota">${t}</span>`;
 let h=`<div class="estacao">${st[1]?ic(st[1],24):""}<span>${st[0]}</span></div><div class="monta">`;
 if(r.t==="craft")h+=`<div class="g3">${[0,1,2].flatMap(y=>[0,1,2].map(x=>(r.g[y]||[])[x]??null)).map(c=>slot(c)).join("")}</div>`;
 else if(r.t==="shapeless")h+=`<div class="g3">${pad(r.i,9).map(x=>slot(x)).join("")}</div>`;
 else if(["smelting","blasting","smoking","campfire_cooking"].includes(r.t))h+=`<div class="col">${slot(r.i[0])}${ic(r.t==="campfire_cooking"?"minecraft:campfire":"minecraft:coal",26)}</div>`;
 else if(r.t==="cooking")h+=`<div class="g3">${pad(r.i,6).map(x=>slot(x)).join("")}</div>${r.c?`<div class="col">${nota("pote")}${slot(r.c)}</div>`:""}`;
 else if(r.t==="brewing")h+=`<div class="col">${nota("ingrediente")}${slot(r.i[1])}${nota("na poção")}${slot(r.i[0])}</div>`;
 else if(r.t==="cutting")h+=`<div class="fila">${slot(r.i[0])}${nota("com")}${slot(r.tool)}</div>`;
 else h+=`<div class="fila">${(r.i||[]).map(x=>slot(x)).join("")}</div>`;
 h+=`<span class="vai">${sv("seta")}</span>${slot(r.o[0],true,r.o[1])}`;
 if((r.x||[]).length)h+=`<div class="col">${nota("e também")}<div class="fila">${r.x.map(x=>slot(x[0],false,x[1])).join("")}</div></div>`;
 h+="</div>";const ps=[];
 const sorte=[[r.o[0],r.o[1],r.p],...(r.x||[])].filter(x=>x[2]);if(sorte.length)ps.push(sorte.map(x=>`${esc(nomeItem(x[0]))}: ${x[2]}% de chance`).join(". ")+".");
 const qq=[...new Set([...(r.g||[]).flat(),...(r.i||[]),r.c,r.tool].filter(x=>x!=null).map(x=>JSON.stringify(x)))].map(p=>[...new Set(variantes(JSON.parse(p)).map(nomeItem))]).filter(v=>v.length>1);
 for(const v of qq)ps.push(`<b>Serve qualquer um:</b> ${esc(v.slice(0,6).join(", "))}${v.length>6?` e mais ${v.length-6}`:""}.`);
 if(r.t==="shapeless")ps.push("Os itens podem ir em qualquer lugar da grade.");if(["smelting","blasting","smoking"].includes(r.t))ps.push("Qualquer combustível embaixo.");if(r.t==="brewing")ps.push("Pó de blaze como combustível.");if(r.t==="cooking")ps.push("A panela precisa de fogo embaixo.");if(r.t==="carving")ps.push("Clique direito no ossuário com o bloco de osso na mão.");if(r.t==="runes")ps.push("Pedregulho no primeiro espaço, material no segundo.");
 return h+ps.map(p=>`<p class="nota-r">${p}</p>`).join("")}
function receitas(id){const rs=D.recipes.filter(r=>r.o[0]===id);if(!rs.length)return"";
 const nomes=rs.map(r=>(ST[r.t]||["Receita"])[0]),rot=nomes.map((n,k)=>nomes.filter(x=>x===n).length>1?n+" "+(nomes.slice(0,k+1).filter(x=>x===n).length):n);
 return`<div class="receitas" data-receitas>${rs.length>1?`<div class="abas" role="tablist">${rot.map((n,k)=>`<button type="button" role="tab" aria-selected="${!k}" data-aba="${k}">${esc(n)}</button>`).join("")}</div>`:""}${rs.map((r,k)=>`<div class="receita" role="tabpanel"${k?" hidden":""}>${receita(r)}</div>`).join("")}</div>`}

/* ---------------------------------------------------------------- pedaços de página */
const secao=(t,h,id)=>h?`<section class="sec"${id?` id="${id}"`:""}><h2>${t}</h2>${h}</section>`:"";
const pct=c=>c>=.995?"sempre":c>=.1?Math.round(c*100)+"%":c>=.01?(Math.round(c*1000)/10).toLocaleString("pt-BR")+"%":"menos de 1%";
const qtd=(a,b)=>a===b?`${a}`:`${a} a ${b}`;
function infobox(titulo,img,linhas,extra=""){return`<aside class="info"><h2>${esc(titulo)}</h2>${img?`<div class="quadro">${img}</div>`:""}<dl>${linhas.filter(l=>l&&l[1]!==undefined&&l[1]!==""&&l[1]!==null).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>${extra}</aside>`}
function grade(lista,lim=36){if(!lista.length)return"";const id="g"+Math.random().toString(36).slice(2,8),mais=lista.length-lim;
 return`<div class="grade">${lista.slice(0,lim).join("")}</div>${mais>0?`<div class="resto" id="${id}" hidden><div class="grade">${lista.slice(lim).join("")}</div></div><button type="button" class="mais" data-abre="${id}">Mostrar mais ${mais} ${sv("baixo")}</button>`:""}`}
const migalha=l=>`<nav class="migalha" aria-label="Você está em"><a href="${BASE}">Wiki</a>${l.map(([h,t])=>` <span aria-hidden="true">/</span> ${h?`<a href="${h}">${esc(t)}</a>`:`<span>${esc(t)}</span>`}`).join("")}</nav>`;
const cabeca=(t,en,mig)=>`${migalha(mig)}<header class="titulo"><h1>${esc(t)}</h1>${en&&norm(en)!==norm(t)?`<p class="en" lang="en">${esc(en)}</p>`:""}</header>`;
const rodapeCats=l=>`<footer class="cats"><span>Categorias:</span> ${l.filter(Boolean).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join("")}</footer>`;
function tabelaSaque(lista,tipo){if(!lista||!lista.length)return"";
 return`<table class="saque"><thead><tr><th>Item</th><th>Quantidade</th><th>Chance</th></tr></thead><tbody>${lista.map(d=>`<tr><td>${chip("item",d[0])}</td><td>${qtd(d[1],d[2])}</td><td>${pct(d[3])}${d[4]?` <span class="obs" title="Só se for você ou seu bicho que matar">se você matar</span>`:""}${d[5]?` <span class="obs" title="Depende de alguma coisa: variante, fogo, montaria...">em certos casos</span>`:""}</td></tr>`).join("")}</tbody></table>${tipo==="bau"?'<p class="nota-r">Chance de vir em cada baú. A quantidade é por vez que o item sai.</p>':'<p class="nota-r">Pilhagem aumenta a quantidade e a chance da maioria dos itens.</p>'}`}

/* ---------------------------------------------------------------- páginas */
function pItem(id){
 const it=D.items[id],ns=id.split(":")[0],n=nomeItem(id),en=enItem(id),R=reverso();
 if(!it&&!temItem(id))return pNada();
 const f=D.food&&(D.food[id]&&D.food[id].p?{...D.food[D.food[id].p]}:D.food[id]);
 const fome=f&&f.n?`<span class="fome" title="${f.n/2} coxinhas">${"<i></i>".repeat(f.n>>1)}${f.n%2?'<i class="meia"></i>':""}</span>`:"";
 const efeitos=f?[...(f.e||[]).map(e=>`${e[0]}${e[1]>1?" "+ROMANO[e[1]]:""} por ${e[2]<60?e[2]+" s":Math.floor(e[2]/60)+" min"+(e[2]%60?" "+e[2]%60+" s":"")}${e[3]<100?` (${e[3]}%)`:""}`),...(f.x||[])]:[];
 const jogo=D.jogo&&D.jogo[id];
 const linhas=[["Tipo",it?CATN[it[1]]:"Item do Minecraft"],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],f&&f.n?["Fome",fome+` <small>${String(f.n/2).replace(".",",")}</small>`]:null,f&&f.s!=null?["Saturação",String(f.s).replace(".",",")]:null,jogo&&jogo[0].length?["No jogo",jogo[0].map(esc).join("<br>")]:null,["ID",`<code>${esc(id)}</code>`]];
 let h=cabeca(n,en,[[url.cat("itens"),"Itens"],it?[url.cat(it[1]),CATP[it[1]]]:null,[null,n]].filter(Boolean));
 let corpo="";
 const desc=D.desc[id];
 corpo+=desc?`<p class="lead">${esc(desc)}</p>`:it?"":`<p class="lead">Item do Minecraft normal. Aqui aparece o que o pack muda nele: receitas novas, quem deixa, onde se acha.</p>`;
 if(jogo&&jogo[1]&&jogo[1].length)corpo+=`<dl class="poderes">${jogo[1].map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b.charAt(0).toUpperCase()+b.slice(1))}</dd>`).join("")}</dl>`;
 if(efeitos.length)corpo+=`<p class="efeitos"><b>Ao comer:</b> ${efeitos.map(esc).join(", ")}.</p>`;
 const como=receitas(id)+(D.how[id]?`<p>${esc(D.how[id])}</p>`:"");
 corpo+=secao("Como conseguir",como||(it?`<p>Sem receita de craft.</p>`:""));
 const cai=(R.cai[id]||[]).sort((a,b)=>b[1][3]-a[1][3]);
 corpo+=secao("Quem deixa",cai.length?`<table class="saque"><thead><tr><th>Criatura</th><th>Quantidade</th><th>Chance</th></tr></thead><tbody>${cai.slice(0,60).map(([c,d])=>`<tr><td>${chip("criatura",c)}</td><td>${qtd(d[1],d[2])}</td><td>${pct(d[3])}${d[4]?' <span class="obs">se você matar</span>':""}${d[5]?' <span class="obs">em certos casos</span>':""}</td></tr>`).join("")}</tbody></table>`:"");
 const bau=R.bau[id]||[];if(bau.length){const por={};for(const[s,l,d]of bau){const o=por[s]||(por[s]=[0,d]);o[0]=1-(1-o[0])*(1-d[3])}
  const ord=Object.entries(por).sort((a,b)=>b[1][0]-a[1][0]);corpo+=secao("Achado em baús",`<p class="nota-r">Em ${fmt(ord.length)} ${ord.length>1?"estruturas":"estrutura"}. A porcentagem é a chance num baú daquele tipo.</p>${grade(ord.map(([s,[c]])=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span><small>${pct(c)}</small></a>`),24)}`)}
 const usa=[...(R.usa[id]||[])].filter(x=>x!==id);
 corpo+=secao("Usado pra fazer",grade(usa.map(u=>slot(u)),48));
 const enc=R.enc[id]||[];corpo+=secao("Encantamentos que aceita",enc.length?`<div class="chips">${enc.sort((a,b)=>nomeN(a).localeCompare(nomeN(b))).map(e=>chip("encanto",e)).join("")}</div>`:"");
 const mec=[...(R.mec[id]||[])];corpo+=secao("No Manual",mec.length?`<div class="chips">${mec.map(m=>chip("mecanica",m)).join("")}</div>`:"");
 if(ns==="minecraft"&&en)corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(en.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(en)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 h+=`<div class="artigo">${infobox(n,`<span class="grande">${ic(id,64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`;
 return h+rodapeCats([it?[url.cat(it[1]),CATP[it[1]]]:null,[url.mod(ns),modDe(ns)]])}

function pCriatura(id){
 const c=X.criaturas[id];if(!c||SEM_PAGINA.includes(id))return pNada();
 const ns=id.split(":")[0],n=nomeC(id),chefe=CHEFES.find(x=>x[0]===id);
 const linhas=[["Nome no jogo",c.n!==n?esc(c.n):null],["Tipo",chefe?"Chefe":c.cat?CATC[c.cat]||c.cat:null],chefe&&chefe[2]?["Vida",`${chefe[2]} <small>(${chefe[2]/2} corações)</small>`]:null,["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo="";
 if(CRI[id])corpo+=CRI[id].map((p,k)=>`<p${k?"":` class="lead"`}>${texto(p)}</p>`).join("");
 if(c.x&&c.x.length)corpo+=`<section class="sec livro"><h2>No Livro dos bichos</h2>${c.x.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="nota-r">Texto do próprio jogo, do ${chip("item","alexsmobs:animal_dictionary","Livro dos bichos")} que todo mundo ganha ao entrar${c.xl!=="pt_br"?" (só tem em inglês)":""}.</p></section>`;
 if(!corpo)corpo=`<p class="lead">${esc(n)} é ${chefe?"um chefe":"uma criatura"} ${ns==="minecraft"?"do Minecraft normal":`que vem do ${esc(modDe(ns))}`}.</p>`;
 if(chefe&&chefe[1]&&MEC[chefe[1]])corpo+=secao("Como enfrentar",`<div class="chips">${chip("mecanica",chefe[1])}</div>`);
 corpo+=secao("O que deixa",c.dr&&c.dr.length?tabelaSaque(c.dr):"");
 const bs=c.b||[];if(bs.length){const dims={};for(const b of bs)(dims[(X.biomas[b]||{}).d||"overworld"]||=[]).push(b);
  corpo+=secao("Onde nasce",Object.entries(dims).map(([d,l])=>`<h3>${DIMN[d]}</h3><div class="chips">${l.sort((a,b)=>nomeB(a).localeCompare(nomeB(b))).map(b=>chip("bioma",b)).join("")}</div>`).join(""))}
 if(c.s&&c.s.length)corpo+=secao("Em estruturas",`<p class="nota-r">Aparece dentro dessas estruturas, já na hora em que elas são geradas ou num spawner.</p>${grade(c.s.map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),18)}`);
 if(!bs.length&&!(c.s||[]).length&&!chefe)corpo+=secao("Onde nasce",`<p>Não nasce sozinho em nenhum bioma.${CRI[id]?" Como ele aparece está explicado lá em cima.":""}</p>`);
 if(ns==="minecraft")corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(c.e.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(c.e)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 return cabeca(n,c.e,[[url.cat("criaturas"),"Criaturas"],chefe?[url.cat("chefes"),"Chefes"]:null,[null,n]].filter(Boolean))+`<div class="artigo">${infobox(n,`<span class="grande">${icC(id,64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("criaturas"),"Criaturas"],chefe?[url.cat("chefes"),"Chefes"]:null,[url.mod(ns),modDe(ns)]])}

function pEstrutura(id){
 const e=X.estruturas[id];if(!e)return pNada();const ns=id.split(":")[0],n=nomeE(id);
 const linhas=[["Onde",e.d.map(d=>DIMN[d]).join(", ")],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["Na bússola",`<span lang="en">${esc(e.e)}</span>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=`<p class="lead">${esc(n)} é uma estrutura ${e.d.includes("overworld")?"do mundo normal":e.d.includes("nether")?"do Nether":"do End"}${ns!=="minecraft"?`, do ${esc(modDe(ns))}`:""}. Pra achar, a ${chip("item","explorerscompass:explorerscompass")} aponta a mais próxima: procure por <b lang="en">${esc(e.e)}</b> na lista dela.</p>`;
 corpo+=secao("Onde aparece",`<p class="nota-r">Em ${e.b.length} ${e.b.length>1?"biomas":"bioma"}.</p>${grade(e.b.map(b=>chip("bioma",b)),30)}`);
 corpo+=secao("Criaturas",e.m.length?`<div class="chips">${e.m.filter(m=>!SEM_PAGINA.includes(m)).map(m=>chip("criatura",m)).join("")}</div>`:"");
 const ls=e.l.filter(l=>(X.baus[l]||[]).length),rots=rotulosBau(ls);
 if(ls.length){corpo+=`<section class="sec"><h2>Saque</h2><p class="nota-r">Cada lista é um tipo de baú (ou de pote e areia suspeita) que aparece aqui.</p>${ls.map((l,k)=>{const its=X.baus[l];return its.length?`<details class="bau"${k<2?" open":""}><summary>${sv("baixo")}<span>${esc(rots[k])}</span><small>${its.length} ${its.length>1?"itens":"item"}</small></summary><div class="dentro"><div>${tabelaSaque(its,"bau")}</div></div></details>`:""}).join("")}</section>`}
 return cabeca(n,e.e,[[url.cat("estruturas"),"Estruturas"],[null,n]])+`<div class="artigo">${infobox(n,`<span class="grande sim">${sv("casa")}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("estruturas"),"Estruturas"],[url.mod(ns),modDe(ns)]])}
/* rótulo em português de cada lista (vem do dados.json); repetidos na mesma página ganham número */
const rotulosBau=ls=>{const r=ls.map(l=>X.rotulos[l]||"Baú"),tot={},vez={};r.forEach(x=>tot[x]=(tot[x]||0)+1);return r.map(x=>tot[x]>1?`${x} ${vez[x]=(vez[x]||0)+1}`:x)};

function pBioma(id){
 const b=X.biomas[id];if(!b)return pNada();const ns=id.split(":")[0];
 const clima=b.t==null?"":b.t<.15?"Frio":b.t<.6?"Ameno":b.t<1?"Quente":"Muito quente",chuva=!b.c?"Não chove":b.t<.15?"Neva":"Chove";
 const linhas=[["Onde",DIMN[b.d]],["Clima",clima],["Tempo",b.d==="overworld"?chuva:""],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=`<p class="lead">${esc(b.n)} é um bioma ${b.d==="overworld"?"do mundo normal":b.d==="nether"?"do Nether":"do End"}${ns!=="minecraft"?`, do ${esc(modDe(ns))}`:""}. A ${chip("item","naturescompass:naturescompass")} aponta o mais próximo.</p>`;
 const vem={};for(const[cat,l]of Object.entries(b.sp||{}))for(const[e]of l)if(X.criaturas[e]&&!SEM_PAGINA.includes(e))(vem[cat]||=new Set()).add(e);
 for(const[c,v]of Object.entries(X.criaturas))if((v.b||[]).includes(id)&&!SEM_PAGINA.includes(c)&&!Object.values(vem).some(s=>s.has(c)))(vem[v.cat||"mod"]||=new Set()).add(c);
 const ordem=["monster","creature","mod","water_creature","water_ambient","underground_water_creature","axolotls","ambient"];
 const CATB={monster:"Monstros",creature:"Animais",mod:"Bichos dos mods",water_creature:"Aquáticos",water_ambient:"Peixes",underground_water_creature:"Aquáticos de caverna",axolotls:"Aquáticos de caverna",ambient:"Ambiente",misc:"Outros"};
 corpo+=secao("Criaturas",Object.keys(vem).length?Object.entries(vem).sort((a,b)=>ordem.indexOf(a[0])-ordem.indexOf(b[0])).map(([c,s])=>`<h3>${CATB[c]||c}</h3><div class="chips">${[...s].map(e=>chip("criatura",e)).join("")}</div>`).join(""):"");
 const est=Object.entries(X.estruturas).filter(([s,v])=>v.b.includes(id)).map(([s])=>s).sort((a,c)=>nomeE(a).localeCompare(nomeE(c)));
 corpo+=secao("Estruturas que aparecem aqui",est.length?`<p class="nota-r">${est.length} ${est.length>1?"estruturas":"estrutura"}.</p>${grade(est.map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),24)}`:"");
 return cabeca(b.n,b.e,[[url.cat("biomas"),"Biomas"],[null,b.n]])+`<div class="artigo">${infobox(b.n,`<span class="grande sim">${sv("folha")}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("biomas"),"Biomas"],[url.mod(ns),modDe(ns)]])}

function pEncanto(id){
 const e=X.encantos[id];if(!e)return pNada();const ns=id.split(":")[0];
 const onde=[e.mesa?"Mesa de encantamento e Infusor":"",e.tes?"Tesouro: só achando no mundo ou comprando":"",e.mal?"Maldição":""].filter(Boolean).join("<br>")||"Só de outro jeito (baú, troca ou item especial)";
 const linhas=[["Nível máximo",ROMANO[e.max]||e.max],["Onde sai",onde],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=e.x?`<p class="lead">${esc(e.x)}</p>`:`<p class="lead">Encantamento ${ns==="minecraft"?"do Minecraft normal":"do "+esc(modDe(ns))}.</p>`;
 if(e.x)corpo+=`<p class="nota-r">No jogo, segure <kbd>Shift</kbd> no tooltip do livro pra ver essa explicação.</p>`;
 corpo+=secao("Vai em",grade(e.it.filter(i=>!i.startsWith("#")).map(i=>slot(i)),40));
 corpo+=secao("Não combina com",e.exc.length?`<div class="chips">${e.exc.filter(x=>X.encantos[x]).map(x=>chip("encanto",x)).join("")}</div>`:"");
 if(ns==="minecraft")corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(e.e.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(e.e)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 return cabeca(e.n,e.e,[[url.cat("encantos"),"Encantamentos"],[null,e.n]])+`<div class="artigo">${infobox(e.n,`<span class="grande">${ic("minecraft:enchanted_book",64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("encantos"),"Encantamentos"],[url.mod(ns),modDe(ns)]])}

function pMecanica(id){
 const m=MEC[id];if(!m)return pNada();
 const itens=[...new Set([...(m.x+m.como+m.aviso).matchAll(/\[\[([^\]|]+)/g)].map(x=>x[1]))].filter(i=>!/^(c|e|b|n|m|cat):/.test(i));
 const irmas=Object.values(MEC).filter(o=>o.cap===m.cap&&o.id!==id);
 const chefes=CHEFES.filter(c=>c[1]===id&&X.criaturas[c[0]]);
 let corpo=`<p class="lead">${texto(m.x)}</p>`;
 if(m.como)corpo+=`<div class="caixa como">${sv("como")}<div><b>Como faz</b><p>${texto(m.como)}</p></div></div>`;
 if(m.aviso)corpo+=`<div class="caixa cuida">${sv("cuida")}<div><b>Cuidado</b><p>${texto(m.aviso)}</p></div></div>`;
 corpo+=secao(chefes.length>1?"Criaturas":"Criatura",chefes.length?`<div class="chips">${chefes.map(c=>chip("criatura",c[0])).join("")}</div>`:"");
 corpo+=secao("Itens citados",grade(itens.map(i=>slot(i)),30));
 corpo+=secao("Mais sobre "+m.capN.toLowerCase(),`<div class="chips">${irmas.map(o=>chip("mecanica",o.id)).join("")}</div>`);
 const linhas=[["Assunto",`<a href="${url.cat("cap-"+m.cap)}">${esc(m.capT)}</a>`],["No Manual",`<a href="${SITE}#${m.cap}">Capítulo ${esc(m.capN)} ${sv("fora")}</a>`]];
 return cabeca(m.t,"",[[url.cat("mecanicas"),"Mecânicas"],[url.cat("cap-"+m.cap),m.capN],[null,m.t]])+`<div class="artigo" style="--c:${m.cor}">${infobox(m.t,`<span class="grande">${ic(m.ic,64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("mecanicas"),"Mecânicas"],[url.cat("cap-"+m.cap),m.capT]])}

function pMod(ns){
 const nome=modDe(ns);
 const its=Object.keys(D.items).filter(i=>i.startsWith(ns+":")),cs=CRIS().filter(i=>i.startsWith(ns+":")),es=Object.keys(X.estruturas).filter(i=>i.startsWith(ns+":")),bs=Object.keys(X.biomas).filter(i=>i.startsWith(ns+":")),ns2=Object.keys(X.encantos).filter(i=>i.startsWith(ns+":"));
 if(!its.length&&!cs.length&&!es.length&&!bs.length&&!ns2.length)return pNada();
 let corpo=`<p class="lead">Tudo que o ${esc(nome)} traz pro jogo${[its.length&&fmt(its.length)+" itens",cs.length&&cs.length+" criaturas",es.length&&es.length+" estruturas",bs.length&&bs.length+" biomas",ns2.length&&ns2.length+" encantamentos"].filter(Boolean).length?": "+[its.length&&fmt(its.length)+(its.length>1?" itens":" item"),cs.length&&cs.length+(cs.length>1?" criaturas":" criatura"),es.length&&es.length+(es.length>1?" estruturas":" estrutura"),bs.length&&bs.length+(bs.length>1?" biomas":" bioma"),ns2.length&&ns2.length+(ns2.length>1?" encantamentos":" encantamento")].filter(Boolean).join(", "):""}.</p>`;
 corpo+=secao("Criaturas",cs.length?`<div class="chips">${cs.sort((a,b)=>nomeC(a).localeCompare(nomeC(b))).map(c=>chip("criatura",c)).join("")}</div>`:"");
 corpo+=secao("Itens",grade(its.map(i=>slot(i)),96));
 corpo+=secao("Encantamentos",ns2.length?`<div class="chips">${ns2.map(e=>chip("encanto",e)).join("")}</div>`:"");
 corpo+=secao("Biomas",bs.length?grade(bs.map(b=>chip("bioma",b)),40):"");
 corpo+=secao("Estruturas",es.length?grade(es.sort((a,b)=>nomeE(a).localeCompare(nomeE(b))).map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),30):"");
 return cabeca(nome,"",[[url.cat("mods"),"Mods"],[null,nome]])+`<div class="artigo so">${`<div class="corpo">${corpo}</div>`}</div>`}

/* listas de categoria: filtro na hora e, onde faz sentido, abas */
function pCategoria(c){
 if(c==="proprios")return pProprios();
 const C=CATS[c];if(!C)return pNada();const l=C.l();
 const card=([t,id])=>{const o={t,id,n:t==="item"?nomeItem(id):t==="criatura"?nomeC(id):t==="estrutura"?nomeE(id):t==="bioma"?nomeB(id):t==="encanto"?nomeN(id):t==="mecanica"?MEC[id].t:t==="mod"?modDe(id):id};
  const sub=t==="item"?modDe(id.split(":")[0]):t==="criatura"?modDe(id.split(":")[0]):t==="estrutura"?X.estruturas[id].e:t==="bioma"?DIMN[X.biomas[id].d]:t==="encanto"?"Até "+(ROMANO[X.encantos[id].max]||X.encantos[id].max):t==="mecanica"?MEC[id].capN:t==="mod"?"":"";
  return`<a class="card" href="${hrefDe(o)}" data-f="${esc(norm(o.n+" "+sub+" "+(t==="item"?enItem(id):t==="criatura"?X.criaturas[id].e:"")))}">${icDe(o,32)}<span><b>${esc(o.n)}</b>${sub?`<small>${esc(sub)}</small>`:""}</span></a>`};
 const ord=l.map(x=>[x,card(x)]).sort((a,b)=>a[1].replace(/<[^>]+>/g,"").localeCompare(b[1].replace(/<[^>]+>/g,""),"pt-BR")).map(x=>x[1]);
 return`${migalha(c.startsWith("cap-")?[[url.cat("mecanicas"),"Mecânicas"],[null,C.t]]:[[null,C.t]])}<header class="titulo"><h1>${esc(C.t)}</h1>${C.d?`<p class="sub">${esc(C.d)}</p>`:""}</header><div class="filtro"><input type="search" id="filtro" placeholder="Filtrar ${fmt(l.length)} ${l.length>1?"páginas":"página"}" aria-label="Filtrar a lista" autocomplete="off"><span id="conta" role="status"></span></div><div class="cards" id="cards">${ord.join("")}</div>`}
function pProprios(){return`${migalha([[null,"Feitos pro pack"]])}<header class="titulo"><h1>Feitos pro pack</h1><p class="sub">Mods escritos só pra este pack, pra deixar o jogo com os amigos melhor.</p></header><div class="cards largos">${PROPRIOS.map(p=>`<article class="card texto"><b>${esc(p[0])}</b><p>${esc(p[1])}</p><div class="chips">${p[2].map(x=>{const[t,i]=ref(x);return chip(t,i)}).join("")}</div></article>`).join("")}</div>`}

function pBusca(q){const r=busca(q,80);
 return`${migalha([[null,"Busca"]])}<header class="titulo"><h1>${q?`Resultados pra "${esc(q)}"`:"Buscar"}</h1><p class="sub">${q?(r.length?`${r.length===80?"Os 80 melhores":r.length} ${r.length>1?"resultados":"resultado"}.`:"Nada encontrado. Tente outro nome, em português ou inglês, ou só o começo da palavra."):""}</p></header><form class="busca grandona" id="busca-pagina" role="search"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV.lupa}</svg><input type="search" name="q" value="${esc(q)}" placeholder="Buscar na wiki" aria-label="Buscar na wiki" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sug-pagina"><div class="sug" id="sug-pagina" role="listbox"></div></form><div class="resultados">${r.map(o=>`<a class="card" href="${hrefDe(o)}">${icDe(o,36)}<span><b>${esc(o.n)}</b><small>${esc(subDe(o))}${o.b&&o.b!==o.a?` · <i lang="en">${esc(o.e)}</i>`:""}</small></span></a>`).join("")}</div>`}

function pInicio(){
 const nC=CRIS().length,n=[[fmt(Object.keys(D.items).length),"itens",url.cat("itens")],[nC,"criaturas",url.cat("criaturas")],[fmt(Object.keys(X.estruturas).length),"estruturas",url.cat("estruturas")],[Object.keys(X.biomas).length,"biomas",url.cat("biomas")],[Object.keys(X.encantos).length,"encantamentos",url.cat("encantos")],[Object.keys(MEC).length,"mecânicas",url.cat("mecanicas")]];
 const hoje=new Date(),dia=Math.floor(hoje/864e5),dest=CHEFES[dia%CHEFES.length][0],destC=X.criaturas[dest];
 const lk=x=>{const[t,i]=ref(x);return chip(t,i)};
 return`<section class="capa"><div class="capa-in"><p class="sobre">Wiki do modpack</p><h1>Tudo que tem no Super Amigos</h1><p class="sub">Como fazer cada item, onde fica cada estrutura, o que cada chefe deixa e o que mudou do Minecraft normal.</p>
 <form class="busca grandona" id="busca-capa" role="search"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV.lupa}</svg><input type="search" name="q" placeholder="Ex.: mochila, golem de pedra-negra, wildfire, panela" aria-label="Buscar na wiki" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="sug-capa"><div class="sug" id="sug-capa" role="listbox"></div></form>
 <ul class="numeros">${n.map(x=>`<li><a href="${x[2]}"><b>${x[0]}</b> ${x[1]}</a></li>`).join("")}</ul></div></section>
 <section class="passos"><div class="cabecalho"><h2>Primeiros passos pra quem só jogou o Minecraft normal</h2><p>As dez coisas que mais mudam. Leia antes de sair explorando.</p></div><ol>${PASSOS.map((p,k)=>`<li><span class="n">${k+1}</span><div><h3>${esc(p[0])}</h3><p>${texto(p[1])}</p><div class="chips">${p[2].map(lk).join("")}</div></div></li>`).join("")}</ol></section>
 <section class="portais"><h2>Por assunto</h2><div class="grade-p">${PORTAIS.map(p=>`<article class="portal"><header>${ic(p[2],40)}<div><h3>${esc(p[1])}</h3><p>${esc(p[3])}</p></div></header><div class="chips">${p[4].map(lk).join("")}</div></article>`).join("")}</div></section>
 <section class="faixa">${destC?`<article class="destaque"><p class="sobre">Chefe do dia</p><a href="${url.criatura(dest)}" class="dest-l">${icC(dest,48)}<span><b>${esc(nomeC(dest))}</b><small>${esc(modDe(dest.split(":")[0]))}</small></span></a>${CRI[dest]?`<p>${puro(CRI[dest][0])}</p>`:destC.x?`<p>${esc(destC.x[0])}</p>`:""}</article>`:""}
 <article class="destaque"><p class="sobre">Feitos pro pack</p><p>Arena, eco de quem morreu, chat novo e mais: coisas que só existem aqui.</p><div class="chips">${chip("cat","proprios","Ver os mods feitos pro pack")}</div></article>
 <article class="destaque"><p class="sobre">Sem ideia do que procurar?</p><p>Abra uma página qualquer e descubra alguma coisa nova.</p><a class="botao" href="${BASE}aleatoria" data-aleatoria>${sv("dado")} Página aleatória</a></article></section>`}

function pNada(){return`<div class="nada-pag"><h1>Essa página não existe</h1><p>Pode ser que o nome tenha mudado ou que isso não esteja no pack. Tente a busca lá em cima.</p><a class="botao" href="${BASE}">Voltar pro começo</a></div>`}

/* ---------------------------------------------------------------- rotas */
function rota(caminho=onde()[0],pergunta=onde()[1]){
 const p=rel(decodeURIComponent(caminho)).replace(/^#?\/wiki\/?/,"").replace(/\/$/,""),q=new URLSearchParams(pergunta);
 const [tipo,...r]=p.split("/"),id=r.length>1?r[0]+":"+r.slice(1).join("/"):r[0];
 let h,t="Wiki do Super Amigos",ativo="";
 try{
  if(!tipo)h=pInicio();
  else if(tipo==="item"){h=pItem(id);t=nomeItem(id)}
  else if(tipo==="criatura"){h=pCriatura(id);t=nomeC(id)}
  else if(tipo==="estrutura"){h=pEstrutura(id);t=nomeE(id)}
  else if(tipo==="bioma"){h=pBioma(id);t=nomeB(id)}
  else if(tipo==="encantamento"){h=pEncanto(id);t=nomeN(id)}
  else if(tipo==="mecanica"){h=pMecanica(r[0]);t=(MEC[r[0]]||{}).t||t}
  else if(tipo==="mod"){h=pMod(r[0]);t=modDe(r[0])}
  else if(tipo==="categoria"){h=pCategoria(r[0]);t=(CATS[r[0]]||{t:"Feitos pro pack"}).t;ativo=r[0]}
  else if(tipo==="busca"){h=pBusca(q.get("q")||"");t="Busca"}
  else if(tipo==="aleatoria"){const o=IDX.filter(x=>x.p>=2)[Math.floor(Math.random()*IDX.length)%IDX.filter(x=>x.p>=2).length];history.replaceState(null,"",hrefDe(o));return rota(hrefDe(o),"")}
  else h=pNada();
 }catch(e){console.error(e);h=pNada()}
 document.title=t===("Wiki do Super Amigos")?t:t+" · Wiki do Super Amigos";
 return{h,ativo}}
let primeira=true,vez=0;
function mostra(rolar=true){
 const{h,ativo}=rota(),eu=++vez;
 const troca=()=>{if(eu!==vez)return;main.innerHTML=h;ligaPagina();$$(".barra .links a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")===(OFF?location.hash:location.pathname)));
  if(rolar){const a=!OFF&&location.hash&&document.getElementById(location.hash.slice(1));if(a)a.scrollIntoView();else scrollTo({top:0,behavior:"instant"})}
  if(!primeira)main.focus({preventScroll:true});primeira=false;main.classList.remove("sai");main.classList.add("entra");setTimeout(()=>main.classList.remove("entra"),400)};
 if(primeira||calmo)troca();else{main.classList.add("sai");setTimeout(troca,120)}}
function vai(href){if(OFF){const antes=location.hash;location.hash=href;if(location.hash===antes)mostra();return}if(href===location.pathname+location.search)return mostra();history.pushState(null,"",href);mostra()}
document.addEventListener("click",e=>{
 const ab=e.target.closest("[data-abre]");if(ab){const r=document.getElementById(ab.dataset.abre);r.hidden=false;r.classList.add("abrindo");ab.remove();return}
 const aba=e.target.closest("[data-aba]");if(aba){const box=aba.closest("[data-receitas]");$$("[data-aba]",box).forEach(b=>b.setAttribute("aria-selected",b===aba));$$(".receita",box).forEach((p,k)=>p.hidden=k!==+aba.dataset.aba);return}
 const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
 const u=new URL(a.href,location.href);if(OFF){if(u.pathname===location.pathname&&u.hash.startsWith(BASE)){e.preventDefault();some();vai(u.hash)}return}if(u.origin!==location.origin||!u.pathname.startsWith(BASE))return;
 e.preventDefault();some();vai(u.pathname+u.search+u.hash)});
if(OFF)addEventListener("hashchange",()=>{if(!location.hash||location.hash.startsWith("#/"))mostra()});else addEventListener("popstate",()=>mostra(false));

/* depois de desenhar: buscas, filtro, receitas que giram, abrir e fechar baú com animação */
let giro=null;
function ligaPagina(){
 for(const f of $$("form.busca",main))ligaBusca(f);
 const fi=$("#filtro");if(fi){const cards=$$("#cards .card"),conta=$("#conta");const f=()=>{const q=palavras(norm(fi.value));let n=0;for(const c of cards){const ok=q.every(t=>c.dataset.f.includes(t));c.hidden=!ok;if(ok)n++}conta.textContent=q.length?`${n} de ${cards.length}`:""};fi.addEventListener("input",f)}
 clearInterval(giro);let k=0;giro=setInterval(()=>{k++;for(const s of $$(".slot[data-v]",main)){if(s.matches(":hover,:focus-visible"))continue;const v=JSON.parse(s.dataset.v),id=v[k%v.length],q=$(".qt",s);s.href=url.item(id);s.dataset.dica=id;s.innerHTML=ic(id,s.classList.contains("grande")?44:34)+(q?q.outerHTML:"")}},1400);
 for(const d of $$("details.bau",main)){const s=$("summary",d);s.addEventListener("click",e=>{if(calmo)return;e.preventDefault();if(d.open){d.classList.add("fechando");setTimeout(()=>{d.open=false;d.classList.remove("fechando")},180)}else{d.open=true}})}}

/* dica com o nome ao passar o mouse nos ícones */
const dica=$("#dica");const some=()=>{dica.classList.remove("on")};
document.addEventListener("pointerover",e=>{const s=e.target.closest(".slot[data-dica]");if(!s||e.pointerType==="touch"){some();return}const id=s.dataset.dica,r=s.getBoundingClientRect();dica.innerHTML=`<b>${esc(nomeItem(id))}</b>${D.desc[id]?`<span>${esc(D.desc[id].length>140?D.desc[id].slice(0,137)+"...":D.desc[id])}</span>`:""}`;dica.style.left=Math.min(innerWidth-dica.offsetWidth-8,Math.max(8,r.left+r.width/2-dica.offsetWidth/2))+"px";dica.style.top=(r.top>120?r.top-dica.offsetHeight-8:r.bottom+8)+"px";dica.classList.add("on")});
document.addEventListener("pointerout",e=>{if(e.target.closest(".slot[data-dica]"))some()});
addEventListener("scroll",some,{passive:true});

/* tema claro e escuro, o mesmo do Manual */
const bt=$("#tema");const poeTema=()=>{const n=raiz.dataset.theme==="dark";bt.innerHTML=sv(n?"sol":"lua");bt.setAttribute("aria-label",n?"Usar tema claro":"Usar tema escuro");bt.title=bt.getAttribute("aria-label");$("meta[name=theme-color]").content=n?"#111a1b":"#fbfcf8"};
bt.onclick=()=>{raiz.classList.add("mudando");raiz.dataset.theme=raiz.dataset.theme==="dark"?"light":"dark";guarda.poe("tema",raiz.dataset.theme);poeTema();setTimeout(()=>raiz.classList.remove("mudando"),300)};poeTema();
/* "/" foca a busca */
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();$("#q-topo").focus()}});

/* ---------------------------------------------------------------- começo */
(async()=>{
 try{
  const[d,x]=OFF?[WIKI_OFF.d,WIKI_OFF.x]:await Promise.all([fetch(RAIZ+"data.json").then(r=>{if(!r.ok)throw r.status;return r.json()}),fetch(BASE+"dados.json").then(r=>{if(!r.ok)throw r.status;return r.json()})]);
  D=d;X=x;D.en=D.en||{};montaMecanicas();montaCategorias();montaIndice();ligaBusca($("#busca-topo"));
  const r=new URLSearchParams(onde()[1]).get("q");if(onde()[0].startsWith("/wiki/busca")&&r)$("#q-topo").value="";
  mostra()}
 catch(e){console.error(e);main.innerHTML=`<div class="nada-pag"><h1>Não deu pra abrir a wiki</h1><p>Confere a internet e recarrega a página.</p></div>`}})();
