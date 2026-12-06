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
  document.querySelectorAll(".video-stage video[data-src]").forEach(function (video) {
    if (reduce) return;
    video.src = video.getAttribute("data-src");
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  });
})();

(function () {
  var dialog = document.getElementById("promo-dialog");
  if (!dialog) return;
  var video = dialog.querySelector("video");

  document.querySelectorAll("[data-promo-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (video && !video.getAttribute("src")) video.src = video.getAttribute("data-full");
      dialog.showModal();
      if (!video) return;
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    });
  });

  dialog.addEventListener("close", function () {
    if (video) video.pause();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
})();
