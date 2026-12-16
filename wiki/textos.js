/* Textos escritos à mão da Wiki. O resto vem dos jars (wiki/dados.json, tools/wiki_dados.py) e do Manual (data.json, conteudo.js).
   Regra: só o que foi conferido no jar, no Manual ou na página do próprio mod pra esta versão. Nada de chute.
   No texto, [[ns:item]] ou [[ns:item|rótulo]] vira link pra página do item; [[c:ns:id]] pra criatura, [[e:ns:id]] estrutura,
   [[b:ns:id]] bioma, [[n:ns:id]] encantamento, [[m:capitulo-indice]] mecânica. */

/* Nome em português de criatura que só tem nome em inglês no jogo. O nome do jogo continua na página. */
const NOMES={
"adventurez:amethyst_golem":"Golem de Ametista","adventurez:blackstone_golem":"Golem de Pedra-negra","adventurez:blaze_guardian":"Guardião Blaze",
"adventurez:brown_fungus":"Fungo Marrom","adventurez:red_fungus":"Fungo Vermelho","adventurez:crystal_beetle":"Besouro de Cristal",
"adventurez:desert_rhino":"Rinoceronte do Deserto","adventurez:dragon":"Dragão","adventurez:dubious_pumpkin":"Abóbora Suspeita",
"adventurez:ender_whale":"Baleia do End","adventurez:enderwarthog":"Javali do End","adventurez:iguana":"Iguana",
"adventurez:mini_blackstone_golem":"Mini Golem de Pedra-negra","adventurez:necromancer":"Necromante","adventurez:nightmare":"Pesadelo",
"adventurez:orc":"Orc","adventurez:piglin_beast":"Fera Piglin","adventurez:shaman":"Xamã","adventurez:skeleton_vanguard":"Vanguarda Esquelética",
"adventurez:soul_reaper":"Ceifador de Almas","adventurez:summoner":"Invocador","adventurez:terracotta_golem":"Golem de Terracota",
"adventurez:the_eye":"O Olho","adventurez:void_shadow":"Sombra do Vazio","adventurez:void_shade":"Espectro do Vazio",
"friendsandfoes:barnacle":"Craca","friendsandfoes:penguin":"Pinguim","mutantmonsters:creeper_minion":"Creeper Lacaio",
"naturalist:anglerfish":"Peixe-pescador","naturalist:ant":"Formiga","naturalist:bass":"Robalo","naturalist:bird":"Passarinho",
"naturalist:black_bear":"Urso-negro","naturalist:capybara":"Capivara","naturalist:clam":"Marisco","naturalist:desert_scorpion":"Escorpião-do-deserto",
"naturalist:dragonfly":"Libélula","naturalist:duck":"Pato","naturalist:giant_isopod":"Isópode-gigante","naturalist:great_white_shark":"Tubarão-branco",
"naturalist:hedgehog":"Ouriço","naturalist:jellyfish":"Água-viva","naturalist:jungle_scorpion":"Escorpião-da-selva","naturalist:lizard":"Lagarto",
"naturalist:mammoth":"Mamute","naturalist:mole":"Toupeira","naturalist:ostrich":"Avestruz","naturalist:piranha":"Piranha","naturalist:rat":"Rato",
"naturalist:ray":"Arraia","naturalist:starfish":"Estrela-do-mar","naturalist:tiger":"Tigre","naturalist:tortoise":"Jabuti","naturalist:turkey":"Peru",
"naturalist:whale":"Baleia","naturalist:zebra":"Zebra","alexsmobs:centipede_head":"Centopeia das cavernas"
};
/* Não viram página: pedaço de outro bicho, coisa que não nasce ou que não é bicho. */
const SEM_PAGINA=["naturalist:lizard_tail","alexsmobs:centipede_body","alexsmobs:centipede_tail","minecraft:player","minecraft:mannequin","minecraft:giant"];

