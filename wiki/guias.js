/* Guias da wiki: as páginas de lista (criaturas, estruturas, biomas, encantamentos, armas, comida, itens, mods, mecânicas),
   no molde da página de qualidades: três quadros que explicam como funciona, abas, filtro, ordem e cartão com a informação
   inteira, sem precisar abrir. Carrega antes do wiki.js e só usa o que é dele (D, X, W, chip, ic, nomeItem...) dentro de função.
   Texto daqui segue a regra do textos.js: só o que foi conferido no jar, no jogo rodando ou no Manual. */

/* ---------------------------------------------------------------- pedaços */
const gEtiq=(t,cl="")=>`<li${cl?` class="${cl}"`:""}>${t}</li>`;
const gEtiqs=l=>{l=l.filter(Boolean);return l.length?`<ul class="etiq">${l.join("")}</ul>`:""};
const gNums=l=>{l=l.filter(Boolean);return l.length?`<ul class="g-nums">${l.map(([a,b,d])=>`<li${d?` title="${esc(d)}"`:""}><b>${b}</b><span>${a}</span></li>`).join("")}</ul>`:""};
const gLinha=(r,h)=>h?`<div class="g-l"><span>${r}</span><div>${h}</div></div>`:"";
const gIcones=(l,lim=8)=>`<span class="g-ics">${l.slice(0,lim).map(([id,tit])=>id.startsWith("c:")?`<a class="slot" href="${url.criatura(id.slice(2))}" title="${esc(nomeC(id.slice(2)))}" aria-label="${esc(nomeC(id.slice(2)))}">${icC(id.slice(2),30)}</a>`:`<a class="slot" href="${url.item(id)}" data-dica="${esc(id)}" aria-label="${esc(nomeItem(id))}">${ic(id,30)}${tit?`<span class="qt">${tit}</span>`:""}</a>`).join("")}${l.length>lim?`<small>e mais ${l.length-lim}</small>`:""}</span>`;
const gCor=(a,b)=>a.localeCompare(b,"pt-BR");
const plural=(n,a,b)=>`${fmt(n)} ${n===1?a:b}`;

/* ---------------------------------------------------------------- o que cada bicho é (W.bi, lido do jogo rodando) */
const AGUA=new Set(["water_creature","water_ambient","underground_water_creature","axolotls"]);
const ehChefe=id=>CHEFES.some(c=>c[0]===id);
const bicho=id=>(W.bi||{})[id]||{};
const abaBicho=id=>{const b=bicho(id),g=b.g||X.criaturas[id].cat;return AGUA.has(g)?"agua":g==="monster"||b.i?"monstro":"animal"};
const jeitoBicho=id=>{const b=bicho(id);return b.n?["Neutro","Só parte pra cima se você mexer com ele"]:b.i?["Hostil","Ataca você"]:null};
const xpBicho=id=>{const x=bicho(id).x;return x&&x[1]?(x[0]===x[1]?fmt(x[0]):`${fmt(x[0])} a ${fmt(x[1])}`):""};
const vidaChefe=c=>{const m=c&&c[1]&&MEC[c[1]]&&c[1]!=="chefes-12"&&c[1]!=="perigo-5"&&MEC[c[1]].x.match(/(\d[\d.]*) de vida(?! dele)/);return m&&c[2]?+m[1].replace(/\./g,""):c&&c[2]||0};
/* [vida, dano, armadura]. Chefe fica sem dano: o golpe dele é feito em código, e o número de fábrica engana */
function numBicho(id){const c=CHEFES.find(x=>x[0]===id),v=W.vida[id]||[0,0,0],refeito=id==="minecraft:ender_dragon"||id==="minecraft:wither";
 return[c&&vidaChefe(c)||(refeito?0:v[0]),c?0:v[1],refeito?0:v[2]]}
const resumoOnde=id=>{const c=X.criaturas[id],bs=c.b||[],es=c.s||[],p=[];
 if(bs.length){const d=[...new Set(bs.map(b=>(X.biomas[b]||{}).d||"overworld"))];p.push(bs.length===1?chip("bioma",bs[0]):`${bs.length} biomas ${d.map(x=>x==="overworld"?"do mundo normal":x==="nether"?"do Nether":x==="abismo"?"do Abismo":"do End").join(" e ")}`)}
 if(es.length)p.push(es.length===1?chip("estrutura",es[0]):`${es.length} estruturas`);
 return p.join(", ")||"Não nasce sozinho: veja na página"};

/* ---------------------------------------------------------------- estruturas: tipo, raridade, altura e o melhor do saque */
const TIPOE=[["vila","Vilas e cidades","minecraft:bell"],["castelo","Castelos e fortes","minecraft:stone_bricks"],["masmorra","Masmorras","minecraft:spawner"],["templo","Templos e pirâmides","minecraft:chiseled_sandstone"],["torre","Torres","minecraft:ladder"],["posto","Postos e acampamentos","minecraft:campfire"],["casa","Casas e tavernas","minecraft:oak_door"],["mina","Minas","minecraft:rail"],["navio","Navios","minecraft:oak_boat"],["cemiterio","Cemitérios","graveyard:gravestone"],["portal","Portais","minecraft:obsidian"],["ruina","Ruínas","minecraft:mossy_cobblestone"],["enfeite","Enfeites do mapa","minecraft:lantern"],["outro","Outras","minecraft:chest"]];
const REGE=[["portal",/portal/],["masmorra",/cidade ancestral|trial chambers/],["cemiterio",/cemit|tumul|tumba|mausol|cripta|catacumb|capela|caixao/],["vila",/\bvila|cidade\b|povoad|aldeia|hamlet|bramblepath|eldermoor|zweiberg|vilarejo/],["mina",/\bminas?\b|mineiro|mineracao|pedreira/],["navio",/navio|naufrag|\bbarco|destrocos no oceano/],["masmorra",/masmorra|camara|sala de monstros|covil|ninho|desafio|trial|prisao|salao do selo|saloes do selo|deposito de sculk|cidade ancestral|caverna/],["templo",/templo|piramide|santuario|altar|monumento|mesquita|catedral|igreja|monolito|mosteiro/],["torre",/torre|pinaculo|farol|agulha|mirante|vigia/],["castelo",/castelo|fort|cidadela|bastia|bastilha|mansao|solar|reduto|quartel|chateau|casarao|residencia|coliseu/],["posto",/posto|acampamento|\bbase\b|abrigo|esconderijo|sitio|tribo|arsenal|colonia|refugio|barraca|campo de treino/],["casa",/casa|casinha|barraquinha|quiosque|cabana|taverna|chale|estalagem|pousada|iglu|fazend|rancho|barraco|loja|ferreiro|serraria|celeiro|galpao|moinho|dojo|banco|apicultor|complexo|toca de hobbit|palafita|refinaria|prefeitura/],["ruina",/ruina|resto|escombro|vestigio|pilar|monte\b|meteorito|sucata/]];
/* nome que os gamers usam em inglês não casa com as palavras de cima: aí vale o nome original */
const REGEN=[["masmorra",/ancient city|dungeon|trial chamber/],["mina",/mineshaft/],["navio",/shipwreck/],["castelo",/stronghold|mansion|fortress|bastion|castle/],["posto",/outpost|camp\b/],["templo",/temple|pyramid|monument/],["vila",/village|end city/],["ruina",/ruins?\b/]];
const TE={};
function tipoE(id){if(TE[id])return TE[id];const e=X.estruturas[id],n=norm((PT_DE[nomeE(id)]||nomeE(id))+" "+(PT_DE[e.n]||e.n));
 const en=norm(e.e),f=REGE.find(([,r])=>r.test(n))||REGEN.find(([,r])=>r.test(en));let t=f?f[0]:"outro";
 if(!baus(id).length&&!e.m.length&&!["vila","portal"].includes(t))t="enfeite";
 return TE[id]=t}
