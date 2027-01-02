/* Wiki de Netheria. Um app só, com rotas de verdade (/wiki/item/ns/id): o Firebase manda toda /wiki/** pra este index.html.
   Dados: /data.json (itens, receitas e textos do Manual), /conteudo.js (mecânicas), /wiki/dados.json (lido dos jars pelo
   tools/wiki_dados.py), /wiki/itens.json (números, trocas e armaduras lidos do jogo: tools/wiki_itens.py),
   /wiki/usos.json (no que cada item vira fora das receitas: tools/wiki_usos.py), /wiki/icones.json
   (ordem dos desenhos: tools/wiki_icones.py) e /wiki/textos.js (o que foi escrito à mão). As páginas de lista moram no
   /wiki/guias.js, e as lutas com chefe no /wiki/batalhas.js. */
"use strict";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const raiz=document.documentElement,main=$("#conteudo"),calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const NUM=new Intl.NumberFormat("pt-BR"),fmt=n=>NUM.format(Number(n));
const ROMANO=["","I","II","III","IV","V","VI","VII","VIII","IX","X"];
/* WIKI_OFF: a wiki num arquivo só (tools/make_wiki_offline.py), com os dados embutidos e a rota no # (#/wiki/item/ns/id) */
/* RAIZ: onde o site mora. No GitHub Pages é /superamigos/; sai do endereço do próprio wiki.js (RAIZ/wiki/wiki.js) */
const OFF=!!window.WIKI_OFF,RAIZ=OFF?"":new URL("..",document.currentScript.src).pathname,
 V=f=>window.WIKI_V&&WIKI_V[f]?"?v="+WIKI_V[f]:""; /* WIKI_V: resumo do conteúdo de cada arquivo, posto pelo make_web.py. Página, dados e desenhos sempre da mesma versão */
const BASE=OFF?"#/wiki/":RAIZ+"wiki/",SITE=OFF?"https://arturoandreatta.github.io/superamigos/":RAIZ;
const rel=c=>!OFF&&RAIZ!=="/"&&c.startsWith(RAIZ)?"/"+c.slice(RAIZ.length):c;
const onde=()=>{if(!OFF)return[rel(location.pathname),location.search];const h=location.hash.startsWith("#/wiki")?location.hash.slice(1):"/wiki/",k=h.indexOf("?");return k<0?[h,""]:[h.slice(0,k),h.slice(k)]};
const doSite=s=>String(s||"").replace(/href="#/g,'href="'+SITE+"#");
let D=null,X=null,W=null,IX=new Map(),BX=new Map();

/* ---------------------------------------------------------------- nomes, ícones e links */
const CATN={tool:"Ferramenta ou arma",arm:"Armadura",food:"Comida",item:"Item",block:"Bloco"};
const CATP={tool:"Ferramentas e armas",arm:"Armaduras",food:"Comida",item:"Itens",block:"Blocos"};
const DIMN={overworld:"Mundo normal",nether:"Nether",end:"End",abismo:"Abismo"};
const CATC={monster:"Monstro",creature:"Animal",water_creature:"Aquático",water_ambient:"Peixe",underground_water_creature:"Aquático de caverna",ambient:"Ambiente",axolotls:"Aquático de caverna",misc:"Outro"};
const MODN={minecraft:"Minecraft"};
const modDe=ns=>MODN[ns]||(X&&X.mods[ns])||ns;
const nomeItem=id=>{if(id.startsWith("#"))return nomeTag(id);return D.names[id]||(D.items[id]&&D.items[id][0])||(X.itensExtra[id]&&X.itensExtra[id][0])||bonito(id)};
const enItem=id=>(D.en&&D.en[id])||(X.itensExtra[id]&&X.itensExtra[id][1])||"";
const bonito=id=>{const p=id.split(":").pop().split("/").pop().replace(/_/g," ");return p.charAt(0).toUpperCase()+p.slice(1)};
const nomeTag=t=>{t=t.slice(1);if(GRUPO[t])return GRUPO[t];if(X.tags&&X.tags[t])return X.tags[t].n;const l=(D.tags[t]||[]).map(nomeItem);return!l.length?bonito(t):l.length===1?l[0]:l.length<4?l.slice(0,-1).join(", ")+" ou "+l[l.length-1]:l[0]+" ou parecido"};
/* data-i diz de quem é o ícone: o ligaTudo põe link em todo ícone que não estiver dentro de um.
   Item: atlas do Manual (48 colunas) ou o da wiki (32 colunas). Criatura: retrato 3D, ovo de spawn ou a letra. "c:ns:id" é criatura */
const ic=(id,z=32)=>{if(id&&id.startsWith("c:"))return icC(id.slice(2),z);if(id&&id.startsWith("#")){const l=listaTag(id);id=l[0]||id}
 const i=D.icons[id];if(i!==undefined)return`<i class="ic" data-i="${esc(id)}" style="--z:${z}px;--x:${i%D.cols};--y:${Math.floor(i/D.cols)}" aria-hidden="true"></i>`;
 const k=IX.get(id);return k===undefined?`<i class="ic none" data-i="${esc(id||"")}" style="--z:${z}px" aria-hidden="true"></i>`:`<i class="ic extra" data-i="${esc(id)}" style="--z:${z}px;--x:${k%32};--y:${Math.floor(k/32)}" aria-hidden="true"></i>`};
const icC=(id,z=32)=>{const b=BX.get(id);if(b!==undefined)return`<i class="ic bicho" data-i="c:${esc(id)}" style="--z:${z}px;--x:${b%20};--y:${Math.floor(b/20)}" aria-hidden="true"></i>`;
 const k=X.ovos.indexOf(id);if(k<0){const n=nomeC(id);return`<i class="ic letra" data-i="c:${esc(id)}" style="--z:${z}px;--h:${[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%360}" aria-hidden="true">${esc(n.charAt(0))}</i>`}return`<i class="ic ovo" data-i="c:${esc(id)}" style="--z:${z}px;--x:${k%24};--y:${Math.floor(k/24)}" aria-hidden="true"></i>`};
/* retrato grande (512 px), pra onde o bicho aparece com mais de 100 px. Sem arquivo, cai no desenho pequeno */
const foto=(id,z)=>{const u=OFF?(WIKI_OFF.r||{})[id]:BX.has(id)&&BASE+"bichos/"+id.replace(":","__")+".webp"+V("bichos");return u?`<img class="foto" src="${u}" style="--z:${z}px" width="${z}" height="${z}" alt="" decoding="async">`:icC(id,z)};
const listaTag=t=>D.tags[t.slice(1)]||(X.tags[t.slice(1)]||{}).l||[];
const nomeC=id=>NOMES[id]||(X.criaturas[id]&&X.criaturas[id].n)||bonito(id);
const nomeE=id=>NOMES_E[id]||(X.estruturas[id]&&X.estruturas[id].n)||bonito(id);
const nomeB=id=>(X.biomas[id]&&X.biomas[id].n)||bonito(id);
const nomeN=id=>(X.encantos[id]&&X.encantos[id].n)||bonito(id);
const caminho=id=>id.replace(":","/");
const url={grupo:t=>BASE+"grupo/"+caminho(t.replace(/^#/,"")),item:id=>BASE+"item/"+caminho(id),criatura:id=>BASE+"criatura/"+caminho(id),estrutura:id=>BASE+"estrutura/"+caminho(id),bioma:id=>BASE+"bioma/"+caminho(id),
 encanto:id=>BASE+"encantamento/"+caminho(id),mecanica:id=>urlMora(id)||BASE+"mecanica/"+id,mod:ns=>BASE+"mod/"+ns,cat:c=>c==="comparador"?BASE+"armaduras":c==="qualidades"?BASE+"qualidades":BASE+"categoria/"+c};
const temItem=id=>!!(D.items[id]||D.names[id]||X.itensExtra[id]);

/* chip: link com ícone, pra qualquer tipo de página */
function chip(tipo,id,rot){
 if(tipo==="item"){if(id.startsWith("#")){const l=D.tags[id.slice(1)]||(X.tags[id.slice(1)]||{}).l;if(l&&l.length===1)id=l[0];else return l&&l.length?`<a class="chip tag" href="${url.grupo(id)}" title="${esc(l.map(nomeItem).join(", "))}">${ic(id,22)}${esc(rot||nomeTag(id))}</a>`:`<span class="chip tag">${ic(id,22)}${esc(rot||nomeTag(id))}</span>`}return`<a class="chip" href="${url.item(id)}" data-dica="${esc(id)}">${ic(id,22)}${esc(rot||nomeItem(id))}</a>`}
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
/* mecânica que mora na página de outra coisa (MORA, no textos.js; as das classes e a da loja são automáticas): devolve [tipo,id] */
const moraEm=id=>{const c=Object.keys(CLASSE).find(c=>CLASSE[c][0]===id&&id!=="classes-0");return c?["classe",c]:id===LOJA?["pagina","loja"]:MORA[id]&&MEC[id]?ref(MORA[id]):null};
const urlMora=id=>{const d=moraEm(id);return d?(HREF[d[0]]||url[d[0]])(d[1]):""};
/* o texto das mecânicas que moram nesta página */
const secMora=(tipo,id,titulo)=>Object.keys(MORA).filter(m=>MEC[m]&&ref(MORA[m]).join()===tipo+","+id).map(k=>{const m=MEC[k];return secao(titulo,`<p>${texto(m.x)}</p>${m.como?`<div class="caixa como">${sv("como")}<div><b>Como faz</b><p>${texto(m.como)}</p></div></div>`:""}${m.aviso?`<div class="caixa cuida">${sv("cuida")}<div><b>Cuidado</b><p>${texto(m.aviso)}</p></div></div>`:""}`)}).join("");
const texto=t=>String(t).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(x,id,l)=>{const[tp,i]=ref(id);return chip(tp,i,l)});
const puro=t=>String(t).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(x,id,l)=>{if(l)return l;const[tp,i]=ref(id);return tp==="item"?nomeItem(i):tp==="criatura"?nomeC(i):tp==="mecanica"?(MEC[i]||{}).t||i:bonito(i)}).replace(/<[^>]+>/g,"");
const SV={para:'<path d="M9 5.5v13M15 5.5v13"/>',toca:'<path d="M8 5l11 7-11 7z"/>',menos:'<path d="M5 12h14"/>',amplia:'<path d="M14 4h6v6M20 4l-6.5 6.5M10 20H4v-6M4 20l6.5-6.5"/>',balanca:'<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.5 6a2.8 2.8 0 0 0 5 0zM19 7l-2.5 6a2.8 2.8 0 0 0 5 0z"/>',mais:'<path d="M12 5v14M5 12h14"/>',certo:'<path d="M5 12.5l4.5 4.5L19 7"/>',xis:'<path d="M7 7l10 10M17 7L7 17"/>',lupa:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',seta:'<path d="M5 12h14M13 6l6 6-6 6"/>',sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',lua:'<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',casa:'<path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/>',folha:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',como:'<path d="M6 3.5l12 8.2-5.4 1.1 3 5.7-2.6 1.4-3-5.8-4 3.8z"/>',cuida:'<path d="M12 4L2.8 19.5h18.4z"/><path d="M12 10v4.4M12 17v.1"/>',dado:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',baixo:'<path d="M6 9l6 6 6-6"/>',fora:'<path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"/>'};
const sv=n=>`<svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV[n]}</svg>`;
const guarda={le:(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}},poe:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const NOMES_EN=guarda.le("nomes","pt")==="en",PT_DE={},PT_JOGO={};  /* botão PT/EN: ver nomesDoPack */

/* ---------------------------------------------------------------- índices montados uma vez */
let MEC={},CATS={},IDX=[],REV=null;
/* ícone da mecânica: o escolhido à mão (ICM), ou o primeiro item citado no texto */
const icMec=(id,t)=>ICM[id]||((t[1]+t[2]+t[3]).match(/\[\[((?!(?:c|e|b|n|m|cat):)[^\]|]+:[^\]|]+)/)||[])[1];
function montaMecanicas(){
 for(const c of CH)c[7].forEach((t,i)=>{if(!t)return;const id=c[0]+"-"+i;MEC[id]={id,cap:c[0],capN:c[3],capT:c[4],ic:icMec(id,t)||c[1],cor:c[2],t:t[0].replace(/^\d+\. /,""),x:doSite(t[1]),como:doSite(t[2]),aviso:doSite(t[3])}})}
function montaCategorias(){
 const it=c=>Object.keys(D.items).filter(i=>D.items[i][1]===c);
 CATS={
  itens:{t:"Todos os itens do pack",ic:"minecraft:chest",d:"Itens e blocos que os mods trazem. Item do Minecraft normal tem página quando aparece em alguma receita ou saque.",l:()=>Object.keys(D.items).map(i=>["item",i])},
  tool:{t:"Armas e ferramentas",ic:"minecraft:diamond_sword",l:()=>it("tool").map(i=>["item",i])},
  comparador:{t:"Comparador de armaduras",ic:"armory_rpgs:destroyer_armor_chest",l:()=>[]},
  qualidades:{t:"Qualidades dos itens",ic:"minecraft:anvil",l:()=>[]},
  arm:{t:"Armaduras",ic:"minecraft:iron_chestplate",d:"Cada peça que os mods trazem. Pra ver conjuntos lado a lado, abra o comparador.",l:()=>it("arm").map(i=>["item",i])},
  food:{t:"Comida",ic:"farmersdelight:beef_stew",l:()=>it("food").map(i=>["item",i])},
  item:{t:"Itens",ic:"explorerscompass:explorerscompass",l:()=>it("item").map(i=>["item",i])},
  block:{t:"Blocos",ic:"farmersdelight:cooking_pot",l:()=>it("block").map(i=>["item",i])},
  criaturas:{t:"Criaturas",ic:"alexsmobs:animal_dictionary",d:"Todo bicho e monstro do pack, com o que deixa ao morrer e onde nasce.",l:()=>CRIS().map(i=>["criatura",i])},
  chefes:{t:"Chefes",ic:"adventurez:blackstone_golem_heart",d:"Os chefes e os mini-chefes. Os mais fortes só vêm se alguém chamar.",l:()=>CHEFES.filter(c=>X.criaturas[c[0]]).map(c=>["criatura",c[0]])},
  estruturas:{t:"Estruturas",ic:"minecraft:chest",d:"Tudo que aparece no mundo: vilas, castelos, masmorras e ruínas, com o saque dos baús. O nome em inglês é o mesmo que a bússola do explorador mostra.",l:()=>Object.keys(X.estruturas).map(i=>["estrutura",i])},
  classes:{t:"Classes",ic:"wizards:spell_book/fire",l:()=>[]},
  armasarv:{t:"Árvore das armas",ic:"minecraft:diamond_sword",l:()=>[]},
  ferramentasarv:{t:"Árvore das ferramentas",ic:"minecraft:diamond_pickaxe",l:()=>[]},
  efeitos:{t:"Efeitos",ic:"minecraft:potion",l:()=>[]},
  pocoes:{t:"Poções",ic:"minecraft:brewing_stand",l:()=>[]},
  villagers:{t:"Villagers",ic:"minecraft:emerald",l:()=>[]},
  biomas:{t:"Biomas",ic:"minecraft:grass_block",d:"Os biomas do pack, com as criaturas e as estruturas de cada um.",l:()=>Object.keys(X.biomas).map(i=>["bioma",i])},
  encantos:{t:"Encantamentos",ic:"minecraft:enchanted_book",d:"Todos os encantamentos, com o que fazem e onde podem ir.",l:()=>Object.keys(X.encantos).map(i=>["encanto",i])},
  mecanicas:{t:"Mecânicas",ic:"minecraft:writable_book",d:"Tudo que funciona diferente do Minecraft normal, por assunto, com o texto completo.",l:()=>Object.keys(MEC).map(i=>["mecanica",i])},
  mods:{t:"Mods",ic:"minecraft:command_block",d:"Os mods que trazem coisa nova pro jogo, com tudo que cada um adiciona.",l:()=>listaMods().map(ns=>["mod",ns])},
  proprios:{t:"Feitos pro pack",ic:"minecraft:name_tag",d:"Mods escritos só pra este pack.",l:()=>[]}};
 for(const c of CH)CATS["cap-"+c[0]]={t:c[4],ic:c[1],d:puro(c[5]),l:()=>c[7].map((t,i)=>t&&["mecanica",c[0]+"-"+i]).filter(Boolean)}}
const CRIS=()=>Object.keys(X.criaturas).filter(i=>!SEM_PAGINA.includes(i));
function listaMods(){const s=new Set([...Object.keys(D.items).map(i=>i.split(":")[0]),...CRIS().map(i=>i.split(":")[0]),...Object.keys(X.estruturas).map(i=>i.split(":")[0]),...Object.keys(X.biomas).map(i=>i.split(":")[0]),...Object.keys(X.encantos).map(i=>i.split(":")[0])]);return[...s].filter(ns=>ns!=="minecraft").sort((a,b)=>modDe(a).localeCompare(modDe(b)))}
/* reverso: item -> quem deixa, em que baú está, em que receita entra */
function reverso(){if(REV)return REV;REV={cai:{},bau:{},posto:{},outros:{},solta:{},quebra:{},usa:{},enc:{},mec:{},vende:{},compra:{},conj:{},come:{}};
 for(const[c,b]of Object.entries(W.bi))if(X.criaturas[c]&&!SEM_PAGINA.includes(c))for(const i of b.co||[])(REV.come[i]||=[]).push(c);
 for(const[c,v]of Object.entries(X.criaturas)){if(SEM_PAGINA.includes(c))continue;for(const d of (v.dr||[]).flatMap(abreGrupo))(REV.cai[d[0]]||=[]).push([c,d])}
 const tabEst={};for(const[s,v]of Object.entries(X.estruturas))for(const l of v.l)(tabEst[l]||=[]).push(s);
 for(const[l,its]of Object.entries(X.baus))for(const d of its.flatMap(abreGrupo))for(const s of tabEst[l]||[])(REV.bau[d[0]]||=[]).push([s,l,d]);
 for(const[s,v]of Object.entries(X.estruturas))for(const i of v.i||[])(REV.posto[i]||=[]).push(s);
 for(const o of X.outros)for(const d of o[4].flatMap(abreGrupo))(REV.outros[d[0]]||=[]).push([o,d]);
 for(const[c,l]of Object.entries(X.solta))for(const[i,t]of l)(REV.solta[i]||=[]).push([c,t]);
 for(const[b,l]of Object.entries(X.quebra))for(const d of l)(REV.quebra[d[0]]||=[]).push([b,d]);
 for(const[n,v]of Object.entries(X.encantos))for(const i of v.it)(REV.enc[i]||=[]).push(n);
 for(const m of Object.values(MEC))for(const x of(m.x+m.como+m.aviso).matchAll(/\[\[([^\]|:]+:[^\]|]+)/g))(REV.mec[x[1]]||=new Set()).add(m.id);
 const ent=(x,f)=>{if(typeof x==="string"){if(x.startsWith("#"))listaTag(x).forEach(f);else f(x)}else if(x&&x.any)x.any.forEach(y=>ent(y,f))};
 D.recipes.forEach((r,k)=>{const vez={};for(const e of entradas(r)){const viu=new Set();ent(e,i=>{if(!viu.has(i)){viu.add(i);vez[i]=(vez[i]||0)+1}})}
  for(const i in vez){const m=REV.usa[i]||=new Map(),a=m.get(r.o[0]);if(!a)m.set(r.o[0],{r,n:vez[i]})}});
 for(const t of W.tr){(REV.vende[t[3][0]]||=[]).push(t);for(const w of t[2])if(!/^minecraft:emerald(_block)?$/.test(w[0]))(REV.compra[w[0]]||=[]).push(t)}
 for(const t of TROCAS_X){(REV.vende[t[3][0]]||=[]).push(t);if(t[0]===CO&&t[3][0]==="navios:dobrao"&&t[2][0][0]!=="minecraft:emerald")(REV.compra[t[2][0][0]]||=[]).push(t)}
 for(const[k,v]of Object.entries(W.cj))for(const i of v)if(i)REV.conj[i]=k;
 return REV}

const entradas=r=>[...(r.g||[]).flat(),...(r.i||[]),r.c,r.tool].filter(x=>x!=null);

/* ---------------------------------------------------------------- busca */
/* o índice da busca só é montado depois da primeira página, ou na hora se a pessoa buscar antes */
const indice=()=>{if(!IDX.length)montaIndice();return IDX};
function montaIndice(){
 const add=(t,id,n,e,extra,peso)=>IDX.push({t,id,n,e:e||"",a:norm(n),b:norm(e||""),x:norm((extra||"")+" "+(PT_DE[n]||"")),p:peso});
 const vistos=new Set();
 for(const[id,v]of Object.entries(D.items)){add("item",id,v[0],D.en[id],id.split(":")[1].replace(/_/g," ")+" "+modDe(id.split(":")[0]),3);vistos.add(id)}
 for(const id of new Set([...Object.keys(D.names),...Object.keys(X.itensExtra)]))if(!vistos.has(id))add("item",id,nomeItem(id),enItem(id),id.split(":")[1].replace(/_/g," "),1);
 for(const id of CRIS()){const c=X.criaturas[id];add("criatura",id,nomeC(id),c.e,(c.n!==nomeC(id)?c.n:"")+" "+id.split(":")[1].replace(/_/g," ")+" "+modDe(id.split(":")[0])+(CHEFES.some(x=>x[0]===id)?" chefe boss":"")+(altarDe(id)?" altar santuario como montar estrutura":""),CHEFES.some(x=>x[0]===id)?5:4)}
 for(const[id,v]of Object.entries(X.estruturas))add("estrutura",id,nomeE(id),v.e,modDe(id.split(":")[0]),2);
 for(const[id,v]of Object.entries(X.biomas))add("bioma",id,v.n,v.e,"bioma "+DIMN[v.d],2);
 for(const[id,v]of Object.entries(X.encantos))add("encanto",id,v.n,v.e,"encantamento "+v.x,3);
 for(const m of Object.values(MEC))if(!moraEm(m.id))add("mecanica",m.id,m.t,"",m.capN+" "+puro(m.x+" "+m.como+" "+m.aviso),4);
 for(const[k,c]of Object.entries(CATS))add("cat",k,c.t,"",k==="villagers"?"aldeao aldeoes villager profissao troca trocas":k==="classes"?"classe habilidade habilidades livro":k==="ferramentasarv"?"arvore habilidade minerador lenhador escavador fazendeiro reparador alquimista pocao pocoes suporte frasqueira picareta machado pa enxada bigorna martelo consertar conserto "+(D.skills.tools||[]).flatMap(t=>Object.values(t.nos).map(n=>n.n)).join(" "):k==="comparador"?"comparar armadura conjunto set":k==="qualidades"?"qualidade raridade tier tiered reforja reforge comum incomum raro epico legendario unico common uncommon rare epic legendary unique":"categoria lista",["comparador","qualidades","villagers","classes"].includes(k)?4.5:3);
 for(const c of Object.keys(CLASSE))add("classe",c,SKN[c],"","classe class livro feiticos habilidade habilidades skill "+c+" "+CLASSE[c][2]+" "+habs(c).map(h=>h.n+" "+h.e).join(" "),4.5);
 for(const c of Object.keys(CLASSE))for(const h of habs(c))add("habilidade",c+"#"+h.i.split(":")[1],h.n,h.e,"habilidade feitico skill "+SKN[c],3);
 for(const n of Object.keys(TRAB))add("villager",slug(n),n,"","villager aldeao profissao troca trocas vende compra "+(TRAB[n][0]?nomeItem(TRAB[n][0]):""),3.5);
 for(const[id,e]of efeitosU())add("efeito",id,e[0],e[1],"efeito "+e[2],2.5);
 for(const p of pocoes())add("pocao",p.n,p.n,"","pocao potion "+p.f.map(f=>nomeItem(f[0])).join(" "),2.5);
 for(const[k,p]of Object.entries(AJUDA_P))add("pagina",k,p[0],"",p[3],5);
 for(const[c,t]of COMANDOS)add("pagina","comandos#"+c,c.replace(/ <.*/,""),"",t+" comando",3);
 for(const ns of listaMods())add("mod",ns,modDe(ns),ns,"mod",2);
 juntaRepetidos()}
/* um assunto, um resultado: o que leva pra mesma página ou é a mesma coisa com outra etiqueta entra no resultado principal,
   e as palavras dele continuam achando. Coisa diferente com nome igual fica, e o subDe diz de que mod é */
const semO=a=>a.replace(/^(o|a|os|as|the) /,"");
function juntaRepetidos(){
 const por=new Map(IDX.map(o=>[o.t+":"+o.id,o])),nome=new Map(),fora=new Set();
 for(const o of IDX){const k=semO(o.a);nome.has(k)?nome.get(k).push(o):nome.set(k,[o])}
 const engole=(fica,sai)=>{if(!fica||fica===sai||fora.has(sai)||fora.has(fica))return;fica.x+=" "+sai.a+" "+sai.b+" "+sai.x;fora.add(sai)};
 for(const m of Object.values(MEC)){const d=moraEm(m.id);if(d){const o=por.get(d.join(":"));if(o){(o.al||=[]).push(semO(norm(m.t)));o.x+=" "+norm(m.t+" "+puro(m.x+" "+m.como+" "+m.aviso))}}}
 for(const l of nome.values()){if(l.length<2)continue;
  const de=t=>l.filter(o=>o.t===t),jogo=o=>o.id.startsWith("minecraft:");
  const ef=de("efeito").sort((a,b)=>jogo(b)-jogo(a));for(const e of ef.slice(1))engole(ef[0],e);
  if(ef[0]&&!jogo(ef[0]))engole(de("habilidade")[0]||de("encanto")[0],ef[0]);
  for(const i of de("item")){if(i.id.startsWith("naturalist:"))engole(de("criatura")[0]||de("item").find(o=>!o.id.startsWith("naturalist:")),i);if(i.id.startsWith("graveyard:tg_"))engole(por.get("item:minecraft:"+i.id.slice(13)),i)}
  for(const m of de("mod"))engole(l.find(o=>o.t!=="mod"&&!fora.has(o)),m)}
 IDX=IDX.filter(o=>!fora.has(o))}
/* distância de edição com teto: só precisa saber se é <= max */
function perto(a,b,max){if(Math.abs(a.length-b.length)>max)return false;let ant2=null,ant=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const cur=[i];let menor=i;
  for(let j=1;j<=b.length;j++){let v=Math.min(ant[j]+1,cur[j-1]+1,ant[j-1]+(a[i-1]===b[j-1]?0:1));if(ant2&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,ant2[j-2]+1);cur.push(v);if(v<menor)menor=v}
  if(menor>max)return false;ant2=ant;ant=cur}
 return ant[b.length]<=max}
const palavras=s=>s.split(/[^a-z0-9]+/).filter(Boolean);
function busca(q,lim=12){
 q=norm(q).trim();if(!q)return[];const ts=palavras(q);if(!ts.length)return[];const out=[];
 for(const o of indice()){
  o.w||(o.w=[palavras(o.a),palavras(o.b),palavras(o.x)]);let tot=0,ok=true;
  for(const t of ts){let m=0;
   for(const[k,ws]of o.w.entries()){const f=k===2?.35:k===1?.85:1;
    for(const w of ws){let s=0;if(w===t)s=3;else if(w.startsWith(t))s=2.3;else if(t.length>=3&&w.includes(t))s=1.2;else if(t.length>=4){const max=t.length>=8?2:1;if(perto(t,w.slice(0,t.length+1),max)||perto(t,w,max))s=.9}if(s*f>m)m=s*f}}
   if(!m){ok=false;break}tot+=m}
  if(!ok)continue;
  const ns=[o.a,o.b,semO(o.a),...(o.al||[])];if(ns.includes(q))tot+=6;else if(ns.some(n=>n.startsWith(q)))tot+=3;
  out.push([o,tot+o.p*.35-o.a.length*.004])}
 return out.sort((a,b)=>b[1]-a[1]).slice(0,lim).map(x=>x[0])}
const TIPO={item:"Item",criatura:"Criatura",estrutura:"Estrutura",bioma:"Bioma",encanto:"Encantamento",mecanica:"Mecânica",cat:"Categoria",mod:"Mod",classe:"Classe",habilidade:"Habilidade",villager:"Villager",efeito:"Efeito",pocao:"Poção",pagina:"Ajuda"};
const HREF={classe:i=>urlClasse(i),habilidade:i=>urlClasse(i),villager:i=>BASE+"villager/"+i,efeito:i=>url.cat("efeitos")+"?q="+encodeURIComponent(CL.efeitos[i][0]),pocao:i=>url.cat("pocoes")+"?q="+encodeURIComponent(curtaP(i)),pagina:i=>BASE+i.split("#")[0]};
/* ícone e linha de baixo dos resultados das páginas do ajuda.js */
const ICA={classe:i=>CL.classes[i].l,habilidade:i=>"skill:"+i.split("#")[1],villager:i=>icVila(Object.keys(TRAB).find(n=>slug(n)===i)),efeito:()=>"minecraft:potion",pocao:()=>"minecraft:potion",pagina:i=>AJUDA_P[i.split("#")[0]][2]};
const SUBA={classe:i=>"Classe · "+CLASSE[i][2],habilidade:i=>"Habilidade · "+SKN[i.split("#")[0]],efeito:i=>"Efeito · "+ondeEf(i),pagina:i=>i.includes("#")?"Comando do chat":"Ajuda"};
const hrefDe=o=>HREF[o.t]?HREF[o.t](o.id):o.t==="cat"?url.cat(o.id):o.t==="mod"?url.mod(o.id):url[o.t](o.id);
const icMod=ns=>{const c=ICMOD[ns];if(c)return c;const i=Object.keys(D.items).find(i=>i.startsWith(ns+":")&&D.icons[i]!==undefined);if(i)return i;const b=CRIS().find(i=>i.startsWith(ns+":"));return b?"c:"+b:null};
const icDe=(o,z)=>ICA[o.t]?ic(ICA[o.t](o.id),z):o.t==="item"?ic(o.id,z):o.t==="criatura"?icC(o.id,z):o.t==="encanto"?ic("minecraft:enchanted_book",z):o.t==="mecanica"?ic(MEC[o.id].ic,z):o.t==="cat"?ic(CATS[o.id].ic,z):o.t==="estrutura"?`<i class="ic sim" style="--z:${z}px">${sv("casa")}</i>`:o.t==="bioma"?`<i class="ic sim" style="--z:${z}px">${sv("folha")}</i>`:o.t==="mod"&&icMod(o.id)?ic(icMod(o.id),z):`<i class="ic sim" style="--z:${z}px">${sv(o.t==="mod"&&Object.keys(X.estruturas).some(e=>e.startsWith(o.id+":"))?"casa":"dado")}</i>`;
const subDe=o=>SUBA[o.t]?SUBA[o.t](o.id):o.t==="item"?(CATN[catDe(o.id)]||"Item")+" · "+modDe(o.id.split(":")[0]):o.t==="criatura"?(CHEFES.some(c=>c[0]===o.id)?"Chefe":"Criatura")+" · "+modDe(o.id.split(":")[0]):o.t==="mecanica"?"Mecânica · "+MEC[o.id].capN:o.t==="estrutura"?"Estrutura · "+X.estruturas[o.id].d.map(d=>DIMN[d]).join(", ")+" · "+modDe(o.id.split(":")[0]):o.t==="bioma"?"Bioma · "+DIMN[X.biomas[o.id].d]+" · "+modDe(o.id.split(":")[0]):o.id==="comparador"||o.id==="qualidades"?"Ferramenta da wiki":TIPO[o.t];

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
const ST={mao:["Na mão",null],comer:["Comendo",null],machado:["Com o machado",null],enxada:["Com a enxada",null],pa:["Com a pá",null],tempo:["Com o tempo","minecraft:clock"],agua:["Na água","minecraft:water_bucket"],capsideo:["Capsídeo","alexsmobs:capsid"],placa:["Placa de teleporte","waystones:warp_plate"],craft:["Bancada de trabalho","minecraft:crafting_table"],shapeless:["Bancada de trabalho, sem forma","minecraft:crafting_table"],smelting:["Fornalha","minecraft:furnace"],blasting:["Alto-forno","minecraft:blast_furnace"],smoking:["Defumador","minecraft:smoker"],campfire_cooking:["Fogueira","minecraft:campfire"],smithing:["Bancada de ferraria","minecraft:smithing_table"],stonecutting:["Cortador de pedra","minecraft:stonecutter"],cooking:["Panela","farmersdelight:cooking_pot"],cutting:["Tábua de corte","farmersdelight:cutting_board"],brewing:["Suporte de poções","minecraft:brewing_stand"],carving:["Ossuário","graveyard:ossuary"],runes:["Altar de runas","runes:crafting_altar"]};
const variantes=x=>{if(x==null)return[];if(typeof x==="object"&&x.any)return x.any.flatMap(variantes);if(typeof x==="string"&&x.startsWith("#")){const l=listaTag(x);return l.length?l:[x]}return[x]};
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
 else if(r.t==="cutting"||r.tool||r.fer)h+=`<div class="fila">${r.i.map(x=>slot(x)).join("")}${nota("com")}${slot(r.tool||r.fer)}</div>`;
 else h+=`<div class="fila">${(r.i||[]).map(x=>slot(x)).join("")}</div>`;
 h+=`<span class="vai">${sv("seta")}</span>${slot(r.o[0],true,r.o[1])}`;
 if((r.x||[]).length)h+=`<div class="col">${nota("e também")}<div class="fila">${r.x.map(x=>slot(x[0],false,x[1])).join("")}</div></div>`;
 h+="</div>";const ps=r.dica?[r.dica]:[];
 const sorte=[[r.o[0],r.o[1],r.p],...(r.x||[])].filter(x=>x[2]);if(sorte.length)ps.push(sorte.map(x=>`${esc(nomeItem(x[0]))}: ${x[2]}% de chance`).join(". ")+".");
 const qq=[...new Set([...(r.g||[]).flat(),...(r.i||[]),r.c,r.tool].filter(x=>x!=null).map(x=>JSON.stringify(x)))].map(p=>[...new Set(variantes(JSON.parse(p)).map(nomeItem))]).filter(v=>v.length>1);
 for(const v of qq)ps.push(`<b>Serve qualquer um:</b> ${esc(v.slice(0,6).join(", "))}${v.length>6?` e mais ${v.length-6}`:""}.`);
 if(r.t==="shapeless")ps.push("Os itens podem ir em qualquer lugar da grade.");if(["smelting","blasting","smoking"].includes(r.t))ps.push("Qualquer combustível embaixo.");if(r.t==="brewing")ps.push("Pó de blaze como combustível.");if(r.t==="cooking")ps.push("A panela precisa de fogo embaixo.");if(r.t==="carving")ps.push("Clique direito no ossuário com o bloco de osso na mão.");if(r.t==="runes")ps.push("Pedregulho no primeiro espaço, material no segundo.");
 return h+materiais(r)+ps.map(p=>`<p class="nota-r">${p}</p>`).join("")}
