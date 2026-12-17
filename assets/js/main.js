/* Site-wide behaviour: links, visitor statistics, theme toggle, copy buttons. */

const SITE = {
  paperUrl: "",                                   // e.g. "https://openreview.net/forum?id=..."
  codeUrl: "https://github.com/FAIRHealth/clintrace",
  goatcounterCode: "clintrace",
};

(function () {
  // Visitor statistics -------------------------------------------------------
  window.clintraceTrack = function () {};
  if (/^[a-z0-9-]+$/i.test(SITE.goatcounterCode)) {
    const counter = document.createElement("script");
    counter.async = true;
    counter.src = "https://gc.zgo.at/count.js";
    counter.dataset.goatcounter = `https://${SITE.goatcounterCode}.goatcounter.com/count`;
    document.head.appendChild(counter);
    // Named events, e.g. which leaderboard tab or outbound link was used.
    window.clintraceTrack = (name) => {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: name, title: name, event: true });
      }
    };
    document.querySelectorAll("[data-analytics-note]").forEach((el) => { el.hidden = false; });
  }

  // Links ------------------------------------------------------------------
  document.querySelectorAll("[data-link]").forEach((el) => {
    const url = SITE[el.dataset.link];
    if (url) {
      el.href = url;
      if (/^https?:/.test(url)) { el.target = "_blank"; el.rel = "noopener"; }
      el.addEventListener("click", () => window.clintraceTrack("click-" + el.dataset.link));
    } else {
      el.classList.add("disabled");
      el.setAttribute("aria-disabled", "true");
      const label = el.querySelector("[data-soon]");
      if (label) label.textContent = label.dataset.soon;
    }
  });

  // Theme ------------------------------------------------------------------
  const root = document.documentElement;
  const KEY = "clintrace-theme";
  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
  if (stored === "light" || stored === "dark") root.dataset.theme = stored;

  const button = document.querySelector(".theme-toggle");
  if (button) {
    button.addEventListener("click", () => {
      const dark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem(KEY, root.dataset.theme); } catch (e) { /* ignore */ }
    });
  }

  // Copy buttons -------------------------------------------------------------
  document.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.target);
      try {
        await navigator.clipboard.writeText(target.innerText);
        btn.textContent = "Copied";
      } catch (e) {
        btn.textContent = "Select & copy";
      }
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    });
  });
})();
