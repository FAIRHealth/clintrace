/* Leaderboard rendering. Data: window.CLINTRACE_LEADERBOARD (assets/data/leaderboard.js). */
(function () {
  const DATA = window.CLINTRACE_LEADERBOARD;
  if (!DATA) return;

  const TYPE_LABEL = { proprietary: "Proprietary", open: "Open-source", medical: "Medical" };
  const fmt = (v) => (v == null || Number.isNaN(v) ? "–" : v.toFixed(1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

  // Derived scores ------------------------------------------------------------
  const allMetrics = DATA.tasks.flatMap((t) => t.metrics.map((m) => m.key));
  const scoreModels = (results) => DATA.models.map((m) => {
    const r = results[m.id];
    const tasks = {};
    DATA.tasks.forEach((t) => { tasks[t.id] = mean(t.metrics.map((x) => r[x.key][0])); });
    return { ...m, r, tasks, overall: mean(allMetrics.map((k) => r[k][0])) };
  });

  // Column definitions per view ---------------------------------------------------
  function columns(view) {
    if (view === "overall") {
      return [
        { id: "overall", label: "Overall", title: "Unweighted mean of all 19 metrics", get: (m) => m.overall, bar: true },
        ...DATA.tasks.map((t, i) => ({ id: t.id, label: `T${i + 1}`, title: `${t.short}: ${t.name} (mean of ${t.metrics.length} metrics)`, get: (m) => m.tasks[t.id] })),
      ];
    }
    const task = DATA.tasks.find((t) => t.id === view);
    return [
      { id: "avg", label: "Task avg", title: `Mean of the ${task.metrics.length} ${task.short} metrics`, get: (m) => m.tasks[task.id], bar: true },
      ...task.metrics.map((x) => ({
        id: x.key, label: x.short + (x.llj ? "*" : ""), title: `${x.name}${x.llj ? " (LLM judge)" : ""}: ${x.desc}`,
        get: (m) => m.r[x.key][0], spread: (m) => m.r[x.key].slice(1),
      })),
    ];
  }

  function logo(m, base) {
    if (m.logo) return `<img src="${base}assets/logos/${esc(m.logo)}" alt="" loading="lazy">`;
    return `<span class="ph" aria-hidden="true">${esc(m.name[0])}</span>`;
  }

  // Tooltip -------------------------------------------------------------------------
  let tip;
  function showTip(html, ev) {
    if (!tip) { tip = document.createElement("div"); tip.className = "tip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
    tip.innerHTML = html;
    tip.classList.add("show");
    const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
    let x = ev.clientX + pad, y = ev.clientY + pad;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - pad;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - pad;
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  }
  const hideTip = () => tip && tip.classList.remove("show");

  function breakdown(m) {
    const rows = DATA.tasks.map((t) => `${t.short} ${esc(t.name)}: <b>${fmt(m.tasks[t.id])}</b>`).join("<br>");
    return `<b>${esc(m.name)}</b> · overall <b>${fmt(m.overall)}</b><br>${rows}`;
  }

  // Table ---------------------------------------------------------------------------
  function render(host, state) {
    const base = host.dataset.base || "";
    const dataset = DATA.datasets[state.split];
    const MODELS = scoreModels(dataset.results);
    const vmr = state.split === "VMR";
    const source = `<a href="paper/ClinTRACE.pdf#page=${dataset.page}">${state.split} · Table ${dataset.table}</a>`;
    const uncertainty = vmr ? "Mean ± sample SD across three seeds" : "Mean [95% confidence interval]";
    const cols = columns(state.view);
    const sortCol = cols.find((c) => c.id === state.sort) || cols[0];
    let models = MODELS.filter((m) => state.types.has(m.type));
    models.sort((a, b) => (sortCol.get(b) - sortCol.get(a)) * (state.asc ? -1 : 1));
    if (state.limit) models = models.slice(0, state.limit);

    // best / second among visible models, per column
    const marks = {};
    cols.forEach((c) => {
      const vals = [...new Set(MODELS.filter((m) => state.types.has(m.type)).map((m) => +c.get(m).toFixed(1)))].sort((a, b) => b - a);
      marks[c.id] = { best: vals[0], second: vals[1] };
    });

    const head = cols.map((c) => {
      const sorted = c.id === sortCol.id;
      const aria = sorted ? ` aria-sort="${state.asc ? "ascending" : "descending"}"` : "";
      const arrow = state.limit ? "" : `<span class="arrow">${sorted && state.asc ? "▲" : "▼"}</span>`;
      return `<th class="num${state.limit ? " nosort" : ""}" data-col="${c.id}"${aria} scope="col"><abbr title="${esc(c.title)}">${esc(c.label)}</abbr>${arrow}</th>`;
    }).join("");

    const body = models.map((m, i) => {
      const cells = cols.map((c) => {
        const v = c.get(m);
        const r = +v.toFixed(1);
        const cls = r === marks[c.id].best ? " best" : r === marks[c.id].second ? " second" : "";
        if (c.bar) {
          return `<td class="num score overall${cls}"><div class="barcell" data-tip="${m.id}"><div class="bar" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, v))}%"></span></div><span class="v">${fmt(v)}</span></div></td>`;
        }
        const bounds = c.spread?.(m).map(fmt);
        const ci = bounds ? `<span class="ci">${vmr ? "± " + bounds[0] : "[" + bounds.join(", ") + "]"}</span>` : "";
        return `<td class="num score${cls}"><span class="v">${fmt(v)}</span>${ci}</td>`;
      }).join("");
      const size = m.size ? ` · ${esc(m.size)}` : "";
      return `<tr>
        <td class="rank${i < 3 ? " top" : ""}">${i + 1}</td>
        <td><div class="model">${logo(m, base)}<div><div class="nm">${esc(m.name)}</div><div class="org"><span class="type"><span class="dot ${m.type}"></span>${TYPE_LABEL[m.type]}</span> · ${esc(m.org)}${size}</div></div></div></td>
        ${cells}</tr>`;
    }).join("");

    host.querySelector(".table-wrap").innerHTML = `<table>
      <thead><tr><th class="nosort" scope="col">#</th><th class="nosort" scope="col">Model</th>${head}</tr></thead>
      <tbody>${body}</tbody></table>`;

    if (!state.limit) {
      host.querySelectorAll("thead th[data-col]").forEach((th) => {
        th.addEventListener("click", () => {
          if (state.sort === th.dataset.col) state.asc = !state.asc;
          else { state.sort = th.dataset.col; state.asc = false; }
          render(host, state);
        });
      });
    }
    host.querySelectorAll("[data-tip]").forEach((el) => {
      const m = MODELS.find((x) => x.id === el.dataset.tip);
      el.addEventListener("mousemove", (ev) => showTip(breakdown(m), ev));
      el.addEventListener("mouseleave", hideTip);
    });

    const titleEl = host.querySelector("[data-title]");
    const notesEl = host.querySelector("[data-notes]");
    if (titleEl) {
      if (state.view === "overall") {
        titleEl.innerHTML = `<h3>Overall</h3><span class="muted">${source} · Mean of 19 metrics</span>`;
      } else {
        const t = DATA.tasks.find((x) => x.id === state.view);
        titleEl.innerHTML = `<h3>${esc(t.short)}: ${esc(t.name)}</h3><span class="muted">${source} · ${uncertainty} · ${t.kind === "longitudinal" ? "Longitudinal" : "Pointwise"} task · ${t.metrics.length} metric${t.metrics.length > 1 ? "s" : ""}</span>`;
      }
    }
    if (notesEl) {
      if (state.view === "overall") {
        notesEl.innerHTML = `<dl>${DATA.tasks.map((t, i) => `<dt>T${i + 1}</dt><dd>${esc(t.name)} — mean of ${t.metrics.map((x) => esc(x.short) + (x.llj ? "*" : "")).join(", ")}</dd>`).join("")}</dl>
          <p>Scores are percentages. Overall = unweighted mean of all 19 metric means. Task scores average each task’s metrics. Averages use the rounded percentages in the paper. * = LLM judge. Bold = best, shaded = second best among the models shown. Hover a bar for the per-task breakdown.</p>`;
      } else {
        const t = DATA.tasks.find((x) => x.id === state.view);
        notesEl.innerHTML = `<dl>${t.metrics.map((x) => `<dt>${esc(x.short)}${x.llj ? "*" : ""}</dt><dd>${esc(x.desc)}</dd>`).join("")}</dl>
          <p>Scores are percentages. ${uncertainty}. Task averages use the reported means. * = LLM judge (GPT-5.6 Luna). Bold = best, shaded = second best among the models shown.</p>`;
      }
    }
  }

  // Mount ---------------------------------------------------------------------------
  document.querySelectorAll("[data-leaderboard]").forEach((host) => {
    const limit = parseInt(host.dataset.limit || "0", 10) || 0;
    const splits = host.closest("section").querySelectorAll("[data-split]");
    const split = splits.length && new URLSearchParams(location.search).get("dataset") === "RLR" ? "RLR" : "VMR";
    const state = { split, view: "overall", sort: "overall", asc: false, types: new Set(["proprietary", "open", "medical"]), limit };

    function syncSplit() {
      splits.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.split === state.split)));
    }
    syncSplit();
    splits.forEach(btn => btn.addEventListener("click", () => {
      state.split = btn.dataset.split;
      const url = new URL(location.href);
      url.searchParams.set("dataset", state.split);
      history.replaceState(null, "", url);
      syncSplit();
      render(host, state);
    }));

    const tabs = host.querySelector(".tabs[data-views]");
    if (tabs) {
      const views = [{ id: "overall", label: "Overall" }, ...DATA.tasks.map((t, i) => ({ id: t.id, label: `T${i + 1} · ${t.tab || t.name}` }))];
      tabs.setAttribute("role", "tablist");
      tabs.innerHTML = views.map((v, i) => `<button class="tab" role="tab" data-view="${v.id}" data-hash="${i === 0 ? "overall" : "task" + i}" aria-selected="${i === 0}">${esc(v.label)}</button>`).join("");
      const select = (btn, push) => {
        tabs.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        state.view = btn.dataset.view;
        state.sort = state.view === "overall" ? "overall" : "avg";
        state.asc = false;
        if (push) {
          history.replaceState(null, "", "#" + btn.dataset.hash);
          if (window.clintraceTrack) window.clintraceTrack("leaderboard-" + btn.dataset.hash);
        }
        render(host, state);
      };
      tabs.querySelectorAll(".tab").forEach((btn) => btn.addEventListener("click", () => select(btn, true)));
      tabs.addEventListener("keydown", (ev) => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        const list = [...tabs.querySelectorAll(".tab")];
        const i = list.findIndex((b) => b.getAttribute("aria-selected") === "true");
        const next = list[(i + (ev.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
        next.focus(); select(next, true);
      });
      const fromHash = [...tabs.querySelectorAll(".tab")].find(b => b.dataset.hash === location.hash.slice(1));
      if (fromHash) { select(fromHash, false); return wireFilters(); }
    }
    render(host, state);
    wireFilters();

    function wireFilters() {
      host.querySelectorAll(".filter[data-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const type = btn.dataset.type;
          if (state.types.has(type) && state.types.size === 1) return; // keep at least one group
          state.types.has(type) ? state.types.delete(type) : state.types.add(type);
          btn.setAttribute("aria-pressed", String(state.types.has(type)));
          render(host, state);
        });
      });
    }
  });
})();
