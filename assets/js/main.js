/* Site-wide behaviour: links, theme toggle, copy buttons. */

const SITE = {
  codeUrl: "https://github.com/FAIRHealth/clintrace",
};

(function () {
  // Visitor statistics are handled by the Statcounter snippet in each HTML page.
  // Kept as a no-op so existing click/tab tracking calls don't break.
  window.clintraceTrack = function () {};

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
