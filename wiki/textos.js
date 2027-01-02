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
"adventurez:mini_blackstone_golem":"Mini Golem de Pedra-negra","adventurez:necromancer":"Necromante","adventurez:nightmare":"Corcel do Pesadelo","minecraft:guardian":"Guardian",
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
const SEM_PAGINA=["naturalist:lizard_tail","alexsmobs:centipede_body","alexsmobs:centipede_tail","minecraft:player","minecraft:mannequin","minecraft:giant","minecraft:armor_stand"];

/* Mecânica que é o próprio bicho, item, bioma ou encantamento: não tem página separada. O texto dela aparece na página dele,
   os links antigos caem lá e a busca mostra um resultado só. As das classes e a da loja entram sozinhas (moraEm, no wiki.js).
   Mecânica nova com o mesmo assunto de uma página que já existe: pôr aqui. */
const MORA={
"chefes-0":"c:adventurez:blackstone_golem","chefes-1":"c:adventurez:the_eye","chefes-2":"c:adventurez:void_shadow","chefes-4":"c:alexsmobs:void_worm",
"chefes-5":"c:alexsmobs:warped_mosco","chefes-6":"c:alexsmobs:farseer","chefes-7":"c:friendsandfoes:wildfire","chefes-8":"c:graveyard:lich",
"chefes-9":"c:zz_trono:rei","chefes-10":"c:adventurez:piglin_beast","chefes-11":"c:adventurez:summoner","chefes-13":"c:minecraft:wither",
"chefes-18":"c:zz_montanha:roc","chefes-24":"c:zz_selva:rei","chefes-31":"c:zz_abismo:warden","chefes-38":"c:zz_ignar:ignar","chefes-45":"c:zz_enxame:rainha","chefes-48":"c:zz_jarl:jarl",
"perigo-3":"c:minecraft:warden","pesca-19":"c:navios:kraken","pesca-4":"c:fishofthieves:shoal","pesca-10":"b:fishofthieves:tropical_island",
"cozinha-6":"farmersdelight:rich_soil","pesca-9":"fishofthieves:guardian_fruit","bichos-10":"naturalist:whistle","mochila-2":"travelersbackpack:hose",
"encantar-7":"n:spell_power:magic_protection"
};

/* Chefes: [id, mecânica do Manual que explica como chamar ou enfrentar, vida quando conferida] */
const CHEFES=[
["adventurez:blackstone_golem","chefes-0",900],["adventurez:the_eye","chefes-1",800],["adventurez:void_shadow","chefes-2",1000],
["alexsmobs:void_worm","chefes-4"],["alexsmobs:warped_mosco","chefes-5"],["alexsmobs:farseer","chefes-6"],["friendsandfoes:wildfire","chefes-7"],
["graveyard:lich","chefes-8"],["zz_trono:rei","chefes-9",3400],["adventurez:piglin_beast","chefes-10"],["adventurez:summoner","chefes-11"],
["minecraft:wither","chefes-13",1200],["minecraft:elder_guardian",null],
["adventurez:blaze_guardian","chefes-12"],["adventurez:necromancer","chefes-12"],["adventurez:soul_reaper","chefes-12"],["adventurez:amethyst_golem","chefes-12"],
["adventurez:desert_rhino","chefes-12"],["adventurez:terracotta_golem","chefes-12"],["adventurez:shaman","chefes-12"],
["zz_montanha:roc","chefes-18",900],
["zz_selva:rei","chefes-24",1200],
["zz_abismo:warden","chefes-31",2400],
["zz_ignar:ignar","chefes-38",2600],
["zz_enxame:rainha","chefes-45",2400],
["zz_jarl:jarl","chefes-48",1700],
["navios:kraken","pesca-19",5000],["navios:capitao_pirata","pesca-18",1000],["navios:megalodonte","pesca-20",260],
["mutantmonsters:mutant_zombie","perigo-5"],["mutantmonsters:mutant_skeleton","perigo-5"],["mutantmonsters:mutant_creeper","perigo-5"],["mutantmonsters:mutant_enderman","perigo-5"]
];

/* Texto de criatura que não tem livro dentro do jogo. Fonte: livro do AdventureZ (dentro do jar), wiki do Friends&Foes,
   página do The Graveyard pra 26.3, página do Variants&Ventures e o Manual. */
