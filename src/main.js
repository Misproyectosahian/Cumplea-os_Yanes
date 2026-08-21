import './style.css';

const photos = [
  { src: '/media/Image3.jpeg', alt: 'Yanes y su persona favorita sonriendo juntos', note: 'Las risas que se quedan' },
  { src: '/media/image.jpeg', alt: 'Yanes junto a su mejor amigo', note: 'Un momento para guardar' },
  { src: '/media/Image2.jpeg', alt: 'Yanes sonriendo al aire libre', note: 'Tu forma de iluminar todo' },
  { src: '/media/Image1.jpeg', alt: 'Yanes y su amigo en una selfie', note: 'Nosotros, tal cual' },
];

const colorPalette = ['#ef6b62', '#f4b942', '#6c9b8f', '#d99aaf', '#2f3e46'];

document.querySelector('#app').innerHTML = `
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
      <div class="gallery">${photos.map((photo, i) => `<button class="gallery-item item-${i + 1} reveal" type="button" data-photo="${i}" aria-label="Ver recuerdo: ${photo.note}"><img src="${photo.src}" alt="${photo.alt}" loading="lazy" /><span>${photo.note}</span><i aria-hidden="true">↗</i></button>`).join('')}</div>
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
`;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* corazones flotando de fondo, todo el rato */
const floatingHeartsLayer = document.querySelector('.floating-hearts');
const heartGlyphs = ['♥', '♡', '💕'];
if (!prefersReducedMotion && floatingHeartsLayer) {
  const heartCount = window.innerWidth < 700 ? 10 : 18;
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartGlyphs[Math.floor(Math.random() * heartGlyphs.length)];
    heart.style.setProperty('--left', `${Math.random() * 100}%`);
    heart.style.setProperty('--size', `${Math.random() * 1 + .7}rem`);
    heart.style.setProperty('--dur', `${Math.random() * 10 + 12}s`);
    heart.style.setProperty('--delay', `${Math.random() * -20}s`);
    heart.style.setProperty('--drift', `${(Math.random() - .5) * 90}px`);
    heart.style.setProperty('--fh-color', colorPalette[Math.floor(Math.random() * colorPalette.length)]);
    floatingHeartsLayer.appendChild(heart);
  }
}

/* las secciones se revelan al llegar a ellas con el scroll */
const revealTargets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: .18, rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('in-view'));
}

/* leve inclinación 3D de la foto al mover el mouse */
const photoFrame = document.querySelector('.photo-frame');
if (photoFrame && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
  const heroVisual = document.querySelector('.hero-visual');
  heroVisual.addEventListener('mousemove', (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - .5;
    const py = (event.clientY - bounds.top) / bounds.height - .5;
    photoFrame.style.transform = `rotate(4deg) rotateX(${py * -12}deg) rotateY(${px * 14}deg)`;
  });
  heroVisual.addEventListener('mouseleave', () => { photoFrame.style.transform = 'rotate(4deg)'; });
}

/* leve paralaje de las formas de fondo al hacer scroll */
if (!prefersReducedMotion) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { document.documentElement.style.setProperty('--scroll', window.scrollY); ticking = false; });
  });
}

const canvas = document.querySelector('#confetti');
const context = canvas.getContext('2d');
let particles = [];
const shapes = ['rect', 'rect', 'circle', 'heart'];

