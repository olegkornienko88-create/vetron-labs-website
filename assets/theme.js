(function () {
  'use strict';
  var root = document.body;
  var button = document.getElementById('theme-toggle');
  if (!root || !button) return;
  var key = 'vetron-labs-theme';
  var light = root.classList.contains('theme-light');
  try {
    var stored = window.localStorage.getItem(key);
    if (stored === 'light' || stored === 'dark') light = stored === 'light';
  } catch (_) {}
  function apply(save) {
    root.classList.toggle('theme-light', light);
    button.setAttribute('aria-pressed', light ? 'true' : 'false');
    button.textContent = light ? button.dataset.light : button.dataset.dark;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#FDF7EF' : '#272B2E');
    if (save) {
      try { window.localStorage.setItem(key, light ? 'light' : 'dark'); } catch (_) {}
    }
  }
  button.hidden = false;
  apply(false);
  button.addEventListener('click', function () { light = !light; apply(true); });
}());
