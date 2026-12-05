/* Bidding Buddy — Round 1 static mockup.
   Screen switching only. There is no data layer, no API call and no model here;
   every figure on the page is written into the HTML as sample content. */

(function () {
  "use strict";

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen"));

  function show(name) {
    screens.forEach(function (s) {
      s.classList.toggle("is-active", s.id === name);
    });
    tabs.forEach(function (t) {
      var on = t.dataset.screen === name;
      t.classList.toggle("is-active", on);
      if (on) { t.setAttribute("aria-current", "page"); }
      else { t.removeAttribute("aria-current"); }
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () { show(t.dataset.screen); });
  });

  // In-page links that jump between screens.
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-goto]");
    if (!el) { return; }
    e.preventDefault();
    show(el.dataset.goto);
  });

  // Chips are illustrative in the mockup: they highlight, they do not filter.
  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip || chip.tagName === "SELECT") { return; }
    var row = chip.parentElement;
    Array.prototype.forEach.call(row.querySelectorAll(".chip"), function (c) {
      c.classList.remove("is-on");
    });
    chip.classList.add("is-on");
  });
})();
