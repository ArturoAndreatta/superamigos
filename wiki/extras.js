/* O que faltava nas páginas de item: pra que serve cada item do Minecraft normal e dos grupos sem texto, trocas de vendedor que
   o jogo monta por código (fora da tabela de villager) e a origem de item sem receita. Carrega antes do wiki.js.
   Item próprio novo: a descrição boa mora no data.json; o passo a passo vai no FAZ_X. Conferir depois com tools/wiki_vazias.py. */

/* Vendedor feito por mod: mesmo formato da lista de villager [quem, nível, [[paga, quanto]], [leva, quantos], estoque].
   Números de Mercado.java (mod-abismo) e Banca.java (mod-navios): mudou lá, muda aqui. */
const MA="Mercador do Abismo",CO="Contrabandista de Porto Caveira",TA="Taverneiro de Porto Caveira";
const RESS=(n,i,q,e)=>[MA,0,n>64?[["zz_abismo:ressonita",64],["zz_abismo:ressonita",n-64]]:[["zz_abismo:ressonita",n]],[i,q],e];
const DOB=(n,i,q,e)=>[CO,0,[["navios:dobrao",n]],[i,q],e],TRAZ=(i,q,n,e)=>[CO,0,[[i,q]],["navios:dobrao",n],e],ESM=(n,i,q,e)=>[TA,0,[["minecraft:emerald",n]],[i,q],e];
const TROCAS_X=[
RESS(20,"minecraft:echo_shard",2,4),RESS(20,"minecraft:ender_pearl",8,3),RESS(28,"minecraft:experience_bottle",16,4),RESS(28,"minecraft:golden_apple",2,3),RESS(24,"minecraft:sculk_catalyst",1,2),
RESS(32,"minecraft:breeze_rod",4,2),RESS(40,"minecraft:shulker_shell",2,2),RESS(48,"minecraft:music_disc_5",1,1),RESS(96,"zz_abismo:placa",1,2),RESS(128,"minecraft:enchanted_golden_apple",1,1),
RESS(128,"zz_abismo:semente_geada",1,1),RESS(128,"zz_abismo:semente_brasa",1,1),RESS(128,"zz_abismo:semente_breu",1,1),RESS(128,"zz_abismo:ovo_grimpo",1,1),
DOB(2,"navios:bala_de_canhao",16,6),DOB(2,"minecraft:gunpowder",16,6),DOB(6,"navios:carta_de_corso",1,2),DOB(12,"navios:isca_do_kraken",1,1),DOB(4,"minecraft:golden_apple",1,4),
DOB(10,"navios:disco_do_porto",1,2),DOB(20,"minecraft:heart_of_the_sea",1,1),DOB(3,"minecraft:name_tag",1,3),
TRAZ("navios:dente_de_megalodonte",1,2,8),TRAZ("navios:escama_de_sereia",2,1,8),TRAZ("minecraft:nautilus_shell",4,1,4),TRAZ("navios:caveira_do_capitao",1,6,2),TRAZ("navios:olho_do_kraken",1,8,1),TRAZ("minecraft:emerald",16,1,8),
ESM(2,"boteco:chope",1,8),ESM(4,"boteco:vinho",1,8),ESM(5,"boteco:hidromel",1,8),ESM(6,"boteco:uisque",1,8),ESM(9,"boteco:netheria",1,8),ESM(3,"minecraft:cooked_cod",6,8),ESM(4,"minecraft:rabbit_stew",1,6),ESM(12,"navios:rodada",1,2)
];
/* Frase embaixo da tabela, por vendedor: [regra, mecânica que explica] */
const NOTA_X={[MA]:["Aparece de vez em quando no mundo aberto do Abismo. O que ele traz é sorteado a cada visita, menos o Ovo de Grimpo, que vem sempre.","chefes-35"],
[CO]:["Fica numa gruta no lado oeste da ilha. O estoque é dividido por todo mundo e volta a cada dia do jogo.","pesca-23"],[TA]:["O estoque é dividido por todo mundo e volta a cada dia do jogo.","pesca-23"]};

/* Passo a passo e regras do item, na seção "O que faz" */
const semente=(nome,visual)=>[["É só visual",`cobre a armadura com ${visual}. Não muda proteção, bônus nem encantamento.`],
 ["Como usar","vista a armadura, segure a semente e clique com o botão direito. A tela mostra em você; marque as peças e clique em Plantar a semente."],
 ["Quanto rende","até 4 peças, todas de uma vez. Marcou só uma, gastou a semente inteira."],
 ["Onde serve","qualquer armadura que tenha durabilidade. Elytra não serve."],
 ["Pra tirar","é de graça na mesma tela, mas a semente não volta."],
 ["Sorteio",`o Mercador traz uma semente só por visita, entre Geada, Brasa e Breu.`]];
