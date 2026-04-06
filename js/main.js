/* ═══════════════════════════════════════════════════════
   ROMANTIC ANNIVERSARY WEBSITE — MAIN JAVASCRIPT
   All interactions, animations, effects
═══════════════════════════════════════════════════════ */

'use strict';

/* ── Helpers ──────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─────────────────────────────────────────────────────────
   1. FLOATING PARTICLES
───────────────────────────────────────────────────────── */
(function initParticles() {
  const layer = $('#particles-layer');
  const symbols = ['💗', '💕', '❤️', '💖', '✨', '🌸', '💓', '🌹', '💞', '⭐'];
  const COUNT = 28;

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size   = 14 + Math.random() * 18;
    const left   = Math.random() * 100;
    const dur    = 8 + Math.random() * 14;
    const delay  = Math.random() * 12;

    el.style.cssText = `
      font-size:${size}px;
      left:${left}%;
      animation-duration:${dur}s;
      animation-delay:${delay}s;
    `;
    layer.appendChild(el);
  }
})();

/* ─────────────────────────────────────────────────────────
   2. TYPING ANIMATION — hero title & sub
───────────────────────────────────────────────────────── */
(function initTyping() {
  const title   = $('#typing-title');
  const subEl   = $('#hero-sub');
  const titleTxt = 'Happy One Month Anniversary';
  const subTxt   = 'to my Malkin ❤️';

  let i = 0;
  let started = false;

  function typeTitle() {
    if (i < titleTxt.length) {
      title.textContent += titleTxt[i++];
      setTimeout(typeTitle, 70);
    } else {
      // After title done, reveal sub
      setTimeout(() => {
        subEl.textContent = subTxt;
        subEl.classList.add('visible');
      }, 400);
    }
  }

  // Start after a short delay
  setTimeout(() => { started = true; typeTitle(); }, 800);
})();

/* ─────────────────────────────────────────────────────────
   3. SPARKLE CANVAS
───────────────────────────────────────────────────────── */
const sparkleCanvas = $('#sparkle-canvas');
const ctx2d = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;
let sparkles = [];

function resizeCanvas() {
  if (!sparkleCanvas) return;
  sparkleCanvas.width  = window.innerWidth;
  sparkleCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnSparkle(x, y) {
  const count = 16;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 / count) * i + Math.random() * 0.4;
    const speed = 1.5 + Math.random() * 4;
    sparkles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      size: 3 + Math.random() * 5,
      color: ['#ff6b9d', '#ff8fab', '#ffb3d1', '#e63366', '#fff', '#ffe4ef'][Math.floor(Math.random() * 6)],
      life: 0.02 + Math.random() * 0.025,
    });
  }
}

function animateSparkles() {
  if (!ctx2d) return;
  ctx2d.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

  sparkles = sparkles.filter(s => s.alpha > 0);
  sparkles.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.12; // gravity
    s.alpha -= s.life;

    ctx2d.save();
    ctx2d.globalAlpha = Math.max(0, s.alpha);
    ctx2d.fillStyle = s.color;
    ctx2d.shadowBlur = 8;
    ctx2d.shadowColor = s.color;
    ctx2d.beginPath();
    ctx2d.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.restore();
  });

  requestAnimationFrame(animateSparkles);
}
animateSparkles();

// Global click sparkle
document.addEventListener('click', e => {
  spawnSparkle(e.clientX, e.clientY);
});

