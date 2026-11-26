(function () {
  var R = window.FASTER_REGIONS, T = window.FASTER_I18N;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var state = { region: "OTHER", lang: "en" };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };

  function browserLang() { return (navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en"; }
  function t(k) { return (T[state.lang] && T[state.lang][k]) || k; }
  function has(f) { return R[state.region].features.indexOf(f) !== -1; }

  // ---- Deteção do país pelo IP (com tempo limite e alternativa) ----
  function detectRegion() {
    var saved = store.get("faster.region");
    if (saved && R[saved]) return Promise.resolve(saved);
    var eps = window.FASTER_GEO_ENDPOINTS.slice();
    function next() {
      if (!eps.length) return Promise.resolve(null);
      var ep = eps.shift(), ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, 3500);
      return fetch(ep.url, { signal: ctl.signal }).then(function (r) { return r.json(); })
        .then(function (d) { clearTimeout(timer); var c = (ep.pick(d) || "").toUpperCase(); return c ? (R[c] ? c : "OTHER") : next(); })
        .catch(function () { clearTimeout(timer); return next(); });
    }
    return next();
  }

  function applyFeatures() {
    $$("[data-feature]").forEach(function (el) { el.hidden = !has(el.getAttribute("data-feature")); });
    $("#buyBtn").setAttribute("href", has("stores") ? "#where" : "#contact");
  }

  function renderVideos() {
    var grid = $("#videoGrid"); grid.innerHTML = "";
    R[state.region].videos.forEach(function (v) {
      var card = document.createElement("div"); card.className = "video rv in";
      var title = v.title[state.lang] || v.title.en;
      if (v.youtube) {
        var b = document.createElement("button"); b.className = "play"; b.setAttribute("aria-label", title);
        b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + v.youtube + "/hqdefault.jpg)";
        b.innerHTML = "<span>▶</span>";
        b.onclick = function () {
          var f = document.createElement("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1&hl=" + state.lang;
          f.title = title; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
          b.replaceWith(f);
        };
        card.appendChild(b);
      } else {
        var s = document.createElement("div"); s.className = "soon"; s.textContent = t("videos.soon"); card.appendChild(s);
      }
      var p = document.createElement("p"); p.textContent = title; card.appendChild(p);
      grid.appendChild(card);
    });
  }

  function renderStores() {
    var box = $("#storeList"), r = R[state.region]; box.innerHTML = "";
    if (!r.stores.length) {
      var e = document.createElement("div"); e.className = "empty";
      var p = document.createElement("p"); p.textContent = t("where.empty"); e.appendChild(p);
      var a = document.createElement("a"); a.className = "btn red"; a.href = "#contact"; a.textContent = t("where.cta"); e.appendChild(a);
      box.appendChild(e); return;
    }
    r.stores.forEach(function (s) {
      var d = document.createElement("div"); d.className = "store";
      [["h3", s.name], ["p", s.city], ["p", s.address], ["p", s.phone]].forEach(function (x) {
        if (!x[1]) return; var n = document.createElement(x[0]); n.textContent = x[1]; d.appendChild(n);
      });
      box.appendChild(d);
    });
  }

  function renderContact() {
    var r = R[state.region], ul = $("#contactList"); ul.innerHTML = "";
    [["✉", r.email, "mailto:" + r.email], ["☎", r.phone, "tel:" + r.phone.replace(/\s/g, "")], ["⌖", r.address[state.lang] || r.address.en]]
      .forEach(function (x) {
        var li = document.createElement("li");
        li.appendChild(document.createTextNode(x[0] + " "));
        if (x[2]) { var a = document.createElement("a"); a.href = x[2]; a.textContent = x[1]; li.appendChild(a); }
        else li.appendChild(document.createTextNode(x[1]));
        ul.appendChild(li);
      });
    if (r.whatsapp) $("#waBtn").href = "https://wa.me/" + r.whatsapp;
  }

  function render() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === state.lang); });
    $$(".region-switch button").forEach(function (b) { b.classList.toggle("on", b.dataset.region === state.region); });
    $("#regionBadge").textContent = t("badge") + ": " + (R[state.region].name[state.lang] || "");
    $("#year").textContent = new Date().getFullYear();
    applyFeatures(); renderVideos(); renderStores(); renderContact();
  }

  function setLang(l) { state.lang = l; store.set("faster.lang", l); render(); }
  function setRegion(c, manual) {
    state.region = c; if (manual) store.set("faster.region", c);
    var saved = store.get("faster.lang");
    // Idioma: escolha manual > idioma da região (ao mudar de região à mão) > navegador
    state.lang = saved && !manual ? saved : (R[c].lang || saved || browserLang());
    if (manual) store.set("faster.lang", state.lang);
    render();
  }

  $$(".lang button").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  $$(".region-switch button").forEach(function (b) { b.onclick = function () { setRegion(b.dataset.region, true); }; });

  var burger = $("#burger"), nav = $("#nav");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });

  function mail(form, noteEl, subject, lines) {
    var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
    var req = Array.prototype.some.call(form.querySelectorAll("[required]"), function (i) { return !i.value.trim(); });
    if (req || !/^\S+@\S+\.\S+$/.test(v("email"))) { noteEl.textContent = t("form.err"); noteEl.className = "note err"; return; }
    var body = lines.map(function (l) { return v(l) && (l + ": " + v(l)); }).filter(Boolean).join("\n");
    location.href = "mailto:" + R[state.region].email + "?subject=" + encodeURIComponent(subject + " – " + (v("company") || v("name"))) + "&body=" + encodeURIComponent(body);
    noteEl.textContent = t("form.ok"); noteEl.className = "note";
  }
  $("#contactForm").addEventListener("submit", function (e) { e.preventDefault(); mail(e.target, $("#formNote"), "FASTER", ["name", "email", "msg"]); });
  $("#partnerForm").addEventListener("submit", function (e) { e.preventDefault(); mail(e.target, $("#partnerNote"), "FASTER Partner", ["company", "name", "email", "phone", "type", "city"]); });

  // Realce do menu e animação de entrada ao rolar
  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    $$(".rv").forEach(function (el) { io.observe(el); });
    var links = {}; $$(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { $$(".nav a").forEach(function (a) { a.classList.remove("on"); }); links[e.target.id].classList.add("on"); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }
  setTimeout(function () { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }, 6000);

  state.lang = store.get("faster.lang") || browserLang();
  render();
  detectRegion().then(function (c) { if (c) setRegion(c, false); });
})();
