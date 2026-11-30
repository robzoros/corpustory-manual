/* Manual de Corpustory — comportamiento del sitio.
   Sin dependencias. Todo funciona con archivos estáticos. */
(function () {
  "use strict";

  var LANG = document.documentElement.lang === "en" ? "en" : "es";

  var STRINGS = {
    es: {
      themeToLight: "Cambiar al tema claro",
      themeToDark: "Cambiar al tema oscuro",
      anchor: "Enlace a esta sección",
      tocTitle: "En esta página",
      searchShort: "Escribe al menos dos letras. Busca por nombre de opción o por lo que quieres hacer.",
      searchFail: "No se pudo leer el manual para buscar. Abre el sitio desde un servidor (por ejemplo, GitHub Pages) o usa el índice de la izquierda.",
      searching: "Buscando…",
      noResults: "Sin resultados para «{q}».",
      oneResult: "1 resultado",
      manyResults: "{n} resultados",
      switchLabel: "Cambiar al inglés",
      switchChip: "EN"
    },
    en: {
      themeToLight: "Switch to the light theme",
      themeToDark: "Switch to the dark theme",
      anchor: "Link to this section",
      tocTitle: "On this page",
      searchShort: "Type at least two letters. Search by option name, or by what you want to do.",
      searchFail: "The manual could not be read for searching. Open the site from a server (for example, GitHub Pages) or use the index on the left.",
      searching: "Searching…",
      noResults: "No results for “{q}”.",
      oneResult: "1 result",
      manyResults: "{n} results",
      switchLabel: "Switch to Spanish",
      switchChip: "ES"
    }
  };

  var S = STRINGS[LANG];
  var OTHER = LANG === "en" ? "es" : "en";
  var LANG_KEY = "corpustory-manual-lang";

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] != null ? String(values[key]) : "";
    });
  }

  var PAGES = (window.CORPUSTORY_MANUAL || []).reduce(function (all, group) {
    return all.concat(group.pages);
  }, []);

  function here() {
    var parts = location.pathname.split("/");
    var last = parts[parts.length - 1] || "";
    // URLs de directorio (p. ej. /es/): la página servida es index.html
    if (!/\.html?$/i.test(last)) return "index.html";
    return last;
  }

  function initLangSwitch() {
    try { localStorage.setItem(LANG_KEY, LANG); } catch (error) { /* sin almacenamiento */ }
    var actions = document.querySelector(".topbar-actions");
    if (!actions) return;
    var link = document.createElement("a");
    link.className = "lang-btn";
    link.href = "../" + OTHER + "/" + here();
    link.textContent = S.switchChip;
    link.setAttribute("aria-label", S.switchLabel);
    link.title = S.switchLabel;
    actions.insertBefore(link, actions.firstChild);
  }

  /* ------------------------------------------------------------ navegación */

  function renderNav() {
    var mount = document.getElementById("navMount");
    if (!mount) return;
    var current = here();

    (window.CORPUSTORY_MANUAL || []).forEach(function (group) {
      var wrap = document.createElement("section");
      wrap.className = "nav-group";

      var title = document.createElement("p");
      title.className = "nav-group-title";
      title.textContent = group.group;
      wrap.appendChild(title);

      var list = document.createElement("ul");
      list.className = "nav-list";

      group.pages.forEach(function (page) {
        var item = document.createElement("li");
        var link = document.createElement("a");
        link.className = "nav-link";
        link.href = page.file;
        if (page.file === current) link.setAttribute("aria-current", "page");

        var num = document.createElement("span");
        num.className = "num";
        num.textContent = page.num;
        var label = document.createElement("span");
        label.textContent = page.title;

        link.appendChild(num);
        link.appendChild(label);
        item.appendChild(link);
        list.appendChild(item);
      });

      wrap.appendChild(list);
      mount.appendChild(wrap);
    });
  }

  function initDrawer() {
    var sidebar = document.getElementById("sidebar");
    var openBtn = document.getElementById("menuBtn");
    var closeBtn = document.getElementById("sidebarClose");
    if (!sidebar || !openBtn) return;

    function setOpen(open) {
      sidebar.classList.toggle("is-open", open);
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && closeBtn) closeBtn.focus();
    }

    openBtn.addEventListener("click", function () {
      setOpen(!sidebar.classList.contains("is-open"));
    });
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
        setOpen(false);
        openBtn.focus();
      }
    });
  }

  /* ---------------------------------------------------------------- tema */

  var THEME_KEY = "corpustory-manual-theme";

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var btn = document.getElementById("themeBtn");
    if (btn) {
      var isDark = theme === "dark" ||
        (theme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.textContent = isDark ? "☀" : "☾";
      btn.setAttribute("aria-label", isDark ? S.themeToLight : S.themeToDark);
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (error) { stored = null; }
    applyTheme(stored);

    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark" ||
        (!document.documentElement.getAttribute("data-theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = isDark ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch (error) { /* sin almacenamiento */ }
      applyTheme(next);
    });
  }

  /* ------------------------------------------------- índice de la página */

  function slugify(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
  }

  function initHeadings() {
    var article = document.querySelector("main article");
    if (!article) return;
    var used = {};
    var headings = article.querySelectorAll("h2, h3");

    Array.prototype.forEach.call(headings, function (heading) {
      if (!heading.id) {
        var base = slugify(heading.textContent) || "section";
        var id = base;
        var n = 2;
        while (used[id] || document.getElementById(id)) { id = base + "-" + n++; }
        heading.id = id;
      }
      used[heading.id] = true;

      var link = document.createElement("a");
      link.className = "anchor";
      link.href = "#" + heading.id;
      link.setAttribute("aria-label", S.anchor);
      link.textContent = "#";
      heading.appendChild(link);
    });
  }

  function initToc() {
    var toc = document.getElementById("toc");
    var article = document.querySelector("main article");
    if (!toc || !article) return;

    var headings = Array.prototype.filter.call(
      article.querySelectorAll("h2"),
      function (heading) { return heading.textContent.trim().length > 0; }
    );
    if (headings.length < 2) { toc.hidden = true; return; }

    var title = document.createElement("p");
    title.className = "toc-title";
    title.textContent = S.tocTitle;

    var list = document.createElement("ol");
    var links = {};

    headings.forEach(function (heading) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.firstChild && heading.firstChild.textContent
        ? heading.firstChild.textContent.trim()
        : heading.textContent.trim();
      links[heading.id] = link;
      item.appendChild(link);
      list.appendChild(item);
    });

    toc.innerHTML = "";
    toc.appendChild(title);
    toc.appendChild(list);

    if (!("IntersectionObserver" in window)) return;
    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      var activeId = null;
      headings.forEach(function (heading) {
        if (!activeId && visible[heading.id]) activeId = heading.id;
      });
      Object.keys(links).forEach(function (id) {
        links[id].classList.toggle("is-active", id === activeId);
      });
    }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 });

    headings.forEach(function (heading) { observer.observe(heading); });
  }

  /* ------------------------------------------------------------- búsqueda */

  var SEARCH_CACHE = "corpustory-manual-index-" + LANG + "-v1";
  var indexPromise = null;
  var results = [];
  var activeResult = -1;

  function pushBlock(blocks, block) {
    if (block.text && block.text.length > 25) blocks.push(block);
  }

  function buildIndex() {
    if (indexPromise) return indexPromise;
    var cached = null;
    try { cached = sessionStorage.getItem(SEARCH_CACHE); } catch (error) { cached = null; }
    if (cached) {
      try {
        var parsed = JSON.parse(cached);
        indexPromise = Promise.resolve(parsed);
        return indexPromise;
      } catch (error) { /* índice viejo: se reconstruye */ }
    }

    indexPromise = Promise.all(PAGES.map(function (page) {
      return fetch(page.file, { cache: "no-cache" })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.text();
        })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var article = doc.querySelector("main article");
          if (!article) return [];
          var blocks = [];
          var heading = "Inicio";
          Array.prototype.forEach.call(article.children, function (node) {
            if (node.tagName === "H1") {
              pushBlock(blocks, {
                file: page.file, num: page.num, page: page.title,
                heading: "Inicio", id: "", text: node.textContent.trim()
              });
              return;
            }
            if (node.tagName === "H2") { heading = node.textContent.trim(); return; }
            var text = node.textContent.replace(/\s+/g, " ").trim();
            pushBlock(blocks, {
              file: page.file, num: page.num, page: page.title,
              heading: heading, id: node.id || "",
              text: text
            });
          });
          return blocks;
        })
        .catch(function () { return []; });
    })).then(function (groups) {
      var index = groups.reduce(function (all, group) { return all.concat(group); }, []);
      try { sessionStorage.setItem(SEARCH_CACHE, JSON.stringify(index)); } catch (error) { /* sin caché */ }
      return index;
    });

    return indexPromise;
  }

  function normalize(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function snippet(text, positions) {
    var start = Math.max(0, positions[0] - 60);
    var end = Math.min(text.length, start + 190);
    var piece = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    return piece;
  }

  function highlight(piece, query) {
    var plain = normalize(piece);
    var needle = normalize(query);
    var out = "";
    var cursor = 0;
    var at = plain.indexOf(needle);
    if (needle.length < 2 || at === -1) return escapeHtml(piece);
    while (at !== -1) {
      out += escapeHtml(piece.slice(cursor, at));
      out += "<mark>" + escapeHtml(piece.slice(at, at + needle.length)) + "</mark>";
      cursor = at + needle.length;
      at = plain.indexOf(needle, cursor);
    }
    out += escapeHtml(piece.slice(cursor));
    return out;
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function runSearch(query, list, status) {
    list.innerHTML = "";
    results = [];
    activeResult = -1;

    var trimmed = query.trim();
    if (trimmed.length < 2) {
      status.textContent = S.searchShort;
      return;
    }

    status.textContent = S.searching;
    buildIndex().then(function (index) {
      if (!index.length) {
        status.textContent = S.searchFail;
        return;
      }
      var needle = normalize(trimmed);
      var hits = [];
      index.forEach(function (block) {
        var haystack = normalize(block.text + " " + block.heading + " " + block.page);
        var at = haystack.indexOf(needle);
        if (at === -1) return;
        var score = block.heading && normalize(block.heading).indexOf(needle) !== -1 ? 40 : 0;
        score += Math.max(0, 12 - at / 40);
        if (normalize(block.page).indexOf(needle) !== -1) score += 8;
        hits.push({ block: block, score: score, at: normalize(block.text).indexOf(needle) });
      });

      hits.sort(function (a, b) { return b.score - a.score; });
      results = hits.slice(0, 14);

      if (!results.length) {
        status.textContent = fill(S.noResults, { q: trimmed });
        return;
      }

      status.textContent = results.length === 1
        ? S.oneResult
        : fill(S.manyResults, { n: results.length });

      results.forEach(function (hit, position) {
        var item = document.createElement("li");
        var link = document.createElement("a");
        link.className = "search-result";
        link.href = hit.block.file + (hit.block.id ? "#" + hit.block.id : "");

        var where = document.createElement("span");
        where.className = "where";
        where.textContent = hit.block.num + " · " + hit.block.page +
          (hit.block.heading && hit.block.heading !== "Inicio" ? " › " + hit.block.heading : "");

        var body = document.createElement("span");
        var piece = hit.at >= 0 ? snippet(hit.block.text, [hit.at]) : hit.block.text.slice(0, 190);
        body.innerHTML = highlight(piece, trimmed);

        link.appendChild(where);
        link.appendChild(body);
        link.addEventListener("click", function () { hideSearch(); });
        link.addEventListener("mouseenter", function () { setActive(position); });
        item.appendChild(link);
        list.appendChild(item);
      });
      setActive(0);
    });
  }

  function setActive(position) {
    var list = document.getElementById("searchResults");
    if (!list) return;
    var links = list.querySelectorAll(".search-result");
    Array.prototype.forEach.call(links, function (link, index) {
      link.classList.toggle("is-active", index === position);
    });
    activeResult = position;
    if (links[position] && links[position].scrollIntoView) {
      links[position].scrollIntoView({ block: "nearest" });
    }
  }

  function showSearch() {
    var dialog = document.getElementById("searchDialog");
    if (!dialog) return;
    if (dialog.showModal) { dialog.showModal(); }
    else { dialog.setAttribute("open", ""); }
    var input = document.getElementById("searchInput");
    if (input) { input.focus(); input.select(); }
    buildIndex();
  }

  function hideSearch() {
    var dialog = document.getElementById("searchDialog");
    if (!dialog) return;
    if (dialog.close) { dialog.close(); }
    else { dialog.removeAttribute("open"); }
  }

  function initSearch() {
    var dialog = document.getElementById("searchDialog");
    var input = document.getElementById("searchInput");
    var list = document.getElementById("searchResults");
    var status = document.getElementById("searchStatus");
    if (!dialog || !input || !list || !status) return;

    var openBtn = document.getElementById("searchBtn");
    if (openBtn) openBtn.addEventListener("click", showSearch);

    var closeBtn = document.getElementById("searchClose");
    if (closeBtn) closeBtn.addEventListener("click", hideSearch);

    var timer = null;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      var value = input.value;
      timer = setTimeout(function () { runSearch(value, list, status); }, 130);
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (results.length) setActive((activeResult + 1) % results.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (results.length) setActive((activeResult - 1 + results.length) % results.length);
      } else if (event.key === "Enter") {
        var links = list.querySelectorAll(".search-result");
        var target = links[activeResult] || links[0];
        if (target) { event.preventDefault(); location.href = target.getAttribute("href"); }
      }
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) hideSearch();
    });

    document.addEventListener("keydown", function (event) {
      var isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (isShortcut) {
        event.preventDefault();
        showSearch();
      }
    });
  }

  /* ------------------------------------------------------------------ init */

  function start() {
    initTheme();
    initLangSwitch();
    renderNav();
    initDrawer();
    initHeadings();
    initToc();
    initSearch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