const baus=id=>X.estruturas[id].l.filter(l=>(X.baus[l]||[]).length);
/* quanto o item chama atenção num baú: o que só sai em lugar bom vem primeiro */
const VALOR={"minecraft:enchanted_golden_apple":10,"minecraft:totem_of_undying":10,"minecraft:elytra":10,"minecraft:heavy_core":10,"minecraft:netherite_ingot":9,"minecraft:netherite_upgrade_smithing_template":9,"minecraft:nether_star":10,"minecraft:trident":9,"minecraft:heart_of_the_sea":8,"minecraft:ancient_debris":8,"minecraft:netherite_scrap":8,"minecraft:beacon":10,"minecraft:mace":10,"minecraft:diamond_block":9,"minecraft:diamond":7,"minecraft:ominous_trial_key":6,"minecraft:trial_key":5,"minecraft:golden_apple":6,"minecraft:enchanted_book":6,"minecraft:emerald_block":6,"minecraft:diamond_horse_armor":5,"minecraft:echo_shard":5,"minecraft:saddle":4,"minecraft:name_tag":4,"minecraft:emerald":3,"minecraft:ender_pearl":4,"minecraft:experience_bottle":4,"minecraft:shulker_shell":7,"minecraft:wither_skeleton_skull":7,"minecraft:dragon_breath":5,"minecraft:end_crystal":6};
const VALE=new Map(),valeItem=i=>{let v=VALE.get(i);if(v===undefined)VALE.set(i,v=contaVale(i));return v};
const contaVale=i=>{if(VALOR[i])return VALOR[i];if(i.startsWith("#")){const t=i.match(/loot_tier\/tier_(\d)/);return t?[2,4,6,8,9,10][t[1]]:0}const ns=i.split(":")[0],p=i.split(":")[1];if(ns==="arsenal"||ns==="relics_rpgs")return 9;if(ns==="armory_rpgs"||ns==="jewelry")return 8;if(/^netherite_/.test(p))return 8;if(/^diamond_/.test(p))return 6;if(/_smithing_template$/.test(p))return 5;if(/^music_disc/.test(p))return 4;if(ns==="minecraft")return 0;const c=(D.items[i]||[])[1];return c==="tool"||c==="arm"?7:/spell_book|scroll/.test(p)?6:c==="item"?3:0};
const NS={},nomesSaque=i=>i.startsWith("#")?NS[i]||=[nomeTag(i),...listaTag(i).map(nomeItem)].join(" "):nomeItem(i);
const ME={};
/* [[item, maior chance num baú dela, rótulo desse baú]], do mais valioso pro menos */
function melhorSaque(id){if(ME[id])return ME[id];const m={},ls=baus(id),rs=rotulosBau(ls);ls.forEach((l,k)=>{for(const d of X.baus[l]){const v=valeItem(d[0]);if(v<3)continue;if(!m[d[0]]||m[d[0]][1]<d[3])m[d[0]]=[d[0],d[3],rs[k]]}});
 return ME[id]=Object.values(m).sort((a,b)=>valeItem(b[0])-valeItem(a[0])||b[1]-a[1])}
/* raridade: distância média entre duas do mesmo tipo dentro do bioma certo (conta no tools/wiki_itens.py) */
const FAIXAR=[[900,"Comum"],[1500,"Incomum"],[2600,"Rara"],[1e9,"Muito rara"]];
function raro(id){const r=(W.ra||{})[id];if(!r)return null;if(!r[0])return{n:`${r[3]} no mundo`,d:1e6,x:`O mundo inteiro tem ${r[3]}, em anéis em volta do centro. A primeira volta começa perto de ${fmt(r[1])} blocos.`};
 return{n:FAIXAR.find(f=>r[0]<=f[0])[1],d:r[0],min:r[1],x:`Uma a cada ${fmt(r[0])} blocos, mais ou menos, dentro do bioma certo.${r[1]?` Só aparece a mais de ${fmt(r[1])} blocos do centro do mundo.`:""}`}}
const ondeE=id=>{const e=X.estruturas[id],y=e.y;if(!y)return"";const faixa=y.length>1?y[1]===y[2]?`, no Y ${y[1]}`:`, do Y ${y[1]} ao ${y[2]}`:"";
 return y[0]==="chao"?"Na superfície":y[0]==="mar"?"No fundo do mar":y[0]==="baixo"?"Debaixo da terra"+faixa:y[0]==="ceu"?`No céu, uns ${y[1]===y[2]?y[1]:y[1]+" a "+y[2]} blocos acima do chão`:frase(faixa.slice(2))};
/* variações da mesma estrutura (planície, neve, taiga...) viram um cartão só */
const baseE=n=>n.replace(/\s*\([^)]*\)/g,"").replace(/\s+\d+$/,"").trim();
let FAM=null;
function familias(){if(FAM)return FAM;const m=new Map();
 for(const id of Object.keys(X.estruturas)){const k=id.split(":")[0]+"|"+baseE(PT_DE[nomeE(id)]||nomeE(id))+"|"+tipoE(id);m.has(k)?m.get(k).push(id):m.set(k,[id])}
 return FAM=[...m.values()].map(l=>l.sort((a,b)=>gCor(nomeE(a),nomeE(b))))}
const familiaDe=id=>familias().find(f=>f.includes(id))||[id];

