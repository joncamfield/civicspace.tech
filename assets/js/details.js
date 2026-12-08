// Progressive enhancement for the <details> sections:
//  - opens collapsed ancestors when you follow a #link (TOC, in-text links, shared URLs)
//  - Expand all / Collapse all buttons
//  - opens everything while printing
(function () {
  "use strict";

  function openAncestors(el) {
    for (var d = el && el.closest ? el.closest("details") : null; d;
         d = d.parentElement ? d.parentElement.closest("details") : null) {
      d.open = true;
    }
  }

  function reveal(hash, scroll) {
    if (!hash || hash.length < 2) return;
    var t;
    try { t = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    if (!t) return;
    openAncestors(t);
    if (scroll) t.scrollIntoView();
  }

  document.addEventListener("DOMContentLoaded", function () { reveal(location.hash, true); });
  window.addEventListener("hashchange", function () { reveal(location.hash, true); });

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="#"]');
    if (link) reveal(link.getAttribute("href"), false); // default navigation then scrolls to the opened target

    var btn = e.target.closest && e.target.closest("[data-details-toggle]");
    if (btn) {
      var open = btn.getAttribute("data-details-toggle") === "open";
      document.querySelectorAll(".page__content details").forEach(function (d) { d.open = open; });
    }
  });

  window.addEventListener("beforeprint", function () {
    document.querySelectorAll(".page__content details").forEach(function (d) {
      d.setAttribute("data-was-open", d.open ? "1" : "0");
      d.open = true;
    });
  });
  window.addEventListener("afterprint", function () {
    document.querySelectorAll(".page__content details[data-was-open]").forEach(function (d) {
      d.open = d.getAttribute("data-was-open") === "1";
      d.removeAttribute("data-was-open");
    });
  });
})();
