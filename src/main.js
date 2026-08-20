import './style.css';

const photos = [
  { src: '/media/Image3.jpeg', alt: 'Yanes y su persona favorita sonriendo juntos', note: 'Las risas que se quedan' },
  { src: '/media/image.jpeg', alt: 'Yanes junto a su mejor amigo', note: 'Un momento para guardar' },
  { src: '/media/Image2.jpeg', alt: 'Yanes sonriendo al aire libre', note: 'Tu forma de iluminar todo' },
  { src: '/media/Image1.jpeg', alt: 'Yanes y su amigo en una selfie', note: 'Nosotros, tal cual' },
];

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
  <canvas id="confetti" aria-hidden="true"></canvas>
`;

const canvas = document.querySelector('#confetti');
const context = canvas.getContext('2d');
let particles = [];
const colors = ['#ef6b62', '#f4b942', '#6c9b8f', '#d99aaf', '#2f3e46'];

function resizeCanvas() { canvas.width = window.innerWidth * devicePixelRatio; canvas.height = window.innerHeight * devicePixelRatio; canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`; context.scale(devicePixelRatio, devicePixelRatio); }
resizeCanvas(); window.addEventListener('resize', resizeCanvas);
function celebrate() {
  const center = window.innerWidth / 2;
  particles = Array.from({ length: 130 }, () => ({ x: center + (Math.random() - .5) * 140, y: window.innerHeight * .28, vx: (Math.random() - .5) * 14, vy: Math.random() * -11 - 4, size: Math.random() * 7 + 4, color: colors[Math.floor(Math.random() * colors.length)], rotation: Math.random() * 6, spin: (Math.random() - .5) * .2 }));
  requestAnimationFrame(renderConfetti);
}
function renderConfetti() { context.clearRect(0, 0, window.innerWidth, window.innerHeight); particles = particles.filter(p => p.y < window.innerHeight + 30); particles.forEach(p => { p.x += p.vx; p.vy += .27; p.y += p.vy; p.rotation += p.spin; context.save(); context.translate(p.x, p.y); context.rotate(p.rotation); context.fillStyle = p.color; context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .65); context.restore(); }); if (particles.length) requestAnimationFrame(renderConfetti); }

document.querySelectorAll('[data-celebrate]').forEach(button => button.addEventListener('click', () => { celebrate(); document.querySelector('#carta').scrollIntoView({ behavior: 'smooth' }); }));
const lightbox = document.querySelector('.lightbox'); const lightboxImage = lightbox.querySelector('img'); const lightboxText = lightbox.querySelector('p');
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => { const photo = photos[button.dataset.photo]; lightboxImage.src = photo.src; lightboxImage.alt = photo.alt; lightboxText.textContent = photo.note; lightbox.hidden = false; }));
function closeLightbox() { lightbox.hidden = true; lightboxImage.src = ''; }
lightbox.querySelector('.close-lightbox').addEventListener('click', closeLightbox); lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

let audioContext; let musicPlaying = false; let melodyTimer;
function toggleMusic() { if (!audioContext) audioContext = new AudioContext(); if (musicPlaying) { audioContext.suspend(); musicPlaying = false; } else { audioContext.resume(); musicPlaying = true; playMelody(); } document.querySelector('.sound-toggle').setAttribute('aria-pressed', musicPlaying); document.querySelector('.sound-label').textContent = musicPlaying ? 'pausar' : 'sonido'; }
function playMelody() { if (!musicPlaying) return; const notes = [261.63, 329.63, 392, 523.25, 392, 329.63]; let index = 0; melodyTimer = setInterval(() => { const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); oscillator.type = 'sine'; oscillator.frequency.value = notes[index++ % notes.length]; gain.gain.setValueAtTime(.0001, audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.045, audioContext.currentTime + .03); gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .45); oscillator.connect(gain).connect(audioContext.destination); oscillator.start(); oscillator.stop(audioContext.currentTime + .5); }, 520); }
document.querySelector('.sound-toggle').addEventListener('click', toggleMusic);