(function () {
  const STORAGE_LEARNED = "matan_2026_learned";
  const STORAGE_THEME = "matan_2026_theme";
  const STORAGE_VIEW = "matan_2026_view";

  const sections = window.SECTIONS || [];
  const contentMap = window.NOTES_CONTENT || {};

  // Flatten questions
  const allItems = [];
  sections.forEach((sec) => {
    sec.items.forEach((item) => {
      allItems.push({ ...item, sectionId: sec.id, sectionTitle: sec.title });
    });
  });

  const itemById = new Map(allItems.map((it) => [it.id, it]));

  // State
  let learned = new Set(loadJson(STORAGE_LEARNED, []));
  let filterMode = "all"; // all | filled | empty | learned
  let searchQuery = "";
  let viewMode = localStorage.getItem(STORAGE_VIEW) || "all"; // all | single
  let activeId = getInitialId();
  const collapsedSections = new Set();

  // DOM refs
  const tocEl = document.getElementById("toc");
  const contentEl = document.getElementById("content");
  const searchInput = document.getElementById("searchInput");
  const filledCountEl = document.getElementById("filledCount");
  const learnedCountEl = document.getElementById("learnedCount");
  const filledBarEl = document.getElementById("filledBar");
  const learnedBarEl = document.getElementById("learnedBar");
  const viewModeBtn = document.getElementById("viewModeBtn");
  const themeBtn = document.getElementById("themeBtn");
  const printBtn = document.getElementById("printBtn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveLearned() {
    try {
      localStorage.setItem(STORAGE_LEARNED, JSON.stringify([...learned]));
    } catch {}
  }

  function getInitialId() {
    const m = location.hash.match(/^#q-(\d+)$/);
    if (m) {
      const id = Number(m[1]);
      if (itemById.has(id)) return id;
    }
    return 1;
  }

  function hasContent(id) {
    const html = contentMap[id];
    return typeof html === "string" && html.trim().length > 0;
  }

  function plainText(html) {
    return html.replace(/<[^>]+>/g, " ").toLowerCase();
  }

  function matchesFilter(item) {
    const filled = hasContent(item.id);
    const isLearned = learned.has(item.id);

    if (filterMode === "filled" && !filled) return false;
    if (filterMode === "empty" && filled) return false;
    if (filterMode === "learned" && !isLearned) return false;

    if (searchQuery) {
      const q = searchQuery;
      const numMatch = String(item.id) === q;
      const titleMatch = item.title.toLowerCase().includes(q);
      const secMatch = item.sectionTitle.toLowerCase().includes(q);
      const bodyMatch = filled && plainText(contentMap[item.id]).includes(q);
      if (!numMatch && !titleMatch && !secMatch && !bodyMatch) return false;
    }
    return true;
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false,
      strict: false
    });
  }

  function updateProgress() {
    const total = allItems.length || 1;
    const filledCount = allItems.filter((it) => hasContent(it.id)).length;
    const learnedCount = allItems.filter((it) => learned.has(it.id)).length;

    filledCountEl.textContent = filledCount;
    learnedCountEl.textContent = learnedCount;
    filledBarEl.style.width = `${(filledCount / total) * 100}%`;
    learnedBarEl.style.width = `${(learnedCount / total) * 100}%`;
  }

  function renderToc() {
    tocEl.innerHTML = "";
    let anyVisible = false;

    sections.forEach((sec) => {
      const visibleItems = sec.items.filter(matchesFilter);
      if (visibleItems.length === 0) return;
      anyVisible = true;

      const secFilled = sec.items.filter((it) => hasContent(it.id)).length;
      const secDiv = document.createElement("div");
      secDiv.className = "toc-section";
      if (!searchQuery && filterMode === "all" && collapsedSections.has(sec.id)) {
        secDiv.classList.add("collapsed");
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-section-title";
      btn.innerHTML = `<span>${sec.title}</span><span class="toc-section-count">${secFilled}/${sec.items.length}</span>`;
      btn.addEventListener("click", () => {
        if (collapsedSections.has(sec.id)) collapsedSections.delete(sec.id);
        else collapsedSections.add(sec.id);
        secDiv.classList.toggle("collapsed");
      });

      const ul = document.createElement("ul");
      ul.className = "toc-list";

      visibleItems.forEach((item) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#q-${item.id}`;
        a.className = "toc-item";
        if (hasContent(item.id)) a.classList.add("has-content");
        if (learned.has(item.id)) a.classList.add("is-learned");
        if (item.id === activeId) a.classList.add("active");
        a.innerHTML = `<span class="toc-num">${item.id}.</span><span class="toc-text">${item.shortTitle || item.title}</span><span class="toc-dot" title="${learned.has(item.id) ? "Выучено" : hasContent(item.id) ? "Заполнено" : "Пока пусто"}"></span>`;
        a.addEventListener("click", (e) => {
          e.preventDefault();
          selectItem(item.id, true);
        });
        li.appendChild(a);
        ul.appendChild(li);
      });

      secDiv.appendChild(btn);
      secDiv.appendChild(ul);
      tocEl.appendChild(secDiv);
    });

    if (!anyVisible) {
      tocEl.innerHTML = `<div class="toc-empty">Ничего не найдено</div>`;
    }

    renderMath(tocEl);
  }

  function createCard(item) {
    const filled = hasContent(item.id);
    const isLearned = learned.has(item.id);

    const card = document.createElement("article");
    card.className = "card" + (filled ? "" : " empty-card");
    card.id = `q-${item.id}`;

    const header = document.createElement("div");
    header.className = "card-header";
    header.innerHTML = `
      <div class="card-meta">
        <span class="card-section-label">${item.sectionTitle}</span>
        <h2 class="card-title">${item.id}. ${item.title}</h2>
      </div>
      <label class="learn-toggle ${isLearned ? "checked" : ""}">
        <input type="checkbox" ${isLearned ? "checked" : ""} data-id="${item.id}">
        <span>${isLearned ? "Выучено" : "Отметить"}</span>
      </label>
    `;

    const checkbox = header.querySelector("input[type=checkbox]");
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) learned.add(item.id);
      else learned.delete(item.id);
      saveLearned();
      updateProgress();
      renderToc();
      const label = header.querySelector(".learn-toggle");
      label.classList.toggle("checked", checkbox.checked);
      label.querySelector("span").textContent = checkbox.checked ? "Выучено" : "Отметить";
    });

    const body = document.createElement("div");
    body.className = "card-body";
    if (filled) {
      body.innerHTML = contentMap[item.id];
    } else {
      body.innerHTML = `<div class="placeholder-box">Материал для этого вопроса ещё не добавлен.</div>`;
    }

    card.appendChild(header);
    card.appendChild(body);
    return card;
  }

  function renderContent() {
    contentEl.innerHTML = "";
    const filtered = allItems.filter(matchesFilter);

    if (viewMode === "single") {
      const current = itemById.get(activeId) || filtered[0] || allItems[0];
      if (!current) return;
      activeId = current.id;
      contentEl.appendChild(createCard(current));

      const idx = allItems.findIndex((it) => it.id === current.id);
      const prev = idx > 0 ? allItems[idx - 1] : null;
      const next = idx < allItems.length - 1 ? allItems[idx + 1] : null;

      const pager = document.createElement("div");
      pager.className = "pager";
      pager.innerHTML = `
        <button class="pager-btn prev" ${prev ? "" : "disabled"}>
          <span class="pager-label">← Предыдущий</span>
          <span class="pager-title">${prev ? `${prev.id}. ${prev.shortTitle || prev.title}` : "—"}</span>
        </button>
        <button class="pager-btn next" ${next ? "" : "disabled"}>
          <span class="pager-label">Следующий →</span>
          <span class="pager-title">${next ? `${next.id}. ${next.shortTitle || next.title}` : "—"}</span>
        </button>
      `;
      if (prev) pager.querySelector(".prev").addEventListener("click", () => selectItem(prev.id, true));
      if (next) pager.querySelector(".next").addEventListener("click", () => selectItem(next.id, true));
      contentEl.appendChild(pager);
    } else {
      if (filtered.length === 0) {
        contentEl.innerHTML = `<div class="placeholder-box">По текущему фильтру вопросов нет.</div>`;
        return;
      }

      let lastSecId = null;
      filtered.forEach((item) => {
        if (item.sectionId !== lastSecId) {
          const h = document.createElement("h1");
          h.className = "section-heading";
          h.textContent = item.sectionTitle;
          contentEl.appendChild(h);
          lastSecId = item.sectionId;
        }
        contentEl.appendChild(createCard(item));
      });
    }

    renderMath(contentEl);
  }

  function selectItem(id, closeMobile) {
    activeId = id;
    history.replaceState(null, "", `#q-${id}`);
    renderToc();

    if (viewMode === "single") {
      renderContent();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(`q-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        // If current filter hides it, switch to all
        filterMode = "all";
        searchQuery = "";
        searchInput.value = "";
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
        renderToc();
        renderContent();
        const el = document.getElementById(`q-${id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (closeMobile) {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
    }
  }

  function updateViewButton() {
    viewModeBtn.textContent = viewMode === "single" ? "По одному" : "Все вопросы";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem(STORAGE_THEME, theme);
  }

  // Events
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderToc();
    if (viewMode === "all") renderContent();
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterMode = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderToc();
      if (viewMode === "all") renderContent();
    });
  });

  viewModeBtn.addEventListener("click", () => {
    viewMode = viewMode === "all" ? "single" : "all";
    localStorage.setItem(STORAGE_VIEW, viewMode);
    updateViewButton();
    renderContent();
  });

  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  printBtn.addEventListener("click", () => window.print());

  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    backdrop.classList.toggle("open");
  });

  backdrop.addEventListener("click", () => {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  });

  // Init
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "light";
  applyTheme(savedTheme);
  updateViewButton();
  updateProgress();
  renderToc();
  renderContent();

  // Retry KaTeX render once deferred scripts finish loading
  window.addEventListener("load", () => {
    renderMath(tocEl);
    renderMath(contentEl);
  });
})();
