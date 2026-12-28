/* Criatura em 3D na página dela: gira sozinha, se mexe, dá pra arrastar, e abre grande com zoom. WebGL direto, sem biblioteca.
   O arquivo vem do tools/wiki_3d.py (formato no começo dele). Sem WebGL, sem internet ou com arquivo ruim, fica a foto.
   Uma tela só pra wiki toda: o navegador limita quantas podem existir, e trocar de página não pode juntar uma por criatura. */
const mob3d=(()=>{
const VS=`#version 300 es
in vec3 p;in vec2 t;in float l;in float d;in float o;uniform mat3 m;uniform highp sampler2D ossos;uniform bool mexe;uniform vec3 meio;uniform vec4 k;out vec2 uv;out float luz;flat out float lado;
void main(){vec3 w=p;if(mexe){int i=int(o+.5);vec4 v=vec4(p,1.);w=vec3(dot(texelFetch(ossos,ivec2(0,i),0),v),dot(texelFetch(ossos,ivec2(1,i),0),v),dot(texelFetch(ossos,ivec2(2,i),0),v));}
vec3 q=m*(w-meio);uv=t;luz=l;lado=d;gl_Position=vec4(q.x*k.x,q.y*k.y,-q.z*k.z,1.-q.z*k.w);}`;
const FS=`#version 300 es
precision highp float;in vec2 uv;in float luz;flat in float lado;uniform sampler2D s;uniform bool vidro;out vec4 c;
void main(){if((vidro||lado>.5)&&!gl_FrontFacing)discard;vec4 x=texture(s,uv);if(vidro?(x.a<.05||x.a>.98):x.a<=.98)discard;float a=vidro?x.a:1.;c=vec4(x.rgb*luz*a,a);}`;
let G=null;
function motor(){
 if(G&&!G.gl.isContextLost())return G;
 const cv=document.createElement("canvas"),gl=cv.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return null;
 const p=gl.createProgram();for(const[t,f]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(t);gl.shaderSource(s,f);gl.compileShader(s);gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(p));return null}
 gl.useProgram(p);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const k of[1,0]){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture()); /* 0: pele; 1: matriz de cada osso, uma linha por osso */
  for(const f of[gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,f,gl.NEAREST);
  for(const f of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE)}
 gl.uniform1i(gl.getUniformLocation(p,"ossos"),1);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 const u=n=>gl.getUniformLocation(p,n);
 return G={cv,gl,p,m:u("m"),meio:u("meio"),k:u("k"),vidro:u("vidro"),mexe:u("mexe")}}