/* Todo machado de luta, o comum e o duplo */
const FAZ_MACHADO=[["Quebra o set","cada golpe racha 2% da armadura do alvo por 5 segundos, até 10%, e gasta 3% do set de outro jogador. Com a árvore e o livro do Guerreiro vai mais longe."]];
const fazMachado=id=>/[:_]axe(_\w+)?$/.test(id)&&!/skull/.test(id)?FAZ_MACHADO:[];
const FAZ_X={
"ferramentas:frasqueira":[["Abra as habilidades","no K, aba Armas e Ferramentas, Alquimista. Você sobe fazendo poção: ponha o ingrediente no suporte com a mão, porque de funil não conta."],["Use com uma poção","a Frasqueira numa mão e a poção na outra. V usa a Rodada, que dá o efeito pro grupo, ou a Bomba, que arremessa. Shift + V usa o Reengarrafar, que precisa de frasco vazio, ou o Antídoto. Ela não gasta."]],
"ferramentas:martelo_de_reparador":[["Abra as habilidades","no K, aba Armas e Ferramentas, Reparador. No começo você escolhe Martelada ou Mutirão, e mais em cima Desmanche ou Reconstruir. Você sobe consertando na bigorna."],["Use com o martelo na mão","V usa a primeira e Shift + V a segunda. Pra consertar armadura, fique 10 segundos sem bater nem apanhar e leve material e alguns níveis de XP. Pro Desmanche, jogue a sucata no chão. Pro Reconstruir, leve blocos iguais aos que explodiram."]],
"varas:vara_de_magma":[["Na lava do Nether","jogue a boia na lava e espere a mordida. Só vêm os três peixes de lá, quartzo, creme de magma e vara de blaze. Fora do Nether a lava não funciona."],
 ["Na água","pesca o mesmo que a vara comum, com o peixe já assado. Baiacu e peixe tropical vêm crus."],
 ["Encantar","aceita Lure, Luck of the Sea, Unbreaking e Mending, e a reforja. Com Lure II ou III o peixe da lava também escapa às vezes."],
 ["Consertar","com linha na bigorna. São 128 usos, e ela não queima se cair na lava."]],
"varas:vara_de_tres_linhas":[["As três boias","saem juntas, e cada uma tem a própria mordida. A do meio traz peixe, tesouro e XP. As dos lados só trazem peixe."],
 ["Puxar","o peixe das boias dos lados fica preso, com a água respingando, até você puxar. A puxada traz tudo e gasta 1 uso."],
 ["Quanto rende","cerca do dobro de peixes da vara comum em 1 hora com Lure III. Tesouro e XP ficam iguais."],
 ["Quando só a do meio funciona","depois de 1 hora pescando no mesmo lugar, ou em /afk. Ande mais de 3 blocos e lance de novo."],
 ["Encantar","aceita Lure, Luck of the Sea, Unbreaking e Mending, e a reforja. Com Lure II ou III o peixe dos lados também escapa às vezes."],
 ["Consertar","com linha na bigorna. São 192 usos."]],
"zz_abismo:ressonita":[["Armadura viva","vista a armadura, segure a Ressonita e clique com o botão direito. A tela mostra o estilo em você antes de pagar. É só visual, não dá bônus."],
 ["Quanto custa","capacete 20, peitoral 32, calça 28 e bota 16. O corpo todo dá 96. Trocar de estilo paga de novo."],["Pra tirar","é de graça, mas a Ressonita não volta."]],
"zz_abismo:semente_geada":semente("Geada","cristais azuis de gelo"),
"zz_abismo:semente_brasa":semente("Brasa","veias de fogo, que acendem por uns 3 segundos quando você leva dano"),
"zz_abismo:semente_breu":semente("Breu","uma ossada escura")
};
/* Foto na página: o mesmo retrato da tela da armadura viva (mod-abismo/arte/viva_tela.py) */
const ESTILOS_X=[["cristal","Cristal"],["veias","Veias"],["ossada","Ossada"],["jardim","Jardim"],["eco","Eco"],["geada","Geada"],["brasa","Brasa"],["breu","Breu"]];
const FOTOS_X={"zz_abismo:semente_geada":["geada"],"zz_abismo:semente_brasa":["brasa"],"zz_abismo:semente_breu":["breu"],"zz_abismo:ressonita":["cristal","veias","ossada","jardim","eco"]};

/* De onde vem o que não tem receita, saque nem vendedor na lista */
const FALTA_MOD=m=>`Não dá pra conseguir aqui: a receita usa material do ${m}, que não está no pack.`;
const FONTE_X={
"varas:sardinha_brasa":"Pesque na lava do Nether com a Vara de Magma: 6 em cada 10 peixes. A /loja também vende, quando tem na prateleira.",
"varas:linguado_basalto":"Pesque na lava do Nether com a Vara de Magma: 3 em cada 10 peixes. A /loja também vende, quando tem na prateleira.",
"varas:enguia_magma":"Pesque na lava do Nether com a Vara de Magma: 1 em cada 10 peixes. A /loja também vende, quando tem na prateleira.",
"archers:crystal_longbow":FALTA_MOD("BetterEnd"),"archers:crystal_shortbow":FALTA_MOD("BetterEnd"),"wizards:staff_crystal_arcane":FALTA_MOD("BetterEnd"),"wizards:staff_smaragdant_frost":FALTA_MOD("BetterEnd"),"wizards:staff_ruby_fire":FALTA_MOD("BetterNether"),
"navios:navio_pirata":"Roube o navio dos piratas em Porto Caveira e guarde ele com o machado.",
"minecraft:cinnabar":"Faixas de pedra vermelha nas Sulfur Caves, no subsolo. Quebre com picareta.",
"minecraft:chorus_plant":"É o caule da árvore do coro, nas ilhas de fora do End. Quebrado, dá fruta do coro, e não o bloco.",
"spell_engine:spell_book":"Nenhuma receita, baú ou bicho dá este livro. Use o livro da sua classe.",
"waystones:crumbling_attuned_shard":"Nenhuma receita, baú ou vendedor do pack dá este fragmento. Use o Fragmento Sintonizado, que faz o mesmo e não se desfaz."
};

