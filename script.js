const header=document.getElementById("header");
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
const progress=document.getElementById("scrollProgress");

menuToggle?.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded","false");
}));

const revealObserver=new IntersectionObserver((entries,observer)=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
 });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

function parallax(){
 const y=window.scrollY;
 document.querySelectorAll("[data-parallax]").forEach(el=>{
   const speed=parseFloat(el.dataset.parallax)||.1;
   const rect=el.getBoundingClientRect();
   if(rect.bottom>0&&rect.top<window.innerHeight){
     const offset=(window.innerHeight/2-(rect.top+rect.height/2))*speed;
     el.style.transform=`translate3d(0,${offset}px,0)`;
   }
 });
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.width=`${max>0?(y/max)*100:0}%`;
 header.classList.toggle("scrolled",y>35);
}
window.addEventListener("scroll",parallax,{passive:true});
window.addEventListener("resize",parallax);
parallax();

const glow=document.querySelector(".cursor-glow");
window.addEventListener("pointermove",e=>{
 if(glow){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";}
});

document.getElementById("year").textContent=new Date().getFullYear();

const form=document.getElementById("contactForm");
const status=document.getElementById("formStatus");
form?.addEventListener("submit",e=>{
 e.preventDefault();
 const d=new FormData(form);
 const text=`Olá OdontoArt! Gostaria de solicitar uma consulta.\n\nNome: ${d.get("nome")}\nTelefone: ${d.get("telefone")}\nEmail: ${d.get("email")}\nServiço: ${d.get("servico")}\nMensagem: ${d.get("mensagem")}`;
 status.textContent="A abrir o WhatsApp para concluir o pedido...";
 window.open("https://wa.me/258871000087?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
});

document.querySelectorAll(".services-grid .reveal,.team-grid .reveal,.testimonial-grid .reveal").forEach((el,i)=>{
 el.style.transitionDelay=Math.min(i*70,350)+"ms";
});
