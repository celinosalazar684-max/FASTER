(function () {
  var R = window.FASTER_REGIONS, T = window.FASTER_I18N;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var state = { region: "OTHER", lang: "en" };

  function browserLang() { return (navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en"; }
  function t(k) { return (T[state.lang] && T[state.lang][k]) || k; }

  function detectRegion() {
    var saved = store.get("faster.region");
    if (saved && R[saved]) return Promise.resolve(saved);
    var eps = window.FASTER_GEO_ENDPOINTS.slice();
    function next() {
      if (!eps.length) return Promise.resolve("OTHER");
      var ep = eps.shift(), ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, 3500);
      return fetch(ep.url, { signal: ctl.signal }).then(function (r) { return r.json(); })
        .then(function (d) { clearTimeout(timer); var c = (ep.pick(d) || "").toUpperCase(); return R[c] ? c : (c ? "OTHER" : next()); })
        .catch(function () { clearTimeout(timer); return next(); });
    }
    return next();
  }

  function applyFeatures() {
    var feats = R[state.region].features;
    document.querySelectorAll("[data-feature]").forEach(function (el) {
      var ok = feats.indexOf(el.getAttribute("data-feature")) !== -1;
      el.hidden = !ok;
    });
  }

  function renderVideos() {
    var grid = document.getElementById("videoGrid"); grid.innerHTML = "";
    R[state.region].videos.forEach(function (v) {
      var card = document.createElement("div"); card.className = "video";
      var title = v.title[state.lang] || v.title.en;
      if (v.youtube) {
        var b = document.createElement("button"); b.className = "play"; b.setAttribute("aria-label", title);
        b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + v.youtube + "/hqdefault.jpg)";
        b.innerHTML = "<span>▶</span>";
        b.onclick = function () {
          b.outerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.youtube +
            '?autoplay=1&hl=' + state.lang + '" title="' + title.replace(/"/g, "") +
            '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        };
        card.appendChild(b);
      } else {
        var s = document.createElement("div"); s.className = "soon"; s.textContent = t("videos.soon"); card.appendChild(s);
      }
      var p = document.createElement("p"); p.textContent = title; card.appendChild(p);
      grid.appendChild(card);
    });
  }

  function renderContact() {
    var r = R[state.region], ul = document.getElementById("contactList");
    ul.innerHTML = "";
    [["✉", r.email, "mailto:" + r.email], ["☎", r.phone, "tel:" + r.phone.replace(/\s/g, "")], ["⌖", r.address[state.lang] || r.address.en]]
      .forEach(function (x) {
        var li = document.createElement("li");
        li.appendChild(document.createTextNode(x[0] + " "));
        if (x[2]) { var a = document.createElement("a"); a.href = x[2]; a.textContent = x[1]; li.appendChild(a); }
        else li.appendChild(document.createTextNode(x[1]));
        ul.appendChild(li);
      });
    var wa = document.getElementById("waBtn");
    if (r.whatsapp) wa.href = "https://wa.me/" + r.whatsapp;
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === state.lang); });
    document.querySelectorAll(".region-switch button").forEach(function (b) { b.classList.toggle("on", b.dataset.region === state.region); });
    document.getElementById("regionBadge").textContent = t("badge") + ": " + (R[state.region].name[state.lang] || "");
    document.getElementById("year").textContent = new Date().getFullYear();
    applyFeatures(); renderVideos(); renderContact();
  }

  function setLang(l) { state.lang = l; store.set("faster.lang", l); render(); }
  function setRegion(c, manual) {
    state.region = c; if (manual) store.set("faster.region", c);
    // Idioma: escolha manual do utilizador > idioma da região > idioma do navegador
    var saved = store.get("faster.lang");
    state.lang = saved || R[c].lang || browserLang();
    if (manual && !saved) state.lang = R[c].lang || state.lang;
    render();
  }

  document.querySelectorAll(".lang button").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  document.querySelectorAll(".region-switch button").forEach(function (b) { b.onclick = function () { setRegion(b.dataset.region, true); }; });

  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", function () { nav.classList.remove("open"); });

  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, note = document.getElementById("formNote");
    var name = f.name.value.trim(), email = f.email.value.trim(), msg = f.msg.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) { note.textContent = t("form.err"); note.className = "note err"; return; }
    var body = msg + "\n\n" + name + "\n" + email + (f.phone.value ? "\n" + f.phone.value : "") + (f.qty && !f.qty.closest("[hidden]") && f.qty.value ? "\nQty: " + f.qty.value : "");
    location.href = "mailto:" + R[state.region].email + "?subject=" + encodeURIComponent("Faster – " + name) + "&body=" + encodeURIComponent(body);
    note.textContent = t("form.ok"); note.className = "note";
  });

  // Arranque imediato com idioma guardado/navegador; depois refina pelo IP.
  state.lang = store.get("faster.lang") || browserLang();
  render();
  detectRegion().then(function (c) { setRegion(c, false); });
})();