const CRI={
"navios:kraken":["Maior que o Galeão. Segura o barco com os tentáculos, varre o convés, faz onda e tenta engolir todo mundo. Só aparece em oceano fundo, pra quem navega de Saveiro ou de Galeão, ou chamado com a [[navios:isca_do_kraken]].","Corte todos os tentáculos: ele fica tonto por 10 segundos e leva 50% a mais. Com tentáculo vivo, só a bala de canhão fura a pele.","Na última fase, machuque a boca aberta pra ele engasgar."],
"navios:tentaculo":["Parte do [[c:navios:kraken]]. Sai da água em volta do barco, bate no convés e pega gente.","Se ele estiver segurando alguém, bata nele até largar."],
"navios:capitao_pirata":["Comanda o navio pirata. Avança com o sabre, atira de pistola e, vivo, deixa o porão trancado.","Ganha 100 de vida por pessoa a mais no seu barco. Ver [[m:pesca-18]]."],
"navios:pirata":["Tripulação do navio pirata: uns lutam de sabre, outros atiram, e outros cuidam dos canhões. Os de Porto Caveira só atacam se alguém provocar: ver [[m:pesca-22]].","Empurrado pra fora do convés, ele nada e sobe de volta."],
"navios:megalodonte":["Tubarão gigante que ronda o barco, bate no casco e salta por cima do convés. Morde quem estiver nadando.","Depois da batida ele fica tonto do lado do casco: é a hora de bater. Ver [[m:pesca-20]]."],
"navios:sereia":["Vem em três, de noite. O canto puxa pro mar quem está solto no convés, e na água ela ataca com as garras.","Segure num posto do barco, ou acerte um golpe: ela fica calada por 5 segundos."],
"navios:tubarao_baleia":["Gigante manso do oceano. Dê um peixe pra ele e ele leva você até um cardume."],
"navios:narval":["Anda em grupo no mar gelado, e às vezes dois cruzam as presas. Perto dele você nada mais rápido."],
"navios:peixe_lua":["Sobe à tona pra tomar sol deitado de lado. Não ataca."],
"navios:marlim":["Anda em grupo e salta fora d'água. Dá peixe."],
"mutantmonsters:creeper_minion":["Nasce do ovo que o [[c:mutantmonsters:mutant_creeper]] deixa. O próprio Creeper Mutante também solta alguns no meio da luta.","Domado, obedece pelo [[mutantmonsters:creeper_minion_tracker]]."],
"mutantmonsters:mutant_snow_golem":["Só aparece se você fizer: jogue [[mutantmonsters:chemical_x]] num golem de neve."],
"mutantmonsters:spider_pig":["Mistura de porco com aranha: sobe parede. Pra ter um, dê [[minecraft:fermented_spider_eye]] a um porco e jogue [[mutantmonsters:chemical_x]] nele. Come cenoura, batata, beterraba, costeleta crua e olho de aranha."],
"zz_montanha:aguia":["Nasce do [[zz_montanha:ovo_aguia]], do lado de uma fogueira acesa, e é de quem estiver mais perto.","Cresce enquanto está perto de você: filhote, jovem (com 5 dias de jogo, já dá pra montar) e adulta (com 20 dias, aceita baú nas costas e solta raio no fim do mergulho).","A tecla do lado do 1 chama ela pra perto: ela desce, pousa e espera 10 segundos por você. Se sua montaria padrão for outra, a tecla chama a outra.","Se morrer, fica caída no painel de montarias até você usar uma [[respawnable_pets:etheric_gem]]."],
"alexsmobs:underminer":["Fantasma de mineiro que fica nas [[e:minecraft:mineshaft|minas abandonadas]]. Só toma dano de magia.","Quebre o bloco que ele estiver minerando: pode ter um minério escondido ali."],
"naturalist:caterpillar":["É o filhote da [[c:naturalist:butterfly|borboleta]]: nasce quando duas cruzam, e depois faz o casulo pra virar uma."],
"takesapillage:clay_golem":["Golem que você monta com argila e uma abóbora esculpida em cima."],
"takesapillage:skirmisher":["Entra nas raids, junto dos outros illagers."],
"zz_montanha:roc":["Dona do cume da [[m:chefes-14]]. Só desce quando todo mundo que está na montanha se junta no platô lá em cima. Passa quase a luta toda voando: mergulha, sopra vento, chama raio e gira com a asa aberta.","Quebre um cristal de tormenta e ela despenca por uns 8 segundos: é a hora de bater de perto. Vida e golpe crescem com quantos estão lutando, e com mais gente ela troca de alvo a cada 6 segundos. Derrotada, deixa a [[zz_montanha:pena_tormenta]] e um [[zz_montanha:ovo_aguia]] no ninho, e volta depois de 7 dias de jogo."],
"zz_selva:rei":["Dono da arena no meio da [[m:chefes-21]]. Despenca da copa quando todo mundo que está na selva fica junto na arena, com os três santuários acesos. Soca o chão, varre, arremessa pedregulho e pula por cima das árvores.","Pule as ondas e espere ele cansar: caído, o golpe nas costas vale mais que o dobro. Derrotado, deixa o [[zz_selva:punho_rei]] e um filhote de gorila solto, e volta depois de 7 dias de jogo."],
"zz_abismo:warden":["O dono do santuário do [[m:chefes-29]]. Não enxerga: vai atrás de quem faz mais barulho. Sai do chão quando os [[m:chefes-30|três corações]] pararam e todo mundo que está na caverna se junta na ilha.","Fique quieto quando ele mergulhar: sem barulho ele se perde, sobe tonto e leva 60% a mais. Vencido, deixa sempre uma peça da [[m:chefes-32]] e placas do Abismo."],
"zz_abismo:ouvinte":["Dorme em pé na Cidade Muda e pelos caminhos do santuário do [[m:chefes-29]]. Acorda com barulho e pula em quem fez.","Ande agachado. Dormindo, ele leva o dobro no primeiro golpe."],
"zz_abismo:lamento":["Flutua pelo santuário do [[m:chefes-29]] e solta uma bolha de som em quem chega perto."],
"zz_abismo:colosso":["Anda devagar pela Planície Muda e pelo Campo dos Ossos, com cristais de [[zz_abismo:ressonita]] nas costas. Não ataca.","Suba pela cauda. Quando ele rugir, agache."],
"zz_abismo:carrapato":["Vive no musgo das costas do [[c:zz_abismo:colosso|Colosso]] e sai quando alguém mexe nos cristais."],
"zz_abismo:mercador":["Aparece de vez em quando no mundo aberto do [[m:chefes-29]] e só aceita [[zz_abismo:ressonita]]. Ver [[m:chefes-35]]."],
"zz_abismo:cascudo":["Carrega as coisas do [[c:zz_abismo:mercador|Mercador do Abismo]]. Se mexerem com ele, dá cabeçada."],
"zz_abismo:cascudo_solto":["Manso, do Campo dos Ossos e do Cânion dos Cristais. Só revida."],
"zz_abismo:galhudo":["Anda em rebanho na Planície Muda e na Mata dos Frutos. Foge de quem chega correndo."],
"zz_abismo:lumeiro":["Voa na Mata dos Frutos e no Cânion dos Cristais, e segue quem segura um Fruto Aceso."],
"zz_abismo:arraia":["Plana em grupo sobre a Planície Muda, o Campo dos Ossos e o Lago Negro. Não ataca."],
"zz_abismo:farejador":["Caça em matilha na Planície Muda e no Campo dos Ossos: um acha você e uiva pros outros. Guarda a torre e a cripta."],
"zz_abismo:toco":["Parece um toco qualquer da Mata dos Frutos, até você chegar perto. Guarda o templo.","Agachado, dá pra chegar mais perto antes dele acordar."],
"zz_abismo:estilhaco":["Do Cânion dos Cristais. Atira de longe e, de perto, estoura depois de avisar. Às vezes deixa uma [[zz_abismo:ressonita]]."],
"zz_abismo:bocarra":["Fica na beira do Lago Negro, puxa você com a língua e morde. Guarda a capela."],
"zz_abismo:chapelao":["Anda em família na Floresta de Esporos. Com medo, se esconde debaixo do próprio chapéu."],
"zz_abismo:fungado":["Bravo da Floresta de Esporos. Lento e forte.","Quando ele inchar, se afaste 5 blocos: a nuvem envenena e escurece a vista."],
"zz_abismo:pipa":["Voa em bando nas Ilhas Suspensas. Não ataca."],
"zz_abismo:saltao":["Bravo das Ilhas Suspensas. Sobe alto e cai em cima de você.","A sombra acesa no chão mostra onde ele vai cair."],
"zz_abismo:agarrada":["Mora nas paredes da Fenda e foge subindo. A [[c:zz_abismo:tecela]] caça ela."],
"zz_abismo:tecela":["Brava da Fenda. Anda na parede e puxa quem está longe com um fio aceso."],
"zz_abismo:garca":["Anda em família no Mar Branco e foge de quem chega perto. A [[c:zz_abismo:barbatana]] caça ela."],
"zz_abismo:barbatana":["Brava do Mar Branco. Nada por dentro da neblina, só com a barbatana de fora, e salta em quem anda."],
"zz_abismo:faroleiro":["Anda pela Cidade Afundada com uma luz acesa. A [[c:zz_abismo:sentinela]] não chega perto dessa luz."],
"zz_abismo:sentinela":["Estátua da Cidade Afundada. Parada, é pedra dura. Ninguém olhando, ela anda.","Não tire o olho dela, ou fique perto de um [[c:zz_abismo:faroleiro]]."],
"zz_abismo:baleia":["Gigante das Ilhas Suspensas, com um jardim nas costas. Não ataca.","Dá pra pousar de águia e andar em cima dela."],
"zz_abismo:serpente":["Gigante do Mar Branco, passa por baixo da neblina com o dorso de fora. Não persegue ninguém, mas joga longe quem ficar na frente."],
"zz_abismo:grimpo":["Montaria que corre na parede. Sai do [[zz_abismo:ovo_grimpo]]. Ver [[m:chefes-36]]."],
"zz_jarl:jarl":["Gigante de gelo da [[m:chefes-48|geleira rachada]]. O trono dele fica vazio: ele só chega quando alguém pisa no lago congelado.","Magia de fogo tira mais, gelo tira menos. Foi comer um pilar? Quebre antes, e ele fica tonto. Na fúria, saia das placas que brilham. Vencido, deixa esmeraldas e diamantes, às vezes o [[zz_jarl:porrete]] e, mais raro, o [[zz_jarl:coracao]]. Volta em 7 dias de jogo."],
"zz_jarl:pilar":["Pilar que o [[c:zz_jarl:jarl|Jarl]] levanta do lago. Fecha o caminho de quem luta, não o dele.","O que estiver marcado é o que ele vai comer: quebre antes pra deixar ele tonto."],
"zz_enxame:rainha":["Vespa gigante no trono da [[m:chefes-45|colmeia]], embaixo da árvore oca. Matou a rainha das abelhas e ficou com a coroa. Aparece quando alguém chega perto do salão.","Marcado com cheiro, pise numa poça de mel. Quebre os ovos em 6 segundos. No voo, desvie do mergulho no último instante e bata. Vencida, deixa diamantes, às vezes o [[zz_enxame:ferrao_real]] e, mais raro, o [[zz_enxame:ovo_vespa]]. Volta em 7 dias de jogo."],
"zz_enxame:vespa":["Guarda os túneis da colmeia da [[c:zz_enxame:rainha|Rainha do Enxame]], e nasce dos ovos que ela põe na luta.","As dos túneis voltam 10 minutos depois de o ninho ficar vazio. Não deixa item."],
"zz_enxame:vespa_real":["Nasce do [[zz_enxame:ovo_vespa]] posto no chão, já adulta e sua. A mais ágil das montarias: vira junto com o seu olhar e para no ar.","Voa a 10 blocos por segundo, ou quase 17 com a tecla de correr, até 40 blocos acima do chão. Leva só você.","Sem vida, desmaia e acorda em 2 minutos, ou antes com [[minecraft:honey_bottle|mel]]. Uma em cada dez é Ancestral."],
"zz_ignar:ignar":["Fica ajoelhado e coberto de pedra na forja dele, no Nether. Acorda com o [[zz_ignar:coracao]].","Quando ele crava a espada no chão, ela fica presa uns 4 segundos. Vencido, deixa uma peça da [[m:chefes-39]] ou a [[zz_ignar:lamina_inacabada]]."],
"zz_selva:guarda":["Gorila de pedra e musgo que dorme nos [[m:chefes-22|santuários]] da [[m:chefes-21]]. Acorda quando alguém toca na joia apagada e pula em quem foge."],
"zz_selva:macaco":["Anda em bando na copa da [[m:chefes-21]] e despenca em cima de quem passa. De noite vem mais. O [[c:zz_selva:rei|Rei Musgo]] também chama.","Deixa [[alexsmobs:banana]] de vez em quando."],
"zz_selva:gorila":["O filhote aparece na arena quando o [[c:zz_selva:rei|Rei Musgo]] cai. Dome com [[alexsmobs:banana]] (1 chance em 4) e ele cresce até virar uma montaria de 9 blocos, com um pulo enorme.","Segue o dono desde filhote e bate em todo mob que mirar nele. Montado, corre com a tecla de correr e continua batendo em quem chega perto. Se morrer, fica caído no painel de montarias até você usar uma [[respawnable_pets:etheric_gem]]."],
"zz_montanha:lobo_gelo":["Anda em matilha no pinheiral e na encosta da [[m:chefes-14]], maior de noite. Um uiva e os outros vêm, e a mordida deixa lento.","O [[zz_montanha:pelo_gelo|pelo]] dele forra a armadura contra o [[m:chefes-16]]."],
"zz_montanha:espreitador":["Fica enterrado na neve do glaciar e do paredão da [[m:chefes-14]], do lado da trilha, só com a crista de fora. Passou perto, ele pula e arrasta você morro abaixo.","Dê 6 de dano nele e ele solta você."],
"adventurez:blackstone_golem":["O bicho mais perigoso do pack. Só aparece se você chamar, no altar de [[minecraft:blackstone|pedra-negra]] montado no Nether, com um [[adventurez:gilded_blackstone_shard]] em cada um dos 4 [[adventurez:chiseled_polished_blackstone_holder|suportes]]. A plataforma do altar pode ser de qualquer tipo de pedra-negra.","O altar precisa de 20 blocos sem bedrock em cima. Perto do teto do Nether ele não funciona, e os fragmentos continuam nos suportes.","Tem 900 de vida, e mais 60% por amigo na luta. Nenhum golpe tira mais de 30 dele. Joga pedra em quem está longe ou em cima de um pilar, e com metade da vida joga mais rápido.","Destrói tudo em volta enquanto luta, então lute longe da base. Quando morre, se parte em dois [[c:adventurez:mini_blackstone_golem|mini golens]].","O [[adventurez:blackstone_golem_heart|coração]] que às vezes cai dele faz o [[adventurez:blackstone_golem_arm|braço de pedra-negra]], dá um bônus se você usar em você mesmo e fortalece um golem de ferro."],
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
"takesapillage:archer":["Pillager arqueiro das bastilhas e dos acampamentos. Mais em [[m:perigo-4]]."],
"takesapillage:legioner":["Pillager de escudo das bastilhas e dos acampamentos. Mais em [[m:perigo-4]]."],
"mutantmonsters:mutant_zombie":["Zumbi gigante. Deixa o [[mutantmonsters:hulk_hammer]]."],
"mutantmonsters:mutant_skeleton":["Esqueleto gigante. Morre e se desmonta em 18 ossos: clique em cada um com o botão direito. Cada osso tem chance de virar item (crânio 35%, os outros 50%); o resto se desfaz. Os ossos fazem a [[mutantmonsters:mutant_skeleton_chestplate|armadura de esqueleto mutante]], e um conjunto completo pede uns 3 mutantes."],
"mutantmonsters:mutant_creeper":["Creeper gigante."],
"mutantmonsters:mutant_enderman":["Enderman gigante. Deixa a [[mutantmonsters:endersoul_hand]]."],
"minecraft:wither":["A luta foi refeita: ele tem muito mais vida, que cresce com cada amigo na luta. Monte como sempre, com 4 [[minecraft:soul_sand|areias das almas]] e 3 crânios de Esqueleto-Wither. Solta caveira que persegue e chama esqueletos com nome e poder próprio."],
"zz_trono:rei":["O dono do topo do End. Dez cristais protegem ele: enquanto brilham, o golpe entra fraco.","Mais: [[m:chefes-9|Rei Dragão]]. Quebre os cristais e bata na cabeça, que dói mais que o corpo. A asa dói menos. Vencido, deixa esmeraldas e diamantes, e na primeira vez o [[minecraft:dragon_egg]]. Volta em 7 dias de jogo."],
"minecraft:camel_husk":["Camelo zumbi do deserto. Não nasce sozinho: às vezes o [[c:minecraft:husk|Husk]] já aparece montado nele."],
"minecraft:creaking":["Nasce do [[minecraft:creaking_heart|coração de rangedor]] das árvores do Jardim Pálido, de noite. Bater nele não mata: só quebrando o coração."],
"minecraft:tadpole":["Sai da ova de sapo, que o sapo bota na água. Crescido vira [[c:minecraft:frog|sapo]], com a cor que depende do clima de onde ele cresceu."],
"minecraft:happy_ghast":["Ghast manso que dá pra montar com até mais três amigos. Nasce de um [[minecraft:dried_ghast|ghast seco]] posto na água: primeiro vira filhote, e cresce."],
"adventurez:nightmare":["A montaria do [[c:adventurez:soul_reaper|Ceifador de Almas]], no vale das almas. Dá pra domar."],
"minecraft:warden":["O [[c:alexsmobs:skreecher|chiador]] do deep dark grita quando vê você, e o grito chama o Warden na hora."]
};

