/* Páginas de consulta da wiki: classes, efeitos, poções, villagers, teclas, comandos e como entrar. Carrega depois do guias.js
   e antes do wiki.js. As listas entram no GUIAS (mesmo molde das outras) e as páginas soltas no AJUDA. Habilidades e efeitos
   vêm do classes.json (tools/wiki_classes.py); árvore, trocas e poções, do que a wiki já lia. */
let CL={classes:{},efeitos:{}};

/* ---------------------------------------------------------------- classes */
/* página da mecânica e arma de cada uma: [mecânica, arma pra mostrar, com o que luta, jeito] */
const CLASSE={
arcane:["classes-0","wizards:staff_arcane","Cajado ou varinha arcana","longe","Dano de longe que atravessa e persegue, e um teleporte curto pra fugir."],
fire:["classes-0","wizards:staff_fire","Cajado ou varinha de fogo","longe","Dano em área: meteoro, parede de fogo e uma hidra que nasce onde você olha e ataca sozinha."],
frost:["classes-0","wizards:staff_frost","Cajado ou varinha de gelo","longe","Congela, deixa lento e chama um elemental onde você olha, pra lutar junto."],
archer:["classes-0","minecraft:bow","Arco ou crossbow","longe","Marca o alvo pra ele levar mais dano, arma raízes no chão, chuva de flechas e uma matilha de lobos que nasce onde você olha."],
paladin:["classes-0","paladins:diamond_claymore","Claymore, martelo, maça ou escudo","perto","Bate de perto, cura a galera e segura golpe com proteção."],
priest:["classes-0","paladins:holy_staff","Cajado ou varinha sagrada","grupo","O curandeiro: cura em volta, dá escudo e ergue uma barreira."],
rogue:["classes-0","rogues:diamond_dagger","Adaga ou foice, uma em cada mão","perto","Some, aparece nas costas do alvo e atordoa."],
warrior:["classes-0","rogues:diamond_double_axe","Machado duplo ou glaive","perto","Aguenta na frente, quebra a armadura do alvo e faz sangrar. Com o livro dele, os dois machados racham até 35% da armadura e, com a melhoria da árvore da arma, gastam 6% do set de outro jogador por golpe."],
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
 corpo+=secao("Como virar "+esc(SKN[c]),`<ol class="lista-n"><li>Na ${chip("item","spell_engine:spell_binding")}, transforme um ${chip("item","minecraft:book")} no ${chip("item",L.l)}, por 1 nível.</li><li>Equipe o livro no espaço de livro de feitiços, no inventário.</li><li>De volta na mesa, grave as habilidades: cabem 4, de qualquer nível. A de nível 20 pede 7 estantes em volta, a de 30 pede 14 e a de 40 pede 18.</li>${g?`<li>Leve ${chip("item",g)}: ${g.startsWith("runes:")?"cada feitiço gasta uma runa":"algumas habilidades gastam"}.</li>`:""}</ol><div class="chips">${chip("mecanica","classes-1")}${chip("mecanica","classes-2")}${chip("mecanica","classes-10")}${g&&g.startsWith("runes:")?chip("mecanica","runas-1"):""}</div>`,"virar");
 corpo+=secao("Habilidades do livro",[2,3,4].map(v=>`<h3 class="hab-n">Nível ${NIVEL[v]}</h3><div class="habs">${L.h.filter(h=>h.v===v).map(h=>`<article class="hab" id="${h.i.split(":")[1]}">${ic(icHab(h),46)}<div><b>${esc(h.n)}</b>${h.e&&h.e!==h.n?`<i lang="en">${esc(h.e)}</i>`:""}</div><p>${esc(h.d)}</p>${gEtiqs([h.r&&gEtiq("Recarga de "+seg(h.r)),h.c&&gEtiq(`${MODO_H[h.t]} ${seg(h.c)}`),h.a&&gEtiq("Alcance de "+n1(h.a)+" blocos")])}</article>`).join("")}</div>`).join("")+`<p class="nota-r">Os números são os de fábrica, sem a árvore. ${chip("mecanica","arvore-7")}</p>`,"habilidades");
 corpo+=secao("Árvore de habilidades",`<p>Na tecla K. O primeiro ponto abre a classe, e em cada andar tem o bônus, as passivas, os feitiços melhorados e as melhorias deles. Dá pra comprar tudo, com 28 pontos. Passiva e melhoria vêm em dupla: uma fica ligada, e um clique troca de graça.</p><ul class="arv"><li class="so-t">Pra abrir a classe</li>${noArv(a.r)}<li class="so-t">Bônus de cada andar</li>${noArv(a.b)}</ul>`+a.t.map((t,i)=>`<h3>Andar ${i+1}</h3><ul class="arv"><li class="so-t">Passivas: uma fica ligada</li>${t.p.map(noArv).join("")}</ul><div class="arv-2">${t.s.map(s=>`<ul class="arv"><li class="so-t">Pra quem usa ${esc(s.b)}</li>${noArv(s.r)}<li class="so-t">Melhorias: uma fica ligada</li>${s.m.map(noArv).join("")}</ul>`).join("")}</div>`).join("")+`<div class="chips">${chip("mecanica","arvore-0")}${chip("mecanica","arvore-2")}${chip("cat","armasarv")}</div>`,"arvore");
 const viz=x=>x&&[urlClasse(x),SKN[x]];corpo+=vizinhas(viz(ids[n-1]),viz(ids[n+1]));
 return cabeca(SKN[c],"",[[url.cat("classes"),"Classes"],[null,SKN[c]]],ic(L.l,56))+`<div class="artigo">${infobox(SKN[c],`<span class="grande">${ic(L.l,64)}</span>`,[["Luta",JEITO[k[3]]],["Usa",temItem(k[1])?chip("item",k[1],k[2]):esc(k[2])],["Livro",chip("item",L.l)],["Gasta",g?chip("item",g):"Nada"],["De onde vem",nova?"Feita pro pack":esc(modDe(L.l.split(":")[0]))]])}<div class="corpo">${corpo}</div></div>`+rodapeCats([[url.cat("classes"),"Classes"],[url.cat("cap-classes"),"Classes e magia"],[url.cat("cap-arvore"),"Árvore de habilidades"]])}
