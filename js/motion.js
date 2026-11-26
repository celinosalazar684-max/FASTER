/* Movimento FASTER: apenas a Home e apenas a mascote 3D (uma só imagem).
   1) Entrada curta (CSS, uma vez).  2) Pequeno aceno de aprovação (CSS, uma vez).
   3) Inclinação suave a seguir o rato (só desktop, só com o rato em cima da Home).
   Nada em loop. Respeita "reduzir movimento". Só transform/opacity. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = (navigator.connection || {}).saveData === true;

  function init() {
    var hero = document.getElementById("home"), box = document.getElementById("heroMascot");
    if (!hero || !box) return;
    var move = box.querySelector(".mascot-move"), img = box.querySelector(".mascot-img");
    if (reduce) { box.classList.add("rest"); return; }    // fica na pose final, parada

    // Entrada + aceno: classes CSS (uma vez)
    var seen = false; try { seen = sessionStorage.getItem("faster.home") === "1"; } catch (e) {}
    if (seen) box.classList.add("rest");
    if (!seen) {
      var go = function () { box.classList.add("enter"); try { sessionStorage.setItem("faster.home", "1"); } catch (e) {} };
      if (img.decode) img.decode().then(go, go); else go();
    }

    // Inclinação suave com o rato (ponteiro fino, sem poupar dados)
    if (saveData || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick() {
      cx += (tx - cx) * .12; cy += (ty - cy) * .12;
      move.style.transform = "translate3d(" + (cx * 10).toFixed(2) + "px," + (cy * 5).toFixed(2) + "px,0) rotate(" + (cx * 2.2).toFixed(2) + "deg)";
      raf = (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) ? requestAnimationFrame(tick) : 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; kick();
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
  }
  window.FasterMotion = { init: init };
})();