/* ─────────────────────────────────────────────────────────
   4. MEMORY PHOTO MODAL
───────────────────────────────────────────────────────── */
(function initMemoryModal() {
  const modal     = $('#memory-modal');
  const closeBtn  = $('#modal-close');
  const modalImg  = $('#modal-img');
  const modalMem  = $('#modal-memory');
  const sparklesEl = $('#modal-sparkles');

  function openModal(src, memory) {
    modalImg.src    = src;
    modalMem.textContent = memory;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    addModalSparkles();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    sparklesEl.innerHTML = '';
  }

  function addModalSparkles() {
    sparklesEl.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span');
      el.style.cssText = `
        position:absolute;
        font-size:${14 + Math.random()*14}px;
        top:${Math.random()*100}%;
        left:${Math.random()*100}%;
        animation:lovePulse ${1.5 + Math.random()*2}s ease-in-out infinite;
        animation-delay:${Math.random()*2}s;
        opacity:0.7;
      `;
      el.textContent = ['✨','💫','⭐','🌟','💕'][Math.floor(Math.random()*5)];
      sparklesEl.appendChild(el);
    }
  }

  // Photo cards in heart collage
  $$('.hc-photo').forEach(photo => {
    photo.addEventListener('click', function(e) {
      const src    = this.dataset.src;
      const memory = this.dataset.memory;
      spawnSparkle(e.clientX, e.clientY);
      openModal(src, memory);
    });
  });

  // Gallery items
  $$('.gallery-item').forEach(item => {
    item.addEventListener('click', function(e) {
      const src    = this.dataset.src;
      const memory = this.dataset.memory;
      spawnSparkle(e.clientX, e.clientY);
      openModal(src, memory);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ─────────────────────────────────────────────────────────
   5. LOVE NOTES FLIP CARDS
───────────────────────────────────────────────────────── */
(function initNoteCards() {
  $$('.note-card').forEach(card => {
    card.addEventListener('click', function(e) {
      this.classList.toggle('flipped');
      spawnSparkle(e.clientX, e.clientY);
    });
  });
})();

/* ─────────────────────────────────────────────────────────
   6. FLOATING LOVE NOTES (hero icons)
───────────────────────────────────────────────────────── */
(function initFloatingLoveNotes() {
  const toast = $('#love-toast');

  $$('.love-note').forEach(note => {
    note.addEventListener('click', function(e) {
      e.stopPropagation();
      const msg = this.dataset.msg;
      showToast(msg);
      spawnSparkle(e.clientX, e.clientY);

      // Burst animation
      this.style.transform = 'scale(2)';
      this.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => {
        this.style.transform = '';
        this.style.transition = '';
      }, 400);
    });
  });

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove('hidden');
    // Force reflow
    void toast.offsetWidth;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.classList.add('hidden'), 500);
    }, 2800);
  }
})();

/* ─────────────────────────────────────────────────────────
   7. SURPRISE BUTTON
───────────────────────────────────────────────────────── */
(function initSurprise() {
  const btn     = $('#surprise-btn');
  const reveal  = $('#surprise-reveal');
  const burst   = $('#surprise-burst');
  let opened = false;

  btn.addEventListener('click', function(e) {
    if (opened) return;
    opened = true;

    spawnSparkle(e.clientX, e.clientY);

    // Heart burst animation
    heartBurst(burst);

    // Show letter
    reveal.classList.remove('hidden');

    // Scroll to it smoothly
    setTimeout(() => {
      reveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);

    // Change button
    btn.innerHTML = '<span class="btn-icon">💕</span><span>Surprise Revealed!</span>';
    btn.style.cursor = 'default';
    btn.disabled = true;

    // More sparkles
    setTimeout(() => { for (let i = 0; i < 6; i++) spawnSparkle(Math.random()*window.innerWidth, Math.random()*window.innerHeight*0.5 + window.innerHeight*0.3); }, 500);
  });

  function heartBurst(container) {
    container.innerHTML = '';
    const emojis = ['❤️','💕','💖','💗','💓','🌹','✨','💞','💝'];
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const dist  = 80 + Math.random() * 180;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `
        position:absolute;
        font-size:${16 + Math.random()*20}px;
        top:50%; left:50%;
        transform:translate(-50%,-50%);
        animation:burstOut 1.2s ease-out forwards;
        animation-delay:${Math.random()*0.3}s;
        --tx:${tx}px;
        --ty:${ty}px;
        pointer-events:none;
        z-index:10;
      `;
      container.appendChild(el);
    }

    // Inject keyframe dynamically if not present
    if (!document.getElementById('burst-style')) {
      const s = document.createElement('style');
      s.id = 'burst-style';
      s.textContent = `
        @keyframes burstOut {
          0%   { transform:translate(-50%,-50%) scale(0); opacity:1; }
          60%  { opacity:1; }
          100% { transform:translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.2); opacity:0; }
        }
      `;
      document.head.appendChild(s);
    }

    setTimeout(() => { container.innerHTML = ''; }, 2000);
  }
})();

/* ─────────────────────────────────────────────────────────
   8. SCROLL REVEAL (Intersection Observer)
───────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stagger children if any
        const children = entry.target.querySelectorAll('.scroll-reveal');
        children.forEach((child, idx) => {
          setTimeout(() => child.classList.add('revealed'), idx * 120);
        });
      }
    });
  }, { threshold: 0.12 });

  $$('.scroll-reveal').forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────────────────
   9. MUSIC TOGGLE
───────────────────────────────────────────────────────── */
(function initMusic() {
  const btn    = $('#music-btn');
  const audio  = $('#bg-music');
  let playing  = false;
  let triedAutoplay = false;

  // Try autoplay on first user interaction
  document.addEventListener('click', function tryAutoplay() {
    if (!triedAutoplay) {
      triedAutoplay = true;
      audio.volume = 0.25;
      audio.play().then(() => {
        playing = true;
        btn.classList.add('playing');
        btn.querySelector('.music-label').textContent = 'Music ♪';
      }).catch(() => {
        // autoplay blocked — that's fine, user can toggle
      });
    }
  }, { once: true });

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (playing) {
      audio.pause();
      playing = false;
      btn.classList.remove('playing');
      btn.querySelector('.music-label').textContent = 'Music';
    } else {
      audio.volume = 0.25;
      audio.play().then(() => {
        playing = true;
        btn.classList.add('playing');
        btn.querySelector('.music-label').textContent = 'Music ♪';
      }).catch(() => {});
    }
  });
})();