async function abre(buf){
 const v=new DataView(buf),tipo=v.getUint32(0);if(tipo!==0x4e334431&&tipo!==0x4e334432)throw"formato";
 const n=v.getUint32(4,true),tam=v.getUint32(8,true),f=i=>v.getFloat32(12+i*4,true),mexe=tipo===0x4e334432;
 let i=36,cab=null;if(mexe){const j=v.getUint32(36,true);cab=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,40,j)));i=40+j}
 const geo=await new Response(new Blob([new Uint8Array(buf,i,tam)]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
 const im=await createImageBitmap(new Blob([new Uint8Array(buf,i+tam)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"});
 const o={n,im,giro:f(0),inclina:f(1),a:[f(2),f(3),f(4)],esc:f(5),p:new Int16Array(geo,0,n*12),uv:new Uint16Array(geo,n*24,n*8),luz:new Uint8Array(geo,n*40,n),lado:new Uint8Array(geo,n*41,n),movs:[]};
 if(cab){o.osso=new Uint8Array(geo,n*42,n);o.b=cab.b;o.q=cab.q;let k=n*43+n*43%2;
  for(const[nome,q,seg]of cab.c){const d=new Int16Array(geo,k,q*cab.b*12),m=new Float32Array(d.length);k+=d.byteLength; /* de diferença pra valor, já por quadro */
   for(let c=0;c<cab.b*12;c++){let x=0;for(let j=0;j<q;j++){x=x+d[c*q+j]<<16>>16;m[j*cab.b*12+c]=x*cab.e[c%4===3?1:0]}}
   o.movs.push({nome,q,seg,m})}}
 return o}

function sobe(g,o){
 const{gl}=g,b=new ArrayBuffer(o.n*4*20),F=new Float32Array(b),U=new Uint16Array(b),B=new Uint8Array(b),I=new Uint32Array(o.n*6),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(let i=0;i<o.n*4;i++){for(let e=0;e<3;e++){const x=o.a[e]+o.p[i*3+e]*o.esc;F[i*5+e]=x;lo[e]=Math.min(lo[e],x);hi[e]=Math.max(hi[e],x)}
  U[i*10+6]=o.uv[i*2];U[i*10+7]=o.uv[i*2+1];B[i*20+16]=o.luz[i>>2];B[i*20+17]=o.lado[i>>2];if(o.osso)B[i*20+18]=o.osso[i>>2]}
 for(let i=0;i<o.n;i++)I.set([0,1,2,0,2,3].map(x=>x+i*4),i*6);
 gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
 for(const[nome,q,t,norma,de]of[["p",3,gl.FLOAT,false,0],["t",2,gl.UNSIGNED_SHORT,true,12],["l",1,gl.UNSIGNED_BYTE,true,16],["d",1,gl.UNSIGNED_BYTE,false,17],["o",1,gl.UNSIGNED_BYTE,false,18]]){const a=gl.getAttribLocation(g.p,nome);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,q,t,norma,20,de)}
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,o.im);
 gl.uniform1i(g.mexe,o.movs.length?1:0);if(o.q){gl.uniform3fv(g.meio,o.q.slice(0,3));return{r:o.q[3],h:o.q[4],q:o.n*6}} /* o quadro cabe o movimento inteiro */
 const meio=lo.map((x,e)=>(x+hi[e])/2);let r=0;for(let i=0;i<o.n*4;i++)r=Math.max(r,Math.hypot(F[i*5]-meio[0],F[i*5+2]-meio[2]));
 gl.uniform3fv(g.meio,meio);return{r,h:(hi[1]-lo[1])/2,q:o.n*6}}

/* fig: <figure class="m3"> com a foto dentro. url: arquivo da criatura */
return async function(fig,url,nome,calmo,icone){
 const g=typeof DecompressionStream==="function"&&motor();if(!g)return;
 let o;try{const r=await fetch(url);if(!r.ok)throw r.status;o=await abre(await r.arrayBuffer())}catch(e){console.warn("3D",e);return}
 if(!fig.isConnected)return;
 const{gl,cv}=g,t=sobe(g,o),rad=Math.PI/180;
 const bot=(c,i,txt)=>`<button type="button" class="${c}" aria-label="${txt}" title="${txt}">${icone(i)}</button>`;
 const movs=c=>o.movs.length>1?`<div class="m3-m${c}" role="group" aria-label="Movimento">${o.movs.map((x,i)=>`<button type="button" data-mov="${i}" aria-pressed="${!i}">${x.nome}</button>`).join("")}</div>`:"";
 fig.insertAdjacentHTML("beforeend",`<div class="m3-p" tabindex="0" role="img"></div>${movs("")}<div class="m3-b">${bot("m3-para","para","Parar de girar")}${bot("m3-abre","amplia","Ver grande")}</div><dialog class="m3-d"><div class="m3-g"></div>${movs(" m3-md")}<div class="m3-b">${bot("m3-menos","menos","Afastar")}${bot("m3-mais","mais","Aproximar")}${bot("m3-para","para","Parar de girar")}${bot("m3-fecha","xis","Fechar")}</div></dialog>`);
 const $1=s=>fig.querySelector(s),palco=$1(".m3-p"),dlg=$1("dialog"),grande=$1(".m3-g");
 palco.setAttribute("aria-label",`${nome} em 3D. Arraste ou use as setas pra girar.`);dlg.setAttribute("aria-label",`${nome} em 3D`);palco.append(cv);
  const N=o.b*12,osso=o.b?new Float32Array(N):null,sai=o.b?new Float32Array(N):null;let mov=0,fase=0,troca=0; /* fase: de 0 a 1 no ciclo; troca: quanto falta da pose do movimento anterior */
 const poe=()=>{if(!osso)return;const x=o.movs[mov],q=fase*x.q,a=Math.floor(q)%x.q,b=(a+1)%x.q,k=q-Math.floor(q),s=troca*troca*(3-2*troca);
  for(let i=0;i<N;i++){const v=x.m[a*N+i]*(1-k)+x.m[b*N+i]*k;osso[i]=v+(sai[i]-v)*s}
  gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,3,o.b,0,gl.RGBA,gl.FLOAT,osso);gl.activeTexture(gl.TEXTURE0)};
 for(const b of fig.querySelectorAll("[data-mov]"))b.onclick=()=>{const i=+b.dataset.mov;if(i===mov)return;poe();sai.set(osso);troca=calmo?0:1;mov=i;fase=0;for(const x of fig.querySelectorAll("[data-mov]"))x.setAttribute("aria-pressed",+x.dataset.mov===i);quadro()};
 let yaw=o.giro*rad,pit=o.inclina*rad,zoom=1,gira=!calmo,vy=0,solto=0,ve=true,pede=0,antes=0;const dedos=new Map();
 const vivo=()=>fig.isConnected&&palco.contains(cv);
 function desenha(){
  const q=Math.min(3,Math.max(2,devicePixelRatio||1)),L=palco.clientWidth,A=palco.clientHeight,w=Math.round(L*q),h=Math.round(A*q);if(!w||!h)return;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  poe();const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.hypot(t.r,t.h)||1;
  const e=Math.min(L/2/t.r,A/2/(t.h*Math.abs(cp)+t.r*Math.abs(sp)))*.88*zoom;
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix3fv(g.m,false,[cy,sp*sy,-cp*sy,0,cp,sp,sy,-sp*cy,cp*cy]);gl.uniform4f(g.k,e*2/L,e*2/A,.7/R,1/(8*R));
  gl.disable(gl.BLEND);gl.uniform1i(g.vidro,0);gl.drawElements(gl.TRIANGLES,t.q,gl.UNSIGNED_INT,0);
  gl.enable(gl.BLEND);gl.depthMask(false);gl.uniform1i(g.vidro,1);gl.drawElements(gl.TRIANGLES,t.q,gl.UNSIGNED_INT,0)}
 function passo(agora){
  pede=0;if(!vivo()){obs.disconnect();tam.disconnect();return}
  const dt=Math.min(.05,(agora-antes)/1000||0);antes=agora;let mais=false;
  if(osso&&(ve||dlg.open)){if(gira){fase=(fase+dt/o.movs[mov].seg)%1;mais=true}if(troca>0){troca=Math.max(0,troca-dt/.3);mais=true}}
  if(!dedos.size){
   if(Math.abs(vy)>.02){yaw+=vy*dt;vy*=Math.exp(-dt*4);mais=true}else vy=0;
   if(gira&&(ve||dlg.open)){if(agora>solto)yaw+=.42*dt*Math.min(1,(agora-solto)/700);mais=true}}
  desenha();if(mais&&(ve||dlg.open))quadro()}
 const quadro=()=>{if(!pede)pede=requestAnimationFrame(passo)};
 const obs=new IntersectionObserver(l=>{ve=l[l.length-1].isIntersecting;quadro()}),tam=new ResizeObserver(quadro);obs.observe(palco);tam.observe(palco);
 const lim=()=>{pit=Math.max(-1.35,Math.min(1.35,pit));zoom=Math.max(.6,Math.min(4,zoom));quadro()},espera=()=>solto=performance.now()+2200;
 let ux=0,uy=0,ut=0,dist=0;
 const abertura=()=>{const[a,b]=[...dedos.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 palco.onpointerdown=e=>{if(e.button)return;palco.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);ux=e.clientX;uy=e.clientY;ut=e.timeStamp;vy=0;palco.classList.add("pega");if(dedos.size===2)dist=abertura()};
 palco.onpointermove=e=>{if(!dedos.has(e.pointerId))return;dedos.set(e.pointerId,[e.clientX,e.clientY]);
  if(dedos.size===2){const d=abertura();if(dlg.open&&dist)zoom*=d/dist;dist=d;return lim()}
  const dx=(e.clientX-ux)*.011,dt=Math.max(1,e.timeStamp-ut)/1000;yaw+=dx;pit+=(e.clientY-uy)*.009;vy=vy*.6+dx/dt*.4;ux=e.clientX;uy=e.clientY;ut=e.timeStamp;lim()};
 palco.onpointerup=palco.onpointercancel=e=>{if(!dedos.delete(e.pointerId))return;if(dedos.size){const[a]=dedos.values();ux=a[0];uy=a[1];return}
  if(calmo||e.timeStamp-ut>80)vy=0;vy=Math.max(-9,Math.min(9,vy));palco.classList.remove("pega");espera();quadro()};
 const tecla=e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];
  if(k){yaw+=k[0];pit+=k[1]}else if(dlg.open&&(e.key==="+"||e.key==="="))zoom*=1.2;else if(dlg.open&&e.key==="-")zoom/=1.2;else return;e.preventDefault();espera();lim()};
 palco.onkeydown=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.altKey)tecla(e)};
 palco.addEventListener("wheel",e=>{if(!dlg.open)return;e.preventDefault();zoom*=Math.exp(-e.deltaY*(e.deltaMode?.05:.0015));lim()},{passive:false});
 const poeGira=()=>{for(const b of fig.querySelectorAll(".m3-para")){const x=osso?gira?"Parar o movimento":"Voltar o movimento":gira?"Parar de girar":"Girar sozinho";b.innerHTML=icone(gira?"para":"toca");b.title=x;b.setAttribute("aria-label",x)}};poeGira();
 for(const b of fig.querySelectorAll(".m3-para"))b.onclick=()=>{gira=!gira;solto=performance.now();vy=0;poeGira();quadro()};
 $1(".m3-abre").onclick=()=>{fig.style.minHeight=fig.offsetHeight+"px";grande.append(palco);dlg.showModal();palco.focus({preventScroll:true});quadro()};
 const fecha=()=>{if(!dlg.open||dlg.classList.contains("sai"))return;if(calmo)return dlg.close();dlg.classList.add("sai");setTimeout(()=>dlg.close(),160)};
 dlg.onclose=()=>{dlg.classList.remove("sai");zoom=1;fig.insertBefore(palco,fig.querySelector(".m3-b"));fig.style.minHeight="";$1(".m3-abre").focus({preventScroll:true});quadro()};
 dlg.oncancel=e=>{e.preventDefault();fecha()};dlg.onclick=e=>{if(e.target===dlg)fecha()};
 $1(".m3-fecha").onclick=fecha;$1(".m3-mais").onclick=()=>{zoom*=1.3;lim()};$1(".m3-menos").onclick=()=>{zoom/=1.3;lim()};
 cv.addEventListener("webglcontextlost",()=>{if(dlg.open)dlg.close();fig.classList.remove("on")},{once:true});
 desenha();fig.classList.add("on");quadro()}
})();
