/**
 * Thulasi Gold Covering & Fashion Jewellery — script.js
 * Handles: Three.js hero animation, scroll reveals, navbar, mobile menu,
 * category hover effects, back-to-top, and smooth UX interactions.
 */

'use strict';

/* ============================================================
   1. NAVBAR — Scroll shrink + mobile toggle
   ============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  if (!navbar) return;

  // Scroll shrink
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  }, { passive: true });

  // Mobile toggle
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
})();


/* ============================================================
   2. BACK TO TOP
   ============================================================ */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ============================================================
   3. SCROLL REVEAL
   ============================================================ */
(function initScrollReveal() {
  // Add reveal classes to elements
  const sections = document.querySelectorAll('.section > .container > *');
  const cards    = document.querySelectorAll('.cat-card, .why-card, .review-card, .info-card, .acard');

  sections.forEach(el => el.classList.add('reveal'));
  cards.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  });

  const aboutGrid = document.querySelector('.about-grid');
  if (aboutGrid) {
    const kids = aboutGrid.children;
    if (kids[0]) { kids[0].classList.add('reveal-left'); kids[0].classList.remove('reveal'); }
    if (kids[1]) { kids[1].classList.add('reveal-right'); kids[1].classList.remove('reveal'); }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
})();


/* ============================================================
   4. HERO CANVAS — Particle / floating jewel animation (pure Canvas 2D)
      Lightweight alternative to Three.js for mobile performance.
   ============================================================ */
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animFrame;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Particle class
  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 2.5 + 0.5;
      this.vx   = (Math.random() - 0.5) * 0.4;
      this.vy   = (Math.random() - 0.5) * 0.4 - 0.2;
      this.life = 0;
      this.maxLife = 120 + Math.random() * 180;
      this.type = Math.random() > 0.6 ? 'star' : 'circle';
      const hue = Math.random() > 0.5 ? `340, 70%` : `42, 75%`;
      this.color = `hsl(${hue}, 85%)`;
    }

    drawStar(cx, cy, r, spikes, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        const rad   = i % 2 === 0 ? r : r * 0.4;
        const x = cx + Math.cos(angle) * rad;
        const y = cy + Math.sin(angle) * rad;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;

      if (this.life > this.maxLife || this.x < -10 || this.x > W + 10 || this.y < -10) {
        this.reset();
        return;
      }

      const progress = this.life / this.maxLife;
      const alpha = progress < 0.2
        ? progress / 0.2
        : progress > 0.8
          ? (1 - progress) / 0.2
          : 1;

      if (this.type === 'star') {
        this.drawStar(this.x, this.y, this.r * 1.5, 4, this.color, alpha * 0.7);
      } else {
        ctx.save();
        ctx.globalAlpha = alpha * 0.5;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor((W * H) / 14000));
  for (let i = 0; i < count; i++) {
    const p = new Particle();
    p.life = Math.floor(Math.random() * p.maxLife); // stagger start
    particles.push(p);
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => p.update());
    animFrame = requestAnimationFrame(loop);
  }

  loop();

  // Pause when not visible (performance)
  const observer = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!animFrame) loop();
    } else {
      cancelAnimationFrame(animFrame);
      animFrame = null;
    }
  }, { threshold: 0 });
  observer.observe(canvas);
})();


/* ============================================================
   5. HERO 3D JEWEL — SVG-based rotating gem with CSS 3D
   ============================================================ */
