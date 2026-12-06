(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });

  nav.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link || window.matchMedia("(min-width: 900px)").matches) return;
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Menu";
  });
})();

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("video[data-src]").forEach(function (video) {
    if (reduce) return;
    video.src = video.getAttribute("data-src");
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  });
})();
