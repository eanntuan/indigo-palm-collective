// Shared site enhancements. Each block is independent and fails quietly.
(function () {
  var d = document, de = d.documentElement, path = location.pathname;
  var NOFAB = /^\/(booking-flow|pay|checkout|admin|book-direct)/.test(path);
  var NOFORM = /^\/(booking-flow|checkout|admin|pay)/.test(path);
  function el(tag, attrs, html) { var n = d.createElement(tag); for (var k in (attrs || {})) n.setAttribute(k, attrs[k]); if (html) n.innerHTML = html; return n; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  function ready(fn) { d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', fn) : fn(); }

  // Dark mode: apply as early as possible
  if (store('ip_theme') === 'dark') de.classList.add('ip-dark');

  ready(function () {
    var main = d.querySelector('main, article, [role=main]') || (d.querySelector('h1') || {}).parentElement;

    // Skip to content
    if (main) {
      if (!main.id) main.id = 'main-content';
      var skip = el('a', { class: 'ip-skip', href: '#' + main.id }, 'Skip to content');
      d.body.insertBefore(skip, d.body.firstChild);
    }

    // Scroll progress bar
    var bar = el('div', { class: 'ip-progress', 'aria-hidden': 'true' });
    d.body.appendChild(bar);

    // Back to top + floating contact
    var top = el('button', { class: 'ip-fab ip-top', type: 'button', 'aria-label': 'Back to top' }, '&uarr;');
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var contact = el('a', { class: 'ip-fab ip-contact', href: 'mailto:indigopalmco@gmail.com?subject=Question%20about%20a%20stay', 'aria-label': 'Email us' }, 'Questions? Email us');
    contact.addEventListener('click', function () { window.gtag && gtag('event', 'floating_contact_click', { page: path }); });
    if (!NOFAB) { d.body.appendChild(top); d.body.appendChild(contact); }
    if (d.querySelector('.mobile-cta, .mobile-cta-bar, [class*="sticky-cta"]')) de.classList.add('ip-has-sticky');
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var h = de.scrollHeight - innerHeight, y = pageYOffset;
        bar.style.width = (h > 0 ? Math.min(100, y / h * 100) : 0) + '%';
        top.classList.toggle('show', y > 700);
        ticking = false;
      });
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // Cookie notice (informational; analytics are not gated)
    if (!store('ip_cookie_ok') && !NOFAB) {
      var cb = el('div', { class: 'ip-cookie', role: 'region', 'aria-label': 'Cookie notice' },
        '<span>We use cookies for analytics so we can see which pages help guests. <a href="/privacy/">Privacy</a></span>');
      var ok = el('button', { class: 'ip-btn primary', type: 'button' }, 'Got it');
      ok.addEventListener('click', function () { store('ip_cookie_ok', '1'); cb.remove(); de.classList.remove('ip-has-cookie'); });
      cb.appendChild(ok); d.body.appendChild(cb); de.classList.add('ip-has-cookie');
    }

    // Nav tools: search + dark mode
    var menu = d.getElementById('navMenu');
    var sBtn = el('button', { class: 'ip-tool', type: 'button', 'aria-label': 'Search the site' }, '&#128269;');
    var tBtn = el('button', { class: 'ip-tool', type: 'button', 'aria-label': 'Toggle dark mode', 'aria-pressed': de.classList.contains('ip-dark') }, de.classList.contains('ip-dark') ? '&#9728;' : '&#9790;');
    if (menu && !NOFORM) {
      var li = el('li', { class: 'ip-tools' }); li.appendChild(sBtn); li.appendChild(tBtn);
      var cta = menu.querySelector(':scope > .nav-cta'); cta ? menu.insertBefore(li, cta) : menu.appendChild(li);
    } else if (!NOFAB) {
      sBtn.className = 'ip-fab ip-top show'; sBtn.style.cssText = 'left:68px;background:#fff;color:#2C2C2C'; d.body.appendChild(sBtn);
    }
    function keepBgPhotos() {
      d.querySelectorAll('body *').forEach(function (n) {
        if (n.classList.contains('ip-keep') || (n.parentElement && n.parentElement.closest('.ip-keep'))) return;
        if (/url\(/.test(getComputedStyle(n).backgroundImage)) n.classList.add('ip-keep');
      });
    }
    if (de.classList.contains('ip-dark')) keepBgPhotos();
    tBtn.addEventListener('click', function () {
      var on = de.classList.toggle('ip-dark'); store('ip_theme', on ? 'dark' : 'light'); if (on) keepBgPhotos();
      tBtn.innerHTML = on ? '&#9728;' : '&#9790;'; tBtn.setAttribute('aria-pressed', on);
    });

    // Search overlay (index at /search-index.json)
    var ov = el('div', { class: 'ip-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search' });
    ov.innerHTML = '<div class="ip-panel"><input type="search" placeholder="Search stays, guides, restaurants..." aria-label="Search"><ul class="ip-results"></ul></div>';
    d.body.appendChild(ov);
    var input = ov.querySelector('input'), list = ov.querySelector('.ip-results'), idx = null, lastFocus = null, searchTimer = null;
    function openSearch() {
      lastFocus = d.activeElement; ov.classList.add('open'); input.focus();
      if (!idx) fetch('/search-index.json').then(function (r) { return r.json(); }).then(function (j) { idx = j; render(); }).catch(function () { idx = []; render(); });
    }
    function closeAll() { var was = ov.classList.contains('open'); ov.classList.remove('open'); if (was && lastFocus) lastFocus.focus(); }
    function render() {
      var q = input.value.trim().toLowerCase(); list.innerHTML = '';
      if (!idx) return;
      if (!q) { list.innerHTML = '<li class="ip-empty">Try "hot tub", "Coachella" or "golf".</li>'; return; }
      var words = q.split(/\s+/);
      var hits = idx.map(function (p) {
        var t = (p.t || '').toLowerCase(), s = (p.d || '').toLowerCase(), score = 0;
        words.forEach(function (w) { if (t.indexOf(w) > -1) score += 3; if (s.indexOf(w) > -1) score += 1; if (p.u.indexOf(w) > -1) score += 1; });
        return { p: p, score: score };
      }).filter(function (x) { return x.score > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 8);
      if (!hits.length) { list.innerHTML = '<li class="ip-empty">No matches. Try a different word.</li>'; return; }
      hits.forEach(function (h) {
        var li = d.createElement('li'), a = d.createElement('a'), b = d.createElement('b'), s = d.createElement('span');
        a.href = h.p.u; b.textContent = h.p.t; s.textContent = (h.p.d || '').slice(0, 110);
        a.appendChild(b); a.appendChild(s); li.appendChild(a); list.appendChild(li);
      });
      clearTimeout(searchTimer); searchTimer = setTimeout(function () { window.gtag && gtag('event', 'site_search', { search_term: q }); }, 800);
    }
    sBtn.addEventListener('click', openSearch);
    input.addEventListener('input', render);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeAll(); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeAll(); closeConfirm(); }
      if (e.key === 'Tab') {
        var o = ov.classList.contains('open') ? ov : cm.classList.contains('open') ? cm : null;
        if (o) { var f = o.querySelectorAll('input,button,a[href]'); if (f.length) { var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); } } }
      }
      var tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); openSearch(); }
    });

    // Confirmation modal: ipConfirm(msg) -> Promise<boolean>; any [data-confirm] link/button uses it
    var cm = el('div', { class: 'ip-overlay', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'ip-cm-msg' });
    cm.innerHTML = '<div class="ip-panel" style="max-width:420px;margin-top:12vh"><p id="ip-cm-msg" class="ip-cm-msg" style="margin:0;font-size:16px;line-height:1.5"></p><div class="ip-modal-actions"><button class="ip-btn ip-cm-no" type="button">Cancel</button><button class="ip-btn primary ip-cm-yes" type="button">Continue</button></div></div>';
    d.body.appendChild(cm);
    var resolver = null;
    var cmFocus = null;
    function closeConfirm() { var was = cm.classList.contains('open'); cm.classList.remove('open'); if (resolver) { resolver(false); resolver = null; } if (was && cmFocus) cmFocus.focus(); }
    window.ipConfirm = function (msg) {
      cmFocus = d.activeElement; cm.querySelector('.ip-cm-msg').textContent = msg; cm.classList.add('open'); cm.querySelector('.ip-cm-yes').focus();
      return new Promise(function (res) { resolver = res; });
    };
    cm.querySelector('.ip-cm-yes').addEventListener('click', function () { cm.classList.remove('open'); resolver && resolver(true); resolver = null; cmFocus && cmFocus.focus(); });
    cm.querySelector('.ip-cm-no').addEventListener('click', closeConfirm);
    d.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-confirm]'); if (!t || t.dataset.ipOk) return;
      e.preventDefault();
      ipConfirm(t.getAttribute('data-confirm')).then(function (yes) { if (yes) { t.dataset.ipOk = '1'; t.click(); } });
    });

    // Copy to clipboard: [data-ip-copy="text"] gets a button; blog share row gets "Copy link"
    function copyBtn(text, label) {
      var b = el('button', { class: 'ip-copy', type: 'button' }, label || 'Copy');
      b.addEventListener('click', function () {
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () {
          b.textContent = 'Copied'; setTimeout(function () { b.textContent = label || 'Copy'; }, 1800);
        }).catch(function () { b.textContent = 'Press Ctrl+C'; });
      });
      return b;
    }
    d.querySelectorAll('[data-ip-copy]').forEach(function (n) { n.insertAdjacentElement('afterend', copyBtn(n.getAttribute('data-ip-copy'))); });
    var share = d.getElementById('shareBtn');
    if (share) share.insertAdjacentElement('afterend', copyBtn(location.origin + path, 'Copy link'));

    // Last updated date (from BlogPosting JSON-LD)
    var meta = d.querySelector('.article-meta');
    if (meta) {
      d.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
        try {
          var j = JSON.parse(s.textContent); if (j['@type'] !== 'BlogPosting' || !j.dateModified || j.dateModified === j.datePublished) return;
          var dt = new Date(j.dateModified + 'T12:00:00');
          if (!isNaN(dt) && !meta.querySelector('.ip-updated')) meta.appendChild(el('span', { class: 'ip-updated' }, ' &middot; Updated ' + dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })));
        } catch (e) {}
      });
    }

    // Password visibility toggle
    d.querySelectorAll('input[type=password]').forEach(function (inp) {
      if (inp.parentElement.classList.contains('ip-pw')) return;
      var w = el('span', { class: 'ip-pw' }); inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
      var b = el('button', { type: 'button', 'aria-label': 'Show password' }, 'Show'); w.appendChild(b);
      b.addEventListener('click', function () { var s = inp.type === 'password'; inp.type = s ? 'text' : 'password'; b.textContent = s ? 'Hide' : 'Show'; b.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); });
    });

    // Form error states: inline messages instead of browser bubbles
    if (!NOFORM) {
      d.querySelectorAll('form').forEach(function (f) {
        f.addEventListener('invalid', function (e) {
          e.preventDefault(); var i = e.target; i.classList.add('ip-invalid'); i.setAttribute('aria-invalid', 'true');
          if (!f.__ipFocused) { f.__ipFocused = true; i.focus(); setTimeout(function () { f.__ipFocused = false; }, 0); }
          var host = i.closest('label') || i, par = host.parentNode;
          if (/flex|grid/.test(getComputedStyle(par).display)) host = par;
          var m = host.parentNode.querySelector('.ip-field-error');
          if (!m) { m = el('p', { class: 'ip-field-error', role: 'alert' }); host.insertAdjacentElement('afterend', m); }
          m.textContent = i.validationMessage || 'Please check this field.';
        }, true);
        f.addEventListener('input', function (e) {
          var i = e.target; if (!i.classList || !i.classList.contains('ip-invalid')) return;
          if (i.checkValidity()) { i.classList.remove('ip-invalid'); i.removeAttribute('aria-invalid'); var m = f.querySelector('.ip-field-error'); m && m.remove(); }
        });
      });
    }
    // Success state helper: ipFormSuccess(form, message)
    window.ipFormSuccess = function (form, msg) { var s = el('div', { class: 'ip-success', role: 'status' }); s.textContent = msg; form.style.display = 'none'; form.insertAdjacentElement('afterend', s); };

    // Loading animation: lazy images fade in; never hides above-the-fold/eager images
    d.querySelectorAll('img[loading=lazy]').forEach(function (img) {
      if (img.complete) return;
      img.classList.add('ip-fade');
      var done = function () { img.classList.add('ip-in'); setTimeout(function () { img.classList.remove('ip-fade', 'ip-in'); }, 500); };
      img.addEventListener('load', done); img.addEventListener('error', done);
    });
  });
})();
