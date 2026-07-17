/* ==========================================================================
   ABHIIIIII — CINEMATIC BIRTHDAY PREMIERE
   script.js
   Sections:
     1. Setup & helpers
     2. Cinematic intro sequence
     3. Smooth scroll (Lenis) + scroll progress + AOS
     4. Background atmosphere (particles / constellation / floating hearts)
     5. Hero typed text
     6. Love counter (animated count-up)
     7. Gallery tilt
     8. Gift box + wishes reveal
     9. Envelope + letter
    10. Dream sky (interactive stars)
    11. Birthday cake (blow candles)
    12. Final surprise (typed message)
    13. Grand finale (fireworks / balloons / confetti)
    14. Floating music player
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. SETUP & HELPERS
  ------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Set our real meeting date here (YYYY, monthIndex[0-11], day) to auto-count Days/Hours.
  const MET_DATE = new Date(2023, 0, 1);

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ------------------------------------------------------------------
     2. CINEMATIC INTRO SEQUENCE
  ------------------------------------------------------------------ */
  const introEl = $('#intro');
  const mainEl = $('#mainExperience');
  const introParticlesWrap = $('#introParticles');
  const startShowBtn = $('#startShowBtn');
  const introFlare = $('.intro__flare');

  function spawnIntroParticles(count = 46) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const left = Math.random() * 100;
      const delay = Math.random() * 8;
      const duration = 6 + Math.random() * 6;
      p.style.left = left + '%';
      p.style.bottom = (Math.random() * 20) + '%';
      p.style.animationDuration = duration + 's';
      p.style.animationDelay = delay + 's';
      p.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
      introParticlesWrap.appendChild(p);
    }
  }
  spawnIntroParticles();

  function playIntroSequence() {
    const lines = $$('[data-intro-line]');
    if (prefersReducedMotion || !window.gsap) {
      lines.forEach(l => { l.style.opacity = 1; });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    lines.forEach((el, i) => {
      tl.to(el, { opacity: 1, y: 0, duration: 1.1 }, i === 0 ? 0.3 : '+=0.15');
      if (i < lines.length - 1) {
        // fade the previous "premiere" style lines out except name + subtitle + button which persist
      }
    });
    // Golden lens flare burst right as the name appears
    const nameWrap = $('.intro__name-wrap');
    tl.to(introFlare, { opacity: 1, scale: 8, duration: 0.6, ease: 'power2.out' }, '-=0.9')
      .to(introFlare, { opacity: 0, duration: 0.8 }, '-=0.1');
  }
  playIntroSequence();

  function startBirthdaySurprise() {
    if (window.canvasConfetti || window.confetti) {
      const fire = window.confetti || window.canvasConfetti;
      fire({ particleCount: 140, spread: 100, origin: { y: 0.6 }, colors: ['#e8c874', '#ff7597', '#ffe9b0'] });
    }

    const finishTransition = () => {
      introEl.style.pointerEvents = 'none';
      mainEl.classList.add('is-visible');
      document.body.style.overflow = '';
      gsap.to(introEl, {
        opacity: 0, duration: 1.1, ease: 'power2.inOut',
        onComplete: () => { introEl.style.display = 'none'; }
      });
      gsap.fromTo(mainEl, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' });
      initHeroTyped();
      initHeartsFloat();
    };

    if (window.gsap) {
      gsap.to('.intro__stage', {
        scale: 1.08, opacity: 0, duration: 0.9, ease: 'power2.in',
        onComplete: finishTransition
      });
    } else {
      finishTransition();
    }
  }
  startShowBtn.addEventListener('click', startBirthdaySurprise);

  $('#openHeartBtn').addEventListener('click', () => {
    document.getElementById('counter').scrollIntoView({ behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------
     3. SMOOTH SCROLL + SCROLL PROGRESS + AOS
  ------------------------------------------------------------------ */
  let lenis;
  if (window.Lenis && !prefersReducedMotion) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  if (window.AOS) {
    AOS.init({ duration: 900, once: true, offset: 60, easing: 'ease-out-cubic' });
  }

  const progressBar = $('#scrollProgressBar');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  /* ------------------------------------------------------------------
     4. BACKGROUND ATMOSPHERE — constellation canvas
  ------------------------------------------------------------------ */
  const canvas = $('#constellation-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
  }
  function seedStars() {
    const count = Math.min(140, Math.floor((canvas.width * canvas.height) / 30000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.3,
      tw: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02
    }));
  }
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f7edde';
    stars.forEach(s => {
      s.tw += s.speed;
      const alpha = 0.25 + Math.abs(Math.sin(s.tw)) * 0.55;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (!prefersReducedMotion) requestAnimationFrame(drawStars);
  }
  resizeCanvas();
  seedStars();
  drawStars();
  window.addEventListener('resize', () => { resizeCanvas(); seedStars(); });

  /* ------------------------------------------------------------------
     5. HERO — floating hearts + typed text
  ------------------------------------------------------------------ */
  function initHeartsFloat() {
    const wrap = $('#heroHearts');
    if (!wrap || wrap.childElementCount > 0) return;
    const symbols = ['❤', '❤', '💛', '❤'];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
      s.style.animationDuration = (10 + Math.random() * 12) + 's';
      s.style.animationDelay = (Math.random() * 12) + 's';
      wrap.appendChild(s);
    }
  }

  function initHeroTyped() {
    if (!window.Typed) return;
    if ($('#typed1').dataset.done) return;
    $('#typed1').dataset.done = '1';
    new Typed('#typed1', {
      strings: ['Happy Birthday Abhiiiiii ❤️'],
      typeSpeed: 45, showCursor: false,
      onComplete: () => {
        new Typed('#typed2', {
          strings: ['Every heartbeat of mine whispers your name.'],
          typeSpeed: 32, showCursor: true, cursorChar: '|'
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     6. LOVE COUNTER
  ------------------------------------------------------------------ */
  function animateCountUp(el, target, duration = 1800) {
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  function msDiff() { return Math.max(Date.now() - MET_DATE.getTime(), 0); }
  const daysTarget = Math.floor(msDiff() / (1000 * 60 * 60 * 24));
  const hoursTarget = Math.floor(msDiff() / (1000 * 60 * 60));

  const counterSection = $('#counter');
  let counterAnimated = false;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterAnimated) {
        counterAnimated = true;
        animateCountUp($('#countDays'), daysTarget);
        animateCountUp($('#countHours'), hoursTarget, 2200);
        animateCountUp($('#countMemories'), 248, 1600);
      }
    });
  }, { threshold: 0.4 });
  if (counterSection) counterObserver.observe(counterSection);

  /* ------------------------------------------------------------------
     7. GALLERY — tilt effect
  ------------------------------------------------------------------ */
  if (window.VanillaTilt) {
    VanillaTilt.init($$('[data-tilt] .gallery__img-wrap'), {
      max: 10, speed: 400, glare: true, 'max-glare': 0.25, scale: 1.02
    });
  }

  /* ------------------------------------------------------------------
     8. GIFT BOX + WISHES
  ------------------------------------------------------------------ */
  const giftBox = $('#giftBox');
  const openGiftBtn = $('#openGiftBtn');
  const wishesMessage = $('#wishesMessage');

  function openGift() {
    if (giftBox.classList.contains('is-open')) return;
    giftBox.classList.add('is-open');
    wishesMessage.classList.add('is-open');
    fireConfettiBurst({ particleCount: 160, spread: 120, colors: ['#ff7597', '#e8c874', '#ffe9b0'] });
    fireHeartRain(18);
    setTimeout(() => {
      wishesMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  }
  openGiftBtn.addEventListener('click', openGift);
  giftBox.querySelector('.gift__box').addEventListener('click', openGift);

  /* ------------------------------------------------------------------
     9. ENVELOPE + LETTER
  ------------------------------------------------------------------ */
  const envelope = $('#envelope');
  envelope.addEventListener('click', (e) => {
    // Avoid toggling closed once opened — this is a one-way reveal moment.
    if (envelope.classList.contains('is-open')) return;
    envelope.classList.add('is-open');
  });

  /* ------------------------------------------------------------------
     10. DREAM SKY — interactive stars
  ------------------------------------------------------------------ */
  const dreamSky = $('#dreamSky');
  const starMessages = [
    '⭐ You are my sunshine.',
    '⭐ Happy Birthday.',
    '⭐ I love you.',
    '⭐ Keep smiling.',
    '⭐ Forever together.',
    '⭐ You are my happiness.'
  ];
  function buildDreamSky() {
    const positions = [
      [8, 20], [20, 60], [32, 15], [45, 70], [58, 30],
      [70, 55], [83, 18], [90, 65], [15, 85], [50, 45], [78, 80]
    ];
    positions.forEach((pos, i) => {
      const star = document.createElement('button');
      star.className = 'star';
      star.style.left = pos[0] + '%';
      star.style.top = pos[1] + '%';
      star.style.animationDelay = (i * 0.3) + 's';
      star.setAttribute('aria-label', 'Reveal a message');
      star.innerHTML = '<i class="fa-solid fa-star"></i>';
      const msg = document.createElement('span');
      msg.className = 'star__msg';
      msg.textContent = starMessages[i % starMessages.length];
      star.appendChild(msg);
      star.addEventListener('click', () => {
        const wasActive = star.classList.contains('is-active');
        $$('.star.is-active', dreamSky).forEach(s => s.classList.remove('is-active'));
        if (!wasActive) {
          star.classList.add('is-active');
          fireConfettiBurst({ particleCount: 30, spread: 60, origin: { y: 0.6 }, scalar: 0.7, colors: ['#e8c874', '#ffe9b0'] });
        }
      });
      dreamSky.appendChild(star);
    });
  }
  buildDreamSky();

  /* ------------------------------------------------------------------
     11. BIRTHDAY CAKE — blow the candles
  ------------------------------------------------------------------ */
  const blowBtn = $('#blowBtn');
  const cakeCandles = $('#cakeCandles');
  const cakeSmoke = $('#cakeSmoke');
  const cakeWishText = $('#cakeWishText');

  function spawnSmoke() {
    cakeSmoke.innerHTML = '';
    const positions = [-17, 17, 0];
    positions.forEach((offset, i) => {
      const s = document.createElement('span');
      s.style.left = `calc(50% + ${offset}px)`;
      s.style.animationDelay = (i * 0.15) + 's';
      cakeSmoke.appendChild(s);
    });
    cakeSmoke.classList.add('is-active');
  }

  blowBtn.addEventListener('click', () => {
    if (cakeCandles.classList.contains('is-blown')) return;
    cakeCandles.classList.add('is-blown');
    spawnSmoke();
    cakeWishText.classList.add('is-visible');
    fireConfettiBurst({ particleCount: 100, spread: 90, colors: ['#e8c874', '#ff7597', '#ffe9b0'] });
    blowBtn.textContent = '🎂 Wish Made';
  });

  /* ------------------------------------------------------------------
     12. FINAL SURPRISE — typed reveal
  ------------------------------------------------------------------ */
  const finalSection = $('#final');
  const finalMessage = $('#finalMessage');
  let finalPlayed = false;
  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !finalPlayed) {
        finalPlayed = true;
        if (window.Typed) {
          new Typed('#finalTyped', {
            strings: ['Abhiiiiii...^700I Love You More Than Words Can Ever Say ❤️'],
            typeSpeed: 55, backSpeed: 0, showCursor: true, cursorChar: '|',
            onComplete: () => { finalMessage.classList.add('is-visible'); }
          });
        } else {
          $('#finalTyped').textContent = 'I Love You More Than Words Can Ever Say ❤️';
          finalMessage.classList.add('is-visible');
        }
      }
    });
  }, { threshold: 0.5 });
  if (finalSection) finalObserver.observe(finalSection);

  /* ------------------------------------------------------------------
     13. GRAND FINALE — fireworks / balloons / confetti
  ------------------------------------------------------------------ */
  const finaleSection = $('#finale');
  const balloonsWrap = $('#finaleBalloons');
  let finalePlayed = false;

  function spawnBalloons() {
    const colors = ['#ff7597', '#e8c874', '#c5477d', '#ffe9b0'];
    for (let i = 0; i < 16; i++) {
      const b = document.createElement('span');
      b.style.left = Math.random() * 96 + '%';
      b.style.background = colors[i % colors.length];
      b.style.animationDuration = (9 + Math.random() * 8) + 's';
      b.style.animationDelay = (Math.random() * 6) + 's';
      balloonsWrap.appendChild(b);
    }
  }

  function fireworksBurst() {
    const duration = 3200;
    const end = Date.now() + duration;
    (function frame() {
      fireConfettiBurst({
        particleCount: 4, angle: 60, spread: 70, origin: { x: 0 }, colors: ['#e8c874', '#ff7597', '#ffe9b0']
      });
      fireConfettiBurst({
        particleCount: 4, angle: 120, spread: 70, origin: { x: 1 }, colors: ['#e8c874', '#ff7597', '#ffe9b0']
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    fireConfettiBurst({ particleCount: 200, spread: 160, origin: { y: 0.5 }, colors: ['#e8c874', '#ffe9b0'] });
  }

  const finaleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !finalePlayed) {
        finalePlayed = true;
        spawnBalloons();
        fireworksBurst();
        fireHeartRain(26);
        if (window.gsap) {
          gsap.fromTo(finaleSection, { x: 0 }, {
            x: 6, duration: 0.06, repeat: 7, yoyo: true, ease: 'power1.inOut',
            onComplete: () => gsap.set(finaleSection, { x: 0 })
          });
        }
      }
    });
  }, { threshold: 0.4 });
  if (finaleSection) finaleObserver.observe(finaleSection);

  /* ------------------------------------------------------------------
     Confetti / heart-rain helpers (shared)
  ------------------------------------------------------------------ */
  function fireConfettiBurst(opts) {
    const fn = window.confetti;
    if (fn) fn(opts);
  }

  function fireHeartRain(count = 20) {
    const layer = document.createElement('div');
    layer.style.position = 'fixed';
    layer.style.inset = '0';
    layer.style.pointerEvents = 'none';
    layer.style.zIndex = '9980';
    document.body.appendChild(layer);
    for (let i = 0; i < count; i++) {
      const h = document.createElement('span');
      h.textContent = '❤';
      h.style.position = 'absolute';
      h.style.left = Math.random() * 100 + 'vw';
      h.style.top = '-5vh';
      h.style.fontSize = (1 + Math.random() * 1.6) + 'rem';
      h.style.color = Math.random() > 0.5 ? '#ff7597' : '#e8c874';
      h.style.opacity = (0.6 + Math.random() * 0.4).toFixed(2);
      h.style.transition = `transform ${3 + Math.random() * 2}s linear, opacity 1s ease ${2 + Math.random()}s`;
      layer.appendChild(h);
      requestAnimationFrame(() => {
        h.style.transform = `translateY(${105}vh) rotate(${(Math.random() * 60 - 30)}deg)`;
        h.style.opacity = '0';
      });
    }
    setTimeout(() => layer.remove(), 6000);
  }

  /* ------------------------------------------------------------------
     14. FLOATING MUSIC PLAYER
  ------------------------------------------------------------------ */
  const audio = $('#bgAudio');
  const musicToggle = $('#musicToggle');
  const musicIcon = $('#musicIcon');
  const musicPlayer = $('#musicPlayer');
  const musicProgress = $('#musicProgress');
  const muteToggle = $('#muteToggle');
  const muteIcon = $('#muteIcon');
  const volumeSlider = $('#volumeSlider');

  audio.volume = parseFloat(volumeSlider.value);

  musicToggle.addEventListener('click', () => {
    musicPlayer.classList.toggle('is-open');
    if (audio.paused) {
      audio.play().catch(() => { /* asset not provided yet — silently ignore */ });
      musicIcon.className = 'fa-solid fa-pause';
    } else {
      audio.pause();
      musicIcon.className = 'fa-solid fa-play';
    }
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    musicProgress.style.width = (audio.currentTime / audio.duration) * 100 + '%';
  });

  muteToggle.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteIcon.className = audio.muted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
  });

  volumeSlider.addEventListener('input', (e) => {
    audio.volume = parseFloat(e.target.value);
    if (audio.volume === 0) {
      muteIcon.className = 'fa-solid fa-volume-xmark';
    } else {
      muteIcon.className = 'fa-solid fa-volume-high';
    }
  });

  audio.addEventListener('error', () => {
    // No music file provided yet — hide progress gracefully, keep UI usable.
    musicToggle.setAttribute('title', 'Add assets/music.mp3 to enable playback');
  });

});
