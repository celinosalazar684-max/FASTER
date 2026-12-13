(function () {
  var R = window.FASTER_REGIONS, T = window.FASTER_I18N, DEF = window.FASTER_DEFAULT_MARKET;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return document.querySelectorAll(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var state = { market: DEF, lang: R[DEF].defaultLang, cat: "all" };
  function t(k) { return (T[state.lang] && T[state.lang][k]) || k; }
  function M() { return R[state.market]; }
  function has(f) { return M().features.indexOf(f) !== -1; }
  function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  /* ---------- Mercado e idioma (independentes) ---------- */
  function pickLang(market, wanted) { return R[market].langs.indexOf(wanted) !== -1 ? wanted : R[market].defaultLang; }
  function setLang(l) { state.lang = l; store.set("faster.lang", l); render(); }
  function setMarket(m, manual) {
    state.market = m; if (manual) store.set("faster.market", m);
    state.lang = pickLang(m, store.get("faster.lang") || R[m].defaultLang);   // idioma escolhido pelo visitante tem prioridade
    render();
  }

  /* ---------- Sugestão de país: só sugere, nunca redirecciona ---------- */
  function suggest() {
    if (store.get("faster.market") || !window.FASTER_GEO_URL || !window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 2500);
    fetch(window.FASTER_GEO_URL, { signal: ctl && ctl.signal, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        clearTimeout(tm); var c = String((d && d.country) || "").toUpperCase();
        if (!R[c] || c === state.market) return;
        var bar = $("#suggest");
        $("#suggestText").textContent = t("sug.to").replace(/\{c\}/g, R[c].name[state.lang]);
        $("#suggestYes").textContent = t("sug.yes"); $("#suggestNo").textContent = t("sug.no");
        $("#suggestYes").onclick = function () { bar.hidden = true; setMarket(c, true); };
        $("#suggestNo").onclick = function () { bar.hidden = true; store.set("faster.market", state.market); };
        bar.hidden = false;
      }).catch(function () {});
  }

  /* ---------- Render ---------- */
  /* ---------- Imagens: espaços reservados (ver FASTER_IMAGES) ---------- */
  var PREVIEW = /[?&]slots=1/.test(location.search);
  function slotCfg(k) { return (window.FASTER_IMAGES || {})[k] || {}; }
  function renderSlots() {
    $$("[data-slot]").forEach(function (el) {
      var k = el.getAttribute("data-slot"), c = slotCfg(k), li = el.closest("li");
      el.innerHTML = "";
      if (c.src) {
        var im = document.createElement("img"); im.src = c.src; im.alt = (c.alt && c.alt[state.lang]) || ""; im.loading = "lazy"; im.decoding = "async";
        im.onerror = function () { el.hidden = true; if (li) li.classList.remove("has-photo"); };
        el.appendChild(im); el.hidden = false; el.classList.remove("slot-empty"); if (li) li.classList.add("has-photo");
      } else if (PREVIEW) {
        el.hidden = false; el.classList.add("slot-empty"); if (li) li.classList.add("has-photo"); el.appendChild(mk("span", "slot-label", k + (c.spec ? " · " + c.spec : "")));
      } else { el.hidden = true; if (li) li.classList.remove("has-photo"); }
    });
  }

  function renderVideos() {
    var cats = ["all", "use", "product", "prevent", "faq", "promo"], box = $("#videoChips"); box.innerHTML = "";
    cats.forEach(function (c) {
      var b = mk("button", "chip" + (state.cat === c ? " on" : ""), t("cat." + c)); b.type = "button"; b.setAttribute("aria-pressed", state.cat === c);
      b.onclick = function () { state.cat = c; renderVideos(); }; box.appendChild(b);
    });
    var g = $("#videoGrid"); g.innerHTML = "";
    window.FASTER_VIDEOS.filter(function (v) { return state.cat === "all" || v.cat === state.cat; }).forEach(function (v) {
      var c = mk("article", "video"), th;
      if (v.file) {
        th = mk("button", "thumb real"); th.type = "button"; th.setAttribute("aria-label", v.title[state.lang] || v.title.en);
        if (v.poster) th.style.backgroundImage = "url(" + v.poster + ")";
        th.appendChild(mk("span", "play", "▶"));
        if (v.lang && v.lang !== state.lang) th.appendChild(mk("span", "badge-lang", t("videos.pt")));
        th.onclick = function () {
          var d = mk("div", "thumb vert"), vid = document.createElement("video");
          vid.src = v.file; vid.controls = true; vid.autoplay = true; vid.playsInline = true; vid.preload = "none";
          if (v.poster) vid.poster = v.poster; d.appendChild(vid); th.replaceWith(d); vid.play && vid.play().catch(function () {});
        };
      } else {
        th = mk("div", "thumb"); var sc = v.slot && slotCfg(v.slot); if (sc && sc.src) { th.style.background = "#000 url(" + sc.src + ") center/cover no-repeat"; } th.appendChild(mk("span", "play", "▶")); th.appendChild(mk("em", "soon", t("videos.soon")));
      }
      c.appendChild(th); c.appendChild(mk("span", "cat", t("cat." + v.cat))); c.appendChild(mk("h3", "", v.title[state.lang] || v.title.en));
      g.appendChild(c);
    });
  }
  function renderStores() {
    var m = M(), sel = $("#fProv"), cur = sel.value; sel.innerHTML = "";
    var o = mk("option", "", t("where.all")); o.value = ""; sel.appendChild(o);
    m.provinces.forEach(function (p) { var e = mk("option", "", p); e.value = p; sel.appendChild(e); }); sel.value = cur;
    var city = $("#fCity").value.trim().toLowerCase(), box = $("#storeList"); box.innerHTML = "";
    var list = m.stores.filter(function (s) { return s.verified && (!sel.value || s.province === sel.value) && (!city || (s.city || "").toLowerCase().indexOf(city) !== -1); });
    if (!list.length) {
      var e = mk("div", "empty"); e.appendChild(mk("p", "", t("where.empty"))); var a = mk("a", "btn red", t("where.cta")); a.href = "#contact"; e.appendChild(a); box.appendChild(e); return;
    }
    list.forEach(function (s) { var d = mk("div", "store"); d.appendChild(mk("h3", "", s.name)); [s.city, s.address, s.phone].forEach(function (x) { if (x) d.appendChild(mk("p", "", x)); }); box.appendChild(d); });
  }
  function renderContact() {
    var m = M(), ul = $("#contactList"); ul.innerHTML = "";
    var rows = [];
    if (m.email) rows.push(["✉", m.email, "mailto:" + m.email]);
    (m.phones || []).forEach(function (p) { rows.push(["☎", p, "tel:" + String(p).replace(/[^\d+]/g, "")]); });
    var ad = m.address && (m.address[state.lang] || m.address.en); if (ad) rows.push(["⌖", ad]);
    rows.forEach(function (x) {
      var li = mk("li"); li.appendChild(document.createTextNode(x[0] + " "));
      if (x[2]) { var a = mk("a", "", x[1]); a.href = x[2]; li.appendChild(a); } else li.appendChild(document.createTextNode(x[1])); ul.appendChild(li);
    });
    if (!rows.length) { var li0 = mk("li", "contact-soon", t("contact.soon")); ul.appendChild(li0); }
    var so = $("#socialList"); so.innerHTML = "";
    (m.socials || []).forEach(function (s) { if (!s.url) return; var a = mk("a", "chip", s.type); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; so.appendChild(a); });
    if (m.whatsapp) $("#waBtn").href = "https://wa.me/" + m.whatsapp;
  }
  function render() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === state.lang); b.hidden = M().langs.indexOf(b.dataset.lang) === -1; });
    $$("[data-region]").forEach(function (b) { b.classList.toggle("on", b.dataset.region === state.market); });
    $("#regionBadge").textContent = t("badge") + ": " + M().name[state.lang];
    $("#year").textContent = new Date().getFullYear();
    $$("[data-feature]").forEach(function (el) { el.hidden = !has(el.getAttribute("data-feature")); });
    $("#waBtn").hidden = !M().whatsapp;
    $("#buyBtn").setAttribute("href", "#order");
    $("#whereNotice").hidden = !(location.hash === "#where" && !has("stores"));
    renderVideos(); renderStores(); renderContact(); renderSlots();
  }

  $$("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  $$("[data-region]").forEach(function (b) { b.onclick = function () { setMarket(b.dataset.region, true); }; });
  $("#fProv").addEventListener("change", renderStores); $("#fCity").addEventListener("input", renderStores);
  window.addEventListener("hashchange", render);

  var burger = $("#burger"), nav = $("#nav");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", function () { nav.classList.toggle("open", false); burger.setAttribute("aria-expanded", "false"); });

  function mail(form, note, subject, fields) {
    var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
    var miss = Array.prototype.some.call(form.querySelectorAll("[required]"), function (i) { return !i.value.trim(); });
    if (miss || !/^\S+@\S+\.\S+$/.test(v("email"))) { note.textContent = t("form.err"); note.className = "note err"; return; }
    var body = fields.map(function (f) { return v(f) && (f + ": " + v(f)); }).filter(Boolean).join("\n");
    var subj = subject + " – " + (v("company") || v("name")), m = M();
    if (m.email) location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    else if (m.whatsapp) window.open("https://wa.me/" + m.whatsapp + "?text=" + encodeURIComponent(subj + "\n" + body), "_blank");
    else { note.textContent = t("form.none"); note.className = "note err"; return; }
    note.textContent = t("form.ok"); note.className = "note";
  }
  $("#orderForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, note = $("#orderNote"), v = function (n) { return f.elements[n].value.trim(); };
    var miss = Array.prototype.some.call(f.querySelectorAll("[required]"), function (i) { return !i.value.trim(); });
    if (miss) { note.textContent = t("form.err2"); note.className = "note err"; return; }
    var m = M();
    if (!m.whatsapp) { note.textContent = t("order.none"); note.className = "note err"; return; }
    var msg = t("order.msg") + "\n" + t("form.name") + ": " + v("name") + "\n" + t("order.phone") + ": " + v("phone") + "\n" + t("order.qty") + ": " + v("qty") + "\n" + t("order.place") + ": " + v("place");
    window.open("https://wa.me/" + m.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    note.textContent = t("form.ok"); note.className = "note";
  });
  $("#contactForm").addEventListener("submit", function (e) { e.preventDefault(); mail(e.target, $("#formNote"), "FASTER", ["name", "email", "msg"]); });
  $("#partnerForm").addEventListener("submit", function (e) { e.preventDefault(); mail(e.target, $("#partnerNote"), "FASTER Partner", ["company", "name", "email", "phone", "type", "city"]); });

  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    var links = {}; $$(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { $$(".nav a").forEach(function (a) { a.classList.toggle("on", false); }); links[e.target.id].classList.toggle("on", true); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }

  var sm = store.get("faster.market"); if (sm && R[sm]) state.market = sm;
  state.lang = pickLang(state.market, store.get("faster.lang") || R[state.market].defaultLang);
  render();
  if (window.FasterMotion) FasterMotion.init();
  (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(suggest);
})();