/* Pra que serve, em uma frase. Item com texto no data.json não passa por aqui. */
const DESC_X={};
const poe=(t,s)=>{for(const l of s.trim().split("\n")){const k=l.indexOf("=");DESC_X[t+":"+l.slice(0,k)]=l.slice(k+1)}};
poe("zz_enxame",`ferrao_real=Adaga da Rainha do Enxame. Cada golpe deixa uma dose de veneno no alvo, e a quinta estoura e tira 6 a mais. Conserta com favo de mel na bigorna.
ovo_vespa=Ponha no chão e nasce uma vespa sua, pronta pra montar e voar. Uma em cada dez é Ancestral.`);
poe("zz_jarl",`porrete=Martelo de duas mãos do Jarl. Levanta pilares de gelo que rasgam o chão, e dá pra bater neles, comer ou subir em cima.
coracao=No inventário, congela a água embaixo de você, da montaria e do barco. Botão direito liga e desliga.`);
poe("varas",`vara_de_magma=Vara que pesca na lava do Nether. Na água, tira o peixe já assado.
vara_de_tres_linhas=Vara com três boias, que traz até três peixes por puxada.
sardinha_brasa=Peixe da lava do Nether, que já vem assado. Enche 2 coxinhas e meia. É o mais comum dos três.
linguado_basalto=Peixe da lava do Nether, que já vem assado. Enche 3 coxinhas.
enguia_magma=Peixe da lava do Nether, que já vem assado. Enche 4 coxinhas. É a mais rara dos três.`);
poe("zz_abismo",`tronco=Tronco das árvores gigantes do Abismo. Bloco de construção.
tabua=Tábua feita do tronco do Abismo. Bloco de construção.
cristal_ciano=Cristal azul que ilumina, dos grupos de cristais do Abismo. Bloco de enfeite.
fruto=Fruto que brilha nas árvores do Abismo. É bloco de luz pra enfeitar, não é comida.`);
poe("minecraft",`filled_map=Mapa desenhado. Copie e amplie na bancada de cartografia.
sculk_catalyst=Quando um bicho morre perto, espalha sculk no chão com o XP dele.
dirt_path=Caminho de terra, um pouco mais baixo que o bloco normal. Sai usando a pá na grama.
wheat_seeds=Plante em terra arada pra colher trigo. Galinha segue e cruza com elas.
beetroot_seeds=Plante em terra arada pra colher beterraba. Galinha também aceita.
torchflower_seeds=Plante em terra arada pra nascer uma plantocha. Quem acha é o sniffer.
pitcher_pod=Plante em terra arada pra nascer uma planta-jarro. Quem acha é o sniffer.
activator_rail=Com redstone, derruba quem está no carrinho e acende carrinho com TNT.
powered_rail=Com redstone, acelera o carrinho. Sem redstone, freia.
detector_rail=Manda sinal de redstone quando um carrinho passa em cima.
rail=Trilho comum pra carrinho, o único que faz curva.
minecart=Anda nos trilhos e leva você ou um bicho.
carrot_on_a_stick=Guia o porco com sela pra onde você olha.
warped_fungus_on_a_stick=Guia o strider com sela, por cima da lava.
chorus_flower=Plante na pedra do End pra crescer uma árvore do coro.
chorus_plant=Caule da árvore do coro. Quebre pra pegar a fruta.
popped_chorus_fruit=Fruta do coro assada. Vira bloco de purpur e vara do End.
closed_eyeblossom=Flor do Pale Garden. Abre sozinha à noite.
open_eyeblossom=Flor do Pale Garden, aberta e brilhando. Fecha de dia.
creaking_heart=Coração da árvore pálida. À noite, entre troncos de carvalho pálido, cria um creaking.
dried_kelp_block=Combustível que assa 20 itens na fornalha.
coal_block=Combustível que assa 80 itens na fornalha.
enchanted_book=Guarda um encantamento. Junte com a peça na bigorna pra passar pra ela.
fermented_spider_eye=Ingrediente que inverte poção: velocidade vira lentidão, cura vira dano.
firework_star=Dá a cor e a forma da explosão do fogo de artifício.
firework_rocket=Empurra quem voa de elytra. Também solta no céu ou atira com crossbow.
flower_pot=Vaso pequeno pra pôr uma flor, muda ou cogumelo.
decorated_pot=Vaso de enfeite que guarda um pack de um item só.
glow_item_frame=Mostra um item na parede, brilhando no escuro.
item_frame=Mostra um item na parede.
painting=Quadro pra parede. O desenho é sorteado conforme o espaço.
armor_stand=Boneco que veste e mostra uma armadura.
small_amethyst_bud=Broto de ametista crescendo. Quebrado antes da hora não dá nada, só com Silk Touch.
medium_amethyst_bud=Broto de ametista crescendo. Quebrado antes da hora não dá nada, só com Silk Touch.
large_amethyst_bud=Broto de ametista quase pronto. Espere virar cristal pra render fragmento.
budding_amethyst=Bloco onde os cristais de ametista crescem. Deixe no lugar: quebrado, some.
mace=Arma que bate mais forte quanto mais alto você cair antes do golpe.
trident=Arma de bater e de arremessar. Quem deixa é o afogado.
name_tag=Dê um nome na bigorna e use num bicho: ele não some mais.
shears=Tosa ovelha, corta folha e planta e colhe favo da colmeia.
brush=Escove areia e cascalho suspeitos pra achar o que está enterrado.
bucket=Carrega água, lava, leite, neve fofa e peixe.
flint_and_steel=Acende fogo, portal do Nether, TNT e fogueira.
clock=Mostra a hora do dia.
recovery_compass=Aponta pro lugar da sua última morte, na mesma dimensão.
writable_book=Livro pra escrever. Assinado, não muda mais.
written_book=Livro assinado. Dá pra ler e pôr no atril.
lectern=Segura um livro aberto pra todo mundo ler. Também é a bancada do bibliotecário.
cartography_table=Copia, amplia e tranca mapa. Também é a bancada do cartógrafo.
fletching_table=É a bancada do flecheiro. Sozinha, não faz nada.
smithing_table=Melhora peça de diamante pra netherite e põe enfeite em armadura. Também é a bancada do ferramenteiro.
loom=Desenha estandarte gastando menos corante. Também é a bancada do pastor.
grindstone=Conserta juntando duas peças iguais e tira encantamento, devolvendo parte do XP. Também é a bancada do ferreiro de armas.
composter=Transforma planta e semente em farinha de osso. Também é a bancada do agricultor.
barrel=Guarda o mesmo que um baú e abre mesmo com bloco em cima. Também é a bancada do pescador.
cauldron=Guarda água, lava ou neve fofa, e lava a tinta do couro. Também é a bancada do coureiro.
brewing_stand=Faz poção, usando pó de blaze de combustível. Também é a bancada do clérigo.
crafter=Com redstone, monta sozinho a receita que estiver dentro.
shulker_box=Caixa com 27 espaços, que leva tudo dentro quando você quebra.
shulker_shell=Duas com um baú viram uma caixa de shulker.
beacon=Em cima de uma pirâmide de metal ou gema, dá bônus pra quem estiver perto.
conduit=Dentro de uma armação de prismarinho na água, dá respiração, visão e mineração rápida.
end_crystal=Nas 4 pontas do portal de saída do End, chama o dragão de novo. Explode com qualquer golpe.
respawn_anchor=Marca onde você renasce no Nether, carregada com glowstone. Fora do Nether, explode.
lodestone=Clique com uma bússola: ela passa a apontar pra cá.
heavy_core=Com uma vara de breeze, vira a mace.
breeze_rod=Vira carga de vento e, com o núcleo pesado, a mace.
wind_charge=Jogue no chão pra ser lançado pra cima, ou num bicho pra empurrar.
trial_key=Abre o cofre das Trial Chambers, uma vez por pessoa em cada cofre.
ominous_trial_key=Abre o cofre sombrio das Trial Chambers, com prêmio melhor.
ominous_bottle=Beba pra ganhar Mau Presságio: chama invasão na vila e deixa a Trial Chamber mais difícil.
trial_spawner=Spawner das Trial Chambers. Vencida a leva, solta prêmio e descansa 30 minutos.
vault=Cofre das Trial Chambers. Abre com a Trial Key, uma vez por pessoa.
spawner=Cria o bicho dele sem parar enquanto tem alguém perto.
suspicious_gravel=Cascalho com item escondido. Escove com o pincel.
suspicious_sand=Areia com item escondido. Escove com o pincel.
disc_fragment_5=Nove fragmentos viram o disco 5.
nautilus_shell=Oito com um Coração do Mar viram o conduto.
rabbit_foot=Ingrediente da poção de salto.
glistering_melon_slice=Ingrediente da poção de cura. Não dá pra comer.
pufferfish=Ingrediente da poção de respiração aquática. Comido, envenena.
glowstone_dust=Deixa poção mais forte. Quatro viram um bloco de glowstone.
redstone_torch=Dá sinal de redstone, e apaga quando o bloco dela recebe sinal.
redstone_block=Dá sinal de redstone o tempo todo.
redstone_lamp=Acende quando recebe sinal de redstone.
repeater=Repete o sinal de redstone e atrasa ele de 1 a 4 passos.
comparator=Compara ou subtrai sinal de redstone, e mede quanto tem num baú.
observer=Manda um pulso de redstone quando o bloco na frente muda.
piston=Empurra até 12 blocos quando recebe redstone.
sticky_piston=Empurra e puxa de volta quando recebe redstone.
slime_block=Quica quem cai e gruda nos blocos vizinhos quando o pistão empurra.
honey_block=Gruda bloco e segura quem pisa: menos queda e pulo baixo.
dispenser=Atira ou usa o item que tem dentro quando recebe redstone.
lever=Liga e desliga sinal de redstone.
target=Dá sinal de redstone quando leva um tiro: mais forte quanto mais perto do centro.
daylight_detector=Dá sinal de redstone conforme a luz do sol. Clique pra inverter.
sculk_sensor=Sente passo e barulho e vira sinal de redstone.
calibrated_sculk_sensor=Sensor de sculk que você ajusta pra ouvir um tipo só de barulho.
sculk_shrieker=Grita quando alguém faz barulho. O natural, depois de alguns gritos, chama o Warden.
lightning_rod=Atrai o raio pra ele e protege o que está em volta.
bee_nest=Casa das abelhas. Cheia, dá favo com tesoura ou mel com garrafa. Ponha fogueira embaixo pra elas não atacarem.
beehive=Casa das abelhas feita por você. Cheia, dá favo com tesoura ou mel com garrafa.
turtle_egg=Choca à noite na areia. Zumbi pisa em cima: cerque.
sniffer_egg=Ponha no chão e espere: nasce um sniffer. Em cima de musgo é mais rápido.
frogspawn=Ovos de sapo na água. Viram girinos.
dried_ghast=Ponha na água e espere: vira um filhote de ghast, que cresce e voa com você.
wolf_armor=Armadura pro seu lobo. Conserta com escama de tatu.
armadillo_scute=Faz a armadura do lobo. O tatu solta de tempos em tempos.
golden_dandelion=Use num filhote pra ele parar de crescer. Usou de novo, volta a crescer.
turtle_scute=Cinco viram o capacete de tartaruga.
wither_rose=Flor que dá Decomposição em quem encosta.
lily_pad=Folha que fica na água, pra andar por cima.
big_dripleaf=Folha que aguenta você por pouco tempo e depois tomba.
small_dripleaf=Farinha de osso faz ela virar a planta grande.
pointed_dripstone=Espinho de caverna: machuca quem cai em cima e enche caldeirão gota a gota.
dripstone_block=Pedra de caverna onde nasce o espeleotema.
sulfur_spike=Espinho das Sulfur Caves. O vendedor ambulante também pode trazer.
sulfur=Pedra amarela das Sulfur Caves, pra construir.
potent_sulfur=Fica no fundo das poças das Sulfur Caves: solta gás e faz a água jorrar.
cinnabar=Pedra vermelha das Sulfur Caves, pra construir.
sulfur_cube_bucket=Leva o cubo de enxofre pra outro lugar.
magma_block=Queima quem pisa sem agachar e puxa pra baixo na água.
scaffolding=Andaime: suba com pulo, desça agachando. Quebrou embaixo, cai tudo.
ladder=Escada de parede. Segure Shift pra parar nela.
iron_bars=Grade de ferro.
glass_pane=Vidro fino.
sea_lantern=Bloco de luz que funciona debaixo da água.
glowstone=Bloco de luz do Nether.
shroomlight=Bloco de luz das florestas do Nether.
jack_o_lantern=Abóbora acesa, que ilumina até debaixo da água.
soul_torch=Tocha de fogo azul. Ilumina menos e espanta piglin.
soul_lantern=Lampião de fogo azul. Ilumina menos e espanta piglin.
soul_campfire=Fogueira azul: assa comida, queima mais e espanta piglin.
candle=Vela pra enfeitar. Cabem 4 no mesmo bloco, e uma no bolo.
sea_pickle=Ilumina debaixo da água. Cabem 4 no mesmo bloco.
firefly_bush=Arbusto que solta vaga-lumes à noite.
ancient_debris=Minério do Nether. Derreta pra tirar fragmento de netherite.
raw_iron=Derreta pra virar lingote de ferro.
raw_gold=Derreta pra virar lingote de ouro.
raw_iron_block=Nove de ferro bruto num bloco só, pra guardar.
raw_gold_block=Nove de ouro bruto num bloco só, pra guardar.
iron_block=Nove lingotes num bloco só. Serve pra base do beacon.
gold_block=Nove lingotes num bloco só. Serve pra base do beacon.
diamond_block=Nove diamantes num bloco só. Serve pra base do beacon.
emerald_block=Nove esmeraldas num bloco só. Serve pra base do beacon.
netherite_block=Nove lingotes num bloco só. Não queima na lava e serve pra base do beacon.
clay_ball=Quatro viram um bloco de argila. Assada, vira tijolo.
clay=Bloco de argila. Assado, vira terracota.
gravel=Cai com o peso. Quebrado, às vezes dá sílex.
mud=Sai jogando garrafa de água na terra. Com trigo, vira barro compactado.
farmland=Terra pronta pra plantar. Fica úmida com água a até 4 blocos, e pular em cima estraga.
coarse_dirt=Terra em que não cresce grama.
rooted_dirt=Terra com raiz, debaixo das azaleias.
podzol=Chão de floresta em que cogumelo cresce mesmo no claro.
mycelium=Chão da ilha de cogumelos. Cogumelo cresce nele mesmo no claro.
wet_sponge=Esponja cheia. Seque na fornalha pra usar de novo.
snow=Camada fina de neve. Empilha até 8.
honeycomb_block=Bloco de enfeite feito de favo.
nether_wart_block=Copa das árvores vermelhas do Nether.
warped_wart_block=Copa das árvores azuis do Nether.
crimson_nylium=Chão da floresta vermelha do Nether. Farinha de osso faz nascer planta.
warped_nylium=Chão da floresta azul do Nether. Farinha de osso faz nascer planta.
sculk_vein=Camada fina de sculk que gruda em qualquer lado do bloco.
sugar_cane=Plante do lado da água. Vira papel e açúcar.
seagrass=Planta do mar. Tartaruga cruza com ela.
twisting_vines=Trepadeira do Nether que cresce pra cima. Dá pra escalar.
weeping_vines=Trepadeira do Nether que cresce pra baixo. Dá pra escalar.
melon=Quebrada, dá fatias pra comer. A /loja compra o bloco e a fatia.
sweet_berries=Fruta que também se planta.
cookie=Comida rápida: enche pouco e rende 8 por receita.
beetroot_soup=Sopa pra matar a fome. Devolve a tigela.
mushroom_stew=Ensopado pra matar a fome. Devolve a tigela.
rabbit_stew=Uma das comidas do jogo normal que mais enchem. Devolve a tigela.
suspicious_stew=Ensopado com um efeito que depende da flor usada.
poisonous_potato=Batata estragada: pode envenenar.
enchanted_golden_apple=A comida mais forte do jogo: muita Absorção, Regeneração, Resistência e Resistência ao Fogo.
tipped_arrow=Flecha que passa um efeito de poção pra quem acerta.
spectral_arrow=Flecha que faz o alvo brilhar através da parede.
resin_clump=Resina do creaking. Assada, vira tijolo.
resin_brick=Quatro viram um bloco de tijolos de resina.
resin_block=Bloco laranja de enfeite, feito de resina.
damaged_anvil=Bigorna quase quebrando. Funciona igual à nova.
chipped_anvil=Bigorna com uso. Funciona igual à nova.
end_portal_frame=Moldura do portal do End. Só a da Stronghold única do mundo aceita Olho do Ender, e só depois que ela for conquistada.
bedrock=O fundo do mundo. Não quebra.
reinforced_deepslate=Moldura da Ancient City. Quebrada, não dá nada.
leaf_litter=Folhas secas pra espalhar no chão.
spore_blossom=Flor de teto que solta pólen no ar.
mangrove_roots=Raiz de mangue, vazada: a água passa por ela.
muddy_mangrove_roots=Raiz de mangue com barro, pra construir.`);
/* Grupos inteiros, pelo final do nome. O primeiro que casar vale. */
const GRUPOS_X=[
[/^fishofthieves:(copper_frame|iron_frame|golden_frame|gilded)_\w+_fish_plaque$/,"Troféu de parede: segure um balde com peixe e clique nela pra expor ele."],
[/^fishofthieves:\w+_fish_plaque$/,"Troféu de parede: segure um balde com peixe e clique nela pra expor ele."],
[/_smithing_template$/,"Molde usado na bancada de ferraria."],
[/_banner_pattern$/,"Molde de desenho pra estandarte. Use no tear, e ele não gasta."],
[/_map$/,"Mapa que leva até o lugar do nome. O desenho nele marca onde é."],
[/^minecraft:music_disc_/,"Toca na jukebox."],
[/_pottery_sherd$/,"Caco com desenho. Quatro, em cruz na bancada, viram um vaso decorado."],
[/_spawn_egg$/,"Faz nascer o bicho. Só no modo criativo."],
[/^minecraft:(axolotl|cod|salmon|tropical_fish|pufferfish|tadpole)_bucket$/,"Leva o bicho vivo com a água e solta onde você quiser."],
[/^minecraft:\w+_pickaxe$/,"Picareta: quebra pedra e minério. A árvore de habilidades dela fica no K, aba Armas e Ferramentas."],
[/^minecraft:\w+_shovel$/,"Pá: cava terra, areia e neve, e faz caminho na grama. A árvore de habilidades dela fica no K, aba Armas e Ferramentas."],
[/^minecraft:\w+_hoe$/,"Enxada: ara a terra pra plantar e colhe folha e sculk mais rápido. A árvore de habilidades dela fica no K, aba Armas e Ferramentas."],
[/^minecraft:\w+_sword$/,"Espada: arma de combate de perto."],[/^minecraft:\w+_spear$/,"Lança: alcança mais longe que a espada. Segure o botão direito pra investir."],
[/copper_bars$/,"Grade de cobre."],[/copper_chain$/,"Corrente de cobre pra pendurar e enfeitar."],[/copper_lantern$/,"Lampião de cobre, pra iluminar."],[/^minecraft:copper_torch$/,"Tocha de chama verde, pra iluminar."],
[/copper_bulb$/,"Luz que liga e desliga a cada pulso de redstone. Quanto mais oxidada, mais fraca."],[/copper_golem_statue$/,"Golem de cobre que oxidou e virou estátua. Clique pra trocar a pose."],
[/^minecraft:raw_copper$/,"Derreta pra virar lingote de cobre."],[/^minecraft:raw_copper_block$/,"Nove de cobre bruto num bloco só, pra guardar."],[/^minecraft:powder_snow_bucket$/,"Põe neve fofa no chão: quem não tem bota de couro afunda e congela."],
[/_cushion$/,"Almofada pra pôr no chão e sentar."],
[/_candle$/,"Vela pra enfeitar. Cabem 4 no mesmo bloco, e uma no bolo."],
[/lightning_rod$/,"Atrai o raio pra ele e protege o que está em volta."],
[/_shelf$/,"Prateleira de parede: mostra até 3 itens."],
[/_banner$/,"Estandarte pra enfeitar. Desenhe nele no tear."],
[/_bed$/,"Cama: passa a noite e marca onde você renasce. No Nether e no End, explode."],
[/_carpet$/,"Tapete fino pra pôr no chão."],
[/_stained_glass_pane$/,"Vidro colorido fino."],[/_stained_glass$/,"Vidro colorido."],
[/_concrete_powder$/,"Cai como areia. Encostou na água, vira concreto."],
[/_glazed_terracotta$/,"Bloco com desenho, que gira conforme o lado em que você põe."],
[/(_shulker_box)$/,"Caixa com 27 espaços, que leva tudo dentro quando você quebra."],
[/_bundle$|^minecraft:bundle$/,"Bolsa que junta itens diferentes num espaço só, até um pack no total."],
[/_dye$/,"Corante: pinta lã, vidro, couro, ovelha e placa."],
[/_harness$/,"Arreio pra montar no ghast feliz."],
[/^minecraft:dead_.*coral/,"Coral sem vida, pra enfeitar. O vivo morre fora da água."],
[/coral(_block|_fan)?$/,"Coral pra enfeitar. Fora da água, morre."],
[/_froglight$/,"Bloco de luz que sai quando o sapo come um cubo de magma pequeno. A cor depende do sapo."],
[/_sapling$|_propagule$/,"Muda: plante na terra pra nascer a árvore."],
[/_leaves$/,"Folha de árvore. Longe do tronco, some sozinha."],
[/_boat$|_raft$/,"Barco pra atravessar a água. Leva dois, ou você e um bicho."],[/_chest_(boat|raft)$/,"Barco com baú: leva você e tem 27 espaços."],
[/_minecart$/,"Carrinho com função, pra andar nos trilhos."],
[/_horse_armor$/,"Armadura pro cavalo."],[/_nautilus_armor$/,"Armadura pro nautilus."],
[/_ore$/,"Minério. Quebre com a picareta certa pra tirar o que tem dentro."],
[/weighted_pressure_plate$/,"Dá sinal de redstone conforme quantos estão em cima, item também conta."],
[/_pressure_plate$/,"Dá sinal de redstone enquanto tem alguém em cima."],[/_button$/,"Dá um pulso curto de redstone."],
[/iron_(trap)?door$/,"Só abre com redstone."],[/_trapdoor$/,"Alçapão: abre com clique ou redstone."],[/_door$/,"Porta: abre com clique ou redstone."],
[/_fence_gate$/,"Portão de cerca: abre com clique ou redstone."],[/_fence$/,"Cerca: bicho não pula por cima."],
[/_hanging_sign$/,"Placa de pendurar, pra escrever."],[/_sign$/,"Placa pra escrever."],
[/_(head|skull)$/,"Cabeça pra enfeitar ou vestir."],
[/_stairs$/,"Escada de construção. Também serve de degrau e de telhado."],[/_slab$/,"Laje: meio bloco. Duas juntas viram um inteiro."],[/_wall$/,"Muro: bicho não pula por cima."],
[/_wool$/,"Lã: bloco macio que abafa passo do sculk. Vira cama e tapete."],
[/_(log|stem)$/,"Tronco. Vira 4 tábuas."],[/_(wood|hyphae)$/,"Tronco com casca nos seis lados. Vira 4 tábuas."],[/_planks$/,"Tábua: base de quase toda receita de madeira."],
[/_tulip$|:(poppy|dandelion|allium|azure_bluet|blue_orchid|oxeye_daisy|cornflower|lily_of_the_valley|torchflower|cactus_flower|pink_petals|wildflowers)$/,"Flor pra enfeitar. As abelhas gostam."],
[/:(peony|lilac|rose_bush|sunflower|pitcher_plant)$/,"Flor alta pra enfeitar. As abelhas gostam."],
[/:(fern|large_fern|short_grass|tall_grass|short_dry_grass|tall_dry_grass|bush|red_shrub|dead_bush|nether_sprouts|warped_roots|crimson_roots|pale_hanging_moss|hanging_roots)$/,"Planta de enfeite. Pra levar inteira, corte com tesoura."],
[/^minecraft:(waxed_)?(exposed_|weathered_|oxidized_)?(copper|cut_copper|copper_block|chiseled_copper|copper_grate)$|_concrete$|terracotta|chiseled_|polished_|cracked_|cut_|smooth_|_bricks$|_tiles$|_pillar$|prismarine|_mushroom_block$|mushroom_stem$|:(diorite|granite|andesite|tuff|basalt|bamboo_block|bamboo_mosaic|stripped_\w+|packed_mud|pale_moss_block|moss_carpet|pale_moss_carpet)$/,"Bloco de construção e enfeite."]
];
const descX=id=>DESC_X[id]||(GRUPOS_X.find(g=>g[0].test(id))||[])[1];