function resizeCanvas() { canvas.width = window.innerWidth * devicePixelRatio; canvas.height = window.innerHeight * devicePixelRatio; canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`; context.scale(devicePixelRatio, devicePixelRatio); }
resizeCanvas(); window.addEventListener('resize', resizeCanvas);
function drawHeart(ctx, size) { const s = size / 2; ctx.beginPath(); ctx.moveTo(0, s * .3); ctx.bezierCurveTo(s * .5, -s * .6, s * 1.2, s * .3, 0, s * 1.3); ctx.bezierCurveTo(-s * 1.2, s * .3, -s * .5, -s * .6, 0, s * .3); ctx.closePath(); ctx.fill(); }
function celebrate() {
  const center = window.innerWidth / 2;
  particles = Array.from({ length: 150 }, () => ({ x: center + (Math.random() - .5) * 140, y: window.innerHeight * .28, vx: (Math.random() - .5) * 14, vy: Math.random() * -11 - 4, size: Math.random() * 7 + 5, color: colorPalette[Math.floor(Math.random() * colorPalette.length)], shape: shapes[Math.floor(Math.random() * shapes.length)], rotation: Math.random() * 6, spin: (Math.random() - .5) * .2 }));
  requestAnimationFrame(renderConfetti);
  spawnHeartBurst();
}
function renderConfetti() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.y < window.innerHeight + 30);
  particles.forEach(p => {
    p.x += p.vx; p.vy += .27; p.y += p.vy; p.rotation += p.spin;
    context.save();
    context.translate(p.x, p.y);
    context.rotate(p.rotation);
    context.fillStyle = p.color;
    if (p.shape === 'heart') drawHeart(context, p.size);
    else if (p.shape === 'circle') { context.beginPath(); context.arc(0, 0, p.size / 2, 0, Math.PI * 2); context.fill(); }
    else context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .65);
    context.restore();
  });
  if (particles.length) requestAnimationFrame(renderConfetti);
}

/* corazones que saltan por la pantalla al celebrar */
function spawnHeartBurst() {
  const layer = document.querySelector('.heart-burst-layer');
  if (!layer) return;
  const count = window.innerWidth < 700 ? 10 : 16;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'burst-heart';
    heart.textContent = heartGlyphs[Math.floor(Math.random() * heartGlyphs.length)];
    heart.style.setProperty('--bx', `${Math.random() * 80 + 10}%`);
    heart.style.setProperty('--bdx', `${(Math.random() - .5) * 220}px`);
    heart.style.setProperty('--brot', `${(Math.random() - .5) * 50}deg`);
    heart.style.setProperty('--bsize', `${Math.random() * 1.1 + 1.1}rem`);
    heart.style.setProperty('--bcolor', colorPalette[Math.floor(Math.random() * colorPalette.length)]);
    heart.style.setProperty('--bdelay', `${Math.random() * .4}s`);
    layer.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove());
  }
}

document.querySelector('.primary-button').addEventListener('click', () => { celebrate(); document.querySelector('#carta').scrollIntoView({ behavior: 'smooth' }); });
document.querySelector('.celebrate-button').addEventListener('click', () => celebrate());
const lightbox = document.querySelector('.lightbox'); const lightboxImage = lightbox.querySelector('img'); const lightboxText = lightbox.querySelector('p');
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => { const photo = photos[button.dataset.photo]; lightboxImage.src = photo.src; lightboxImage.alt = photo.alt; lightboxText.textContent = photo.note; lightbox.hidden = false; }));
function closeLightbox() { lightbox.hidden = true; lightboxImage.src = ''; }
lightbox.querySelector('.close-lightbox').addEventListener('click', closeLightbox); lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

let audioContext; let musicPlaying = false; let melodyTimer;
function toggleMusic() { if (!audioContext) audioContext = new AudioContext(); if (musicPlaying) { audioContext.suspend(); musicPlaying = false; } else { audioContext.resume(); musicPlaying = true; playMelody(); } document.querySelector('.sound-toggle').setAttribute('aria-pressed', musicPlaying); document.querySelector('.sound-label').textContent = musicPlaying ? 'pausar' : 'sonido'; }
function playMelody() { if (!musicPlaying) return; const notes = [261.63, 329.63, 392, 523.25, 392, 329.63]; let index = 0; melodyTimer = setInterval(() => { const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); oscillator.type = 'sine'; oscillator.frequency.value = notes[index++ % notes.length]; gain.gain.setValueAtTime(.0001, audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.045, audioContext.currentTime + .03); gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .45); oscillator.connect(gain).connect(audioContext.destination); oscillator.start(); oscillator.stop(audioContext.currentTime + .5); }, 520); }
document.querySelector('.sound-toggle').addEventListener('click', toggleMusic);