/**
 * School Theme — main.js
 * Mobile menu toggle, Mega-menu (desktop hover), Reveal animations, Testimonials slider controls
 */
(function () {
  'use strict';

  function initTestimonialsSlider() {
    var controls = document.querySelectorAll('.testimonials .slide-control');
    if (!controls.length) return;

    controls.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var section = btn.closest('.testimonials');
        var track = section && section.querySelector('.testimonials__track');
        if (!track) return;
        var delta = btn.getAttribute('data-slide') === 'prev' ? -track.clientWidth : track.clientWidth;
        track.scrollBy({ left: delta, behavior: 'smooth' });
      });
    });
  }

  function initMenu() {
    var menuToggle = document.querySelector('.menu-toggle');
    var primaryNav = document.getElementById('primary-navigation');
    if (menuToggle && primaryNav) {
      menuToggle.addEventListener('click', function () {
        var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !expanded);
        primaryNav.classList.toggle('is-open', !expanded);
      });
    }
  }

  function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
  }

  function initFullscreenMenu() {
    var menuToggle = document.querySelector('.site-header__toggle-menu');
    var body = document.body;
    var header = document.querySelector('.site-header');
    var overlay = document.getElementById('main-navigation');

    if (menuToggle) {
      menuToggle.addEventListener('click', function () {
        var isOpening = !body.classList.contains('menu-is-open');
        var scrollbarWidth = 0;

        if (isOpening) {
          scrollbarWidth = getScrollbarWidth();
          if (scrollbarWidth > 0) {
            body.style.paddingRight = scrollbarWidth + 'px';
            if (header) header.style.paddingRight = scrollbarWidth + 'px';
          }
          body.classList.add('menu-is-open');
        } else {
          body.classList.remove('menu-is-open');
          body.style.paddingRight = '';
          if (header) header.style.paddingRight = '';
        }

        menuToggle.setAttribute('aria-expanded', isOpening);
        if (overlay) {
          overlay.setAttribute('aria-hidden', !isOpening);
        }
      });
    }
  }

  function initReveal() {
    var elements = document.querySelectorAll('.reveal-hidden');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { rootMargin: '0px 0px -50px 0px', threshold: 0 }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function init() {
    initMenu();
    initFullscreenMenu();
    initReveal();
    initTestimonialsSlider();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
