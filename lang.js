// Türkçe / English: seçim hatırlanır, ilk girişte tarayıcı diline bakılır.
// Tema (karanlık / aydınlık) ana siteyle ortak: localStorage "theme".
(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var saved = get("lang");
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  document.documentElement.lang = lang;

  var theme = get("theme");
  if (theme !== "light" && theme !== "dark")
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.dataset.theme = theme;

  window.setLang = function (l) {
    set("lang", l);
    document.documentElement.lang = l;
    mark();
  };
  window.toggleTheme = function () {
    theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    set("theme", theme);
    mark();
  };
  function mark() {
    var buttons = document.querySelectorAll(".langs button[data-l]");
    for (var i = 0; i < buttons.length; i++)
      buttons[i].className = buttons[i].getAttribute("data-l") === document.documentElement.lang ? "on" : "";
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", document.documentElement.dataset.theme === "light" ? "#f4f2ee" : "#090a0b");
    var tb = document.querySelector(".theme-btn");
    if (tb) {
      var light = document.documentElement.dataset.theme === "light";
      tb.textContent = light ? "☾" : "☀";
      tb.title = light ? "Karanlık tema / Dark theme" : "Aydınlık tema / Light theme";
      tb.setAttribute("aria-label", tb.title);
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    var langs = document.querySelector(".langs");
    if (langs && !langs.querySelector(".theme-btn")) {
      var b = document.createElement("button");
      b.className = "theme-btn";
      b.type = "button";
      b.onclick = window.toggleTheme;
      langs.insertBefore(b, langs.firstChild);
    }
    mark();
  });
})();
