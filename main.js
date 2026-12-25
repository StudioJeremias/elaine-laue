// WhatsApp do estúdio: só números, com 55. Vazio = os botões abrem o Instagram.
const ZAP="5518996379220",INSTA="https://www.instagram.com/poledanceelainelaue/";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,NS="http://www.w3.org/2000/svg";
const zap=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:INSTA;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>zap(a,a.dataset.zap));

// horário no fuso de Araçatuba
const DIAS=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],aberto=d=>d>=1&&d<=4;
const sp=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"})),hoje=sp.getDay(),hora=sp.getHours()+sp.getMinutes()/60;
$("#agora").textContent=aberto(hoje)&&hora<20?(hora>=18?"Aberto agora, até as 20h":"Abre hoje às 18h"):hoje<=3?"Abre amanhã às 18h":"Abre segunda às 18h";
$("#agora").nextElementSibling.textContent="De segunda a quinta, das 18h às 20h";
[1,2,3,4,5,6,0].forEach(d=>{const li=document.createElement("li"),c=document.createElement(aberto(d)?"a":"div");c.innerHTML=`<b>${DIAS[d]}</b><span>${aberto(d)?"18h às 20h":"Fechado"}</span>`;if(aberto(d))zap(c,`Olá! Vi o site do Pole Dance Elaine Laue e quero marcar uma aula na ${DIAS[d].toLowerCase()}, entre 18h e 20h. Tem vaga?`);if(d==hoje)li.className="hoje";li.append(c);$("#dias").append(li)});

// a sala que gira: th em graus; o lado k é o chão quando th = -90k
const LADOS=[["Começar do zero","começar do zero"],["Voltar a dançar","voltar a dançar"],["Conhecer o estúdio","conhecer o estúdio"],["Marcar minha aula","marcar minha aula"]],A=200;
const palco=$("#palco"),gira=$("#gira"),fig=$("#m-fig"),mod=(a,n)=>(a%n+n)%n;
$("#lados").innerHTML=LADOS.map((l,k)=>`<text transform="rotate(${90*k})" y="231">${l[0]}</text>`).join("");
const bolas=[[-120,170,30],[-56,172,28],[120,170,30],[64,175,25],[-165,120,24],[165,118,24],[0,182,18],[92,120,16],[-90,120,16]].map(([x,y,r],i)=>{const e=document.createElementNS(NS,"circle");e.setAttribute("r",r);e.setAttribute("fill",i%3==2?"#8a4bd6":"#6427ad");$("#bolas").append(e);return{x,y,r,vx:0,vy:0,e}});
let th=0,om=0,alvo=0,pega=null,rodando=0,ult=0,lado=-1;
function passo(dt){ // no referencial da sala: só a gravidade muda de direção
 const a=th*Math.PI/180,gx=Math.sin(a)*1500,gy=Math.cos(a)*1500;
 for(const b of bolas){b.vx=(b.vx+gx*dt)*.9985;b.vy=(b.vy+gy*dt)*.9985;b.x+=b.vx*dt;b.y+=b.vy*dt}
 for(let q=0;q<3;q++){
  for(let i=0;i<bolas.length;i++)for(let j=i+1;j<bolas.length;j++){const p=bolas[i],s=bolas[j],dx=s.x-p.x,dy=s.y-p.y,d=Math.hypot(dx,dy)||.01,f=p.r+s.r-d;if(f<=0)continue;const nx=dx/d,ny=dy/d,mp=p.r*p.r,ms=s.r*s.r,m=mp+ms;p.x-=nx*f*ms/m;p.y-=ny*f*ms/m;s.x+=nx*f*mp/m;s.y+=ny*f*mp/m;const v=(s.vx-p.vx)*nx+(s.vy-p.vy)*ny;if(v<0){const J=-(v<-60?1.45:1)*v/m;p.vx-=J*ms*nx;p.vy-=J*ms*ny;s.vx+=J*mp*nx;s.vy+=J*mp*ny}}
  for(const b of bolas){const L=A-b.r;for(const[c,v,w]of[["x","vx","vy"],["y","vy","vx"]])if(Math.abs(b[c])>L){const s=Math.sign(b[c]);b[c]=s*L;if(b[v]*s>0){b[v]*=Math.abs(b[v])>70?-.5:0;b[w]*=.994}}}
 }}