/* lista do que gasta, com nome e quantidade: "4 Pepita de ferro" */
function materiais(r){const m=new Map();for(const x of[...(r.g||[]).flat(),...(r.i||[])].filter(x=>x!=null)){const k=JSON.stringify(x);m.set(k,(m.get(k)||0)+1)}
 return`<ul class="mat">${[...m].map(([k,n])=>{const x=JSON.parse(k),v=variantes(x),id=v[0];const nome=v.length>1?(typeof x==="string"?nomeTag(x):nomeItem(id)+" ou parecido"):nomeItem(id);return`<li><b>${n}</b><a href="${url.item(id)}">${ic(id,22)}${esc(nome)}</a></li>`}).join("")}</ul>`}
/* a mesma conta numa linha só, sem links: "5 Lingote de Ferro + 1 Couro" */
const gasta=r=>{const m=new Map();for(const x of[...(r.g||[]).flat(),...(r.i||[])].filter(x=>x!=null)){const v=variantes(x),k=v.length>1&&typeof x==="string"?nomeTag(x):nomeItem(v[0]);m.set(k,(m.get(k)||0)+1)}return[...m].map(([k,n])=>n+" "+k).join(" + ")};
const RID={};const receitasDe=id=>RID[id]||(RID[id]=D.recipes.filter(r=>r.o[0]===id));
function receitas(id){const rs=receitasDe(id);if(!rs.length)return"";
 const nomes=rs.map(r=>(ST[r.t]||["Receita"])[0]),rot=nomes.map((n,k)=>nomes.filter(x=>x===n).length<2?n:rs[k].t==="brewing"&&rs.every(r=>r.t!=="brewing"||r.i[1]!==rs[k].i[1]||r===rs[k])?nomeItem(variantes(rs[k].i[1])[0]):n+" "+(nomes.slice(0,k+1).filter(x=>x===n).length));
 return`<div class="receitas" data-receitas>${rs.length>1?`<div class="abas" role="tablist">${rot.map((n,k)=>`<button type="button" role="tab" aria-selected="${!k}" data-aba="${k}">${esc(n)}</button>`).join("")}</div>`:""}${rs.map((r,k)=>`<div class="receita" role="tabpanel"${k?" hidden":""}>${receita(r)}</div>`).join("")}</div>`}

/* ---------------------------------------------------------------- pedaços de página */
const secao=(t,h,id)=>h?`<section class="sec"${id?` id="${id}"`:""}><h2>${t}</h2>${h}</section>`:"";
/* linha de saque que sorteia um grupo ("Arma única") aberta item por item, todos com a mesma chance */
const abreGrupo=d=>{if(!d[0].startsWith("#"))return[d];const l=listaTag(d[0]);return l.map(i=>[i,d[1],d[2],d[3]/l.length,d[4],d[5]])};
const linkSaque=(i,z)=>i.startsWith("#")?`<a href="${url.grupo(i)}">${ic(i,z)}${esc(nomeTag(i))}</a>`:`<a href="${url.item(i)}">${ic(i,z)}${esc(nomeItem(i))}</a>`;
/* o conteúdo do grupo só é desenhado quando a pessoa abre: repetido em cada baú, a página passava de 500 KB */
document.addEventListener("toggle",e=>{const g=e.target.open&&e.target.matches("details.sorteio")&&e.target.querySelector("[data-grupo]:empty");if(g)g.innerHTML=listaTag(g.dataset.grupo).map(i=>chip("item",i)).join("")},true);
const pct=c=>c<0?"varia":c>=.995?"sempre":c>=.1?Math.round(c*100)+"%":c>=.001?(Math.round(c*1000)/10).toLocaleString("pt-BR")+"%":"menos de 0,1%";
const qtd=(a,b)=>a===b?`${a}`:`${a} a ${b}`;
function infobox(titulo,img,linhas,extra=""){return`<aside class="info"><h2>${esc(titulo)}</h2>${img?`<div class="quadro">${img}</div>`:""}<dl>${linhas.filter(l=>l&&l[1]!==undefined&&l[1]!==""&&l[1]!==null).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>${extra}</aside>`}
function grade(lista,lim=36,cl="grade"){if(!lista.length)return"";const id="g"+Math.random().toString(36).slice(2,8),mais=lista.length-lim;
 return`<div class="${cl}">${lista.slice(0,lim).join("")}</div>${mais>0?`<div class="resto" id="${id}" hidden><div class="${cl}">${lista.slice(lim).join("")}</div></div><button type="button" class="mais" data-abre="${id}">Mostrar mais ${mais} ${sv("baixo")}</button>`:""}`}
