/* ARK MWC — mobile menu + KLIT News filter. No dependencies. */
(function () {
  document.documentElement.classList.remove('no-js');

  // Mobile menu
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
      btn.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
  }

  // Forms not yet connected to Formspree: block submit, point to the notice.
  document.querySelectorAll('form[data-disabled="true"]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form-status');
      if (msg) { msg.textContent = 'This form is not connected yet. Please use the contact option shown above.'; msg.focus(); }
    });
  });

  // KLIT News: keyword search + category filter over the listed stories.
  var list = document.querySelector('[data-post-list]');
  if (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('[data-post]'));
    var input = document.getElementById('klit-search');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
    var count = document.getElementById('klit-count');
    var cat = 'all';
    var apply = function () {
      var q = (input && input.value || '').toLowerCase().trim();
      var shown = 0;
      items.forEach(function (el) {
        var okText = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
        var okCat = cat === 'all' || (' ' + el.getAttribute('data-cats') + ' ').indexOf(' ' + cat + ' ') !== -1;
        el.hidden = !(okText && okCat);
        if (!el.hidden) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' story' : ' stories');
    };
    if (input) input.addEventListener('input', apply);
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        cat = c.getAttribute('data-cat');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        apply();
      });
    });
    apply();
  }
})();
