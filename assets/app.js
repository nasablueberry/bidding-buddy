/* Bidding Buddy — Round 1 static mockup.
   Screen switching and client-side filtering of the sample tender list.
   There is no data layer, no API call and no model here; every figure on the
   page is written into the HTML as sample content. */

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

  /* ---------- tender filtering ---------- */

  var notices = Array.prototype.slice.call(document.querySelectorAll(".notice[data-tags]"));
  var filterChips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var agencySel = document.querySelector("[data-agency]");
  var resultLine = document.querySelector("[data-result]");
  var state = { filter: "all", agency: "all" };

  var LABEL = {
    all: "",
    week: " closing this week",
    ready: " with every paper already on file",
    needs: " that need a document first"
  };

  function apply() {
    var shown = 0;

    notices.forEach(function (n) {
      var tags = n.dataset.tags.split(" ");
      var okFilter = state.filter === "all" || tags.indexOf(state.filter) !== -1;
      var okAgency = state.agency === "all" || tags.indexOf(state.agency) !== -1;
      var visible = okFilter && okAgency;
      n.hidden = !visible;
      if (visible) { shown += 1; }
    });

    if (!resultLine) { return; }

    if (shown === 0) {
      resultLine.textContent =
        "No tender in this sample matches that combination. Clear a filter to see the rest.";
      return;
    }

    var agencyName = state.agency === "all"
      ? ""
      : " from " + agencySel.options[agencySel.selectedIndex].text;

    resultLine.textContent =
      (shown === notices.length && state.agency === "all")
        ? "Showing all " + notices.length + " of the 24 matched tenders."
        : "Showing " + shown + " of " + notices.length + " sample tenders" +
          LABEL[state.filter] + agencyName + ".";
  }

  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      filterChips.forEach(function (c) { c.classList.remove("is-on"); });
      chip.classList.add("is-on");
      state.filter = chip.dataset.filter;
      apply();
    });
  });

  if (agencySel) {
    agencySel.addEventListener("change", function () {
      state.agency = agencySel.value;
      apply();
    });
  }

  // Chips on the award-history screen are illustrative: they highlight only.
  document.addEventListener("click", function (e) {
    var chip = e.target.closest("#awards .chip");
    if (!chip) { return; }
    Array.prototype.forEach.call(
      chip.parentElement.querySelectorAll(".chip"),
      function (c) { c.classList.remove("is-on"); }
    );
    chip.classList.add("is-on");
  });

  apply();
})();