/* grupo de itens que valem a mesma coisa numa receita, ou que o baú sorteia ("Arma única") */
function pGrupo(t){const l=listaTag("#"+t).filter(temItem),n=nomeTag("#"+t);if(!l.length)return pNada();
 return cabeca(n,"",[[url.cat("itens"),"Itens"],[null,n]],ic(l[0],56))+`<p class="lead">${l.length>1?`São ${l.length} itens. Onde a wiki fala deste grupo, vale qualquer um deles.`:"Só um item entra neste grupo."}</p><div class="usos">${l.map(i=>`<a class="uso" href="${url.item(i)}" data-dica="${esc(i)}">${ic(i,34)}<span><b>${esc(nomeItem(i))}</b><small>${esc(modDe(i.split(":")[0]))}</small></span></a>`).join("")}</div>`}
const migalha=l=>`<nav class="migalha" aria-label="Você está em"><a href="${BASE}">Wiki</a>${l.map(([h,t])=>` <span aria-hidden="true">/</span> ${h?`<a href="${h}">${esc(t)}</a>`:`<span>${esc(t)}</span>`}`).join("")}</nav>`;
const cabeca=(t,en,mig,ico="")=>{const pt=PT_DE[t],sub=pt||en;return`${migalha(mig)}<header class="titulo${ico?" com-ic":""}">${ico?`<span class="ic-topo" aria-hidden="true">${ico}</span>`:""}<h1${pt?' lang="en"':""}>${esc(t)}</h1>${sub&&norm(sub)!==norm(t)?`<p class="en"${pt?"":' lang="en"'}>${esc(sub)}</p>`:""}</header>`};
const rodapeCats=l=>`<footer class="cats"><span>Categorias:</span> ${l.filter(Boolean).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join("")}</footer>`;
function tabelaSaque(lista,tipo){if(!lista||!lista.length)return"";
 return`<table class="saque"><thead><tr><th>Item</th><th>Quantidade</th><th>Chance</th></tr></thead><tbody>${lista.map(d=>`<tr><td>${listaTag(d[0]).length>1&&d[0].startsWith("#")?`<details class="sorteio"><summary>${ic(d[0],22)}${esc(nomeTag(d[0]))} <small>um de ${listaTag(d[0]).length}</small></summary><div class="chips" data-grupo="${esc(d[0])}"></div></details>`:chip("item",d[0])}</td><td>${qtd(d[1],d[2])}</td><td>${pct(d[3])}${d[4]?` <span class="obs" title="Só se for você ou seu bicho que matar">se você matar</span>`:""}${d[5]?` <span class="obs" title="Depende de alguma coisa: variante, fogo, montaria...">em certos casos</span>`:""}</td></tr>`).join("")}</tbody></table>${tipo==="bau"?'<p class="nota-r">Chance de vir em cada baú. A quantidade é por vez que o item sai.</p>':'<p class="nota-r">Pilhagem aumenta a quantidade e a chance da maioria dos itens.</p>'}`}

/* ---------------------------------------------------------------- páginas */
const placar=l=>{l=l.filter(Boolean);return l.length?`<ul class="placar">${l.map(([a,b,d])=>`<li><b>${b}</b><span>${a}${d?` (${d})`:""}</span></li>`).join("")}</ul>`:""};
/* números do item, do jeito que o jogo mostra: [nome, valor] */
const ATR={armor:"Armadura",armor_toughness:"Dureza",knockback_resistance:"Resistência a empurrão",attack_damage:"Dano",attack_speed:"Velocidade de ataque",attack_knockback:"Empurrão",max_health:"Vida máxima",movement_speed:"Velocidade",jump_strength:"Força do pulo",safe_fall_distance:"Queda sem dano",step_height:"Altura do passo",
 "ranged_weapon:damage":"Dano da flecha","ranged_weapon:haste":"Velocidade de disparo","ranged_weapon:pull_time":"Tempo de puxar","critical_strike:chance":"Chance de crítico","critical_strike:damage":"Dano crítico","spell_engine:evasion_chance":"Chance de esquiva",
 "spell_power:arcane":"Poder arcano","spell_power:fire":"Poder de fogo","spell_power:frost":"Poder de gelo","spell_power:healing":"Poder de cura","spell_power:haste":"Feitiço mais rápido","spell_power:critical_chance":"Crítico de feitiço","spell_power:critical_damage":"Dano crítico de feitiço"};
const PORC=new Set(["knockback_resistance"]);
const n1=v=>(Math.round(v*100)/100).toLocaleString("pt-BR");
const valor=(t,v,op)=>(v>0?"+":"")+(op!=="+"||PORC.has(t)?n1(v*100)+"%":n1(v)+(t==="safe_fall_distance"||t==="step_height"?" bloco"+(Math.abs(v)>=2?"s":""):t==="ranged_weapon:pull_time"?" s":""));
function numeros(id){
 const o=W.it[id]||{},out=[];
 for(const[t,v,op,onde]of o.a||[]){if(!ATR[t])continue;
  if(onde==="mainhand"&&op==="+"&&t==="attack_damage")out.push(["Dano",n1(1+v)]);
  else if(onde==="mainhand"&&op==="+"&&t==="attack_speed")out.push(["Golpes por segundo",n1(4+v)]);
  else if(t==="ranged_weapon:damage"&&op==="+")out.push(["Dano da flecha",n1(v)]);
  else out.push([ATR[t],valor(t,v,op)])}
 const tem=new Set(out.map(x=>x[0]));
 for(const s of(D.jogo&&D.jogo[id]||[[]])[0]){const m=s.match(/^(.*?) ([+-]?[\d.,]+.*)$/);if(m&&!tem.has(m[1]))out.push([m[1],m[2]])}
 return out}
/* categoria de qualquer item, inclusive os do Minecraft que o Manual não lista */
const catDe=id=>{const i=D.items[id];if(i)return i[1];const o=W.it[id]||{};if(reverso().conj[id])return"arm";if(o.n||D.food[id])return"food";if((o.a||[]).some(a=>a[0]==="attack_damage"||a[0].startsWith("ranged")))return"tool";return"item"};
const nivel=n=>n?`nível ${n}`:"";
const preco=l=>l.map(([i,n])=>`<a class="linha preco" href="${url.item(i)}">${ic(i,24)}<b>${n}</b><span>${esc(nomeItem(i))}</span></a>`).join("");
const tabelaTroca=(l,dir)=>`<table class="saque"><thead><tr><th>Quem</th><th>Você paga</th><th>${dir?"Recebe":"Leva"}</th></tr></thead><tbody>${l.map(t=>`<tr><td><b>${esc(t[0])}</b>${t[1]?`<small class="niv">${nivel(t[1])}</small>`:""}</td><td><div class="fila">${preco(t[2])}</div></td><td>${preco([t[3]])}${t[5]?' <span class="obs" title="Vem encantado, tingido ou com outro detalhe sorteado">com detalhe sorteado</span>':""}</td></tr>`).join("")}</tbody></table>${l.some(t=>!NOTA_X[t[0]])?'<p class="nota-r">Preço de tabela: muda com a procura e com a sua fama na vila.</p>':""}${[...new Set(l.map(t=>t[0]))].filter(q=>NOTA_X[q]).map(q=>`<p class="nota-r"><b>${esc(q)}:</b> ${esc(NOTA_X[q][0])} <a href="${url.mecanica(NOTA_X[q][1])}">Saiba mais</a></p>`).join("")}`;
/* bônus do jogo com a frase ajeitada */
const bonus=(a,b)=>[a,b.replace(/^Enderman não (?:te ataca|ataca você)/,"enderman não ataca você").replace(/^Piglins não (?:te ataca|ataca você)/,"piglins não atacam você").replace(/^Espectros não (?:te ataca|ataca você)/,"phantoms não atacam você").replace("em 1 blocos","em 1 bloco")
 /* improved_shout.json: power_multiplier 4.0, somado ao dano normal */
 .replace("grito causa dano substancialmente maior","o dano do Grito fica 5 vezes maior")];
/* no texto do Advanced Netherite, "Espectro" é o Phantom */
const frase=t=>(t=t.replace(/Espectros não te ataca\b/g,"Phantoms não te atacam").replace(/(Membrana de|matar) Espectro/g,"$1 Phantom").replace(/Piglin-Zumbi/g,nomeC("minecraft:zombified_piglin"))).charAt(0).toUpperCase()+t.slice(1);

/* no que vira sem ser receita (ferramenta, tempo, capsídeo...): o que aparece embaixo do nome */
const VIRA={mao:"na mão",comer:"às vezes, ao comer",machado:"com o machado",enxada:"com a enxada",pa:"com a pá",tempo:"com o tempo",agua:"na água",capsideo:"no capsídeo",placa:"na placa de teleporte"};
const POCOES=["minecraft:potion","minecraft:splash_potion","minecraft:lingering_potion"];
/* melhoria de nível da mochila: qual nível cada uma dá, na ordem de W.us.mo */
const NIVEIS=["iron","gold","diamond","netherite"].map(n=>`travelersbackpack:${n}_tier_upgrade`);
/* uso que vale pra um grupo de itens, no mesmo formato do USO */
function usoGrupo(id){
 const U=W.us,out=[],mo=U.mo;
 if(/^travelersbackpack:.+_upgrade$/.test(id)&&!NIVEIS.includes(id)&&id!=="travelersbackpack:blank_upgrade")out.push(["travelersbackpack:standard","Encaixar na mochila",`Abra a mochila e ponha num dos espaços de melhoria, do lado direito. Cabem ${mo[0][2]} no nível ${mo[0][0]} e até ${mo[4][2]} no ${mo[4][0]}. Pra ter mais espaço, comece pela [[${NIVEIS[0]}]].`]);
 if(U.ef.includes(id))out.push(["minecraft:smithing_table","Enfeitar armadura",`Na [[minecraft:smithing_table]]: o molde, uma peça de armadura e um material, que dá a cor. Só muda o visual. Serve ${U.em.map(i=>`[[${i}]]`).join(", ")}.`]);
 if(U.em.includes(id))out.push(["minecraft:smithing_table","Dar cor a enfeite de armadura","Na [[minecraft:smithing_table]], com um molde de enfeite e uma peça de armadura. Só muda o visual."]);
 return out}
/* a mochila sobe um nível por vez, e a melhoria só serve na mochila do nível logo abaixo (BackpackUpgradeRecipe, no jar) */
function niveisMochila(id){
 const mo=W.us.mo,k=NIVEIS.indexOf(id),st="travelersbackpack:standard";
 if(k<0&&!W.us.mos.includes(id))return"";
 const bp=k<0?id:st,rec=k<0?"":`<div class="receitas"><div class="receita"><div class="estacao">${ic("minecraft:smithing_table",24)}<span>Bancada de ferraria</span></div><div class="monta"><div class="fila">${slot("minecraft:leather")}${slot(st)}${slot(id)}</div><span class="vai">${sv("seta")}</span>${slot(st,true)}</div><p class="nota-r"><b>A mochila precisa estar no nível ${mo[k][0]}.</b> Sai a mesma mochila, no nível ${mo[k+1][0]}, com tudo que estava dentro. Serve qualquer modelo.</p></div></div>`;
 const passo=n=>n?`<span class="passo">${ic("minecraft:leather",22)}<i>+</i><a href="${url.item(NIVEIS[n-1])}">${ic(NIVEIS[n-1],24)}${esc(nomeItem(NIVEIS[n-1]))}</a><i>+</i>${ic(bp,24)}<span>nível ${mo[n-1][0]}</span></span>`:"Toda mochila começa aqui";
 return`${rec}<div class="rola"><table class="saque niveis"><thead><tr><th>Nível</th><th>Espaços</th><th>Melhorias</th><th>Ferramentas</th><th>Como chegar</th></tr></thead><tbody>${mo.map((m,n)=>`<tr${n===k+1&&k>=0?' class="aqui"':""}><td><b>${m[0]}</b></td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td>${passo(n)}</td></tr>`).join("")}</tbody></table></div><p class="nota-r">Um nível de cada vez, sem pular. Nível não é modelo: a ${chip("item","travelersbackpack:iron")} também começa no nível Couro.</p>`}
/* pra que serve, em uma linha cada, no topo da página: [ícone, título, detalhe, seção] */
/* armadura que a bancada de ferraria transforma em outra (cristal da Armory, netherite): o que gasta e no que vira */
const melhorias=id=>D.recipes.filter(r=>r.t==="smithing"&&variantes(r.i[1]).includes(id)&&reverso().conj[r.o[0]]);
/* o que muda nos números ao trocar umas peças por outras: [o que ganha, o que perde], já em texto */
function mudanca(de,pra){const m=new Map(),ganha=[],perde=[];
 for(const[l,s]of[[de,-1],[pra,1]])for(const i of l)for(const[t,v,op]of(W.it[i]||{}).a||[])if(ATR[t]){const c=t+"|"+(op==="+"?"+":"%");m.set(c,(m.get(c)||0)+s*v)}
 for(const[c,x]of m){const v=Math.round(x*1e4)/1e4,[t,op]=c.split("|");if(v)(v>0?ganha:perde).push([valor(t,v,op),ATR[t]])}
 const us=l=>Math.min(...l.map(i=>(W.it[i]||{}).d||0)),d=us(pra)-us(de);if(d)(d>0?ganha:perde).push([(d>0?"+":"")+fmt(d),de.length>1?"Durabilidade na peça mais fraca":"Durabilidade"]);
 return[ganha,perde]}
const listaMuda=(de,pra)=>`<dl class="muda">${mudanca(de,pra).map((l,k)=>l.length?`<dt class="${k?"perde":"ganha"}">${k?"Perde":"Ganha"}</dt><dd>${l.map(([v,n])=>`<b>${v}</b> ${esc(n.toLowerCase())}`).join(", ")}</dd>`:"").join("")}</dl>`;
const ehCristal=i=>/_upgrade_crystal$/.test(i);
/* receitas de cristal que fazem esta peça: a de partida normal antes da de netherite */
const feitaCristal=id=>receitasDe(id).filter(r=>r.t==="smithing"&&ehCristal(variantes(r.i[2])[0])).sort((a,b)=>/:netherite_/.test(variantes(a.i[1])[0])-/:netherite_/.test(variantes(b.i[1])[0]));
function blocoCristal(l){const id=l[0].o[0],a=armadura(reverso().conj[id]);
 return`<p>O ${chip("item",variantes(l[0].i[2])[0])} transforma a peça de partida nesta. Os números abaixo são só desta peça:</p><ul class="destinos melhorias">${l.map(r=>{const b=variantes(r.i[1])[0];return`<li><div class="fila">${slot(b)}${slot(r.i[2])}<span class="vai">${sv("seta")}</span>${slot(id)}</div><div><b>Partindo de <a href="${url.item(b)}">${esc(nomeItem(b))}</a></b>${listaMuda([b],[id])}</div></li>`}).join("")}</ul>${a.conj?`<p class="nota-r">E libera o bônus do conjunto, que a armadura de partida não tem:</p>${efeitos(a)}`:""}`}
function blocoMelhorias(l,id){
 return`<p class="nota-r">Na ${chip("item","minecraft:smithing_table")}, junte esta peça com os dois itens de cada linha.${l.length>1?" Cada caminho dá uma armadura diferente: escolha um.":""}</p><ul class="destinos melhorias">${l.map(r=>{const a=armadura(reverso().conj[r.o[0]]),c=variantes(r.i[2])[0];
  return`<li><div class="fila">${slot(r.i[0])}${slot(r.i[2])}<span class="vai">${sv("seta")}</span>${slot(r.o[0],true)}</div><div><b><a href="${url.item(r.o[0])}">${esc(nomeItem(r.o[0]))}</a></b><p>Com ${chip("item",c)} e ${chip("item",variantes(r.i[0])[0])}</p>${listaMuda([id],[r.o[0]])}${efeitos(a)}</div></li>`}).join("")}</ul>`}
function servePra(id,p){
 const out=[],k=NIVEIS.indexOf(id),mo=W.us.mo,um=l=>nomeItem(l[0][0])+(l.length>1?` e mais ${l.length-1}`:"");
 if(k>=0)out.push(["travelersbackpack:standard","Melhora a mochila",`Do nível ${mo[k][0]} pro ${mo[k+1][0]}`,"niveis"]);
 if(p.uso.length)out.push([p.uso[0][0],p.uso[0][1],p.uso.length>1?`e mais ${p.uso.length-1}`:"Veja como","serve"]);
 if(p.ge.length)out.push(["jewelry:jewelers_kit","Dá pra lapidar",`${p.ge.length} cortes, cada um com um bônus`,"lapida"]);
 if(p.vira.length)out.push([p.vira[0][0],"Vira outro item",um(p.vira),"vira"]);
 if(p.me.length)out.push([variantes(p.me[0].i[2])[0],"Dá pra melhorar",p.me.map(r=>nomeItem(variantes(r.i[2])[0])).join(", "),"melhora"]);
 if(p.usa.length)out.push([p.usa[0][0],"Entra em receita",um(p.usa),"usado"]);
 if(p.po.length)out.push(["minecraft:brewing_stand","Faz poção",p.po.length>1?`${p.po.length} poções`:p.po[0][2],"pocoes"]);
 if(p.co.length)out.push(["minecraft:anvil","Conserta",um(p.co.map(x=>[x])),"conserta"]);
 if(p.come.length)out.push(["c:"+p.come[0],"Comida de bicho",nomeC(p.come[0])+(p.come.length>1?` e mais ${p.come.length-1}`:""),"bichos"]);
 if(p.compra.length)out.push(["minecraft:emerald","Dá pra vender",[...new Set(p.compra.map(t=>t[0]))].slice(0,2).join(", "),"compra"]);
 return out}

/* item sem receita, bicho, baú nem vendedor: o que dá pra dizer de cada um */
const SEM_FONTE={"minecraft:flow_pottery_sherd":"Sai dos vasos decorados das Trial Chambers: quebre o vaso com uma ferramenta.","minecraft:guster_pottery_sherd":"Sai dos vasos decorados das Trial Chambers: quebre o vaso com uma ferramenta.","minecraft:sulfur_cube_bucket":"Use um balde vazio no cubo de enxofre.","minecraft:chipped_anvil":"É a bigorna já gasta de uso.","minecraft:suspicious_sand":"Já vem no mundo, em ruínas e templos. Escove com o pincel: quebrada, ela some.","minecraft:suspicious_gravel":"Já vem no mundo, em ruínas. Escove com o pincel: quebrado, ele some.","minecraft:spawner":"Já vem no mundo e não dá pra levar: quebrado, só solta experiência.","minecraft:trial_spawner":"Já vem nas estruturas e não dá pra levar.","minecraft:vault":"Já vem nas estruturas e não dá pra levar.","minecraft:budding_amethyst":"Fica dentro dos geodos e não dá pra levar: quebrado, some."};
const semFonte=(id,n)=>FONTE_X[id]||SEM_FONTE[id]||(/_leaves$|^minecraft:(bush|red_shrub|short_dry_grass|nether_sprouts)$/.test(id)?"Corte com tesoura.":/_ore$|_nylium$|sculk_vein$/.test(id)?"Quebre com uma ferramenta que tenha Silk Touch.":/bedrock|end_portal_frame|reinforced_deepslate/.test(id)?"Já vem no mundo e não dá pra levar.":n==="naturalist"&&/crab|catfish|blobfish|alligator/.test(id)?"Não dá pra conseguir: esse bicho do Naturalist está desligado aqui, porque outro mod já tem um igual.":n==="minecraft"?"Não tem receita. É pegar o próprio bloco pelo mundo.":"Não tem receita, e nenhum bicho, baú ou vendedor dá.");
const chanceO=d=>(d[3]<0?"varia com o lugar":pct(d[3]))+(d[2]>1?`, ${qtd(d[1],d[2])} por vez`:"")+(d[5]?", em certos casos":"");
/* jeitos de conseguir, em uma linha cada: [ícone, título, detalhe, seção da página] */
function jeitos(id){
 const R=reverso(),out=[],rs=receitasDe(id);
 if(rs.length){const ests=[...new Set(rs.map(r=>(ST[r.t]||["Receita"])[0].replace(", sem forma","")))];out.push([(ST[rs[0].t]||[])[1]||"minecraft:crafting_table","Dá pra fazer",ests.slice(0,2).join(", ")+(ests.length>2?` e mais ${ests.length-2}`:""),"fazer"])}
 const cai=[...(R.cai[id]||[])].sort((a,b)=>b[1][3]-a[1][3]);
 if(cai.length)out.push(["c:"+cai[0][0],"Bicho deixa",nomeC(cai[0][0])+` (${pct(cai[0][1][3])})`+(cai.length>1?` e mais ${cai.length-1}`:""),"deixa"]);
 const so=(R.solta[id]||[]).filter(([c])=>!cai.some(x=>x[0]===c));if(so.length)out.push(["c:"+so[0][0],"Bicho deixa",[...new Set(so.map(x=>nomeC(x[0])))].join(", "),"deixa"]);
 const est=new Set((R.bau[id]||[]).map(x=>x[0]));if(est.size)out.push(["minecraft:chest","Vem em baú",`${est.size} ${est.size>1?"estruturas":"estrutura"}`,"baus"]);
 const pt=(R.posto[id]||[]).filter(s=>!est.has(s));if(pt.length)out.push(["minecraft:item_frame","Está em estrutura",pt.length>1?`${pt.length} estruturas`:nomeE(pt[0]),"posto"]);
 const ou=(R.outros[id]||[]).slice().sort((a,b)=>b[1][3]-a[1][3]);if(ou.length)out.push([ou[0][0][2],"Outro jeito",ou[0][0][1]+(ou.length>1?` e mais ${ou.length-1}`:""),"outros"]);
 const qb=(R.quebra[id]||[]).slice().sort((a,b)=>b[1][3]-a[1][3]);if(qb.length)out.push([temItem(qb[0][0])?qb[0][0]:id,"Quebrando bloco",nomeItem(qb[0][0])+(qb.length>1?` e mais ${qb.length-1}`:""),"quebra"]);
 const v=R.vende[id]||[];if(v.length){const t=v[0];out.push(["minecraft:emerald","Dá pra comprar",`${t[0]}, ${Object.entries(t[2].reduce((m,[i,n])=>(m[i]=(m[i]||0)+n,m),{})).map(([i,n])=>n+" "+nomeItem(i).toLowerCase()).join(" e ")}`,"vende"])}
 return out}