/* Chefes: [id, mecânica do Manual que explica como chamar ou enfrentar, vida quando conferida] */
const CHEFES=[
["adventurez:blackstone_golem","chefes-0",600],["adventurez:the_eye","chefes-1",800],["adventurez:void_shadow","chefes-2",1000],
["alexsmobs:void_worm","chefes-4"],["alexsmobs:warped_mosco","chefes-5"],["alexsmobs:farseer","chefes-6"],["friendsandfoes:wildfire","chefes-7"],
["graveyard:lich","chefes-8"],["minecraft:ender_dragon","chefes-9"],["adventurez:piglin_beast","chefes-10"],["adventurez:summoner","chefes-11"],
["minecraft:wither","chefes-13",600],["minecraft:warden","perigo-3"],["minecraft:elder_guardian",null],
["adventurez:blaze_guardian","chefes-12"],["adventurez:necromancer","chefes-12"],["adventurez:soul_reaper","chefes-12"],["adventurez:amethyst_golem","chefes-12"],
["adventurez:desert_rhino","chefes-12"],["adventurez:terracotta_golem","chefes-12"],["adventurez:shaman","chefes-12"],
["mutantmonsters:mutant_zombie","perigo-5"],["mutantmonsters:mutant_skeleton","perigo-5"],["mutantmonsters:mutant_creeper","perigo-5"],["mutantmonsters:mutant_enderman","perigo-5"]
];

/* Texto de criatura que não tem livro dentro do jogo. Fonte: livro do AdventureZ (dentro do jar), wiki do Friends&Foes,
   página do The Graveyard pra 26.3, página do Variants&Ventures e o Manual. */