/* a árvore de uma ferramenta inteira, de baixo pra cima */
const cartaoFer=t=>{const N=t.nos,lados=a=>[1,2].filter(i=>N[a+i]),par=(a,q)=>`<div${lados(a).length>1?` class="arv-2"`:""}>${lados(a).map(i=>`<ul class="arv"><li class="so-t">${q}</li>${noArv(N[a+i])}<li class="so-t">Depois, uma das duas</li>${noArv(N[a+i+"x"])}${noArv(N[a+i+"y"])}</ul>`).join("")}</div>`;
 return`<article class="g-card"><div class="g-topo">${ic(t.i,44)}<span><b>${esc(t.n)}</b><small>${esc(t.f[0].toUpperCase()+t.f.slice(1))}</small></span></div><p>${esc(t.d)}</p><p><b>Como sobe:</b> ${esc(t.g)}</p><ul class="arv"><li class="so-t">Pra começar</li>${noArv(N.raiz)}${lados("a").length>1?noArv({...N.poder1,n:N.poder1.n.replace(/ I$/,"")+", 3 vezes"}):[1,2,3].map(i=>noArv(N["poder"+i])).join("")}${[1,2,3].map(i=>`<li class="so-t">Bônus ${i}: escolha um</li>${noArv(N["p"+i+"a"])}${noArv(N["p"+i+"b"])}`).join("")}</ul>${par("a","Primeira habilidade")}${par("b","Segunda habilidade")}<ul class="arv"><li class="so-t">No topo</li>${noArv(N.mestre)}</ul></article>`};