/* Portais da página inicial: [id, título, ícone, frase, links] */
const PORTAIS=[
["comecar","Começando","minecraft:oak_sapling","O que muda em relação ao Minecraft normal.",["m:explorar-14","m:combate-3","m:mochila-0","m:mochila-4","m:explorar-8","m:perigo-0","m:arvore-0"]],
["combate","Combate","minecraft:iron_sword","Golpes, esquiva, qualidade dos itens e equipamento.",["cat:comparador","m:combate-0","m:combate-2","m:combate-3","m:combate-4","m:combate-5","cat:arm","cat:tool"]],
["exploracao","Exploração","explorerscompass:explorerscompass","Estruturas, bússolas, teleporte e mapa.",["m:explorar-7","m:explorar-8","m:explorar-9","m:explorar-16","cat:estruturas","cat:biomas"]],
["magia","Magia e classes","wizards:spell_book/fire","Classes, feitiços, runas, árvore de habilidades e encantamento.",["cat:classes","cat:armasarv","cat:ferramentasarv","m:classes-0","m:classes-1","m:runas-0","m:arvore-0","m:encantar-0","cat:encantos"]],
["criaturas","Criaturas","alexsmobs:animal_dictionary","Bichos, monstros, quem doma e o que cada um deixa.",["cat:criaturas","m:bichos-2","m:bichos-3","m:perigo-1","m:perigo-2"]],
["chefes","Chefes","adventurez:blackstone_golem_heart","Quem são, como chamar e o que deixam.",["cat:chefes","m:chefes-0","m:chefes-1","m:chefes-13"]],
["estruturas","Estruturas","minecraft:chest","Vilas, castelos, masmorras e o saque de cada baú.",["cat:estruturas","m:explorar-0","m:explorar-1","m:explorar-3","m:explorar-4"]],
["comida","Comida","farmersdelight:beef_stew","Pratos, horta, pesca e efeitos.",["cat:food","cat:pocoes","cat:efeitos","m:cozinha-0","m:cozinha-2","m:pesca-0"]],
["ferramentas","Ferramentas e coleta","minecraft:diamond_pickaxe","Minerar, cortar, colher e guardar.",["cat:ferramentasarv","cat:tool","m:coletar-0","m:coletar-1","m:coletar-2","m:mochila-6"]]
];

/* Primeiros passos pra quem só jogou o Minecraft normal: [título, texto, links] */
const PASSOS=[
["Morrer não apaga seu inventário","Você volta com todos os itens, mas perde metade dos pontos de XP e 10% da durabilidade de tudo, e nasce com metade da vida, mais lento e batendo menos por 1 minuto. A tela de morte mostra as coordenadas.",["m:explorar-14","m:explorar-15"]],
["Veja a receita de tudo dentro do jogo","No inventário aparece a lista de todos os itens. Com o mouse em cima de um, R mostra como faz e U mostra onde usa. Aqui na wiki, toda página de item tem a receita e o que ele faz.",["m:mochila-4"]],
["Pegue logo uma mochila","A [[travelersbackpack:standard]] vai nas costas e abre com B. Tem tanque de líquido e saco de dormir, e dá pra aumentar e pôr melhoria, tipo ímã e fornalha.",["m:mochila-0","m:mochila-1"]],
["Longe de casa é mais perigoso","A cada 300 blocos do spawn os mobs ganham 10% de vida, dano e proteção. Descer ou subir muito também conta. Em troca dão até o dobro de XP.",["m:perigo-0","cat:criaturas"]],
["O combate mudou","Os golpes acertam tudo no caminho da arma, dá pra lutar com uma arma em cada mão, e R rola pra esquivar. Todo item vem com uma qualidade, de comum a lendária, que muda dano, defesa e durabilidade.",["m:combate-0","m:combate-2","m:combate-3"]],
["Escolha uma classe","Mago, paladino, sacerdote, ladino, guerreiro, arqueiro e outras que só existem neste pack. A classe vem do livro de feitiços, e matar mob dá pontos pra árvore de habilidades (tecla K).",["m:classes-0","m:classes-1","m:arvore-0"]],
["Encantar não é mais loteria","O [[enchantinginfuser:enchanting_infuser|Infusor]] deixa escolher o encantamento e cobra níveis e lápis, mais a cada encantamento novo. Na bigorna, consertar não fica impossível e renomear é de graça.",["m:encantar-0","m:encantar-6"]],
["Para viajar, waystone","Ache ou faça uma [[waystones:andesite_waystone|waystone]] e clique pra ativar: achado por um, vale pra todo mundo do server, e viajar custa XP. A [[explorerscompass:explorerscompass]] aponta a estrutura que você escolher.",["m:explorar-8","m:explorar-7"]],
["Comida boa dá efeito","Com [[farmersdelight:cooking_pot|panela]], frigideira e tábua de corte saem pratos novos. Sopa e ensopado dão Nutrição: a fome para de cair por até 5 minutos.",["m:cozinha-0","m:cozinha-2"]],
["Chefe novo não vem sozinho","Os chefes mais fortes só aparecem se você montar o altar ou o ritual. Faça longe da base: alguns destroem tudo em volta.",["cat:chefes"]]
];

