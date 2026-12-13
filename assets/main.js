(function () {
  var header = document.querySelector(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var box = document.querySelector(".lightbox");
  if (box) {
    var big = box.querySelector("img");
    document.querySelectorAll(".shots-strip img").forEach(function (img) {
      img.addEventListener("click", function () {
        big.src = img.getAttribute("data-full") || img.src;
        big.alt = img.alt;
        box.classList.add("open");
      });
    });
    box.addEventListener("click", function () { box.classList.remove("open"); big.removeAttribute("src"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.click(); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
