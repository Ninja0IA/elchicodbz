"use strict";
/* El contenido se edita en la carpeta content/ o desde el panel /admin */
const cargar=n=>fetch("content/"+n+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
Promise.all(["posts","noticias","datos","sitio","medios"].map(cargar)).then(([P,N,F,S,M])=>{
const POSTS=P.items||[],NEWS=N.items||[],FACTS=F.items||[];
const MES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const f=s=>{const [y,m,d]=s.split("-").map(Number);return d+" "+MES[m-1]+" "+y};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=i=>document.getElementById(i);
const posts=[...POSTS].sort((a,b)=>b.fecha.localeCompare(a.fecha));

const PAPER={guia:"var(--p-mint)",evento:"var(--p-yel)",noticia:"var(--p-sky)",articulo:"var(--p-or)",dato:"var(--p-lil)"};
const paperOf=p=>p.papel||PAPER[p.tipo]||"var(--p-sky)";
/* Ilustraciones propias según el tipo */
const burst=(c,n=18)=>Array.from({length:n},(_,i)=>`<path d="M0 -14 L6 -${88+(i%3)*18} L-6 -${88+(i%3)*18}Z" fill="${c}" opacity="${.3+(i%2)*.35}" transform="rotate(${i*(360/n)})"/>`).join("");
const ICON={
 guia:c=>`<circle r="44" fill="${c}"/><g fill="#fff6ee">${[-26,0,26].map((x,i)=>`<circle cx="${x}" cy="${i%2?-6:8}" r="11" opacity="${.6+i*.2}"/>`).join("")}</g>`,
 evento:c=>`<circle r="44" fill="${c}"/><circle r="30" fill="#fff6ee"/><path d="M0 -20V0l14 10" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
 noticia:c=>`<rect x="-46" y="-32" width="92" height="64" rx="10" fill="${c}"/><rect x="-36" y="-22" width="72" height="44" rx="6" fill="#fff6ee"/><path d="M-28 10q14-26 28 0t28 0" stroke="${c}" stroke-width="6" fill="none"/>`,
 articulo:c=>`<path d="M-46 -30q23-10 46 0v62q-23-10-46 0z" fill="${c}"/><path d="M46 -30q-23-10-46 0v62q23-10 46 0z" fill="#fff6ee"/><path d="M10 -12h26M10 2h26M10 16h18" stroke="${c}" stroke-width="5"/>`,
 dato:c=>`<circle r="40" fill="${c}"/><path d="M6 -26 -16 4h12l-5 22 22-30H1z" fill="#fff6ee"/>`
};
const art=(t,c,w=300,h=220)=>`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(${w/2} ${h/2})">${burst(c)}${(ICON[t]||ICON.dato)(c)}</g></svg>`;
const thumb=(t,c)=>`<span class="th">${art(t,c,320,160)}</span>`;

/* Carrusel */
$("track").innerHTML=posts.map((p,i)=>`<a class="slide paper" href="#${esc(p.id)}" style="background:${paperOf(p)}" aria-label="${i+1} de ${posts.length}: ${esc(p.titulo)}"><div><span class="tag">${esc(p.cat)} · ${f(p.fecha)}</span><h2>${esc(p.titulo)}</h2><p>${esc(p.resumen)}</p><span class="go">Leer ›</span></div>${art(p.tipo,p.color)}</a>`).join("");
$("dots").innerHTML=posts.map((p,i)=>`<button aria-label="Ir a ${i+1}"></button>`).join("");

const card=p=>`<a class="card paper" style="background:${paperOf(p)}" href="#${esc(p.id)}">${thumb(p.tipo,p.color)}<span class="in"><span class="meta">${esc(p.cat)} · ${f(p.fecha)}</span><h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p></span></a>`;
$("latest").innerHTML=posts.slice(0,6).map(card).join("");
$("guideList").innerHTML=posts.filter(p=>p.tipo==="guia"||p.tipo==="evento").map(card).join("");
$("artList").innerHTML=posts.filter(p=>p.tipo==="articulo"||p.id.startsWith("art-")).map(card).join("");
const newsHTML=l=>l.map(n=>`<li><time>${f(n.fecha)}</time><div><b>${esc(n.titulo)}</b><span class="k">${esc(n.k)}</span><p>${esc(n.texto)} Fuente: <a href="${esc(n.url)}">${esc(n.fuente)}</a></p></div></li>`).join("");
$("newsHome").innerHTML=newsHTML(NEWS.slice(0,4));
$("newsAll").innerHTML=newsHTML(NEWS);
const FP=["var(--p-sky)","var(--p-yel)","var(--p-pink)","var(--p-mint)","var(--p-lil)","var(--p-or)"];
const factHTML=(x,i)=>`<div class="fact paper" style="background:${FP[i%FP.length]}"><b>${esc(x.n)}</b><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p><p class="s">Fuente: ${esc(x.f)}</p></div>`;
$("factHome").innerHTML=FACTS.slice(0,3).map(factHTML).join("");
$("factList").innerHTML=FACTS.map(factHTML).join("");

const track=$("track"),dots=[...$("dots").children];let cur=0,timer=null;
const mark=()=>dots.forEach((d,i)=>d.setAttribute("aria-current",i===cur));
const go=i=>{cur=(i+posts.length)%posts.length;track.scrollTo({left:cur*track.clientWidth});mark()};
track.addEventListener("scroll",()=>{const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==cur){cur=i;mark()}},{passive:true});
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const stop=()=>{clearInterval(timer);timer=null};
const restart=()=>{stop();if(!still)timer=setInterval(()=>go(cur+1),6000)};
dots.forEach((d,i)=>d.addEventListener("click",()=>{go(i);restart()}));
$("prev").addEventListener("click",()=>{go(cur-1);restart()});
$("next").addEventListener("click",()=>{go(cur+1);restart()});
track.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){go(cur+1);restart()}if(e.key==="ArrowLeft"){go(cur-1);restart()}});
const hero=document.querySelector(".hero");
hero.addEventListener("pointerenter",stop);hero.addEventListener("pointerleave",restart);
hero.addEventListener("focusin",stop);hero.addEventListener("focusout",restart);
mark();restart();

