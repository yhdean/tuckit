/* Language switching for every page.
   Priority: ?lang=zh|en in the URL, then the visitor's saved choice, then the browser language.
   The early part also runs inline in each page's <head> so the right language shows without a flash. */
(function () {
  var KEY = 'tuckit-lang';

  function pick() {
    var m = /[?&]lang=(zh|en)/i.exec(location.search);
    if (m) return m[1].toLowerCase();
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^zh/i.test(nav) ? 'zh' : 'en';
  }

  function apply(lang) {
    var html = document.documentElement;
    html.setAttribute('data-ui', lang);
    html.setAttribute('lang', lang === 'zh' ? 'zh-Hans' : 'en');
    var t = html.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var d = document.querySelector('meta[name="description"]');
    var dt = html.getAttribute('data-desc-' + lang);
    if (d && dt) d.setAttribute('content', dt);
    var buttons = document.querySelectorAll('.lang-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    }
  }

  apply(pick());

  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.getAttribute('data-ui'));
    var buttons = document.querySelectorAll('.lang-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-ui') === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem(KEY, next); } catch (e) {}
        apply(next);
        // keep ?lang in the address bar in sync so a copied link opens in the same language
        if (/[?&]lang=/.test(location.search) && history.replaceState) {
          history.replaceState(null, '', location.pathname + location.search.replace(/lang=(zh|en)/i, 'lang=' + next) + location.hash);
        }
      });
    }
    var y = document.querySelectorAll('.year');
    for (var j = 0; j < y.length; j++) y[j].textContent = new Date().getFullYear();
  });
})();