/* Mods feitos pro pack (só o que os amigos veem). [nome, o que faz, mecânicas do Manual, ícone] (ícone: item, ou c:ns:id pra criatura) */
const PROPRIOS=[
["Classes novas","Sete classes a mais na árvore de habilidades: Tritão (tridente), Guardião (escudo), Engenheiro (crossbow), Mutante (mão vazia, vira a Abominação), Ninja (lâmina de pulso, luta com a própria sombra), Enxofre (florete, luta se teleportando) e Monge (bastão, luta de longe e salta com ele), cada uma com livro, habilidades e passivas.",["m:classes-12","m:classes-13","m:classes-14","m:classes-15","m:classes-16","m:classes-17","m:classes-18","m:arvore-0"],"superamigos:spell_book/tritao"],
["Montanha da Tormenta","Montanha de neve enorme, com trilha, frio, bichos próprios e a Águia-rainha no cume. Quem vence pode criar a própria águia.",["m:chefes-14","m:chefes-18","m:chefes-19","m:chefes-20"],"c:zz_montanha:roc"],
["Selva do Rei","Jungle com ruínas, três santuários com guardas e o Rei Musgo, um gorila de 12 blocos. Quem vence pode domar o próprio gorila.",["m:chefes-21","m:chefes-22","m:chefes-24","m:chefes-26"],"c:zz_selva:rei"],
["Abismo","A moldura gigante da Ancient City virou portal pra um mundo aberto com dez regiões, ruínas, bichos, um Colosso pra escalar, uma baleia que voa e a Descida, um poço de andares sorteados, e a Vila dos Surdos, com dez moradores que lembram de você. No santuário, o Warden Primordial deixa a armadura mais resistente do pack.",["m:chefes-29","m:chefes-30","m:chefes-31","m:chefes-32","m:chefes-33","m:chefes-34","m:chefes-35","m:chefes-36","m:chefes-37","m:chefes-41","m:chefes-42","m:chefes-43"],"c:zz_abismo:warden"],
["Ignar, o Forjador do Fim","Um gigante de pedra e fogo numa forja no Nether, que acorda quando alguém põe o Coração da Forja. Deixa a armadura que segura golpe com uma casca de pedra e a espada que abre portal.",["m:chefes-38","m:chefes-39","m:chefes-40"],"c:zz_ignar:ignar"],
["Jarl Quebra-Gelo","Uma geleira rachada na planície nevada, com um gigante de gelo que chega surfando. Deixa um martelo que levanta pilares e, com sorte, um coração que congela a água embaixo de você.",["m:chefes-48","m:chefes-49","m:chefes-50"],"c:zz_jarl:jarl"],
["Rainha do Enxame","Uma colmeia inteira embaixo de uma árvore oca, tomada por uma vespa gigante. Deixa uma adaga que acumula veneno e, com sorte, o ovo da vespa de montaria.",["m:chefes-45","m:chefes-46","m:chefes-47"],"c:zz_enxame:rainha"],
["Golem de Pedra-negra","Luta mais difícil, com mais vida por amigo e pedra em quem fica longe ou em cima de um pilar. O altar avisa quando está perto demais do teto do Nether.",["m:chefes-0"],"adventurez:blackstone_golem_heart"],
["Covil do Wither","Arena própria no Nether, o único lugar onde ele pode ser invocado, com uma luta bem mais difícil.",["m:chefes-13"],"minecraft:wither_skeleton_skull"],
["Montarias Ancestrais","Uma em cada dez águias, gorilas e vespas nasce numa versão rara, com outra cor.",["m:chefes-19","m:chefes-26","m:chefes-47"],"zz_montanha:ovo_aguia"],
["Painel de montarias","Aba com uma sela no inventário, que chama e guarda todas as suas montarias e muda a aparência delas.",["m:chefes-20"],"minecraft:saddle"],
["Arqueiro mudado","A marca sai na hora e sem gastar flecha, as raízes viram armadilha e rolar também atira no alvo marcado.",["m:classes-20"],"minecraft:bow"],
["Árvore por Classe","A árvore mostra uma classe por vez, com o livro dela do lado. As armas e as ferramentas aparecem do mesmo jeito, na segunda aba.",["m:arvore-9","cat:classes","cat:armasarv"],"wizards:spell_book/arcane"],
["Maestria das Armas","20 armas, cada uma com nível e árvore só dela. Quanto mais você luta com uma, mais ela aprende: corte que sangra, adaga que volta, flecha que se divide.",["cat:armasarv","m:arvore-5"],"minecraft:diamond_sword"],
["Ferramentas","Picareta, machado, pá e enxada com nível, árvore própria e duas habilidades cada, só pra trabalhar: abrir parede de 3x3, derrubar três árvores num golpe, deixar o terreno reto e fazer uma roça pronta.",["cat:ferramentasarv","m:arvore-10","m:arvore-12"],"minecraft:diamond_pickaxe"],
["Conquistas e estatísticas","244 conquistas do Netheria que dão XP, com tela nova na tecla L, e estatísticas com ranking e comparação entre dois jogadores.",["m:tela-9","m:tela-10"],"minecraft:nether_star"],
["Partículas","Efeitos que saem de você e reagem ao que você faz. Comando /particulas.",["m:explorar-31"],"minecraft:firework_rocket"],
["Loja","Mercado com vendedores: venda o que sobra, compre o que falta e dispute o Mending num leilão. Entre os 14 fregueses tem gente do cassino, da balada e do fliperama. Comando /loja.",["m:explorar-35","m:explorar-69"],"minecraft:emerald"],
["Ferreiro","Derrete armadura, arma e ferramenta que sobraram e devolve até metade do material. Também troca 2 cristais de armadura por 1 à sua escolha. Comando /ferreiro.",["m:explorar-41"],"minecraft:anvil"],
["Coroa do Netheria","Uma coroa pro server inteiro, que vai a leilão a cada 9h20 de jogo. Quem vence ganha nome dourado e uma estátua no mercado. Comando /coroa.",["m:explorar-44"],"minecraft:golden_helmet"],
["Banco","Cofre pra guardar, sacar, transferir e cobrar esmeraldas de qualquer lugar, sem taxa. Loja e cassino cobram direto dele. Comando /banco.",["m:explorar-46"],"minecraft:emerald_block"],
["Trocar","Troca itens e esmeraldas do banco com um amigo, cada um no seu canto do mapa. Comando /trocar.",["m:explorar-60"],"minecraft:ender_chest"],
["Os mais ricos","Pódio no mercado com os três maiores saldos do banco, e o seu lugar no ranking. Comando /ricos.",["m:explorar-70"],"minecraft:gold_block"],
["Impostômetro","Painel no mercado com quantas esmeraldas a galera gastou no mês da loja, e quem mais contribuiu. Comando /impostometro.",["m:explorar-59"],"minecraft:emerald"],
["Terreno","Protege uma área sua no Overworld e outra no Nether, e você escolhe o que cada pessoa pode fazer nela. Dá pra comprar terreno maior, um segundo terreno e enfeites. Comando /terreno.",["m:explorar-45"],"minecraft:grass_block"],
["Melhorias de terreno","Terreno de até 128 x 128, segundo terreno, céu próprio, bordas, música, segurança, livro de visitas, festa e venda. Pagas com esmeraldas, no /terreno.",["m:explorar-72"],"minecraft:emerald"],
["Mordomo","Guarda nos seus baús o que você deixar no de entrada, aprende onde vai cada coisa, traz o que você pedir e limpa a casa. Comando /mordomo.",["m:explorar-73"],"minecraft:chest"],
["Cozinheira","Mantém prontos os pratos que você escolher, com os ingredientes dos seus baús. Comando /cozinheira.",["m:explorar-74"],"minecraft:cooked_beef"],
["Lavrador","Colhe a plantação do seu terreno, replanta e guarda nos baús. Comando /lavrador.",["m:explorar-75"],"minecraft:wheat"],
["Barman","Serve no seu balcão as bebidas dos seus baús, pra você e pras visitas. Comando /barman.",["m:explorar-76"],"boteco:caipirinha"],
["Tratador","Cria bicho até o limite que você marcar, tosquia, tira leite e recolhe ovo. Comando /tratador.",["m:explorar-77"],"minecraft:egg"],
["Ferreiro da casa","Conserta as peças dos seus baús com o material que você guardar, sem gastar XP. Comando /forja.",["m:explorar-78"],"minecraft:anvil"],
["Carteiro","Leva item do seu baú pro baú de um amigo com terreno. Comando /correio.",["m:explorar-79"],"minecraft:chest"],
["Jardineiro","Põe tocha nos cantos escuros, planta flores e corta o mato do terreno. Comando /jardineiro.",["m:explorar-80"],"minecraft:poppy"],
["Selaria","Olhos, skin, chapéu, roupa e rastro pra qualquer montaria ou pet, com prévia. Comando /selaria.",["m:explorar-42"],"minecraft:saddle"],
["AFK","Pausa protegida: os bichos ignoram você até voltar. Comando /afk.",["m:explorar-29"],"minecraft:clock"],
["Achar","Acende os baús perto que têm o item que você procura. Comando /achar.",["m:mochila-13"],"minecraft:spyglass"],
["Escalada","Pule de frente pra uma parede de até 2 blocos e o personagem sobe.",["m:explorar-33"],"minecraft:ladder"],
["Rolada na Queda","Rolar logo antes do chão corta o dano da queda.",["m:combate-2"],"minecraft:feather"],
["Armadura sem teto","Armadura acima de 30 continua ajudando, cada vez menos.",["m:mochila-11"],"minecraft:netherite_chestplate"],
["Perfis Gráficos","Acha o meio-termo entre bonito e leve pro seu PC.",["m:mundo-10"],"minecraft:painting"],
["Cara do Netheria","Telas próprias no jogo todo: portal no carregamento, opções com busca, temas de cor, e o Manual e a Wiki sem sair do jogo.",["m:tela-7","m:mundo-11","m:mundo-12","m:mundo-13"],"minecraft:amethyst_shard"],
["Texturas do Netheria","Desenho próprio pra todos os blocos do Minecraft, ferramentas, lingotes e gemas.",["m:tela-8"],"minecraft:deepslate_bricks"],
["Câmera no Ombro","Quatro câmeras no F5, e câmera mais longe em montaria grande.",["m:tela-4"],"minecraft:ender_eye"],
["Navios","Jangada, saveiro e galeão pra até 10 pessoas andarem soltas no convés, com vela, âncora, porão, canhão e cardume pra pescar junto.",["m:pesca-12","m:pesca-13","m:pesca-14","m:pesca-15","m:pesca-16"],"navios:galeao"],
["Perigos do mar","Navio pirata que aborda, Navio Fantasma, Kraken, Megalodonte e sereias, além de bichos mansos e caixotes boiando.",["m:pesca-17","m:pesca-18","m:pesca-19","m:pesca-20","m:pesca-21"],"c:navios:kraken"],
["Porto Caveira","Ilha pirata com taverna, contrabandista, forte, tesouro e um navio no cais pra roubar.",["m:pesca-22","m:pesca-23","m:pesca-24"],"navios:dobrao"],
["Pesca Firme","A pesca automática não para sozinha nem quebra a vara, e com Lure alto alguns peixes escapam.",["m:pesca-0"],"fishofthieves:splashtail"],
["Conserto com Linha","Arco, crossbow e vara de pesca se consertam com linha na bigorna.",["m:encantar-6"],"minecraft:string"],
["Digitar Parado","O personagem não anda enquanto você digita num campo de texto ou com o menu do Esc aberto.",["m:mochila-5"],"minecraft:writable_book"],
["Painel","Poções com tempo e armadura com durabilidade na tela, e os botões do inventário por assunto.",["m:encantar-8"],"minecraft:diamond_chestplate"],
["Aviso de Quebra","Avisa quando ferramenta, arma ou armadura está quase quebrando.",["m:encantar-8"],"minecraft:iron_pickaxe"],
["Grimório de Netheria","Livro com até 5 habilidades de qualquer classe que você já aprendeu, feito com Páginas Perdidas. E a árvore passou a vender tudo: você compra as duas de cada dupla e escolhe qual fica ligada.",["m:classes-21","m:classes-22","m:arvore-2"],"grimorio:grimorio"],
["Livros Encantados","Livro com um encantamento só tem capa própria, com a cor e o desenho dele.",["m:encantar-9"],"minecraft:enchanted_book"],
["Dicas no Chat","Uma dica do pack a cada 10 minutos.",["m:explorar-30"],"minecraft:paper"],
["Cassino","Salão fora do mundo com blackjack, Creeper Crash, truco, roleta e dardos, valendo esmeralda, e o bar do Juarez. Quem frequenta também vai na balada, na loja e no fliperama, e lembra de você. Comando /cassino.",["m:explorar-24","m:explorar-25","m:explorar-26","m:explorar-32","m:explorar-34","m:explorar-37","m:explorar-38","m:explorar-39","m:explorar-69"],"minecraft:emerald"],
["Arena X1","Menu de luta entre amigos, com arena fora do mundo onde nada quebra e ninguém perde item. Tecla G.",["m:explorar-18","m:explorar-19"],"minecraft:diamond_sword"],
["Gladiador","Ainda em teste: você e os amigos lutam juntos contra guerreiros controlados pelo jogo, cada um com a sua classe. Comando /gladiador.",["m:explorar-18"],"minecraft:iron_sword"],
["Balada Obsidian","Balada fora do mundo, com fila, DJ, pista, bar e camarote, a mesma música pra todo mundo, e uma galera que lembra de você, vem puxar assunto e também aparece no cassino, na loja e no fliperama. Comando /balada.",["m:explorar-47","m:explorar-48","m:explorar-65","m:explorar-66","m:explorar-67","m:explorar-69","m:explorar-49","m:cozinha-15"],"minecraft:jukebox"],
["Cinema","Cinema fora do mundo, com telão, 207 poltronas, pipoca e plateia. Qualquer um passa um filme do próprio navegador, com som, e todo mundo vê ao mesmo tempo. Comando /cinema.",["m:explorar-68"],"minecraft:item_frame"],
["Fliperama","Mini jogos valendo esmeralda, num salão fora do mundo: Frog, Spleef, Quiz, Kart, Corrida e Parkour, de 2 a 12 pessoas, Impostor e Ludo. O Ludo é pra até 4, e a turma da casa completa a mesa. O Quiz tem 329 perguntas de 11 temas. O Kart tem 4 pistas, itens e drift. Corrida e Parkour têm 7 pistas cada, com temas como Nether, End e doces, e também dá pra ir sozinho. Lá dentro tem lojinha de enfeite, chapéu e máscara, e lanchonete. A cada hora tem um evento de graça contra a turma da casa, no /evento. Gente do cassino, da loja e da balada também passa por lá. Comando /fliperama.",["m:explorar-53","m:explorar-54","m:explorar-55","m:explorar-56","m:explorar-57","m:explorar-58","m:explorar-64","m:explorar-71","m:explorar-62","m:explorar-63","m:explorar-69"],"minecraft:red_wool"],
["Boteco","Cerveja, chope, vinho, hidromel, cachaça, uísque, caipirinha e o Drink Netheria, com barril e alambique pra fazer em casa, brinde entre amigos, porre e ressaca.",["m:cozinha-11","m:cozinha-12","m:cozinha-13","m:cozinha-14"],"boteco:chope"],
["Baseado","Pé de cannabis pra plantar, dichavador, isqueiro e baseado, com animação pra dichavar, bolar, acender e fumar, e andar diferente quando chapado.",["m:cozinha-7","m:cozinha-8","m:cozinha-9","m:cozinha-15"],"baseado:baseado"],
["Cadeira de Praia","Cadeira listrada em 16 cores pra deitar, beber e relaxar.",["m:cozinha-10"],"cadeira:cadeira_de_praia_red"],
["Emotes","Roda com 8 animações, de acenar a sentar, e mais 5 danças num leque. Tecla X.",["m:explorar-27"],"minecraft:note_block"],
["Teclas das Habilidades","Escolha em qual botão fica cada habilidade da sua classe, clicando na faixa Sua barra, dentro do K.",["m:classes-2"],"minecraft:blaze_powder"],
["Status","O botão Atributos, no inventário, com todos os seus números somados e de onde vem cada parte.",["m:mochila-11"],"minecraft:writable_book"],
["Eco","Fantasma que repete os últimos 10 segundos de quem morreu ali.",["m:explorar-21"],"minecraft:soul_lantern"],
["Volta Sozinho","Caiu do server? O jogo entra de novo e retoma a pesca ou a cama.",["m:explorar-28"],"minecraft:recovery_compass"],
["Chat Bonito","Chat em cartões, com cabeça de quem falou, emoji colorido, imagem, GIF e @nome pra marcar alguém.",["m:explorar-22","m:explorar-23","m:explorar-40","m:explorar-50"],"minecraft:oak_sign"],
["Mapa Junto","Pontos do mapa públicos ou privados, e a cabeça de cada amigo no mapa.",["m:explorar-16","m:explorar-20"],"minecraft:filled_map"],
["Baú Arrumado","Baú, barril e caixa de shulker se arrumam por categoria quando você fecha, e têm um campo pra procurar item, que a mochila e o inventário também têm.",["m:mochila-6"],"minecraft:chest"],
["Mochila Arrumada","Os aprimoramentos da mochila ficam em abas fixas, com painéis da mesma largura.",["m:mochila-1"],"travelersbackpack:standard"],
["Moldura no Baú","Botão direito na moldura presa num baú abre o baú. Com Shift, gira o item.",["m:mochila-14"],"minecraft:item_frame"],
["Segunda Mão","Mending funciona com arma de duas mãos, e dá pra pescar com arma de magia na outra mão.",["m:mochila-9"],"minecraft:fishing_rod"],
["Reforja na Bolsa","Melhora a qualidade do item dentro da mochila, com a melhoria de bigorna.",["m:combate-4"],"travelersbackpack:anvil_upgrade"],
["Poção em Pack","Poções iguais juntam até 8 no mesmo espaço.",["m:mochila-10"],"minecraft:potion"],
["Receitas Liberadas","Toda receita do pack já vem liberada no livro da bancada.",["m:mochila-4"],"minecraft:crafting_table"],
["Dash Aéreo","O Corte Deslizante da foice também funciona no ar.",["m:classes-11"],"rogues:iron_sickle"],
["Infusor Caro","O Infusor cobra o encantamento em níveis e em lápis, que sobe a cada encantamento novo no item.",["m:encantar-0","m:encantar-2"],"enchantinginfuser:enchanting_infuser"],
["Placar dos Chefes","No fim da luta com um chefe grande, o dano, a cura e a distância de cada um, com a luta inteira na wiki. O melhor vira MVP, e a vitória em grupo dá esmeraldas.",["m:chefes-28"],"minecraft:netherite_sword"],
["XP dos Chefes","Todo chefe dá bem mais XP de encantamento, dividido por igual entre quem lutou.",["m:chefes-27"],"minecraft:experience_bottle"],
["Spawner Fraco","Bicho de spawner rende metade dos itens e do XP.",["m:perigo-9"],"minecraft:spawner"],
["Jogo Ativo","Quem joga ganha XP a mais. Trap de spawner e pesca rendem menos pra quem fica parado.",["m:perigo-10","m:pesca-0"],"minecraft:experience_bottle"],
["Backup do Mundo","Toda vez que o mundo do server abre, uma cópia é guardada antes.",["m:explorar-12"],"minecraft:bookshelf"],
["Árvore em Português","Aba na árvore de habilidades com tudo traduzido.",["m:arvore-8"],"skill_tree_rpgs:orb_of_oblivion"]
];

