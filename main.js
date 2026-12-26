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

// cada bloco entra uma vez
const ve=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;ve.unobserve(x.target);x.target.classList.add("v")}),{threshold:.2});
[...$$(".entra"),$("#dias")].forEach(e=>ve.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