const CRI={
"adventurez:blackstone_golem":["O bicho mais perigoso do pack. Só aparece se você chamar, no altar de [[minecraft:blackstone|pedra-negra]] montado no Nether, com um [[adventurez:gilded_blackstone_shard]] em cada um dos 4 [[adventurez:chiseled_polished_blackstone_holder|suportes]]. A plataforma do altar pode ser de qualquer tipo de pedra-negra.","Destrói tudo em volta enquanto luta, então lute longe da base. Quando morre, se parte em dois [[c:adventurez:mini_blackstone_golem|mini golens]].","O [[adventurez:blackstone_golem_heart|coração]] que às vezes cai dele faz o [[adventurez:blackstone_golem_arm|braço de pedra-negra]], dá um bônus se você usar em você mesmo e fortalece um golem de ferro."],
"adventurez:mini_blackstone_golem":["O que sobra do [[c:adventurez:blackstone_golem]] depois da luta. Também anda pelos deltas de basalto do Nether."],
"adventurez:the_eye":["Chefe do End. Monte o santuário com o [[minecraft:dragon_egg|ovo do dragão]] no meio e espere: ele vem sugando a energia de quem estiver perto. A camada de baixo do santuário também pode ser de [[minecraft:crying_obsidian|obsidiana chorona]].","Quando morre, abre um portal pra dimensão do vazio, onde mora a [[c:adventurez:void_shadow]]. Às vezes deixa o [[adventurez:prime_eye]]."],
"adventurez:void_shadow":["O chefe final, do outro lado do portal que [[c:adventurez:the_eye|O Olho]] deixa. Durante a luta aparecem fragmentos do vazio: não chegue perto. Os maiores, os orbes, só morrem com bala do vazio e machucam a Sombra.","Matar ela dá Fama por 40 minutos, que faz até os aldeões reconhecerem você e é o que o [[minecraft:dragon_egg|ovo]] precisa pra chocar o seu [[c:adventurez:dragon|dragão]]. Deixa um [[adventurez:shadow_chest]] com o ovo e a [[adventurez:source_stone]]: clique direito atira bala do vazio, agachado tenta atravessar blocos."],
"adventurez:void_shade":["Aparece na luta contra a [[c:adventurez:void_shadow]] e vem atrás de você atirando balas do vazio. Dá pra rebater a bala com um soco."],
"adventurez:dragon":["Filho do Dragão do End. Com a Fama (de matar a [[c:adventurez:void_shadow]]), ponha o [[minecraft:dragon_egg|ovo]] no chão e fique colado nele uns 10 minutos. Faça um ninho na base pra chocar com segurança.","Come [[adventurez:orc_skin]] pra crescer mais rápido, e carne crua quando está com pouca vida. Na segunda fase cabe a [[adventurez:dragon_saddle]] e dá pra montar, e na terceira ele cospe fogo e leva até baú.","Como pilotar: [[m:chefes-3]]."],
"adventurez:piglin_beast":["Os piglins chamam essa fera quando você mata muitos deles, e às vezes quando você minera ouro no Nether. Pode deixar a [[adventurez:piglin_flag]], que depois de 2 minutos carregando acalma os piglins em volta."],
"adventurez:summoner":["Aparece do nada, só durante tempestade. Usa feitiços e chama a [[c:adventurez:skeleton_vanguard|vanguarda]] pra lutar por ele."],
"adventurez:skeleton_vanguard":["Guarda do [[c:adventurez:summoner|Invocador]]. Defende ele e apara golpes com o escudo."],
"adventurez:blaze_guardian":["Defende as fortalezas do Nether. Os escudos em volta protegem ele, mas quebram. Cuidado com a explosão de chamas.","Com um Guardião por perto, o spawner de blaze não funciona."],
"adventurez:necromancer":["Mora nas fortalezas do Nether e chama Marionetes Wither, que passam o efeito wither em quem atacam. Matando o Necromante, as marionetes acabam."],
"adventurez:soul_reaper":["Esqueleto-Wither muito pior, do vale das almas no Nether. Atira flecha de wither e bate com espada de netherite. Quase sempre vem montado num [[c:adventurez:nightmare|Pesadelo]]."],
"adventurez:amethyst_golem":["Mora nos geodos de ametista e fica furioso quando você quebra a ametista dele."],
"adventurez:desert_rhino":["No deserto, principalmente perto dos poços. É agressivo e vem correndo pra dar chifrada."],
"adventurez:terracotta_golem":["Se esconde nas terras áridas e é pesado. Parado, é difícil saber se é um bloco ou ele."],
"adventurez:shaman":["Bicho do pântano que mexe com magia tóxica."],
"adventurez:orc":["Andam em bando pelas planícies. Os pequenos roubam a ferramenta da sua mão e saem correndo. A [[adventurez:orc_skin|pele]] é o que o [[c:adventurez:dragon|dragão]] mais gosta de comer."],
"adventurez:ender_whale":["Voa no vazio do End, é mansa e leva você e mais um amigo. Chame com a [[adventurez:ender_flute]] e guie com a [[adventurez:chorus_fruit_on_a_stick|fruta do coro na vara]]."],
"adventurez:enderwarthog":["Anda pelo End e tenta te empurrar pro vazio."],
"adventurez:crystal_beetle":["Quase inofensivo, anda pelo End. Mas não chegue muito perto."],
"adventurez:iguana":["Mansa, mora nas terras áridas e come arbusto seco. Procria com arbusto seco."],
"adventurez:red_fungus":["Vive nas ilhas de cogumelo e é tranquilo. De vez em quando solta cogumelo."],
"adventurez:brown_fungus":["Vive nas ilhas de cogumelo e é tranquilo. De vez em quando solta cogumelo."],
"adventurez:dubious_pumpkin":["Uma abóbora suspeita: raramente, quando uma abóbora cresce, ela começa a andar."],
"friendsandfoes:iceologer":["Illager de feitiço do frio. Só aparece na cabana dele, na neve, e nas invasões a partir da 5ª onda. Mantém distância de você e tem dois feitiços: um que congela e deixa lento, e um bloco de gelo que cai na sua cabeça.","Sempre deixa o [[friendsandfoes:totem_of_freezing]]."],
"minecraft:illusioner":["Volta do Minecraft antigo. Aparece na cabana e no campo de treino dele, na taiga, e nas invasões a partir da 5ª onda. Na primeira vez que vê você, joga Cegueira por 20 segundos. Quando leva dano, some por 3 segundos e cria 8 cópias que também atiram: cada cópia some no primeiro golpe.","Sempre deixa o [[friendsandfoes:totem_of_illusion]]."],
"friendsandfoes:mauler":["Bicho pequeno das savanas, terras áridas e desertos. Caça galinha, coelho e sapo, e às vezes se enterra esperando a presa. Só ataca quem mexe com ele.","Dê item ou livro encantado pra ele comer e ele guarda o XP. Uma [[minecraft:glass_bottle|garrafa vazia]] tira esse XP como [[minecraft:experience_bottle|frasco de experiência]]. Quanto mais XP, maior ele fica, e quando morre solta tudo."],
"friendsandfoes:glare":["Bichinho voador das cavernas exuberantes, que foge de monstro e do escuro. Dome com [[minecraft:glow_berries|bagas brilhantes]] (1 chance em 3).","Domado, ele vai até os cantos escuros por perto e fica emburrado: é onde monstro pode nascer."],
"friendsandfoes:moobloom":["Vaca coberta de flores, das florestas de flores. Dá leite, e andando planta flor. Abelha poliniza as flores das costas dela.","Tosquiar dá 5 [[friendsandfoes:buttercup|botões-de-ouro]] e ela vira vaca comum."],
"friendsandfoes:rascal":["Só aparece dentro das minas abandonadas, brincando de esconde-esconde. Ache ele três vezes e ganhe uma [[minecraft:bundle|trouxa]] com prêmio. Se levar dano, some."],
"friendsandfoes:tuff_golem":["Você faz: [[minecraft:tuff|tufo]] embaixo, [[minecraft:white_wool|lã]] de qualquer cor no meio e [[minecraft:carved_pumpkin|abóbora esculpida]] em cima. Também aparece nas bibliotecas das fortalezas.","Segura o item que você der, e com comida na mão atrai bicho como você. [[minecraft:honeycomb|Favo de mel]] cola ele no lugar, e [[minecraft:tuff|tufo]] cura 5 de vida."],
"friendsandfoes:wildfire":["Guarda a cidadela, uma fortaleza enorme no Nether, protegido por quatro escudos. Deixa a [[friendsandfoes:wildfire_crown]]."],
"friendsandfoes:crab":["Mora na praia. Deixa a [[friendsandfoes:crab_claw]], que vira poção de Alcance."],
"friendsandfoes:penguin":["Deixa a [[friendsandfoes:penguin_feather]], que vira poção de barco rápido."],
"graveyard:ghoul":["Morto-vivo que anda de noite e queima no sol. Matando ele cai [[graveyard:corruption]]."],
"graveyard:revenant":["Morto-vivo que anda de noite e queima no sol. Matando ele cai [[graveyard:corruption]]."],
"graveyard:skeleton_creeper":["Um creeper morto-vivo. Incha antes de explodir, e a explosão não quebra bloco."],
"graveyard:wraith":["Pode levantar quando você abre um caixão ou sarcófago debaixo da terra. Apaga tocha e outras luzes perto dele."],
"graveyard:acolyte":["Illager a serviço da Corrupção. Deixa a [[graveyard:bone_dagger]], que você precisa pro [[c:graveyard:lich|Campeão Corrompido]]."],
"graveyard:corrupted_pillager":["Illager morto-vivo que guarda as vilas queimadas."],
"graveyard:corrupted_vindicator":["Illager morto-vivo que guarda as vilas queimadas."],
"graveyard:corrupted_evoker":["Illager morto-vivo que guarda as vilas queimadas."],
"graveyard:tormented_villager":["Aparece de noite nas vilas queimadas, e arma não machuca. Toque um [[minecraft:bell|sino]] a até 48 blocos e ele volta ao normal, e você ganha XP. Se ninguém tocar, some de manhã."],
"graveyard:nameless_hanged":["Vendedor que só negocia de noite. Aceita [[graveyard:corruption]] como pagamento, e às vezes vende pedaço do cajado de osso."],
"graveyard:lich":["Chefe com três fases. Fica preso numa ilha flutuante bem alto, acima dos oceanos fundos e congelados. Pra chamar: à noite, as três peças do cajado de osso na frente do [[graveyard:altar]] e um [[graveyard:vial_of_blood]] cheio derramado nele.","Na primeira fase usa magia, às vezes com um disco que o deixa imune. Na segunda caça você: fica imune, cega e teletransporta. Sobreviva até a caçada acabar. Na terceira já está quase morto, mas ainda é perigoso. Deixa um cajado de osso que levanta um carniçalzinho que luta por você."],
"graveyard:raven":["Pousa em lápide, cerca, muro e folha."],
"graveyard:magpie":["Junta coisa brilhante do chão: pepita, lingote, minério e gema. Bata nela e ela solta o que pegou."],
"variantsandventures:gelid":["Zumbi das regiões frias. O golpe congela."],
"variantsandventures:thicket":["Zumbi da selva. O golpe envenena."],
"variantsandventures:verdant":["Esqueleto da selva que atira flecha de veneno."],
"variantsandventures:murk":["Esqueleto afundado dos oceanos quentes, que vive debaixo d'água. Dá pra tosquiar e tirar coral."],
"takesapillage:archer":["Saqueador arqueiro das bastilhas e dos acampamentos. Mais em [[m:perigo-4]]."],
"takesapillage:legioner":["Saqueador de escudo das bastilhas e dos acampamentos. Mais em [[m:perigo-4]]."],
"mutantmonsters:mutant_zombie":["Zumbi gigante. Deixa o [[mutantmonsters:hulk_hammer]]."],
"mutantmonsters:mutant_skeleton":["Esqueleto gigante. Os ossos fazem a [[mutantmonsters:mutant_skeleton_chestplate|armadura de esqueleto mutante]]."],
"mutantmonsters:mutant_creeper":["Creeper gigante."],
"mutantmonsters:mutant_enderman":["Enderman gigante. Deixa a [[mutantmonsters:endersoul_hand]]."],
"minecraft:wither":["A luta foi refeita. Monte como sempre, com 4 [[minecraft:soul_sand|areias das almas]] e 3 crânios de Esqueleto-Wither, mas são 600 de vida, mais 25% por amigo a menos de 64 blocos. Solta caveira que persegue e chama esqueletos com nome e poder próprio.","Detalhe da luta na mecânica [[m:chefes-13]]."],
"minecraft:ender_dragon":["Mais vida, ataques novos e fases. Fica até 50% mais forte com o tempo."],
"minecraft:camel_husk":["Camelo zumbi do deserto. Não nasce sozinho: às vezes o [[c:minecraft:husk|Husk]] já aparece montado nele."],
"minecraft:creaking":["Nasce do [[minecraft:creaking_heart|coração de rangedor]] das árvores do Jardim Pálido, de noite. Bater nele não mata: só quebrando o coração."],
"minecraft:tadpole":["Sai da ova de sapo, que o sapo bota na água. Crescido vira [[c:minecraft:frog|sapo]], com a cor que depende do clima de onde ele cresceu."],
"minecraft:happy_ghast":["Ghast manso que dá pra montar com até mais três amigos. Nasce de um [[minecraft:dried_ghast|ghast seco]] posto na água: primeiro vira filhote, e cresce."],
"adventurez:nightmare":["A montaria do [[c:adventurez:soul_reaper|Ceifador de Almas]], no vale das almas. Dá pra domar."],
"minecraft:warden":["O [[c:alexsmobs:skreecher|chiador]] do deep dark grita quando vê você, e o grito chama o Warden na hora."]
};

