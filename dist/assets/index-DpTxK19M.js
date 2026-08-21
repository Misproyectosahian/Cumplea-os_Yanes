(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const p of s.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const q=[{src:"/media/Image3.jpeg",alt:"Yanes y su persona favorita sonriendo juntos",note:"Las risas que se quedan"},{src:"/media/image.jpeg",alt:"Yanes junto a su mejor amigo",note:"Un momento para guardar"},{src:"/media/Image2.jpeg",alt:"Yanes sonriendo al aire libre",note:"Tu forma de iluminar todo"},{src:"/media/Image1.jpeg",alt:"Yanes y su amigo en una selfie",note:"Nosotros, tal cual"}],d=["#ef6b62","#f4b942","#6c9b8f","#d99aaf","#2f3e46"];document.querySelector("#app").innerHTML=`
  <main class="page-shell">
    <div class="grain"></div>
    <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
    <nav class="topbar" aria-label="Navegación de la tarjeta">
      <a class="wordmark" href="#inicio"><span class="tiny-heart" aria-hidden="true">♥</span> para Yanes</a>
      <button class="sound-toggle" type="button" aria-label="Activar música" aria-pressed="false">
        <span class="sound-icon">◌</span><span class="sound-label">sonido</span>
      </button>
    </nav>

    <section class="hero" id="inicio">
      <div class="hero-copy reveal">
        <p class="eyebrow"><span class="line"></span> hoy se celebra tu existencia</p>
        <h1>Feliz cumpleaños,<br><em>Yanes.</em></h1>
        <p class="hero-lede">Para mi persona favorita, mi lugar seguro y esa alegría que aparece incluso en los días normales.</p>
        <button class="primary-button" type="button" data-celebrate>abrir la sorpresa <span aria-hidden="true">→</span></button>
      </div>
      <div class="hero-visual reveal delay-one">
        <div class="orbit orbit-a"></div><div class="orbit orbit-b"></div>
        <div class="photo-frame"><img src="/media/Image3.jpeg" alt="Yanes y su mejor amigo sonriendo juntos" /></div>
        <span class="sticker sticker-top">mi<br>estrella</span>
        <span class="sticker sticker-bottom">te quiero<br>muchísimo</span>
      </div>
      <a class="scroll-cue" href="#carta"><span class="scroll-dot"></span> sigue bajando</a>
    </section>

    <section class="letter-section" id="carta">
      <div class="section-kicker">01 / una carta para ti</div>
      <div class="letter-layout">
        <div class="letter-heading reveal"><span class="hand-heart">♡</span><h2>Hay personas<br>que se sienten<br><em>como hogar.</em></h2></div>
        <article class="letter-card reveal delay-one">
          <p class="letter-salute">Querida Yanes,</p>
          <p>Hoy quiero recordarte algo que a veces se nos olvida decir en voz alta: <strong>te amo con todo mi corazón</strong>. Gracias por ser esa persona con la que puedo ser completamente yo, por cada risa inesperada, cada conversación y cada pequeño momento que termina siendo un recuerdo enorme.</p>
          <p>Admiro tu forma de mirar el mundo, tu corazón tan bonito y esa luz tuya que hace que todo se sienta un poco más fácil. Ojalá este nuevo año te devuelva multiplicado todo lo lindo que tú das.</p>
          <p>Que nunca te falten motivos para sonreír, sueños que perseguir y gente que te quiera tan bonito como mereces.</p>
          <p class="signature">Con amor,<br><em>tu persona para siempre</em> <span aria-hidden="true">♡</span></p>
        </article>
      </div>
    </section>

    <section class="memories-section" id="recuerdos">
      <div class="section-intro reveal"><div><div class="section-kicker">02 / nuestros recuerdos</div><h2>Pequeños instantes,<br><em>grandes historias.</em></h2></div><p>Lo bonito de la vida es tener con quién compartirla.</p></div>
      <div class="gallery">${q.map((e,a)=>`<button class="gallery-item item-${a+1} reveal" type="button" data-photo="${a}" aria-label="Ver recuerdo: ${e.note}"><img src="${e.src}" alt="${e.alt}" loading="lazy" /><span>${e.note}</span><i aria-hidden="true">↗</i></button>`).join("")}</div>
    </section>

    <section class="final-section">
      <div class="burst" aria-hidden="true"><span>♥</span><span>✦</span><span>♥</span></div>
      <p class="eyebrow centered"><span class="line"></span> un deseo para ti <span class="line"></span></p>
      <h2>Que la vida te abrace<br><em>tan fuerte como yo.</em></h2>
      <button class="celebrate-button" type="button" data-celebrate>celebrar a Yanes <span aria-hidden="true">✦</span></button>
      <p class="footer-note">hecho con amor, risas y un poquito de magia</p>
    </section>
  </main>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Vista ampliada del recuerdo" hidden><button class="close-lightbox" type="button" aria-label="Cerrar recuerdo">×</button><img src="" alt="" /><p></p></div>
  <div class="floating-hearts" aria-hidden="true"></div>
  <div class="heart-burst-layer" aria-hidden="true"></div>
  <canvas id="confetti" aria-hidden="true"></canvas>
`;const g=window.matchMedia("(prefers-reduced-motion: reduce)").matches,y=document.querySelector(".floating-hearts"),h=["♥","♡","💕"];if(!g&&y){const e=window.innerWidth<700?10:18;for(let a=0;a<e;a++){const t=document.createElement("span");t.className="floating-heart",t.textContent=h[Math.floor(Math.random()*h.length)],t.style.setProperty("--left",`${Math.random()*100}%`),t.style.setProperty("--size",`${Math.random()*1+.7}rem`),t.style.setProperty("--dur",`${Math.random()*10+12}s`),t.style.setProperty("--delay",`${Math.random()*-20}s`),t.style.setProperty("--drift",`${(Math.random()-.5)*90}px`),t.style.setProperty("--fh-color",d[Math.floor(Math.random()*d.length)]),y.appendChild(t)}}const b=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const e=new IntersectionObserver(a=>{a.forEach(t=>{t.isIntersecting&&(t.target.classList.add("in-view"),e.unobserve(t.target))})},{threshold:.18,rootMargin:"0px 0px -8% 0px"});b.forEach(a=>e.observe(a))}else b.forEach(e=>e.classList.add("in-view"));const f=document.querySelector(".photo-frame");if(f&&!g&&window.matchMedia("(hover: hover)").matches){const e=document.querySelector(".hero-visual");e.addEventListener("mousemove",a=>{const t=e.getBoundingClientRect(),r=(a.clientX-t.left)/t.width-.5,o=(a.clientY-t.top)/t.height-.5;f.style.transform=`rotate(4deg) rotateX(${o*-12}deg) rotateY(${r*14}deg)`}),e.addEventListener("mouseleave",()=>{f.style.transform="rotate(4deg)"})}if(!g){let e=!1;window.addEventListener("scroll",()=>{e||(e=!0,requestAnimationFrame(()=>{document.documentElement.style.setProperty("--scroll",window.scrollY),e=!1}))})}const u=document.querySelector("#confetti"),n=u.getContext("2d");let m=[];const w=["rect","rect","circle","heart"];function M(){u.width=window.innerWidth*devicePixelRatio,u.height=window.innerHeight*devicePixelRatio,u.style.width=`${window.innerWidth}px`,u.style.height=`${window.innerHeight}px`,n.scale(devicePixelRatio,devicePixelRatio)}M();window.addEventListener("resize",M);function L(e,a){const t=a/2;e.beginPath(),e.moveTo(0,t*.3),e.bezierCurveTo(t*.5,-t*.6,t*1.2,t*.3,0,t*1.3),e.bezierCurveTo(-t*1.2,t*.3,-t*.5,-t*.6,0,t*.3),e.closePath(),e.fill()}function $(){const e=window.innerWidth/2;m=Array.from({length:150},()=>({x:e+(Math.random()-.5)*140,y:window.innerHeight*.28,vx:(Math.random()-.5)*14,vy:Math.random()*-11-4,size:Math.random()*7+5,color:d[Math.floor(Math.random()*d.length)],shape:w[Math.floor(Math.random()*w.length)],rotation:Math.random()*6,spin:(Math.random()-.5)*.2})),requestAnimationFrame(x),E()}function x(){n.clearRect(0,0,window.innerWidth,window.innerHeight),m=m.filter(e=>e.y<window.innerHeight+30),m.forEach(e=>{e.x+=e.vx,e.vy+=.27,e.y+=e.vy,e.rotation+=e.spin,n.save(),n.translate(e.x,e.y),n.rotate(e.rotation),n.fillStyle=e.color,e.shape==="heart"?L(n,e.size):e.shape==="circle"?(n.beginPath(),n.arc(0,0,e.size/2,0,Math.PI*2),n.fill()):n.fillRect(-e.size/2,-e.size/2,e.size,e.size*.65),n.restore()}),m.length&&requestAnimationFrame(x)}function E(){const e=document.querySelector(".heart-burst-layer");if(!e)return;const a=window.innerWidth<700?10:16;for(let t=0;t<a;t++){const r=document.createElement("span");r.className="burst-heart",r.textContent=h[Math.floor(Math.random()*h.length)],r.style.setProperty("--bx",`${Math.random()*80+10}%`),r.style.setProperty("--bdx",`${(Math.random()-.5)*220}px`),r.style.setProperty("--brot",`${(Math.random()-.5)*50}deg`),r.style.setProperty("--bsize",`${Math.random()*1.1+1.1}rem`),r.style.setProperty("--bcolor",d[Math.floor(Math.random()*d.length)]),r.style.setProperty("--bdelay",`${Math.random()*.4}s`),e.appendChild(r),r.addEventListener("animationend",()=>r.remove())}}document.querySelectorAll("[data-celebrate]").forEach(e=>e.addEventListener("click",()=>{$(),document.querySelector("#carta").scrollIntoView({behavior:"smooth"})}));const l=document.querySelector(".lightbox"),v=l.querySelector("img"),z=l.querySelector("p");document.querySelectorAll("[data-photo]").forEach(e=>e.addEventListener("click",()=>{const a=q[e.dataset.photo];v.src=a.src,v.alt=a.alt,z.textContent=a.note,l.hidden=!1}));function P(){l.hidden=!0,v.src=""}l.querySelector(".close-lightbox").addEventListener("click",P);l.addEventListener("click",e=>{e.target===l&&P()});let i,c=!1;function S(){i||(i=new AudioContext),c?(i.suspend(),c=!1):(i.resume(),c=!0,C()),document.querySelector(".sound-toggle").setAttribute("aria-pressed",c),document.querySelector(".sound-label").textContent=c?"pausar":"sonido"}function C(){if(!c)return;const e=[261.63,329.63,392,523.25,392,329.63];let a=0;setInterval(()=>{const t=i.createOscillator(),r=i.createGain();t.type="sine",t.frequency.value=e[a++%e.length],r.gain.setValueAtTime(1e-4,i.currentTime),r.gain.exponentialRampToValueAtTime(.045,i.currentTime+.03),r.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+.45),t.connect(r).connect(i.destination),t.start(),t.stop(i.currentTime+.5)},520)}document.querySelector(".sound-toggle").addEventListener("click",S);
