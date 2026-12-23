(() => {
  const data = window.PEDSONC_DATA;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // ---------- Storage Helpers ----------
  const loadJSON = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const saveJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  let bookmarks = new Set(loadJSON("pedsonc_bookmarks", []));
  let notes = loadJSON("pedsonc_notes", {});
  const savedCountEl = document.getElementById("savedCount");

  // Unified lookup index for Search & Saved drawer
  const indexItems = [];

  function updateSavedBadge() {
    const unique = new Set([...bookmarks, ...Object.keys(notes).filter((k) => notes[k]?.trim())]);
    const count = unique.size;
    savedCountEl.textContent = count;
    savedCountEl.classList.toggle("hidden", count === 0);
  }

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

  // ---------- Navigation Helpers ----------
  let currentTab = "sos";
  const tabScroll = {};

  function switchTab(tabName) {
    if (tabName === currentTab) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    tabScroll[currentTab] = window.scrollY;
    currentTab = tabName;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    window.scrollTo({ top: tabScroll[tabName] || 0, behavior: "auto" });
  }
  function switchLearnSubtab(sub) {
    document.querySelectorAll("#tab-learn .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.subtab === sub));
    document.querySelectorAll("#tab-learn .subtab-panel").forEach((p) => p.classList.toggle("active", p.id === `subtab-${sub}`));
  }
  function switchQuizSubtab(sub) {
    document.querySelectorAll(".quiz-seg").forEach((b) => b.classList.toggle("active", b.dataset.quiztab === sub));
    document.querySelectorAll(".quiztab-panel").forEach((p) => p.classList.toggle("active", p.id === `quiztab-${sub}`));
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  document.querySelectorAll("#tab-learn .seg-btn").forEach((btn) => btn.addEventListener("click", () => switchLearnSubtab(btn.dataset.subtab)));
  document.querySelectorAll(".quiz-seg").forEach((btn) => btn.addEventListener("click", () => switchQuizSubtab(btn.dataset.quiztab)));

  // Populate dynamic study counts
  const flashTabBtn = document.getElementById("flashTabBtn");
  const mcqTabBtn = document.getElementById("mcqTabBtn");
  if (flashTabBtn) flashTabBtn.textContent = `Flashcards (${data.flashcards.length})`;
  if (mcqTabBtn) mcqTabBtn.textContent = `Mini-Quiz (${data.quiz.length})`;

  // ---------- Modals ----------
  function syncModalScrollLock() {
    const anyOpen = document.querySelector(".modal:not(.hidden)") !== null;
    document.body.classList.toggle("modal-open", anyOpen);
  }
  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
    syncModalScrollLock();
  }
  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
    syncModalScrollLock();
  }
  document.querySelectorAll(".close-modal").forEach((b) => {
    b.addEventListener("click", () => closeModal(b.dataset.close));
  });
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModal(m.id);
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openModals = [...document.querySelectorAll(".modal:not(.hidden)")];
      if (openModals.length) closeModal(openModals[openModals.length - 1].id);
    }
  });

  // ---------- Card Action Bar (Bookmark + Note) ----------
  let activeNoteKey = null;
  const noteModalTitle = document.getElementById("noteModalTitle");
  const noteTextarea = document.getElementById("noteTextarea");

  function buildActionsBar(cardKey, title) {
    const wrap = document.createElement("div");
    const bar = document.createElement("div");
    bar.className = "card-actions";

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = "chip-btn";
    starBtn.dataset.starKey = cardKey;

    const noteBtn = document.createElement("button");
    noteBtn.type = "button";
    noteBtn.className = "chip-btn";
    noteBtn.dataset.noteKey = cardKey;

    const preview = document.createElement("div");
    preview.className = "note-preview hidden";
    preview.dataset.notePreview = cardKey;

    function sync() {
      const isStar = bookmarks.has(cardKey);
      starBtn.classList.toggle("starred", isStar);
      starBtn.textContent = isStar ? "★ Saved" : "☆ Save";

      const txt = (notes[cardKey] || "").trim();
      noteBtn.classList.toggle("has-note", !!txt);
      noteBtn.textContent = txt ? "📝 Edit Note" : "📝 Add Note";
      preview.classList.toggle("hidden", !txt);
      preview.textContent = txt;
    }
    sync();

    starBtn.addEventListener("click", () => {
      if (bookmarks.has(cardKey)) bookmarks.delete(cardKey);
      else bookmarks.add(cardKey);
      saveJSON("pedsonc_bookmarks", [...bookmarks]);
      syncCardUI(cardKey);
      updateSavedBadge();
    });

    noteBtn.addEventListener("click", () => {
      activeNoteKey = cardKey;
      noteModalTitle.textContent = `Note: ${title}`;
      noteTextarea.value = notes[cardKey] || "";
      openModal("noteModal");
      setTimeout(() => noteTextarea.focus(), 50);
    });

    bar.append(starBtn, noteBtn);
    wrap.append(bar, preview);
    return wrap;
  }

  function syncCardUI(cardKey) {
    const isStar = bookmarks.has(cardKey);
    document.querySelectorAll(`[data-star-key="${cardKey}"]`).forEach((b) => {
      b.classList.toggle("starred", isStar);
      b.textContent = isStar ? "★ Saved" : "☆ Save";
    });
    const txt = (notes[cardKey] || "").trim();
    document.querySelectorAll(`[data-note-key="${cardKey}"]`).forEach((b) => {
      b.classList.toggle("has-note", !!txt);
      b.textContent = txt ? "📝 Edit Note" : "📝 Add Note";
    });
    document.querySelectorAll(`[data-note-preview="${cardKey}"]`).forEach((p) => {
      p.classList.toggle("hidden", !txt);
      p.textContent = txt;
    });
  }

  document.getElementById("saveNoteBtn").addEventListener("click", () => {
    if (!activeNoteKey) return;
    const val = noteTextarea.value.trim();
    if (val) notes[activeNoteKey] = val;
    else delete notes[activeNoteKey];
    saveJSON("pedsonc_notes", notes);
    syncCardUI(activeNoteKey);
    updateSavedBadge();
    closeModal("noteModal");
  });

  document.getElementById("deleteNoteBtn").addEventListener("click", () => {
    if (!activeNoteKey) return;
    delete notes[activeNoteKey];
    saveJSON("pedsonc_notes", notes);
    syncCardUI(activeNoteKey);
    updateSavedBadge();
    closeModal("noteModal");
  });

  // ---------- Jump to Card ----------
  function jumpToItem(item) {
    closeModal("searchModal");
    closeModal("savedModal");
    switchTab(item.tab);
    if (item.subtab) switchLearnSubtab(item.subtab);
    setTimeout(() => {
      if (item.subtab === "glossary") {
        const gs = document.getElementById("glossarySearch");
        gs.value = item.title;
        renderGlossary(item.title);
        return;
      }
      const el = document.getElementById(`card-${item.key.replace(":", "-")}`);
      if (el) {
        const toggle = el.querySelector(".detail-toggle");
        const exp = el.querySelector(".expandable");
        if (exp && exp.classList.contains("hidden") && toggle) toggle.click();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.remove("highlight");
        void el.offsetWidth;
        el.classList.add("highlight");
      }
    }, 80);
  }

  // ---------- Render Emergencies + Interactive Decision Tree ----------
  document.getElementById("emCount").textContent = `(${data.emergencies.length})`;
  const emergencyList = document.getElementById("emergencyList");
  data.emergencies.forEach((em) => {
    const key = `em:${em.id}`;
    indexItems.push({
      key, title: em.title, cat: "Emergency", tab: "sos", subtab: null,
      text: `${em.title} ${em.badge} ${em.summary} ${em.eli5} ${em.redFlags.join(" ")}`
    });

    const card = document.createElement("article");
    card.className = `card emergency-${em.severity}`;
    card.id = `card-em-${em.id}`;
    card.innerHTML = `
      <div class="card-header">
        <h2>${esc(em.title)}</h2>
        <span class="pill ${em.severity === "critical" ? "critical" : "warn"}">${esc(em.badge)}</span>
      </div>
      <p class="small" style="margin-bottom:8px;">${esc(em.summary)}</p>
      <div class="eli5"><strong>Plain English:</strong> ${esc(em.eli5)}</div>
      <button class="detail-toggle">Open Red Flags & Action Tree ▾</button>
      <div class="expandable hidden">
        <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--danger);">Red Flags</strong>
        <ul class="red-flags">${em.redFlags.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        <div class="tree-box"></div>
      </div>
    `;
    card.appendChild(buildActionsBar(key, em.title));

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
    container.innerHTML = `<p class="tree-q">${esc(node.q)}</p><div class="tree-opts"></div>`;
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
          const isMild = /LOW|PREVENTION|CLOSE|EXPEDITED|URGENT|PAUSE|MILD|SERIAL|HYDRATE & STOP/.test(opt.outcome);
          container.innerHTML = `
            <div class="tree-outcome ${isMild ? "mild" : ""}">
              <h4>${esc(opt.outcome)}</h4>
              <ol>${opt.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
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
    const key = `dis:${d.id}`;
    indexItems.push({
      key, title: d.name, cat: "Disease", tab: "learn", subtab: "diseases",
      text: `${d.name} ${d.tag} ${d.peakAge} ${d.presentation} ${d.keyLabs} ${d.basics} ${d.phases}`
    });

    const card = document.createElement("article");
    card.className = "card";
    card.id = `card-dis-${d.id}`;
    card.innerHTML = `
      <div class="card-header">
        <h2>${esc(d.name)}</h2>
        <span class="pill teal">${esc(d.tag)}</span>
      </div>
      <div class="kv-row"><strong>Peak Age:</strong> ${esc(d.peakAge)}</div>
      <div class="kv-row"><strong>Classic Look:</strong> ${esc(d.presentation)}</div>
      <button class="detail-toggle">Labs, Basics & Therapy Phases ▾</button>
      <div class="expandable hidden">
        <div class="kv-row"><strong>Key Workup:</strong> ${esc(d.keyLabs)}</div>
        <div class="kv-row"><strong>Staging / Risk Basics:</strong> ${esc(d.basics)}</div>
        <div class="kv-row"><strong>Treatment Overview:</strong> ${esc(d.phases)}</div>
      </div>
    `;
    card.appendChild(buildActionsBar(key, d.name));

    const btn = card.querySelector(".detail-toggle");
    const exp = card.querySelector(".expandable");
    btn.addEventListener("click", () => {
      const opening = exp.classList.contains("hidden");
      exp.classList.toggle("hidden");
      btn.textContent = opening ? "Hide Details ▴" : "Labs, Basics & Therapy Phases ▾";
    });
    diseaseList.appendChild(card);
  });

  // ---------- Render Chemo Drug Cards ----------
  const drugList = document.getElementById("drugList");
  data.drugs.forEach((dr) => {
    const key = `drug:${dr.id}`;
    indexItems.push({
      key, title: dr.name, cat: "Chemo Drug", tab: "learn", subtab: "drugs",
      text: `${dr.name} ${dr.class} ${dr.badge} ${dr.toxicities} ${dr.monitor} ${dr.rescue}`
    });

    const pillCls = dr.severity === "critical" ? "critical" : dr.severity === "ok" ? "ok" : "warn";
    const card = document.createElement("article");
    card.className = `card sev-${dr.severity}`;
    card.id = `card-drug-${dr.id}`;
    card.innerHTML = `
      <div class="card-header">
        <div>
          <h2>${esc(dr.name)}</h2>
          <div class="muted small" style="margin:2px 0 0;">${esc(dr.class)}</div>
        </div>
        <span class="pill ${pillCls}">${esc(dr.badge)}</span>
      </div>
      <div class="kv-row"><strong>Major Toxicities / Pearls:</strong> ${esc(dr.toxicities)}</div>
      <button class="detail-toggle">Monitoring & Rescue / Antidote ▾</button>
      <div class="expandable hidden">
        <div class="kv-row"><strong>What to Monitor:</strong> ${esc(dr.monitor)}</div>
        <div class="eli5" style="margin-bottom:0;"><strong>Rescue / Safety Rule:</strong> ${esc(dr.rescue).replace(/\n/g, "<br/>")}</div>
      </div>
    `;
    card.appendChild(buildActionsBar(key, dr.name));

    const btn = card.querySelector(".detail-toggle");
    const exp = card.querySelector(".expandable");
    btn.addEventListener("click", () => {
      const opening = exp.classList.contains("hidden");
      exp.classList.toggle("hidden");
      btn.textContent = opening ? "Hide Details ▴" : "Monitoring & Rescue / Antidote ▾";
    });
    drugList.appendChild(card);
  });

  // ---------- Render Supportive Care Cards ----------
  const supportList = document.getElementById("supportList");
  data.supportive.forEach((sp) => {
    const key = `sup:${sp.id}`;
    indexItems.push({
      key, title: sp.title, cat: "Supportive", tab: "learn", subtab: "support",
      text: `${sp.title} ${sp.badge} ${sp.summary} ${sp.points.join(" ")}`
    });

    const card = document.createElement("article");
    card.className = "card";
    card.id = `card-sup-${sp.id}`;
    card.innerHTML = `
      <div class="card-header">
        <h2>${esc(sp.title)}</h2>
        <span class="pill teal">${esc(sp.badge)}</span>
      </div>
      <p class="small" style="margin-bottom:6px;">${esc(sp.summary)}</p>
      <button class="detail-toggle">View Practical Rules ▾</button>
      <div class="expandable hidden">
        <ul class="bullet-list">${sp.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </div>
    `;
    card.appendChild(buildActionsBar(key, sp.title));

    const btn = card.querySelector(".detail-toggle");
    const exp = card.querySelector(".expandable");
    btn.addEventListener("click", () => {
      const opening = exp.classList.contains("hidden");
      exp.classList.toggle("hidden");
      btn.textContent = opening ? "Hide Details ▴" : "View Practical Rules ▾";
    });
    supportList.appendChild(card);
  });

  // ---------- Render Glossary ----------
  const glossaryList = document.getElementById("glossaryList");
  const glossarySearch = document.getElementById("glossarySearch");
  data.glossary.forEach((g) => {
    indexItems.push({
      key: `glo:${g.term}`, title: g.term, cat: "Glossary", tab: "learn", subtab: "glossary",
      text: `${g.term} ${g.def}`
    });
  });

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
          <h3 style="color:var(--primary);margin-bottom:4px;">${esc(g.term)}</h3>
          <p style="margin:0;font-size:13.5px;">${esc(g.def)}</p>
        </article>`
          )
          .join("")
      : `<div class="card"><p class="muted small" style="margin:0;">No matching terms for "${esc(q)}".</p></div>`;
  }
  renderGlossary();
  glossarySearch.addEventListener("input", (e) => renderGlossary(e.target.value));

  // ---------- Global Search ----------
  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchResults = document.getElementById("globalSearchResults");

  function renderGlobalSearch(q = "") {
    const query = q.trim().toLowerCase();
    if (!query) {
      globalSearchResults.innerHTML = `<p class="muted small" style="text-align:center;padding:12px 0;">Type a keyword like <strong>vincristine</strong>, <strong>Wilms</strong>, <strong>typhlitis</strong>, <strong>mesna</strong>, or <strong>irradiated</strong>.</p>`;
      return;
    }
    const hits = indexItems.filter((it) => it.text.toLowerCase().includes(query)).slice(0, 25);
    if (!hits.length) {
      globalSearchResults.innerHTML = `<p class="muted small" style="text-align:center;padding:12px 0;">No matches for "${esc(q)}".</p>`;
      return;
    }
    globalSearchResults.innerHTML = "";
    hits.forEach((hit) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-hit";
      const pillType = hit.cat === "Emergency" ? "critical" : hit.cat === "Chemo Drug" ? "warn" : "teal";
      btn.innerHTML = `
        <div class="search-hit-top">
          <span class="search-hit-title">${esc(hit.title)}</span>
          <span class="pill ${pillType}">${esc(hit.cat)}</span>
        </div>
        <div class="search-hit-sub">${esc(hit.text.slice(0, 140))}</div>
      `;
      btn.addEventListener("click", () => jumpToItem(hit));
      globalSearchResults.appendChild(btn);
    });
  }

  document.getElementById("openSearchBtn").addEventListener("click", () => {
    openModal("searchModal");
    renderGlobalSearch(globalSearchInput.value);
    setTimeout(() => globalSearchInput.focus(), 50);
  });
  globalSearchInput.addEventListener("input", (e) => renderGlobalSearch(e.target.value));

  // ---------- Saved / Bookmarks Drawer ----------
  const savedList = document.getElementById("savedList");
  document.getElementById("openSavedBtn").addEventListener("click", () => {
    const keys = [...new Set([...bookmarks, ...Object.keys(notes).filter((k) => notes[k]?.trim())])];
    savedList.innerHTML = "";
    if (!keys.length) {
      savedList.innerHTML = `<p class="muted small" style="text-align:center;padding:16px 0;">Nothing saved yet. Tap <strong>☆ Save</strong> or <strong>📝 Add Note</strong> on any card to pin it here for night float!</p>`;
    } else {
      keys.forEach((k) => {
        const item = indexItems.find((it) => it.key === k);
        if (!item) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-hit";
        const noteText = (notes[k] || "").trim();
        btn.innerHTML = `
          <div class="search-hit-top">
            <span class="search-hit-title">${bookmarks.has(k) ? "★ " : ""}${esc(item.title)}</span>
            <span class="pill teal">${esc(item.cat)}</span>
          </div>
          <div class="search-hit-sub">${noteText ? "📝 " + esc(noteText) : "Bookmarked for quick access"}</div>
        `;
        btn.addEventListener("click", () => jumpToItem(item));
        savedList.appendChild(btn);
      });
    }
    openModal("savedModal");
  });

  // ---------- App Tools: Refresh / Share / Export ----------
  const toolsToast = document.getElementById("toolsToast");
  function showToast(msg) {
    toolsToast.textContent = msg;
    toolsToast.classList.remove("hidden");
    setTimeout(() => toolsToast.classList.add("hidden"), 4000);
  }

  document.getElementById("openToolsBtn").addEventListener("click", () => {
    openModal("toolsModal");
  });

  document.getElementById("refreshAppBtn").addEventListener("click", async () => {
    if (!navigator.onLine) {
      showToast("You're offline — keeping your saved copy safe. Try again on Wi-Fi.");
      return;
    }
    showToast("Checking for updates...");
    try {
      const res = await fetch("./index.html", { cache: "no-store" });
      if (!res.ok) throw new Error("Network check failed");
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update()));
      }
      showToast("Updated! Reloading app...");
      setTimeout(() => location.reload(), 400);
    } catch {
      showToast("Could not reach server — keeping your offline copy safe.");
    }
  });

  document.getElementById("shareLinkBtn").addEventListener("click", async () => {
    const shareData = {
      title: "PedsOnc Pocket",
      text: "Offline Pediatric Oncology Day-1 survival guide for residents & fellows:",
      url: location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(location.href);
        showToast("Link copied! Paste in WhatsApp/group chat.");
      } else {
        showToast(`Share URL: ${location.href}`);
      }
    } catch {
      showToast("Copy canceled.");
    }
  });

  document.getElementById("exportNotesBtn").addEventListener("click", () => {
    const lines = [
      "# PedsOnc Pocket — My Saved Cheatsheet",
      `Exported: ${new Date().toLocaleDateString()}`,
      "",
      "*(Educational reference only — verify all orders locally)*",
      ""
    ];
    const keys = [...new Set([...bookmarks, ...Object.keys(notes).filter((k) => notes[k]?.trim())])];
    if (!keys.length) {
      lines.push("No bookmarks or personal notes saved yet.");
    } else {
      keys.forEach((k) => {
        const item = indexItems.find((it) => it.key === k);
        if (!item) return;
        lines.push(`## ${bookmarks.has(k) ? "★ " : ""}${item.title} (${item.cat})`);
        if (notes[k]?.trim()) lines.push(`**My Note:** ${notes[k].trim()}`);
        lines.push("");
      });
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "pedsonc-cheatsheet.md";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Downloaded pedsonc-cheatsheet.md!");
  });

  // ---------- Calculators ----------
  document.getElementById("calcAncBtn").addEventListener("click", () => {
    const rawWbc = parseFloat(document.getElementById("ancWbc").value);
    const unit = document.getElementById("ancUnit").value;
    const segs = parseFloat(document.getElementById("ancSegs").value) || 0;
    const bands = parseFloat(document.getElementById("ancBands").value) || 0;
    const out = document.getElementById("ancResult");
    out.classList.remove("hidden", "ok", "warn", "critical");

    if (isNaN(rawWbc) || rawWbc < 0) {
      out.classList.add("warn");
      out.innerHTML = "Enter a valid WBC count and confirm the selected unit (×10³/µL vs cells/µL).";
      return;
    }
    if (segs < 0 || bands < 0 || segs + bands > 100) {
      out.classList.add("warn");
      out.innerHTML = "Check % Neutrophils + % Bands — total must be between 0% and 100%.";
      return;
    }
    const wbcCells = unit === "k" ? rawWbc * 1000 : rawWbc;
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
    const hyperNote = wbcCells >= 100000
      ? `<br/><strong style="color:var(--danger);">⚠ Hyperleukocytosis (WBC ${Math.round(wbcCells).toLocaleString()}/µL):</strong> Risk of leukostasis & TLS — hold routine PRBCs!`
      : "";
    out.classList.add(cls);
    out.innerHTML = `<strong>ANC = ${anc.toLocaleString()} /µL</strong><br/><span class="muted small">Using WBC = ${Math.round(wbcCells).toLocaleString()} cells/µL (${segs + bands}% total neutrophils)</span><br/>${label}${hyperNote}`;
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
    let maintHr = 0;
    if (wt <= 10) maintHr = wt * 4;
    else if (wt <= 20) maintHr = 40 + (wt - 10) * 2;
    else maintHr = 60 + (wt - 20) * 1;
    const tls2L = (mosteller * 2000) / 24;
    const tls3L = (mosteller * 3000) / 24;
    const infantWarn = wt < 10
      ? `<br/><strong style="color:var(--warn);">⚠ Infant Note (<10 kg):</strong> Many protocols dose chemo by <strong>mg/kg</strong> instead of BSA — verify protocol rules!`
      : "";
    const capWarn = mosteller > 2.0
      ? `<br/><strong style="color:var(--warn);">⚠ BSA >2.0 m²:</strong> Check if your protocol caps BSA (e.g., 2.0 m² or drug-specific max dose).`
      : "";

    out.classList.add("info");
    out.innerHTML = `
      <strong>Mosteller BSA: ${mosteller.toFixed(2)} m²</strong><br/>
      Haycock BSA: ${haycock.toFixed(2)} m²<br/>
      <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
      Maintenance Fluids (4-2-1): <strong>${maintHr.toFixed(0)} mL/hr</strong><br/>
      TLS Hyperhydration (2–3 L/m²/d): <strong>${tls2L.toFixed(0)}–${tls3L.toFixed(0)} mL/hr</strong>${infantWarn}${capWarn}
    `;
  });

  // TLS Risk Check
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
  const savedChecks = loadJSON("pedsonc_checks", {});

  function renderChecklists() {
    checklistContainer.innerHTML = "";
    data.checklists.forEach((list) => {
      const doneCount = list.items.filter((_, idx) => savedChecks[`${list.id}-${idx}`]).length;
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <h2>${esc(list.title)}</h2>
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
        row.innerHTML = `<input type="checkbox" ${checked ? "checked" : ""} /><span>${esc(item)}</span>`;
        row.querySelector("input").addEventListener("change", (e) => {
          savedChecks[key] = e.target.checked;
          saveJSON("pedsonc_checks", savedChecks);
          renderChecklists();
        });
        group.appendChild(row);
      });
      card.querySelector("button").addEventListener("click", () => {
        list.items.forEach((_, idx) => delete savedChecks[`${list.id}-${idx}`]);
        saveJSON("pedsonc_checks", savedChecks);
        renderChecklists();
      });
      checklistContainer.appendChild(card);
    });
  }
  renderChecklists();

  // ---------- Flashcards (v2 with Category + Unmastered Filter) ----------
  const allCards = data.flashcards.map((c, i) => ({ ...c, id: i }));
  let deck = [...allCards];
  let unmasteredOnly = false;
  let cardIndex = 0;
  let mastered = new Set(loadJSON("pedsonc_mastered", []));

  const flashcard = document.getElementById("flashcard");
  const flashQ = document.getElementById("flashQ");
  const flashA = document.getElementById("flashA");
  const flashCat = document.getElementById("flashCat");
  const flashCounter = document.getElementById("flashCounter");
  const flashMastered = document.getElementById("flashMastered");
  const flashGotIt = document.getElementById("flashGotIt");
  const flashFilterBtn = document.getElementById("flashFilterBtn");

  function rebuildDeck() {
    deck = unmasteredOnly ? allCards.filter((c) => !mastered.has(c.id)) : [...allCards];
    if (cardIndex >= deck.length) cardIndex = 0;
    renderCard();
  }

  function renderCard() {
    flashcard.classList.remove("flipped");
    flashMastered.textContent = `${mastered.size}/${allCards.length} mastered`;
    if (!deck.length) {
      flashCounter.textContent = "All caught up!";
      flashCat.textContent = "Done";
      flashQ.textContent = "🎉 You mastered every card!";
      flashA.textContent = "Tap 'Show All Cards' or 'Reset' to review again.";
      flashGotIt.textContent = "—";
      flashGotIt.disabled = true;
      return;
    }
    flashGotIt.disabled = false;
    const c = deck[cardIndex];
    flashCat.textContent = c.cat || "Core";
    flashQ.textContent = c.q;
    flashA.textContent = c.a;
    flashCounter.textContent = `Card ${cardIndex + 1} of ${deck.length}`;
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
    if (!deck.length) return;
    cardIndex = (cardIndex - 1 + deck.length) % deck.length;
    renderCard();
  });
  document.getElementById("flashNext").addEventListener("click", () => {
    if (!deck.length) return;
    cardIndex = (cardIndex + 1) % deck.length;
    renderCard();
  });
  flashGotIt.addEventListener("click", () => {
    if (!deck.length) return;
    const c = deck[cardIndex];
    if (mastered.has(c.id)) mastered.delete(c.id);
    else mastered.add(c.id);
    saveJSON("pedsonc_mastered", [...mastered]);
    if (unmasteredOnly) rebuildDeck();
    else renderCard();
  });
  flashFilterBtn.addEventListener("click", () => {
    unmasteredOnly = !unmasteredOnly;
    flashFilterBtn.textContent = unmasteredOnly ? "Show All Cards" : "Show Unmastered Only";
    rebuildDeck();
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
    unmasteredOnly = false;
    flashFilterBtn.textContent = "Show Unmastered Only";
    cardIndex = 0;
    rebuildDeck();
  });
  renderCard();

  // ---------- MCQ Mini-Quiz ----------
  let quizList = [...data.quiz];
  let qIdx = 0;
  let score = 0;
  let answered = 0;
  let missed = [];

  const mcqProgress = document.getElementById("mcqProgress");
  const mcqScoreBadge = document.getElementById("mcqScoreBadge");
  const mcqQuestion = document.getElementById("mcqQuestion");
  const mcqOptions = document.getElementById("mcqOptions");
  const mcqFeedback = document.getElementById("mcqFeedback");
  const mcqNextWrap = document.getElementById("mcqNextWrap");
  const mcqNextBtn = document.getElementById("mcqNextBtn");
  const mcqCard = document.getElementById("mcqCard");
  const mcqSummary = document.getElementById("mcqSummary");
  const mcqRetryMissed = document.getElementById("mcqRetryMissed");

  function renderMcq() {
    mcqCard.classList.remove("hidden");
    mcqSummary.classList.add("hidden");
    mcqFeedback.classList.add("hidden");
    mcqNextWrap.classList.add("hidden");

    const item = quizList[qIdx];
    mcqProgress.textContent = `Question ${qIdx + 1} of ${quizList.length}`;
    mcqScoreBadge.textContent = `Score: ${score}/${answered}`;
    mcqQuestion.textContent = item.q;
    mcqOptions.innerHTML = "";

    item.options.forEach((optText, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mcq-opt";
      b.textContent = optText;
      b.addEventListener("click", () => {
        answered++;
        const buttons = mcqOptions.querySelectorAll("button");
        buttons.forEach((btn, bi) => {
          btn.disabled = true;
          if (bi === item.ans) btn.classList.add("correct");
          else if (bi === i && i !== item.ans) btn.classList.add("wrong");
        });
        mcqFeedback.classList.remove("hidden", "ok", "critical");
        if (i === item.ans) {
          score++;
          mcqFeedback.classList.add("ok");
          mcqFeedback.innerHTML = `<strong>✓ Correct!</strong> ${esc(item.exp)}`;
        } else {
          missed.push(item);
          mcqFeedback.classList.add("critical");
          mcqFeedback.innerHTML = `<strong>✕ Not quite.</strong> ${esc(item.exp)}`;
        }
        mcqScoreBadge.textContent = `Score: ${score}/${answered}`;
        mcqNextBtn.textContent = qIdx + 1 < quizList.length ? "Next Question →" : "See Results →";
        mcqNextWrap.classList.remove("hidden");
      });
      mcqOptions.appendChild(b);
    });
  }

  mcqNextBtn.addEventListener("click", () => {
    if (qIdx + 1 < quizList.length) {
      qIdx++;
      renderMcq();
    } else {
      mcqCard.classList.add("hidden");
      mcqSummary.classList.remove("hidden");
      const pct = Math.round((score / quizList.length) * 100);
      document.getElementById("mcqSummaryTitle").textContent = `You scored ${score}/${quizList.length} (${pct}%)`;
      document.getElementById("mcqSummaryText").textContent =
        pct >= 80
          ? "Strong Day-1 instincts! You're ready to crush rounds."
          : pct >= 50
            ? "Solid start! Review the missed explanations and retry."
            : "Great baseline — Pediatric Oncology has a steep curve. Flip through the flashcards and try again!";
      mcqRetryMissed.classList.toggle("hidden", missed.length === 0);
    }
  });

  function startQuiz(list) {
    quizList = [...list];
    qIdx = 0;
    score = 0;
    answered = 0;
    missed = [];
    renderMcq();
  }

  document.getElementById("mcqRestartBtn").addEventListener("click", () => startQuiz(data.quiz));
  mcqRetryMissed.addEventListener("click", () => startQuiz(missed));
  renderMcq();

  // Initialize badge counts
  updateSavedBadge();

  // ---------- Register Service Worker ----------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").then((reg) => {
        reg.update().catch(() => {});
      }).catch(() => {});
    });
  }
})();