const cartaoMaestria=t=>{const N=t.nos;return`<article class="g-card"><div class="g-topo">${ic(t.i,44)}<span><b>${esc(t.n)}</b><small>8 pontos</small></span></div><ul class="arv"><li class="so-t">Pra começar</li>${noArv(N.raiz)}${noArv({...N.m1,n:N.m1.n.replace(/ I$/,"")+", 3 vezes"})}${[1,2,3].map(i=>`<li class="so-t">Dupla ${i}: escolha um</li>${noArv(N["p"+i+"a"])}${noArv(N["p"+i+"b"])}`).join("")}<li class="so-t">No topo</li>${noArv(N.mestre)}</ul></article>`};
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
  como:[["A classe é o livro",`Quem manda é o livro de feitiços equipado. Trocou o livro, trocou de classe. ${chip("mecanica","classes-1","Como fazer o livro")}`],["Seis habilidades, quatro no livro","Cada livro tem duas por nível, e você grava <strong>quatro, de qualquer nível</strong>. A classe nova ainda ganha um poder próprio no primeiro ponto da árvore."],["Pontos na árvore",`Matar mobs dá pontos, gastos na tecla K. Uma classe inteira leva <strong>28 pontos</strong>, e só vale a do livro equipado. ${chip("mecanica","arvore-0","Como ganhar pontos")}`]],
  abas:[["","Todas","wizards:spell_book/fire"],["perto","De perto","minecraft:diamond_sword"],["longe","De longe","minecraft:bow"],["grupo","Protege o grupo","minecraft:shield"]],filtros:[],
  itens:()=>Object.keys(CLASSE).filter(c=>CL.classes[c]).map(c=>({id:c,n:SKN[c],abas:[CLASSE[c][3]],f:{},x:SKN[c]+" "+c+" "+CLASSE[c][2]+" "+habs(c).map(h=>h.n+" "+h.e).join(" "),h:()=>cartaoClasse(c)}))}),
 armasarv:()=>({ic:"minecraft:diamond_sword",t:"Árvore das armas",sub:"20 armas, cada uma com nível, 8 pontos e árvore só dela. Vale pra qualquer classe.",ph:"Nome da arma, da melhoria ou o que ela faz",cl:"g-largo",
  como:[["Sobe lutando",`Mate monstros com a arma na mão e ela ganha XP. Cada nível dá 1 ponto. ${chip("mecanica","arvore-5","Quanto leva")} ${chip("mecanica","arvore-19")}`],["Uma de cada par","São 8 pontos, e enchem o meio da árvore e <strong>um lado</strong> de cada dupla. Pegou uma, a outra trava."],["Só com ela na mão","O bônus vale enquanto você segura aquele tipo de arma. Sem depender da classe."]],
  filtros:[],itens:()=>(D.skills.arms||[]).map(t=>({id:t.id,n:t.n,abas:[],f:{},x:[t.n,...Object.values(t.nos).flatMap(n=>[n.n,n.d])].join(" "),h:()=>cartaoMaestria(t)}))}),
 ferramentasarv:()=>({ic:"minecraft:diamond_pickaxe",t:"Árvore das ferramentas",sub:"Picareta, machado, pá, enxada, a bigorna do Reparador e as poções do Alquimista: cada uma com nível, 12 pontos e duas habilidades. Servem pra trabalhar. Na luta, só as poções do Alquimista contam.",ph:"Ferramenta, habilidade ou o que você quer fazer",cl:"g-largo",
  como:[["Sobe trabalhando",`Cada uma ganha XP no serviço dela, e cada nível dá 1 ponto. ${chip("mecanica","arvore-11","Quanto cada coisa dá")}`],["Uma de cada par","São 12 pontos, e enchem <strong>um lado</strong> de cada escolha. Pegou uma, a outra trava."],["Duas habilidades",`Com a ferramenta na mão (no Reparador, o ${chip("item","ferramentas:martelo_de_reparador")}; no Alquimista, a ${chip("item","ferramentas:frasqueira")}), <kbd>V</kbd> usa a primeira e <kbd>Shift</kbd> + <kbd>V</kbd> a segunda. ${chip("mecanica","arvore-12","Como usar")}`]],
  filtros:[],itens:()=>(D.skills.tools||[]).map(t=>({id:t.id,n:t.n,abas:[],f:{},x:[t.n,t.f,t.d,...Object.values(t.nos).flatMap(n=>[n.n,n.d])].join(" "),h:()=>cartaoFer(t)}))}),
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
const TECLAS_G=[["Lutar e se mexer",["R","Botão direito","2 a 9","Alt + número","G","X","W A D","Alt esquerdo","Tecla do lado do 1","Espaço"]],["Inventário e itens",["B","P","R / U","K","V","Shift"]],["Mapa",["M","Z","J","U","Y"]],["Tela e câmera",["C","F1","F5","F6","F7","=","-","H"]],["Shader e FPS",["I","F10","F9","Shift + F8","Alt + F8"]]];
const TECLAS_X=[["O","Mostra e esconde a lista de itens, com o inventário aberto"],["]","Configurações do mapa grande"]];
/* [comando, o que faz, mecânica] : conferidos no código de cada mod. Só os que qualquer jogador usa */
const COMANDOS=[
["/achar <item>","Acende por 30 segundos os baús, barris e caixas de shulker a até 32 blocos que têm o item. Em português ou inglês.","mochila-13"],
["/afk","Os bichos ignoram você e nada causa dano até você voltar. Pule pra sair.","explorar-29"],
["/loja","Leva ao mercado: venda o que sobra, compre com esmeralda e beba na taverna. /loja sair traz de volta.","explorar-35"],
["/ferreiro","Leva ao ferreiro do mercado: derreta armadura, arma e ferramenta e receba parte do material, ou troque 2 cristais de armadura por 1 à sua escolha. /loja sair traz de volta.","explorar-41"],
["/selaria","Leva à selaria do mercado: prove e compre skin, chapéu, roupa, olhos e rastro pra suas montarias. As 3 raras trocam junto com a vitrine da loja. /loja sair traz de volta.","explorar-42"],
["/coroa","Abre a disputa pela coroa do server: dê seu lance, veja o que ela dá, desafie quem usa agora num Golpe de Estado e, com a coroa, escolha quem pode vir falar com você.","explorar-44"],
["/terreno","Protege uma área sua no Overworld e outra no Nether, marcada numa vista por cima, e escolhe o que cada pessoa pode fazer nela. Em Melhorias, esmeraldas compram tamanho, visual, moradores e festa. /terreno recado deixa um recado na casa em que você está.","explorar-45"],
["/mordomo","Abre a despensa do seu mordomo: pedir item dos baús, marcar baús e ver o diário dele. Dentro do seu terreno, depois de contratar.","explorar-73"],
["/cozinheira","Abre o cardápio da sua cozinheira: escolher os pratos que ela mantém prontos, ver o que falta e o diário dela. Dentro do seu terreno, depois de contratar.","explorar-74"],
["/lavrador","Abre a roça do seu lavrador: quantas plantas estão prontas, quais ele pode colher e o diário dele. Dentro do seu terreno, depois de contratar.","explorar-75"],
["/barman","Abre o cardápio do bar da casa: pedir bebida e, se o terreno é seu, escolher o que a visita bebe e ver o diário dele. Vale pra quem pode entrar no terreno.","explorar-76"],
["/tratador","Abre o curral: até quantos de cada bicho criar, lã, ovo, leite e o diário dele. Dentro do seu terreno, depois de contratar.","explorar-77"],
["/forja","Abre a forja da casa: pedir o conserto de uma peça do baú, ligar o conserto sozinho e ver o diário do ferreiro. Dentro do seu terreno, depois de contratar.","explorar-78"],
["/correio","Abre o correio: mandar itens dos seus baús pro baú de um amigo. /correio aqui, olhando pra um baú do seu terreno, escolhe onde as encomendas chegam; /correio parar deixa de receber.","explorar-79"],
["/jardineiro","Abre o jardineiro: ligar ou desligar tochas, flores e o corte do mato no seu terreno.","explorar-80"],
["/banco","Abre seu cofre: deposite, saque, transfira pros amigos, cobre e veja o extrato.","explorar-46"],
["/trocar","Troca itens e esmeraldas do banco com um amigo, de qualquer distância. Sem nome, mostra quem está no server.","explorar-60"],
["/ricos","Mostra as três pessoas com mais esmeraldas no banco, o seu lugar e quanto falta pra subir. Só você vê.","explorar-70"],
["/impostometro","Mostra quantas esmeraldas você já gastou neste mês da loja e em quê. Só você vê.","explorar-59"],
["/afk opcoes","Troca o jeito de sair do AFK: outra tecla, um botão do mouse ou mexer o mouse.","explorar-29"],
["/arrumar","Liga e desliga, só pra você, os baús que se arrumam sozinhos ao fechar.","mochila-6"],
["/particulas","Abre a lista de efeitos que saem de você, com as cores.","explorar-31"],
["/particulas desligar","Tira o efeito que você está usando.","explorar-31"],
["/eco apagar","Apaga o fantasma de uma morte. Chegue perto dele antes.","explorar-21"],
["/x1","Abre o menu da arena, igual à tecla G.","explorar-18"],
["/gladiador","Chama quem está online pra lutar junto contra guerreiros controlados pelo jogo. Ainda em teste.","explorar-18"],
["/gladiador x1","Só você contra um guerreiro. Dá pra pôr o nível no fim: facil, medio ou dificil.","explorar-18"],
["/cassino","Leva você pro cassino. /cassino sair traz de volta.","explorar-24"],
["/apostar","Põe o valor que você digitar, no jogo do cassino em que está sentado. Exemplo: /apostar 300.","explorar-24"],
["/blackjack","Vai pro cassino e já senta na mesa de blackjack.","explorar-24"],
["/creeper","Vai direto pro Creeper Crash.","explorar-25"],
["/truco","Vai direto pra mesa de truco. Lugar vazio vira bot.","explorar-26"],
["/roleta","Vai direto pra roleta.","explorar-32"],
["/dardos","Vai direto pro alvo de dardos.","explorar-34"],
["/bar","Vai pro bar do cassino e já senta. Sentado, abre o cardápio do Juarez, com a promoção do dia.","explorar-37"],
["/bar rodada","No cassino, paga um chope pra todo mundo que está lá. Custa 2 esmeraldas por pessoa.","explorar-52"],
["/bar cardapio","No cassino, abre o cardápio do Juarez sem ir até o balcão. De pé e sem copo na mão, senta você no bar primeiro.","explorar-38"],
["/balada","Leva você pra balada, na calçada. /balada sair traz de volta.","explorar-47"],
["/balada volume","Muda o volume da música da balada e da que sai de quem usa o /som, só pra você.","explorar-47"],
["/estabulo","Leva você pro vale das suas montarias. /estabulo sair traz de volta.","chefes-51"],
["/estabulo nome","Visita o estábulo de outro jogador.","chefes-51"],
["/estabulo melhorias","Abre o painel de cenário, celeiro, céu e brinquedos.","chefes-51"],
["/estabulo recolher","Guarda as suas montarias que estão soltas pelo mundo.","chefes-51"],
["/estabulo porta","Abre ou fecha o seu estábulo pra visita.","chefes-51"],
["/cinema","Leva você pro cinema. /cinema sair traz de volta.","explorar-68"],
["/cinema passar","Abre no navegador a página pra passar um filme no telão. Um por vez.","explorar-68"],
["/cinema parar","Encerra o filme que você está passando.","explorar-68"],
["/cinema volume","Muda o volume do filme, só pra você. Exemplo: /cinema volume 40.","explorar-68"],
["/fliperama","Leva você pro fliperama, com mini jogos valendo esmeralda. /fliperama sair traz de volta.","explorar-53"],
["/fliperama frog","Vai pro fliperama e já entra na fila do Frog.","explorar-53"],
["/fliperama spleef","Vai pro fliperama e já entra na fila do Spleef.","explorar-54"],
["/fliperama corrida","Vai pro fliperama e já entra na fila da Corrida.","explorar-55"],
["/fliperama parkour","Vai pro fliperama e já entra na fila do Parkour.","explorar-56"],
["/fliperama quiz","Vai pro fliperama e já entra na fila do Quiz.","explorar-57"],
["/fliperama tema","Na fila do Quiz, escolhe o tema das perguntas.","explorar-57"],
["/fliperama impostor","Vai pro fliperama e já entra na fila do Impostor.","explorar-64"],
["/fliperama ludo","Vai pro fliperama e já entra na fila do Ludo.","explorar-71"],
["/fliperama kart","Vai pro fliperama e já entra na fila do Kart.","explorar-58"],
["/fliperama sozinho corrida","Escolhe uma pista e corre sozinho, de graça, contra o relógio. Também vale com parkour.","explorar-55"],
["/fliperama pista","Na fila da Corrida ou do Parkour, abre a escolha de pista.","explorar-55"],
["/fliperama valendo <n>","Na fila de um jogo, muda quantas esmeraldas cada um paga pra entrar.","explorar-53"],
["/evento","Leva pra sala de espera do evento do fliperama, que acontece a cada hora.","explorar-63"],
["/tell <nome> <mensagem>","Manda uma mensagem que só aquela pessoa vê.","explorar-22"],
["/r <mensagem>","Continua a última conversa privada, com quem você escreveu ou recebeu por último.","explorar-22"]];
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
const AJUDA_P={loja:["Como funciona a loja",()=>pMecanica(LOJA),"minecraft:emerald","loja mercado vender venda comprar compra esmeralda dinheiro preco limite atingido feira tema promocao vitrine cofre leilao lance mending villager"],teclas:["Teclas",pTeclas,"minecraft:lever","tecla atalho atalhos botao controles teclado keybind qual aperta"],comandos:["Comandos",pComandos,"minecraft:writable_book","comando chat barra digitar /afk /achar /cassino /particulas"],entrar:["Entrar no server",pEntrar,"waystones:warp_stone","instalar baixar launcher jogar servidor server ip endereco modrinth mrpack download"]};
function ligaCopia(){for(const b of $$("[data-copia]",main))b.onclick=async()=>{const s=$("span",b);try{await navigator.clipboard.writeText(b.dataset.copia);s.textContent="Copiado"}catch{s.textContent="Não deu"}b.classList.add("ok");setTimeout(()=>{s.textContent="Copiar";b.classList.remove("ok")},1500)}}