/* Portais da página inicial: [id, título, ícone, frase, links] */
const PORTAIS=[
["comecar","Começando","minecraft:oak_sapling","O que muda em relação ao Minecraft normal.",["m:explorar-13","m:combate-3","m:mochila-0","m:mochila-4","m:explorar-8","m:perigo-0","m:arvore-0"]],
["combate","Combate","minecraft:iron_sword","Golpes, esquiva, qualidade dos itens e equipamento.",["m:combate-0","m:combate-2","m:combate-3","m:combate-4","m:combate-5","cat:arm","cat:tool"]],
["exploracao","Exploração","explorerscompass:explorerscompass","Estruturas, bússolas, teleporte e mapa.",["m:explorar-7","m:explorar-8","m:explorar-9","m:explorar-15","cat:estruturas","cat:biomas"]],
["magia","Magia e classes","wizards:spell_book/fire","Classes, feitiços, runas, árvore de habilidades e encantamento.",["m:classes-0","m:classes-1","m:runas-0","m:arvore-0","m:encantar-0","cat:encantos"]],
["criaturas","Criaturas","alexsmobs:animal_dictionary","Bichos, monstros, quem doma e o que cada um deixa.",["cat:criaturas","m:bichos-2","m:bichos-3","m:perigo-1","m:perigo-2"]],
["chefes","Chefes","adventurez:blackstone_golem_heart","Quem são, como chamar e o que deixam.",["cat:chefes","m:chefes-0","m:chefes-1","m:chefes-13"]],
["estruturas","Estruturas","minecraft:chest","Vilas, castelos, masmorras e o saque de cada baú.",["cat:estruturas","m:explorar-0","m:explorar-1","m:explorar-3","m:explorar-4"]],
["comida","Comida","farmersdelight:beef_stew","Pratos, horta, pesca e efeitos.",["cat:food","m:cozinha-0","m:cozinha-2","m:pesca-0"]],
["ferramentas","Ferramentas e coleta","minecraft:diamond_pickaxe","Minerar, cortar, colher e guardar.",["cat:tool","m:coletar-0","m:coletar-1","m:coletar-2","m:mochila-6"]]
];