(function initHeroJewel() {
  const wrap = document.getElementById('heroJewel');
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="hero-gem-wrapper">
      <svg class="hero-gem-svg" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="hg1" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffd6e8"/>
            <stop offset="50%" stop-color="#d4678a"/>
            <stop offset="100%" stop-color="#7b2d55"/>
          </radialGradient>
          <radialGradient id="hg2" cx="60%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#fff9e0"/>
            <stop offset="50%" stop-color="#c9a840"/>
            <stop offset="100%" stop-color="#7d6020"/>
          </radialGradient>
          <radialGradient id="hg3" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stop-color="#ffe0ef" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#e891af" stop-opacity="0"/>
          </radialGradient>
          <filter id="hglow">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <!-- Outer glow ring -->
        <circle cx="150" cy="150" r="130" fill="none" stroke="url(#hg2)" stroke-width="1" opacity="0.3"/>
        <circle cx="150" cy="150" r="115" fill="none" stroke="url(#hg2)" stroke-width="0.5" opacity="0.2"/>

        <!-- Main diamond gem -->
        <g filter="url(#hglow)">
          <!-- Crown (top) -->
          <polygon points="150,30 220,110 150,90 80,110" fill="url(#hg1)" stroke="rgba(255,255,255,0.3)" stroke-width="0.5"/>
          <polygon points="150,30 220,110 185,70" fill="rgba(255,255,255,0.15)"/>
          <polygon points="150,30 80,110 115,70" fill="rgba(0,0,0,0.1)"/>

          <!-- Girdle (middle band) -->
          <polygon points="80,110 220,110 240,140 60,140" fill="url(#hg2)" stroke="rgba(255,255,255,0.2)" stroke-width="0.5"/>

          <!-- Pavilion (bottom) -->
          <polygon points="60,140 240,140 150,265" fill="url(#hg1)" stroke="rgba(255,255,255,0.2)" stroke-width="0.5"/>
          <polygon points="60,140 150,200 150,265" fill="rgba(0,0,0,0.15)"/>
          <polygon points="240,140 150,200 150,265" fill="rgba(255,255,255,0.1)"/>
          <polygon points="60,140 240,140 150,200" fill="rgba(255,255,255,0.08)"/>

          <!-- Facet highlights -->
          <polygon points="150,30 185,70 150,90" fill="rgba(255,255,255,0.4)"/>
          <polygon points="150,200 100,165 60,140" fill="rgba(255,255,255,0.08)"/>
          <polygon points="150,200 200,165 240,140" fill="rgba(0,0,0,0.05)"/>
        </g>

        <!-- Reflection overlay -->
        <ellipse cx="150" cy="150" rx="90" ry="110" fill="url(#hg3)"/>

        <!-- Decorative dots around -->
        <g fill="url(#hg2)" opacity="0.8">
          <circle cx="150" cy="15" r="4"/>
          <circle cx="200" cy="30" r="3"/>
          <circle cx="260" cy="90" r="3"/>
          <circle cx="270" cy="150" r="4"/>
          <circle cx="260" cy="210" r="3"/>
          <circle cx="200" cy="270" r="3"/>
          <circle cx="150" cy="285" r="4"/>
          <circle cx="100" cy="270" r="3"/>
          <circle cx="40" cy="210" r="3"/>
          <circle cx="30" cy="150" r="4"/>
          <circle cx="40" cy="90" r="3"/>
          <circle cx="100" cy="30" r="3"/>
        </g>
      </svg>
    </div>
  `;

  // Inject styles for the 3D rotation
  const style = document.createElement('style');
  style.textContent = `
    .hero-gem-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 800px;
    }
    .hero-gem-svg {
      width: 85%;
      height: 85%;
      animation: gem-rotate 8s ease-in-out infinite, gem-glow 4s ease-in-out infinite alternate;
      transform-style: preserve-3d;
      filter: drop-shadow(0 0 40px rgba(212, 103, 138, 0.6)) drop-shadow(0 0 80px rgba(201, 168, 64, 0.3));
    }
    @keyframes gem-rotate {
      0%   { transform: rotateY(0deg) rotateX(5deg) scale(1); }
      25%  { transform: rotateY(15deg) rotateX(8deg) scale(1.03); }
      50%  { transform: rotateY(0deg) rotateX(5deg) scale(1); }
      75%  { transform: rotateY(-15deg) rotateX(2deg) scale(1.03); }
      100% { transform: rotateY(0deg) rotateX(5deg) scale(1); }
    }
    @keyframes gem-glow {
      0%   { filter: drop-shadow(0 0 30px rgba(212, 103, 138, 0.5)) drop-shadow(0 0 60px rgba(201, 168, 64, 0.2)); }
      100% { filter: drop-shadow(0 0 60px rgba(212, 103, 138, 0.9)) drop-shadow(0 0 100px rgba(201, 168, 64, 0.5)); }
    }
  `;
  document.head.appendChild(style);
})();


/* ============================================================
   6. CATEGORY CARDS — Tilt effect on hover (desktop only)
   ============================================================ */
(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip touch devices

  document.querySelectorAll('.cat-card, .why-card, .review-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      const tiltX = dy * -6;
      const tiltY = dx * 6;
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ============================================================
   7. TICKER — Pause on hover
   ============================================================ */
(function initTicker() {
  const ticker = document.querySelector('.ticker');
  if (!ticker) return;

  ticker.addEventListener('mouseenter', () => { ticker.style.animationPlayState = 'paused'; });
  ticker.addEventListener('mouseleave', () => { ticker.style.animationPlayState = 'running'; });
})();


/* ============================================================
   8. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id  = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ============================================================
   9. OFFER SECTION — Hotbox parallax on scroll
   ============================================================ */
(function initOfferParallax() {
  const offerSection = document.querySelector('.offer');
  const hotbox = document.querySelector('.hotbox-box');
  if (!offerSection || !hotbox) return;

  window.addEventListener('scroll', () => {
    const rect = offerSection.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;

    const progress = 1 - rect.top / window.innerHeight;
    const shift = (progress - 0.5) * 20;
    hotbox.style.transform = `translateY(${-shift}px) rotate(${shift * 0.2}deg)`;
  }, { passive: true });
})();


/* ============================================================
   10. ACTIVE NAV HIGHLIGHT on scroll
   ============================================================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === `#${id}`) a.classList.add('active');
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));

  // Add active style
  const style = document.createElement('style');
  style.textContent = `
    .nav-links a.active { color: var(--pink-deep) !important; background: var(--pink-pale); }
    .navbar.scrolled .nav-links a.active { color: var(--pink-deep) !important; }
  `;
  document.head.appendChild(style);
})();


/* ============================================================
   11. CATEGORY JEWEL ICONS — subtle breathing animation
   ============================================================ */
(function initJewelBreath() {
  document.querySelectorAll('.cat-3d-jewel svg').forEach((svg, i) => {
    svg.style.animation = `jewel-breath ${3 + i * 0.3}s ease-in-out infinite ${i * 0.2}s`;
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes jewel-breath {
      0%, 100% { transform: scale(1) translateY(0); }
      50% { transform: scale(1.05) translateY(-3px); }
    }
  `;
  document.head.appendChild(style);
})();


/* ============================================================
   12. PERFORMANCE — Reduce animations on low-end / battery saver
   ============================================================ */
(function checkPerformance() {
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
    document.documentElement.style.setProperty('--ease', 'ease');
    document.querySelectorAll('[style*="animation"]').forEach(el => {
      el.style.animationDuration = '0.01ms';
    });
  }
})();

console.log('✦ Thulasi Jewellery — Shine more, save more ✦');
