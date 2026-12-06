import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const curtain = document.getElementById('intro-curtain');

  if (prefersReduced) {
    curtain?.classList.add('is-done');
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('is-revealed');
    });
    return;
  }

  // Brief, tasteful loading curtain
  window.setTimeout(() => {
    curtain?.classList.add('is-done');
  }, 420);

  // Hero Entrance Animation
  const heroItems = document.querySelectorAll('[data-hero-stagger]');
  const heroVisual = document.querySelector('[data-hero-visual]');

  if (heroItems.length) {
    gsap.fromTo(
      heroItems,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.32,
        ease: 'power3.out',
      }
    );
  }

  if (heroVisual) {
    gsap.fromTo(
      heroVisual,
      { y: 32, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        delay: 0.42,
        ease: 'power3.out',
      }
    );
  }

  // Scroll Reveal via IntersectionObserver (fast, zero layout thrash)
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // Subtle Hero Parallax on desktop
  const parallaxEl = document.querySelector('[data-parallax]');
  if (parallaxEl && window.innerWidth >= 960) {
    gsap.to(parallaxEl, {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }

  // Magnetic Buttons & Custom Cursor (Desktop fine pointer only)
  const finePointer =
    window.innerWidth >= 960 &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    initDesktopCursor();
    initMagneticButtons();
  }
}

function initMagneticButtons() {
  const els = document.querySelectorAll('[data-magnetic]');
  els.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

function initDesktopCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  let mouseX = -100;
  let mouseY = -100;
  let posX = -100;
  let posY = -100;
  let rafId = null;

  const render = () => {
    posX += (mouseX - posX) * 0.2;
    posY += (mouseY - posY) * 0.2;
    cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
    rafId = window.requestAnimationFrame(render);
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
      if (!rafId) rafId = window.requestAnimationFrame(render);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  document.addEventListener(
    'mouseover',
    (e) => {
      const target = e.target.closest('a, button, [role="button"]');
      cursor.classList.toggle('is-hovering', Boolean(target));
    },
    { passive: true }
  );
}