/* Primeiros passos pra quem só jogou o Minecraft normal: [título, texto, links] */
const PASSOS=[
["Morrer não apaga seu inventário","Você volta com todos os itens, mas perde metade dos pontos de XP e 10% da durabilidade de tudo, e nasce com metade da vida, mais lento e batendo menos por 1 minuto. A tela de morte mostra as coordenadas.",["m:explorar-13","m:explorar-14"]],
["Veja a receita de tudo dentro do jogo","No inventário aparece a lista de todos os itens. Com o mouse em cima de um, R mostra como faz e U mostra onde usa. Aqui na wiki, toda página de item tem a receita e o que ele faz.",["m:mochila-4"]],
["Pegue logo uma mochila","A [[travelersbackpack:standard]] vai nas costas e abre com B. Tem tanque de líquido e saco de dormir, e dá pra aumentar e pôr melhoria, tipo ímã e fornalha.",["m:mochila-0","m:mochila-1"]],
["Longe de casa é mais perigoso","A cada 300 blocos do spawn os mobs ganham 10% de vida, dano e proteção. Descer ou subir muito também conta. Em troca dão até o dobro de XP.",["m:perigo-0","cat:criaturas"]],
["O combate mudou","Os golpes acertam tudo no caminho da arma, dá pra lutar com uma arma em cada mão, e R rola pra esquivar. Todo item vem com uma qualidade, de comum a lendária, que muda dano, defesa e durabilidade.",["m:combate-0","m:combate-2","m:combate-3"]],
["Escolha uma classe","Mago, paladino, sacerdote, ladino, guerreiro ou arqueiro. A classe vem do livro de feitiços, e matar mob dá pontos pra árvore de habilidades (tecla K).",["m:classes-0","m:classes-1","m:arvore-0"]],
["Encantar não é mais loteria","O [[enchantinginfuser:enchanting_infuser|Infusor]] deixa escolher o encantamento e paga em níveis. Na bigorna, consertar não fica impossível e renomear é de graça.",["m:encantar-0","m:encantar-5"]],
["Para viajar, obelisco","Ache ou faça um [[waystones:andesite_waystone|obelisco]] e clique pra ativar: achado por um, vale pra todo mundo do server, e viajar custa XP. A [[explorerscompass:explorerscompass]] aponta a estrutura que você escolher.",["m:explorar-8","m:explorar-7"]],
["Comida boa dá efeito","Com [[farmersdelight:cooking_pot|panela]], frigideira e tábua de corte saem pratos novos. Sopa e ensopado dão Nutrição: a fome para de cair por até 5 minutos.",["m:cozinha-0","m:cozinha-2"]],
["Chefe novo não vem sozinho","Os chefes mais fortes só aparecem se você montar o altar ou o ritual. Faça longe da base: alguns destroem tudo em volta.",["cat:chefes"]]
];