function pItem(id){
 const it=D.items[id],ns=id.split(":")[0],n=nomeItem(id),en=enItem(id),R=reverso(),o=W.it[id]||{},cat=catDe(id),cj=R.conj[id];
 if(!it&&!temItem(id))return pNada();
 const f=D.food&&(D.food[id]&&D.food[id].p?{...D.food[D.food[id].p]}:D.food[id])||(o.n?{n:o.n[0],s:o.n[1]}:null);
 const fome=f&&f.n?`<span class="fome" title="${f.n/2} coxinhas">${"<i></i>".repeat(f.n>>1)}${f.n%2?'<i class="meia"></i>':""}</span>`:"";
 const efeitos=f?[...(f.e||[]).map(e=>`${e[0]}${e[1]>1?" "+ROMANO[e[1]]:""} por ${e[2]<60?e[2]+" s":Math.floor(e[2]/60)+" min"+(e[2]%60?" "+e[2]%60+" s":"")}${e[3]<100?` (${e[3]}%)`:""}`),...(f.x||[])]:[];
 const jogo=D.jogo&&D.jogo[id],nums=numeros(id);
 const linhas=[["Tipo",(CATN[cat]||"Item")+(it?"":" <small>do Minecraft normal</small>")],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],cj&&W.cj[cj].filter(Boolean).length>1?["Conjunto",`<a href="${url.cat("comparador")}?c=${encodeURIComponent(cj)}">${esc(armadura(cj).n)}</a>`]:null,
  f&&f.n?["Fome",fome+` <small>${n1(f.n/2)}</small>`]:null,f&&f.s!=null?["Saturação",n1(f.s)]:null,o.d?["Durabilidade",fmt(o.d)+" usos"]:null,o.v?["Encantabilidade",`${o.v} <small>(maior é melhor)</small>`]:null,
  o.c&&o.c.length?["Conserta com",o.c.slice(0,3).map(i=>`<a href="${url.item(i)}">${esc(nomeItem(i))}</a>`).join(", ")+(o.c.length>3?" e parecidos":"")]:null,
  o.f?["Na lava","Não queima"]:null,o.q?["Combustível","Serve na fornalha"]:null,["No inventário",o.p===1?"Um por espaço":`Pack de ${o.p||64}`],["ID",`<code>${esc(id)}</code>`]];
 let h=cabeca(n,en,[[url.cat("itens"),"Itens"],CATP[cat]&&cat!=="item"?[url.cat(cat),CATP[cat]]:null,[null,n]].filter(Boolean),ic(id,56)),corpo="";
 const desc=D.desc[id]||descX(id);
 corpo+=`<p class="lead">${desc?esc(desc):cj&&W.cj[cj].filter(Boolean).length>1?`Peça da armadura de ${esc(armadura(cj).n.toLowerCase())}.`:ns==="minecraft"?`${esc(n)} é do Minecraft normal.`:`${esc(n)} vem do ${esc(modDe(ns))}.`}</p>`;
 if(nums.length)corpo+=`<ul class="placar">${nums.map(([a,b])=>`<li><b>${esc(b)}</b><span>${esc(a)}</span></li>`).join("")}</ul>`;
 /* o que faz: golpe especial, bônus e efeito ao comer. Bônus de conjunto vai na seção do conjunto */
 const poderes=(jogo&&jogo[1]||[]).filter(([a])=>!/^Com \d peças$/.test(a)).map(([a,b])=>bonus(a,b)).concat(FAZ[id]||[],FAZ_X[id]||[],fazMachado(id)),uteis=[...new Map(poderes.map(x=>[x[1],x])).values()];
 const faz=uteis.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(frase(b))}</dd>`).join("")+(efeitos.length?`<dt>Ao comer</dt><dd>${efeitos.map(esc).join(", ")}.</dd>`:"");
 if(faz)corpo+=secao("O que faz",`<dl class="poderes">${faz}</dl>${fazMachado(id).length?`<div class="chips">${chip("mecanica","arvore-19")}</div>`:""}`);
 if(FOTOS_X[id])corpo+=secao(FOTOS_X[id].length>1?"Os estilos da armadura viva":"Como fica em você",`<div class="estilos">${FOTOS_X[id].map(e=>`<figure><img src="${SITE}wiki/estilos/${e}.webp" width="448" height="400" loading="lazy" alt="Armadura com o estilo ${ESTILOS_X.find(x=>x[0]===e)[1]}"><figcaption>${ESTILOS_X.find(x=>x[0]===e)[1]}</figcaption></figure>`).join("")}</div>`);
 if(cat==="tool"&&(o.a||[]).length)corpo+=`<p><a class="botao" href="${url.cat("tool")}?aba=${tipoA(id)}">${sv("balanca")}Comparar com ${TIPOA.find(t=>t[0]===tipoA(id))[1].toLowerCase()}</a></p>`;else if(f&&f.n)corpo+=`<p><a class="botao" href="${url.cat("food")}">${sv("balanca")}Comparar com outras comidas</a></p>`;
 const js=jeitos(id),jl=(l,t)=>`<nav class="jeitos" aria-label="${t}">${l.map(j=>`<a href="#${j[3]}" data-ir="${j[3]}">${ic(j[0],34)}<span><b>${j[1]}</b><small>${esc(j[2])}</small></span></a>`).join("")}</nav>`;
 const usaT=[...(R.usa[id]||new Map())].filter(([x,{r}])=>x!==id&&!(r.t==="brewing"&&POCOES.includes(x))).sort((a,b)=>(D.items[b[0]]?1:0)-(D.items[a[0]]?1:0)||nomeItem(a[0]).localeCompare(nomeItem(b[0])));
 const p={uso:[...(USO[id]||[]),...usoGrupo(id)],ge:W.us.ge[id]||[],vira:usaT.filter(([,{r}])=>VIRA[r.t]&&!variantes(r.tool).includes(id)),po:Object.entries(W.us.po).flatMap(([c,l])=>l.filter(x=>c===id||x[0]===id).map(x=>[c,...x])),compra:R.compra[id]||[],co:W.us.co[id]||[],come:(R.come[id]||[]).sort((a,b)=>nomeC(a).localeCompare(nomeC(b)))};
 /* cristal primeiro, netherite no fim */
 p.me=melhorias(id).sort((a,b)=>variantes(a.i[0])[0].startsWith("minecraft:")-variantes(b.i[0])[0].startsWith("minecraft:"));
 p.usa=usaT.filter(x=>!p.vira.includes(x)&&!p.me.some(r=>r.o[0]===x[0]));
 const sp=servePra(id,p);
 if(sp.length)corpo+=`<h2 class="mini-t">Pra que serve</h2>`+jl(sp,"Pra que serve");
 if(js.length>1||js.length&&js[0][3]!=="fazer")corpo+=(sp.length?`<h2 class="mini-t">Como conseguir</h2>`:"")+jl(js,"Jeitos de conseguir");
 const rec=receitas(id),how=D.how[id]?`<p>${esc(D.how[id])}</p>`:"";
 corpo+=secao(rec?"Do que é feito":"Como conseguir",rec+how||(js.length?"":`<p>${esc(semFonte(id,ns))}</p>`),"fazer");
 corpo+=secao(NIVEIS.includes(id)?"Melhorar a mochila":"Níveis da mochila",niveisMochila(id),"niveis");
 corpo+=secao("Outros usos",p.uso.length?`<ul class="destinos">${p.uso.map(([i,t,x])=>`<li>${ic(i,40)}<div><b>${esc(t)}</b><p>${texto(x)}</p></div></li>`).join("")}</ul>`:"","serve");
 corpo+=secao("Lapidação",p.ge.length?`<p>No ${chip("item","jewelry:jewelers_kit")}, a gema vira um destes cortes, e você escolhe qual. Depois, na bigorna, encaixe numa peça com engaste (${chip("item","jewelry:socket_mount")}).</p><table class="saque"><thead><tr><th>Corte</th><th>Bônus</th></tr></thead><tbody>${p.ge.map(([a,b])=>`<tr><td>${ic(id,24)} <b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</tbody></table>`:"","lapida");
 corpo+=secao("No que vira",p.vira.length?`<div class="usos">${p.vira.map(([u,{r}])=>`<a class="uso" href="${url.item(u)}" data-dica="${esc(u)}">${ic(u,34)}<span><b>${esc(nomeItem(u))}</b><small>${VIRA[r.t]}</small></span></a>`).join("")}</div>${[...new Set(p.vira.map(([,{r}])=>r.dica))].map(d=>`<p class="nota-r">${esc(d)}</p>`).join("")}`:"","vira");
 corpo+=secao("Melhorar esta peça",p.me.length?blocoMelhorias(p.me,id):"","melhora");
 const fc=feitaCristal(id);corpo+=secao("O que o cristal faz nesta peça",fc.length?blocoCristal(fc):"","cristal");
 if(cj)corpo+=secao(W.cj[cj].filter(Boolean).length>1?"O conjunto completo":"No comparador",blocoConjunto(cj,id),"conjunto");
 const cai=[...(R.cai[id]||[])].sort((a,b)=>b[1][3]-a[1][3]);
 corpo+=secao("Quem deixa",cai.length?`<table class="saque"><thead><tr><th>Criatura</th><th>Quantidade</th><th>Chance</th></tr></thead><tbody>${cai.slice(0,60).map(([c,d])=>`<tr><td>${chip("criatura",c)}</td><td>${qtd(d[1],d[2])}</td><td>${pct(d[3])}${d[4]?' <span class="obs">se você matar</span>':""}${d[5]?' <span class="obs">em certos casos</span>':""}</td></tr>`).join("")}</tbody></table>`:"","deixa");
 const bau=R.bau[id]||[];if(bau.length){const por={};for(const[s,l,d]of bau){const q=por[s]||(por[s]=[0,d]);q[0]=1-(1-q[0])*(1-d[3])}
  const ord=Object.entries(por).sort((a,b)=>b[1][0]-a[1][0]);corpo+=secao("Achado em baús",`<p class="nota-r">Em ${fmt(ord.length)} ${ord.length>1?"estruturas":"estrutura"}, da maior chance pra menor. A porcentagem é a chance num baú daquele tipo.</p>${grade(ord.map(([s,[c]])=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span><small>${pct(c)}</small></a>`),18)}`,"baus")}
 const so=(R.solta[id]||[]).filter(([c])=>!cai.some(x=>x[0]===c));
 if(so.length)corpo+=secao(cai.length?"Também sai de":"Quem deixa",`<ul class="destinos">${so.map(([c,t])=>`<li>${ic("c:"+c,40)}<div>${chip("criatura",c)}<p>${esc(t||D.how[id]||"")}</p></div></li>`).join("")}</ul>`,cai.length?"":"deixa");
 const pt=(R.posto[id]||[]).filter(s=>!bau.some(x=>x[0]===s)).sort((a,b)=>nomeE(a).localeCompare(nomeE(b)));
 corpo+=secao("Já posto na estrutura",pt.length?`<p class="nota-r">Fica numa moldura, estante, barril ou baú que já vem montado. Cada estrutura sorteia suas partes, então nem sempre a parte com ele aparece.</p>${grade(pt.map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),18)}`:"","posto");
 const ou=(R.outros[id]||[]).slice().sort((a,b)=>b[1][3]-a[1][3]);
 corpo+=secao("Outros jeitos",ou.length?`<ul class="destinos">${ou.map(([o,d])=>`<li>${ic(o[2],40)}<div><b>${o[2].startsWith("c:")?`<a href="${url.criatura(o[2].slice(2))}">${esc(o[1])}</a>`:esc(o[1])}</b> <small>${chanceO(d)}</small><p>${esc(o[3])}</p></div></li>`).join("")}</ul>`:"","outros");
 const qb=(R.quebra[id]||[]).slice().sort((a,b)=>b[1][3]-a[1][3]||nomeItem(a[0]).localeCompare(nomeItem(b[0]))),qs=X.quebra[id]||[];
 const linhaQ=(i,d)=>`<tr><td>${temItem(i)?chip("item",i):esc(nomeItem(i))}</td><td>${qtd(d[1],d[2])}</td><td>${pct(d[3])}</td></tr>`,tabQ=(t,l)=>`<table class="saque"><thead><tr><th>${t}</th><th>Quantidade</th><th>Chance</th></tr></thead><tbody>${l}</tbody></table>`;
 corpo+=secao("Quebrando bloco",qb.length?`<p class="nota-r">Sem Silk Touch. A chance e a quantidade são sem Fortune.</p>${tabQ("Bloco",qb.slice(0,40).map(([b,d])=>linhaQ(b,d)).join(""))}`:"","quebra");
 corpo+=secao("O que sai ao quebrar",qs.length?`<p class="nota-r">Sem Silk Touch. A chance e a quantidade são sem Fortune.</p>${tabQ("Item",qs.map(d=>linhaQ(d[0],d)).join(""))}`:"");
 const vende=R.vende[id]||[],compra=R.compra[id]||[];
 corpo+=secao("Quem vende",vende.length?tabelaTroca(vende.slice(0,20),1):"","vende");
 const usa=p.usa;
 corpo+=secao(`Usado pra fazer${usa.length>1?` <small>${usa.length} itens</small>`:""}`,usa.length?grade(usa.map(([u,{r,n:q}])=>`<a class="uso" href="${url.item(u)}" data-dica="${esc(u)}">${ic(u,34)}<span><b>${esc(nomeItem(u))}</b><small>${variantes(r.tool).includes(id)?"como ferramenta":`gasta ${q}`} · ${esc((ST[r.t]||["Receita"])[0].replace(", sem forma",""))}</small></span></a>`),18,"usos"):"","usado");
 corpo+=secLivro(id);if(/^minecraft:(splash_|lingering_)?potion$/.test(id)||id==="minecraft:brewing_stand")corpo+=secao("Todas as poções",`<div class="chips">${chip("cat","pocoes","O ingrediente e a base de cada uma")}${chip("cat","efeitos")}</div>`);
 corpo+=secao("Poções",p.po.length?`<p class="nota-r">No ${chip("item","minecraft:brewing_stand")}: o ingrediente em cima, a poção de base embaixo.</p><table class="saque"><thead><tr><th>Ingrediente</th><th>Poção de base</th><th>Vira</th></tr></thead><tbody>${p.po.map(([c,a,b])=>`<tr><td>${chip("item",c)}</td><td>${a.includes(":")?chip("item",a):esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</tbody></table>`:"","pocoes");
 corpo+=secao(`Conserta na bigorna${p.co.length>1?` <small>${p.co.length} itens</small>`:""}`,p.co.length?grade(p.co.slice().sort((a,b)=>nomeItem(a).localeCompare(nomeItem(b))).map(i=>chip("item",i)),18,"chips"):"","conserta");
 corpo+=secao("Comida de bicho",p.come.length?`<p class="nota-r">Estes bichos aceitam. Nos que dão filhote, é o que você oferece a dois adultos pra cruzar.</p>${grade(p.come.map(c=>chip("criatura",c)),18,"chips")}`:"","bichos");
 corpo+=secao("Quem compra",compra.length?tabelaTroca(compra.slice(0,20),0):"","compra");
 const enc=R.enc[id]||[];corpo+=secao("Encantamentos que aceita",enc.length?`<div class="chips">${enc.sort((a,b)=>nomeN(a).localeCompare(nomeN(b))).map(e=>chip("encanto",e)).join("")}</div>`:"");
 const mec=[...(R.mec[id]||[])].filter(m=>urlMora(m)!==url.item(id));corpo+=secMora("item",id,"Como usar");corpo+=secao("Como funciona",mec.length?`<div class="chips">${mec.map(m=>chip("mecanica",m)).join("")}</div>`:"");
 if(ns==="minecraft"&&en)corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(en.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(en)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 h+=`<div class="artigo">${infobox(n,`<span class="grande">${ic(id,96)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`;
 return h+rodapeCats([CATP[cat]?[url.cat(cat),CATP[cat]]:null,[url.mod(ns),modDe(ns)]])}

/* altar de chefe, passo a passo: dados e desenho no conteudo.js, os mesmos do Manual */
const altarDe=id=>ALTARES.find(a=>a.c===id||a.m===id);
const secAltar=a=>a?secao("Como montar o altar",`<p>${a.onde}. Clique num passo pra ver como fica até ali.</p>
 <div class="altar" data-altar="${a.m}"><canvas role="img" aria-label="${esc(a.t)} montado"></canvas><ol>${a.passos.map((p,k)=>`<li><button type="button" class="passo" aria-pressed="${k===a.passos.length-1}">${ic(p[1],40)}<span><b>${p[0]} ${esc(nomeItem(p[1]))}</b>${p[2]}</span></button></li>`).join("")}</ol></div>
 <h3>O que você precisa</h3><div class="chips">${a.passos.map(p=>chip("item",p[1],p[0]+" "+nomeItem(p[1]))).join("")}</div><p class="nota-r">${texto(a.nota)}</p>`,"altar"):"";
function ligaAltares(){for(const e of $$("[data-altar]",main)){
 const a=altarDe(e.dataset.altar),cv=$("canvas",e),bs=$$(".passo",e),im=new Image();let ate=bs.length;
 const des=()=>desenhaAltar(cv,im,D.icons,D.cols,a,ate);
 bs.forEach((b,k)=>b.onclick=()=>{ate=k+1;bs.forEach(x=>x.setAttribute("aria-pressed",x===b));des();if(!calmo)cv.animate([{opacity:.35},{opacity:1}],{duration:220,easing:"ease-out"})});
 /* o endereço do atlas sai do estilo: no arquivo offline ele vem embutido no CSS */
 im.onload=des;im.src=getComputedStyle($(".passo .ic",e)).backgroundImage.slice(5,-2);new ResizeObserver(des).observe(cv)}}

function pCriatura(id){
 const c=X.criaturas[id];if(!c||SEM_PAGINA.includes(id))return pNada();
 const ns=id.split(":")[0],n=nomeC(id),chefe=CHEFES.find(x=>x[0]===id);
 const v=numBicho(id),b=bicho(id),j=jeitoBicho(id),xp=xpBicho(id),tm=b.t||[];
 const linhas=[["Nome no jogo",c.n!==n?esc(c.n):null],["Tipo",chefe?"Chefe":c.cat?CATC[c.cat]||c.cat:null],["Tamanho",tm.length?`${n1(tm[1])} de altura, ${n1(tm[0])} de largura <small>(blocos)</small>`:null],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo="";
 if(CRI[id])corpo+=CRI[id].map((p,k)=>`<p${k?"":` class="lead"`}>${texto(p)}</p>`).join("");
 if(c.x&&c.x.length)corpo+=`<section class="sec livro"><h2>No Livro dos bichos</h2>${c.x.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="nota-r">Texto do próprio jogo, do ${chip("item","alexsmobs:animal_dictionary","Livro dos bichos")}, feito na bancada${c.xl!=="pt_br"?" (só tem em inglês)":""}.</p></section>`;
 if(!CRI[id])corpo=`<p class="lead">${esc(abreBicho(id))}</p>`+corpo;
 corpo+=secAltar(altarDe(id));
 corpo+=secPeixe(id);
 if(id==="minecraft:villager"||id==="minecraft:wandering_trader")corpo+=secao("Trocas",`<div class="chips">${id==="minecraft:villager"?chip("cat","villagers","Todas as profissões e trocas"):`<a class="chip" href="${urlVila("Vendedor ambulante")}">${ic("minecraft:emerald",22)}Tudo que ele vende e compra</a>`}</div>`);
 corpo+=placar([v[0]&&["Vida",fmt(v[0]),`${n1(v[0]/2)} corações`],v[1]&&["Dano por golpe",n1(v[1])],v[2]&&["Armadura",n1(v[2])],xp&&["XP ao morrer",xp]]);
 const fatos=[j&&[j[0],j[1]+"."],b.d&&["Domar","Dá pra domar e ter um seu."],b.c&&b.co&&["Criar","Dá filhote: ofereça a comida dele a dois adultos."],b.m&&["Montar","Dá pra subir e guiar. Alguns só com sela ou depois de domar."],b.f&&["Fogo","Fogo e lava não machucam."],b.r&&["Água","Respira debaixo d'água."]].filter(Boolean);
 corpo+=secao("Como ele é",fatos.length?`<dl class="poderes">${fatos.map(([a,t])=>`<dt>${a}</dt><dd>${t}</dd>`).join("")}</dl>${bicho(id).i&&!bicho(id).s&&(v[0]||v[1])?`<p class="nota-r">Os números são os de perto do spawn. Longe dele, ficam maiores: ${chip("mecanica","perigo-0")}</p>`:""}`:"");
 corpo+=secao("O que come",b.co&&b.co.length?grade(b.co.map(i=>chip("item",i)),12,"chips"):"");
 corpo+=secMora("criatura",id,chefe?"Como enfrentar":"Como funciona");
 const junto=chefe&&chefe[1]&&MEC[chefe[1]]&&!moraEm(chefe[1]);
 if(junto||chefe&&BT_CHEFES.includes(id))corpo+=secao(junto?"Como enfrentar":"Batalhas",`<div class="chips">${junto?chip("mecanica",chefe[1]):""}${BT_CHEFES.includes(id)?`<a class="chip" href="${BASE}batalhas?chefe=${encodeURIComponent(id)}">${ic("minecraft:netherite_sword",22)}Batalhas contra ele</a>`:""}</div>`);
 if(BT_PREMIO[id])corpo+=secao("Prêmio em esmeraldas",`<p>Vencendo em grupo, os três primeiros do placar ganham ${btPaga(id)} ${chip("item","minecraft:emerald","esmeraldas")}. Conta o dano, a cura nos amigos e o que cada um segurou dos golpes.</p>`);
 const mao="naturalist:"+id.split(":")[1];if(mao in D.items&&nomeItem(mao)===n)corpo+=secao("Pegar na mão",`<p>${esc(D.how[mao]||"Vira item no inventário.")}</p><div class="chips">${chip("item",mao)}</div>`);
 const so=(X.solta[id]||[]).filter(([i])=>!(c.dr||[]).some(d=>d[0]===i));
 corpo+=secao("O que deixa",(c.dr&&c.dr.length?tabelaSaque(c.dr):"")+(so.length?`<ul class="destinos">${so.map(([i,t])=>`<li>${ic(i,40)}<div>${chip("item",i)}<p>${esc(t||D.how[i]||"")}</p></div></li>`).join("")}</ul>`:"")||`<p>Nada na lista de saque dele, fora a experiência. ${b.t?"Se estiver segurando ou vestindo algo, às vezes larga.":""}</p>`);
 for(const o of X.outros.filter(o=>o[2]==="c:"+id&&!o[0].startsWith("heroi-")))corpo+=secao(esc(o[1]),`<p class="nota-r">${esc(o[3])}</p>${tabelaSaque(o[4])}`);
 const her=X.outros.filter(o=>o[2]==="c:"+id&&o[0].startsWith("heroi-"));if(her.length)corpo+=secao("Presentes de herói",`<p class="nota-r">${esc(her[0][3])}</p>${her.map(o=>`<details class="bau"><summary>${sv("baixo")}<span>${esc(o[1].split(": ")[1].replace(/^./,x=>x.toUpperCase()))}</span><small>${o[4].length} ${o[4].length>1?"itens":"item"}</small></summary><div class="dentro"><div>${tabelaSaque(o[4])}</div></div></details>`).join("")}`);
 const bs=c.b||[];if(bs.length){const dims={};for(const b of bs)(dims[(X.biomas[b]||{}).d||"overworld"]||=[]).push(b);
  const pb=Object.fromEntries(bs.map(x=>[x,pesoBioma(x,id)])),tem=bs.some(x=>pb[x]);
  corpo+=secao(`Onde nasce <small>${bs.length} ${bs.length>1?"biomas":"bioma"}</small>`,(tem?`<p class="nota-r">Dos lugares onde é mais comum pros mais raros. A porcentagem é a parte dele entre os bichos do mesmo tipo daquele bioma.</p>`:"")+Object.entries(dims).map(([d,l])=>`<h3>${DIMN[d]}</h3>${grade(l.sort((a,b)=>(pb[b]?pb[b][0]:0)-(pb[a]?pb[a][0]:0)||nomeB(a).localeCompare(nomeB(b))).map(b=>`<a class="linha" href="${url.bioma(b)}">${faixaBioma(b,"mini")}<span>${esc(nomeB(b))}</span>${pb[b]?`<small>${pct(pb[b][0])}</small>`:""}</a>`),18)}`).join(""))}
 if(c.s&&c.s.length)corpo+=secao("Em estruturas",`<p class="nota-r">Aparece dentro dessas estruturas, já na hora em que elas são geradas ou num spawner.</p>${grade(c.s.map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),18)}`);
 if(!bs.length&&!(c.s||[]).length&&!chefe)corpo+=secao("Onde nasce",`<p>Não nasce sozinho em nenhum bioma.${CRI[id]?" Como ele aparece está explicado lá em cima.":""}</p>`);
 if(ns==="minecraft")corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(c.e.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(c.e)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 return cabeca(n,c.e,[[url.cat("criaturas"),"Criaturas"],chefe?[url.cat("chefes"),"Chefes"]:null,[null,n]].filter(Boolean),icC(id,72))+`<div class="artigo${BX.has(id)?" com3d":""}">${infobox(n,BX.has(id)?`<figure class="retrato m3" data-m3="${esc(id)}">${foto(id,200)}</figure>`:`<span class="retrato">${foto(id,200)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("criaturas"),"Criaturas"],chefe?[url.cat("chefes"),"Chefes"]:null,[url.mod(ns),modDe(ns)]])}

function pEstrutura(id){
 const e=X.estruturas[id];if(!e)return pNada();const ns=id.split(":")[0],n=nomeE(id);
 const r=raro(id),on=ondeE(id),t=TIPOE.find(t=>t[0]===tipoE(id)),fam=familiaDe(id).filter(x=>x!==id),ms=melhorSaque(id);
 const linhas=[["Tipo",`<a href="${url.cat("estruturas")}?aba=${t[0]}">${t[1]}</a>`],["Onde",e.d.map(d=>DIMN[d]).join(", ")],["Altura",on],["Raridade",r&&r.n],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["Na bússola",`<span lang="en">${esc(e.e)}</span>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=`<p class="lead">${esc(n)} é uma estrutura ${e.d.includes("overworld")?"do mundo normal":e.d.includes("nether")?"do Nether":e.d.includes("abismo")?"do Abismo":"do End"}${ns!=="minecraft"?`, do ${esc(modDe(ns))}`:""}. Pra achar, a ${chip("item","explorerscompass:explorerscompass")} aponta a mais próxima: procure por <b lang="en">${esc(e.e)}</b> na lista dela.</p>`;
 if(r)corpo+=secao("É difícil de achar?",`<p>${esc(r.x)}</p>`);
 corpo+=secao("O melhor do saque",ms.length?`<ul class="g-saque longo">${ms.slice(0,8).map(([i,c,b])=>`<li>${linkSaque(i,28)}<small>${pct(c)}, ${esc(b)}</small></li>`).join("")}</ul>`:"");
 corpo+=secao("Onde aparece",`<p class="nota-r">Em ${e.b.length} ${e.b.length>1?"biomas":"bioma"}.</p>${grade(e.b.map(b=>chip("bioma",b)),18)}`);
 corpo+=secao("Outras versões",fam.length?`<div class="chips">${fam.map(x=>chip("estrutura",x)).join("")}</div>`:"");
 corpo+=secao("Criaturas",e.m.length?`<div class="chips">${e.m.filter(m=>!SEM_PAGINA.includes(m)).map(m=>chip("criatura",m)).join("")}</div>`:"");
 corpo+=secao("Já posto lá dentro",(e.i||[]).length?`<p class="nota-r">Em moldura, estante, barril ou baú que já vem montado. A estrutura sorteia suas partes, então nem tudo aparece em toda vez.</p>${grade(e.i.slice().sort((a,b)=>valeItem(b)-valeItem(a)||nomeItem(a).localeCompare(nomeItem(b))).map(i=>chip("item",i)),18,"chips")}`:"");
 const ls=e.l.filter(l=>(X.baus[l]||[]).length),rots=rotulosBau(ls);
 if(ls.length){corpo+=`<section class="sec"><h2>Saque completo</h2><p class="nota-r">Cada lista é um tipo de baú (ou de pote e areia suspeita) que aparece aqui.${rots.some(r=>r.startsWith("Vault"))?" Vault pede chave e abre uma vez por jogador.":""}${rots.some(r=>r.startsWith("Prêmio"))?" Prêmio do trial spawner sai quando vocês matam tudo que ele solta.":""}</p>${ls.map((l,k)=>{const its=X.baus[l];return its.length?`<details class="bau"${k<1?" open":""}><summary>${sv("baixo")}<span>${esc(rots[k])}</span><small>${its.length} ${its.length>1?"itens":"item"}</small></summary><div class="dentro"><div>${tabelaSaque(its,"bau")}</div></div></details>`:""}).join("")}</section>`}
 return cabeca(n,e.e,[[url.cat("estruturas"),"Estruturas"],[null,n]],ic(t[2],56))+`<div class="artigo">${infobox(n,`<span class="grande">${ic(t[2],80)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("estruturas"),"Estruturas"],[url.mod(ns),modDe(ns)]])}
/* rótulo em português de cada lista (vem do dados.json); repetidos na mesma página ganham número */
const rotulosBau=ls=>{const r=ls.map(l=>X.rotulos[l]||"Baú"),tot={},vez={};r.forEach(x=>tot[x]=(tot[x]||0)+1);return r.map(x=>tot[x]>1?`${x} ${vez[x]=(vez[x]||0)+1}`:x)};

function pBioma(id){
 const b=X.biomas[id];if(!b)return pNada();const ns=id.split(":")[0];
 const clima=b.d==="overworld"?climaB(b):"",chuva=!b.c?"Não chove":b.t<.15?"Neva":"Chove";
 const linhas=[["Onde",DIMN[b.d]],["Clima",clima],["Tempo",b.d==="overworld"?chuva:""],["Minério",(b.esp||[]).map(x=>x==="ouro"?"Mais ouro que o normal":"Tem esmeralda").join("<br>")],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=`<p class="lead">${esc(b.n)} é um bioma ${b.d==="overworld"?"do mundo normal":b.d==="nether"?"do Nether":b.d==="abismo"?"do Abismo":"do End"}${ns!=="minecraft"?`, do ${esc(modDe(ns))}`:""}. A ${chip("item","naturescompass:naturescompass")} aponta o mais próximo.</p>`;
 if(BIOMA_X[id])corpo+=BIOMA_X[id].map(p=>`<p>${texto(p)}</p>`).join("");
 const [sc,se]=soAqui(id);
 corpo+=secao("Só existe aqui",sc.length+se.length?`<div class="chips">${sc.map(c=>chip("criatura",c)).join("")}${se.map(x=>chip("estrutura",x)).join("")}</div>`:"");
 const CATB={monster:"Monstros",creature:"Animais",water_creature:"Aquáticos",water_ambient:"Peixes",underground_water_creature:"Aquáticos de caverna",axolotls:"Aquáticos de caverna",ambient:"Ambiente",misc:"Outros"},tab=new Set();
 const vem=Object.keys(CATB).concat(Object.keys(b.sp||{}).filter(k=>!CATB[k])).map(k=>{const l=((b.sp||{})[k]||[]),tot=l.reduce((a,x)=>a+x[1],0),m={};for(const[e,w,x,y]of l)if(X.criaturas[e]&&!SEM_PAGINA.includes(e)){tab.add(e);const o=m[e]||=[0,x,y];o[0]+=w/tot;o[1]=Math.min(o[1],x);o[2]=Math.max(o[2],y)}
  const it=Object.entries(m).sort((a,b)=>b[1][0]-a[1][0]);return it.length?`<h3>${CATB[k]||"Outros"}</h3><table class="saque spawn"><thead><tr><th>Criatura</th><th>Bando</th><th>Chance</th></tr></thead><tbody>${it.map(([e,[c,x,y]])=>`<tr><td>${chip("criatura",e)}</td><td>${qtd(x,y)}</td><td>${barra(c,1,pct(c))}</td></tr>`).join("")}</tbody></table>`:""}).join("");
 const solto=bichosDe(id).filter(e=>!tab.has(e));
 corpo+=secao("Criaturas",vem||solto.length?(vem?'<p class="nota-r">Chance de cada um no sorteio entre os bichos do mesmo tipo. Alguns ainda dependem de outra coisa, como o lugar, a luz ou a hora.</p>':"")+vem+(solto.length?`<h3>Também aparecem</h3><div class="chips">${solto.map(e=>chip("criatura",e)).join("")}</div>`:""):"");
 corpo+=secMora("bioma",id,"O que tem lá");
 const est=estruturasDe(id);
 corpo+=secao(`Estruturas <small>${est.length}</small>`,est.length?TIPOE.map(([t,n])=>{const l=est.filter(x=>tipoE(x)===t).sort((a,c)=>nomeE(a).localeCompare(nomeE(c)));return l.length?`<h3>${n}</h3>${grade(l.map(x=>`<a class="linha" href="${url.estrutura(x)}"><span>${esc(nomeE(x))}</span>${raro(x)?`<small>${raro(x).n}</small>`:""}</a>`),10)}`:""}).join(""):"");
 return cabeca(b.n,b.e,[[url.cat("biomas"),"Biomas"],[null,b.n]],faixaBioma(id))+`<div class="artigo">${infobox(b.n,faixaBioma(id,"larga"),linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("biomas"),"Biomas"],[url.mod(ns),modDe(ns)]])}

function pEncanto(id){
 const e=X.encantos[id];if(!e)return pNada();const ns=id.split(":")[0];
 const onde=[e.mesa?"Mesa de encantamento e Infusor":"",e.tes?"Tesouro: só achando no mundo ou comprando":"",e.mal?"Maldição":""].filter(Boolean).join("<br>")||"Só de outro jeito (baú, troca ou item especial)";
 const linhas=[["Nível máximo",ROMANO[e.max]||e.max],["Onde sai",onde],["Mod",`<a href="${url.mod(ns)}">${esc(modDe(ns))}</a>`],["ID",`<code>${esc(id)}</code>`]];
 let corpo=e.x?`<p class="lead">${esc(e.x)}</p>`:`<p class="lead">Encantamento ${ns==="minecraft"?"do Minecraft normal":"do "+esc(modDe(ns))}.</p>`;
 if(e.x&&ns!=="wither")corpo+=`<p class="nota-r">No jogo, segure <kbd>Shift</kbd> no tooltip do livro pra ver essa explicação.</p>`;
 corpo+=secMora("encanto",id,"Como usar");
 corpo+=secao("Quanto dá em cada nível",tabelaNiveis(e));
 corpo+=secao("Vai em",`<ul class="etiq">${vaiEm(e).map(p=>gEtiq(ic(p[0],22)+esc(p[1]),"item")).join("")}</ul>${grade(e.it.filter(i=>!i.startsWith("#")).map(i=>slot(i)),24)}`);
 corpo+=secao("Não combina com",e.exc.some(x=>X.encantos[x])?`<div class="chips">${e.exc.filter(x=>X.encantos[x]).map(x=>chip("encanto",x)).join("")}</div>`:"");
 if(ns==="minecraft")corpo+=`<p class="externo"><a href="https://minecraft.wiki/w/${encodeURIComponent(e.e.replace(/ /g,"_"))}" target="_blank" rel="noopener">Ver ${esc(e.e)} na Minecraft Wiki ${sv("fora")}</a></p>`;
 return cabeca(e.n,e.e,[[url.cat("encantos"),"Encantamentos"],[null,e.n]],ic("minecraft:enchanted_book",56))+`<div class="artigo">${infobox(e.n,`<span class="grande">${ic("minecraft:enchanted_book",64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("encantos"),"Encantamentos"],[url.mod(ns),modDe(ns)]])}

function pMecanica(id){
 const m=MEC[id];if(!m)return pNada();
 const itens=[...new Set([...(m.x+m.como+m.aviso).matchAll(/\[\[([^\]|]+)/g)].map(x=>x[1]))].filter(i=>!/^(c|e|b|n|m|cat):/.test(i));
 const irmas=Object.values(MEC).filter(o=>o.cap===m.cap&&o.id!==id);
 const chefes=CHEFES.filter(c=>c[1]===id&&X.criaturas[c[0]]);
 const E=EXTRA_MEC[id];let corpo=`<p class="lead">${E?E.abre:texto(m.x)}</p>`;
 if(m.como&&!E)corpo+=`<div class="caixa como">${sv("como")}<div><b>Como faz</b><p>${texto(m.como)}</p></div></div>`;
 if(m.aviso&&!E)corpo+=`<div class="caixa cuida">${sv("cuida")}<div><b>Cuidado</b><p>${texto(m.aviso)}</p></div></div>`;
 corpo+=secAltar(altarDe(id));
 corpo+=secTabela(id)+(E?E.corpo():"");
 corpo+=secao(chefes.length>1?"Criaturas":"Criatura",chefes.length?`<div class="chips">${chefes.map(c=>chip("criatura",c[0])).join("")}</div>`:"");
 corpo+=secao("Itens citados",grade(itens.map(i=>slot(i)),30));
 corpo+=secao("Mais sobre "+m.capN.toLowerCase(),`<div class="chips">${irmas.map(o=>chip("mecanica",o.id)).join("")}</div>`);
 const todas=Object.values(MEC),mk=todas.findIndex(o=>o.id===id),viz=o=>o&&[url.mecanica(o.id),o.t];corpo+=vizinhas(viz(todas[mk-1]),viz(todas[mk+1]));
 const linhas=[...(E?E.ficha:[]),["Assunto",`<a href="${url.cat("cap-"+m.cap)}">${esc(m.capT)}</a>`],["No Manual",`<a href="${SITE}#${m.cap}">Capítulo ${esc(m.capN)} ${sv("fora")}</a>`]];
 return cabeca(m.t,"",[[url.cat("mecanicas"),"Mecânicas"],[url.cat("cap-"+m.cap),m.capN],[null,m.t]],ic(m.ic,56))+`<div class="artigo" style="--c:${m.cor}">${infobox(m.t,`<span class="grande">${ic(m.ic,64)}</span>`,linhas)}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("mecanicas"),"Mecânicas"],[url.cat("cap-"+m.cap),m.capT]])}

function pMod(ns){
 const nome=modDe(ns);
 const its=Object.keys(D.items).filter(i=>i.startsWith(ns+":")),cs=CRIS().filter(i=>i.startsWith(ns+":")),es=Object.keys(X.estruturas).filter(i=>i.startsWith(ns+":")),bs=Object.keys(X.biomas).filter(i=>i.startsWith(ns+":")),ns2=Object.keys(X.encantos).filter(i=>i.startsWith(ns+":"));
 if(!its.length&&!cs.length&&!es.length&&!bs.length&&!ns2.length)return pNada();
 let corpo=(MODX[ns]?`<p class="lead">${esc(MODX[ns][1])}</p>`:"")+`<p${MODX[ns]?"":' class="lead"'}>Tudo que o ${esc(nome)} traz pro jogo${[its.length&&fmt(its.length)+" itens",cs.length&&cs.length+" criaturas",es.length&&es.length+" estruturas",bs.length&&bs.length+" biomas",ns2.length&&ns2.length+" encantamentos"].filter(Boolean).length?": "+[its.length&&fmt(its.length)+(its.length>1?" itens":" item"),cs.length&&cs.length+(cs.length>1?" criaturas":" criatura"),es.length&&es.length+(es.length>1?" estruturas":" estrutura"),bs.length&&bs.length+(bs.length>1?" biomas":" bioma"),ns2.length&&ns2.length+(ns2.length>1?" encantamentos":" encantamento")].filter(Boolean).join(", "):""}.</p>`;
 corpo+=secao("Criaturas",cs.length?`<div class="chips">${cs.sort((a,b)=>nomeC(a).localeCompare(nomeC(b))).map(c=>chip("criatura",c)).join("")}</div>`:"");
 corpo+=secao("Itens",grade(its.map(i=>slot(i)),96));
 corpo+=secao("Encantamentos",ns2.length?`<div class="chips">${ns2.map(e=>chip("encanto",e)).join("")}</div>`:"");
 corpo+=secao("Biomas",bs.length?grade(bs.map(b=>chip("bioma",b)),40):"");
 corpo+=secao("Estruturas",es.length?grade(es.sort((a,b)=>nomeE(a).localeCompare(nomeE(b))).map(s=>`<a class="linha" href="${url.estrutura(s)}">${sv("casa")}<span>${esc(nomeE(s))}</span></a>`),30):"");
 return cabeca(nome,"",[[url.cat("mods"),"Mods"],[null,nome]])+`<div class="artigo so">${`<div class="corpo">${corpo}</div>`}</div>`}

/* listas de categoria: filtro na hora e, onde faz sentido, abas */
function pCategoria(c,q){
 if(c==="proprios")return pProprios();if(c==="chefes")return pChefes();if(GUIAS[c])return pGuia(c,q);
 if(!c.startsWith("cap-")||!CATS[c])return pNada();
 const cap=c.slice(4),C=CATS[c],ms=Object.values(MEC).filter(m=>m.cap===cap),caps=CH.filter(x=>x[7].some(Boolean)),k=caps.findIndex(x=>x[0]===cap);
 return`${migalha([[url.cat("mecanicas"),"Mecânicas"],[null,C.t]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic(C.ic,44)}</span><h1>${esc(C.t)}</h1><p class="sub">${esc(C.d)}</p></header>
 <nav class="indice" aria-label="Nesta página">${ms.map(m=>`<a href="#${m.id}" data-ir="${m.id}">${ic(m.ic,22)}${esc(m.t)}</a>`).join("")}</nav>
 <div class="caps">${ms.map(m=>`<article class="cap" id="${m.id}"><h2>${ic(m.ic,36)}<a href="${url.mecanica(m.id)}">${esc(m.t)}</a></h2><p>${texto(m.x)}</p>${m.como?`<div class="caixa como">${sv("como")}<div><b>Como faz</b><p>${texto(m.como)}</p></div></div>`:""}${m.aviso?`<div class="caixa cuida">${sv("cuida")}<div><b>Cuidado</b><p>${texto(m.aviso)}</p></div></div>`:""}</article>`).join("")}</div>${vizinhas(caps[k-1]&&[url.cat("cap-"+caps[k-1][0]),caps[k-1][4]],caps[k+1]&&[url.cat("cap-"+caps[k+1][0]),caps[k+1][4]])}`}
const vizinhas=(a,b)=>`<nav class="vizinhas" aria-label="Continuar lendo">${a?`<a href="${a[0]}"><small>Anterior</small><b>${esc(a[1])}</b></a>`:"<span></span>"}${b?`<a class="prox" href="${b[0]}"><small>Próxima</small><b>${esc(b[1])}</b></a>`:""}</nav>`;
function pProprios(){return`${migalha([[null,"Feitos pro pack"]])}<header class="titulo"><h1>Feitos pro pack</h1><p class="sub">Mods escritos só pra este pack, pra deixar o jogo com os amigos melhor.</p></header><div class="cards largos">${PROPRIOS.map(p=>`<article class="card texto"><header>${ic(p[3],44)}<b>${esc(p[0])}</b></header><p>${esc(p[1])}</p><div class="chips">${p[2].map(x=>{const[t,i]=ref(x);return chip(t,i)}).join("")}</div></article>`).join("")}</div>`}

function pBusca(q){const r=busca(q,80);
 return`${migalha([[null,"Busca"]])}<header class="titulo"><h1>${q?`Resultados pra "${esc(q)}"`:"Buscar"}</h1><p class="sub">${q?(r.length?`${r.length===80?"Os 80 melhores":r.length} ${r.length>1?"resultados":"resultado"}.`:"Nada encontrado. Tente outro nome, em português ou inglês, ou só o começo da palavra."):""}</p></header><form class="busca grandona" id="busca-pagina" role="search"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV.lupa}</svg><input type="search" name="q" value="${esc(q)}" placeholder="Buscar na wiki" aria-label="Buscar na wiki" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sug-pagina"><div class="sug" id="sug-pagina" role="listbox"></div></form><div class="resultados">${r.map(o=>`<a class="card" href="${hrefDe(o)}">${icDe(o,36)}<span><b>${esc(o.n)}</b><small>${esc(subDe(o))}${o.b&&o.b!==o.a?` · <i lang="en">${esc(o.e)}</i>`:""}</small></span></a>`).join("")}</div>`}

function pInicio(){
 const T=o=>Object.keys(o).length,it=c=>GUIAS[c]().itens().length;
 const guias=[["criaturas",CRIS().length,"Vida, dano, o que deixa, onde nasce, quem dá pra domar e montar."],["chefes",CHEFES.length,"Como chamar cada um, quanta vida tem e a recompensa."],["estruturas",familias().length,"Onde fica, se é rara, quem mora lá e o melhor do baú."],["biomas",T(X.biomas),"As cores, o clima e o que só existe em cada um."],
  ["tool",it("tool"),"Dano, rapidez, durabilidade e poder de cada arma."],["classes",Object.keys(CLASSE).length,"As habilidades, a recarga e a árvore de cada uma."],["comparador",T(W.cj),"Conjuntos lado a lado, com o bônus de cada um."],["qualidades",7,"De Comum a Único: o que muda e a chance de sair.","tipos de item"],["encantos",T(X.encantos),"O que faz e quanto dá em cada nível."],
  ["food",it("food"),"Quanto enche, quanto dura e o efeito."],["pocoes",pocoes().length,"O ingrediente e a base de cada uma."],["efeitos",efeitosU().length,"O que faz e o que dá cada um."],["villagers",T(TRAB),"A bancada e tudo que cada um vende e compra."],["itens",T(D.items),"Tudo que os mods trazem, com receita e uso."],["mecanicas",T(MEC),"O que funciona diferente, por assunto."],["mods",listaMods().length,"O que cada mod traz pro jogo."]];
 const hoje=new Date(),dia=Math.floor(hoje/864e5),dest=CHEFES[dia%CHEFES.length][0],destC=X.criaturas[dest];
 const lk=x=>{const[t,i]=ref(x);return chip(t,i)};
 return`<section class="capa"><div class="capa-b" aria-hidden="true">${CAPA.map(c=>foto(c,170)).join("")}</div><div class="capa-in"><p class="sobre">Wiki do modpack</p><h1>Tudo que tem em Netheria</h1><p class="sub">Como fazer cada item, onde fica cada estrutura, o que cada chefe deixa e o que mudou do Minecraft normal.</p>
 <form class="busca grandona" id="busca-capa" role="search"><svg class="sv" viewBox="0 0 24 24" aria-hidden="true">${SV.lupa}</svg><input type="search" name="q" placeholder="Ex.: mochila, golem de pedra-negra, wildfire, panela" aria-label="Buscar na wiki" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="sug-capa"><div class="sug" id="sug-capa" role="listbox"></div></form></div></section>
 <section class="guias"><div class="cabecalho"><h2>O que você quer ver?</h2></div><div class="guias-g">${guias.map(([k,n,d,r])=>`<a class="guia-c" href="${url.cat(k)}">${ic(CATS[k].ic,44)}<span><b>${esc(CATS[k].t)}</b><small>${esc(d)}</small></span><em>${fmt(n)}${r?` ${r}`:""}</em></a>`).join("")}</div></section>
 <section class="atalhos" aria-label="Ajuda rápida">${Object.entries(AJUDA_P).reverse().map(([k,p])=>`<a href="${BASE}${k}">${ic(p[2],34)}<span><b>${p[0]}</b><small>${{entrar:"Instalar e jogar com a galera",teclas:"O que cada uma faz",comandos:"O que dá pra digitar no chat",loja:"Vender, comprar e o leilão"}[k]}</small></span></a>`).join("")}</section>
 <section class="passos"><div class="cabecalho"><h2>Primeiros passos pra quem só jogou o Minecraft normal</h2><p>As dez coisas que mais mudam. Leia antes de sair explorando.</p></div><ol>${PASSOS.map((p,k)=>`<li><span class="n">${k+1}</span><div><h3>${esc(p[0])}</h3><p>${texto(p[1])}</p><div class="chips">${p[2].map(lk).join("")}</div></div></li>`).join("")}</ol></section>
 <section class="portais"><h2>Por assunto</h2><div class="grade-p">${PORTAIS.map(p=>`<article class="portal"><header>${ic(p[2],40)}<div><h3>${esc(p[1])}</h3><p>${esc(p[3])}</p></div></header><div class="chips">${p[4].map(lk).join("")}</div></article>`).join("")}</div></section>
 <section class="faixa">${destC?`<article class="destaque"><p class="sobre">Chefe do dia</p><a href="${url.criatura(dest)}" class="dest-l">${icC(dest,72)}<span><b>${esc(nomeC(dest))}</b><small>${esc(modDe(dest.split(":")[0]))}</small></span></a>${CRI[dest]?`<p>${puro(CRI[dest][0])}</p>`:destC.x?`<p>${esc(destC.x[0])}</p>`:""}</article>`:""}
 <article class="destaque"><p class="sobre">Feitos pro pack</p><p>Arena, eco de quem morreu, chat novo e mais: coisas que só existem aqui.</p><div class="chips">${chip("cat","proprios","Ver os mods feitos pro pack")}</div></article>
 <article class="destaque"><p class="sobre">Sem ideia do que procurar?</p><p>Abra uma página qualquer e descubra alguma coisa nova.</p><a class="botao" href="${BASE}aleatoria" data-aleatoria>${sv("dado")} Página aleatória</a></article></section>`}

function pNada(){return`<div class="nada-pag"><h1>Essa página não existe</h1><p>Pode ser que o nome tenha mudado ou que isso não esteja no pack. Tente a busca lá em cima.</p><a class="botao" href="${BASE}">Voltar pro começo</a></div>`}

/* ---------------------------------------------------------------- armaduras: dados de cada conjunto e o comparador */
const PECA=["Cabeça","Peito","Pernas","Pés"],CLASSES=["Guerreiro","Paladino","Ladino","Arqueiro","Mago","Sacerdote","Enxofre","Engenheiro","Guardião","Monge","Ninja","Tritão","Mutante"];
const ARM={};
function armadura(k){
 if(ARM[k])return ARM[k];const ps=W.cj[k],h=ps.filter(Boolean),a=ARMADURAS[k],jogo=D.jogo[h[0]],tot={};let classe=a&&a[1]||"",ef=a?a[2].slice():[];
 if(!a){const m=(D.desc[h[0]]||"").match(/Armadura de (\w+)/);classe=m?frase(m[1]):"";if(!CLASSES.includes(classe))classe="";
  for(const[x,b]of jogo&&jogo[1]||[])ef.push(bonus(x,b));if(!ef.length&&h.length===1&&D.desc[h[0]]&&!/^Chapéu/.test(D.desc[h[0]]))ef.push(["Vestindo",D.desc[h[0]].charAt(0).toLowerCase()+D.desc[h[0]].slice(1)])}
 for(const i of h)for(const[t,v,op]of(W.it[i]||{}).a||[])if(ATR[t]){const c=t+"|"+(op==="+"?"+":"%");tot[c]=Math.round(((tot[c]||0)+v)*1e4)/1e4}
 const soma=t=>tot[t+"|+"]||0,ds=h.map(i=>W.it[i].d||0);
 return ARM[k]={k,ps,h,n:W.cjn[k]||a&&a[0]||nomeItem(h[0]),classe,ef,tot,arm:soma("armor"),dur:soma("armor_toughness"),emp:soma("knockback_resistance"),usos:Math.min(...ds),ds,enc:Math.max(...h.map(i=>W.it[i].v||0)),fogo:h.every(i=>(W.it[i]||{}).f),mod:h[0].split(":")[0],
  conj:ef.some(e=>/^Com \d/.test(e[0])),extras:Object.entries(tot).filter(([c])=>!/^(armor|armor_toughness|knockback_resistance)\|/.test(c)).map(([c,v])=>{const[t,op]=c.split("|");return[ATR[t],valor(t,v,op),v,c]})}}
/* quanto passa de um golpe de 20 (10 corações), pela conta do pack (mod armadura, docs/45): igual à do jogo até 20 pontos efetivos,
   depois cada ponto ajuda cada vez menos, até 90%. A dureza segura a armadura contra golpe forte */
const efetiva=x=>x<=20?x:20+2.5*(1-Math.exp(-(x-20)/20));
const passa=(a,g=20)=>g*(1-efetiva(Math.max(a.arm/5,a.arm-4*g/(a.dur+8)))/25);
/* de que bicho vem o conjunto: quem deixa a peça ou o material próprio dela. Material do Minecraft fica de fora (ferro cai de golem de ferro
   e não faz da armadura de ferro uma armadura de golem), e saque de grupo também */
const vemDe=a=>a.vem||(a.vem=(()=>{if(a.mod==="minecraft")return[];const m=[...new Set([...a.h,...a.h.flatMap(i=>receitasDe(i).flatMap(r=>[...(r.g||[]).flat(),...(r.i||[])])).filter(x=>x!=null).flatMap(variantes)])].filter(i=>i&&!i.startsWith("minecraft:"));
 return m.map(i=>[i,Object.keys(X.criaturas).filter(c=>!SEM_PAGINA.includes(c)&&(X.criaturas[c].dr||[]).some(d=>d[0]===i))]).filter(x=>x[1].length)})());
const efeitos=a=>a.ef.length?`<dl class="ef">${a.ef.map(([q,x])=>`<dt${/^Com \d/.test(q)?' class="cj"':""}>${esc(q)}</dt><dd>${esc(frase(x))}</dd>`).join("")}</dl>`:"";
const barra=(v,max,rot)=>`<span class="barrinha" style="--v:${Math.min(1,v/max)}"><i></i></span><b>${rot??n1(v)}</b>`;
/* bloco do conjunto dentro da página de uma peça */
function blocoConjunto(k,atual){const a=armadura(k),varias=a.h.length>1;
 return`<div class="conjunto"><header><b>${esc(a.n)}</b>${a.classe?`<small>${esc(a.classe)}</small>`:""}</header>${varias?`<div class="fila">${a.h.map(i=>i===atual?`<span class="slot atual" title="Esta peça">${ic(i,34)}</span>`:slot(i)).join("")}</div>`:""}
 ${varias?`<ul class="placar mini"><li><b>${n1(a.arm)}</b><span>Armadura total</span></li>${a.dur?`<li><b>${n1(a.dur)}</b><span>Dureza total</span></li>`:""}${a.extras.slice(0,4).map(([x,v])=>`<li><b>${v}</b><span>${esc(x)}</span></li>`).join("")}</ul>`:""}
 ${efeitos(a)||(varias?'<p class="nota-r">Vestir as 4 peças não dá efeito extra: vale a soma dos números.</p>':"")}<a class="botao" href="${url.cat("comparador")}?c=${encodeURIComponent(k)}">${sv("balanca")}Comparar com outra</a></div>`}

const ORDENS={arm:["Armadura",a=>a.arm*100+a.dur],dur:["Dureza",a=>a.dur*100+a.arm],usos:["Durabilidade",a=>a.usos],enc:["Encantabilidade",a=>a.enc],nome:["Nome",null]};
const MAXC=4;let AC={c:[],cl:"",ef:"",q:"",o:"arm",tp:""};
function pArmaduras(q){
 AC={c:(q.get("c")||"").split(",").filter(k=>W.cj[k]).slice(0,MAXC),cl:CLASSES.includes(q.get("classe"))||q.get("classe")==="livre"?q.get("classe"):"",ef:q.get("efeito")||"",q:q.get("q")||"",o:ORDENS[q.get("ordem")]?q.get("ordem"):"arm",tp:q.get("tipo")||""};
 const bt=(g,v,t)=>`<button type="button" data-af="${g}" data-v="${v}" aria-pressed="${AC[g]===v}">${t}</button>`;
 return`${migalha([[url.cat("arm"),"Armaduras"],[null,"Comparador"]])}<header class="titulo"><h1>Comparador de armaduras</h1><p class="sub">Marque até ${MAXC} pra ver lado a lado. Os números são do conjunto inteiro, sem encantamento e sem a qualidade do item.</p></header>
 <section id="lado" aria-live="polite"></section>
 <div class="af"><input type="search" id="af-q" value="${esc(AC.q)}" placeholder="Nome, classe, efeito ou bicho" aria-label="Filtrar armaduras" autocomplete="off">
 <div class="seg" role="group" aria-label="Classe">${bt("cl","","Todas")}${CLASSES.map(c=>bt("cl",c,c)).join("")}${bt("cl","livre","Sem classe")}</div>
 <div class="seg" role="group" aria-label="Tipo">${bt("tp","","Tudo")}${bt("tp","conj","Conjuntos")}${bt("tp","solta","Peças soltas")}</div>
 <div class="seg" role="group" aria-label="Efeito">${bt("ef","","Com ou sem efeito")}${bt("ef","sim","Com efeito")}${bt("ef","conj","Efeito de conjunto")}</div>
 <label class="ordem">Ordenar por <select id="af-o">${Object.entries(ORDENS).map(([k,v])=>`<option value="${k}"${k===AC.o?" selected":""}>${v[0]}</option>`).join("")}</select></label><span id="af-n" role="status"></span></div>
 <div id="af-l" class="armas"></div>
 <div class="bandeja" id="bandeja" hidden></div>`}
function listaArm(){
 const ps=palavras(norm(AC.q)),l=Object.keys(W.cj).map(armadura).filter(a=>{
  if(AC.cl&&(AC.cl==="livre"?a.classe:a.classe!==AC.cl))return false;if(AC.tp&&(AC.tp==="conj")!==(a.h.length>1))return false;if(AC.ef==="sim"&&!a.ef.length||AC.ef==="conj"&&!a.conj)return false;
  a.f||(a.f=norm([a.n,a.classe,modDe(a.mod),a.ef.flat().join(" "),a.extras.map(x=>x[0]).join(" "),...a.h.map(nomeItem),...a.h.map(enItem),...vemDe(a).flatMap(([i,cs])=>[nomeItem(i),enItem(i),...cs.flatMap(c=>[nomeC(c),X.criaturas[c].e])])].join(" ")));return ps.every(t=>a.f.includes(t))});
 const f=ORDENS[AC.o][1];return l.sort((a,b)=>f?f(b)-f(a)||a.n.localeCompare(b.n):a.n.localeCompare(b.n))}
/* no cartão do comparador: o que o cristal faz com o conjunto, partindo dele ou chegando nele */
function cristaisArm(a){const lk=i=>`<a class="cristal" href="${url.item(i)}">${ic(i,20)}${esc(nomeItem(i))}</a>`,conj=i=>armadura(reverso().conj[i]),um=l=>[...new Map(l).values()];
 const feito=um(a.h.flatMap(feitaCristal).map(r=>[reverso().conj[variantes(r.i[1])[0]],r])),vai=um(a.h.flatMap(melhorias).filter(r=>ehCristal(variantes(r.i[2])[0])).map(r=>[reverso().conj[r.o[0]],r]));
 return feito.map(r=>{const b=conj(variantes(r.i[1])[0]);return`<div class="cr"><p>${lk(variantes(r.i[2])[0])} na armadura <b><a href="${url.item(b.h[0])}">${esc(b.n)}</a></b> faz esta</p>${listaMuda(b.h,a.h)}</div>`}).join("")
  +vai.map(r=>{const b=conj(r.o[0]);return`<div class="cr"><p>${lk(variantes(r.i[2])[0])} transforma em <b><a href="${url.item(b.h[0])}">${esc(b.n)}</a></b></p>${listaMuda(a.h,b.h)}${efeitos(b)}</div>`}).join("")}
function cartaoArm(a){const on=AC.c.includes(a.k);
 return`<article class="arma${on?" marcada":""}" data-k="${a.k}"><div class="arma-i">${a.ps.map((i,p)=>i?slot(i):a.h.length>1?`<span class="slot vazio" title="Sem peça de ${PECA[p].toLowerCase()}"></span>`:"").join("")}</div>
 <div class="arma-t"><h3>${esc(a.n)}</h3><p>${[a.classe||"Sem classe",a.h.length>1?"":PECA[a.ps.indexOf(a.h[0])],esc(modDe(a.mod))].filter(Boolean).join(" · ")}</p>${vemDe(a).length?`<p>Vem de ${[...new Set(vemDe(a).flatMap(x=>x[1]))].slice(0,3).map(c=>`<a href="${url.criatura(c)}">${esc(nomeC(c))}</a>`).join(", ")}</p>`:""}</div>
 <div class="arma-n"><div title="Armadura total"><span>Armadura</span>${barra(a.arm,26)}</div><div title="Dureza total"><span>Dureza</span>${barra(a.dur,16)}</div><div title="Durabilidade da peça mais fraca"><span>Durabilidade</span>${barra(a.usos,752,fmt(a.usos))}</div></div>
 <div class="arma-e">${a.extras.length?`<ul class="atrs">${a.extras.map(([x,v])=>`<li><b>${v}</b> ${esc(x.toLowerCase())}</li>`).join("")}</ul>`:""}${a.emp?`<ul class="atrs"><li><b>+${n1(a.emp*100)}%</b> resistência a empurrão</li></ul>`:""}${efeitos(a)}${cristaisArm(a)}</div>
 <button type="button" class="marca" data-marca="${a.k}" aria-pressed="${on}">${sv(on?"certo":"mais")}<span>${on?"Na comparação":"Comparar"}</span></button></article>`}
/* nome da linha com o (i) que explica: mouse em cima, toque ou Tab */
const ajuda=t=>{const x=AJUDA[t.replace(/ \((?:fixo|%)\)$/,"")];return`<span class="rot">${t}${x?`<button type="button" class="info-i" data-ajuda="${esc(x)}" data-nome="${esc(t)}" aria-label="O que é ${esc(t)}: ${esc(x)}">i</button>`:""}</span>`};
/* tabela lado a lado: o melhor de cada linha fica destacado */
function ladoALado(){
 const as=AC.c.map(armadura);if(!as.length)return"";
 const linha=(t,f,melhor,mostra)=>{const v=as.map(f);if(v.every(x=>!x))return"";const alvo=melhor&&as.length>1&&new Set(v).size>1?(melhor==="menor"?Math.min(...v):Math.max(...v)):null;return`<tr><th scope="row">${ajuda(t)}</th>${v.map((x,k)=>`<td${alvo!==null&&x===alvo?' class="melhor"':""}>${x||melhor==="menor"?mostra?mostra(x,as[k]):n1(x):'<span class="zero">-</span>'}</td>`).join("")}</tr>`};
 const chaves=[...new Set(as.flatMap(a=>a.extras.map(x=>x[3])))].sort();
 return`<div class="lado"><div class="rola"><table style="--n:${as.length}"><thead><tr><td></td>${as.map(a=>`<th scope="col"><button type="button" class="tira" data-marca="${a.k}" aria-label="Tirar ${esc(a.n)} da comparação">${sv("xis")}</button><span class="fila">${a.h.map(i=>slot(i)).join("")}</span><b>${esc(a.n)}</b><small>${esc(a.classe||modDe(a.mod))}</small></th>`).join("")}</tr></thead><tbody>
 ${linha("Armadura",a=>a.arm,"maior")}${linha("Dureza",a=>a.dur,"maior")}${linha("Golpe de 20 vira",a=>Math.round(passa(a)*10)/10,"menor")}${linha("Resistência a empurrão",a=>a.emp,"maior",x=>`+${n1(x*100)}%`)}${linha("Durabilidade",a=>a.usos,"maior",x=>fmt(x))}${linha("Encantabilidade",a=>a.enc,"maior")}
 ${chaves.map(c=>linha(ATR[c.split("|")[0]]+(c.startsWith("spell_power:healing")&&chaves.filter(x=>x.startsWith("spell_power:healing")).length>1?c.endsWith("+")?" (fixo)":" (%)":""),a=>(a.extras.find(x=>x[3]===c)||[])[2]||0,"maior",(x,a)=>a.extras.find(y=>y[3]===c)[1])).join("")}
 <tr><th scope="row">${ajuda("Na lava")}</th>${as.map(a=>`<td>${a.fogo?"Não queima":"Queima"}</td>`).join("")}</tr>
 <tr class="ef-l"><th scope="row">${ajuda("Efeito")}</th>${as.map(a=>`<td>${efeitos(a)||'<span class="zero">Nenhum</span>'}</td>`).join("")}</tr>
 <tr class="ef-l"><th scope="row">${ajuda("Como conseguir")}</th>${as.map(a=>`<td><ul class="pecas">${a.h.map(i=>{const j=jeitos(i);return`<li><a href="${url.item(i)}">${esc(nomeItem(i))}</a><small>${receitasDe(i)[0]?esc(gasta(receitasDe(i)[0])):j.length?esc(j[0][1]+": "+j[0][2].charAt(0).toLowerCase()+j[0][2].slice(1)):esc(D.how[i]||"Veja na página")}</small></li>`}).join("")}</ul></td>`).join("")}</tr></tbody></table></div></div>`}
function ligaArmaduras(){
 const l=$("#af-l");if(!l)return;const bj=$("#bandeja"),lado=$("#lado");
 const grava=()=>{const u=new URLSearchParams();if(AC.c.length)u.set("c",AC.c.join(","));if(AC.cl)u.set("classe",AC.cl);if(AC.tp)u.set("tipo",AC.tp);if(AC.ef)u.set("efeito",AC.ef);if(AC.q)u.set("q",AC.q);if(AC.o!=="arm")u.set("ordem",AC.o);const s=u.toString().replace(/%3A/g,":").replace(/%2C/g,",");history.replaceState(null,"",url.cat("comparador")+(s?"?"+s:""))};
 const lista=()=>{const x=listaArm();l.innerHTML=x.length?x.map(cartaoArm).join(""):'<p class="nada">Nenhuma armadura com esse filtro. Tire um dos filtros ou mude o nome.</p>';$("#af-n").textContent=`${x.length} de ${Object.keys(W.cj).length}`};
 const comp=()=>{const tinha=!!lado.firstChild;lado.innerHTML=ladoALado();if(!tinha&&lado.firstChild)lado.firstChild.classList.add("abrindo");
  const n=AC.c.length;bj.innerHTML=n?`<span class="fila">${AC.c.map(k=>`<button type="button" data-marca="${k}" title="Tirar ${esc(armadura(k).n)}" aria-label="Tirar ${esc(armadura(k).n)}">${ic(armadura(k).h[Math.min(1,armadura(k).h.length-1)],32)}</button>`).join("")}</span><span class="bj-t">${n===1?"Marque mais uma pra comparar":`${n} na comparação`}</span><button type="button" class="botao" data-ir="lado">Ver lado a lado</button>`:"";bj.hidden=!n;bandeja()};
 const bandeja=()=>{if(!bj.isConnected)return;const r=lado.getBoundingClientRect();bj.classList.toggle("sumida",!AC.c.length||r.bottom>140)};
 removeEventListener("scroll",ligaArmaduras.s);ligaArmaduras.s=bandeja;addEventListener("scroll",bandeja,{passive:true});
 main.onclick=e=>{
  const f=e.target.closest("[data-af]");if(f){AC[f.dataset.af]=f.dataset.v;$$(`[data-af="${f.dataset.af}"]`,main).forEach(b=>b.setAttribute("aria-pressed",b===f));lista();grava();return}
  const m=e.target.closest("[data-marca]");if(!m)return;const k=m.dataset.marca,i=AC.c.indexOf(k);
  if(i>=0)AC.c.splice(i,1);else{if(AC.c.length>=MAXC){const t=$(".bj-t",bj);if(t){t.textContent=`Cabem só ${MAXC}. Tire uma antes.`;bj.classList.remove("sumida","treme");void bj.offsetWidth;bj.classList.add("treme")}return}AC.c.push(k)}
  const antes=lado.offsetHeight,y=scrollY;comp();if(lado.getBoundingClientRect().top<0)scrollTo({top:y+lado.offsetHeight-antes,behavior:"instant"});
  const c=$(`.arma[data-k="${k}"]`,l);if(c){const on=AC.c.includes(k);c.classList.toggle("marcada",on);const b=$(".marca",c);b.setAttribute("aria-pressed",on);b.innerHTML=sv(on?"certo":"mais")+`<span>${on?"Na comparação":"Comparar"}</span>`}
  grava();bandeja()};
 $("#af-q").oninput=e=>{AC.q=e.target.value;lista();grava()};$("#af-o").onchange=e=>{AC.o=e.target.value;lista();grava()};
 lista();comp()}

/* ---------------------------------------------------------------- qualidades do Tiered (X.qualidades, de tools/wiki_dados.py)
   Sorteio igual ao do mod (ModifierUtils.getRandomAttributeIDFor): ao nascer (craft, baú, aldeão, bicho) só entra peso maior
   que 0, então Único nunca sai; na reforja todo peso ganha +1 (o Único fica com 1) e os maiores que metade do maior perdem 10%
   (reforgeModifier 0.9). Com jogador, os pesos acima de um terço do maior perdem 2% por ponto de Sorte. Conta em float, igual ao Java */
const RAR=[["unique","Único","#e35fe0"],["legendary","Legendário","#e8a317"],["epic","Épico","#a23fc4"],["rare","Raro","#4b6fe8"],["uncommon","Incomum","#2e9b3e"],["common","Comum","#8d9590"]];
const QG=[["melee_weapons","Espadas","minecraft:diamond_sword","Vale na mão principal."],["all_armor","Armaduras","minecraft:diamond_chestplate","Vale por peça: com as 4 peças, os números somam 4 vezes."],["ranged_weapons","Arcos e bestas","minecraft:bow","Vale na mão principal ou na segunda mão."],["all_tools","Ferramentas","minecraft:diamond_pickaxe","Machado, picareta, pá e enxada. Vale na mão principal."],["shields","Escudos","minecraft:shield","Vale na mão principal ou na segunda mão."],["elytra","Elytra","minecraft:elytra","Vale vestida no peito."],["fishing_rod","Vara de pesca","minecraft:fishing_rod","Vale na mão principal ou na segunda mão."]];
const QATR={durable:"Durabilidade",crit_chance:"Chance de crítico",luck:"Sorte",block_interaction_range:"Alcance pra quebrar e pôr bloco",entity_interaction_range:"Alcance de ataque",dig_speed:"Velocidade de mineração",range_attack_damage:"Dano à distância"};
const qNome=t=>QATR[t]||ATR[t]||bonito(t);
const qValor=(t,op,v)=>(v>0?"+":"")+(op?n1(v*100)+"%":n1(v)+(t==="max_health"?` (${n1(Math.abs(v)/2)} coraç${Math.abs(v)===2?"ão":"ões"})`:t.endsWith("interaction_range")?" bloco"+(Math.abs(v)>=2?"s":""):""));
const F=Math.fround;
function qChances(g,sorte,reforja){
 const l=X.qualidades[g].q.filter(x=>reforja||x.w>0),w=l.map(x=>reforja?Math.max(1,x.w+1):x.w);
 if(reforja&&w.length>2){const m=Math.max(...w);for(let i=0;i<w.length;i++)if(w[i]>Math.trunc(m/2))w[i]=Math.max(1,Math.trunc(F(w[i]*F(.9))))}
 {const m=Math.max(...w),f=Math.max(0,F(1-F(F(.02)*sorte)));for(let i=0;i<w.length;i++)if(w[i]>Math.trunc(m/3))w[i]=Math.max(1,Math.trunc(F(w[i]*f)))}
 const tot=w.reduce((a,b)=>a+b,0),out={};l.forEach((x,i)=>out[x.id]=tot>0?w[i]/tot:1/l.length);return out}
const qPorc=c=>!c?"nunca":(c*100>=10?n1(Math.round(c*1000)/10):(Math.round(c*10000)/100).toLocaleString("pt-BR"))+"%";
let QC={g:"melee_weapons",s:0};
function pQualidades(q){
 QC={g:X.qualidades[q.get("tipo")]?q.get("tipo"):"melee_weapons",s:Math.max(-10,Math.min(30,parseInt(q.get("sorte"))||0))};
 return`${migalha([[null,"Qualidades dos itens"]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("minecraft:anvil",44)}</span><h1>Qualidades dos itens</h1><p class="sub">Arma, armadura, ferramenta, escudo, elytra e vara nascem com uma qualidade sorteada, de Comum a Único. Aqui estão todas, com o que cada uma muda e a chance de sair.</p></header>
 <div class="q-como"><div><b>Ao nascer</b><p>Item feito na bancada, achado em baú, comprado de aldeão ou largado por bicho já vem com qualidade, de Comum a Legendário. <strong>Único nunca sai assim.</strong></p></div>
 <div><b>Na reforja</b><p>Na bigorna (ou na melhoria de bigorna da mochila), aba de reforja: o item, um ${chip("item","minecraft:amethyst_shard")} e o material que a tela pede. Sorteia de novo, e só aqui sai o <strong>Único</strong>. Depois que vira Único, a reforja trava pra você não perder.</p></div>
 <div><b>Sorte ajuda</b><p>Cada ponto do atributo Sorte tira 2% do peso das qualidades mais comuns, e as raras ficam um pouco mais fáceis. Mexa na Sorte abaixo pra ver a conta.</p></div></div>
 <div class="q-barra"><div class="seg" role="group" aria-label="Tipo de item">${QG.map(([g,t,i])=>`<button type="button" data-qg="${g}" aria-pressed="${g===QC.g}">${ic(i,22)}${t}</button>`).join("")}</div>
 <label class="q-sorte">Sorte <input type="range" id="q-s" min="-10" max="30" step="1" value="${QC.s}"><output id="q-sv">${QC.s}</output></label></div>
 <div id="q-l" aria-live="polite"></div>`}
function listaQ(){
 const g=QC.g,G=QG.find(x=>x[0]===g),qs=X.qualidades[g].q,cn=qChances(g,QC.s,false),cr=qChances(g,QC.s,true);
 const soma=(c,r)=>qs.filter(x=>x.r===r).reduce((a,x)=>a+(c[x.id]||0),0);
 const tab=`<div class="q-tab"><table><thead><tr><th scope="col">Qualidade</th><th scope="col">Ao nascer</th><th scope="col">Na reforja</th></tr></thead><tbody>${RAR.filter(r=>qs.some(x=>x.r===r[0])).map(([r,n,c])=>`<tr style="--q:${c}"><th scope="row"><i class="q-pt"></i>${n}</th><td>${qPorc(soma(cn,r))}</td><td>${qPorc(soma(cr,r))}</td></tr>`).join("")}</tbody></table><p class="nota-r">${esc(G[3])}${QC.s?` Conta feita com Sorte ${QC.s}.`:""}</p></div>`;
 return tab+RAR.map(([r,n,c])=>{const l=qs.filter(x=>x.r===r);if(!l.length)return"";
  return`<section class="q-rar" style="--q:${c}"><h2><i class="q-pt"></i>${n}<small>${l.length} ${l.length>1?"variações":"variação"}</small></h2><div class="q-cards">${l.map((x,k)=>`<article class="q-card"><header><b>${n} ${ROMANO[k+1]}</b><span title="Chance dessa variação a cada reforja">${qPorc(cr[x.id])} na reforja</span></header><ul>${x.a.slice().sort((a,b)=>(b[2]>0)-(a[2]>0)).map(([t,op,v])=>`<li class="${v>0?"bom":"ruim"}"><b>${qValor(t,op,v)}</b> ${esc(qNome(t).toLowerCase())}</li>`).join("")}</ul></article>`).join("")}</div></section>`}).join("")}
function ligaQualidades(){
 const l=$("#q-l");if(!l)return;
 const grava=()=>{const u=new URLSearchParams();if(QC.g!=="melee_weapons")u.set("tipo",QC.g);if(QC.s)u.set("sorte",QC.s);const s=u.toString();history.replaceState(null,"",BASE+"qualidades"+(s?"?"+s:""))};
 const desenha=anima=>{l.innerHTML=listaQ();if(anima&&!calmo){l.classList.remove("abrindo");void l.offsetWidth;l.classList.add("abrindo")}};
 main.onclick=e=>{const b=e.target.closest("[data-qg]");if(!b)return;QC.g=b.dataset.qg;$$("[data-qg]",main).forEach(x=>x.setAttribute("aria-pressed",x===b));desenha(true);grava()};
 $("#q-s").oninput=e=>{QC.s=+e.target.value;$("#q-sv").textContent=QC.s;desenha(false);grava()};
 desenha(false)}

/* ---------------------------------------------------------------- rotas */
function rota(caminho=onde()[0],pergunta=onde()[1]){
 const p=rel(decodeURIComponent(caminho)).replace(/^#?\/wiki\/?/,"").replace(/\/$/,""),q=new URLSearchParams(pergunta);
 const [tipo,...r]=p.split("/"),id=r.length>1?r[0]+":"+r.slice(1).join("/"):r[0];
 let h,t="Wiki de Netheria",ativo="";
 try{
  if(!tipo)h=pInicio();
  else if(tipo==="item"){h=pItem(id);t=nomeItem(id)}
  else if(tipo==="criatura"){h=pCriatura(id);t=nomeC(id)}
  else if(tipo==="estrutura"){h=pEstrutura(id);t=nomeE(id)}
  else if(tipo==="grupo"){h=pGrupo(id);t=nomeTag("#"+id)}
  else if(tipo==="bioma"){h=pBioma(id);t=nomeB(id)}
  else if(tipo==="encantamento"){h=pEncanto(id);t=nomeN(id)}
  else if(tipo==="mecanica"&&urlMora(r[0])){const u=urlMora(r[0]);history.replaceState(null,"",u);return rota(u,"")}
  else if(tipo==="mecanica"){h=pMecanica(r[0]);t=(MEC[r[0]]||{}).t||t}
  else if(tipo==="mod"){h=pMod(r[0]);t=modDe(r[0])}
  else if(tipo==="categoria"){h=pCategoria(r[0]||"",q);t=(CATS[r[0]]||{t:"Feitos pro pack"}).t;ativo=r[0]}
  else if(tipo==="armaduras"){h=pArmaduras(q);t="Comparador de armaduras"}
  else if(tipo==="qualidades"&&X.qualidades){h=pQualidades(q);t="Qualidades dos itens"}
  else if(tipo==="batalhas"){h=pBatalhas(q);t="Batalhas"}
  else if(tipo==="batalha"&&r[0]){h=pBatalha(r[0]);t="Batalha"}
  else if(tipo==="classe"){h=pClasse(r[0]);t=SKN[r[0]]||t}
  else if(tipo==="villager"){h=pVila(r[0]);t=Object.keys(TRAB).find(n=>slug(n)===r[0])||t}
  else if(AJUDA_P[tipo]){h=AJUDA_P[tipo][1]();t=AJUDA_P[tipo][0]}
  else if(tipo==="busca"){h=pBusca(q.get("q")||"");t="Busca"}
  else if(tipo==="aleatoria"){const l=indice().filter(x=>x.p>=2),o=l[Math.floor(Math.random()*l.length)];history.replaceState(null,"",hrefDe(o));return rota(hrefDe(o),"")}
  else h=pNada();
 }catch(e){console.error(e);h=pNada()}
 document.title=t===("Wiki de Netheria")?t:t+" · Wiki de Netheria";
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
 const anc=e.target.closest("[data-ir]");if(anc){const alvo=document.getElementById(anc.dataset.ir);if(alvo){e.preventDefault();alvo.scrollIntoView({behavior:calmo?"instant":"smooth",block:"start"});alvo.classList.add("pisca");setTimeout(()=>alvo.classList.remove("pisca"),1200)}return}
 const ab=e.target.closest("[data-abre]");if(ab){const r=document.getElementById(ab.dataset.abre);r.hidden=false;r.classList.add("abrindo");ab.remove();return}
 const aba=e.target.closest("[data-aba]");if(aba){const box=aba.closest("[data-receitas]");$$("[data-aba]",box).forEach(b=>b.setAttribute("aria-selected",b===aba));$$(".receita",box).forEach((p,k)=>p.hidden=k!==+aba.dataset.aba);return}
 const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
 const u=new URL(a.href,location.href);if(OFF){if(u.pathname===location.pathname&&u.hash.startsWith(BASE)){e.preventDefault();some();vai(u.hash)}return}if(u.origin!==location.origin||!u.pathname.startsWith(BASE))return;
 e.preventDefault();some();vai(u.pathname+u.search+u.hash)});
if(OFF)addEventListener("hashchange",()=>{if(!location.hash||location.hash.startsWith("#/"))mostra()});else addEventListener("popstate",()=>mostra(false));

/* nome de item, bicho ou estrutura no meio de um texto vira link sozinho, uma vez por parágrafo. Palavra solta e comum
   (NAO_LIGA) fica de fora; nome de duas palavras ou mais entra sempre. Vale o nome da tela, o português e o do jogo */
const NAO_LIGA=new Set("terra ar agua lava areia pedra vidro livro mapa cama porta placa bau barril tapete corda osso linha papel vaca porco gato lobo cavalo peixe abelha musgo gelo neve argila luz arco escudo flecha balde carvao trigo ovo couro pena tijolo folha tocha escada vela bigorna caldeirao bandeira quadro semente raiz galho cano sino corrente barreira estrutura bloco comida arma armadura espada machado picareta pa enxada tridente vaso pote grama flor cogumelo rosa samambaia cacto cana bambu abobora melancia cenoura batata beterraba pao bolo biscoito maca mel acucar leite sela rede isca vara runa anel colar gema estante arqueiro guardiao dragao espectro altar corrupcao dente mangueira verdejante murmurio pesadelo arbusto pelagem etiqueta mosca trouxa larva tigela cesto pega alvo laco xama".split(" "));
let NOMEL=null,NOMEX=null;
const chaveL=s=>norm(s).split(/[^a-z0-9]+/).filter(Boolean).map(w=>w.length>3?w.replace(/s$/,""):w).join(" ");
function nomesLink(){
 if(NOMEL)return NOMEL;NOMEL=new Map();NOMEX=new Map();
 const poe=(n,href,id)=>{if(!n)return;for(const x of new Set([n,PT_DE[n],PT_JOGO[n]])){if(!x)continue;const k=chaveL(x),p=k.split(" ").length;if(!k||p>6||p<2&&(k.length<3||NAO_LIGA.has(k)||NAO_LIGA.has(norm(x))))continue;if(!NOMEL.has(k))NOMEL.set(k,[href,id])}};
 for(const id of CRIS())poe(nomeC(id),url.criatura(id),"c:"+id);poe("Águia-rainha",url.criatura("zz_montanha:roc"),"c:zz_montanha:roc");
 const its=[...new Set([...Object.keys(D.items),...Object.keys(D.names),...Object.keys(X.itensExtra)])].filter(temItem).sort((a,b)=>b.startsWith("minecraft:")-a.startsWith("minecraft:"));
 for(const id of its){poe(nomeItem(id),url.item(id),id);for(const x of[nomeItem(id),PT_DE[nomeItem(id)]])if(x&&!NOMEX.has(chaveL(x)))NOMEX.set(chaveL(x),[url.item(id),id])}
 for(const id of Object.keys(X.estruturas))if(nomeE(id).includes(" "))poe(nomeE(id),url.estrutura(id),"e:"+id);
 for(const id of its)if(enItem(id).includes(" "))poe(enItem(id),url.item(id),id);
 return NOMEL}
const BLOCOL="p,dd,li,td,th,h3,.estacao,.g-jt,.nota,.passo";
/* regra da wiki: item, bicho ou estrutura que aparece na tela sempre leva até a página dele. Ícone solto vira link;
   título de cartão e nome da bancada seguem o ícone do lado; nome no meio do texto, pelo ligaNomes */
const paginaDe=i=>!i?"":i.startsWith("c:")?X.criaturas[i.slice(2)]?url.criatura(i.slice(2)):"":temItem(i)?url.item(i):"";
const poeA=(el,href,rot)=>{const a=document.createElement("a");a.href=href;if(rot){a.className="ic-a";a.setAttribute("aria-label",rot);el.replaceWith(a);a.append(el)}else{a.className="auto";a.append(...el.childNodes);el.append(a)}};
function ligaTudo(raiz,eu){
 for(const i of $$(".ic[data-i]",raiz)){const id=i.dataset.i,h=paginaDe(id);if(!h||id===eu||i.closest("a,button,summary,label,select,h1,.ic-topo,.quadro,.atual,.grande,.loja-g"))continue;
  const li=i.closest(".destinos li,.estacao"),r=li&&$(li.matches("li")?"b":"span",li);
  if(r&&!$("a",r)&&(li.matches("li")||chaveL(r.textContent).includes(chaveL(nomeItem(id)))))poeA(r,h);
  poeA(i,h,id.startsWith("c:")?nomeC(id.slice(2)):nomeItem(id))}
 ligaNomes(raiz,eu)}
const euAgora=()=>{const o=(OFF?location.hash:location.pathname).split("/").slice(-3),p={item:"",criatura:"c:",estrutura:"e:"}[o[0]];return p===undefined?"":p+o[1]+":"+o[2]};
/* filtro de guia, comparador e grupo aberto desenham depois: o que entrar na página passa pela mesma regra */
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1&&n.isConnected&&!n.closest("a"))ligaTudo(n,euAgora())}).observe(main,{childList:true,subtree:true});
/* palavra comum (Ovo, Areia) só é o item quando está sozinha entre vírgulas, com maiúscula, em lista de ingrediente ou etiqueta */
const LISTA=".nota-r,li.item";
function ligaNomes(raiz,eu){
 const solto=(ps,i,q,t)=>lista&&/^\p{Lu}/u.test(ps[i][0])&&/(^|[,.:])\s*$/.test(t.slice(0,ps[i].index))&&/^\s*($|[,.])/.test(t.slice(ps[i+q-1].index+ps[i+q-1][0].length));let lista=false;
 const N=nomesLink(),it=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),nos=[];
 while(it.nextNode()){const n=it.currentNode,p=n.parentElement;if(n.data.trim().length>2&&p.closest(BLOCOL)&&!p.closest("h1,h2,a,button,summary,code,select,label,nav,.chip,.obs,.externo,.loja-g,.arv b,[lang=en]"))nos.push(n)}
 for(const n of nos){
  const t=n.data,ps=[...t.matchAll(/[\p{L}\p{N}]+/gu)],fr=[];let fim=0,mudou=false;
  lista=!!n.parentElement.closest(LISTA);const bloco=n.parentElement.closest(BLOCOL),tem=new Set($$("a:not(.ic-a)",bloco).map(a=>a.getAttribute("href")));
  for(let i=0;i<ps.length;i++)for(let q=Math.min(6,ps.length-i);q>0;q--){
   const a=ps[i].index,u=ps[i+q-1],b=u.index+u[0].length,s=t.slice(a,b);if(/[.,;:!?()]/.test(s)||t[a-1]==="-"||t[b]==="-"&&/\p{L}/u.test(t[b+1]||""))continue;
   const m=N.get(chaveL(s))||(solto(ps,i,q,t)&&NOMEX.get(chaveL(s)));if(!m)continue;
   if(m[1]!==eu&&!tem.has(m[0])){tem.add(m[0]);fr.push(t.slice(fim,a));const l=document.createElement("a");l.href=m[0];l.textContent=s;l.className="auto";fr.push(l);fim=b;mudou=true}
   i+=q-1;break}
  if(mudou){fr.push(t.slice(fim));/* dentro de flex cada pedaço viraria uma coluna */if(n.isConnected&&/flex|grid/.test(getComputedStyle(n.parentElement).display)){const x=document.createElement("span");x.append(...fr);n.replaceWith(x)}else n.replaceWith(...fr)}}}

