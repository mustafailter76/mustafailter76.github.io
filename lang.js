// TR/EN dil seçimi. Öncelik: adres (#tr/#en veya ?lang=), kayıtlı seçim, tarayıcı dili.
(function () {
  var html = document.documentElement;
  function pick() {
    var m = location.search.match(/[?&]lang=(tr|en)\b/);
    if (m) return m[1];
    if (location.hash === "#en" || location.hash === "#tr") return location.hash.slice(1);
    try { var s = localStorage.getItem("lang"); if (s === "tr" || s === "en") return s; } catch (e) {}
    return /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
  }
  function apply(lang) {
    html.lang = lang;
    var t = html.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    var btns = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-set-lang") === lang);
  }
  apply(pick());
  document.addEventListener("DOMContentLoaded", function () {
    apply(html.lang);
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-set-lang]");
      if (!b) return;
      var lang = b.getAttribute("data-set-lang");
      try { localStorage.setItem("lang", lang); } catch (err) {}
      if (location.hash || location.search) history.replaceState(null, "", location.pathname);
      apply(lang);
    });
  });
})();
