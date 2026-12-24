/* Páginas de consulta da wiki: classes, efeitos, poções, villagers, teclas, comandos e como entrar. Carrega depois do guias.js
   e antes do wiki.js. As listas entram no GUIAS (mesmo molde das outras) e as páginas soltas no AJUDA. Habilidades e efeitos
   vêm do classes.json (tools/wiki_classes.py); árvore, trocas e poções, do que a wiki já lia. */
let CL={classes:{},efeitos:{}};

/* ---------------------------------------------------------------- classes */
/* página da mecânica e arma de cada uma: [mecânica, arma pra mostrar, com o que luta, jeito] */
const CLASSE={
arcane:["classes-0","wizards:staff_arcane","Cajado ou varinha arcana","longe","Dano de longe que atravessa e persegue, e um teleporte curto pra fugir."],
fire:["classes-0","wizards:staff_fire","Cajado ou varinha de fogo","longe","Dano em área: meteoro, parede de fogo e uma hidra que ataca sozinha."],
frost:["classes-0","wizards:staff_frost","Cajado ou varinha de gelo","longe","Congela, deixa lento e chama um elemental pra lutar junto."],
archer:["classes-0","minecraft:bow","Arco ou crossbow","longe","Flecha que marca o alvo, chuva de flechas e uma matilha de lobos."],
paladin:["classes-0","paladins:diamond_claymore","Claymore, martelo, maça ou escudo","perto","Bate de perto, cura a galera e segura golpe com proteção."],
priest:["classes-0","paladins:holy_staff","Cajado ou varinha sagrada","grupo","O curandeiro: cura em volta, dá escudo e ergue uma barreira."],
rogue:["classes-0","rogues:diamond_dagger","Adaga ou foice, uma em cada mão","perto","Some, aparece nas costas do alvo e atordoa."],
warrior:["classes-0","rogues:diamond_double_axe","Machado duplo ou glaive","perto","Aguenta na frente, quebra a armadura do alvo e faz sangrar."],
tritao:["classes-12","minecraft:trident","Tridente","perto"],guardiao:["classes-13","minecraft:shield","Escudo e arma de uma mão","grupo"],engenheiro:["classes-14","minecraft:crossbow","Crossbow","longe"],
mutante:["classes-15","superamigos:spell_book/mutante","Mão vazia","perto"],ninja:["classes-16","superamigos:wrist_blade","Lâmina de pulso, uma em cada mão","perto"],enxofre:["classes-17","superamigos:iron_florete","Florete","perto"],monge:["classes-18","superamigos:iron_bastao","Bastão","perto"]};
const JEITO={perto:"De perto",longe:"De longe",grupo:"Protege o grupo"};
const arvoreDe=c=>D.skills.classes.find(x=>x.id===c);
const habs=c=>(CL.classes[c]||{h:[]}).h;
const urlClasse=c=>BASE+"classe/"+c;
const seg=n=>`${n1(n)} ${n===1?"segundo":"segundos"}`;
const icHab=h=>"skill:"+h.i.split(":")[1];
const NIVEL={2:20,3:30,4:40},MODO_H={canaliza:"Canaliza por",segura:"Segura até",prepara:"Prepara por"};
const fraseClasse=c=>{const k=CLASSE[c];return k[4]||puro(MEC[k[0]].x).split(/(?<=\.) /)[0]};
function cartaoClasse(c){const k=CLASSE[c],hs=habs(c);
 return`<article class="g-card"><a class="g-topo" href="${urlClasse(c)}">${ic(CL.classes[c].l,44)}<span><b>${esc(SKN[c])}</b><small>${esc(k[2])}</small></span></a>
 <p class="g-p">${esc(fraseClasse(c))}</p>${gEtiqs([gEtiq(JEITO[k[3]]),k[0]!=="classes-0"&&gEtiq("Só existe em Netheria","ouro")])}
 <div class="hab-l">${hs.map(h=>`<a href="${urlClasse(c)}#${h.i.split(":")[1]}" title="${esc(h.n)}" aria-label="${esc(h.n)}">${ic(icHab(h),30)}</a>`).join("")}</div>${gLinha("Gasta",GASTA[c]?chip("item",GASTA[c]):"Nada, só a recarga")}</article>`}