/* ---------------------------------------------------------------- tabelas que só o Manual tinha */
const tabela=(cab,ls)=>`<table class="saque"><thead><tr>${cab.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${ls.map(l=>`<tr>${l.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const tabPeixe=()=>tabela(["Peixe","Onde pesca","Isca preferida"],FISH.map(([p,o,i])=>[chip("item","fishofthieves:"+p),esc(o),i?chip("item","fishofthieves:"+i):"Qualquer uma"]));
const tabRuna=()=>tabela(["Runa","Quem usa","Rende 2 na mão, 8 no altar","Rende 4 na mão, 16 no altar"],RUNES.map(([r,q,a,b])=>[chip("item",r),esc(q),a.map(i=>chip("item",i)).join(" "),b.map(i=>chip("item",i)).join(" ")]));
const tabDoma=()=>tabela(["Bicho","Com o quê","Detalhe"],DOMAR.map(([b,i,o])=>[esc(b),chip("item",i),esc(o||"")]));
const TAB_MEC={"runas-1":["Quanto rende cada material",tabRuna],"runas-3":["Quanto rende cada material",tabRuna],"pesca-0":["Onde pescar cada peixe",tabPeixe],"pesca-1":["Onde pescar cada peixe",tabPeixe],"bichos-2":["Comida de cada um",tabDoma]};
const secTabela=id=>TAB_MEC[id]?secao(TAB_MEC[id][0],TAB_MEC[id][1](),"tabela"):"";
const secPeixe=id=>{const f=FISH.find(x=>"fishofthieves:"+x[0]===id);return f?secao("Onde pescar",`<p>${esc(f[1])}. ${f[2]?`Vem muito mais com ${chip("item","fishofthieves:"+f[2])} no anzol.`:"Não tem isca preferida."}</p><div class="chips">${chip("mecanica","pesca-1")}${chip("mecanica","pesca-0")}</div>`):""};
/* ---------------------------------------------------------------- a loja explicada do zero (mod-loja, docs/64): entra na página da mecânica dela.
   Todo número daqui sai do Precos.java e do loja_catalogo.json; mudou lá, muda aqui */
const LOJA="explorar-35",tela=t=>`<span class="lj-tela">${t}</span>`,listaL=(l,t="ul")=>`<${t} class="lista-n">${l.map(x=>`<li>${x}</li>`).join("")}</${t}>`;
/* loja de treino: a mesma conta do mod, com preços de exemplo. [item, preço normal do pack, quantos cabem na prateleira] */
const LJ=[["minecraft:coal",4,1024],["minecraft:iron_ingot",12,512],["minecraft:slime_ball",24,256]],LJ_SOBE=20,LJ_JUNTA=200;
const ljPaga=(p,s,t)=>p*(1.3-.9*Math.min(1,s/t)),ljPack=(p,s,t)=>{let v=0;for(let n=0;n<64;n++)v+=ljPaga(p,s+n,t)/64;return v},ljN=v=>(Math.round(v*10)/10).toLocaleString("pt-BR");
let LT=null;
const ljNova=()=>({limite:60,ganhou:0,s:LJ.map(x=>x[2]/4)});
/* item por item, porque cada um baixa o preço do seguinte: quantos couberam no limite e quanto valeram */
function ljVende(k){const[,p,t]=LJ[k];let n=0,v=0;for(;n<64;n++){const x=ljPaga(p,LT.s[k]+n,t)/64;if(v+x>LT.limite+1e-9)break;v+=x}
 LT.s[k]=Math.min(t,LT.s[k]+n);LT.limite=Math.max(0,LT.limite-v);LT.ganhou+=v;return[n,v]}
function ljPassa(){LT.limite=Math.min(LJ_JUNTA,LT.limite+LJ_SOBE);LT.s=LT.s.map((s,k)=>{const m=LJ[k][2]/2;return s>m?s-Math.ceil((s-m)/2):s})}
const ljTreino=()=>`<div class="lj" id="lj"><div class="lj-topo"><div><small>Esmeraldas que você ganhou</small><b id="lj-b"></b></div><div><small>Você ainda pode ganhar</small><b id="lj-l"></b><span class="barrinha" id="lj-lb"><i></i></span></div></div>
 <ul>${LJ.map(([i],k)=>`<li>${ic(i,36)}<div><b>${esc(nomeItem(i))}</b><small id="lj-p${k}"></small><span class="barrinha" id="lj-s${k}"><i></i></span></div><button type="button" class="botao" data-lj="${k}">Vender 1 pack</button></li>`).join("")}</ul>
 <p id="lj-d" aria-live="polite"></p><div class="lj-pe"><button type="button" class="botao" data-lj="passa">Passar 2h20 de jogo</button><button type="button" class="lj-zera" data-lj="zera">Começar de novo</button></div></div>`;
function ligaLoja(){const cx=$("#lj");if(!cx)return;LT=ljNova();
 const mostra=t=>{$("#lj-b").textContent=Math.floor(LT.ganhou+1e-9);$("#lj-l").textContent=Math.floor(LT.limite+1e-9);$("#lj-lb").style.setProperty("--v",LT.limite/LJ_JUNTA);
  LJ.forEach(([,p,t],k)=>{const c=LT.s[k]/t;$("#lj-p"+k).textContent=`paga ${ljN(ljPack(p,LT.s[k],t))} por pack, prateleira ${Math.round(c*100)}% cheia`;$("#lj-s"+k).style.setProperty("--v",c)});
  const d=$("#lj-d");d.textContent=t;if(!calmo){d.classList.remove("novo");void d.offsetWidth;d.classList.add("novo")}};
 cx.onclick=e=>{const b=e.target.closest("[data-lj]");if(!b)return;const a=b.dataset.lj;
  if(a==="zera"){LT=ljNova();return mostra("Tudo como no começo. Venda alguma coisa.")}
  if(a==="passa"){const cheio=LT.limite>=LJ_JUNTA,sobra=LT.s.some((s,k)=>s>LJ[k][2]/2);ljPassa();return mostra((cheio?"Passaram 2h20, mas você já está em 200, o máximo que junta.":"Passaram 2h20 com gente jogando. O seu limite subiu 20.")+(sobra?" A prateleira cheia demais esvaziou um pouco, e o preço subiu.":""))}
  const k=+a,[i,p,t]=LJ[k],[n,v]=ljVende(k),N=nomeItem(i);
  mostra(!n?"Limite atingido. O item continua com você. Passe 2h20 pra poder vender de novo.":n<64?`Só couberam ${n}: com isso o seu limite acabou. O resto continua com você.`:`Vendeu 64 de ${N} por ${ljN(v)}. `+(LT.s[k]<t?`Seu limite desceu, a prateleira encheu mais e o próximo pack paga ${ljN(ljPack(p,LT.s[k],t))}.`:"A prateleira está cheia: a loja paga o mínimo, mas não recusa."))};
 mostra("Venda alguma coisa e veja o que muda.")}
const LJ_P=[
[`Apareceu ${tela("Limite atingido")}. E agora?`,`Você já vendeu o que podia por enquanto, e o item continua com você. No canto da tela, ${tela("Mais 20 em 1h12")} diz quanto falta de jogo pra você poder vender de novo.`],
["Fiquei dias sem entrar. Perdi alguma coisa?","Não. Com alguém jogando, o seu limite sobe do mesmo jeito, até 200."],
["Outra pessoa vendeu um monte. Isso me atrapalha?","O seu limite não muda. Só o preço daquele item cai, porque a prateleira encheu. Venda outra coisa, ou espere a loja renovar."],
["Vendi e não recebi nenhuma esmeralda.",`O que você vendeu valia menos de 1 esmeralda. A loja guarda esse pedaço e soma na próxima venda: é o ${tela("Crédito na loja")}.`],
["Comprar na loja aumenta o meu limite?","Não. Ele só sobe com o tempo de jogo. Comprar também não gasta."],
["Esmeralda de baú, do cassino ou de um amigo gasta o limite?","Não. Só conta o que a loja e os villagers pagam pra você."],
["Por que existe esse limite?","Sem ele, uma farm ligada o dia todo encheria o server de esmeralda, e ela não valeria nada. Com ele, cada um tem a sua parte e ninguém acaba com a vez do outro."],
[`Tenho o item, mas a loja diz ${tela("Você não tem")}.`,"Ele está na mochila, num baú ou na segunda mão. A loja só olha o seu inventário. Vale pra esmeralda também."],
["Cliquei num vendedor e o meu item não aparece.","Cada vendedor abre só com a parte dele: a peixaria mostra só peixe. Clique na aba <b>Vender</b> pra ver tudo."],
["Passaram o meu lance no leilão. Perdi as esmeraldas?",`Não. Elas voltam inteiras: aba <b>Vitrine</b>, ${tela("Guardado pra você")}, botão <b>Retirar</b>. Deixe espaço no inventário, porque elas vêm em bloco.`],
["Não consegui entrar no mercado.","Não dá pra ir no meio de um combate, de uma luta na arena ou de dentro do cassino. Espere acabar e tente de novo."]];
const LJ_S=[
["lj-ideia","Entenda em 1 minuto","minecraft:emerald",()=>`<ol class="lj-ideia">${[["minecraft:chest","1. Junte","Peixe, carne, colheita, minério, drop de mob, bloco. A loja compra 150 itens."],["minecraft:emerald","2. Venda","Ela paga em esmeralda, na hora. O item vai pra prateleira."],["minecraft:clock","3. Espere","Cada jogador tem um limite de venda. Acabou o seu? Ele sobe de novo com o tempo."],["minecraft:bricks","4. Compre","Leve bloco, material ou raridade. O que outro jogador vendeu também está lá."]].map(([i,t,x])=>`<li>${ic(i,36)}<b>${t}</b><p>${x}</p></li>`).join("")}</ol>`],
["lj-vender","Como vender","minecraft:iron_ingot",()=>listaL(["Digite <kbd>/loja</kbd> no chat. Você aparece dentro do mercado.","Clique em qualquer vendedor e depois na aba <b>Vender</b>. Ela mostra tudo que a loja compra, com o que você tem no inventário primeiro.","Clique no item. A lista mostra quanto você recebe por 64.","Escolha quantos com <b>-</b> e <b>+</b>. Clique no número entre eles pra pôr o máximo.","Clique em <b>Vender</b>. As esmeraldas caem na sua conta do <kbd>/banco</kbd>."],"ol")+`<p class="nota-r">A loja só olha o seu inventário. O que está na mochila ou no baú não conta: tire antes.</p>`],
["lj-limite","Quanto dá pra vender","minecraft:clock",()=>`<p>Cada jogador tem o <b>seu</b> limite de venda. Se um amigo vender muito, o seu continua igual.</p>
 <div class="q-como"><div><b>Começa em 60</b><p>Na primeira vez que entra no server, você já pode vender 60 esmeraldas em itens.</p></div><div><b>Sobe 20 por vez</b><p>A cada 2h20 de jogo ele sobe 20. Vale até com você offline, desde que alguém esteja jogando.</p></div><div><b>Junta até 200</b><p>Não vendeu? Vai acumulando. Em 200 ele para de subir, até você vender de novo.</p></div></div>
 <p>O limite conta <b>esmeralda</b>, não item. Com preço bom, você ganha a mesma coisa entregando menos.</p>
 <h3>Exemplo: o limite do João</h3>${tabela(["O que aconteceu","Ainda pode vender"],[["João entra no server pela primeira vez","60"],["Vende ferro e recebe 45 esmeraldas","15"],["Passam 2h20 de jogo","35"],["João viaja, e a galera joga mais 21 horas","200, o máximo"]])}
 <p>Onde ver: aba <b>Vender</b>, no canto de cima. ${tela("Pode ganhar: 35 esmeraldas")} é o que você ainda tem, e ${tela("Mais 20 em 1h12")} é quanto falta de jogo pra subir.</p>
 <div class="caixa cuida">${sv("cuida")}<div><b>Villager gasta o mesmo limite</b><p>Vender pra villager desconta dele também. Comprar deles não desconta.</p></div></div>`],
["lj-treino","Treine aqui","minecraft:slime_ball",()=>`<p>Uma loja de mentira, com a mesma conta da loja do server. Venda algumas vezes seguidas e veja o limite descer e o preço cair.</p>${ljTreino()}`],
["lj-preco","Por que o preço muda","minecraft:chest",()=>`<p>Depende de quanto daquele item tem na prateleira. Vazia: a loja está precisando e paga bem. Cheia: ela já tem de sobra e paga pouco, mas nunca recusa.</p>
 ${tabela(["Ferro na prateleira","A loja paga por 64","A loja cobra por 64"],[["Vazia","14,9","não tem pra vender"],["Pela metade","9,5","48"],["Cheia","4,8","34"]])}<p class="nota-r">Preços de exemplo. O de agora aparece na tela da loja.</p><p><b>Itens de lugar difícil</b> custam bem mais enquanto ninguém do server chegou lá. Quando o primeiro chegar, o preço cai sozinho, pra todo mundo. Vale pro Nether, pra Ancient City e pro End (é só entrar) e pro Ocean Monument (matar um Elder Guardian).</p>
 ${listaL(["<b>Venda um pouco de cada coisa.</b> Do mesmo item, cada um paga menos que o anterior.","<b>O preço se recupera.</b> A cada 2h20 de jogo a loja esvazia um pouco o que está cheio demais.","<b>Olhe o Preço agora.</b> Pra vender, bom é Alto. Pra comprar, bom é Barato. Embaixo dele, quanto a loja costuma pagar ou cobrar pela mesma quantidade.","<b>Olhe a setinha do lado do preço.</b> Verde é bom pra você, vermelha é ruim.","<b>A loja cobra bem mais do que paga.</b> É de propósito: comprar dela pra vender de volta sempre dá prejuízo."])}`],
["lj-comprar","Como comprar","minecraft:bricks",()=>listaL(["Clique em qualquer vendedor e depois na aba <b>Comprar</b>.",`Escreva o nome do item em ${tela("Pesquisar")}. Escrever peixe ou minério mostra todos eles.`,`Clique no item. O número no desenho é quantos vêm por aquele preço, e ${tela("Restam")} é quanto tem na loja.`,"Escolha a quantidade e clique em <b>Comprar</b>."],"ol")+`<p class="nota-r">Paga com o saldo do <kbd>/banco</kbd> e completa com a esmeralda do inventário, solta ou em bloco. O troco vai pra conta. Peixe, colheita, minério e drop só existem na loja quando algum jogador vende. Blocos e materiais chegam sozinhos, um pouco a cada 2h20.</p>`],
["lj-tempo","O que muda sozinho","minecraft:compass",()=>`<div class="lj-t">${tabela(["A cada","O que acontece"],[["2h20 de jogo","O limite de todo mundo sobe 20. Chegam blocos e materiais. Trocam as promoções."],["4h40 de jogo","Abre uma Feira, com outro tema, que dura 2h20."],["9h20 de jogo","A vitrine troca: 2 livros, 2 relíquias, 2 peças de coleção e 1 livro no cofre."],["37h20 de jogo","O livro do cofre é Mending, e vai a leilão."]])}</div>
 <p><b>Tempo de jogo</b> é tempo de verdade, com pelo menos uma pessoa jogando. Se a galera jogar 7 horas hoje, a loja renova 3 vezes.</p><p>Dormir não adianta o relógio. Com o server vazio, ou com todo mundo em AFK, ele para.</p><p>Quanto falta aparece no alto da tela da loja: ${tela("Renova em 1h12")} e, na vitrine, ${tela("Troca em 5h52")}.</p>`],
["lj-feira","A Feira","minecraft:cooked_salmon",()=>`<p>De tempos em tempos a loja faz uma Feira: 5 itens de um tema pagam mais, e ela compra até coisa que não costuma comprar, tipo batata assada e netherrack. Abre a cada 4h40 de jogo, dura 2h20 e o chat avisa.</p>${listaL(["Clique em qualquer vendedor e abra a aba <b>Vender</b>. Os 5 itens ficam no topo, com o nome em amarelo.","O preço não cai a cada item que você vende. Quem chega por último recebe igual ao primeiro.","Cada pessoa ganha até <b>15 esmeraldas</b> por Feira, e elas <b>não gastam o seu limite</b> de venda."])}${tabela(["Feira","O que ela compra"],[["do Mar","Cooked Cod, Cooked Salmon, Cooked Pondie, Pufferfish e Nautilus Shell"],["da Cozinha","Baked Potato, Grilled Salmon, Beef Stew, Steak and Potatoes e Hamburger"],["de Gemas","Amethyst Shard, Lapis Lazuli, Citrine, Jade e Tanzanite"],["do Nether","Netherrack, Basalt, Soul Sand, Magma Block e Nether Wart Block"],["do Jardim","Oak, Spruce e Poplar Sapling, Wheat Seeds e Glow Berries"],["da Bruxa","Spider Eye, Glow Ink Sac, Phantom Membrane, Cobweb e Brown Mushroom"],["do Explorador","Saddle, Name Tag, Ominous Bottle, Breeze Rod e Echo Shard"]])}<p class="nota-r">Elas abrem nessa ordem e depois recomeçam. O quadro da direita, na entrada do mercado, mostra a de agora ou a próxima. Vale guardar o que você já tem.</p>`],
["lj-mais","Promoção e vitrine","minecraft:enchanted_book",()=>`<div class="q-como"><div><b>Promoção</b><p>Aba Comprar, nome em amarelo. São 3 itens com <strong>30% de desconto</strong>, com o preço antigo riscado.</p></div><div><b>Vitrine</b><p>São 6 redomas: livros, relíquias e coleção, duas de cada. Peças caras, <strong>uma de cada</strong> pro server todo. Quem comprar primeiro leva e aparece no chat, com o preço. Na próxima troca vêm outras.</p></div></div>`],
["lj-leilao","O leilão do Mending","minecraft:experience_bottle",()=>`<p>O livro de Mending não tem preço fixo: quem aceita pagar mais, leva. Começa em 800 esmeraldas e dura 9h20 de jogo. O chat avisa quando ele abre e quando faltam 30 minutos.</p>
 ${listaL(["Na loja, abra a aba <b>Vitrine</b> e clique no livro.","Escolha o valor e clique em <b>Dar lance</b>. Ele sai na hora da sua conta do banco e do inventário, e é isso que você paga se vencer.","Pra passar alguém, dê pelo menos 20 a mais. A loja não cobre os outros por você.","Passaram do seu lance? As suas esmeraldas voltam inteiras. Pegue na aba <b>Vitrine</b>, botão <b>Retirar</b>, e decida se cobre.","Acabou o tempo com você na frente? O livro é seu: pegue na aba <b>Vitrine</b>."],"ol")}
 <h3>Exemplo: Ana contra João</h3>${tabela(["O que aconteceu","Na frente","Lance"],[["Ana dá 700","Ana","700"],["João dá 720","João","720"],["Ana retira as 700 e dá 800","Ana","800"],["O tempo acaba","Ana leva","paga 800"]])}
 <p>As 720 do João voltam inteiras pra ele.</p>
 ${listaL(["Lance nos últimos 5 minutos estica o fim, pra dar tempo de responder.","Quem leva um Mending fica de fora do leilão seguinte.","Só vendendo, não dá pra juntar 800 entre um leilão e o outro. Explore, negocie com os amigos ou junte com alguém."])}<div class="chips">${chip("mecanica","encantar-2")}${chip("item","minecraft:emerald","Onde achar esmeralda")}</div>`],
["lj-coroa","A coroa do server","minecraft:golden_helmet",()=>`<p>Uma pessoa usa a coroa por vez. Ela fica com uma corozinha flutuando em cima da cabeça, o nome dourado e uma estátua de ouro no mercado. Não dá força na luta.</p>
 ${listaL(["Digite <kbd>/coroa</kbd> ou clique na estátua, em cima do cofre.","Escolha o valor, a partir de 50, e clique em <b>Dar lance</b>. Você paga o valor que deu, na hora, igual ao leilão do Mending.","Passaram do seu lance? Pegue tudo de volta no botão <b>Retirar</b> e decida se cobre.","A cada 9h20 de jogo a disputa acaba. Quem está na frente leva a coroa, e a próxima disputa abre na hora.","Já tem a coroa? Dê um lance pra defender. Se ninguém der lance, o trono fica vago."],"ol")}
 <p>O que a coroa dá:</p>
 ${listaL(["Bebida de graça no Juarez, na taverna do mercado e na balada, um copo por vez.","Camarote da balada sem pulseira, com um convidado enquanto você estiver lá.","Uma rodada pra todos no Juarez, por conta da casa, a cada reinado.","Uma das três promoções da próxima semana da loja, à sua escolha.","Trombetas e tapete vermelho ao chegar no mercado, no cassino e na balada, e dois guardas no mercado.","Mais gente querendo falar com você: alguém chega a cada 5 minutos, em vez de 10. Na aba <b>Visitas</b> você escolhe, em cada lugar, quem pode: todos, só conhecidos ou ninguém."])}
 <p><b>Golpe de Estado:</b> uma vez por reinado, qualquer um pode desafiar o rei na aba Reinado. Ele tem 1 minuto pra responder. Se aceitar, os dois lutam no coliseu. Se recusar, o chat conta que ele fugiu. Se perder, continua com a coroa, mas ela fica torta até o reinado acabar.</p>
 <p>Na mesma tela você escolhe o título, Rei, Rainha ou nenhum, e pode esconder a corozinha.</p>`],
["lj-duvidas","Perguntas","minecraft:writable_book",()=>LJ_P.map(([q,r])=>`<details class="bau lj-q"><summary><span>${q}</span>${sv("baixo")}</summary><div class="dentro"><div><p>${r}</p></div></div></details>`).join("")]];
const secLoja=()=>`<div class="loja-g"><nav class="indice" aria-label="Nesta página">${LJ_S.map(([id,t,i])=>`<a href="#${id}" data-ir="${id}">${ic(i,22)}${t}</a>`).join("")}</nav>${LJ_S.map(([id,t,,f])=>secao(t,f(),id)).join("")}</div>`;
/* página de mecânica com explicação própria, no lugar do texto do conteudo.js (que segue valendo no capítulo, na busca e no chat) */
const EXTRA_MEC={[LOJA]:{abre:"A loja é um mercado do server. Você vende o que está sobrando, ganha esmeralda e compra o que falta. É só digitar <kbd>/loja</kbd> no chat.",corpo:secLoja,ficha:[["Abrir","<kbd>/loja</kbd>"],["Voltar","<kbd>/loja sair</kbd> ou o portão"],["Seu limite","começa em 60, sobe 20 por vez, junta 200"],["Renova","a cada 2h20 de jogo"],["Vitrine","troca a cada 9h20 de jogo"],["Mending","leilão a cada 37h20 de jogo, a partir de 800"],["Coroa","<kbd>/coroa</kbd>, leilão a cada 9h20, a partir de 50"]]}};
