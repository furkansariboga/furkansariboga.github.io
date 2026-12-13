// Theme (dark/light) and language (EN/TR) switches.
// The initial values are set by a small inline script in each page's <head>
// before first paint, so the page never flashes the wrong theme or language.
(function () {
    var root = document.documentElement;

    function save(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
    }

    // ---------- Theme ----------
    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        var btn = document.querySelector(".theme-toggle");
        if (!btn) return;
        var tr = root.getAttribute("data-lang") === "tr";
        var label = theme === "dark"
            ? (tr ? "Açık moda geç" : "Switch to light mode")
            : (tr ? "Koyu moda geç" : "Switch to dark mode");
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
    }

    // ---------- Language ----------
    function formatDates(lang) {
        var els = document.querySelectorAll("time.site-updated");
        for (var i = 0; i < els.length; i++) {
            var d = new Date(els[i].getAttribute("datetime"));
            if (isNaN(d)) continue;
            try {
                els[i].textContent = d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US",
                    { year: "numeric", month: "long", day: "numeric" });
            } catch (e) { /* keep the server-rendered date */ }
        }
    }

    function applyLang(lang) {
        root.setAttribute("data-lang", lang);
        root.lang = lang;
        var title = root.getAttribute("data-title-" + lang);
        if (title) document.title = title;
        var btns = document.querySelectorAll("[data-set-lang]");
        for (var i = 0; i < btns.length; i++) {
            btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-set-lang") === lang ? "true" : "false");
        }
        formatDates(lang);
        applyTheme(root.getAttribute("data-theme"));
    }

    function init() {
        applyLang(root.getAttribute("data-lang") === "tr" ? "tr" : "en");

        var toggle = document.querySelector(".theme-toggle");
        if (toggle) {
            toggle.addEventListener("click", function () {
                var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
                applyTheme(next);
                save("theme", next);
            });
        }

        var btns = document.querySelectorAll("[data-set-lang]");
        for (var i = 0; i < btns.length; i++) {
            btns[i].addEventListener("click", function () {
                var lang = this.getAttribute("data-set-lang");
                applyLang(lang);
                save("lang", lang);
            });
        }

        // Keep other open tabs in sync.
        window.addEventListener("storage", function (e) {
            if (e.key === "theme" && (e.newValue === "dark" || e.newValue === "light")) applyTheme(e.newValue);
            if (e.key === "lang" && (e.newValue === "en" || e.newValue === "tr")) applyLang(e.newValue);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