/* Nome de grupo de ingrediente (tag) com muita coisa dentro. Grupo de até 3 itens vira "A, B ou C" sozinho */
const GRUPO={"minecraft:planks":"Tábuas de qualquer madeira","minecraft:wooden_tool_materials":"Tábuas de qualquer madeira","minecraft:wool":"Lã de qualquer cor","c:tools/knife":"Qualquer faca","minecraft:axes":"Qualquer machado","minecraft:pickaxes":"Qualquer picareta","minecraft:shovels":"Qualquer pá","minecraft:hoes":"Qualquer enxada",
"minecraft:wooden_slabs":"Laje de qualquer madeira","minecraft:logs":"Tronco de qualquer madeira","minecraft:logs_that_burn":"Tronco de qualquer madeira que queima","farmersdelight:canvas_signs":"Placa de lona de qualquer cor","farmersdelight:hanging_canvas_signs":"Placa suspensa de lona de qualquer cor","cadeira:cadeiras_de_praia":"Cadeira de praia de qualquer cor",
"minecraft:shulker_boxes":"Caixa de shulker de qualquer cor","c:glass_blocks":"Vidro de qualquer cor","minecraft:dyes":"Corante de qualquer cor","c:foods/vegetable":"Qualquer legume","c:eggs":"Qualquer ovo","minecraft:saplings":"Qualquer muda","minecraft:decorated_pot_ingredients":"Tijolo ou fragmento de cerâmica","c:foods/safe_raw_fish":"Qualquer peixe cru comum","c:chests":"Qualquer baú",
"c:foods/raw_meat":"Qualquer carne crua","c:foods/cooked_meat":"Qualquer carne assada","travelersbackpack:sleeping_bags":"Saco de dormir de qualquer cor","alexsmobs:animal_dictionary_ingredient":"Qualquer parte de bicho","fishofthieves:coconut_logs":"Qualquer tronco de coqueiro","advancednetherite:netherite_ingots":"Qualquer lingote de netherite melhorada","minecraft:leaves":"Qualquer folha de árvore","runes:fancy_stone_materials":"Pedra lisa ou polida"};