function mostra(){
 gira.setAttribute("transform",`rotate(${th.toFixed(2)})`);for(const b of bolas){b.e.setAttribute("cx",b.x.toFixed(1));b.e.setAttribute("cy",b.y.toFixed(1))}
 const a=th*Math.PI/180,h=A/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));$("#m-barra").setAttribute("y",-h);$("#m-barra").setAttribute("height",2*h);$("#m-cima").setAttribute("y",-h);$("#m-baixo").setAttribute("y",h-7);
 fig.setAttribute("transform",`rotate(${Math.max(-7,Math.min(7,om*.02)).toFixed(2)})`);
 const k=mod(Math.round(-th/90),4);if(k!=lado){lado=k;$$("#lados text").forEach((t,i)=>t.classList.toggle("on",i==k));$("#chao").textContent=LADOS[k][0];const b=$("#bt-sala");b.textContent="Quero "+LADOS[k][1];zap(b,`Olá! Girei a sala no site do Pole Dance Elaine Laue e quero ${LADOS[k][1]}. Pode me ajudar?`)}}
function quadro(t){
 let dt=Math.min(.034,(t-ult)/1000||.016);ult=t;const n=4,h=dt/n;let mexe=0;
 for(let i=0;i<n;i++){if(!pega){om+=((alvo-th)*70-om*9.5)*h;th+=om*h}passo(h)}
 for(const b of bolas)mexe=Math.max(mexe,Math.hypot(b.vx,b.vy));
 const parou=!pega&&Math.abs(alvo-th)<.05&&Math.abs(om)<.5;if(parou){th=alvo;om=0}mostra();
 quieto=parou&&mexe<26?quieto+1:0;if(quieto>40)rodando=0;else requestAnimationFrame(quadro)}
let quieto=0;
function anda(){quieto=0;if(calmo){th=alvo;om=0;for(let i=0;i<1500;i++)passo(.004);mostra();return}if(!rodando){rodando=1;ult=performance.now();requestAnimationFrame(quadro)}}
const quarto=s=>{alvo=Math.round(alvo/90)*90+90*s;mexeu=1;anda()};let mexeu=0;
$("#esq").onclick=()=>quarto(-1);$("#dir").onclick=()=>quarto(1);
palco.addEventListener("keydown",e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();quarto(s)}});
// mouse gira em volta do centro; no toque vale só o movimento para os lados, para a página continuar rolando
const ponto=e=>{const r=palco.getBoundingClientRect();return[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2,r.width]};
palco.addEventListener("pointerdown",e=>{if(e.button)return;const[x,y,w]=ponto(e);pega={id:e.pointerId,x,y,w,ang:Math.atan2(y,x),s:y>0?-1:1,t:e.pointerType,th0:th,anda:0,q:performance.now()};palco.setPointerCapture(e.pointerId);om=0;mexeu=1;anda()});
palco.addEventListener("pointermove",e=>{if(!pega||e.pointerId!=pega.id)return;const[x,y]=ponto(e);let d;if(pega.t=="mouse"){const a=Math.atan2(y,x);d=(mod((a-pega.ang)*180/Math.PI+180,360)-180)*Math.min(1,Math.hypot(x,y)/40);pega.ang=a}else d=(x-pega.x)*pega.s*150/pega.w;
 pega.anda+=Math.hypot(x-pega.x,y-pega.y);pega.x=x;pega.y=y;const q=performance.now(),dt=Math.max(8,q-pega.q)/1000;pega.q=q;th+=d;om=om*.6+Math.max(-700,Math.min(700,d/dt))*.4;if(calmo)mostra()});
const solta=e=>{if(!pega||e.pointerId!=pega.id)return;const p=pega;pega=null;if(performance.now()-p.q>90)om=0;if(p.anda<6&&e.type=="pointerup"){alvo=Math.round(p.th0/90)*90+(p.x<0?-90:90)}else alvo=Math.round((th+om*.16)/90)*90;anda()};
palco.addEventListener("pointerup",solta);palco.addEventListener("pointercancel",solta);
for(let i=0;i<900;i++)passo(.004);mostra();
window.__sala=()=>({th,alvo,lado,rodando,bolas:bolas.map(b=>[b.x,b.y,b.r])});

// cada bloco entra uma vez; a sala dá o primeiro quarto de volta sozinha
const ve=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;ve.unobserve(x.target);x.target.classList.add("v");if(x.target==palco&&!mexeu&&!calmo)setTimeout(()=>mexeu||quarto(1),500)}),{threshold:.3});
[...$$(".entra"),$("#dias"),palco].forEach(e=>ve.observe(e));
