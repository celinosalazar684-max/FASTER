/* Movimento FASTER (v9) · ver docs/MOTION.md
   1) Home: entrada heroica da mascote (uma vez por sessão), loops discretos em CSS e parallax por camadas com o rato.
   2) Resto do site: títulos e grupos de cartões entram ao rolar (uma vez).
   3) Loops pausam quando a sua secção sai do ecrã.
   Nada disto corre com "reduzir movimento"; o parallax também não corre com "poupar dados" nem em ecrãs táteis. */
(function () {
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var reduce = mq("(prefers-reduced-motion: reduce)");
  var saveData = (navigator.connection || {}).saveData === true;
  var hasIO = "IntersectionObserver" in window;

  function hero() {
    var hero = document.getElementById("home"), box = document.getElementById("heroMascot");
    if (!hero || !box) return;
    if (reduce) { box.classList.add("rest"); return; }

    var seen = false; try { seen = sessionStorage.getItem("faster.home") === "1"; } catch (e) {}
    if (seen) box.classList.add("rest");
    else {
      var img = box.querySelector(".mascot-img");
      var go = function () { box.classList.add("enter"); try { sessionStorage.setItem("faster.home", "1"); } catch (e) {} };
      if (img && img.decode) img.decode().then(go, go); else go();
    }

    // Parallax: o rato define --px/--py (-1 a 1); o CSS move fundo, mascote e seringa a velocidades diferentes.
    if (saveData || !mq("(hover:hover) and (pointer:fine)")) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick() {
      cx += (tx - cx) * .1; cy += (ty - cy) * .1;
      hero.style.setProperty("--px", cx.toFixed(3)); hero.style.setProperty("--py", cy.toFixed(3));
      raf = (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) ? requestAnimationFrame(tick) : 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; kick();
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
  }

  function reveal() {
    if (reduce || !hasIO) return;                          // sem IO ou com "reduzir movimento", tudo fica visível
    document.documentElement.classList.add("rv-on");
    var nodes = document.querySelectorAll("main section:not(.hero) h2, main section:not(.hero) .kicker, main section:not(.hero) .sub");
    Array.prototype.forEach.call(nodes, function (n) { n.classList.add("rv"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".rv, [data-stagger], [data-reveal]"), function (n) { io.observe(n); });
  }

  function pauseOffscreen() {
    if (reduce || !hasIO) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".hero, .loop-zone"), function (n) { io.observe(n); });
  }

  window.FasterMotion = { init: function () { hero(); reveal(); pauseOffscreen(); } };
})();