/* ─────────────────────────────────────────────────────────
   10. HEART COLLAGE — entrance animation
───────────────────────────────────────────────────────── */
(function initHeartEntrance() {
  const photos = $$('.hc-photo');
  photos.forEach((photo, i) => {
    photo.style.opacity = '0';
    photo.style.transform = 'scale(0.4) rotate(10deg)';
    photo.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';

    setTimeout(() => {
      photo.style.opacity = '1';
      photo.style.transform = 'scale(1) rotate(0)';
    }, 1200 + i * 200);
  });
})();

/* ─────────────────────────────────────────────────────────
   11. NOTE SECTION — fade-in lines
───────────────────────────────────────────────────────── */
(function initNoteReveal() {
  const noteEl = $('#note-text');
  if (!noteEl) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const paras = noteEl.querySelectorAll('p, br');
      paras.forEach((p, i) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(16px)';
        p.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        setTimeout(() => {
          p.style.opacity = '1';
          p.style.transform = 'translateY(0)';
        }, i * 160);
      });
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  observer.observe(noteEl);
})();

/* ─────────────────────────────────────────────────────────
   12. SMOOTH SECTION DIVIDERS — add ambient glow on scroll
───────────────────────────────────────────────────────── */
(function initAmbientGlow() {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        document.body.style.setProperty('--scroll-y', y + 'px');
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* ─────────────────────────────────────────────────────────
   13. RANDOM AMBIENT HEART POPUPS (every ~6s)
───────────────────────────────────────────────────────── */
(function initAmbientMessages() {
  const messages = [
    "You are my favorite person 💖",
    "Tere bina sab adhoora hai 💗",
    "Tu meri duniya hai 🌍💕",
    "Every moment with you is special ✨",
    "I'm lucky to have you ❤️",
    "Har pal tere saath jeena chahta hun 💞",
    "Smile karo, bahut cute lagti ho 😊💕",
    "Meri khushi ka sabse bada zariya tu hai 🌸"
  ];

  const toast = $('#love-toast');
  let idx = 0;

  function showAmbient() {
    // Only if no toast is currently showing
    if (!toast.classList.contains('show') && document.hasFocus()) {
      const msg = messages[idx % messages.length];
      idx++;
      toast.textContent = msg;
      toast.classList.remove('hidden');
      void toast.offsetWidth;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 500);
      }, 3000);
    }
    setTimeout(showAmbient, 7000 + Math.random() * 5000);
  }

  setTimeout(showAmbient, 10000);
})();

/* ─────────────────────────────────────────────────────────
   14. TOUCH SUPPORT — add sparkles on touch
───────────────────────────────────────────────────────── */
document.addEventListener('touchstart', e => {
  if (e.touches.length > 0) {
    spawnSparkle(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

/* ─────────────────────────────────────────────────────────
   15. CURSOR TRAIL (desktop only)
───────────────────────────────────────────────────────── */
(function initCursorTrail() {
  if ('ontouchstart' in window) return; // skip on touch devices

  const trailEmoji = ['💕', '✨', '💗', '⭐'];
  let lastX = -1, lastY = -1;
  let throttle = 0;

  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - throttle < 100) return;
    throttle = now;

    if (Math.abs(e.clientX - lastX) < 10 && Math.abs(e.clientY - lastY) < 10) return;
    lastX = e.clientX; lastY = e.clientY;

    const el = document.createElement('span');
    el.textContent = trailEmoji[Math.floor(Math.random() * trailEmoji.length)];
    el.style.cssText = `
      position:fixed;
      pointer-events:none;
      z-index:9998;
      font-size:${12 + Math.random()*10}px;
      left:${e.clientX}px;
      top:${e.clientY}px;
      transform:translate(-50%,-50%);
      animation:trailFade 0.9s ease forwards;
      user-select:none;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  });

  // Inject trail keyframe
  const s = document.createElement('style');
  s.textContent = `
    @keyframes trailFade {
      0%   { opacity:1; transform:translate(-50%,-50%) scale(1); }
      100% { opacity:0; transform:translate(-50%,-120%) scale(0.3); }
    }
  `;
  document.head.appendChild(s);
})();

console.log('💖 Happy One Month Anniversary, Yashika! 💖');
