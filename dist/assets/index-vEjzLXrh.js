(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const m of o.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&i(m)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();const g=[{src:"/media/Image3.jpeg",alt:"Yanes y su persona favorita sonriendo juntos",note:"Las risas que se quedan"},{src:"/media/image.jpeg",alt:"Yanes junto a su mejor amigo",note:"Un momento para guardar"},{src:"/media/Image2.jpeg",alt:"Yanes sonriendo al aire libre",note:"Tu forma de iluminar todo"},{src:"/media/Image1.jpeg",alt:"Yanes y su amigo en una selfie",note:"Nosotros, tal cual"}];document.querySelector("#app").innerHTML=`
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
      <div class="gallery">${g.map((e,t)=>`<button class="gallery-item item-${t+1} reveal" type="button" data-photo="${t}" aria-label="Ver recuerdo: ${e.note}"><img src="${e.src}" alt="${e.alt}" loading="lazy" /><span>${e.note}</span><i aria-hidden="true">↗</i></button>`).join("")}</div>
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
  <canvas id="confetti" aria-hidden="true"></canvas>
`;const d=document.querySelector("#confetti"),s=d.getContext("2d");let u=[];const h=["#ef6b62","#f4b942","#6c9b8f","#d99aaf","#2f3e46"];function v(){d.width=window.innerWidth*devicePixelRatio,d.height=window.innerHeight*devicePixelRatio,d.style.width=`${window.innerWidth}px`,d.style.height=`${window.innerHeight}px`,s.scale(devicePixelRatio,devicePixelRatio)}v();window.addEventListener("resize",v);function y(){const e=window.innerWidth/2;u=Array.from({length:130},()=>({x:e+(Math.random()-.5)*140,y:window.innerHeight*.28,vx:(Math.random()-.5)*14,vy:Math.random()*-11-4,size:Math.random()*7+4,color:h[Math.floor(Math.random()*h.length)],rotation:Math.random()*6,spin:(Math.random()-.5)*.2})),requestAnimationFrame(b)}function b(){s.clearRect(0,0,window.innerWidth,window.innerHeight),u=u.filter(e=>e.y<window.innerHeight+30),u.forEach(e=>{e.x+=e.vx,e.vy+=.27,e.y+=e.vy,e.rotation+=e.spin,s.save(),s.translate(e.x,e.y),s.rotate(e.rotation),s.fillStyle=e.color,s.fillRect(-e.size/2,-e.size/2,e.size,e.size*.65),s.restore()}),u.length&&requestAnimationFrame(b)}document.querySelectorAll("[data-celebrate]").forEach(e=>e.addEventListener("click",()=>{y(),document.querySelector("#carta").scrollIntoView({behavior:"smooth"})}));const c=document.querySelector(".lightbox"),p=c.querySelector("img"),q=c.querySelector("p");document.querySelectorAll("[data-photo]").forEach(e=>e.addEventListener("click",()=>{const t=g[e.dataset.photo];p.src=t.src,p.alt=t.alt,q.textContent=t.note,c.hidden=!1}));function f(){c.hidden=!0,p.src=""}c.querySelector(".close-lightbox").addEventListener("click",f);c.addEventListener("click",e=>{e.target===c&&f()});let n,l=!1;function x(){n||(n=new AudioContext),l?(n.suspend(),l=!1):(n.resume(),l=!0,w()),document.querySelector(".sound-toggle").setAttribute("aria-pressed",l),document.querySelector(".sound-label").textContent=l?"pausar":"sonido"}function w(){if(!l)return;const e=[261.63,329.63,392,523.25,392,329.63];let t=0;setInterval(()=>{const r=n.createOscillator(),i=n.createGain();r.type="sine",r.frequency.value=e[t++%e.length],i.gain.setValueAtTime(1e-4,n.currentTime),i.gain.exponentialRampToValueAtTime(.045,n.currentTime+.03),i.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.45),r.connect(i).connect(n.destination),r.start(),r.stop(n.currentTime+.5)},520)}document.querySelector(".sound-toggle").addEventListener("click",x);