/* depois de desenhar: buscas, filtro, receitas que giram, abrir e fechar baú com animação */
let giro=null;
function ligaPagina(){
 main.onclick=null;ligaGuia();
 ligaTudo(main,euAgora());
 for(const f of $$("form.busca",main))ligaBusca(f);
 const fi=$("#filtro");if(fi){const cards=$$("#cards .card"),conta=$("#conta");const f=()=>{const q=palavras(norm(fi.value));let n=0;for(const c of cards){const ok=q.every(t=>c.dataset.f.includes(t));c.hidden=!ok;if(ok)n++}conta.textContent=q.length?`${n} de ${cards.length}`:""};fi.addEventListener("input",f)}
 ligaArmaduras();ligaQualidades();ligaBatalhas();ligaAltares();ligaCopia();ligaLoja();
 for(const f of $$("[data-m3]",main)){const id=f.dataset.m3;mob3d(f,OFF?WIKI_OFF.m[id]:BASE+"3d/"+id.replace(":","__")+".bin"+V("3d"),nomeC(id),calmo,sv)}
 clearInterval(giro);let k=0;giro=setInterval(()=>{k++;for(const s of $$(".slot[data-v]",main)){if(s.matches(":hover,:focus-visible"))continue;const v=JSON.parse(s.dataset.v),id=v[k%v.length],q=$(".qt",s);s.href=url.item(id);s.dataset.dica=id;s.innerHTML=ic(id,s.classList.contains("grande")?44:34)+(q?q.outerHTML:"")}},1400);
 for(const d of $$("details.bau",main)){const s=$("summary",d);s.addEventListener("click",e=>{if(calmo)return;e.preventDefault();if(d.open){d.classList.add("fechando");setTimeout(()=>{d.open=false;d.classList.remove("fechando")},180)}else{d.open=true}})}}