/* Bioma feito por mod próprio: o que tem lá, em parágrafos */
const BIOMA_X={
"zz_abismo:planicie_muda":["Descampado aberto do Abismo. É onde o [[c:zz_abismo:colosso]] anda, com a [[zz_abismo:ressonita]] nas costas.","Cuidado com a matilha: um [[c:zz_abismo:farejador]] acha você e uiva pros outros."],
"zz_abismo:ilhas_suspensas":["Pedaços de terra no ar, longe da chegada do Abismo. É onde passa a [[c:zz_abismo:baleia]].","Venha com montaria que voa ou elytra. Se a sombra acesa aparecer no chão, saia dela: é o [[c:zz_abismo:saltao]] caindo."],
"zz_abismo:floresta_de_esporos":["Cogumelos gigantes no escuro. Eles acendem em cima de quem passa, e os esporos do chão também.","A luz mostra onde você está, mas também mostra o [[c:zz_abismo:fungado]]."],
"zz_abismo:fenda":["Rasgo fundo no chão do Abismo, com as [[c:zz_abismo:agarrada]] nas paredes.","A [[c:zz_abismo:tecela]] puxa você com um fio. O Grimpo corre bem nessas paredes."],
"zz_abismo:mar_branco":["Campo coberto de neblina branca, com arcos de osso. Dá pra andar dentro dela.","Olho na barbatana: a [[c:zz_abismo:barbatana]] salta em quem anda. E dê passagem pra [[c:zz_abismo:serpente]]."],
"zz_abismo:cidade_afundada":["Cidade antiga quebrada, longe da chegada do Abismo.","As estátuas andam quando ninguém olha. Ande olhando pra [[c:zz_abismo:sentinela]], ou perto de um [[c:zz_abismo:faroleiro]]."],
"zz_abismo:mata_dos_frutos":["Floresta de árvores gigantes com o [[zz_abismo:fruto]], que ilumina tudo.","Nem todo toco é toco: chegue agachado, porque o [[c:zz_abismo:toco]] se disfarça de um."],
"zz_abismo:campo_dos_ossos":["Chão cheio de ossadas gigantes. Também é caminho do [[c:zz_abismo:colosso]], que carrega [[zz_abismo:ressonita]] nas costas.","Os [[c:zz_abismo:farejador]] caçam em matilha por aqui."],
"zz_abismo:canion_dos_cristais":["O único lugar do Abismo em que vale procurar [[zz_abismo:ressonita]] no chão. Ela é rara: fica no pé de um grupo de cristais em cada cinquenta.","O [[c:zz_abismo:estilhaco]] atira de longe e, de perto, estoura depois de avisar."],
"zz_abismo:lago_negro":["Água escura com árvores mortas em pé e um ou outro fruto aceso.","Longe da beira é mais seguro: a [[c:zz_abismo:bocarra]] puxa você com a língua."],
"zz_abismo:santuario":["O centro do Abismo, onde mora o [[c:zz_abismo:warden]]. Siga a estrada por dentro das costelas até a cabeça acorrentada: a boca é a entrada da caverna.","Lá dentro não dá pra quebrar nem pôr bloco, só tocha, e elytra e montaria não funcionam. Passo a passo: [[m:chefes-30]]"]
};

