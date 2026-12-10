/*! sws-ui v0.1.0 | MIT | https://github.com/saywebsolutions/sws-ui */
/* sws.js: optional behavior for sws-ui. No dependencies, under 1 KB gzipped.
   Uses Bootstrap 3 data attributes:
     data-toggle="collapse" data-target="#id"   show/hide (navbar menu)
     data-toggle="modal"    data-target="#id"   open a <dialog class="modal">
     data-dismiss="modal"                       close the enclosing modal
     data-dismiss="alert"                       remove the enclosing alert
     data-toggle="tab"      href="#pane"        switch tabs
   Also closes an open <details class="dropdown"> on outside click or Escape. */
(function () {
  'use strict';

  function target(el) {
    return document.querySelector(el.getAttribute('data-target') || el.getAttribute('href'));
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-toggle], [data-dismiss]');

    document.querySelectorAll('details.dropdown[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });

    if (!el) return;
    var toggle = el.getAttribute('data-toggle');
    var dismiss = el.getAttribute('data-dismiss');

    if (toggle === 'collapse') {
      var t = target(el);
      if (!t) return;
      var open = t.classList.toggle('in');
      el.setAttribute('aria-expanded', String(open));
    } else if (toggle === 'modal') {
      var m = target(el);
      if (m && m.showModal) { e.preventDefault(); m.showModal(); }
    } else if (toggle === 'tab') {
      e.preventDefault();
      var pane = target(el);
      if (!pane) return;
      var li = el.closest('li');
      li.parentElement.querySelectorAll(':scope > li').forEach(function (x) {
        x.classList.remove('active');
        var a = x.querySelector('[data-toggle="tab"]');
        if (a) a.setAttribute('aria-selected', 'false');
      });
      li.classList.add('active');
      el.setAttribute('aria-selected', 'true');
      pane.parentElement.querySelectorAll(':scope > .tab-pane').forEach(function (p) {
        p.classList.toggle('active', p === pane);
      });
    } else if (dismiss === 'modal') {
      var d = el.closest('dialog');
      if (d) d.close(el.value || 'cancel');
    } else if (dismiss === 'alert') {
      var a = el.closest('.alert');
      if (a) a.remove();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.dropdown[open]').forEach(function (d) {
      d.removeAttribute('open');
      d.querySelector('summary').focus();
    });
  });
})();