/* ---------------------------------------------------------------- encantamentos: onde vai e quanto dá em cada nível */
const GRE=[["espada","Armas de perto","minecraft:diamond_sword",["minecraft:diamond_sword","minecraft:diamond_axe","minecraft:mace","minecraft:diamond_spear","minecraft:trident"]],["arco","Arco e besta","minecraft:bow",["minecraft:bow","minecraft:crossbow"]],["armadura","Armadura","minecraft:diamond_chestplate",["minecraft:diamond_helmet","minecraft:diamond_chestplate","minecraft:diamond_leggings","minecraft:diamond_boots","minecraft:elytra"]],["ferramenta","Ferramentas","minecraft:diamond_pickaxe",["minecraft:diamond_pickaxe","minecraft:diamond_shovel","minecraft:diamond_hoe"]],["magia","Magia","wizards:staff_fire",["wizards:staff_fire","wizards:staff_arcane","paladins:holy_staff"]],["pesca","Vara de pesca","minecraft:fishing_rod",["minecraft:fishing_rod"]]];
const gruposN=e=>{if(!e.it.some(i=>PECAN.some(p=>p[0]===i))&&!e.it.some(i=>GRE.some(g=>g[3].includes(i))))return["outro"];const s=new Set(e.it),l=GRE.filter(g=>g[3].some(i=>s.has(i))).map(g=>g[0]);return l.length?l:["outro"]};
const PECAN=[["minecraft:diamond_sword","Espada"],["minecraft:diamond_axe","Machado"],["minecraft:diamond_spear","Lança"],["minecraft:mace","Mace"],["minecraft:trident","Tridente"],["minecraft:bow","Arco"],["minecraft:crossbow","Besta"],["wizards:staff_fire","Cajado"],["minecraft:diamond_helmet","Capacete"],["minecraft:diamond_chestplate","Peitoral"],["minecraft:diamond_leggings","Calças"],["minecraft:diamond_boots","Botas"],["minecraft:elytra","Elytra"],["minecraft:shield","Escudo"],["minecraft:diamond_pickaxe","Picareta"],["minecraft:diamond_shovel","Pá"],["minecraft:diamond_hoe","Enxada"],["minecraft:shears","Tesoura"],["minecraft:fishing_rod","Vara de pesca"]];
const vaiEm=e=>{const s=new Set(e.it),l=PECAN.filter(p=>s.has(p[0]));return l.length?l:e.it.slice(0,4).map(i=>[i,nomeItem(i)])};
const ATRN={"combat_roll:recharge":"Rolagem recarrega mais rápido","combat_roll:distance":"Distância da rolagem","combat_roll:count":"Rolagens seguidas",submerged_mining_speed:"Minerar debaixo d'água",explosion_knockback_resistance:"Resistência a empurrão de explosão",water_movement_efficiency:"Velocidade na água",mining_efficiency:"Velocidade de mineração",burning_time:"Tempo pegando fogo",oxygen_bonus:"Fôlego debaixo d'água",sweeping_damage_ratio:"Parte do dano que vai na varrida",sneaking_speed:"Velocidade agachado",flying_speed:"Velocidade de voo",block_interaction_range:"Alcance pra mexer em bloco","spell_power:lightning":"Poder de raio","spell_power:soul":"Poder de alma","spell_power:generic":"Poder de todo feitiço"};
const ATRPC=new Set(["knockback_resistance","explosion_knockback_resistance","water_movement_efficiency","sweeping_damage_ratio","sneaking_speed"]);
const nvNome=r=>r[0]==="@"?ATRN[r.slice(1)]||ATR[r.slice(1)]||"":r;
const nvValor=(r,f,v)=>{const s=v>0?"+":"";if(f==="p4")return`-${n1(v*4)}%`;if(f==="%"||ATRPC.has(r.slice(1)))return s+n1(Math.round(v*1000)/10)+"%";if(f==="s")return(v<0?"":r[0]==="A"?"":s)+n1(v)+" s";if(f==="S")return`-${n1(v)} s`;if(f==="x")return n1(v)+"x";return(f==="+"?s:"")+n1(v)+(r.endsWith("interaction_range")||r==="@combat_roll:distance"?Math.abs(v)>=2?" blocos":" bloco":"")};
function tabelaNiveis(e){const l=(e.nv||[]).filter(([r])=>nvNome(r));if(!l.length)return"";
 return`<div class="nv-rola"><table class="nv"><thead><tr>${Array.from({length:e.max},(_,k)=>`<th scope="col">${ROMANO[k+1]||k+1}</th>`).join("")}</tr></thead><tbody>${l.map(([r,f,v])=>`<tr class="nn"><th scope="rowgroup" colspan="${e.max}">${esc(nvNome(r))}</th></tr><tr>${v.map(x=>`<td>${nvValor(r,f,x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
const ondeN=e=>e.mal?["Maldição","ruim"]:e.tes?["Só no mundo","raro"]:e.mesa?["Mesa e Infusor","bom"]:["Fora da mesa","raro"];

/* ---------------------------------------------------------------- armas */
const TIPOA=[["espada","Espadas","minecraft:diamond_sword",/sword|(^|_)rapier|florete/],["claymore","Claymores","paladins:iron_claymore",/claymore/],["martelo","Martelos e maces","paladins:iron_great_hammer",/hammer|mace/],["machado","Machados","rogues:iron_double_axe",/(^|_)axe/],["adaga","Adagas e foices","rogues:iron_dagger",/dagger|sickle|knife|wrist_blade/],["lanca","Lanças, alabardas e bastões","rogues:iron_glaive",/spear|glaive|trident|bastao/],["cajado","Cajados e varinhas","wizards:staff_fire",/staff|wand/],["arco","Arcos e bestas","minecraft:bow",/bow/],["ferramenta","Ferramentas","minecraft:diamond_pickaxe",/pickaxe|shovel|hoe|shears/],["outra","Outras","minecraft:stick",/./]];
const tipoA=id=>{const p=id.split(":")[1];if(/pickaxe/.test(p))return"ferramenta";if(/skelewag/.test(p))return"espada";return TIPOA.find(t=>t[3].test(p))[0]};
function arma(id){const o=W.it[id]||{},s={dano:0,vel:0,flecha:0,puxa:0,magia:[]};
 for(const[t,v,op,onde]of o.a||[]){if(op==="+"&&onde==="mainhand"&&t==="attack_damage")s.dano=1+v;else if(op==="+"&&onde==="mainhand"&&t==="attack_speed")s.vel=4+v;else if(t==="ranged_weapon:damage")s.flecha=v;else if(t.startsWith("spell_power:")&&op==="+")s.magia.push([ATR[t]||ATRN[t],v])}
 s.dps=s.dano&&s.vel?Math.round(s.dano*s.vel*10)/10:0;return s}

/* ---------------------------------------------------------------- o motor das páginas
   guia = {ic, t, sub, como:[[título, html]], abas:[[id, nome, ícone]], filtros:[[chave, nome, [[valor, rótulo]]]], ordens:{k:[nome, compara]}, passo, ph,
           itens():[{id, abas:[...], f:{chave:valor}, x:texto da busca, grupo, h():html}], grupos:[[id, nome]], cl:classe da grade, nota} */
let GU=null;
const GUIAS={
 criaturas:()=>({ic:"alexsmobs:animal_dictionary",t:"Criaturas",sub:"Todo bicho e monstro do pack: vida, dano, o que deixa, onde nasce e se dá pra domar, criar ou montar.",ph:"Nome do bicho ou do que ele deixa",
  como:[["Longe é mais perigoso",`Os números daqui são os de perto do spawn. A cada 300 blocos os mobs ganham <strong>10% de vida, dano e proteção</strong>, e dão até o dobro de XP. ${chip("mecanica","perigo-0","Como funciona")}`],["O que deixa",`A chance é por bicho morto. ${chip("encanto","minecraft:looting")} aumenta a maioria. Bicho de spawner rende <strong>metade</strong>.`],["Domar, criar e montar",`Use os filtros abaixo. Na página de cada um tem a comida que ele aceita. Alguns têm um texto do ${chip("item","alexsmobs:animal_dictionary","Livro dos bichos")}.`]],
  abas:[["","Todas","alexsmobs:animal_dictionary"],["monstro","Monstros","minecraft:zombie_head"],["animal","Animais","minecraft:beef"],["agua","Aquáticos","minecraft:cod"],["chefe","Chefes","minecraft:wither_skeleton_skull"]],
  filtros:[["dim","Onde",[["","Qualquer lugar"],["overworld","Mundo normal"],["nether","Nether"],["end","End"],["abismo","Abismo"]]],["da","Dá pra",[["","Tudo"],["d","Domar"],["c","Criar"],["m","Montar"]]]],
  ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],vida:["Vida",(a,b)=>b.v[0]-a.v[0]],dano:["Dano",(a,b)=>b.v[1]-a.v[1]],xp:["XP",(a,b)=>b.xp-a.xp]},
  itens:()=>CRIS().map(id=>{const c=X.criaturas[id],b=bicho(id),v=numBicho(id),dims=new Set([...(c.b||[]).map(x=>(X.biomas[x]||{}).d),...(c.s||[]).flatMap(s=>X.estruturas[s].d)]),dr=[...(c.dr||[])].sort((a,b)=>valeItem(b[0])-valeItem(a[0])||b[3]-a[3]);
   return{id,n:nomeC(id),v,xp:(b.x||[0,0])[1],abas:[abaBicho(id),ehChefe(id)&&"chefe"],f:{dim:dims,da:new Set(["d","c","m"].filter(k=>b[k]))},x:nomeC(id)+" "+c.e+" "+c.n+" "+modDe(id.split(":")[0])+" "+dr.map(d=>nomeItem(d[0])).join(" "),h:()=>cartaoBicho(id,v,dr)}})}),

 estruturas:()=>({ic:"minecraft:filled_map",t:"Estruturas",sub:"Vilas, castelos, masmorras, navios: onde fica cada uma, se é difícil de achar, quem mora lá e o melhor do saque.",ph:"Nome, ou item que você quer achar no baú",cl:"g-largo",
  como:[["Como achar",`A ${chip("item","explorerscompass:explorerscompass")} aponta a mais próxima. Clique direito abre a lista, <strong>em inglês</strong>: procure pelo nome que está embaixo do título de cada cartão.`],["Raridade",`O mundo sorteia um lugar de tempos em tempos, e só vale se cair no bioma certo. A distância é a média entre duas iguais: <strong>pode dar sorte ou azar</strong>.`],["Saque",`Cada estrutura mostra o que tem de melhor e a chance <strong>por baú</strong>. Dá pra procurar pelo item: escreva "totem" ou "netherite" aí embaixo.`]],
  abas:[["","Todas","minecraft:filled_map"],...TIPOE.map(t=>t.slice(0,3))],
  filtros:[["dim","Onde",[["","Qualquer lugar"],["overworld","Mundo normal"],["nether","Nether"],["end","End"],["abismo","Abismo"]]],["tem","Com",[["","Tudo"],["bau","Baú"],["bicho","Criaturas"]]]],
  ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],saque:["Melhor saque",(a,b)=>b.s-a.s],perto:["Mais fácil de achar",(a,b)=>a.d-b.d],longe:["Mais rara",(a,b)=>(b.d<1e8?b.d:0)-(a.d<1e8?a.d:0)]},
  itens:()=>familias().map(l=>{const id=l[0],n=baseE(nomeE(id))||nomeE(id),r=l.map(raro).filter(Boolean).sort((a,b)=>a.d-b.d)[0],ms=[...new Map(l.flatMap(melhorSaque).sort((a,b)=>valeItem(b[0])-valeItem(a[0])||b[1]-a[1]).map(x=>[x[0],x])).values()];
   return{id,n:l.length>1?n:nomeE(id),d:r?r.d:1e9,s:ms.slice(0,6).reduce((a,x)=>a+valeItem(x[0])*Math.sqrt(x[1]),0),abas:[tipoE(id)],f:{dim:new Set(l.flatMap(i=>X.estruturas[i].d)),tem:new Set([l.some(i=>baus(i).length)&&"bau",l.some(i=>X.estruturas[i].m.length)&&"bicho"])},
    x:l.map(i=>nomeE(i)+" "+X.estruturas[i].e+" "+X.estruturas[i].n).join(" ")+" "+modDe(id.split(":")[0])+" "+[...new Set(l.flatMap(i=>baus(i).flatMap(b=>X.baus[b].map(d=>d[0])).concat(X.estruturas[i].i||[])))].map(nomesSaque).join(" "),h:()=>cartaoEstrutura(l,l.length>1?n:nomeE(id),r,ms)}})}),

 biomas:()=>({ic:"minecraft:grass_block",t:"Biomas",sub:"As cores são as do jogo: céu, folha, grama e água de cada um. Com o clima, os bichos e as estruturas que aparecem.",ph:"Nome do bioma, bicho ou estrutura",
  como:[["Como achar",`A ${chip("item","naturescompass:naturescompass")} aponta o bioma mais próximo: clique direito com ela na mão abre a lista.`],["Bicho de cada lugar","Cada bioma tem a própria lista de bichos. Na página dele aparece a chance de cada um nascer ali e o tamanho do bando."],["Só aqui","Quando um bicho ou uma estrutura só existe em um bioma, o cartão avisa: é o lugar certo pra procurar."]],
  abas:[["","Todos","minecraft:grass_block"],["overworld","Mundo normal","minecraft:oak_sapling"],["nether","Nether","minecraft:netherrack"],["end","End","minecraft:end_stone"],["abismo","Abismo","zz_abismo:chave"]],
  filtros:[["cl","Clima",[["","Qualquer clima"],["Frio","Frio"],["Ameno","Ameno"],["Quente","Quente"],["Muito quente","Muito quente"]]]],
  ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],bichos:["Mais criaturas",(a,b)=>b.c-a.c],est:["Mais estruturas",(a,b)=>b.e-a.e],frio:["Do mais frio pro mais quente",(a,b)=>a.t-b.t]},
  itens:()=>Object.keys(X.biomas).map(id=>{const b=X.biomas[id],cs=bichosDe(id),es=estruturasDe(id);return{id,n:nomeB(id),t:b.t??9,c:cs.length,e:es.length,abas:[b.d],f:{cl:new Set([climaB(b)])},x:nomeB(id)+" "+b.e+" "+modDe(id.split(":")[0])+" "+cs.map(nomeC).join(" ")+" "+es.map(nomeE).join(" "),h:()=>cartaoBioma(id,cs,es)}})}),

 encantos:()=>({ic:"minecraft:enchanted_book",t:"Encantamentos",sub:"O que cada um faz, quanto dá em cada nível, em que item vai, onde sai e com quem não combina.",ph:"Nome em inglês ou português, ou o que faz",cl:"g-largo",
  como:[["No Infusor",`O ${chip("item","enchantinginfuser:enchanting_infuser")} deixa <strong>escolher</strong> o encantamento e paga em níveis. ${chip("item","minecraft:bookshelf","Estantes")} em volta liberam os mais fortes.`],["Só no mundo",`Encantamento de tesouro, como ${chip("encanto","minecraft:mending")}, não sai no Infusor: só achando em baú, na pesca ou com aldeão.`],["Não combinam",`Alguns não ficam juntos no mesmo item: o cartão mostra quais. Exceção do pack: ${chip("encanto","minecraft:infinity")} e ${chip("encanto","minecraft:mending")} <strong>combinam</strong> no arco.`]],
  abas:[["","Todos","minecraft:enchanted_book"],...GRE.map(g=>g.slice(0,3)),["outro","Outros","minecraft:lead"]],
  filtros:[["on","Onde sai",[["","Qualquer lugar"],["Mesa e Infusor","Mesa e Infusor"],["Só no mundo","Só no mundo"],["Maldição","Maldição"]]]],
  ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],max:["Nível máximo",(a,b)=>b.m-a.m]},
  itens:()=>Object.entries(X.encantos).map(([id,e])=>({id,n:nomeN(id),m:e.max,abas:gruposN(e),f:{on:new Set([ondeN(e)[0]])},x:nomeN(id)+" "+(e.pt||"")+" "+e.e+" "+e.x+" "+modDe(id.split(":")[0]),h:()=>cartaoEncanto(id,e)}))}),

 tool:()=>({ic:"minecraft:diamond_sword",t:"Armas e ferramentas",sub:"Todas lado a lado: dano, golpes por segundo, durabilidade, poder especial e como conseguir. Com as do Minecraft normal no meio, pra comparar.",ph:"Nome da arma ou do poder",
  como:[["Dano por segundo","É o dano vezes os golpes por segundo: junta força e rapidez num número só. Arma pesada bate mais forte por golpe, arma leve compensa na rapidez."],["Sem contar o resto",`Os números são da arma limpa. ${chip("cat","qualidades","Qualidade")} e ${chip("cat","encantos","encantamento")} somam por cima.`],["Golpe com alcance",`Todo golpe acerta <strong>tudo no caminho</strong> da arma, e dá pra usar uma arma em cada mão. ${chip("mecanica","combate-0")} ${chip("mecanica","combate-1")}`]],
  abas:[["","Todas","minecraft:diamond_sword"],...TIPOA.map(t=>t.slice(0,3))],
  filtros:[["og","De onde",[["","Tudo"],["mod","Dos mods"],["mc","Minecraft normal"]]]],
  ordens:{dps:["Dano por segundo",(a,b)=>(b.s.dps||b.s.flecha)-(a.s.dps||a.s.flecha)],dano:["Dano por golpe",(a,b)=>(b.s.dano||b.s.flecha)-(a.s.dano||a.s.flecha)],usos:["Durabilidade",(a,b)=>b.u-a.u],nome:["Nome",(a,b)=>gCor(a.n,b.n)]},
  itens:()=>{const max={};const l=[...new Set([...Object.keys(D.items).filter(i=>D.items[i][1]==="tool"),...Object.keys(W.it).filter(i=>i.startsWith("minecraft:")&&(W.it[i].a||[]).some(a=>a[0]==="attack_damage"||a[0]==="ranged_weapon:damage"))])].filter(i=>!/_button$/.test(i)&&!i.startsWith("baseado:")).filter(i=>(W.it[i]||{}).a||(D.jogo[i]||[[],[]])[1]).map(id=>({id,n:nomeItem(id),s:arma(id),u:(W.it[id]||{}).d||0,abas:[tipoA(id)],f:{og:new Set([id.startsWith("minecraft:")?"mc":"mod"])},x:nomeItem(id)+" "+enItem(id)+" "+modDe(id.split(":")[0])+" "+(D.desc[id]||"")+" "+((D.jogo[id]||[])[1]||[]).flat().join(" ")}));
   max.d=Math.max(...l.map(x=>x.s.dps));max.f=Math.max(...l.map(x=>x.s.flecha));for(const o of l)o.h=()=>cartaoArma(o,max);return l},cl:"g-tabela"}),

 food:()=>({ic:"farmersdelight:beef_stew",t:"Comida",sub:"Quanto cada comida enche, por quanto tempo segura e o efeito que dá.",ph:"Nome da comida ou do efeito",
  como:[["Fome",`Cada coxinha da barra vale 2 pontos, e a barra cheia tem 20. O número do cartão é em <strong>coxinhas</strong>.`],["Saturação","É a reserva escondida: enquanto ela dura, a barra não desce. Saturação alta quer dizer que você fica mais tempo sem precisar comer."],["Efeito",`Prato da ${chip("item","farmersdelight:cooking_pot")} costuma dar efeito, como Nutrição, que segura a fome. ${chip("mecanica","cozinha-2")}`]],
  abas:[["","Tudo","farmersdelight:beef_stew"],["efeito","Com efeito bom","minecraft:golden_apple"],["simples","Só enche","minecraft:bread"],["ruim","Com efeito ruim","minecraft:rotten_flesh"]],
  filtros:[["og","De onde",[["","Tudo"],["mod","Dos mods"],["mc","Minecraft normal"]]]],
  ordens:{n:["Enche mais",(a,b)=>b.v.n-a.v.n||b.v.s-a.v.s],s:["Dura mais",(a,b)=>b.v.s-a.v.s||b.v.n-a.v.n],nome:["Nome",(a,b)=>gCor(a.n,b.n)]},
  itens:()=>[...new Set([...Object.keys(D.items).filter(i=>D.items[i][1]==="food"),...Object.keys(D.food).filter(temItem),...Object.keys(W.it).filter(i=>W.it[i].n)])].map(id=>{const v=comida(id),ruim=v.e.some(e=>RUIM.test(e[0])),bom=v.e.some(e=>!RUIM.test(e[0]))||v.x.length;return{id,n:nomeItem(id),v,abas:[bom&&"efeito",ruim&&"ruim",!v.e.length&&!v.x.length&&"simples"],f:{og:new Set([id.startsWith("minecraft:")?"mc":"mod"])},x:nomeItem(id)+" "+enItem(id)+" "+modDe(id.split(":")[0])+" "+v.e.map(e=>e[0]).join(" ")+" "+v.x.join(" ")+" "+(D.desc[id]||""),h:()=>cartaoComida(id,v)}})}),

 arm:()=>guiaItens("arm","Peças de armadura","minecraft:iron_chestplate","Cada peça que os mods trazem, com proteção, bônus e como conseguir."),
 item:()=>guiaItens("item","Itens","explorerscompass:explorerscompass","Materiais, joias, relíquias, livros e utilidades, com o que cada um faz e como conseguir."),
 block:()=>guiaItens("block","Blocos","farmersdelight:cooking_pot","Blocos de trabalho, decoração e construção que os mods trazem."),
 itens:()=>guiaItens("","Todos os itens do pack","minecraft:chest","Tudo que os mods trazem, com o que faz e como conseguir."),

 mecanicas:()=>({ic:"minecraft:writable_book",t:"Mecânicas",sub:"Tudo que funciona diferente do Minecraft normal, por assunto, com o texto completo e busca.",ph:"Assunto, item ou tecla",cl:"g-texto",
  abas:[["","Tudo","minecraft:writable_book"],...CH.filter(c=>c[7].some(Boolean)).map(c=>[c[0],c[3],c[1]])],filtros:[],ordens:null,grupos:CH.map(c=>[c[0],c[4]]),passo:400,
  itens:()=>Object.values(MEC).map(m=>({id:m.id,n:m.t,abas:[m.cap],grupo:m.cap,f:{},x:m.t+" "+m.capN+" "+puro(m.x+" "+m.como+" "+m.aviso),h:()=>cartaoMec(m)}))}),

 mods:()=>({ic:"minecraft:command_block",t:"Mods",sub:"Os mods que trazem coisa nova pro jogo: o que cada um faz e quanto conteúdo tem.",ph:"Nome do mod",cl:"g-texto",abas:[["","Todos","minecraft:command_block"],["bicho","Criaturas e chefes","alexsmobs:animal_dictionary"],["mundo","Mundo e estruturas","minecraft:filled_map"],["luta","Combate e magia","minecraft:diamond_sword"],["vida","Casa, comida e viagem","minecraft:campfire"]],filtros:[],ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],tam:["Mais conteúdo",(a,b)=>b.q-a.q]},
  itens:()=>listaMods().map(ns=>{const c=conteudoMod(ns),m=MODX[ns]||["",""];return{id:ns,n:modDe(ns),q:c.reduce((a,x)=>a+x[0],0),abas:[m[0]],f:{},x:modDe(ns)+" "+m[1],h:()=>cartaoMod(ns,c,m)}})})
};
const RUIM=/veneno|fome|n[aá]usea|enjoo|fraqueza|lentid|cegueira|decomposi|wither|escurid|azar|dano instant|fadiga/i;
function comida(id){const o=W.it[id]||{},f=D.food[id]&&D.food[id].p?{...D.food[D.food[id].p]}:D.food[id]||{};return{n:f.n||(o.n||[])[0]||0,s:f.s!=null?f.s:(o.n||[])[1]||0,e:f.e||[],x:f.x||[]}}
const durEf=s=>s<60?s+" s":Math.floor(s/60)+" min"+(s%60?" "+s%60+" s":"");
const climaB=b=>b.t==null?"":b.t<.15?"Frio":b.t<.6?"Ameno":b.t<1?"Quente":"Muito quente";
let BB=null,EB=null;
const bichosDe=id=>{if(!BB){BB={};for(const c of CRIS()){for(const b of X.criaturas[c].b||[])(BB[b]||=new Set()).add(c)}for(const[b,v]of Object.entries(X.biomas))for(const l of Object.values(v.sp||{}))for(const[e]of l)if(X.criaturas[e]&&!SEM_PAGINA.includes(e))(BB[b]||=new Set()).add(e)}return[...BB[id]||[]]};
const estruturasDe=id=>{if(!EB){EB={};for(const[s,v]of Object.entries(X.estruturas))for(const b of v.b)(EB[b]||=[]).push(s)}return EB[id]||[]};
const soAqui=id=>[bichosDe(id).filter(c=>(X.criaturas[c].b||[]).length===1),estruturasDe(id).filter(s=>X.estruturas[s].b.length===1)];
/* chance de cada bicho entre os do mesmo tipo naquele bioma: peso dele sobre a soma dos pesos */
const pesoBioma=(b,id)=>{for(const l of Object.values((X.biomas[b]||{}).sp||{})){const x=l.find(s=>s[0]===id);if(x)return[x[1]/l.reduce((a,s)=>a+s[1],0),x[2],x[3]]}return null};

/* ---------------------------------------------------------------- cartões */
function cartaoBicho(id,v,dr){const b=bicho(id),j=jeitoBicho(id),x=xpBicho(id);
 return`<article class="g-card"><a class="g-topo" href="${url.criatura(id)}">${icC(id,60)}<span><b>${esc(nomeC(id))}</b><small>${esc(modDe(id.split(":")[0]))}</small></span></a>
 ${gNums([v[0]&&["vida",fmt(v[0]),`${n1(v[0]/2)} corações`],v[1]&&["dano",n1(v[1])],v[2]&&["armadura",n1(v[2])],x&&["XP",x]])}
 ${gEtiqs([ehChefe(id)&&gEtiq("Chefe","ouro"),j&&gEtiq(j[0],b.n?"":"ruim"),b.d&&gEtiq("Dá pra domar","bom"),b.c&&b.co&&gEtiq("Dá pra criar","bom"),b.m&&gEtiq("Dá pra montar","bom")])}
 ${gLinha("Deixa",dr.length?gIcones(dr.map(d=>[d[0]]),5):"")}${gLinha("Nasce",resumoOnde(id))}</article>`}
function cartaoEstrutura(l,n,r,ms){const id=l[0],e=X.estruturas[id],nb=Math.max(...l.map(i=>baus(i).length)),ms2=[...new Set(l.flatMap(i=>X.estruturas[i].m))].filter(m=>X.criaturas[m]&&!SEM_PAGINA.includes(m)),bi=new Set(l.flatMap(i=>X.estruturas[i].b)),t=TIPOE.find(t=>t[0]===tipoE(id));
 return`<article class="g-card"><a class="g-topo" href="${url.estrutura(id)}"><span class="g-ic">${ic(t[2],34)}</span><span><b>${esc(n)}</b><small lang="en">${esc(e.e)}${l.length>1?` <i lang="pt-BR">e mais ${l.length-1}</i>`:""}</small></span></a>
 ${gEtiqs([...new Set(l.flatMap(i=>X.estruturas[i].d))].map(d=>gEtiq(DIMN[d],"d-"+d)).concat(r?gEtiq(r.n,r.d>1500?"raro":""):"",ondeE(id)&&gEtiq(ondeE(id))))}
 ${r?`<p class="g-p">${esc(r.x)}</p>`:""}
 ${gLinha("Bioma",bi.size===1?chip("bioma",[...bi][0]):`${bi.size} biomas`)}${gLinha("Tem lá",ms2.length?gIcones(ms2.map(m=>["c:"+m]),6):"")}
 ${gLinha("Melhor saque",ms.length?`<ul class="g-saque">${ms.slice(0,4).map(([i,c])=>`<li>${linkSaque(i,22)}<small>${pct(c)}</small></li>`).join("")}</ul>`:nb?"Nada de especial":"Sem baú")}
 ${l.length>1?`<details class="g-var"><summary>${sv("baixo")}${l.length} versões</summary><div>${l.map(i=>`<a href="${url.estrutura(i)}">${esc(nomeE(i))}</a>`).join("")}</div></details>`:""}</article>`}
function faixaBioma(id,cl=""){const c=X.biomas[id].cor||[],k=X.biomas[id].d,[ceu,grama,folha,agua]=c;
 return`<span class="b-faixa ${k} ${cl}" style="--ceu:${ceu||"#78a7ff"};--grama:${grama};--folha:${folha};--agua:${agua}" aria-hidden="true"><i></i><i></i><i></i></span>`}
function cartaoBioma(id,cs,es){const b=X.biomas[id],[sc,se]=soAqui(id);
 return`<article class="g-card"><a class="g-topo alto" href="${url.bioma(id)}">${faixaBioma(id)}<span><b>${esc(nomeB(id))}</b><small>${esc(modDe(id.split(":")[0]))}</small></span></a>
 ${gEtiqs([gEtiq(DIMN[b.d],"d-"+b.d),b.d==="overworld"&&climaB(b)&&gEtiq(climaB(b)),b.d==="overworld"&&gEtiq(!b.c?"Não chove":b.t<.15?"Neva":"Chove"),(b.esp||[]).includes("esmeralda")&&gEtiq("Tem esmeralda","bom"),(b.esp||[]).includes("ouro")&&gEtiq("Mais ouro","bom")])}
 ${gLinha("Criaturas",cs.length?gIcones(cs.sort((a,b)=>(X.criaturas[a].b||[]).length-(X.criaturas[b].b||[]).length).map(c=>["c:"+c]),6):"Nenhuma")}
 ${gLinha("Estruturas",es.length?plural(es.length,"tipo","tipos"):"Nenhuma")}
 ${gLinha("Só aqui",[...sc.slice(0,2).map(c=>chip("criatura",c)),...se.slice(0,2).map(s=>chip("estrutura",s))].join(" "))}</article>`}
function cartaoEncanto(id,e){const[on,cl]=ondeN(e),exc=e.exc.filter(x=>X.encantos[x]);
 return`<article class="g-card enc"><a class="g-topo" href="${url.encanto(id)}">${ic("minecraft:enchanted_book",36)}<span><b>${esc(nomeN(id))}</b><small>${esc(e.pt&&e.pt!==nomeN(id)?e.pt:PT_DE[nomeN(id)]||modDe(id.split(":")[0]))}</small></span><em>até ${ROMANO[e.max]||e.max}</em></a>
 ${e.x?`<p class="g-p forte">${esc(e.x)}</p>`:""}${gEtiqs([gEtiq(on,cl),...vaiEm(e).slice(0,7).map(p=>gEtiq(ic(p[0],18)+esc(p[1]),"item"))])}
 ${tabelaNiveis(e)}${gLinha("Não combina",exc.length?`<span class="g-lk">${exc.map(x=>`<a href="${url.encanto(x)}">${esc(nomeN(x))}</a>`).join(", ")}</span>`:"")}</article>`}
function comoTer(id){const j=jeitos(id);return j.length?j.slice(0,2).map(x=>`<span class="g-jt">${ic(x[0],20)}${esc(x[1])}: ${esc(x[2])}</span>`).join(""):D.how[id]?`<span class="g-jt">${esc(D.how[id].length>110?D.how[id].slice(0,107)+"...":D.how[id])}</span>`:""}
function cartaoArma(o,max){const{id,s}=o,pd=((D.jogo[id]||[])[1]||[]);
 return`<article class="a-lin"><a class="g-topo" href="${url.item(id)}">${ic(id,44)}<span><b>${esc(o.n)}</b><small>${esc(id.startsWith("minecraft:")?"Minecraft normal":modDe(id.split(":")[0]))}</small></span></a>
 <div class="arma-n">${s.dps?`<div><span>Por segundo</span>${barra(s.dps,max.d)}</div>`:""}${s.dano?`<div><span>Por golpe</span>${barra(s.dano,18)}</div>`:""}${s.flecha?`<div><span>Flecha</span>${barra(s.flecha,max.f)}</div>`:""}${o.u?`<div><span>Usos</span>${barra(Math.sqrt(o.u),60,fmt(o.u))}</div>`:""}</div>
 <div class="a-ef">${gEtiqs([s.vel&&gEtiq(n1(s.vel)+" golpes por segundo"),...s.magia.map(([n,v])=>gEtiq(`+${n1(v)} ${n.toLowerCase()}`,"bom"))])}${pd.length?`<dl class="ef">${pd.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(frase(b))}</dd>`).join("")}</dl>`:""}</div>
 <div class="a-jt">${comoTer(id)}</div></article>`}
function cartaoComida(id,v){return`<article class="g-card"><a class="g-topo" href="${url.item(id)}">${ic(id,44)}<span><b>${esc(nomeItem(id))}</b><small>${esc(id.startsWith("minecraft:")?"Minecraft normal":modDe(id.split(":")[0]))}</small></span></a>
 ${gNums([v.n&&["coxinhas",n1(v.n/2)],v.s&&["saturação",n1(v.s)]])}
 ${v.e.length||v.x.length?`<ul class="g-ef">${v.e.map(e=>`<li class="${RUIM.test(e[0])?"ruim":"bom"}"><b>${esc(e[0])}${e[1]>1?" "+ROMANO[e[1]]:""}</b> ${durEf(e[2])}${e[3]<100?`, ${e[3]}% de chance`:""}</li>`).join("")}${v.x.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
 ${gLinha("Como ter",comoTer(id))}</article>`}
function guiaItens(cat,t,icone,sub){
 const ids=Object.keys(D.items).filter(i=>!cat||D.items[i][1]===cat),cont={};for(const i of ids){const m=i.split(":")[0];cont[m]=(cont[m]||0)+1}
 const g={ic:icone,t,sub,ph:"Nome, em português ou inglês, ou o que faz",abas:cat?null:[["","Tudo","minecraft:chest"],["item","Itens","explorerscompass:explorerscompass"],["block","Blocos","farmersdelight:cooking_pot"],["tool","Armas e ferramentas","minecraft:diamond_sword"],["arm","Armaduras","minecraft:iron_chestplate"],["food","Comida","farmersdelight:beef_stew"]],
  filtros:[["mod","Mod",[["","Todos os mods"],...Object.entries(cont).sort((a,b)=>gCor(modDe(a[0]),modDe(b[0]))).map(([m,n])=>[m,`${modDe(m)} (${n})`])],"lista"],["jt","Como",[["","De qualquer jeito"],["fazer","Dá pra fazer"],["deixa","Bicho deixa"],["baus","Vem em baú"],["vende","Dá pra comprar"]]]],
  ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],mod:["Mod",(a,b)=>gCor(a.m,b.m)||gCor(a.n,b.n)]},
  itens:()=>ids.map(id=>{const ns=id.split(":")[0];return{id,n:nomeItem(id),m:modDe(ns),abas:[D.items[id][1]],f:{mod:new Set([ns]),get jt(){return new Set(jeitos(id).map(j=>j[3]))}},x:nomeItem(id)+" "+enItem(id)+" "+modDe(ns)+" "+(D.desc[id]||""),h:()=>cartaoItem(id)}})};
 if(cat==="arm")g.como=[["Conjuntos lado a lado",`Pra comparar conjunto inteiro, com o bônus de vestir as 4 peças, abra o ${chip("cat","comparador","comparador de armaduras")}.`],["Qualidade muda tudo",`A mesma peça pode vir de Comum a Único. ${chip("cat","qualidades","Ver as qualidades")}`],["Armadura de classe","Cada classe tem a sua, e o bônus só ajuda quem usa aquele tipo de golpe ou feitiço."]];
 return g}
function cartaoItem(id){const d=D.desc[id]||"",ns=numeros(id);
 return`<article class="g-card"><a class="g-topo" href="${url.item(id)}">${ic(id,40)}<span><b>${esc(nomeItem(id))}</b><small>${esc(modDe(id.split(":")[0]))}</small></span></a>
 ${d?`<p class="g-p">${esc(d.length>190?d.slice(0,187).replace(/\s+\S*$/,"")+"...":d)}</p>`:""}${ns.length?gEtiqs(ns.slice(0,4).map(([a,b])=>gEtiq(`<b>${esc(b)}</b> ${esc(a.toLowerCase())}`))):""}${gLinha("Como ter",comoTer(id))}</article>`}
function cartaoMec(m){return`<article class="g-card" style="--c:${m.cor}"><a class="g-topo" href="${url.mecanica(m.id)}">${ic(m.ic,40)}<span><b>${esc(m.t)}</b></span></a><p class="g-p corta">${esc(puro(m.x))}</p>${m.como?`<p class="g-p corta como"><b>Como faz:</b> ${esc(puro(m.como))}</p>`:""}${m.aviso?`<p class="g-p corta cuida"><b>Cuidado:</b> ${esc(puro(m.aviso))}</p>`:""}</article>`}

/* mods: [grupo, o que faz]. Conferido no conteúdo de cada um (dados.json) e no Manual */
const MODX={
"adventurez":["bicho","Traz chefes de ritual, como o Golem de Pedra-negra e O Olho, e monstros novos pro Nether, pro End e pras planícies."],
"alexsmobs":["bicho","Dezenas de bichos, do elefante ao tubarão, quase todos com uso próprio: montaria, ajudante ou item especial. Tem um livro dentro do jogo."],
"naturalist":["bicho","Bichos de verdade pra dar vida ao mundo: capivara, urso, girafa, passarinho, borboleta."],
"friendsandfoes":["bicho","Bichos que perderam a votação do Minecraft, com o Wildfire como chefe no Nether, e botões e totens novos."],
"mutantmonsters":["bicho","Versões gigantes do zumbi, do esqueleto, do creeper e do enderman, com armas que só eles deixam."],
"variantsandventures":["bicho","Zumbis e esqueletos próprios da neve, da selva e do oceano."],
"takesapillage":["bicho","Pillagers mais organizados: arqueiro, legionário de escudo, bastilha e acampamento."],
"graveyard":["bicho","Cemitérios, criptas e mortos-vivos, muita decoração macabra e o Campeão Corrompido como chefe."],
"fishofthieves":["bicho","Peixes de várias cores pra colecionar, frutas, a Ilha Tropical e troféu pra parede."],
"voidz":["bicho","A dimensão do vazio, onde mora a Sombra do Vazio."],
"wither":["bicho","A luta refeita contra o Wither, e dois encantamentos."],
"zz_montanha":["bicho","Feito pro pack: a Montanha da Tormenta, a Águia-rainha e a águia de montaria."],
"zz_selva":["bicho","Feito pro pack: a Selva do Rei, o Rei Musgo e o gorila de montaria."],
"zz_trono":["bicho","Feito pro pack: a ilha do meio do End refeita e o Rei Dragão."],
"zz_jarl":["bicho","Feito pro pack: a geleira do Jarl Quebra-Gelo, o Porrete e o Coração de Gelo."],
"zz_enxame":["bicho","Feito pro pack: a colmeia da Rainha do Enxame, o Ferrão Real e a vespa de montaria."],
"zz_ignar":["bicho","Feito pro pack: Ignar, o chefe de fogo do Nether, com a Armadura do Forjador e a Última Brasa."],
"zz_abismo":["bicho","Feito pro pack: o Abismo, com ruínas, Colosso e armas de Ressonita, e o Warden Primordial."],
"varas":["bicho","Feito pro pack: a Vara de Magma, que pesca na lava do Nether e tira o peixe já assado, os três peixes de lá, e a Vara de Três Linhas, que joga três boias de uma vez."],
"navios":["mundo","Feito pro pack: jangada, saveiro e galeão pra navegar, pescar e enfrentar piratas, Kraken e outros bichos do mar. Tem também uma ilha pirata."],
"terralith":["mundo","Quase cem biomas novos no mundo normal, feitos só com blocos do Minecraft."],
"nullscape":["mundo","Um End novo, com relevo alto e biomas próprios."],
"climaterivers":["mundo","Rios que mudam com o clima: frio, morno e quente."],
"nova_structures":["mundo","Tavernas, masmorras, criptas e posto de illagers, e encantamentos que só saem nelas."],
"repurposed_structures":["mundo","As estruturas do Minecraft em versão de cada bioma: mina, mansão, templo, posto, vila."],
"trek":["mundo","Mais de cem construções espalhadas, de barraca de rua a castelo."],
"mvs":["mundo","Construções pequenas e médias pelo caminho: poço, casa, torre, barraca, carroça."],
"mes":["mundo","Navios, torres e ruínas pro End."],
"grim_kingdoms":["mundo","Cidadelas, torres e ruínas de reinos perdidos."],
"ati_structures":["mundo","Castelos, templos e masmorras com blocos do Minecraft normal."],
"ctov":["mundo","Vilas de três tamanhos pra cada bioma, algumas com muralha, e postos de saqueadores."],
"towns_and_towers":["mundo","Vilas e postos de saqueadores com um estilo pra cada bioma."],
"explorify":["mundo","Construções simples, no estilo do Minecraft normal, embaixo e em cima da terra."],
"formationsnether":["mundo","Ruínas, altares e casas pelo Nether."],
"structory":["mundo","Ruínas e cabanas com história, sem estragar a paisagem."],
"decubed_dungeons":["mundo","Masmorras com desafio e saque próprio."],
"hopo":["mundo","Portais em ruínas mais bonitos e variados."],
"advancednetherite":["luta","Quatro melhorias de netherite, com ferro, ouro, esmeralda e diamante, em armadura, arma e ferramenta."],
"armory_rpgs":["luta","Armaduras fortes de cada classe, com bônus por usar 2 e 4 peças."],
"arsenal":["luta","Armas únicas, com poderes que ativam no golpe."],
"wizards":["luta","A classe do mago: arcano, fogo e gelo, com cajados, varinhas, vestes e livros."],
"paladins":["luta","Paladino e sacerdote: claymore, martelo, mace, cajado sagrado e magia de cura."],
"rogues":["luta","Ladino e guerreiro: adaga, foice, alabarda e machado duplo."],
"archers":["luta","A classe do arqueiro: arcos longos e curtos, bestas e lanças."],
"superamigos":["luta","Feito pro pack: classes novas na árvore, com armas e livros próprios."],
"jewelry":["luta","Anéis e colares que dão bônus de combate e de magia."],
"relics_rpgs":["luta","Relíquias com poder passivo ou de ativar."],
"runes":["luta","As runas que os feitiços gastam, o altar pra fazer e as bolsas pra carregar."],
"spell_engine":["luta","A base da magia: mesa de vinculação e barra de feitiços."],
"spell_power":["luta","Encantamentos que deixam os feitiços mais fortes."],
"skill_tree_rpgs":["luta","A árvore de habilidades da tecla K, e o orbe que refaz os pontos."],
"combat_roll":["luta","A rolagem da tecla R, com encantamentos pra ela."],
"critical_strike":["luta","Chance e dano de golpe crítico, com encantamentos."],
"farmersdelight":["vida","Panela, frigideira, tábua de corte, horta nova e dezenas de pratos com efeito."],
"travelersbackpack":["vida","A mochila das costas, com tanque, saco de dormir, melhorias e mais de 40 visuais."],
"waystones":["vida","Pedras de teleporte pra viajar pagando XP."],
"explorerscompass":["vida","A bússola que aponta a estrutura que você escolher."],
"naturescompass":["vida","A bússola que aponta o bioma que você escolher."],
"enchantinginfuser":["vida","A mesa que deixa escolher o encantamento, em vez de sortear."],
"animal_feeding_trough":["vida","O cocho que alimenta os animais em volta sozinho."],
"respawnable_pets":["vida","O pet que morreu pode voltar."],
"village_taverns":["vida","Taverna nas vilas."],
"cadeira":["vida","Feito pro pack: cadeira de praia em 16 cores, pra deitar e relaxar."],
"boteco":["vida","Feito pro pack: bebida feita em casa, brinde, porre e o bar do cassino."],
"baseado":["vida","Feito pro pack: do pé de cannabis ao baseado, com animação."]
};
function conteudoMod(ns){const q=o=>Object.keys(o).filter(i=>i.startsWith(ns+":")).length,c=CRIS().filter(i=>i.startsWith(ns+":")).length;
 return[[q(D.items),"item","itens"],[c,"criatura","criaturas"],[q(X.estruturas),"estrutura","estruturas"],[q(X.biomas),"bioma","biomas"],[q(X.encantos),"encantamento","encantamentos"]].filter(x=>x[0])}
function cartaoMod(ns,c,m){return`<article class="g-card"><a class="g-topo" href="${url.mod(ns)}">${icDe({t:"mod",id:ns},40)}<span><b>${esc(modDe(ns))}</b></span></a>${m[1]?`<p class="g-p">${esc(m[1])}</p>`:""}${gEtiqs(c.map(x=>gEtiq(plural(...x))))}</article>`}

/* ---------------------------------------------------------------- chefes: página própria, separados por como aparecem */
const GCH=[["ritual","Chefes que você chama ou procura","Os maiores do pack. A maioria só vem com altar, ritual ou se você for até a casa dele.",["zz_trono:rei","zz_abismo:warden","zz_ignar:ignar","zz_selva:rei","zz_enxame:rainha","zz_jarl:jarl","zz_montanha:roc","navios:kraken","minecraft:wither","adventurez:void_shadow","adventurez:the_eye","adventurez:blackstone_golem","graveyard:lich","alexsmobs:void_worm","alexsmobs:farseer","alexsmobs:warped_mosco","friendsandfoes:wildfire","minecraft:elder_guardian"]],
["mutante","Mutantes","Versões gigantes de zumbi, esqueleto, creeper e enderman. Fuja se estiver sem armadura boa.",["mutantmonsters:mutant_zombie","mutantmonsters:mutant_skeleton","mutantmonsters:mutant_creeper","mutantmonsters:mutant_enderman"]],
["mini","Chefes menores","Não precisam de altar nem de ritual: cada um aparece no seu canto do mundo.",["adventurez:piglin_beast","adventurez:summoner","adventurez:blaze_guardian","adventurez:necromancer","adventurez:soul_reaper","adventurez:amethyst_golem","adventurez:desert_rhino","adventurez:terracotta_golem","adventurez:shaman","navios:capitao_pirata","navios:megalodonte"]]];
function pChefes(){
 const max=Math.max(...CHEFES.map(c=>numBicho(c[0])[0]));
 const linha=id=>{const c=CHEFES.find(x=>x[0]===id);if(!c||!X.criaturas[id])return"";const v=numBicho(id),dr=[...(X.criaturas[id].dr||[])].sort((a,b)=>valeItem(b[0])-valeItem(a[0])||b[3]-a[3]),x=CRI[id];
  return`<article class="ch"><a class="ch-f" href="${url.criatura(id)}" aria-label="${esc(nomeC(id))}">${foto(id,150)}</a><div class="ch-t"><h3><a href="${url.criatura(id)}">${esc(nomeC(id))}</a></h3><small>${esc(modDe(id.split(":")[0]))}</small>
  ${v[0]?`<div class="ch-v"><span>Vida</span><span class="barrinha" style="--v:${v[0]/max}"><i></i></span><b>${fmt(v[0])}</b></div>`:""}${gNums([v[1]&&["dano",n1(v[1])],v[2]&&["armadura",n1(v[2])],xpBicho(id)&&["XP",xpBicho(id)]])}
  ${x?`<p>${texto(x[0])}</p>`:""}</div><div class="ch-d">${gLinha("Deixa",dr.length?`<ul class="g-saque">${dr.slice(0,5).map(d=>`<li>${linkSaque(d[0],22)}<small>${pct(d[3])}</small></li>`).join("")}</ul>`:"Só XP")}${BT_PREMIO[id]?gLinha("Prêmio",`${btPaga(id)} esmeraldas pros três primeiros, vencendo em grupo`):""}${gLinha("Onde",resumoOnde(id).replace("Não nasce sozinho: veja na página","Só chamando ou indo até ele"))}${c[1]&&MEC[c[1]]?chip("mecanica",c[1],altarDe(id)?"Como montar o altar":"Como chamar e enfrentar"):""}</div></article>`};
 return`${migalha([[url.cat("criaturas"),"Criaturas"],[null,"Chefes"]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("minecraft:wither_skeleton_skull",44)}</span><h1>Chefes</h1><p class="sub">Quem são, quanta vida têm, como chamar e o que cada um deixa. Os grandes também pagam esmeraldas a quem vence em grupo. As lutas da galera ficam em <a href="${BASE}batalhas">Batalhas</a>.</p></header>
 <div class="q-como"><div><b>Longe da base</b><p>O ${chip("criatura","adventurez:blackstone_golem")} destrói tudo em volta. Monte o altar num lugar que pode virar cratera.</p></div><div><b>Chame a galera</b><p>Águia-rainha, Rei Musgo, Wither e Golem de Pedra-negra ganham vida por amigo na luta: ninguém fica sobrando, e sozinho também dá.</p></div><div><b>Prepare antes</b><p>Um ${chip("item","minecraft:totem_of_undying")} funciona em qualquer canto do inventário. E veja o ${chip("cat","comparador","comparador de armaduras")} e a ${chip("cat","tool","lista de armas")}.</p></div></div>
 ${GCH.map(([,t,s,l])=>`<section class="g-grupo"><h2>${t}</h2><p class="nota-r">${s}</p><div class="chs">${l.map(linha).join("")}</div></section>`).join("")}`}

/* ---------------------------------------------------------------- desenha a página e liga os controles */
function pGuia(c,q){
 const g=GUIAS[c]();g.c=c;g.l=g.itens();const ord=g.ordens&&Object.keys(g.ordens);
 for(const o of g.l){o.nx=null}
 g.e={aba:g.abas&&g.abas.some(a=>a[0]===q.get("aba"))?q.get("aba"):"",q:q.get("q")||"",o:ord?ord.includes(q.get("ordem"))?q.get("ordem"):ord[0]:"",f:{}};
 for(const[k,,ops]of g.filtros)g.e.f[k]=ops.some(o=>o[0]===q.get(k))?q.get(k):"";
 if(g.abas)g.abas=g.abas.filter(a=>!a[0]||g.l.some(o=>o.abas.includes(a[0])));
 GU=g;const conta=a=>a?g.l.filter(o=>o.abas.includes(a)).length:g.l.length;
 return`${migalha([[null,g.t]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic(g.ic,44)}</span><h1>${esc(g.t)}</h1><p class="sub">${esc(g.sub)}</p></header>
 ${g.como?`<div class="q-como">${g.como.map(([t,h])=>`<div><b>${t}</b><p>${h}</p></div>`).join("")}</div>`:""}
 ${g.abas?`<div class="seg g-abas" role="group" aria-label="Tipo">${g.abas.map(([a,t,i])=>`<button type="button" data-ga="${a}" aria-pressed="${a===g.e.aba}">${ic(i,22)}${esc(t)}<small>${fmt(conta(a))}</small></button>`).join("")}</div>`:""}
 <div class="g-barra"><input type="search" id="g-q" value="${esc(g.e.q)}" placeholder="${esc(g.ph)}" aria-label="Filtrar: ${esc(g.ph)}" autocomplete="off">
 ${g.filtros.map(([k,t,ops])=>`<label class="ordem"><span>${t}</span><select data-gf="${k}">${ops.map(([v,r])=>`<option value="${v}"${v===g.e.f[k]?" selected":""}>${esc(r)}</option>`).join("")}</select></label>`).join("")}
 ${ord?`<label class="ordem"><span>Ordem</span><select id="g-o">${ord.map(k=>`<option value="${k}"${k===g.e.o?" selected":""}>${esc(g.ordens[k][0])}</option>`).join("")}</select></label>`:""}<span id="g-n" role="status"></span></div>
 <div id="g-l"></div>`}
function ligaGuia(){
 const box=$("#g-l");if(!box||!GU)return;const g=GU,passo=g.passo||48;let mostra=passo;
 const grava=()=>{const u=new URLSearchParams();if(g.e.aba)u.set("aba",g.e.aba);if(g.e.q)u.set("q",g.e.q);for(const k in g.e.f)if(g.e.f[k])u.set(k,g.e.f[k]);if(g.ordens&&g.e.o!==Object.keys(g.ordens)[0])u.set("ordem",g.e.o);const s=u.toString();history.replaceState(null,"",url.cat(g.c)+(s?"?"+s:""))};
 const acha=()=>{const ps=palavras(norm(g.e.q));let l=g.l.filter(o=>{if(g.e.aba&&!o.abas.includes(g.e.aba))return false;for(const k in g.e.f)if(g.e.f[k]&&!(o.f[k]&&o.f[k].has(g.e.f[k])))return false;if(!ps.length)return true;o.nx||(o.nx=norm(o.x));return ps.every(p=>o.nx.includes(p))});
  if(g.ordens)l=l.sort(g.ordens[g.e.o][1]);
  if(ps.length&&(!g.ordens||g.e.o===Object.keys(g.ordens)[0])){const nome=new Map(l.map(o=>[o,ps.every(p=>norm(o.n).includes(p))?0:1]));l=[...l].sort((a,b)=>nome.get(a)-nome.get(b))}return l};
 const cl="g-cards "+(g.cl||"");
 const desenha=anima=>{const l=acha(),v=l.slice(0,mostra);
  box.innerHTML=!l.length?`<div class="g-nada"><p>Nada com esse filtro.</p><button type="button" class="botao" data-glimpa>Limpar os filtros</button></div>`:(g.grupos&&!g.e.q?g.grupos.map(([k,t])=>{const s=v.filter(o=>o.grupo===k);return s.length?`<section class="g-grupo" id="${k}"><h2>${esc(t)}</h2><div class="${cl}">${s.map(o=>o.h()).join("")}</div></section>`:""}).join(""):`<div class="${cl}">${v.map(o=>o.h()).join("")}</div>`)+(l.length>mostra?`<button type="button" class="botao g-mais" data-gmais>Mostrar mais ${Math.min(passo,l.length-mostra)} de ${fmt(l.length-mostra)} ${sv("baixo")}</button>`:"");
  $("#g-n").textContent=l.length===g.l.length?`${fmt(l.length)} no total`:`${fmt(l.length)} de ${fmt(g.l.length)}`;
  if(anima&&!calmo){box.classList.remove("abrindo");void box.offsetWidth;box.classList.add("abrindo")}};
 const muda=()=>{mostra=passo;desenha(true);grava()};
 main.onclick=e=>{
  const a=e.target.closest("[data-ga]");if(a){g.e.aba=a.dataset.ga;$$("[data-ga]",main).forEach(b=>b.setAttribute("aria-pressed",b===a));a.scrollIntoView({block:"nearest",inline:"nearest"});muda();return}
  if(e.target.closest("[data-gmais]")){const n=mostra,y=scrollY;mostra+=passo;desenha(false);scrollTo({top:y,behavior:"instant"});const novo=$$(".g-topo",box)[n];if(novo)novo.focus({preventScroll:true});return}
  if(e.target.closest("[data-glimpa]")){g.e.aba="";g.e.q="";for(const k in g.e.f)g.e.f[k]="";$("#g-q").value="";$$("[data-gf]",main).forEach(s=>s.value="");$$("[data-ga]",main).forEach(b=>b.setAttribute("aria-pressed",b.dataset.ga===""));muda()}};
 let espera=0;$("#g-q").oninput=e=>{g.e.q=e.target.value;clearTimeout(espera);espera=setTimeout(()=>{if(!box.isConnected)return;mostra=passo;desenha(false);grava()},90)};
 $$("[data-gf]",main).forEach(s=>s.onchange=()=>{g.e.f[s.dataset.gf]=s.value;muda()});
 const o=$("#g-o");if(o)o.onchange=()=>{g.e.o=o.value;muda()};
 desenha(false)}
