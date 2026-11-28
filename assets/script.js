/* ============================================================
   刘星月 · Personal Homepage — interactions  v2
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Nav scroll state ---------- */
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Accordion (publications & projects) ---------- */
  document.querySelectorAll('.accordion').forEach(function (group) {
    group.querySelectorAll('.acc-head').forEach(function (head) {
      head.addEventListener('click', function () {
        var isOpen = head.getAttribute('aria-expanded') === 'true';
        group.querySelectorAll('.acc-head').forEach(function (h) {
          h.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) head.setAttribute('aria-expanded', 'true');
      });
    });
  });

  /* ---------- Project category filter ---------- */
  var projTabs = document.querySelectorAll('.proj-tab');
  var projItems = document.querySelectorAll('.acc-item[data-group]');
  projTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      projTabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var group = tab.getAttribute('data-group');
      projItems.forEach(function (item) {
        var show = group === 'all' || item.getAttribute('data-group') === group;
        item.classList.toggle('hidden', !show);
        var head = item.querySelector('.acc-head');
        if (head) head.setAttribute('aria-expanded', 'false');
      });
    });
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById('copyEmail');
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'xingyue.liu@foxmail.com';
      var hint = document.getElementById('copyHint');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          showToast('邮箱已复制：' + email);
          if (hint) hint.textContent = '已复制 ✓';
          setTimeout(function () { if (hint) hint.textContent = '点击复制'; }, 2400);
        }).catch(function () { fallbackCopy(email, hint); });
      } else {
        fallbackCopy(email, hint);
      }
    });
  }
  function fallbackCopy(text, hint, restoreText) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已复制：' + text);
      if (hint) hint.textContent = '已复制 ✓';
      setTimeout(function () { if (hint) hint.textContent = restoreText || '点击复制'; }, 2400);
    } catch (e) {
      showToast('复制失败，请手动选择');
    }
    document.body.removeChild(ta);
  }

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Active nav highlight ---------- */
  var sections = ['about', 'experience', 'publications', 'projects', 'capabilities', 'portfolio', 'social', 'impact', 'honors', 'contact'];
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id ? 'var(--red)' : '';
        });
      });
    }, { threshold: 0.3 });
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }
})();
