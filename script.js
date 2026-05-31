/* ============================================
   PORTFOLIO — script.js
   Author: Adityo Ario Nugroho
   ============================================ */

'use strict';

/* ============================================
   1. CUSTOM CURSOR
   ============================================ */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (cursor && cursorFollower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower via requestAnimationFrame
  function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  document.querySelectorAll('a, button, .project-card, .about-card, .tech-chip, .contact-channel').forEach(el => {
    el.addEventListener('mouseenter', () => cursorFollower.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hover'));
  });
}


/* ============================================
   2. PARTICLE BACKGROUND (Canvas)
   ============================================ */
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const PARTICLE_COUNT = 80;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      const palette = ['#7c3aed', '#06b6d4', '#a855f7', '#22d3ee', '#ec4899'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / maxDist) * 0.08;
          ctx.strokeStyle = '#7c3aed';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();


/* ============================================
   3. TYPED TEXT EFFECT
   ============================================ */
(function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const roles = [
    'Lulusan Teknik Industri',
    'Staff Administrasi',
    'Problem Solver',
    'Detail Oriented',
    'Fast Learner',
  ];
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      el.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIdx === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }
  setTimeout(type, 600);
})();


/* ============================================
   4. NAVBAR SCROLL EFFECT + ACTIVE LINK
   ============================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');
  const scrollProgress = document.getElementById('scrollProgress');
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');
  const scrollIndicator = document.getElementById('scrollIndicator');

  function onScroll() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;

    // Navbar glass effect
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll progress bar
    if (scrollProgress) {
      scrollProgress.style.width = ((scrollY / docH) * 100) + '%';
    }

    // Hide scroll indicator after first scroll
    if (scrollIndicator && scrollY > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    }

    // Active nav link
    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (scrollY >= top) currentSection = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === currentSection);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
    });

    // Close menu on link click
    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger && hamburger.classList.remove('active');
      navLinksContainer && navLinksContainer.classList.remove('open');
    }
  });
})();


/* ============================================
   5. ANIMATE ON SCROLL (custom AOS)
   ============================================ */
(function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for grid children
        const delay = entry.target.closest('.projects-grid, .about-cards, .timeline')
          ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
          : 0;
        setTimeout(() => {
          entry.target.classList.add('aos-visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
})();


/* ============================================
   6. COUNTER ANIMATION (Hero Stats)
   ============================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(update);
          } else {
            counter.textContent = target;
          }
        };
        requestAnimationFrame(update);
      });
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
})();


/* ============================================
   7. SKILL BARS ANIMATION
   ============================================ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill[data-width]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width + '%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(fill => observer.observe(fill));
})();


/* ============================================
   8. PROJECT FILTER
   ============================================ */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach((card, i) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        if (matches) {
          card.classList.remove('hidden');
          card.style.animationDelay = (i * 50) + 'ms';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();


/* ============================================
   9. CONTACT FORM VALIDATION + SUBMIT
   ============================================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  if (!form) return;

  const fields = {
    contactName:    { el: null, error: null, validate: v => v.trim().length >= 2 ? '' : 'Nama minimal 2 karakter.' },
    contactEmail:   { el: null, error: null, validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Masukkan email yang valid.' },
    contactSubject: { el: null, error: null, validate: v => v.trim().length >= 3 ? '' : 'Subjek minimal 3 karakter.' },
    contactMessage: { el: null, error: null, validate: v => v.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.' },
  };

  // Bind elements
  Object.keys(fields).forEach(id => {
    fields[id].el    = document.getElementById(id);
    fields[id].error = document.getElementById(id.replace('contact', '').toLowerCase() + 'Error');

    if (fields[id].el) {
      fields[id].el.addEventListener('input', () => validateField(id));
      fields[id].el.addEventListener('blur',  () => validateField(id));
    }
  });

  function validateField(id) {
    const field = fields[id];
    if (!field.el) return true;
    const val = field.el.value;
    const errMsg = field.validate(val);
    field.error && (field.error.textContent = errMsg);
    field.el.classList.toggle('error', errMsg !== '');
    return errMsg === '';
  }

  function validateAll() {
    return Object.keys(fields).map(id => validateField(id)).every(Boolean);
  }

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = 'Mengirim...';
    }

    // Simulate async send (replace with real fetch/EmailJS in production)
    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = 'Kirim Pesan';
      }
      // Clear errors
      Object.keys(fields).forEach(id => {
        fields[id].el && fields[id].el.classList.remove('error');
        fields[id].error && (fields[id].error.textContent = '');
      });
      showToast();
    }, 1500);
  });
})();


/* ============================================
   10. SMOOTH SCROLL FOR NAV LINKS
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ============================================
   11. HERO SECTION — MOUSE PARALLAX
   ============================================ */
(function initParallax() {
  const profileWrapper = document.querySelector('.profile-wrapper');
  if (!profileWrapper) return;

  let ticking = false;

  document.addEventListener('mousemove', (e) => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const xPercent = (e.clientX / window.innerWidth  - 0.5) * 12;
      const yPercent = (e.clientY / window.innerHeight - 0.5) * 12;
      profileWrapper.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
      ticking = false;
    });
    ticking = true;
  });

  document.addEventListener('mouseleave', () => {
    profileWrapper.style.transform = 'translate(0, 0)';
  });
})();


/* ============================================
   12. RIPPLE EFFECT ON BUTTONS
   ============================================ */
(function initRipple() {
  document.querySelectorAll('.btn-primary, .btn-ghost, .btn-submit, .btn-resume').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top  - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: ${x}px; top: ${y}px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out forwards;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Add ripple keyframe to document
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();


/* ============================================
   13. SECTION ENTRANCE GLOW EFFECT
   ============================================ */
(function initSectionGlow() {
  const sections = document.querySelectorAll('.section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'background 0.8s ease';
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(s => observer.observe(s));
})();


/* ============================================
   14. TECH CHIP HOVER — COLOR SPLASH
   ============================================ */
document.querySelectorAll('.tech-chip').forEach(chip => {
  chip.addEventListener('mouseenter', function() {
    this.style.setProperty('box-shadow', '0 0 20px rgba(124, 58, 237, 0.3)');
  });
  chip.addEventListener('mouseleave', function() {
    this.style.removeProperty('box-shadow');
  });
});


/* ============================================
   15. PROJECT CARD — TILT EFFECT
   ============================================ */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card');
  const isMobile = () => window.innerWidth < 768;

  cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
      if (isMobile()) return;
      const rect = this.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      const rotX = y * -8;
      const rotY = x *  8;
      this.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
      this.style.transition = 'transform 0.4s ease';
      setTimeout(() => this.style.transition = '', 400);
    });
  });
})();


/* ============================================
   16. INIT — Log greeting
   ============================================ */
console.log(
  '%c👋 Halo, Developer! %c\nDibuat dengan ❤️ oleh Adityo Ario Nugroho\nhttps://github.com/adityo',
  'color:#a855f7; font-size:18px; font-weight:bold;',
  'color:#94a3b8; font-size:13px;'
);
