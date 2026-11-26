/* Motor de movimento FASTER. Três animações aprovadas: home, about (mascote) e product (produto).
   Regras: executam uma só vez, terminam estáticas, só transform/opacity, nada em loop. */
(function () {
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function lite() {
    var c = navigator.connection || {};
    return mq.matches || c.saveData === true || /(^|-)2g$/.test(c.effectiveType || "") || !Element.prototype.animate;
  }
  function done(stage) { stage.classList.add("done"); stage.classList.remove("playing"); }

  // keyframe helpers
  function vis(el, start, end, kf, opts) {            // visível entre start e end (ms)
    var dur = end - start;
    var frames = kf || [{ opacity: 1 }, { opacity: 1 }];
    frames = frames.map(function (f) { return Object.assign({ opacity: 1 }, f); });
    var last = frames[frames.length - 1]; if (last.offset === undefined) last.offset = .96;
    frames.push({ opacity: 0, offset: 1 });
    return el.animate(frames, Object.assign({ delay: start, duration: dur, fill: "forwards", easing: "linear" }, opts || {}));
  }
  function final(el, start, kf, dur) {
    var frames = kf || [{ opacity: 0 }, { opacity: 1 }];
    return el.animate(frames, { delay: start, duration: dur || 120, fill: "forwards", easing: "ease-out" });
  }
  function pose(stage, n) { return stage.querySelector('[data-pose="' + n + '"]'); }
  function after(ms, fn) { return setTimeout(fn, ms); }

  var seqs = {
    home: function (stage, host) {
      var p8 = pose(stage, 8), p2 = pose(stage, 2), p5 = pose(stage, 5), p3 = pose(stage, 3);
      var hero = document.getElementById("home"), h = document.getElementById("heroTitle");
      var puffs = host.querySelectorAll(".puff"), streak = host.querySelector(".streak");
      var flash = hero.querySelector(".flash"), rays = hero.querySelector(".rays");
      var ease = "cubic-bezier(.2,.85,.25,1)";
      var anims = [];
      // 0–500 ms: chega em diagonal, com rasto
      anims.push(p8.animate([
        { opacity: 0, transform: "translate(46cqw,-26cqw) scale(1.1) rotate(5deg)" },
        { opacity: 1, offset: .18 },
        { opacity: 1, transform: "translate(0,0) scale(1) rotate(0)" },
        { opacity: 1, transform: "translate(0,0) scale(1)", offset: .96 },
        { opacity: 0 }
      ], { duration: 520, fill: "both", easing: ease }));
      if (streak) anims.push(streak.animate([{ opacity: 0, transform: "translate(40%,-40%) rotate(-28deg)" }, { opacity: .9, offset: .3 }, { opacity: 0, transform: "translate(-30%,20%) rotate(-28deg)" }], { duration: 520, easing: "ease-out", fill: "both" }));
      // 500–850: impacto (poeira, flash, pulso no título)
      anims.push(vis(p2, 500, 880, [{ transform: "scale(1.06,.9)", transformOrigin: "50% 100%" }, { transform: "scale(1,1)", offset: .5 }, { transform: "scale(1,1)" }]));
      puffs.forEach(function (el, i) {
        var d = (i - (puffs.length - 1) / 2);
        anims.push(el.animate([
          { opacity: 0, transform: "translate(" + d * 6 + "cqw,0) scale(.3)" },
          { opacity: .75, offset: .25 },
          { opacity: 0, transform: "translate(" + d * 17 + "cqw,-" + (4 + Math.abs(d) * 1.2) + "cqw) scale(1.5)" }
        ], { delay: 500, duration: 750, easing: "ease-out", fill: "both" }));
      });
      if (flash) anims.push(flash.animate([{ opacity: 0 }, { opacity: .85, offset: .25 }, { opacity: 0 }], { delay: 500, duration: 450, fill: "both" }));
      if (rays) anims.push(rays.animate([{ opacity: .55 }, { opacity: 1, offset: .3 }, { opacity: .6 }], { delay: 500, duration: 800, fill: "both" }));
      var hc = h && h.querySelector(".h-c");
      if (hc) anims.push(hc.animate([{ scale: 1 }, { scale: 1.06, offset: .3 }, { scale: 1 }], { delay: 520, duration: 420, easing: "ease-out" }));
      if (!mq.matches) anims.push(document.querySelector(".hero-grid").animate([{ translate: "0 0" }, { translate: "2px 3px", offset: .3 }, { translate: "-2px -1px", offset: .6 }, { translate: "0 0" }], { delay: 500, duration: 160 }));
      // 850–1500: levanta-se, assenta a capa
      anims.push(vis(p5, 850, 1520, [{ transform: "translateY(2cqw)" }, { transform: "translateY(0)", offset: .4 }, { transform: "translateY(0)" }]));
      // 1450+: gesto final para o título, pose estática
      anims.push(final(p3, 1450, [{ opacity: 0, transform: "translateX(1.5cqw)" }, { opacity: 1, transform: "translateX(0)" }], 160));
      return { total: 1700, anims: anims };
    },
    about: function (stage) {
      var p5 = pose(stage, 5), p3 = pose(stage, 3), anims = [];
      anims.push(vis(p5, 0, 1380, [
        { opacity: 0, transform: "translateX(7cqw)" },
        { opacity: 1, transform: "translateX(7cqw)", offset: .12 },
        { opacity: 1, transform: "translateX(0)", offset: .62, easing: "cubic-bezier(.3,.8,.3,1)" },
        { opacity: 1, transform: "translateX(0)" }
      ]));
      anims.push(final(p3, 1300, [{ opacity: 0 }, { opacity: 1 }], 180));
      return { total: 1500, anims: anims };
    },
    product: function (stage) {
      var prod = stage.querySelector(".product"), halo = stage.querySelector(".halo"), ring = stage.querySelector(".ring");
      var gloss = stage.querySelector(".gloss"), sp = stage.querySelectorAll(".sparkles i"), anims = [];
      anims.push(prod.animate([
        { opacity: 0, transform: "translate(5%,6%) rotate(8deg) scale(.96)" },
        { opacity: 1, transform: "translate(0,0) rotate(12deg) scale(1)", offset: .3 },
        { transform: "translate(0,0) rotate(18deg) scale(1.03)", offset: .6 },
        { transform: "translate(0,0) rotate(18deg) scale(1.03)", offset: .74 },
        { opacity: 1, transform: "translate(0,0) rotate(0deg) scale(1)" }
      ], { duration: 2600, delay: 300, fill: "both", easing: "cubic-bezier(.3,.75,.3,1)" }));
      anims.push(halo.animate([{ opacity: .55 }, { opacity: .75, offset: .45 }, { opacity: 1, offset: .8 }, { opacity: .9 }], { duration: 2900, fill: "both" }));
      anims.push(ring.animate([{ opacity: .5, transform: "scale(.9)" }, { opacity: .9, transform: "scale(1)", offset: .5 }, { opacity: .7, transform: "scale(1.03)" }], { duration: 2900, fill: "both" }));
      anims.push(gloss.animate([{ transform: "translateX(-140%) skewX(-20deg)", opacity: 0 }, { opacity: 1, offset: .15 }, { transform: "translateX(140%) skewX(-20deg)", opacity: 0 }], { duration: 650, delay: 1750, fill: "both", easing: "ease-in-out" }));
      sp.forEach(function (el, i) {
        anims.push(el.animate([{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1)", offset: .4 }, { opacity: 0, transform: "scale(.4)" }], { duration: 700, delay: 1300 + i * 120, fill: "both" }));
      });
      return { total: 3000, anims: anims };
    }
  };

  function run(stage, name, host) {
    if (stage.__ran) return; stage.__ran = true;
    if (lite() || !seqs[name]) { done(stage); return; }
    try {
      stage.classList.add("playing");
      var s = seqs[name](stage, host || stage.parentNode);
      after(s.total, function () { s.anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); done(stage); });
    } catch (e) { done(stage); }
  }

  window.FasterMotion = {
    init: function () {
      var home = document.querySelector('[data-stage="home"]');
      var about = document.querySelector('[data-stage="about"]');
      var prod = document.querySelector('[data-stage="product"]');
      var seen = false; try { seen = sessionStorage.getItem("faster.home") === "1"; } catch (e) {}

      // Home: toca no arranque, quando as poses estiverem descodificadas (máx. 1,5 s de espera)
      if (home) {
        var host = home.parentNode;
        // pontos de poeira
        var d = host.querySelector(".dust"); for (var i = 0; i < 7; i++) { var p = document.createElement("i"); p.className = "puff"; d.appendChild(p); }
        // os puffs têm de ser filhos de host para a query; mover
        d.querySelectorAll(".puff").forEach(function (n) { host.appendChild(n); });
        if (seen || lite()) { done(home); }
        else {
          var imgs = Array.prototype.slice.call(home.querySelectorAll("img"));
          var ready = Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); }));
          var timeout = new Promise(function (r) { setTimeout(r, 1500); });
          Promise.race([ready, timeout]).then(function () {
            var ok = imgs.every(function (im) { return im.complete && im.naturalWidth; });
            if (!ok) { done(home); return; }
            run(home, "home", host);
            try { sessionStorage.setItem("faster.home", "1"); } catch (e) {}
          });
        }
      }
      function onView(el, name, th) {
        if (!el) return;
        if (!("IntersectionObserver" in window) || lite()) { done(el); return; }
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); run(el, name); } });
        }, { threshold: th });
        io.observe(el);
      }
      onView(about, "about", .45);
      onView(prod, "product", .4);
    }
  };
})();