/* Bichos da capa: centro, voando, esquerda, direita e na frente */
const CAPA=["mutantmonsters:mutant_zombie","zz_montanha:roc","alexsmobs:elephant","friendsandfoes:wildfire","minecraft:creeper"];

/* O (i) do comparador: o que é cada linha, pra quem nunca viu. Chave = nome que aparece na linha */
const AJUDA={
"Armadura":"Diminui o dano que você leva. Quanto maior, melhor. Até 20 tira até 80%; acima disso ainda ajuda, cada vez menos, chegando perto de 90%. Conta até 100.",
"Dureza":"Faz a armadura continuar funcionando contra golpe muito forte, tipo de chefe. Contra zumbi quase não muda nada.",
"Golpe de 20 vira":"Exemplo: um bicho bate 20 de dano (10 corações) em você. Este é o dano que passa pela armadura. Quanto menor, melhor.",
"Resistência a empurrão":"Quanto menos você é jogado pra trás quando apanha.",
"Durabilidade":"Quantos golpes aguenta antes de quebrar. Vale a peça do conjunto que quebra primeiro.",
"Encantabilidade":"Sorte na mesa de encantamento. Quanto maior, melhores os encantamentos que aparecem.",
"Na lava":"O que acontece com o item se ele cair no fogo ou na lava. Não protege você.",
"Efeito":"O que a armadura faz além dos números, e quantas peças precisa vestir pra valer.",
"Como conseguir":"O que gasta pra fazer cada peça, ou onde achar. Clique no nome pra ver a página dela.",
"Dano":"Aumenta o dano dos seus golpes de perto.",
"Velocidade de ataque":"Você bate mais vezes por segundo.",
"Empurrão":"Seu golpe joga o inimigo mais longe.",
"Vida máxima":"Corações a mais. Cada 2 de vida é 1 coração.",
"Velocidade":"Você anda e corre mais rápido.",
"Força do pulo":"Você pula mais alto.",
"Queda sem dano":"Quantos blocos a mais dá pra cair sem se machucar.",
"Altura do passo":"Sobe bloco só andando, sem pular.",
"Dano da flecha":"Aumenta o dano de arco e besta.",
"Velocidade de disparo":"Puxa o arco e carrega a besta mais rápido.",
"Tempo de puxar":"Quanto demora pra puxar o arco. Menos é melhor.",
"Chance de crítico":"Chance de o golpe sair crítico e dar dano extra.",
"Dano crítico":"Quanto o golpe crítico machuca a mais.",
"Chance de esquiva":"Chance de um golpe errar você e não dar dano nenhum.",
"Poder arcano":"Deixa os feitiços arcanos mais fortes (os roxos do mago).",
"Poder de fogo":"Deixa os feitiços de fogo mais fortes.",
"Poder de gelo":"Deixa os feitiços de gelo mais fortes.",
"Poder de cura":"Deixa mais fortes as curas e a magia sagrada do paladino e do sacerdote.",
"Feitiço mais rápido":"Você conjura os feitiços em menos tempo.",
"Crítico de feitiço":"Chance de o feitiço sair crítico, com dano ou cura extra.",
"Dano crítico de feitiço":"Quanto o feitiço crítico faz a mais."
};

/* O que se faz segurando o item, sem bancada: não existe como receita no jogo, é ação do mod. tool = não gasta, só desgasta */
const NA_MAO=[
{t:"mao",i:["baseado:flor_de_cannabis"],tool:"baseado:dichavador",o:["baseado:erva_dichavada",1],dica:"Segure o botão direito com o dichavador na mão e a flor no inventário."},
{t:"mao",i:["baseado:erva_dichavada","minecraft:paper"],o:["baseado:baseado",1],dica:"Segure o botão direito com a erva na mão e o papel no inventário."},
{t:"mao",i:["baseado:baseado"],tool:"baseado:isqueiro",o:["baseado:baseado_aceso",1],dica:"Segure o botão direito com o baseado na mão e o isqueiro no inventário."},
{t:"mao",i:["minecraft:glass_bottle"],tool:"graveyard:bone_dagger",o:["graveyard:vial_of_blood",1],dica:"Bata num villager com a adaga de osso, com um frasco vazio na barra de itens."},
{t:"mao",i:["waystones:blank_scroll"],o:["waystones:bound_scroll",1],dica:"Clique numa waystone com o pergaminho em branco na mão. Ele fica preso a ela."},
{t:"placa",i:["waystones:dormant_shard"],o:["waystones:attuned_shard",1],dica:"Deixe o fragmento numa placa de teleporte até ele sintonizar."},
{t:"agua",i:["alexsmobs:banana_slug_slime_block"],o:["alexsmobs:crystalized_banana_slug_mucus",1],dica:"Ponha o bloco na água: ele seca a água em volta e vira muco."},
{t:"tempo",i:["farmersdelight:organic_compost"],o:["farmersdelight:rich_soil",1],dica:"Deixe o bloco no chão. Sol, água por perto e cogumelos aceleram."},
{t:"mao",i:["minecraft:flower_pot"],o:["alexsmobs:potted_flutter",1],dica:"Use o vaso num florante domado."},
{t:"mao",i:["farmersdelight:rice"],o:["alexsmobs:shrimp_fried_rice",1],dica:"Dê o arroz a um camarão-louva-a-deus domado (Shift + clique), com uma fornalha ou fogueira por perto."},
{t:"comer",i:["fishofthieves:mango"],o:["fishofthieves:mango_pit",1],dica:"Às vezes sobra quando você come a manga."},
{t:"comer",i:["fishofthieves:pomegranate"],o:["fishofthieves:pomegranate_seeds",1],dica:"Às vezes sobram quando você come a romã."},
{t:"mao",i:["minecraft:pumpkin"],tool:"minecraft:shears",o:["minecraft:carved_pumpkin",1],dica:"Clique com a tesoura na abóbora colocada no chão."},
{t:"mao",i:["minecraft:map"],o:["minecraft:filled_map",1],dica:"Clique com o botão direito com o mapa vazio na mão."},
{t:"mao",i:["minecraft:writable_book"],o:["minecraft:written_book",1],dica:"Escreva e assine o livro. Depois de assinado, não dá mais pra mudar."}
];
/* Uso que não é receita nem vira outro item: [ícone, título, texto]. Fato tirado do Manual, do jar ou do código do mod.
   Os que valem pra um grupo inteiro (melhoria de mochila, molde de enfeite) saem do usoGrupo, no wiki.js */