/* passiva, melhoria e bônus da árvore: ícone, nome nas duas línguas, recarga e o que faz */
const noArv=x=>`<li>${ic(x.i,34)}<div><b>${esc(x.n)}</b>${x.e&&x.e!==x.n?` <i lang="en">${esc(x.e)}</i>`:""}${x.c?` <span class="rec">recarga de ${seg(x.c)}</span>`:""}<p>${esc(x.d).replace(/\n/g,"<br>")}</p></div></li>`;
function pClasse(c){
 const k=CLASSE[c],a=arvoreDe(c),L=CL.classes[c];if(!k||!a||!L)return pNada();
 const nova=k[0]!=="classes-0",m=MEC[k[0]],g=GASTA[c],ids=Object.keys(CLASSE),n=ids.indexOf(c);let corpo="";
 corpo+=`<p class="lead">${nova?texto(m.x):esc(k[4])}</p>`;
 if(nova&&m.como)corpo+=`<div class="caixa como">${sv("como")}<div><b>Como joga</b><p>${texto(m.como)}</p></div></div>`;
 if(nova&&m.aviso)corpo+=`<div class="caixa cuida">${sv("cuida")}<div><b>Cuidado</b><p>${texto(m.aviso)}</p></div></div>`;
 corpo+=secao("Como virar "+esc(SKN[c]),`<ol class="lista-n"><li>Na ${chip("item","spell_engine:spell_binding")}, transforme um ${chip("item","minecraft:book")} no ${chip("item",L.l)}, por 1 nível.</li><li>Equipe o livro no espaço de livro de feitiços, no inventário.</li><li>De volta na mesa, grave as habilidades. Em cada nível você escolhe uma das duas. A de nível 20 pede 7 estantes em volta, a de 30 pede 14 e a de 40 pede 18.</li>${g?`<li>Leve ${chip("item",g)}: ${g.startsWith("runes:")?"cada feitiço gasta uma runa":"algumas habilidades gastam"}.</li>`:""}</ol><div class="chips">${chip("mecanica","classes-1")}${chip("mecanica","classes-2")}${chip("mecanica","classes-10")}${g&&g.startsWith("runes:")?chip("mecanica","runas-1"):""}</div>`,"virar");
 corpo+=secao("Habilidades do livro",[2,3,4].map(v=>`<h3 class="hab-n">Nível ${NIVEL[v]} <small>escolha uma</small></h3><div class="habs">${L.h.filter(h=>h.v===v).map(h=>`<article class="hab" id="${h.i.split(":")[1]}">${ic(icHab(h),46)}<div><b>${esc(h.n)}</b>${h.e&&h.e!==h.n?`<i lang="en">${esc(h.e)}</i>`:""}</div><p>${esc(h.d)}</p>${gEtiqs([h.r&&gEtiq("Recarga de "+seg(h.r)),h.c&&gEtiq(`${MODO_H[h.t]} ${seg(h.c)}`),h.a&&gEtiq("Alcance de "+n1(h.a)+" blocos")])}</article>`).join("")}</div>`).join("")+`<p class="nota-r">Os números são os de fábrica, sem a árvore. ${chip("mecanica","arvore-7")}</p>`,"habilidades");
 corpo+=secao("Árvore de habilidades",`<p>Na tecla K. O primeiro ponto abre a classe, e em cada andar você pega o bônus, uma passiva, um feitiço melhorado e uma melhoria dele. São 13 pontos no total.</p><ul class="arv"><li class="so-t">Pra abrir a classe</li>${noArv(a.r)}<li class="so-t">Bônus de cada andar</li>${noArv(a.b)}</ul>`+a.t.map((t,i)=>`<h3>Andar ${i+1}</h3><ul class="arv"><li class="so-t">Passiva: escolha uma</li>${t.p.map(noArv).join("")}</ul><div class="arv-2">${t.s.map(s=>`<ul class="arv"><li class="so-t">Pra quem usa ${esc(s.b)}</li>${noArv(s.r)}<li class="so-t">Depois, uma das duas</li>${s.m.map(noArv).join("")}</ul>`).join("")}</div>`).join("")+`<div class="chips">${chip("mecanica","arvore-0")}${chip("mecanica","arvore-2")}${chip("cat","armasarv")}</div>`,"arvore");
 const viz=x=>x&&[urlClasse(x),SKN[x]];corpo+=vizinhas(viz(ids[n-1]),viz(ids[n+1]));
 return cabeca(SKN[c],"",[[url.cat("classes"),"Classes"],[null,SKN[c]]],ic(L.l,56))+`<div class="artigo">${infobox(SKN[c],`<span class="grande">${ic(L.l,64)}</span>`,[["Luta",JEITO[k[3]]],["Usa",temItem(k[1])?chip("item",k[1],k[2]):esc(k[2])],["Livro",chip("item",L.l)],["Gasta",g?chip("item",g):"Nada"],["De onde vem",nova?"Feita pro pack":esc(modDe(L.l.split(":")[0]))]])}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("classes"),"Classes"],[url.cat("cap-classes"),"Classes e magia"],[url.cat("cap-arvore"),"Árvore de habilidades"]])}
/* de quem é o livro ou a arma: pra página do item levar até a classe */
const classeDoLivro=id=>Object.keys(CL.classes).find(c=>CL.classes[c].l===id);
const secLivro=id=>{const c=classeDoLivro(id);return c?secao("Habilidades",`<div class="habs">${habs(c).map(h=>`<article class="hab">${ic(icHab(h),40)}<div><b>${esc(h.n)}</b><small>Nível ${NIVEL[h.v]}${h.r?`, recarga de ${seg(h.r)}`:""}</small></div></article>`).join("")}</div><div class="chips"><a class="chip" href="${urlClasse(c)}">${ic(id,22)}Tudo sobre ${esc(SKN[c])}</a></div>`,"habilidades"):""};

/* mods diferentes repetem o mesmo efeito (Atordoado, Poder de feitiço): nome e texto iguais viram um cartão só */
const efeitosU=()=>{const m=new Map();for(const[id,e]of Object.entries(CL.efeitos)){const k=e[0]+"|"+e[2];if(!m.has(k)||dao(id).flat().length>dao(m.get(k)[0]).flat().length)m.set(k,[id,e])}return[...m.values()]};
/* ---------------------------------------------------------------- efeitos: quais comidas e poções dão cada um */
const NOMEF={"Velocidade":"minecraft:speed","Super Salto":"minecraft:jump_boost","Regeneração":"minecraft:regeneration","Fraqueza":"minecraft:weakness","Fome":"minecraft:hunger","Brilho":"minecraft:glowing","Náusea":"minecraft:nausea","Pressa":"minecraft:haste","Sorte":"minecraft:luck","Veneno":"minecraft:poison","Absorção":"minecraft:absorption","Resistência":"minecraft:resistance","Nutrição":"farmersdelight:nourishment","Guardiões te ignoram":"fishofthieves:guardian_stifle","Repelente de mosquito":"alexsmobs:mosquito_repellent","Gripe do End":"alexsmobs:ender_flu"};
const POF={"Força":"minecraft:strength","Agilidade":"minecraft:speed","Cura":"minecraft:instant_health","Dano":"minecraft:instant_damage","Fraqueza":"minecraft:weakness","Infestação":"minecraft:infested","Invisibilidade":"minecraft:invisibility","Lentidão":"minecraft:slowness","Pegajosidade":"minecraft:oozing","Queda Lenta":"minecraft:slow_falling","Regeneração":"minecraft:regeneration","Resistência ao Fogo":"minecraft:fire_resistance","Respiração Aquática":"minecraft:water_breathing","Salto":"minecraft:jump_boost","Sorte":"minecraft:luck","Tecelagem":"minecraft:weaving","Veneno":"minecraft:poison","Ventania":"minecraft:wind_charged","Visão Noturna":"minecraft:night_vision","Corredor da Floresta":"minecraft:speed","Agilidade III":"minecraft:speed",
"Resistência a Repulsão":"alexsmobs:knockback_resistance","Resistência ao Veneno":"alexsmobs:poison_resistance","Roubo da Alma":"alexsmobs:soulsteal","Visão de Lava":"alexsmobs:lava_vision","Feromônios de Insetos":"alexsmobs:bug_pheromones","Aderência":"alexsmobs:clinging","Alcance":"friendsandfoes:reach","Planagem":"friendsandfoes:glide","Antiveneno":"naturalist:antivenom","Velocidade de Disparo":"ranged_weapon:haste","Dano à Distância":"ranged_weapon:damage",
"aceleração de feitiço":"spell_power:haste","amplificar feitiço":"spell_power:critical_damage","volatilidade de feitiço":"spell_power:critical_chance","poder arcano":"spell_power:arcane","poder de alma":"spell_power:soul","poder de cura":"spell_power:healing","poder de fogo":"spell_power:fire","poder de gelo":"spell_power:frost","poder de relâmpago":"spell_power:lightning"};
const raizP=n=>n.replace(/ \((dura mais|mais forte)\)$/,""),curtaP=n=>n.replace(/^Poção d[eo] /,"");
let POR=null;
/* poção -> como faz: [[ingrediente, base]], e as versões que dura mais e mais forte */
function pocoes(){if(POR)return POR;const m={};
 for(const[c,l]of Object.entries(W.us.po))for(const[a,b]of l){if(/^A mesma/.test(b))continue;const r=raizP(b);if(r==="Poção Estranha"||!/^Poção/.test(r))continue;const o=m[r]||={n:r,f:[],v:[]};b===r?o.f.push([c,a]):o.v.push([c,a,b])}
 return POR=Object.values(m)}
const EFO={spell_power:"Magia",skill_tree_rpgs:"Árvore de habilidades",relics_rpgs:"Relíquias",arsenal:"Armas únicas",superamigos:"Classes novas",wizards:"Magos",paladins:"Paladino e Sacerdote",rogues:"Ladino e Guerreiro",archers:"Arqueiro",minecraft:"Minecraft normal",baseado:"Baseado",cadeira:"Cadeira de Praia",ranged_weapon:"Arco e crossbow",critical_strike:"Golpe crítico",spell_engine:"Magia e classes"};
const ondeEf=id=>EFO[id.split(":")[0]]||modDe(id.split(":")[0]);
const abaEf=id=>{const n=id.split(":")[0];return n==="minecraft"?"mc":["skill_tree_rpgs","superamigos","wizards","paladins","rogues","archers","spell_engine"].includes(n)?"classe":["spell_power","ranged_weapon","critical_strike","relics_rpgs","arsenal"].includes(n)?"poder":"outro"};
function dao(id){const co=Object.entries(D.food||{}).filter(([,f])=>(f.e||[]).some(e=>NOMEF[e[0]]===id)).map(([i])=>i).filter(temItem),po=pocoes().filter(p=>POF[curtaP(p.n)]===id);return[co,po]}
function cartaoEfeito(o){const[co,po]=dao(o.id);
 return`<article class="g-card ef-c" id="${o.id.replace(":","-")}"><div class="g-topo"><span><b>${esc(o.n)}</b><small>${o.e&&o.e!==o.n?`<i lang="en">${esc(o.e)}</i> · `:""}${esc(ondeEf(o.id))}</small></span></div><p class="g-p">${esc(o.d)}</p>${gLinha("Poção",po.length?po.map(p=>`<a href="${url.cat("pocoes")}?q=${encodeURIComponent(curtaP(p.n))}">${esc(p.n)}</a>`).join(", "):"")}${gLinha("Comida",co.length?gIcones(co.map(i=>[i]),8)+(co.length>8?` <span class="nota-r">e mais ${co.length-8}</span>`:""):"")}</article>`}
function cartaoPocao(p){const e=CL.efeitos[POF[curtaP(p.n)]],base=a=>a.includes(":")?chip("item",a):a==="Poção Estranha"||a==="Frasco de Água"||/^Poção (Espessa|Comum)$/.test(a)?`<b>${esc(a)}</b>`:esc(a);
 return`<article class="g-card"><div class="g-topo">${ic("minecraft:potion",36)}<span><b>${esc(p.n)}</b>${e?`<small>${esc(e[2])}</small>`:p.n==="Poção do Mestre-Tartaruga"?"<small>Você leva bem menos dano, mas anda bem devagar.</small>":""}</span></div>
 ${p.f.map(([c,a])=>gLinha("Faz com",`${chip("item",c)} em ${base(a)}`)).join("")}${gEtiqs([...new Set(p.v.filter(([,a,b])=>raizP(a)===p.n).map(([c,,b])=>/dura mais/.test(b)?"Redstone: dura mais":"Glowstone: mais forte"))].map(t=>gEtiq(t,"bom")))}</article>`}

/* ---------------------------------------------------------------- villagers: bancada e trocas por nível */
const TRAB={"Artesão de arqueria":["archers:archers_workbench","Armas e armaduras de arqueiro"],"Apicultor":["minecraft:beehive","Tudo de abelha"],"Joalheiro":["jewelry:jewelers_kit","Gemas, anéis e colares"],"Armeiro":["minecraft:blast_furnace","Armaduras"],"Açougueiro":["minecraft:smoker","Carne e ensopado"],"Cartógrafo":["minecraft:cartography_table","Mapas e estandartes"],"Clérigo":["minecraft:brewing_stand","Pérola, redstone e frasco de XP"],"Agricultor":["minecraft:composter","Comida"],"Pescador":["minecraft:barrel","Peixe assado, peixe no balde, vara e mapas"],"Flecheiro":["minecraft:fletching_table","Arco, crossbow e flecha"],"Coureiro":["minecraft:cauldron","Armadura de couro e sela"],"Bibliotecário":["minecraft:lectern","Livros encantados"],"Pedreiro":["minecraft:stonecutter","Pedra, terracota e quartzo"],"Pastor":["minecraft:loom","Lã, cama, estandarte e quadro"],"Ferramenteiro":["minecraft:smithing_table","Ferramentas"],"Ferreiro de armas":["minecraft:grindstone","Espadas e machados"],"Monge":["paladins:monk_workbench","Runas de cura e coisas de paladino e sacerdote"],"Mercador de armas":["rogues:arms_workbench","Armas e armaduras de ladino e guerreiro"],"Taverneiro":["village_taverns:barrel","Comida e bebida"],"Mercador de magos":["runes:crafting_altar","Runas, cajados e roupas de mago"],"Vendedor ambulante":[null,"Um pouco de tudo"]};
const NIVELV=["","Novato","Aprendiz","Artesão","Especialista","Mestre"];
const slug=n=>norm(n).replace(/[^a-z0-9]+/g,"-"),urlVila=n=>BASE+"villager/"+slug(n);
const trocasDe=n=>W.tr.filter(t=>t[0]===n);
const vende=l=>l.filter(t=>t[3][0]!=="minecraft:emerald"),compraV=l=>l.filter(t=>t[3][0]==="minecraft:emerald");
const icVila=n=>TRAB[n]&&TRAB[n][0]||"minecraft:emerald";
const unicos=l=>[...new Set(l)];
function cartaoVila(n){const l=trocasDe(n),v=unicos(vende(l).map(t=>t[3][0])),c=unicos(compraV(l).flatMap(t=>t[2].map(x=>x[0])));
 return`<article class="g-card"><a class="g-topo" href="${urlVila(n)}">${ic(icVila(n),40)}<span><b>${esc(n)}</b><small>${esc(TRAB[n][1])}</small></span></a>${gLinha("Bancada",TRAB[n][0]?chip("item",TRAB[n][0]):"Não tem: ele passa andando")}${gLinha("Vende",v.length?gIcones(v.map(i=>[i]),7)+(v.length>7?` <span class="nota-r">e mais ${v.length-7}</span>`:""):"")}${gLinha("Compra",c.length?gIcones(c.map(i=>[i]),7)+(c.length>7?` <span class="nota-r">e mais ${c.length-7}</span>`:""):"")}</article>`}
function pVila(s){
 const n=Object.keys(TRAB).find(x=>slug(x)===s);if(!n)return pNada();
 const l=trocasDe(n),amb=n==="Vendedor ambulante",b=TRAB[n][0],ids=Object.keys(TRAB).sort(gCor),k=ids.indexOf(n);
 const tab=ts=>`<table class="saque trocas"><thead><tr><th>Você dá</th><th>Recebe</th><th>Vezes</th></tr></thead><tbody>${ts.map(t=>`<tr><td>${t[2].map(([i,q])=>chip("item",i,`${q} ${nomeItem(i)}`)).join(" ")}</td><td>${chip("item",t[3][0],`${t[3][1]} ${nomeItem(t[3][0])}`)}</td><td>${t[4]}</td></tr>`).join("")}</tbody></table>`;
 let corpo=`<p class="lead">${esc(TRAB[n][1])}. ${amb?"Aparece sozinho de tempos em tempos, com duas lhamas, e vai embora depois. Não tem bancada nem nível.":`São ${l.length} trocas possíveis.`}</p>`;
 if(!amb)corpo+=secao("Como ter um",`<p>Ponha ${chip("item",b)} perto de um villager sem profissão. Ele vira ${esc(n)} e começa como Novato. Cada troca dá experiência pra ele, e em cada nível abrem trocas novas.</p>`);
 corpo+=`<p class="nota-r">Cada um sorteia só algumas trocas da lista, então dois com a mesma profissão não vendem as mesmas coisas. O preço muda com a procura. "Vezes" é quantas dá pra fazer até ele repor.</p>`;
 for(const v of unicos(l.map(t=>t[1])).sort((a,b)=>a-b))corpo+=secao(amb?"Trocas":`${NIVELV[v]} <small class="nv">nível ${v}</small>`,tab(l.filter(t=>t[1]===v)));
 const viz=x=>x&&[urlVila(x),x];corpo+=vizinhas(viz(ids[k-1]),viz(ids[k+1]));
 return cabeca(n,"",[[url.cat("villagers"),"Villagers"],[null,n]],ic(icVila(n),56))+`<div class="artigo so"><div class="corpo largo">${corpo}</div></div>`+rodapeCats([[url.cat("villagers"),"Villagers"]])}

Object.assign(GUIAS,{
 classes:()=>({ic:"wizards:spell_book/fire",t:"Classes",sub:"As 15 classes: com o que cada uma luta, as 6 habilidades do livro, a recarga e a árvore inteira.",ph:"Nome da classe ou da habilidade",cl:"g-largo",
  como:[["A classe é o livro",`Quem manda é o livro de feitiços equipado. Trocou o livro, trocou de classe. ${chip("mecanica","classes-1","Como fazer o livro")}`],["Seis habilidades, em duplas","Cada livro tem duas por nível, e você grava <strong>uma de cada par</strong>. A classe nova ainda ganha um poder próprio no primeiro ponto da árvore."],["Pontos na árvore",`Matar mobs dá pontos, gastos na tecla K. Cada classe fecha em <strong>13 pontos</strong>. ${chip("mecanica","arvore-0","Como ganhar pontos")}`]],
  abas:[["","Todas","wizards:spell_book/fire"],["perto","De perto","minecraft:diamond_sword"],["longe","De longe","minecraft:bow"],["grupo","Protege o grupo","minecraft:shield"]],filtros:[],
  itens:()=>Object.keys(CLASSE).filter(c=>CL.classes[c]).map(c=>({id:c,n:SKN[c],abas:[CLASSE[c][3]],f:{},x:SKN[c]+" "+c+" "+CLASSE[c][2]+" "+habs(c).map(h=>h.n+" "+h.e).join(" "),h:()=>cartaoClasse(c)}))}),
 armasarv:()=>({ic:"minecraft:diamond_sword",t:"Árvore das armas",sub:"A segunda árvore da tecla K: vale pra qualquer classe, com pontos só dela.",ph:"Nome da arma ou da melhoria",cl:"g-largo",
  como:[["Pontos separados","Ela enche junto com a árvore das classes, matando mobs, mas os pontos são só dela."],["Seis pontos","Cada arma leva 2: a especialização e uma das melhorias. Dá pra completar <strong>3 armas</strong>."],["Só com ela na mão","O bônus vale enquanto você segura aquele tipo de arma. Sem depender da classe."]],
  filtros:[],itens:()=>D.skills.weapons.map(w=>({id:w.r.n,n:w.r.n,abas:[],f:{},x:[w.b,w.be,w.r.n,w.r.e,...w.m.flatMap(m=>[m.n,m.e,m.d])].join(" "),h:()=>`<article class="g-card">${`<ul class="arv">${noArv(w.r)}<li class="so-t">Depois, ${w.m.length>1?"uma das duas":"a melhoria"}${w.b?`, pro golpe ${esc(w.b)}`:""}</li>${w.m.map(noArv).join("")}</ul>`}</article>`}))}),
 efeitos:()=>({ic:"minecraft:potion",t:"Efeitos",sub:"O que faz cada efeito que aparece no canto do inventário, e o que dá ele.",ph:"Nome do efeito ou o que ele faz",
  como:[["Ver os seus","Os efeitos ativos ficam à direita do inventário. Passe o mouse num deles e o jogo diz o que faz e quanto muda."],["Tirar um ruim",`${chip("item","minecraft:milk_bucket")} tira todos, bons e ruins. ${chip("item","farmersdelight:hot_cocoa")} tira <strong>um ruim</strong> só.`],["Ficar mais forte",`Efeito com número romano maior é mais forte. Muitos dos de classe <strong>acumulam</strong>.`]],
  abas:[["","Todos","minecraft:potion"],["mc","Minecraft normal","minecraft:grass_block"],["classe","Das classes","wizards:spell_book/fire"],["poder","De poder e relíquia","relics_rpgs:lesser_use_health"],["outro","Bichos, comida e outros","alexsmobs:animal_dictionary"]],
  filtros:[["da","Vem de",[["","Qualquer coisa"],["p","Poção"],["c","Comida"]]]],ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)]},
  itens:()=>efeitosU().map(([id,[n,e,d]])=>{const[c,p]=dao(id);return{id,n,e,d,abas:[abaEf(id)],f:{da:new Set([c.length&&"c",p.length&&"p"])},x:n+" "+e+" "+d+" "+ondeEf(id),h(){return cartaoEfeito(this)}}})}),
 pocoes:()=>({ic:"minecraft:brewing_stand",t:"Poções",sub:"Todas as poções, do Minecraft normal e dos mods, com o ingrediente e a base de cada uma.",ph:"Nome da poção, efeito ou ingrediente",
  como:[["Pra começar",`No ${chip("item","minecraft:brewing_stand")}, com ${chip("item","minecraft:blaze_powder")} de combustível: frasco de água embaixo e ${chip("item","minecraft:nether_wart")} em cima faz a <strong>Poção Estranha</strong>, a base de quase todas.`],["Bases de magia",`Glowstone no frasco de água faz a <strong>Poção Espessa</strong>, base das poções de magia.`],["Depois de pronta",`${chip("item","minecraft:redstone")} faz durar mais, ${chip("item","minecraft:glowstone_dust")} deixa mais forte, ${chip("item","minecraft:gunpowder")} vira de arremesso. Poções iguais juntam <strong>até 8</strong>.`]],
  filtros:[],ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)]},
  itens:()=>pocoes().map(p=>({id:p.n,n:p.n,abas:[],f:{},x:p.n+" "+p.f.map(([c,a])=>nomeItem(c)+" "+enItem(c)+" "+a).join(" ")+" "+((CL.efeitos[POF[curtaP(p.n)]]||[]).join(" ")),h:()=>cartaoPocao(p)}))}),
 villagers:()=>({ic:"minecraft:emerald",t:"Villagers",sub:"As 21 profissões: a bancada de cada uma e tudo que ela compra e vende, nível por nível.",ph:"Profissão, ou item que você quer comprar ou vender",cl:"g-largo",
  como:[["Dar profissão","Ponha a bancada perto de um villager sem profissão. Quem você ainda não negociou muda de profissão se a bancada sumir."],["Subir de nível","Cada troca dá experiência pra ele. São cinco níveis, de Novato a Mestre, e cada um abre trocas novas."],["Mending",`Nenhum villager vende. ${chip("mecanica","encantar-2","Como conseguir")}`]],
  filtros:[],ordens:{nome:["Nome",(a,b)=>gCor(a.n,b.n)],mais:["Mais trocas",(a,b)=>b.q-a.q]},
  itens:()=>Object.keys(TRAB).map(n=>{const l=trocasDe(n);return{id:n,n,q:l.length,abas:[],f:{},x:n+" "+TRAB[n][1]+" "+(TRAB[n][0]?nomeItem(TRAB[n][0]):"")+" "+unicos(l.flatMap(t=>[...t[2].map(x=>x[0]),t[3][0]])).map(i=>nomeItem(i)+" "+enItem(i)).join(" "),h:()=>cartaoVila(n)}})})
});

/* ---------------------------------------------------------------- teclas e comandos */
const TECLAS_G=[["Lutar e se mexer",["R","Botão direito","2 a 9","Alt + número","G","X","W A D","Alt esquerdo","Tecla do lado do 1","Espaço"]],["Inventário e itens",["B","P","R / U","K","Shift"]],["Mapa",["M","Z","J","U","Y"]],["Tela e câmera",["C","F1","F5","F6","F7","=","-","H"]],["Shader e FPS",["I","F10","F9","Shift + F8","Alt + F8"]]];
const TECLAS_X=[["O","Mostra e esconde a lista de itens, com o inventário aberto"],["]","Configurações do mapa grande"]];
/* [comando, o que faz, mecânica] : conferidos no código de cada mod. Só os que qualquer jogador usa */
const COMANDOS=[
["/achar <item>","Acende por 30 segundos os baús, barris e caixas de shulker a até 32 blocos que têm o item. Em português ou inglês.","mochila-13"],
["/afk","Os bichos ignoram você e nada causa dano até você voltar. Pule pra sair.","explorar-29"],
["/loja","Leva ao mercado: compra e vende com esmeralda, com estoque de verdade e encomendas em dobro.","explorar-35"],
["/afk opcoes","Troca o jeito de sair do AFK: outra tecla, um botão do mouse ou mexer o mouse.","explorar-29"],
["/arrumar","Liga e desliga, só pra você, os baús que se arrumam sozinhos ao fechar.","mochila-6"],
["/particulas","Abre a lista de efeitos que saem de você, com as cores.","explorar-31"],
["/particulas desligar","Tira o efeito que você está usando.","explorar-31"],
["/eco apagar","Apaga o fantasma de uma morte. Chegue perto dele antes.","explorar-21"],
["/x1","Abre o menu da arena, igual à tecla G.","explorar-18"],
["/cassino","Leva você pro cassino. /cassino sair traz de volta.","explorar-24"],
["/blackjack","Vai pro cassino e já senta na mesa de blackjack.","explorar-24"],
["/creeper","Vai direto pro Creeper Crash.","explorar-25"],
["/truco","Vai direto pra mesa de truco. Lugar vazio vira bot.","explorar-26"],
["/roleta","Vai direto pra roleta.","explorar-32"],
["/dardos","Vai direto pro alvo de dardos.","explorar-34"]];
const filtraC=(ph)=>`<div class="g-barra"><input type="search" id="filtro" placeholder="${ph}" aria-label="${ph}" autocomplete="off"><span id="conta" role="status"></span></div>`;
function pTeclas(){const usadas=new Set(TECLAS_G.flatMap(g=>g[1])),K=[...KEYS.filter(k=>k[0][0]!=="/"),...TECLAS_X],resto=K.filter(k=>!usadas.has(k[0]));
 const linha=k=>`<div class="card tecla" data-f="${esc(norm(k[0]+" "+k[1]))}"><kbd>${esc(k[0])}</kbd><span>${esc(k[1])}</span></div>`;
 return`${migalha([[null,"Teclas"]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("minecraft:lever",44)}</span><h1>Teclas</h1><p class="sub">As teclas que o pack põe no jogo. Pra mudar alguma: Opções, Controles, Teclas.</p></header>${filtraC("O que você quer fazer, ou a tecla")}
 <div id="cards" class="tk">${[...TECLAS_G.map(([t,l])=>[t,l.map(x=>K.find(k=>k[0]===x)).filter(Boolean)]),["Outras",resto]].filter(g=>g[1].length).map(([t,l])=>`<section class="tk-g"><h2>${t}</h2><div>${l.map(linha).join("")}</div></section>`).join("")}</div>
 <p class="nota-r">No chat também tem atalho: veja os ${`<a href="${BASE}comandos">comandos</a>`}. Pra mudar o botão de cada habilidade: ${chip("mecanica","classes-2")}</p>`}
function pComandos(){return`${migalha([[null,"Comandos"]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("minecraft:writable_book",44)}</span><h1>Comandos</h1><p class="sub">Aperte T, escreva e dê Enter. Qualquer um pode usar. Clique num deles pra copiar.</p></header>${filtraC("O que você quer fazer, ou o comando")}
 <div id="cards" class="cmds">${COMANDOS.map(([c,t,m])=>`<div class="card cmd" data-f="${esc(norm(c+" "+t))}"><button type="button" class="copia" data-copia="${esc(c.replace(/ <.*$/," "))}" aria-label="Copiar ${esc(c)}"><code>${esc(c)}</code><span aria-live="polite">Copiar</span></button><p>${esc(t)}</p>${chip("mecanica",m,"Saber mais")}</div>`).join("")}</div>`}
function pEntrar(){return`${migalha([[null,"Entrar no server"]])}<header class="titulo com-ic"><span class="ic-topo" aria-hidden="true">${ic("waystones:warp_stone",44)}</span><h1>Entrar no server</h1><p class="sub">Você precisa de uma conta do Minecraft Java. No Windows, o launcher cuida do resto.</p></header>
 <div class="artigo so"><div class="corpo"><div class="chips"><a class="botao" href="${SITE}#baixar">Baixar o launcher</a><a class="botao" href="${SITE}#jogar">Ver se o server está aberto</a></div>
 ${secao("Com o launcher",`<ol class="lista-n"><li>Extraia o zip e abra o <b>Instalar Netheria.exe</b>. Se o Windows avisar, clique em Mais informações e Executar assim mesmo.</li><li>O launcher abre sozinho e fica na área de trabalho. Se faltar o app Modrinth ou a sua conta do Minecraft, ele mostra o que fazer.</li><li>Já tem o modpack no app? Ele acha a sua instância e atualiza nela mesma: mapa, pontos, prints e ajustes ficam. Se não tem, ele instala.</li><li>Daí pra frente é abrir e clicar em Jogar. Ele atualiza tudo e entra direto no server.</li></ol>`)}
 ${secao("Sem o launcher",`<ol class="lista-n"><li>Baixe o arquivo .mrpack no site. No app Modrinth, crie uma instância nova e escolha importar de arquivo.</li><li>Nas opções da instância, em Java e memória, ponha 8192 MB.</li><li>No jogo: Multijogador, Conexão direta, e cole o endereço que está no site.</li><li>Cada versão nova entra como outra instância. Pra levar o mapa explorado, copie a pasta <b>xaero</b> da antiga pra nova.</li></ol>`)}
 ${secao("Quando dá problema",`<ul class="lista-n"><li>O jogo está pesado: ${chip("mecanica","mundo-10")} ${chip("mecanica","mundo-6")}</li><li>Caiu do server: ${chip("mecanica","explorar-28")}</li><li>A primeira abertura demora: ${chip("mecanica","explorar-11")}</li></ul>`)}
 ${secao("Entrei, e agora?",`<div class="chips">${chip("cat","classes")}<a class="chip" href="${BASE}teclas">${ic("minecraft:lever",22)}Teclas</a><a class="chip" href="${BASE}comandos">${ic("minecraft:writable_book",22)}Comandos</a>${chip("cat","mecanicas")}</div><p class="nota-r">Na capa da wiki tem as dez coisas que mais mudam do Minecraft normal.</p>`)}</div></div>`}
/* páginas soltas: caminho -> [título, desenha, ícone, palavras da busca] */
const AJUDA_P={teclas:["Teclas",pTeclas,"minecraft:lever","tecla atalho atalhos botao controles teclado keybind qual aperta"],comandos:["Comandos",pComandos,"minecraft:writable_book","comando chat barra digitar /afk /achar /cassino /particulas"],entrar:["Entrar no server",pEntrar,"waystones:warp_stone","instalar baixar launcher jogar servidor server ip endereco modrinth mrpack download"]};
function ligaCopia(){for(const b of $$("[data-copia]",main))b.onclick=async()=>{const s=$("span",b);try{await navigator.clipboard.writeText(b.dataset.copia);s.textContent="Copiado"}catch{s.textContent="Não deu"}b.classList.add("ok");setTimeout(()=>{s.textContent="Copiar";b.classList.remove("ok")},1500)}}

/* ---------------------------------------------------------------- tabelas que só o Manual tinha */
const tabela=(cab,ls)=>`<table class="saque"><thead><tr>${cab.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${ls.map(l=>`<tr>${l.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const tabPeixe=()=>tabela(["Peixe","Onde pesca","Isca preferida"],FISH.map(([p,o,i])=>[chip("item","fishofthieves:"+p),esc(o),i?chip("item","fishofthieves:"+i):"Qualquer uma"]));
const tabRuna=()=>tabela(["Runa","Quem usa","Rende 2 na mão, 8 no altar","Rende 4 na mão, 16 no altar"],RUNES.map(([r,q,a,b])=>[chip("item",r),esc(q),a.map(i=>chip("item",i)).join(" "),b.map(i=>chip("item",i)).join(" ")]));
const tabDoma=()=>tabela(["Bicho","Com o quê","Detalhe"],DOMAR.map(([b,i,o])=>[esc(b),chip("item",i),esc(o||"")]));
const TAB_MEC={"runas-1":["Quanto rende cada material",tabRuna],"runas-3":["Quanto rende cada material",tabRuna],"pesca-0":["Onde pescar cada peixe",tabPeixe],"pesca-1":["Onde pescar cada peixe",tabPeixe],"bichos-2":["Comida de cada um",tabDoma]};
const secTabela=id=>TAB_MEC[id]?secao(TAB_MEC[id][0],TAB_MEC[id][1](),"tabela"):"";
const secPeixe=id=>{const f=FISH.find(x=>"fishofthieves:"+x[0]===id);return f?secao("Onde pescar",`<p>${esc(f[1])}. ${f[2]?`Vem muito mais com ${chip("item","fishofthieves:"+f[2])} no anzol.`:"Não tem isca preferida."}</p><div class="chips">${chip("mecanica","pesca-1")}${chip("mecanica","pesca-0")}</div>`):""};
