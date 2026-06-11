/* ============================================
   TORTAS DEL DEIVI - MAIN.JS
   Animations, Interactions, and DOM Logic
   ============================================ */

(function() {
  'use strict';

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  function safe(fn, name) {
    try {
      fn();
    } catch (error) {
      console.warn(`Error in ${name}:`, error);
    }
  }

  // ============================================
  // INITIALIZATION SEQUENCE
  // ============================================

  function initSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;

    // CSS animation handles fade-out
    setTimeout(() => {
      splash.style.pointerEvents = 'none';
    }, 2800);
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    // Hamburger menu toggle
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
      });
    }

    // Close menu on link click
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu) {
          navMenu.classList.remove('active');
        }
      });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    if (!reveals.length) return;

    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    reveals.forEach((reveal) => {
      observer.observe(reveal);
    });

    // Safety timeout: reveal anything still hidden after 6s
    setTimeout(() => {
      reveals.forEach((reveal) => {
        if (!reveal.classList.contains('active')) {
          reveal.classList.add('active');
        }
      });
    }, 6000);
  }

  function initImageReveal() {
    const images = document.querySelectorAll('.section-image');

    if (!images.length) return;

    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    images.forEach((image) => {
      observer.observe(image);
    });
  }

  function initGSAPAnimations() {
    // Check if GSAP is available
    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded');
      return;
    }

    // Register ScrollTrigger plugin
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Parallax effect on hero
      gsap.to('.hero-gradient', {
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
        y: 100,
        opacity: 0.8,
      });

      // Stagger menu cards on scroll
      gsap.to('.menu-card', {
        scrollTrigger: {
          trigger: '.menu-grid',
          start: 'top center',
          once: true,
        },
        duration: 0.6,
        y: 0,
        opacity: 1,
        stagger: 0.1,
      });

      // Stagger value cards
      gsap.to('.value-card', {
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top center',
          once: true,
        },
        duration: 0.6,
        scale: 1,
        opacity: 1,
        stagger: 0.08,
      });
    }

    // Hero logo float animation
    gsap.to('.hero-logo', {
      y: -30,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  function initSmoothScroll() {
    // Smooth scroll for anchor links (native CSS handles most of it)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function initButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach((btn) => {
      btn.addEventListener('mouseenter', function () {
        if (typeof gsap !== 'undefined') {
          gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            overwrite: 'auto',
          });
        }
      });

      btn.addEventListener('mouseleave', function () {
        if (typeof gsap !== 'undefined') {
          gsap.to(this, {
            scale: 1,
            duration: 0.3,
            overwrite: 'auto',
          });
        }
      });
    });
  }

  function initCardHovers() {
    const cards = document.querySelectorAll('.value-card, .menu-card, .hours-card');

    cards.forEach((card) => {
      card.addEventListener('mouseenter', function () {
        if (typeof gsap !== 'undefined') {
          gsap.to(this, {
            boxShadow: '0 15px 40px rgba(198, 40, 40, 0.2)',
            duration: 0.3,
            overwrite: 'auto',
          });
        }
      });

      card.addEventListener('mouseleave', function () {
        if (typeof gsap !== 'undefined') {
          gsap.to(this, {
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
            duration: 0.3,
            overwrite: 'auto',
          });
        }
      });
    });
  }

  function initCTATracking() {
    // Track CTA clicks (optional analytics)
    const ctaButtons = document.querySelectorAll(
      'a[href*="wa.link"], a[href*="ubereats"], a[href*="rappi"]'
    );

    ctaButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        const platform = this.href.includes('whatsapp') || this.href.includes('wa.link')
          ? 'whatsapp'
          : this.href.includes('ubereats')
          ? 'ubereats'
          : 'rappi';

        // Log to console (could send to analytics service)
        console.log(`CTA clicked: ${platform}`);
      });
    });
  }

  // ============================================
  // DOM READY - RUN ALL INITS
  // ============================================

  document.addEventListener('DOMContentLoaded', () => {
    safe(initSplash, 'initSplash');
    safe(initNavbar, 'initNavbar');
    safe(initScrollReveal, 'initScrollReveal');
    safe(initImageReveal, 'initImageReveal');
    safe(initGSAPAnimations, 'initGSAPAnimations');
    safe(initSmoothScroll, 'initSmoothScroll');
    safe(initButtonInteractions, 'initButtonInteractions');
    safe(initCardHovers, 'initCardHovers');
    safe(initCTATracking, 'initCTATracking');
  });

  // ============================================
  // GLOBAL ERROR HANDLER
  // ============================================

  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
  });
})();