/* Cuenta regresiva del evento activo (5 ene 2027, 07:59 UTC) */
const END=Date.parse(S.evento_fin_utc)||0;
const tick=()=>{let s=Math.max(0,END-Date.now())/1000;
 if(s<=0){$("clock").innerHTML='<div style="grid-column:1/-1"><b>Terminó</b><span>Revisa la guía del próximo evento</span></div>';return false}
 $("cd").textContent=Math.floor(s/86400);$("ch").textContent=Math.floor(s%86400/3600);$("cm").textContent=Math.floor(s%3600/60);return true};
if(tick()){const ct=setInterval(()=>{if(!tick())clearInterval(ct)},30000)}

/* Pestañas */
const views=[...document.querySelectorAll("section[data-view]")];
const navLinks=[...document.querySelectorAll("#nav a")];
const route=()=>{let h=location.hash.slice(1);if(!views.some(v=>v.dataset.view===h))h="inicio";
 views.forEach(v=>v.classList.toggle("on",v.dataset.view===h));
 const tab=h.startsWith("guia")?"guias":h.startsWith("art-")?"articulos":h;
 navLinks.forEach(a=>{if(a.getAttribute("href")==="#"+tab)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 window.scrollTo(0,0);if(h==="inicio")requestAnimationFrame(()=>go(cur))};
addEventListener("hashchange",route);route();
/* Datos del sitio */
const t=(id,v)=>{const e=document.getElementById(id);if(e&&v)e.textContent=v};
t("evTitulo",S.evento_titulo);t("evTexto",S.evento_texto);
const ev=document.getElementById("evLink");if(ev&&S.evento_link&&/^#[a-z0-9-]+$/.test(S.evento_link))ev.setAttribute("href",S.evento_link);
const ok=u=>/^https:\/\//.test(u||"");
document.querySelectorAll("[data-yt]").forEach(a=>{if(ok(S.youtube))a.href=S.youtube;else a.hidden=true});
document.querySelectorAll("[data-tw]").forEach(a=>{if(ok(S.twitch))a.href=S.twitch;else a.hidden=true});
/* GIFs y animaciones subidos desde el panel */
(M.items||[]).forEach(m=>{if(!m.archivo||!/^(img\/uploads\/|\/?img\/uploads\/)[\w\-.\/]+$/.test(m.archivo))return;
 const box=document.querySelector('[data-media="'+m.id+'"]');if(!box)return;
 const img=document.createElement("img");img.src=m.archivo.replace(/^\//,"");img.alt=m.texto_alt||m.descripcion||"";img.loading="lazy";img.decoding="async";img.className="gif";
 box.querySelector(".lbl").textContent="Así se hace";box.querySelector(".box").replaceWith(img)});
}).catch(e=>{document.body.insertAdjacentHTML("afterbegin",'<p style="background:#e8401c;color:#fff;padding:12px;margin:0">No se pudo cargar el contenido. Abre la página desde un servidor (lee el README).</p>');console.error(e)});