/* dica com o nome ao passar o mouse nos ícones */
const dica=$("#dica");const some=()=>{dica.classList.remove("on")};
const mostraDica=(s,html)=>{const r=s.getBoundingClientRect();dica.innerHTML=html;dica.style.left=Math.min(innerWidth-dica.offsetWidth-8,Math.max(8,r.left+r.width/2-dica.offsetWidth/2))+"px";dica.style.top=(r.top>120?r.top-dica.offsetHeight-8:r.bottom+8)+"px";dica.classList.add("on")};
const dicaAjuda=b=>mostraDica(b,`<b>${esc(b.dataset.nome)}</b><span>${esc(b.dataset.ajuda)}</span>`);
document.addEventListener("pointerover",e=>{const b=e.target.closest("[data-ajuda]"),s=e.target.closest("[data-dica]:not(.chip)");if(e.pointerType==="touch"||!b&&!s){some();return}if(b){dicaAjuda(b);return}const id=s.dataset.dica;mostraDica(s,`<b>${esc(nomeItem(id))}</b>${numeros(id).slice(0,4).map(x=>`<em>${x[0]} ${x[1]}</em>`).join("")}${D.desc[id]?`<span>${esc(D.desc[id].length>140?D.desc[id].slice(0,137)+"...":D.desc[id])}</span>`:""}`)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-ajuda]");if(b)dicaAjuda(b)});
document.addEventListener("focusin",e=>{if(e.target.matches("[data-ajuda]:focus-visible"))dicaAjuda(e.target)});
document.addEventListener("focusout",e=>{if(e.target.matches("[data-ajuda]"))some()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")some()});
addEventListener("scroll",()=>{const b=document.activeElement;if(b&&b.matches("[data-ajuda]:focus-visible")&&dica.classList.contains("on"))dicaAjuda(b);else some()},{passive:true,capture:true});
document.addEventListener("pointerout",e=>{if(e.target.closest("[data-dica]:not(.chip),[data-ajuda]"))some()});
addEventListener("scroll",some,{passive:true});

/* tema claro e escuro, o mesmo do Manual */
const bt=$("#tema");const poeTema=()=>{const n=raiz.dataset.theme==="dark";bt.innerHTML=sv(n?"sol":"lua");bt.setAttribute("aria-label",n?"Usar tema claro":"Usar tema escuro");bt.title=bt.getAttribute("aria-label");$("meta[name=theme-color]").content=n?"#111a1b":"#fbfcf8"};
bt.onclick=()=>{raiz.classList.add("mudando");raiz.dataset.theme=raiz.dataset.theme==="dark"?"light":"dark";guarda.poe("tema",raiz.dataset.theme);poeTema();setTimeout(()=>raiz.classList.remove("mudando"),300)};poeTema();
/* nomes em português de gamer ou em inglês: a escolha fica guardada e a página abre de novo com os nomes trocados */
{const bn=$("#nomes");if(bn){bn.dataset.l=NOMES_EN?"en":"pt";bn.setAttribute("aria-pressed",String(NOMES_EN));
 bn.onclick=()=>{const vai=NOMES_EN?"pt":"en";bn.dataset.l=vai;bn.setAttribute("aria-pressed",String(vai==="en"));guarda.poe("nomes",vai);
  setTimeout(()=>{raiz.classList.add("trocando");setTimeout(()=>location.reload(),calmo?0:160)},calmo?0:200)}}}
/* "/" foca a busca */
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();$("#q-topo").focus()}});