/* Mods feitos pro pack (só o que os amigos veem). [nome, o que faz, mecânicas do Manual] */
const PROPRIOS=[
["Arena X1","Menu de luta entre amigos, com arena fora do mundo onde nada quebra e ninguém perde item. Tecla G.",["m:explorar-17","m:explorar-18"]],
["Eco","Fantasma que repete os últimos 10 segundos de quem morreu ali.",["m:explorar-20"]],
["Chat Bonito","Chat em cartões, com cabeça de quem falou, emoji colorido e @nome pra marcar alguém.",["m:explorar-21","m:explorar-22"]],
["Mapa Junto","Pontos do mapa públicos ou privados, e a cabeça de cada amigo no mapa.",["m:explorar-15","m:explorar-19"]],
["Dash Aéreo","O Corte Deslizante da foice também funciona no ar.",["m:classes-11"]],
["Infusor Caro","O Infusor cobra o encantamento em níveis, aos poucos ou de uma vez.",["m:encantar-0","m:encantar-2"]],
["Spawner Fraco","Bicho de spawner rende metade dos itens e do XP.",["m:perigo-9"]],
["Backup do Mundo","Toda vez que o mundo do server abre, uma cópia é guardada antes.",["m:explorar-11"]],
["Árvore em Português","Aba na árvore de habilidades com tudo traduzido.",["m:arvore-8"]],
["Baseado","Pé de cannabis pra plantar, dichavador, isqueiro e baseado, com animação pra dichavar, bolar, acender e fumar, e andar diferente quando chapado.",["m:cozinha-7","m:cozinha-8","m:cozinha-9"]]
];

