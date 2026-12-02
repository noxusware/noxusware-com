(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var onScroll = function () {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('is-scrolled', y > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var hero = document.querySelector('.hero');
  if (hero && !reduced) {
    var spot = document.createElement('div');
    spot.className = 'hero-spot';
    hero.appendChild(spot);
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width) * 100;
      var y = ((e.clientY - r.top) / r.height) * 100;
      spot.style.background = 'radial-gradient(30% 40% at ' + x + '% ' + y + '%, rgba(244,121,32,.16), transparent 70%)';
    });
  }

  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduced) {
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    var ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var root = document.documentElement;
    var mx = window.innerWidth / 2;
    var my = window.innerHeight / 2;
    var rx = mx;
    var ry = my;
    var seen = false;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        rx = mx;
        ry = my;
        root.classList.add('cursor-on');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', function () { root.classList.remove('cursor-on'); });
    document.addEventListener('mouseenter', function () { if (seen) root.classList.add('cursor-on'); });

    var interactive = 'a, button, input, textarea, select, .cell, .quote, .plan-card';
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest && e.target.closest(interactive)) ring.classList.add('is-hover');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest && e.target.closest(interactive)) ring.classList.remove('is-hover');
    });

    (function tick() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(tick);
    })();
  }

  var reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(reveals, function (el) { revealObserver.observe(el); });
  }

  var tabList = document.querySelector('.tab-list');
  if (tabList) {
    var tabs = Array.prototype.slice.call(tabList.querySelectorAll('.tab'));
    var selectTab = function (tab) {
      tabs.forEach(function (t) {
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panel) panel.classList.toggle('is-active', on);
      });
    };
    tabList.addEventListener('click', function (e) {
      var tab = e.target.closest('.tab');
      if (tab) selectTab(tab);
    });
    tabList.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); next.focus(); selectTab(next); }
    });
    tabs.forEach(function (t, i) { t.tabIndex = i === 0 ? 0 : -1; });
  }

  var wireDisclosure = function (root, itemSel, headSel, toggleSel) {
    if (!root) return;
    root.addEventListener('click', function (e) {
      var head = e.target.closest(headSel);
      if (!head || !root.contains(head)) return;
      var item = head.parentElement;
      var isOpen = item.classList.contains('open');

      Array.prototype.forEach.call(root.querySelectorAll(itemSel), function (other) {
        if (other === item) return;
        other.classList.remove('open');
        var oh = other.querySelector(headSel);
        if (oh) oh.setAttribute('aria-expanded', 'false');
        var ot = toggleSel && other.querySelector(toggleSel);
        if (ot) ot.textContent = 'OPEN';
      });

      item.classList.toggle('open', !isOpen);
      head.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      var toggle = toggleSel && item.querySelector(toggleSel);
      if (toggle) toggle.textContent = isOpen ? 'OPEN' : 'CLOSE';
    });
  };

  wireDisclosure(document.getElementById('acc'), '.acc-item', '.acc-head', '.acc-toggle');
  wireDisclosure(document.querySelector('.faq'), '.faq-item', '.faq-q', null);

  var rotate = document.getElementById('rotate');
  if (rotate) {
    rotate.addEventListener('click', function () { rotate.style.display = 'none'; });
  }
})();