/* junta o que veio do jogo com o que o Manual já tem, e tira do saque o item que não existe nesta versão */
function junta(k){
 k.itens.forEach((i,n)=>IX.set(i,n));k.bichos.forEach((i,n)=>BX.set(i,n));
 for(const[i,v]of Object.entries(W.nomes))X.itensExtra[i]=v;
 const nao=new Set(W.nao);for(const i of nao)delete X.itensExtra[i];for(const l in X.baus)X.baus[l]=X.baus[l].filter(d=>!nao.has(d[0]));for(const c of Object.values(X.criaturas))if(c.dr)c.dr=c.dr.filter(d=>!nao.has(d[0]));for(const e of Object.values(X.encantos))e.it=e.it.filter(i=>!nao.has(i));
 for(const t in W.tags)D.tags[t]=W.tags[t];D.recipes=D.recipes.concat(W.rec,NA_MAO,W.us.rec);
 for(const[c,d]of CAI)if(X.criaturas[c])(X.criaturas[c].dr||=[]).push(d);
 X.mods.zz_montanha="Montanha da Tormenta";X.mods.zz_selva="Selva do Rei";X.mods.zz_abismo="Abismo";X.mods.zz_ignar="Ignar";X.mods.zz_enxame="Rainha do Enxame";X.mods.zz_trono="Trono do Dragão";X.mods.zz_jarl="Jarl Quebra-Gelo";X.mods.navios="Navios";X.mods.boteco="Boteco";
 for(const[i,n]of[...Object.entries(APELIDO),...Object.entries(W.nomes).map(([i,v])=>[i,v[0]])])if(D.names[i]||i in APELIDO)D.names[i]=n;
 nomesDoPack()}