/* Estrutura do Minecraft que não tem nome em português no jogo */
const NOMES_E={
"minecraft:ancient_city":"Cidade Ancestral","minecraft:bastion_remnant":"Ruínas de Bastião","minecraft:buried_treasure":"Tesouro Enterrado",
"minecraft:desert_pyramid":"Templo do Deserto","minecraft:end_city":"Cidade do End","minecraft:fortress":"Fortaleza do Nether","minecraft:igloo":"Iglu",
"minecraft:jungle_pyramid":"Templo da Selva","minecraft:mansion":"Mansão da Floresta","minecraft:mineshaft":"Mina Abandonada","minecraft:mineshaft_mesa":"Mina Abandonada (terras áridas)",
"minecraft:monument":"Monumento Oceânico","minecraft:nether_fossil":"Fóssil do Nether","minecraft:ocean_ruin_cold":"Ruína Oceânica (fria)","minecraft:ocean_ruin_warm":"Ruína Oceânica (quente)",
"minecraft:pillager_outpost":"Posto de Saqueadores","minecraft:ruined_portal":"Portal em Ruínas","minecraft:shipwreck":"Naufrágio","minecraft:shipwreck_beached":"Naufrágio na Praia",
"minecraft:stronghold":"Fortaleza","minecraft:swamp_hut":"Cabana da Bruxa","minecraft:trail_ruins":"Ruínas de Trilha","minecraft:trial_chambers":"Câmaras do Desafio",
"minecraft:village_desert":"Vila do Deserto","minecraft:village_plains":"Vila da Planície","minecraft:village_savanna":"Vila da Savana","minecraft:village_snowy":"Vila da Neve","minecraft:village_taiga":"Vila da Taiga"
};