const RITUAL=["c:graveyard:lich","Chamar o Campeão Corrompido","De noite, no [[graveyard:altar]], com um [[graveyard:vial_of_blood]] cheio e as três peças do cajado de osso: [[graveyard:upper_bone_staff]], [[graveyard:middle_bone_staff]] e [[graveyard:lower_bone_staff]]."];
const GOLEMF=["c:minecraft:iron_golem","Montar um golem de ferro","4 [[minecraft:iron_block]] em T e uma [[minecraft:carved_pumpkin]] em cima."],GOLEMN=["c:minecraft:snow_golem","Montar um golem de neve","2 [[minecraft:snow_block]] empilhados e uma [[minecraft:carved_pumpkin]] em cima."],GOLEMC=["c:minecraft:copper_golem","Montar um golem de cobre","1 [[minecraft:copper_block]] e uma [[minecraft:carved_pumpkin]] em cima."];
const ALTARN=["c:adventurez:blackstone_golem","Chamar o Golem de Pedra-negra","No Nether, ponha um [[adventurez:gilded_blackstone_shard]] em cada um dos 4 [[adventurez:chiseled_polished_blackstone_holder]] do altar. Passo a passo: [[m:chefes-0]]"],ALTARO=["c:adventurez:the_eye","Chamar O Olho","No End, é parte do altar com o [[minecraft:dragon_egg]] no meio. Passo a passo: [[m:chefes-1]]"];
const WITHERI=["c:minecraft:wither","Chamar o Wither","3 [[minecraft:wither_skeleton_skull]] em cima de [[minecraft:soul_sand]] ou [[minecraft:soul_soil]] em T. Veja antes: [[m:chefes-13]]"];
const USO={
"graveyard:altar":[RITUAL],"graveyard:vial_of_blood":[RITUAL],"graveyard:upper_bone_staff":[RITUAL],"graveyard:middle_bone_staff":[RITUAL],"graveyard:lower_bone_staff":[RITUAL],
"minecraft:carved_pumpkin":[GOLEMF,GOLEMN,GOLEMC],"minecraft:iron_block":[GOLEMF],"minecraft:snow_block":[GOLEMN],"minecraft:copper_block":[GOLEMC],
"minecraft:dragon_egg":[ALTARO],"minecraft:crying_obsidian":[ALTARO],"minecraft:end_rod":[ALTARO],
"adventurez:gilded_blackstone_shard":[ALTARN],"adventurez:chiseled_polished_blackstone_holder":[ALTARN],
"minecraft:wither_skeleton_skull":[WITHERI],"minecraft:soul_sand":[WITHERI],"minecraft:soul_soil":[WITHERI],
...Object.fromEntries(["naturalist:fur","naturalist:fat","naturalist:tooth"].map(i=>[i,[[i,"Só coleção","Nenhuma receita do pack usa este item."]]])),
"alexsmobs:mysterious_worm":[["c:alexsmobs:void_worm","Chamar o Verme do Vazio","Jogue no void do End. Vá de armadura boa."]],
"alexsmobs:capsid":[["alexsmobs:capsid","Transformar item","[[minecraft:cod]] vira [[alexsmobs:cosmic_cod]], [[alexsmobs:mosquito_larva]] vira [[alexsmobs:mysterious_worm]], [[alexsmobs:music_disc_thime]] vira [[alexsmobs:music_disc_daze]] e [[alexsmobs:dimensional_carver]] vira [[alexsmobs:shattered_dimensional_carver]]."]],
"alexsmobs:mungal_spores":[["c:alexsmobs:bunfungus","Criar um Bunfungus","Dê vários a um coelho, e ele cresce e passa a atacar monstros."]],
"alexsmobs:fish_oil":[["c:alexsmobs:bald_eagle","Domar águia","Dê o óleo pra ela."]],
"alexsmobs:acacia_blossom":[["c:alexsmobs:elephant","Domar elefante","Só o que não tem presa, ou filhote de qualquer um."]],
"alexsmobs:cosmic_cod":[["c:alexsmobs:cosmaw","Domar o cosmaw","Dê o bacalhau cósmico pra ele."]],
"alexsmobs:lobster_tail":[["c:alexsmobs:mimic_octopus","Domar bicho","Crua, doma [[c:alexsmobs:mimic_octopus]] e [[c:alexsmobs:mudskipper]]."]],
"alexsmobs:ancient_dart":[["c:alexsmobs:capuchin_monkey","Armar o macaco-prego","Dê pro seu macaco domado: ele passa a atirar dardo que perfura."]],
"alexsmobs:pigshoes":[["c:alexsmobs:tusklin","Ferrar o tusklin","Com a ferradura, ele carrega você por mais tempo."]],
"alexsmobs:mimicream":[["minecraft:diamond_sword","Copiar um item","8 em volta de uma ferramenta, arma ou armadura na bancada: sai uma cópia quase sem durabilidade, com quase todos os encantamentos."]],
"alexsmobs:bison_fur_block":[["minecraft:leather_boots","Forrar uma bota","Na bancada, junto com qualquer bota: ela anda por cima da neve fofa sem afundar nem congelar."]],
"zz_montanha:pelo_gelo":[["minecraft:iron_chestplate","Forrar armadura","2 pelos e uma peça de armadura na bancada: ela segura o frio da montanha, sem perder encantamento nem durabilidade."],["minecraft:emerald","Vender na loja","A /loja compra e vende."]],
"mutantmonsters:chemical_x":[["c:mutantmonsters:mutant_zombie","Virar mutante","Jogue num mob normal: ele vira a versão mutante, se tiver uma."]],
"archers:auto_fire_hook":[["minecraft:anvil","Pôr numa arma","Na bigorna, com um arco ou crossbow: ela atira sozinha quando termina de carregar."]],
"jewelry:socket_mount":[["minecraft:anvil","Abrir um engaste","Na bigorna, com uma peça de armadura. Depois, encaixe nela uma gema lapidada: [[jewelry:ruby]], [[jewelry:sapphire]], [[jewelry:jade]], [[jewelry:topaz]], [[jewelry:citrine]] ou [[jewelry:tanzanite]]."]],
"jewelry:jewelers_kit":[["jewelry:ruby","Lapidar gema","Cada gema tem de 4 a 5 cortes, e cada corte dá um bônus. Veja na página de cada uma: [[jewelry:ruby]], [[jewelry:sapphire]], [[jewelry:jade]], [[jewelry:topaz]], [[jewelry:citrine]] e [[jewelry:tanzanite]]."]],
"minecraft:amethyst_shard":[["minecraft:anvil","Reforjar a qualidade","Na [[minecraft:anvil]], aba de reforja: sorteia outra qualidade pro item. Chances em [[cat:qualidades]]"]],
"travelersbackpack:blank_upgrade":[["travelersbackpack:standard","Voltar a mochila pro começo","Shift + clique numa mochila no chão: ela volta pro nível Couro e larga em volta tudo que tinha dentro, itens e melhorias."]]
};
/* Efeito de item que não vem no número nem na dica do jogo */
const FAZ={
"zz_jarl:porrete":[["Racha o chão","segure o botão direito e solte: 2 a 5 pilares correm pra frente, tiram 10 e jogam pro alto."],["Tacada","bata num pilar seu e ele voa uns 24 blocos, atropelando tudo."],["Come gelo","agachado, botão direito num pilar seu: cura 12% da vida e reforça o próximo golpe em 50%."],["Congela na pancada","o quarto golpe no mesmo alvo prende por 2 segundos, e o seguinte estilhaça."],["Pilar no pé","olhando pro próprio pé, o pilar levanta você."]],
"zz_enxame:ferrao_real":[["Dose","cada golpe deixa uma dose de veneno no alvo, e a lâmina acende."],["Estouro","a quinta dose tira 6 a mais, também de zumbi, esqueleto e aranha."],["Some","trocar de alvo ou parar por 6 segundos zera as doses."],["Duas mãos","com um Ferrão em cada mão, as duas somam na mesma conta."]],
"baseado:baseado_aceso":[["Cada tapa","são 8. Segure o botão direito pra dar um."],["Brisa","anda 5% mais devagar, ganha 1 de Sorte por nível e a tela balança. Sobe um nível a cada tapa e dura até 4 minutos."],["Também","um pouco de Regeneração, e Fome."],["Demais","um baseado e meio seguido dá Náusea."]]
};
/* Queda que o jogo faz por código, fora da tabela de saque: [criatura, [item, mínimo, máximo, chance]] */
const CAI=[["navios:kraken",["navios:olho_do_kraken",1,1,100]],["navios:kraken",["minecraft:heart_of_the_sea",1,1,100]],["minecraft:wither",["minecraft:nether_star",1,1,100]],["zz_montanha:roc",["zz_montanha:pena_tormenta",1,1,100]],["zz_montanha:roc",["zz_montanha:ovo_aguia",1,1,100]],["zz_selva:rei",["zz_selva:punho_rei",1,1,100]],...["capacete","peitoral","calca","bota"].map(x=>["zz_ignar:ignar",["zz_ignar:"+x,1,1,.13]]),["zz_ignar:ignar",["zz_ignar:lamina_inacabada",1,1,.47]],...["champion","conqueror","redeemer","vanquisher"].flatMap(g=>["","_forgotten"].map(f=>["zz_ignar:ignar",["armory_rpgs:"+g+f+"_upgrade_crystal",1,1,.025]])),["zz_enxame:rainha",["minecraft:diamond",4,7,100]],["zz_enxame:rainha",["zz_enxame:ferrao_real",1,1,.47]],["zz_enxame:rainha",["zz_enxame:ovo_vespa",1,1,.1]],["zz_jarl:jarl",["minecraft:emerald",24,48,100]],["zz_jarl:jarl",["minecraft:diamond",4,10,100]],["zz_jarl:jarl",["zz_jarl:porrete",1,1,.47]],["zz_jarl:jarl",["zz_jarl:coracao",1,1,.22]],["zz_abismo:warden",["zz_abismo:placa",2,4,100]],...["capacete","peitoral","calca","bota"].map(x=>["zz_abismo:warden",["zz_abismo:"+x,1,1,.25]]),["zz_abismo:warden",["zz_abismo:garganta",1,1,.47]]];
/* Nome que o jogo repete em itens diferentes */
const APELIDO={"graveyard:upper_bone_staff":"Fragmento de cajado de osso sinistro (ponta)","graveyard:middle_bone_staff":"Fragmento de cajado de osso sinistro (meio)","graveyard:lower_bone_staff":"Fragmento de cajado de osso sinistro (cabo)"};