/* Nomes: em português do jeito que gamer fala (TERMOS, no conteudo.js; encantamento sempre em inglês) ou, com o botão
   PT/EN da barra, todos com o nome original em inglês. O inglês (.e, D.en) nunca muda: é ele que vai no link da Minecraft
   Wiki e na lista da bússola. PT_DE guarda o português de cada nome trocado, pro subtítulo e pra busca */
function nomesDoPack(){
 const tr=(pt,en,t)=>{if(!pt)return pt;const g=nomeGamer(pt,en,t);if(g!==pt)PT_JOGO[NOMES_EN&&en?en:g]=pt;if(!NOMES_EN||!en)return g;PT_DE[en]=g;return en};
 for(const id of new Set([...Object.keys(D.items),...Object.keys(D.names)])){const en=enItem(id);if(D.items[id])D.items[id][0]=tr(D.items[id][0],en);if(D.names[id])D.names[id]=tr(D.names[id],en)}
 for(const v of Object.values(X.itensExtra))v[0]=tr(v[0],v[1]);
 for(const[id,c]of Object.entries(X.criaturas)){c.n=tr(c.n,c.e,"criatura");if(NOMES[id])NOMES[id]=tr(NOMES[id],c.e,"criatura")}
 for(const[id,e]of Object.entries(X.estruturas)){e.n=tr(e.n,e.e,"estrutura");if(NOMES_E[id])NOMES_E[id]=tr(NOMES_E[id],e.e,"estrutura")}
 for(const b of Object.values(X.biomas))if(NOMES_EN&&b.e){PT_DE[b.e]=b.n;b.n=b.e}
 for(const e of Object.values(X.encantos)){if(e.e){e.pt=e.n;PT_DE[e.e]=e.n;e.n=e.e}}}

/* ---------------------------------------------------------------- começo */
(async()=>{
 try{
  const pega=(p,f)=>fetch(p+f+V(f)).then(r=>{if(!r.ok)throw r.status;return r.json()});
  const[d,x,w,k,u,cl]=OFF?[WIKI_OFF.d,WIKI_OFF.x,WIKI_OFF.w,WIKI_OFF.k,WIKI_OFF.u,WIKI_OFF.c]:await Promise.all([pega(RAIZ,"data.json"),pega(BASE,"dados.json"),pega(BASE,"itens.json"),pega(BASE,"icones.json"),pega(BASE,"usos.json"),pega(BASE,"classes.json")]);
  D=d;X=x;W=w;W.us=u;CL=cl;D.en=D.en||{};junta(k);montaMecanicas();montaCategorias();ligaBusca($("#busca-topo"));
  const r=new URLSearchParams(onde()[1]).get("q");if(onde()[0].startsWith("/wiki/busca")&&r)$("#q-topo").value="";
  mostra();window.chrome?.webview?.postMessage("pronta");(window.requestIdleCallback||setTimeout)(()=>indice())} /* dentro do jogo: já dá pra mostrar (docs/71) */
 catch(e){console.error(e);main.innerHTML=`<div class="nada-pag"><h1>Não deu pra abrir a wiki</h1><p>Confere a internet e recarrega a página.</p></div>`}})();
