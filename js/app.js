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

  /* ---------- Carrossel infinito de ambientes ----------
     O HTML tem um só conjunto de ícones. Aqui repete-se o conjunto até um "grupo" ser mais largo do que o ecrã
     e o grupo aparece duas vezes: a animação CSS desloca o trilho -50%, por isso a volta fecha sem falhas em qualquer largura. */
  function buildMarquee() {
    var box = $("#usesMarquee"); if (!box) return;
    var ul = box.querySelector(".uses"), base = Array.prototype.slice.call(ul.children);
    function build() {
      Array.prototype.slice.call(ul.querySelectorAll('[aria-hidden="true"]')).forEach(function (li) { ul.removeChild(li); });
      var setW = 0; base.forEach(function (li) { setW += li.getBoundingClientRect().width; });
      if (!setW) return;
      var reps = Math.max(1, Math.ceil(box.clientWidth / setW));          // conjuntos por grupo
      for (var n = 1; n < reps * 2; n++) base.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute("aria-hidden", "true"); ul.appendChild(c); });
      ul.style.setProperty("--dur", (reps * setW / 36).toFixed(1) + "s");  // velocidade constante (~36 px/s)
      ul.classList.add("ready");
    }
    build();
    var w = window.innerWidth, tm;
    window.addEventListener("resize", function () { if (window.innerWidth === w) return; w = window.innerWidth; clearTimeout(tm); tm = setTimeout(build, 200); });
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
    renderVideos(); renderStores(); renderContact(); renderSlots(); renderForms();
    $$("[data-k]").forEach(function (el) { var k = el.getAttribute("data-k"); if (k) el.textContent = t(k); });   // erros e avisos acompanham o idioma
  }

  $$("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  $$("[data-region]").forEach(function (b) { b.onclick = function () { setMarket(b.dataset.region, true); }; });
  $("#fProv").addEventListener("change", renderStores); $("#fCity").addEventListener("input", renderStores);
  window.addEventListener("hashchange", render);

  var burger = $("#burger"), nav = $("#nav");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", function () { nav.classList.toggle("open", false); burger.setAttribute("aria-expanded", "false"); });

  /* ---------- Formulários ----------
     Canal: pedido usa WhatsApp e, sem ele, email; contacto e parceria usam email e, sem ele, WhatsApp.
     Sem canal nenhum, o formulário dá lugar a um cartão com os telefones do mercado (ou a um aviso, se não houver). */
  var FORMS = {
    order:   { form: "#orderForm",   alt: "#orderAlt",   note: "#orderNote",   pref: ["wa", "mail"], subject: function () { return t("order.msg"); },
               fields: [["name", "form.name"], ["phone", "order.phone"], ["qty", "order.qty"], ["place", "order.place"]] },
    contact: { form: "#contactForm", alt: "#contactAlt", note: "#formNote",    pref: ["mail", "wa"], subject: function () { return "FASTER"; },
               fields: [["name", "form.name"], ["email", "form.email"], ["msg", "form.msg"]] },
    partner: { form: "#partnerForm", alt: "#partnerAlt", note: "#partnerNote", pref: ["mail", "wa"], subject: function () { return "FASTER Partner"; },
               fields: [["company", "pf.company"], ["name", "pf.name"], ["email", "pf.email"], ["phone", "pf.phone"], ["type", "pf.type"], ["city", "pf.city"]] }
  };
  function channel(kind) {
    var m = M(), p = FORMS[kind].pref;
    for (var i = 0; i < p.length; i++) { if (p[i] === "wa" && m.whatsapp) return "wa"; if (p[i] === "mail" && m.email) return "mail"; }
    return "";
  }
  function renderForms() {
    Object.keys(FORMS).forEach(function (k) {
      var c = FORMS[k], ok = !!channel(k), form = $(c.form), alt = $(c.alt), m = M();
      form.hidden = !ok; alt.hidden = ok; alt.innerHTML = "";
      if (ok) return;
      var phones = m.phones || [], none = !phones.length;
      alt.appendChild(mk("h3", "", t(none ? "alt.noneT" : "alt." + k + "T")));
      alt.appendChild(mk("p", "", none ? t("alt.noneP").replace("{m}", m.name[state.lang]) : t("alt." + k + "P")));
      if (k === "contact" || none) return;                       // em Contactos os telefones já estão na lista ao lado
      var list = mk("div", "call-list");
      phones.forEach(function (ph) {
        var a = mk("a", "btn " + (k === "order" ? "red" : "dark"));
        a.href = "tel:" + String(ph).replace(/[^\d+]/g, "");
        a.appendChild(mk("span", "", t("alt.call"))); a.appendChild(mk("b", "", ph)); list.appendChild(a);
      });
      alt.appendChild(list);
    });
    var oc = channel("order"); $("#orderSub").setAttribute("data-i18n", oc === "wa" ? "order.sub" : oc === "mail" ? "order.subMail" : "order.subCall"); $("#orderSub").textContent = t($("#orderSub").getAttribute("data-i18n"));
  }

  var RX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function fieldError(el) {
    var v = el.value.trim(), digits = v.replace(/\D/g, "");
    if (el.required && !v) return "err.req";
    if (!v) return "";
    if (el.type === "email" && !RX_EMAIL.test(v)) return "err.email";
    if (el.type === "tel" && (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 9 || digits.length > 15)) return "err.phone";
    if (el.type === "number" && (!/^\d+$/.test(v) || +v < 1)) return "err.qty";
    return "";
  }
  function showError(el, key) {
    var id = el.id + "Err", msg = document.getElementById(id);
    if (!msg) { msg = mk("small", "field-err"); msg.id = id; el.closest("label").insertAdjacentElement("afterend", msg); }
    msg.setAttribute("data-k", key || ""); msg.textContent = key ? t(key) : ""; msg.hidden = !key;
    if (key) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", id); }
    else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
  }
  function validate(form) {
    var first = null;
    Array.prototype.forEach.call(form.querySelectorAll("input,select,textarea"), function (el) {
      var k = fieldError(el); showError(el, k); if (k && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  function setNote(note, key, err) { note.setAttribute("data-k", key); note.textContent = t(key); note.className = "note" + (err ? " err" : ""); }

  function submit(kind, e) {
    e.preventDefault();
    var c = FORMS[kind], form = e.target, note = $(c.note), btn = form.querySelector("[type=submit]"), ch = channel(kind), m = M();
    if (!validate(form)) { setNote(note, "form.fix", true); return; }
    if (!ch) { renderForms(); return; }
    var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
    var body = c.fields.map(function (f) { return v(f[0]) && (t(f[1]) + ": " + v(f[0])); }).filter(Boolean).join("\n");
    var subj = c.subject() + " – " + (v("company") || v("name"));
    btn.disabled = true; btn.setAttribute("aria-busy", "true"); setNote(note, "form.opening");
    if (ch === "wa") {
      var url = "https://wa.me/" + m.whatsapp + "?text=" + encodeURIComponent(subj + "\n" + body), w = window.open(url, "_blank");
      if (w) w.opener = null; else location.href = url;
    } else {
      location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    }
    setTimeout(function () { btn.disabled = false; btn.removeAttribute("aria-busy"); setNote(note, ch === "wa" ? "form.okWa" : "form.okMail"); }, 1200);
  }
  Object.keys(FORMS).forEach(function (k) {
    var form = $(FORMS[k].form);
    form.addEventListener("submit", function (e) { submit(k, e); });
    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid")) showError(e.target, fieldError(e.target)); });
  });

  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    var links = {}; $$(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { $$(".nav a").forEach(function (a) { a.classList.toggle("on", false); }); links[e.target.id].classList.toggle("on", true); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }

  buildMarquee();
  var sm = store.get("faster.market"); if (sm && R[sm]) state.market = sm;
  state.lang = pickLang(state.market, store.get("faster.lang") || R[state.market].defaultLang);
  render();
  if (window.FasterMotion) FasterMotion.init();
  (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(suggest);
})();