/* Ícone de cada mecânica. Sem linha aqui, vale o primeiro item citado no texto dela; sem item citado, o do capítulo. */
const ICM={
"mundo-0":"minecraft:spyglass","mundo-1":"minecraft:cherry_sapling","mundo-4":"minecraft:netherrack","mundo-5":"minecraft:sunflower","mundo-6":"minecraft:redstone","mundo-7":"minecraft:diamond_ore","mundo-9":"minecraft:torch",
"explorar-0":"minecraft:bell","explorar-1":"minecraft:stone_bricks","explorar-3":"minecraft:mossy_stone_bricks","explorar-4":"graveyard:gravestone","explorar-6":"minecraft:end_stone_bricks","explorar-10":"minecraft:player_head","explorar-12":"minecraft:bookshelf",
"explorar-11":"minecraft:clock","explorar-14":"minecraft:skeleton_skull","explorar-18":"minecraft:diamond_sword","explorar-19":"minecraft:shield","explorar-20":"minecraft:compass","explorar-21":"minecraft:soul_lantern","explorar-22":"minecraft:oak_sign","explorar-23":"minecraft:name_tag",
"explorar-25":"minecraft:creeper_head","explorar-26":"minecraft:gold_nugget","explorar-27":"minecraft:note_block","explorar-28":"minecraft:recovery_compass",
"perigo-0":"minecraft:compass","perigo-1":"minecraft:zombie_head","perigo-2":"c:alexsmobs:crocodile","perigo-3":"c:alexsmobs:skreecher","perigo-4":"c:takesapillage:legioner","perigo-5":"c:mutantmonsters:mutant_zombie","perigo-6":"c:graveyard:ghoul","perigo-8":"minecraft:end_stone","perigo-9":"minecraft:spawner","perigo-10":"minecraft:experience_bottle",
"chefes-27":"minecraft:experience_bottle","chefes-29":"zz_abismo:chave","chefes-30":"zz_abismo:lacre","chefes-31":"c:zz_abismo:warden","chefes-32":"zz_abismo:peitoral","chefes-33":"zz_abismo:ressonita","chefes-34":"zz_abismo:lamina_estilhacada","chefes-35":"c:zz_abismo:mercador","chefes-36":"zz_abismo:ovo_grimpo","chefes-37":"c:zz_abismo:farejador","chefes-38":"c:zz_ignar:ignar","chefes-39":"zz_ignar:peitoral","chefes-40":"zz_ignar:ultima_brasa","chefes-41":"c:zz_abismo:baleia","chefes-45":"c:zz_enxame:rainha","chefes-46":"zz_enxame:ferrao_real","chefes-47":"zz_enxame:ovo_vespa","chefes-48":"c:zz_jarl:jarl","chefes-49":"zz_jarl:porrete","chefes-50":"zz_jarl:coracao","chefes-42":"minecraft:soul_lantern","chefes-28":"minecraft:netherite_sword","chefes-0":"c:adventurez:blackstone_golem","chefes-1":"c:adventurez:the_eye","chefes-2":"c:adventurez:void_shadow","chefes-3":"c:adventurez:dragon","chefes-4":"c:alexsmobs:void_worm","chefes-5":"c:alexsmobs:warped_mosco","chefes-6":"c:alexsmobs:farseer","chefes-7":"c:friendsandfoes:wildfire","chefes-8":"c:graveyard:lich",
"chefes-9":"c:zz_trono:rei","chefes-10":"c:adventurez:piglin_beast","chefes-11":"c:adventurez:summoner","chefes-12":"c:adventurez:necromancer","chefes-13":"c:minecraft:wither","chefes-14":"minecraft:snow_block","chefes-15":"minecraft:iron_boots","chefes-16":"minecraft:ice","chefes-17":"c:zz_montanha:lobo_gelo","chefes-18":"c:zz_montanha:roc","chefes-20":"minecraft:saddle","chefes-21":"minecraft:mossy_cobblestone","chefes-22":"c:zz_selva:guarda","chefes-23":"c:zz_selva:macaco","chefes-24":"c:zz_selva:rei","chefes-25":"zz_selva:punho_rei","chefes-26":"c:zz_selva:gorila",
"combate-0":"minecraft:iron_sword","combate-1":"rogues:iron_dagger","combate-2":"minecraft:feather","combate-3":"minecraft:netherite_sword","classes-5":"wizards:staff_fire","classes-6":"paladins:crusader_armor_chest","classes-9":"minecraft:bell",
"runas-5":"runes:fire_stone","arvore-0":"minecraft:experience_bottle","arvore-1":"minecraft:writable_book","arvore-2":"minecraft:ladder","arvore-3":"minecraft:gold_ingot","arvore-5":"minecraft:diamond_sword","arvore-7":"minecraft:paper","arvore-8":"minecraft:book",
"encantar-3":"minecraft:enchanted_book","encantar-6":"minecraft:anvil","coletar-2":"minecraft:wheat","coletar-3":"minecraft:cobblestone","pesca-3":"fishofthieves:splashtail","pesca-13":"navios:saveiro","pesca-14":"minecraft:cod","pesca-16":"navios:vela","pesca-17":"navios:carta_de_corso","pesca-18":"c:navios:capitao_pirata","pesca-19":"c:navios:kraken","pesca-20":"c:navios:megalodonte","pesca-21":"navios:carranca_megalodonte","pesca-22":"navios:chapeu_de_capitao","pesca-23":"navios:dobrao","pesca-24":"navios:navio_pirata","pesca-4":"c:fishofthieves:ancientscale","bichos-0":"c:naturalist:capybara","bichos-2":"c:alexsmobs:capuchin_monkey","bichos-4":"c:alexsmobs:bald_eagle","bichos-5":"c:alexsmobs:crow","bichos-6":"c:alexsmobs:cosmaw","bichos-8":"c:friendsandfoes:penguin",
"cozinha-10":"cadeira:cadeira_de_praia_red","casa-1":"minecraft:oak_door","casa-6":"minecraft:blue_stained_glass","mochila-4":"minecraft:crafting_table","mochila-5":"minecraft:leather_boots","mochila-7":"minecraft:hopper","mochila-8":"minecraft:item_frame",
"tela-1":"minecraft:glistering_melon_slice","tela-2":"minecraft:ender_eye","tela-3":"minecraft:armor_stand","tela-4":"minecraft:glass","som-0":"minecraft:bell","som-2":"minecraft:note_block","som-5":"minecraft:music_disc_cat"
};

/* Item (ou c:criatura) que representa o mod nas listas. Sem linha aqui, vale o primeiro item do mod. */
const ICMOD={"adventurez":"c:adventurez:blackstone_golem","alexsmobs":"alexsmobs:animal_dictionary","graveyard":"c:graveyard:lich","naturalist":"c:naturalist:bear","friendsandfoes":"c:friendsandfoes:wildfire","mutantmonsters":"c:mutantmonsters:mutant_zombie",
"takesapillage":"c:takesapillage:legioner","variantsandventures":"c:variantsandventures:gelid","fishofthieves":"c:fishofthieves:splashtail","zz_montanha":"c:zz_montanha:roc","zz_abismo":"c:zz_abismo:warden","zz_ignar":"c:zz_ignar:ignar","zz_enxame":"c:zz_enxame:rainha","zz_jarl":"c:zz_jarl:jarl","navios":"navios:galeao","baseado":"baseado:baseado","cadeira":"cadeira:cadeira_de_praia_red","farmersdelight":"farmersdelight:cooking_pot",
"travelersbackpack":"travelersbackpack:standard","waystones":"waystones:andesite_waystone","advancednetherite":"advancednetherite:netherite_diamond_chestplate","armory_rpgs":"armory_rpgs:destroyer_armor_chest","arsenal":"arsenal:unique_claymore_1","wizards":"wizards:staff_arcane","paladins":"paladins:paladin_armor_chest","rogues":"rogues:iron_dagger","archers":"archers:archer_armor_head"};

/* Comparador de armaduras: [nome do conjunto, classe, efeitos]. Efeito: [quando vale, o que faz]. Número, proteção e durabilidade
   saem do jogo (wiki/itens.json). Conjunto da Armory já vem com nome, classe e bônus do jogo. Efeitos conferidos no código de cada mod. */
const ARMADURAS={
"minecraft:leather":["Couro","",[["Qualquer peça","não congela na neve fofa."],["Botas","andam em cima da neve fofa."]]],
"minecraft:copper":["Cobre","",[]],"minecraft:golden":["Ouro","",[["Qualquer peça","piglins não atacam você."]]],"minecraft:chainmail":["Malha de ferro","",[]],
"minecraft:iron":["Ferro","",[]],"minecraft:diamond":["Diamante","",[]],"minecraft:netherite":["Netherite","",[]],
"zz_abismo:warden":["Warden","",[["Conjunto","o dano que você toma de inimigo carrega a Espada do Warden."],["No santuário do Abismo","faz metade do barulho."]]],
"zz_ignar:forjador":["Forjador","",[["Duas peças","fogo e lava não machucam."],["Conjunto","a Casca de Pedra tira metade do próximo golpe e volta em 15 segundos."],["Cada peça","3% de dano corpo a corpo."]]],
"minecraft:turtle_helmet":["Casco de tartaruga","",[["Vestindo","10 segundos a mais de fôlego debaixo d'água."]]],
"minecraft:elytra":["Elytra","",[["Vestindo","planam: pule do alto e aperte pular de novo."]]],
"advancednetherite:netherite_iron":["Netherite-Ferro","",[["Qualquer peça","phantoms não atacam você."]]],
"advancednetherite:netherite_gold":["Netherite-Ouro","",[["Qualquer peça","piglins não atacam você."]]],
"advancednetherite:netherite_emerald":["Netherite-Esmeralda","",[["Qualquer peça","enderman não ataca você, nem se você olhar pra ele."]]],
"advancednetherite:netherite_diamond":["Netherite-Diamante","",[["Qualquer peça","enderman, piglin e phantom não atacam você."]]],
"adventurez:gilded_netherite":["Netherite Dourada","",[["Com 4 peças","20% de chance de ignorar um golpe por completo."],["Com 4 peças","dano de fogo dá Resistência ao Fogo por 1 minuto e apaga o fogo. Depois recarrega por mais 1 minuto."]]],
"mutantmonsters:mutant_skeleton":["Esqueleto Mutante","",[["Crânio","o arco atira 3 flechas de uma vez."],["Peitoral","puxa o arco bem mais rápido."],["Calças","+40% de velocidade e sobe blocos andando."],["Botas","pulo mais alto e queda 2 blocos mais leve."]]],
"friendsandfoes:wildfire_crown":["Coroa do Incêndio","",[["Vestindo","pegou fogo, tem 8 segundos de Resistência ao Fogo. Fora do fogo, recarrega na hora."]]],
"archers:archer_armor":["Arqueiro","Arqueiro",[]],"archers:ranger_armor":["Ranger","Arqueiro",[]],"archers:netherite_ranger_armor":["Ranger de netherite","Arqueiro",[]],
"paladins:paladin_armor":["Paladino","Paladino",[]],"paladins:crusader_armor":["Cruzado","Paladino",[]],"paladins:netherite_crusader_armor":["Cruzado de netherite","Paladino",[]],
"paladins:priest_robe":["Sacerdote","Sacerdote",[]],"paladins:prior_robe":["Prior","Sacerdote",[]],"paladins:netherite_prior_robe":["Prior de netherite","Sacerdote",[]],
"rogues:rogue_armor":["Ladrão","Ladino",[]],"rogues:assassin_armor":["Assassino","Ladino",[]],"rogues:netherite_assassin_armor":["Assassino de netherite","Ladino",[]],
"rogues:warrior_armor":["Guerreiro","Guerreiro",[]],"rogues:berserker_armor":["Berserker","Guerreiro",[]],"rogues:netherite_berserker_armor":["Berserker de netherite","Guerreiro",[]],
"wizards:wizard_robe":["Mago","Mago",[]],"wizards:arcane_robe":["Arcano","Mago",[]],"wizards:fire_robe":["Fogo","Mago",[]],"wizards:frost_robe":["Gelo","Mago",[]],
"wizards:netherite_arcane_robe":["Arcano de netherite","Mago",[]],"wizards:netherite_fire_robe":["Fogo de netherite","Mago",[]],"wizards:netherite_frost_robe":["Gelo de netherite","Mago",[]]
};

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
