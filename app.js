(() => {
  const data = window.PEDSONC_DATA;

  // ---------- Theme Toggle ----------
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("pedsonc_theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(t) {
    htmlEl.setAttribute("data-theme", t);
    themeIcon.textContent = t === "dark" ? "☀️" : "🌙";
    localStorage.setItem("pedsonc_theme", t);
  }
  themeToggle.addEventListener("click", () => {
    applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // ---------- Online / Offline Badge ----------
  const offlineBadge = document.getElementById("offlineBadge");
  function updateOnlineStatus() {
    offlineBadge.classList.toggle("hidden", navigator.onLine);
  }
  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();

  // ---------- Navigation ----------
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Segmented subtabs in Learn
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".subtab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`subtab-${btn.dataset.subtab}`).classList.add("active");
    });
  });

  // ---------- Render Emergencies + Interactive Decision Tree ----------
  const emergencyList = document.getElementById("emergencyList");
  data.emergencies.forEach((em) => {
    const card = document.createElement("article");
    card.className = `card emergency-${em.severity}`;
    card.innerHTML = `
      <div class="card-header">
        <h2>${em.title}</h2>
        <span class="pill ${em.severity === "critical" ? "critical" : "warn"}">${em.badge}</span>
      </div>
      <p class="small" style="margin-bottom:8px;">${em.summary}</p>
      <div class="eli5"><strong>Plain English:</strong> ${em.eli5}</div>
      <button class="detail-toggle">Open Red Flags & Action Tree ▾</button>
      <div class="expandable hidden">
        <strong style="font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;color:var(--danger);">Red Flags</strong>
        <ul class="red-flags">${em.redFlags.map((r) => `<li>${r}</li>`).join("")}</ul>
        <div class="tree-box"></div>
      </div>
    `;
    const toggleBtn = card.querySelector(".detail-toggle");
    const expandable = card.querySelector(".expandable");
    const treeBox = card.querySelector(".tree-box");

    toggleBtn.addEventListener("click", () => {
      const opening = expandable.classList.contains("hidden");
      expandable.classList.toggle("hidden");
      toggleBtn.textContent = opening ? "Hide Details ▴" : "Open Red Flags & Action Tree ▾";
      if (opening && !treeBox.innerHTML) renderTreeNode(treeBox, em.tree, em.tree);
    });
    emergencyList.appendChild(card);
  });

  function renderTreeNode(container, node, rootNode) {
    container.innerHTML = `<p class="tree-q">${node.q}</p><div class="tree-opts"></div>`;
    const optsDiv = container.querySelector(".tree-opts");
    node.options.forEach((opt) => {
      const b = document.createElement("button");
      b.className = "btn secondary full";
      b.style.textAlign = "left";
      b.textContent = opt.label;
      b.addEventListener("click", () => {
        if (opt.next) {
          renderTreeNode(container, opt.next, rootNode);
        } else {
          const isMild = /LOW|PREVENTION|CLOSE|EXPEDITED|URGENT/.test(opt.outcome);
          container.innerHTML = `
            <div class="tree-outcome ${isMild ? "mild" : ""}">
              <h4>${opt.outcome}</h4>
              <ol>${opt.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
            <button class="btn ghost small" style="margin-top:8px;">↺ Restart Tree</button>
          `;
          container.querySelector("button").addEventListener("click", () => renderTreeNode(container, rootNode, rootNode));
        }
      });
      optsDiv.appendChild(b);
    });
  }

  // ---------- Render Diseases ----------
  const diseaseList = document.getElementById("diseaseList");
  data.diseases.forEach((d) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <h2>${d.name}</h2>
        <span class="pill teal">${d.tag}</span>
      </div>
      <div class="kv-row"><strong>Peak Age:</strong> ${d.peakAge}</div>
      <div class="kv-row"><strong>Classic Look:</strong> ${d.presentation}</div>
      <button class="detail-toggle">Labs, Basics & Therapy Phases ▾</button>
      <div class="expandable hidden">
        <div class="kv-row"><strong>Key Workup:</strong> ${d.keyLabs}</div>
        <div class="kv-row"><strong>Staging / Risk Basics:</strong> ${d.basics}</div>
        <div class="kv-row"><strong>Treatment Overview:</strong> ${d.phases}</div>
      </div>
    `;
    const btn = card.querySelector(".detail-toggle");
    const exp = card.querySelector(".expandable");
    btn.addEventListener("click", () => {
      const opening = exp.classList.contains("hidden");
      exp.classList.toggle("hidden");
      btn.textContent = opening ? "Hide Details ▴" : "Labs, Basics & Therapy Phases ▾";
    });
    diseaseList.appendChild(card);
  });

  // ---------- Render Glossary ----------
  const glossaryList = document.getElementById("glossaryList");
  const glossarySearch = document.getElementById("glossarySearch");
  function renderGlossary(q = "") {
    const query = q.trim().toLowerCase();
    const filtered = data.glossary.filter(
      (g) => g.term.toLowerCase().includes(query) || g.def.toLowerCase().includes(query)
    );
    glossaryList.innerHTML = filtered.length
      ? filtered
          .map(
            (g) => `
        <article class="card" style="padding:12px 14px;">
          <h3 style="color:var(--primary);margin-bottom:4px;">${g.term}</h3>
          <p style="margin:0;font-size:13.5px;">${g.def}</p>
        </article>`
          )
          .join("")
      : `<div class="card"><p class="muted small" style="margin:0;">No matching terms for "${q}".</p></div>`;
  }
  renderGlossary();
  glossarySearch.addEventListener("input", (e) => renderGlossary(e.target.value));

  // ---------- Calculators ----------
  document.getElementById("calcAncBtn").addEventListener("click", () => {
    const rawWbc = parseFloat(document.getElementById("ancWbc").value);
    const segs = parseFloat(document.getElementById("ancSegs").value) || 0;
    const bands = parseFloat(document.getElementById("ancBands").value) || 0;
    const out = document.getElementById("ancResult");
    out.classList.remove("hidden", "ok", "warn", "critical");

    if (isNaN(rawWbc) || rawWbc < 0) {
      out.classList.add("warn");
      out.innerHTML = "Enter a valid WBC count (e.g. 2.4 for 2.4×10³/µL or 2400).";
      return;
    }
    const wbcCells = rawWbc < 50 ? rawWbc * 1000 : rawWbc;
    const anc = Math.round((wbcCells * (segs + bands)) / 100);
    let label = "Normal (≥1,500/µL)";
    let cls = "ok";
    if (anc < 100) {
      label = "PROFOUND Neutropenia (<100/µL) — High sepsis risk!";
      cls = "critical";
    } else if (anc < 500) {
      label = "SEVERE Neutropenia (<500/µL) — FN threshold!";
      cls = "critical";
    } else if (anc < 1000) {
      label = "Moderate Neutropenia (500–999/µL)";
      cls = "warn";
    } else if (anc < 1500) {
      label = "Mild Neutropenia (1,000–1,499/µL)";
      cls = "warn";
    }
    out.classList.add(cls);
    out.innerHTML = `<strong>ANC = ${anc.toLocaleString()} /µL</strong><br/>${label}`;
  });

  document.getElementById("calcBsaBtn").addEventListener("click", () => {
    const wt = parseFloat(document.getElementById("bsaWeight").value);
    const ht = parseFloat(document.getElementById("bsaHeight").value);
    const out = document.getElementById("bsaResult");
    out.classList.remove("hidden", "ok", "warn", "info");

    if (isNaN(wt) || isNaN(ht) || wt <= 0 || ht <= 0) {
      out.classList.add("warn");
      out.innerHTML = "Enter valid weight (kg) and height (cm).";
      return;
    }
    const mosteller = Math.sqrt((ht * wt) / 3600);
    const haycock = 0.024265 * Math.pow(ht, 0.3964) * Math.pow(wt, 0.5378);
    // Holliday-Segar maintenance mL/hr
    let maintHr = 0;
    if (wt <= 10) maintHr = wt * 4;
    else if (wt <= 20) maintHr = 40 + (wt - 10) * 2;
    else maintHr = 60 + (wt - 20) * 1;
    const tls2L = (mosteller * 2000) / 24;
    const tls3L = (mosteller * 3000) / 24;

    out.classList.add("info");
    out.innerHTML = `
      <strong>Mosteller BSA: ${mosteller.toFixed(2)} m²</strong><br/>
      Haycock BSA: ${haycock.toFixed(2)} m²<br/>
      <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
      Maintenance Fluids (4-2-1): <strong>${maintHr.toFixed(0)} mL/hr</strong><br/>
      TLS Hyperhydration (2–3 L/m²/d): <strong>${tls2L.toFixed(0)}–${tls3L.toFixed(0)} mL/hr</strong>
    `;
  });

  // TLS Risk check
  const tlsChecks = document.querySelectorAll("#tlsChecks input");
  const tlsRiskResult = document.getElementById("tlsRiskResult");
  function updateTlsRisk() {
    let high = false, int = false;
    tlsChecks.forEach((c) => {
      if (c.checked) {
        if (c.value === "high") high = true;
        if (c.value === "int") int = true;
      }
    });
    tlsRiskResult.className = "result-box";
    if (high) {
      tlsRiskResult.classList.add("critical");
      tlsRiskResult.innerHTML = "<strong>HIGH RISK TLS:</strong> Start hyperhydration (no K+), telemetry, q4–6h TLS labs, and discuss <strong>rasburicase</strong> (check G6PD first!).";
    } else if (int) {
      tlsRiskResult.classList.add("warn");
      tlsRiskResult.innerHTML = "<strong>INTERMEDIATE RISK TLS:</strong> Start hydration, allopurinol prophylaxis, and q6–12h TLS labs.";
    } else {
      tlsRiskResult.classList.add("info");
      tlsRiskResult.innerHTML = "Select features above to see simplified TLS risk guidance.";
    }
  }
  tlsChecks.forEach((c) => c.addEventListener("change", updateTlsRisk));

  // ---------- Checklists (Persistent) ----------
  const checklistContainer = document.getElementById("checklistContainer");
  const savedChecks = JSON.parse(localStorage.getItem("pedsonc_checks") || "{}");

  function renderChecklists() {
    checklistContainer.innerHTML = "";
    data.checklists.forEach((list) => {
      const doneCount = list.items.filter((_, idx) => savedChecks[`${list.id}-${idx}`]).length;
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <h2>${list.title}</h2>
          <span class="pill ${doneCount === list.items.length ? "ok" : "teal"}">${doneCount}/${list.items.length}</span>
        </div>
        <div class="check-group"></div>
        <button class="btn ghost small" style="margin-top:8px;">↺ Clear Checklist</button>
      `;
      const group = card.querySelector(".check-group");
      list.items.forEach((item, idx) => {
        const key = `${list.id}-${idx}`;
        const checked = !!savedChecks[key];
        const row = document.createElement("label");
        row.className = `check-row ${checked ? "done" : ""}`;
        row.innerHTML = `<input type="checkbox" ${checked ? "checked" : ""} /><span>${item}</span>`;
        row.querySelector("input").addEventListener("change", (e) => {
          savedChecks[key] = e.target.checked;
          localStorage.setItem("pedsonc_checks", JSON.stringify(savedChecks));
          renderChecklists();
        });
        group.appendChild(row);
      });
      card.querySelector("button").addEventListener("click", () => {
        list.items.forEach((_, idx) => delete savedChecks[`${list.id}-${idx}`]);
        localStorage.setItem("pedsonc_checks", JSON.stringify(savedChecks));
        renderChecklists();
      });
      checklistContainer.appendChild(card);
    });
  }
  renderChecklists();

  // ---------- Flashcards ----------
  let deck = data.flashcards.map((c, i) => ({ ...c, id: i }));
  let cardIndex = 0;
  let mastered = new Set(JSON.parse(localStorage.getItem("pedsonc_mastered") || "[]"));

  const flashcard = document.getElementById("flashcard");
  const flashQ = document.getElementById("flashQ");
  const flashA = document.getElementById("flashA");
  const flashCounter = document.getElementById("flashCounter");
  const flashMastered = document.getElementById("flashMastered");
  const flashGotIt = document.getElementById("flashGotIt");

  function renderCard() {
    const c = deck[cardIndex];
    flashcard.classList.remove("flipped");
    flashQ.textContent = c.q;
    flashA.textContent = c.a;
    flashCounter.textContent = `Card ${cardIndex + 1} of ${deck.length}`;
    flashMastered.textContent = `${mastered.size} mastered`;
    flashGotIt.textContent = mastered.has(c.id) ? "Mastered ✓" : "Mark Mastered";
  }

  flashcard.addEventListener("click", () => flashcard.classList.toggle("flipped"));
  flashcard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flashcard.classList.toggle("flipped");
    }
  });
  document.getElementById("flashPrev").addEventListener("click", () => {
    cardIndex = (cardIndex - 1 + deck.length) % deck.length;
    renderCard();
  });
  document.getElementById("flashNext").addEventListener("click", () => {
    cardIndex = (cardIndex + 1) % deck.length;
    renderCard();
  });
  flashGotIt.addEventListener("click", () => {
    const c = deck[cardIndex];
    if (mastered.has(c.id)) mastered.delete(c.id);
    else mastered.add(c.id);
    localStorage.setItem("pedsonc_mastered", JSON.stringify([...mastered]));
    renderCard();
  });
  document.getElementById("flashShuffle").addEventListener("click", () => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    cardIndex = 0;
    renderCard();
  });
  document.getElementById("flashReset").addEventListener("click", () => {
    mastered.clear();
    localStorage.removeItem("pedsonc_mastered");
    cardIndex = 0;
    renderCard();
  });
  renderCard();

  // ---------- Register Service Worker ----------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