/* Bicho do Minecraft normal, em uma ou duas frases */
const CRI_X={};
for(const l of `allay=Pega do chão itens iguais ao que você der na mão dele e traz pra você.
armadillo=Bicho manso que se enrola quando tem perigo. Solta escama, que faz a armadura do lobo.
axolotl=Mora nas cavernas exuberantes. Levado no balde, ajuda você a lutar debaixo d'água.
bat=Morcego de caverna. Não faz mal e não deixa nada.
bee=Poliniza planta e faz mel. Mexeu na colmeia sem fogueira embaixo, o enxame inteiro ataca.
blaze=Guarda da fortaleza do Nether. Voa e atira bolas de fogo. Deixa a vara de blaze, que faz poção e Olho do Ender.
bogged=Esqueleto do pântano que atira flecha envenenada.
breeze=Monstro das Trial Chambers. Pula sem parar, atira vento e desvia flecha. Deixa a vara de breeze.
camel=Leva duas pessoas e dá uma arrancada. Mora nas vilas do deserto.
cat=Domado com peixe cru, espanta creeper e phantom.
cave_spider=Aranha pequena e venenosa das minas abandonadas.
chicken=Bota ovo, dá pena e carne. Cai devagar e não leva dano de queda.
cod=Peixe comum do oceano. Dá pra comer ou levar no balde.
copper_golem=Golem que você monta com um bloco de cobre e uma abóbora. Tira item do baú de cobre e guarda nos baús comuns.
cow=Dá couro, carne e leite. O leite tira todos os efeitos de você.
creeper=Chega sem barulho e explode. Deixa pólvora. Tem medo de gato.
dolphin=Nade perto dele pra ir muito mais rápido. Dê peixe cru e ele guia você até um tesouro.
donkey=Parente do cavalo que carrega baú. Um pouco mais lento.
drowned=Zumbi que vive na água. Alguns jogam tridente, e só eles deixam essa arma.
elder_guardian=Chefe do monumento do oceano, são três em cada um. Dá fadiga de mineração em quem chega perto. Deixa esponja molhada.
enderman=Só ataca se você olhar nos olhos dele ou bater. Se teleporta e foge da água. Deixa a pérola do End.
endermite=Bichinho que às vezes sai quando você joga pérola do End.
evoker=Mago da mansão e das invasões. Chama vexes e presas do chão. Deixa o Totem da Imortalidade.
fox=Dorme de dia e rouba item do chão. Filhote criado por você confia em você.
frog=Come slime e cubo de magma pequenos. O cubo de magma vira um bloco de luz.
ghast=Voa no Nether e cospe bola de fogo. Rebata a bola nele. Deixa lágrima de ghast.
glow_squid=Lula que brilha no fundo escuro. Deixa a tinta brilhante.
goat=Cabra da montanha que dá cabeçada. Quando bate numa pedra, solta o chifre.
guardian=Guarda do monumento do oceano. Atira um raio que carrega e machuca de longe. Deixa prismarinho.
hoglin=Javali grande e bravo do Nether. Deixa carne de porco e couro. Tem medo do fungo distorcido.
horse=Suba até ele aceitar você, ponha a sela e saia correndo. Cada um tem velocidade, pulo e vida diferentes.
husk=Zumbi do deserto que não queima no sol. O golpe dele dá fome.
iron_golem=Protege a vila dos monstros. Dá pra montar com 4 blocos de ferro e uma abóbora.
llama=Carrega baú e anda em caravana: puxe uma e as outras seguem. Cospe em quem bate nela.
magma_cube=Slime de fogo do Nether. Divide em menores quando morre e deixa creme de magma.
mooshroom=Vaca da ilha de cogumelos. Use uma tigela nela pra ganhar ensopado.
mule=Filhote de cavalo com burro. Carrega baú e anda bem.
nautilus=Dome com baiacu e monte pra andar no mar. Quem está montado não gasta o ar.
ocelot=Gato selvagem da selva. Dê peixe devagar pra ele confiar em você.
panda=Come bambu na selva. Cada um tem um jeito: preguiçoso, brincalhão, bravo.
parched=Esqueleto do deserto que não queima no sol e atira flecha que enfraquece.
parrot=Papagaio da selva. Domado com semente, anda no seu ombro e imita os monstros perto.
phantom=Ataca do céu à noite quem está há três dias ou mais sem dormir. Deixa a membrana, que conserta elytra.
pig=Dá carne. Com sela e vara com cenoura, dá pra montar.
piglin=Troca ouro por itens no Nether. Use uma peça de ouro pra não ser atacado.
piglin_brute=Guarda do bastião, com machado de ouro. Ataca sempre, com ou sem ouro no corpo.
pillager=Saqueador com crossbow, dos postos e das invasões.
polar_bear=Urso do gelo. Deixa você em paz se não tiver filhote por perto.
pufferfish=Baiacu: incha e envenena quem chega perto.
rabbit=Coelho que come a cenoura da plantação. Deixa pele, carne e às vezes o pé, que faz poção.
ravager=Fera das invasões. Bate forte e destrói plantação. Deixa uma sela.
salmon=Peixe de rio e de oceano frio. Dá pra comer ou levar no balde.
sheep=Dá lã com a tesoura, e ela cresce de novo quando come grama. Dá pra tingir.
shulker=Mora na End City. O tiro dele faz você flutuar. Deixa o casco que faz a caixa de shulker.
silverfish=Sai de pedra infestada na Stronghold e nas montanhas, e chama os outros.
skeleton=Atira flecha de longe. Queima no sol. Deixa osso e flecha.
skeleton_horse=Aparece com raio, como armadilha com esqueletos montados. Vencidos eles, dá pra montar, até debaixo d'água.
slime=Pula no pântano e no fundo de alguns lugares. Divide em menores quando morre e deixa bola de slime.
sniffer=Bicho antigo que você choca do ovo. Fareja o chão e acha sementes que só ele encontra.
snow_golem=Você monta com 2 blocos de neve e uma abóbora. Joga bola de neve nos monstros e derrete no calor.
spider=Escala parede. De dia só ataca se você mexer com ela. Deixa linha e olho.
squid=Lula do mar. Deixa tinta e solta uma nuvem quando apanha.
stray=Esqueleto do gelo que atira flecha de lentidão.
strider=Anda em cima da lava. Monte com sela e guie com a vara com fungo distorcido.
sulfur_cube=Cubo das Sulfur Caves que engole o bloco que você der e muda o jeito de quicar conforme ele.
trader_llama=Lhama do vendedor ambulante. Defende ele cuspindo.
tropical_fish=Peixe colorido dos mares quentes, em milhares de combinações.
turtle=Volta pra praia onde nasceu pra pôr os ovos. O filhote que cresce solta a escama do capacete.
vex=Fantasminha com espada que o evoker chama. Atravessa parede e some depois de um tempo.
villager=Trabalha, compra e vende. A profissão depende da bancada perto dele.
vindicator=Saqueador com machado, da mansão e das invasões. Bate forte de perto. Deixa esmeralda.
wandering_trader=Vendedor que aparece de vez em quando perto de você com duas lhamas, com itens de outros lugares.
witch=Joga poções ruins em você e bebe as boas. Deixa ingrediente de poção.
wither_skeleton=Esqueleto da fortaleza do Nether. O golpe dá Decomposição. Raramente deixa a caveira que chama o Wither.
wolf=Domado com osso, luta do seu lado. Aceita armadura feita de escama de tatu.
zoglin=Hoglin que virou zumbi fora do Nether. Ataca quase tudo.
zombie=O monstro mais comum da noite. Queima no sol e quebra porta no difícil.
zombie_horse=Cavalo zumbi. Aparece à noite levando um zumbi com lança.
zombie_nautilus=Nautilus zumbi do mar, que às vezes leva um afogado montado.
zombie_villager=Villager que virou zumbi. Jogue poção de fraqueza e dê maçã dourada pra curar: ele vende mais barato depois.
zombified_piglin=Piglin zumbi do Nether. Só ataca se você bater em um, e aí vem o bando todo.`.split("\n")){const k=l.indexOf("=");CRI_X["minecraft:"+l.slice(0,k)]=l.slice(k+1)}
/* Bicho sem texto escrito: a frase sai dos dados do jogo (domar, criar, montar, o que deixa), então nunca diz o que ele não faz */
function abreBicho(id){
 const b=bicho(id),c=X.criaturas[id],e=l=>l.length>1?l.slice(0,-1).join(", ")+" e "+l[l.length-1]:l[0],mi=i=>nomeItem(i).toLowerCase();
 if(CRI_X[id])return CRI_X[id];
 if(id.startsWith("fishofthieves:")&&D.how[id])return D.how[id];
 const faz=[b.d&&"domar",b.c&&b.co&&`criar com ${mi(b.co[0])}`,b.m&&"montar"].filter(Boolean),cai=(c.dr||[]).map(d=>d[0]).filter(i=>!i.startsWith("#")).slice(0,3).map(mi),biomas=(c.b||[]).length;
 return[abaBicho(id)==="monstro"?"Monstro que ataca você":abaBicho(id)==="agua"?"Bicho que vive na água":"Animal"+(b.n?" que só ataca se você mexer com ele":""),biomas?` e nasce em ${biomas} ${biomas>1?"biomas":"bioma"}`:"","."].join("").replace("Animal e nasce","Animal que nasce")+(faz.length?` Dá pra ${e(faz)}.`:"")+(cai.length?` Deixa ${e(cai)}.`:"")}
