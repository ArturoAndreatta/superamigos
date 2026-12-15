/* O vale atrás das páginas: fotos tiradas dentro do Minecraft com o shader do pack, uma por lugar, de dia e de noite
   (tools/dados-do-jogo/roda.py monta o vale e fotografa; tools/fotos.py corta e grava em fotos/). É imagem comum,
   então fica igual em qualquer aparelho, com ou sem placa de vídeo. */
/* ordem das texturas em blocos.png, que os desenhos de bloco das páginas usam */
const TEXTURAS="grass_block_top grass_side dirt dirt_path_top dirt_path_side stone cobblestone mossy_cobblestone deepslate sand snow oak_log oak_log_top oak_planks oak_leaves spruce_log spruce_log_top spruce_planks spruce_leaves dark_oak_planks birch_log birch_leaves cherry_log cherry_leaves stone_bricks mossy_stone_bricks cracked_stone_bricks chiseled_stone_bricks bricks glass bookshelf enchanting_table_top enchanting_table_side obsidian crying_obsidian polished_blackstone_bricks blackstone gilded_blackstone lava_still netherrack glowstone sea_lantern torch jukebox_side jukebox_top note_block hay_block_side hay_block_top farmland_moist wheat_stage7 carrots_stage3 poppy dandelion cornflower short_grass fern campfire_fire barrel_top barrel_side crafting_table_top crafting_table_side furnace_front furnace_side target_side target_top amethyst_block purple_wool white_wool red_wool yellow_wool cyan_wool purpur_block coal_ore iron_ore gold_ore diamond_ore emerald_ore redstone_ore white_concrete gray_concrete yellow_concrete water_still podzol_top podzol_side coarse_dirt gravel andesite polished_andesite tuff pumpkin_side pumpkin_top moss_block lily_pad sugar_cane allium red_tulip wither_rose copper_block gold_block chiseled_polished_blackstone".split(" ");
const Mundo=(()=>{
 /* onde cada lugar fica no vale e a câmera das duas fotos do mapa, pra fincar as placas. Gerado por tools/fotos.py */
 const POS=/*pos*/{"mundo":[-57,43,43],"explorar":[-30,31,42],"perigo":[-2,27,44],"chefes":[28,28,42],"combate":[56,28,41],"classes":[57,43,13],"runas":[31,28,13],"arvore":[3,40,12],"encantar":[-26,28,13],"coletar":[-57,31,7],"pesca":[-53,22,-23],"cozinha":[-24,27,-17],"bichos":[4,26,-20],"casa":[32,30,-18],"mochila":[58,30,-18],"tela":[50,42,-47],"som":[22,30,-47],"inventario":[-7,29,-47],"teclas":[-37,27,-48]}/*fim*/,CAM={l:{a:48,i:.27,d:122,fov:46},p:{a:60,i:.38,d:150,fov:57}},ASP=3840/1746;
 const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let cx=document.getElementById("vale"),W=0,H=0,onde="mapa",noite=false,pronto=false,vis=true,anda=0,meio=true,atual=null,aoQuadro=null,vez=0;
 const emPe=()=>W/Math.max(1,H)<.9,foto=(id,n=noite)=>`fotos/${id}-${emPe()?"p":"l"}-${n?"noite":"dia"}.webp`;
 const endereco=f=>window.FOTOS?FOTOS[f]||FOTOS[f.replace("-p-","-l-")]:f;
 /* a foto cobre a tela; s é onde o assunto está nela, e alvo é onde ele deve cair na tela (à direita do texto, ou no meio) */
 function encaixa(im){const id=im.dataset.id,mp=id==="mapa",r=im.naturalWidth/im.naturalHeight||ASP,w=Math.max(W,H*r),h=w/r,s=mp||r<1.5?.5:.65,folga=W-w;
  if(mp){const l=-folga/2;anda=Math.max(-l,Math.min(l,anda))}
  const x=Math.max(folga,Math.min(0,(mp||meio?.5:.65)*W-s*w+(mp?anda:0))),y=(H-h)*(mp?.6:.5);
  im.style.width=w+"px";im.style.height=h+"px";im.style.translate=`${x}px ${y}px`;im.style.transformOrigin=`${W*(meio?.5:.65)-x}px ${H*.5-y}px`;return{x,y,w,h}}
 const projetar=(id,alto=0)=>{const p=POS[id];if(!p||!atual||atual.dataset.id!=="mapa")return null;const c=CAM[atual.src.includes("-p-")?"p":"l"],co=Math.cos(c.i),se=Math.sin(c.i),x=p[0]+.5,y=p[1]+alto-c.a-se*c.d,z=p[2]+.5-co*c.d,
   f=-y*se-z*co,t=Math.tan(c.fov*Math.PI/360),q=encaixa(atual);return{x:q.x+q.w*(.5+x/(f*t*ASP)/2),y:q.y+q.h*(.5-(y*co-z*se)/(f*t)/2),w:f}};
 const placas=()=>{if(aoQuadro&&atual&&onde==="mapa"&&atual.dataset.id==="mapa")aoQuadro(projetar)};
 /* troca com as duas fotos uma em cima da outra: a nova aparece chegando perto */
 function mostra(ja){const eu=++vez,f=foto(onde);if(atual&&atual.dataset.f===f){encaixa(atual);placas();return Promise.resolve()}
  const im=new Image();im.alt="";im.decoding="async";im.draggable=false;im.dataset.f=f;im.dataset.id=onde;im.src=endereco(f);
  return im.decode().then(()=>{if(eu!==vez)return;const v=atual,mesma=v&&v.dataset.id===im.dataset.id;atual=im;encaixa(im);cx.append(im);placas();
   const some=()=>{for(const o of[...cx.children])if(o!==atual&&o.compareDocumentPosition(atual)&4)o.remove()};
   if(ja&&!v||calmo||!vis){some();return}
   im.animate([{opacity:0,scale:mesma?1:1.07},{opacity:1,offset:.6},{opacity:1,scale:1}],{duration:mesma?700:1100,easing:"cubic-bezier(.23,1,.32,1)"}).onfinish=some;
   if(v&&!mesma)v.animate([{scale:1},{scale:1.1}],{duration:900,easing:"cubic-bezier(.5,0,.75,0)",fill:"forwards"})})}
 const vai=ja=>{if(pronto)mostra(ja).catch(()=>{})};
 return{get pronto(){return pronto},
  async iniciar(op={}){aoQuadro=op.aoQuadro||null;W=cx.clientWidth;H=cx.clientHeight;await mostra(true);pronto=true;if(atual&&atual.dataset.f!==foto(onde))vai(true);
   new ResizeObserver(()=>{W=cx.clientWidth;H=cx.clientHeight;if(atual)encaixa(atual);placas();vai(true)}).observe(cx)},
  ir(id,ja){if(id===onde&&atual)return;onde=id;vai(ja)},
  /* a próxima parada já vem baixada, pra trocar sem esperar */
  adianta(id){if(id&&!window.FOTOS)new Image().src=foto(id)},
  desloca(v){meio=!v;if(atual)encaixa(atual)},
  dia(v){const n=!v;if(n===noite)return;noite=n;vai()},
  nevoa(v){cx.classList.toggle("perto",v)},
  zoom(v){cx.style.setProperty("--zoom",v)},
  /* no mapa, arrastar anda pro lado quando a foto não cabe inteira */
  arrasta(dx){if(onde!=="mapa"||!atual)return;anda+=dx;encaixa(atual);placas()},
  ver(v){if(v===vis)return;vis=v;cx.style.visibility=v?"":"hidden"}}
})();
