document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initFullscreen();
  initNavigation();
  renderMateriList();
  selectMateri(MATERI_TRIGONOMETRI[0].id);
  initSimulasi();
  initKuis();
});

/* ==========================================
   THEME (LIGHT / DARK)
   ========================================== */
function initTheme() {
  const html = document.documentElement;
  const saved = localStorage.getItem("trigo_theme");
  if (saved === "dark") html.classList.add("dark");

  const toggleBtn = document.getElementById("themeToggleBtn");
  const updateIcon = () => {
    const isDark = html.classList.contains("dark");
    toggleBtn.innerHTML = isDark
      ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`
      : `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`;
  };
  updateIcon();

  toggleBtn.addEventListener("click", () => {
    html.classList.toggle("dark");
    localStorage.setItem("trigo_theme", html.classList.contains("dark") ? "dark" : "light");
    updateIcon();
    window.dispatchEvent(new Event("themeChanged"));
  });
}

/* ==========================================
   MOBILE FULL SCREEN & FOCUS MODE
   ========================================== */
function initFullscreen() {
  const fsBtn = document.getElementById("fullscreenBtn");
  const exitFocusBtn = document.getElementById("exitFocusBtn");

  function toggleFullScreen() {
    const docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {
          document.body.classList.toggle("focus-mode");
        });
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else {
        // Fallback for iOS Safari where Fullscreen API is limited
        document.body.classList.toggle("focus-mode");
      }
      document.body.classList.add("focus-mode");
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      document.body.classList.remove("focus-mode");
    }
  }

  fsBtn.addEventListener("click", toggleFullScreen);
  exitFocusBtn.addEventListener("click", () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen();
    }
    document.body.classList.remove("focus-mode");
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove("focus-mode");
    }
  });
}

/* ==========================================
   NAVIGATION TABS & MOBILE DRAWER
   ========================================== */
function initNavigation() {
  const navBtns = document.querySelectorAll("[data-tab]");
  const views = {
    materi: document.getElementById("view-materi"),
    simulasi: document.getElementById("view-simulasi"),
    kuis: document.getElementById("view-kuis")
  };

  function switchTab(tabName) {
    Object.keys(views).forEach(k => {
      views[k].classList.toggle("hidden", k !== tabName);
    });
    navBtns.forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("text-theme-accent", active);
      btn.classList.toggle("font-bold", active);
      btn.classList.toggle("bg-theme-soft", active && btn.classList.contains("desktop-tab"));
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tabName === "simulasi") {
      setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    }
  }

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Mobile Drawer for Bab List
  const drawer = document.getElementById("mobileDrawer");
  const openDrawerBtn = document.getElementById("openDrawerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  const closeDrawer = () => drawer.classList.add("hidden");
  const openDrawer = () => drawer.classList.remove("hidden");

  openDrawerBtn.addEventListener("click", openDrawer);
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  window.closeBabDrawer = closeDrawer;
  window.switchMainTab = switchTab;
  switchTab("materi");
}

/* ==========================================
   MATERI RENDERING & SEARCH
   ========================================== */
function renderMateriList(filter = "") {
  const desktopList = document.getElementById("desktopBabList");
  const mobileList = document.getElementById("mobileBabList");
  const q = filter.trim().toLowerCase();

  const filtered = MATERI_TRIGONOMETRI.filter(m =>
    m.judul.toLowerCase().includes(q) ||
    m.bab.toLowerCase().includes(q) ||
    m.kategori.toLowerCase().includes(q)
  );

  const buildHTML = (item) => `
    <button type="button" data-bab-id="${item.id}"
      class="bab-item-btn w-full text-left px-3.5 py-2.5 rounded-xl border border-transparent hover:bg-theme-soft transition flex items-start gap-2.5">
      <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-theme-soft text-theme-accent shrink-0 mt-0.5">${item.bab}</span>
      <span class="text-sm leading-snug text-theme-main">${item.judul}</span>
    </button>
  `;

  const htmlStr = filtered.map(buildHTML).join("") || `<p class="text-xs text-theme-muted p-3">Materi tidak ditemukan.</p>`;
  desktopList.innerHTML = htmlStr;
  mobileList.innerHTML = htmlStr;

  document.querySelectorAll(".bab-item-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectMateri(btn.dataset.babId);
      if (window.switchMainTab) window.switchMainTab("materi");
      if (window.closeBabDrawer) window.closeBabDrawer();
    });
  });
}

function selectMateri(id) {
  const item = MATERI_TRIGONOMETRI.find(m => m.id === id) || MATERI_TRIGONOMETRI[0];
  const idx = MATERI_TRIGONOMETRI.findIndex(m => m.id === item.id);
  const content = document.getElementById("materiDetail");

  // Highlight active button
  document.querySelectorAll(".bab-item-btn").forEach(btn => {
    const active = btn.dataset.babId === item.id;
    btn.classList.toggle("bg-theme-soft", active);
    btn.classList.toggle("border-theme", active);
    btn.classList.toggle("font-semibold", active);
  });

  let sectionsHTML = item.konsep.map(k => {
    let body = `<p class="text-sm sm:text-base text-theme-muted leading-relaxed mb-3">${k.isi}</p>`;

    if (k.rumus) {
      body += `<div class="space-y-2 mb-3">` +
        k.rumus.map(r => `<div class="formula-card">${r}</div>`).join("") +
        `</div>`;
    }

    if (k.poin) {
      body += `<ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-theme-main mb-3">` +
        k.poin.map(p => `<li>${p}</li>`).join("") +
        `</ul>`;
    }

    if (k.tabel) {
      const ths = k.tabel.headers.map(h => `<th class="px-3 py-2 text-left text-xs font-bold uppercase text-theme-accent bg-theme-soft">${h}</th>`).join("");
      const trs = k.tabel.rows.map(row =>
        `<tr class="border-t border-theme">` +
        row.map(cell => `<td class="px-3 py-2 text-xs sm:text-sm whitespace-nowrap">${cell}</td>`).join("") +
        `</tr>`
      ).join("");
      body += `<div class="overflow-x-auto rounded-xl border border-theme mb-3">
                 <table class="w-full border-collapse"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
               </div>`;
    }

    return `
      <div class="bg-theme-card border border-theme rounded-2xl p-4 sm:p-6 shadow-sm">
        <h3 class="font-bold text-base sm:text-lg text-theme-main mb-2">${k.subjudul}</h3>
        ${body}
      </div>
    `;
  }).join("");

  const contohHTML = item.contoh ? `
    <div class="bg-theme-card border-2 border-dashed border-theme rounded-2xl p-4 sm:p-6">
      <div class="text-xs font-bold uppercase tracking-wider text-theme-accent mb-1">Contoh Soal & Pembahasan</div>
      <p class="font-semibold text-sm sm:text-base text-theme-main mb-3">${item.contoh.soal}</p>
      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-theme-muted">
        ${item.contoh.langkah.map(l => `<li>${l}</li>`).join("")}
      </ol>
    </div>
  ` : "";

  const prevItem = MATERI_TRIGONOMETRI[idx - 1];
  const nextItem = MATERI_TRIGONOMETRI[idx + 1];

  const navFooter = `
    <div class="flex items-center justify-between gap-3 pt-2">
      ${prevItem
        ? `<button type="button" onclick="selectMateri('${prevItem.id}')" class="px-4 py-2.5 rounded-xl border border-theme bg-theme-card text-xs sm:text-sm font-semibold hover:bg-theme-soft transition">← ${prevItem.bab}</button>`
        : `<div></div>`}
      ${nextItem
        ? `<button type="button" onclick="selectMateri('${nextItem.id}')" class="px-4 py-2.5 rounded-xl bg-[#6D4C41] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition">${nextItem.bab} →</button>`
        : `<div></div>`}
    </div>
  `;

  content.innerHTML = `
    <div class="mb-4">
      <div class="flex items-center gap-2 mb-1.5">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-theme-soft text-theme-accent">${item.bab}</span>
        <span class="text-xs text-theme-muted">${item.kategori}</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-theme-main leading-tight mb-2">${item.judul}</h2>
      <p class="text-sm sm:text-base text-theme-muted leading-relaxed">${item.ringkasan}</p>
    </div>
    <div class="space-y-4">
      ${sectionsHTML}
      ${contohHTML}
      ${navFooter}
    </div>
  `;
}

// Search input listener
const searchInput = document.getElementById("searchBab");
if (searchInput) {
  searchInput.addEventListener("input", (e) => renderMateriList(e.target.value));
}
