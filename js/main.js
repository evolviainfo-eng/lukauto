/* =====================================================================
   LUKAUTO — interactions
   Lenis smooth scroll · staggered reveals · smooth FAQ · form · call bar
   ===================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAV_H = 74;

  /* ---------- Lenis smooth scroll ---------- */
  var lenis = null;
  if (!reduce && typeof Lenis !== 'undefined' && window.innerWidth > 768) {
    lenis = new Lenis({
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  /* ---------- Smooth in-page anchor scroll ---------- */
  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -(NAV_H + 6), duration: 1.15 });
    } else {
      var y = target.getBoundingClientRect().top + window.pageYOffset - (NAV_H + 6);
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, '', id);
    });
  });

  /* ---------- Nav condense on scroll ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.pageYOffset > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Staggered reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  // per-group stagger: siblings sharing a parent animate in sequence
  var groups = new Map();
  reveals.forEach(function (el) {
    var p = el.parentElement;
    if (!groups.has(p)) groups.set(p, 0);
    var i = groups.get(p);
    el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
    groups.set(p, i + 1);
  });

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Subtle hero parallax ---------- */
  var callcard = document.querySelector('.callcard');
  if (callcard && lenis) {
    lenis.on('scroll', function (e) {
      var y = e.animatedScroll || window.pageYOffset;
      if (y < 900) callcard.style.transform = 'translateY(' + (y * -0.045) + 'px)';
    });
  }

  /* ---------- Magnetic buttons (desktop pointer only) ---------- */
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.btn--ink, .btn--accent').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + mx * 0.14 + 'px,' + (my * 0.18 - 2) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- FAQ accordion (smooth, exclusive) ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.acc__item'));
  items.forEach(function (item) {
    item.classList.add('js-acc');
    var summary = item.querySelector('summary');
    var body = item.querySelector('.acc__body');
    body.style.height = '0px';
    body.style.transition = reduce ? 'none' : 'height .42s cubic-bezier(.16,1,.3,1)';

    summary.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = item.hasAttribute('open');
      if (isOpen) { close(item); return; }
      // exclusive: close siblings
      items.forEach(function (other) { if (other !== item && other.hasAttribute('open')) close(other); });
      open(item);
    });

    function open(it) {
      var b = it.querySelector('.acc__body');
      it.setAttribute('open', '');
      var h = b.scrollHeight;
      b.style.height = '0px';
      requestAnimationFrame(function () { b.style.height = h + 'px'; });
      b.addEventListener('transitionend', function te() {
        b.style.height = 'auto';
        b.removeEventListener('transitionend', te);
      });
    }
    function close(it) {
      var b = it.querySelector('.acc__body');
      b.style.height = b.scrollHeight + 'px';
      requestAnimationFrame(function () { b.style.height = '0px'; });
      b.addEventListener('transitionend', function te() {
        it.removeAttribute('open');
        b.removeEventListener('transitionend', te);
      });
    }
  });

  /* ---------- Registration form ----------
     Works with zero backend via a pre-filled email (mailto).
     To collect submissions automatically instead, create a free form at
     formspree.io and paste its endpoint below — the JS will POST to it.      */
  var FORMSPREE_ENDPOINT = ''; // e.g. 'https://formspree.io/f/abcdwxyz'
  var MAIL_TO = 'lukauto78@gmail.com';

  // localized string lookup (falls back to LT)
  function t(key) {
    var lang = window.LUKAUTO_LANG || 'lt';
    var dict = (window.LUKAUTO_I18N && window.LUKAUTO_I18N.dict) || {};
    return (dict[lang] && dict[lang][key]) || (dict.lt && dict.lt[key]) || key;
  }

  var form = document.getElementById('reg-form');
  if (form) {
    var statusEl = document.getElementById('form-status');
    var submitBtn = form.querySelector('.form__submit');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      statusEl.className = 'form__status';
      statusEl.textContent = '';

      var name = form.name.value.trim();
      var phone = form.phone.value.trim();

      // validation
      var firstInvalid = null;
      [form.name, form.phone].forEach(function (f) {
        var bad = !f.value.trim();
        f.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && !firstInvalid) firstInvalid = f;
      });
      if (phone && phone.replace(/[^0-9]/g, '').length < 8) {
        form.phone.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = form.phone;
      }
      if (firstInvalid) {
        statusEl.className = 'form__status err';
        statusEl.textContent = t('form.errMsg');
        firstInvalid.focus();
        return;
      }

      var data = {
        Vardas: name,
        Telefonas: phone,
        Automobilis: form.car.value.trim() || '—',
        Paslauga: form.service.value,
        Zinute: form.message.value.trim() || '—'
      };

      if (FORMSPREE_ENDPOINT) {
        submitBtn.disabled = true;
        submitBtn.querySelector('.form__submit-txt').textContent = t('form.sending');
        fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (r.ok) {
            form.reset();
            statusEl.className = 'form__status ok';
            statusEl.textContent = t('form.okSent');
          } else { throw new Error('bad'); }
        }).catch(function () {
          statusEl.className = 'form__status err';
          statusEl.textContent = t('form.failSend');
        }).finally(function () {
          submitBtn.disabled = false;
          submitBtn.querySelector('.form__submit-txt').textContent = t('form.submit');
        });
      } else {
        // mailto fallback — opens a pre-filled email
        var subject = 'Registracija remontui — ' + name;
        var bodyLines = [
          'Vardas: ' + data.Vardas,
          'Telefonas: ' + data.Telefonas,
          'Automobilis: ' + data.Automobilis,
          'Paslauga: ' + data.Paslauga,
          '',
          'Kas negerai:',
          data.Zinute
        ].join('\n');
        var href = 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(bodyLines);
        window.location.href = href;
        statusEl.className = 'form__status ok';
        statusEl.textContent = t('form.okMailto');
      }
    });

    // clear invalid flag as the user types
    ['name', 'phone'].forEach(function (n) {
      form[n].addEventListener('input', function () { form[n].setAttribute('aria-invalid', 'false'); });
    });
  }

  /* ---------- Year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

})();
