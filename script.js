let activePrefecture = null;
let selectedPrefectures = [];
let showBadges = true;
let currentRound = 1;
let seasonIndex = 0;
let undoStack = [];

const seasons = [
  { name: "Summer", jp: "夏", icon: "☀️" },
  { name: "Fall", jp: "秋", icon: "🍂" },
  { name: "Winter", jp: "冬", icon: "❄️" },
  { name: "Spring", jp: "春", icon: "🌸" }
];

const teamColors = {
  red: "#fc0000",
  orange: "#ff8000",
  yellow: "#f5dc3a",
  green: "#006633",
  blue: "#53b6f9",
  purple: "#990099",
  black: "#000000",
  white: "#ffffff"
};

const clanLabels = {
  red: "Red (Oda • 織田)",
  orange: "Orange (Takeda • 武田)",
  yellow: "Yellow (Toyotomi • 豊臣)",
  green: "Green (Tokugawa • 徳川)",
  blue: "Blue (Date • 伊達)",
  purple: "Purple (Uesugi • 上杉)",
  black: "Black (Shimazu • 島津)",
  white: "White (Hōjō • 北条)"
};

const clanVictoryData = {
  red: {
    title: "RED CLAN • ODA",
    jp: "織田氏 • 尾張・清洲",
    daimyo: "Senior Daimyō: Oda Nobunaga (織田信長)",
    quote: "\"Tenka fubu\" — Uniting the realm under bold strategy and iron resolve.",
    bg: "#fef2f2",
    accent: "#dc2626",
    badgeFg: "#ffffff"
  },
  orange: {
    title: "ORANGE CLAN • TAKEDA",
    jp: "武田氏 • 信濃・甲斐",
    daimyo: "Senior Daimyō: Takeda Shingen (武田信玄)",
    quote: "\"Swift as the wind, quiet as the forest, fierce as fire, immovable as the mountain.\"",
    bg: "#fff7ed",
    accent: "#ea580c",
    badgeFg: "#ffffff"
  },
  yellow: {
    title: "YELLOW CLAN • TOYOTOMI",
    jp: "豊臣氏 • 播磨・姫路",
    daimyo: "Senior Daimyō: Toyotomi Hideyoshi (豊臣秀吉)",
    quote: "\"From ashigaru foot soldier to ruler of the realm — ambition knows no birth.\"",
    bg: "#fefce8",
    accent: "#ca8a04",
    badgeFg: "#ffffff"
  },
  green: {
    title: "GREEN CLAN • TOKUGAWA",
    jp: "徳川氏 • 駿河・遠江",
    daimyo: "Senior Daimyō: Tokugawa Ieyasu (徳川家康)",
    quote: "\"Endurance and patience win the long war when all other banners fall.\"",
    bg: "#f0fdf4",
    accent: "#16a34a",
    badgeFg: "#ffffff"
  },
  blue: {
    title: "BLUE CLAN • DATE",
    jp: "伊達氏 • 陸奥・仙台",
    daimyo: "Senior Daimyō: Date Masamune (伊達政宗)",
    quote: "\"The One-Eyed Dragon of Ōshū rises to claim the central provinces.\"",
    bg: "#eff6ff",
    accent: "#2563eb",
    badgeFg: "#ffffff"
  },
  purple: {
    title: "PURPLE CLAN • UESUGI",
    jp: "上杉氏 • 越後・春日山",
    daimyo: "Senior Daimyō: Uesugi Kenshin (上杉謙信)",
    quote: "\"Dragon of Echigo — fighting for honor and righteousness across snowy passes.\"",
    bg: "#f5f3ff",
    accent: "#7c3aed",
    badgeFg: "#ffffff"
  },
  black: {
    title: "BLACK CLAN • SHIMAZU",
    jp: "島津氏 • 薩摩・鹿児島",
    daimyo: "Senior Daimyō: Shimazu Yoshihiro (島津義弘)",
    quote: "\"From the southern tip of Kyushu, Satsuma's steel sweeps north.\"",
    bg: "#f3f4f6",
    accent: "#1f2937",
    badgeFg: "#ffffff"
  },
  white: {
    title: "WHITE CLAN • HŌJŌ",
    jp: "北条氏 • 相模・小田原",
    daimyo: "Senior Daimyō: Hōjō Ujiyasu (北条氏康)",
    quote: "\"Behind the walls of Odawara, the Five Generations stand unbreakable.\"",
    bg: "#f8fafc",
    accent: "#475569",
    badgeFg: "#ffffff"
  }
};

const sengokuNames = {
  "1-Hokkaido": "Ezo / Hokkaido (蝦夷・北海道)",
  "2-Aomori": "Mutsu (North) / Aomori (陸奥・青森)",
  "3-Akita": "Dewa (North) / Akita (出羽・秋田)",
  "4-Iwate": "Mutsu (Rikuchū) / Iwate (陸奥・岩手)",
  "5-Miyagi": "Mutsu (Rikuzen) / Miyagi (陸奥・宮城)",
  "6-Yamagata": "Dewa (Uzen) / Yamagata (出羽・山形)",
  "7-Niigata": "Echigo & Sado / Niigata (越後・佐渡・新潟)",
  "8-Fukushima": "Mutsu & Iwashiro / Fukushima (陸奥・岩代・福島)",
  "9-Ibaraki": "Hitachi / Ibaraki (常陸・茨城)",
  "10-Tochigi": "Shimotsuke / Tochigi (下野・栃木)",
  "11-Gunma": "Kōzuke / Gunma (上野・群馬)",
  "12-Saitama": "Musashi (North) / Saitama (武蔵・埼玉)",
  "13-Chiba": "Shimōsa, Kazusa & Awa / Chiba (下総・上総・安房・千葉)",
  "14-Tokyo": "Musashi (Edo) / Tokyo (武蔵・東京)",
  "15-Kanagawa": "Sagami / Kanagawa (相模・神奈川)",
  "16-Shizuoka": "Suruga & Tōtōmi / Shizuoka (駿河・遠江・静岡)",
  "17-Yamanashi": "Kai / Yamanashi (甲斐・山梨)",
  "18-Nagano": "Shinano / Nagano (信濃・長野)",
  "19-Aichi": "Owari & Mikawa / Aichi (尾張・三河・愛知)",
  "20-Gifu": "Mino & Hida / Gifu (美濃・飛騨・岐阜)",
  "21-Toyama": "Etchū / Toyama (越中・富山)",
  "22-Ishikawa": "Kaga & Noto / Ishikawa (加賀・能登・石川)",
  "23-Fukui": "Echizen & Wakasa / Fukui (越前・若狭・福井)",
  "24-Shiga": "Ōmi / Shiga (近江・滋賀)",
  "25-Mie": "Ise, Shima & Iga / Mie (伊勢・志摩・伊賀・三重)",
  "26-Nara": "Yamato / Nara (大和・奈良)",
  "27-Wakayama": "Kii / Wakayama (紀伊・和歌山)",
  "28-Osaka": "Settsu & Kawachi / Osaka (摂津・河内・大阪)",
  "29-Kyoto": "Yamashiro / Kyoto (山城・京都)",
  "30-Hyogo": "Harima & Settsu / Hyōgo (播磨・摂津・兵庫)",
  "31-Okayama": "Bizen, Bitchū & Mimasaka / Okayama (備前・備中・美作・岡山)",
  "32-Tottori": "Inaba & Hōki / Tottori (因幡・伯耆・鳥取)",
  "33-Hiroshima": "Aki & Bingo / Hiroshima (安芸・備後・広島)",
  "34-Shimane": "Izumo & Iwami / Shimane (出雲・石見・島根)",
  "35-Yamaguchi": "Suō & Nagato / Yamaguchi (周防・長門・山口)",
  "36-Ehime": "Iyo / Ehime (伊予・愛媛)",
  "37-Kochi": "Tosa / Kōchi (土佐・高知)",
  "38-Tokushima": "Awa / Tokushima (阿波・徳島)",
  "39-Kagawa": "Sanuki / Kagawa (讃岐・香川)",
  "40-Fukuoka": "Chikuzen & Chikugo / Fukuoka (筑前・筑後・福岡)",
  "41-Oita": "Bungo & Buzen / Ōita (豊後・豊前・大分)",
  "42-Miyazaki": "Hyūga / Miyazaki (日向・宮崎)",
  "43-Kagoshima": "Satsuma & Ōsumi / Kagoshima (薩摩・大隅・鹿児島)",
  "44-Kumamoto": "Higo / Kumamoto (肥後・熊本)",
  "45-Saga-": "Hizen / Saga (肥前・佐賀)",
  "46-Nagasaki": "Hizen, Tsushima & Iki / Nagasaki (肥前・対馬・壱岐・長崎)",
  "47-Okinawa": "Ryūkyū / Okinawa (琉球・沖縄)"
};

const homeCapitals = {
  "19-Aichi": { clan: "red", daimyo: "Oda Nobunaga (織田信長)", castle: "Owari / Kiyosu" },
  "18-Nagano": { clan: "orange", daimyo: "Takeda Shingen (武田信玄)", castle: "Shinano / Suwa & Kaizu" },
  "30-Hyogo": { clan: "yellow", daimyo: "Toyotomi Hideyoshi (豊臣秀吉)", castle: "Harima / Himeji" },
  "16-Shizuoka": { clan: "green", daimyo: "Tokugawa Ieyasu (徳川家康)", castle: "Suruga & Tōtōmi / Hamamatsu" },
  "5-Miyagi": { clan: "blue", daimyo: "Date Masamune (伊達政宗)", castle: "Mutsu / Sendai" },
  "7-Niigata": { clan: "purple", daimyo: "Uesugi Kenshin (上杉謙信)", castle: "Echigo / Kasugayama" },
  "43-Kagoshima": { clan: "black", daimyo: "Shimazu Yoshihiro (島津義弘)", castle: "Satsuma / Kagoshima" },
  "15-Kanagawa": { clan: "white", daimyo: "Hōjō Ujiyasu (北条氏康)", castle: "Sagami / Odawara" }
};

const KYOTO_ID = "29-Kyoto";

window.addEventListener("DOMContentLoaded", () => {
  const prefectures = document.querySelectorAll("svg.prefectures-svg path[id]");
  const markersLayer = document.getElementById("map-markers");
  const resetButton = document.getElementById("reset");
  const setupCapitalsBtn = document.getElementById("setup-capitals");
  const nextTurnBtn = document.getElementById("next-turn");
  const undoMoveBtn = document.getElementById("undo-move");
  const toggleMarkersBtn = document.getElementById("toggle-markers");
  const tooltip = document.getElementById("prefecture-tooltip");
  const radialMenu = document.getElementById("radial-menu");
  const radialOptions = Array.from(document.querySelectorAll(".radial-option"));
  const radialClear = document.getElementById("radial-clear");
  const radialBackdrop = document.querySelector(".radial-backdrop");
  const shieldPill = document.getElementById("toggle-shield");
  const lockedPill = document.getElementById("toggle-locked");
  const trucePill = document.getElementById("toggle-truce");
  const mapBg = document.querySelector(".map-bg");
  const selectionBox = document.getElementById("selection-box");
  const legendHits = Array.from(document.querySelectorAll(".legend-hit"));
  const victoryModal = document.getElementById("victory-modal");
  const victoryClose = document.getElementById("victory-close");
  const victoryReset = document.getElementById("victory-reset");

  let isDraggingSelection = false;
  let dragStarted = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let currentSelectionRect = null;
  let suppressNextDocumentClick = false;
  let lastLegendTriggerTime = 0;

  renderMapMarkers(prefectures, markersLayer);
  updateTurnSeasonButton();
  updateUndoButton();

  function captureSnapshot(prefectureList) {
    return Array.from(prefectureList).map((p) => ({
      id: p.id,
      color: p.dataset.selectedColor || "",
      status: p.dataset.status || ""
    }));
  }

  function pushUndo(prefectureList) {
    undoStack.push(captureSnapshot(prefectureList));
    if (undoStack.length > 40) undoStack.shift();
    updateUndoButton();
  }

  function updateUndoButton() {
    if (!undoMoveBtn) return;
    undoMoveBtn.disabled = undoStack.length === 0;
    undoMoveBtn.style.opacity = undoStack.length === 0 ? "0.5" : "1";
  }

  function updateTurnSeasonButton() {
    if (!nextTurnBtn) return;
    const s = seasons[seasonIndex % seasons.length];
    nextTurnBtn.textContent = `🗓️ Round ${currentRound} • ${s.icon} ${s.name} (${s.jp}) →`;
  }

  function resetAllBoard(prefectureList) {
    prefectureList.forEach((prefecture) => {
      clearPrefecture(prefecture);
      prefecture.classList.remove("drag-selected");
    });
    currentRound = 1;
    seasonIndex = 0;
    undoStack = [];
    updateTurnSeasonButton();
    updateUndoButton();
    resetSelectionState();
    updateScores(prefectures);
    renderMapMarkers(prefectures, markersLayer);
  }

  if (nextTurnBtn) {
    nextTurnBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentRound++;
      seasonIndex = (seasonIndex + 1) % seasons.length;
      updateTurnSeasonButton();
    });
  }

  if (undoMoveBtn) {
    undoMoveBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (undoStack.length === 0) return;
      const snap = undoStack.pop();
      const mapById = new Map(Array.from(prefectures).map((p) => [p.id, p]));
      snap.forEach((item) => {
        const p = mapById.get(item.id);
        if (!p) return;
        clearPrefecture(p);
        if (item.color) applyColorToPrefecture(p, item.color);
        if (item.status) setPrefectureStatus(p, item.status);
      });
      updateUndoButton();
      resetSelectionState();
      updateScores(prefectures);
      renderMapMarkers(prefectures, markersLayer);
    });
  }

  legendHits.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastLegendTriggerTime < 250) return;
      lastLegendTriggerTime = now;
      closeRadialMenu();
      const clan = btn.dataset.clan;
      openVictoryScreen(clan, prefectures);
    });
  });

  if (victoryClose && victoryModal) {
    victoryClose.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      victoryModal.classList.remove("open");
      victoryModal.setAttribute("aria-hidden", "true");
    });

    victoryModal.addEventListener("click", (e) => {
      if (e.target === victoryModal) {
        victoryModal.classList.remove("open");
        victoryModal.setAttribute("aria-hidden", "true");
      }
    });
  }

  if (victoryReset && victoryModal) {
    victoryReset.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      resetAllBoard(prefectures);
      victoryModal.classList.remove("open");
      victoryModal.setAttribute("aria-hidden", "true");
    });
  }

  if (setupCapitalsBtn) {
    setupCapitalsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      pushUndo(prefectures);
      prefectures.forEach((p) => {
        const cap = homeCapitals[p.id];
        if (cap) {
          applyColorToPrefecture(p, teamColors[cap.clan]);
        }
      });
      updateScores(prefectures);
      renderMapMarkers(prefectures, markersLayer);
    });
  }

  if (toggleMarkersBtn) {
    toggleMarkersBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showBadges = !showBadges;
      toggleMarkersBtn.textContent = showBadges ? "👁️ Badges: ON" : "👁️ Badges: OFF";
      if (markersLayer) {
        markersLayer.style.display = showBadges ? "block" : "none";
      }
    });
  }

  if (shieldPill) {
    shieldPill.addEventListener("click", (e) => {
      e.stopPropagation();
      pushUndo(prefectures);
      toggleTargetsStatus("shield", prefectures, markersLayer);
    });
  }

  if (lockedPill) {
    lockedPill.addEventListener("click", (e) => {
      e.stopPropagation();
      pushUndo(prefectures);
      toggleTargetsStatus("locked", prefectures, markersLayer);
    });
  }

  if (trucePill) {
    trucePill.addEventListener("click", (e) => {
      e.stopPropagation();
      pushUndo(prefectures);
      toggleTargetsStatus("truce", prefectures, markersLayer);
    });
  }

  radialOptions.forEach((button, index) => {
    button.style.setProperty("--i", index);

    button.addEventListener("click", (e) => {
      e.stopPropagation();
      const color = button.dataset.color;
      pushUndo(prefectures);

      if (selectedPrefectures.length > 0) {
        selectedPrefectures.forEach((prefecture) => {
          applyColorToPrefecture(prefecture, color);
        });
        clearDragSelectionHighlight();
        selectedPrefectures = [];
      } else {
        if (!activePrefecture) return;
        applyColorToPrefecture(activePrefecture, color);
      }

      resetSelectionState();
      updateScores(prefectures);
      renderMapMarkers(prefectures, markersLayer);
    });
  });

  if (radialClear) {
    radialClear.addEventListener("click", (e) => {
      e.stopPropagation();
      pushUndo(prefectures);

      if (selectedPrefectures.length > 0) {
        selectedPrefectures.forEach((prefecture) => {
          clearPrefecture(prefecture);
        });
        clearDragSelectionHighlight();
        selectedPrefectures = [];
      } else {
        if (!activePrefecture) return;
        clearPrefecture(activePrefecture);
      }

      resetSelectionState();
      updateScores(prefectures);
      renderMapMarkers(prefectures, markersLayer);
    });
  }

  if (radialBackdrop) {
    radialBackdrop.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  prefectures.forEach((prefecture) => {
    prefecture.style.fill = "#ffffff";
    prefecture.style.fillOpacity = "0";
    prefecture.dataset.selectedColor = "";
    prefecture.dataset.status = "";

    if (prefecture.id === KYOTO_ID) {
      prefecture.classList.add("kyoto-tile");
    }

    prefecture.addEventListener("click", (e) => {
      if (isDraggingSelection || dragStarted) return;

      e.stopPropagation();
      selectedPrefectures = [];
      activePrefecture = prefecture;

      clearSelectionHighlight();
      prefecture.classList.add("prefecture-selected");

      openRadialMenu(
        e.clientX,
        e.clientY,
        prefecture.dataset.selectedColor || "",
        prefecture.dataset.status || ""
      );
    });

    prefecture.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      pushUndo(prefectures);
      const cur = prefecture.dataset.status || "";
      const next = cur === "" ? "shield" : cur === "shield" ? "locked" : cur === "locked" ? "truce" : "";
      setPrefectureStatus(prefecture, next);
      renderMapMarkers(prefectures, markersLayer);
      if (tooltip && tooltip.style.display === "block") {
        tooltip.innerHTML = buildTooltipHTML(prefecture);
      }
    });

    prefecture.addEventListener("mouseenter", () => {
      if (!tooltip) return;
      tooltip.innerHTML = buildTooltipHTML(prefecture);
      tooltip.style.display = "block";
    });

    prefecture.addEventListener("mousemove", (e) => {
      if (!tooltip) return;
      tooltip.style.left = `${e.clientX + 14}px`;
      tooltip.style.top = `${e.clientY + 14}px`;
    });

    prefecture.addEventListener("mouseleave", () => {
      if (!tooltip) return;
      tooltip.style.display = "none";
    });
  });

  if (mapBg && selectionBox) {
    mapBg.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest(".legend-hit")) return;
      if (radialMenu && radialMenu.contains(e.target)) return;
      if (e.target.closest("button")) return;
      if (e.target.closest("path")) return;

      const mapRect = mapBg.getBoundingClientRect();

      dragStarted = true;
      isDraggingSelection = false;
      activePrefecture = null;
      selectedPrefectures = [];
      clearSelectionHighlight();
      closeRadialMenu();

      dragStartX = e.clientX - mapRect.left;
      dragStartY = e.clientY - mapRect.top;

      currentSelectionRect = {
        left: dragStartX,
        top: dragStartY,
        right: dragStartX,
        bottom: dragStartY
      };
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragStarted) return;

      const mapRect = mapBg.getBoundingClientRect();
      const currentX = e.clientX - mapRect.left;
      const currentY = e.clientY - mapRect.top;
      const dragDistance = Math.hypot(currentX - dragStartX, currentY - dragStartY);

      if (!isDraggingSelection && dragDistance > 6) {
        isDraggingSelection = true;
        selectionBox.style.display = "block";
      }

      if (!isDraggingSelection) return;

      const left = Math.min(dragStartX, currentX);
      const top = Math.min(dragStartY, currentY);
      const width = Math.abs(currentX - dragStartX);
      const height = Math.abs(currentY - dragStartY);

      selectionBox.style.left = `${left}px`;
      selectionBox.style.top = `${top}px`;
      selectionBox.style.width = `${width}px`;
      selectionBox.style.height = `${height}px`;

      currentSelectionRect = {
        left,
        top,
        right: left + width,
        bottom: top + height
      };

      const liveSelected = getPrefecturesInRect(currentSelectionRect, mapRect, prefectures);
      applySelectionHighlight(liveSelected);
    });

    window.addEventListener("pointerup", (e) => {
      if (!dragStarted) return;

      const wasDraggingSelection = isDraggingSelection;
      const finalRect = currentSelectionRect;

      dragStarted = false;
      isDraggingSelection = false;
      currentSelectionRect = null;
      selectionBox.style.display = "none";

      if (!wasDraggingSelection || !finalRect) return;

      const mapRect = mapBg.getBoundingClientRect();
      selectedPrefectures = getPrefecturesInRect(finalRect, mapRect, prefectures);

      applySelectionHighlight(selectedPrefectures);

      if (selectedPrefectures.length > 0) {
        activePrefecture = null;
        suppressNextDocumentClick = true;
        openRadialMenu(e.clientX, e.clientY, "", "");
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", (e) => {
      e.stopPropagation();
      resetAllBoard(prefectures);
    });
  }

  document.addEventListener("click", (e) => {
    if (suppressNextDocumentClick) {
      suppressNextDocumentClick = false;
      return;
    }

    if (!radialMenu || !radialMenu.classList.contains("open")) return;
    if (!radialMenu.contains(e.target)) {
      closeRadialMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeRadialMenu();
      if (victoryModal) {
        victoryModal.classList.remove("open");
        victoryModal.setAttribute("aria-hidden", "true");
      }
    }
  });

  updateScores(prefectures);

  function openVictoryScreen(clan, prefectureList) {
    const info = clanVictoryData[clan];
    if (!info || !victoryModal) return;

    let count = 0;
    let hasKyoto = false;

    prefectureList.forEach((p) => {
      if (p.dataset.selectedColor === teamColors[clan]) {
        count++;
        if (p.id === KYOTO_ID) hasKyoto = true;
      }
    });

    let rank = "Daimyō (大名)";
    if (hasKyoto && count >= 25) {
      rank = "Seii Taishōgun (征夷大将軍)";
    } else if (count >= 12) {
      rank = "Tenkabito (天下人)";
    } else if (hasKyoto) {
      rank = "Emperor Holder (天皇)";
    }

    const card = document.getElementById("victory-card");
    card.style.setProperty("--v-bg", info.bg);
    card.style.setProperty("--v-accent", info.accent);
    card.style.setProperty("--v-badge-fg", info.badgeFg);

    document.getElementById("victory-title").textContent = info.title;
    document.getElementById("victory-jp").textContent = info.jp;
    document.getElementById("victory-daimyo").textContent = info.daimyo;
    document.getElementById("victory-count").textContent = `${count} / 47`;
    document.getElementById("victory-kyoto").textContent = hasKyoto ? "👑 Yes" : "No";
    document.getElementById("victory-rank").textContent = rank;
    document.getElementById("victory-quote").textContent = info.quote;

    victoryModal.classList.add("open");
    victoryModal.setAttribute("aria-hidden", "false");
  }

  function setPrefectureStatus(prefecture, status) {
    prefecture.dataset.status = status;
    prefecture.classList.toggle("shielded-tile", status === "shield");
    prefecture.classList.toggle("locked-tile", status === "locked");
    prefecture.classList.toggle("truce-tile", status === "truce");
  }

  function toggleTargetsStatus(targetStatus, prefectureList, container) {
    const targets = selectedPrefectures.length > 0
      ? selectedPrefectures
      : activePrefecture
        ? [activePrefecture]
        : [];

    if (targets.length === 0) return;

    const allAlreadyHave = targets.every((p) => (p.dataset.status || "") === targetStatus);
    const nextStatus = allAlreadyHave ? "" : targetStatus;

    targets.forEach((p) => setPrefectureStatus(p, nextStatus));
    renderMapMarkers(prefectureList, container);
    resetSelectionState();
  }

  function buildTooltipHTML(prefecture) {
    const dualName = formatPrefectureName(prefecture.id);
    const cap = homeCapitals[prefecture.id];
    const status = prefecture.dataset.status || "";
    let lines = [`<div>${dualName}</div>`];

    if (prefecture.id === KYOTO_ID) {
      lines.push(`<div style="color:#d8b4fe;font-size:13px;">👑 Imperial Capital (Emperor Card • No Turn 0 Pick)</div>`);
    }
    if (cap) {
      lines.push(`<div style="color:#fcd34d;font-size:13px;">🏰 Home Capital: ${cap.daimyo} (Ninja Immune)</div>`);
    }
    if (status === "shield") {
      lines.push(`<div style="color:#7dd3fc;font-size:13px;">🛡️ Fortified / Protected (防衛中)</div>`);
    } else if (status === "locked") {
      lines.push(`<div style="color:#fde68a;font-size:13px;">🔒 Locked: Immune to Attacks & Ninja (封鎖中)</div>`);
    } else if (status === "truce") {
      lines.push(`<div style="color:#6ee7b7;font-size:13px;">🕊️ Truce / Ceasefire Active (停戦中)</div>`);
    }
    return lines.join("");
  }

  function renderMapMarkers(prefectureList, container) {
    if (!container) return;
    container.innerHTML = "";

    prefectureList.forEach((p) => {
      const cap = homeCapitals[p.id];
      const isKyoto = p.id === KYOTO_ID;
      const status = p.dataset.status || "";

      if (!cap && !isKyoto && !status) return;

      const bbox = p.getBBox();
      let cx = bbox.x + bbox.width / 2;
      let cy = bbox.y + bbox.height / 2;

      if (p.id === "18-Nagano") { cx -= 4; cy += 4; }
      if (p.id === "30-Hyogo") { cx -= 2; cy -= 22; }
      if (p.id === "16-Shizuoka") { cx -= 10; cy += 4; }
      if (p.id === "15-Kanagawa") { cx -= 6; cy += 4; }
      if (p.id === "29-Kyoto") { cx += 6; cy += 12; }
      if (p.id === "7-Niigata") { cx += 14; cy += 10; }
      if (p.id === "43-Kagoshima") { cx += 12; cy -= 18; }

      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");

      if (cap) {
        const bgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bgCircle.setAttribute("cx", cx);
        bgCircle.setAttribute("cy", cy);
        bgCircle.setAttribute("r", "24");
        bgCircle.setAttribute("fill", "#1c1917");
        bgCircle.setAttribute("stroke", "#fbbf24");
        bgCircle.setAttribute("stroke-width", "4");
        g.appendChild(bgCircle);

        const icon = document.createElementNS("http://www.w3.org/2000/svg", "text");
        icon.setAttribute("x", cx);
        icon.setAttribute("y", cy + 9);
        icon.setAttribute("text-anchor", "middle");
        icon.setAttribute("font-size", "26");
        icon.textContent = "🏰";
        g.appendChild(icon);
      } else if (isKyoto) {
        const bgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bgCircle.setAttribute("cx", cx);
        bgCircle.setAttribute("cy", cy);
        bgCircle.setAttribute("r", "25");
        bgCircle.setAttribute("fill", "#3b0764");
        bgCircle.setAttribute("stroke", "#e9d5ff");
        bgCircle.setAttribute("stroke-width", "4");
        g.appendChild(bgCircle);

        const icon = document.createElementNS("http://www.w3.org/2000/svg", "text");
        icon.setAttribute("x", cx);
        icon.setAttribute("y", cy + 9);
        icon.setAttribute("text-anchor", "middle");
        icon.setAttribute("font-size", "27");
        icon.textContent = "👑";
        g.appendChild(icon);
      }

      if (status) {
        const offsetX = cap || isKyoto ? 24 : 0;
        const offsetY = cap || isKyoto ? -20 : 0;
        const badge = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        badge.setAttribute("cx", cx + offsetX);
        badge.setAttribute("cy", cy + offsetY);
        badge.setAttribute("r", "19");
        badge.setAttribute("fill", status === "shield" ? "#0369a1" : status === "locked" ? "#b45309" : "#047857");
        badge.setAttribute("stroke", "#ffffff");
        badge.setAttribute("stroke-width", "3");
        g.appendChild(badge);

        const sIcon = document.createElementNS("http://www.w3.org/2000/svg", "text");
        sIcon.setAttribute("x", cx + offsetX);
        sIcon.setAttribute("y", cy + offsetY + 7);
        sIcon.setAttribute("text-anchor", "middle");
        sIcon.setAttribute("font-size", "20");
        sIcon.textContent = status === "shield" ? "🛡️" : status === "locked" ? "🔒" : "🕊️";
        g.appendChild(sIcon);
      }

      container.appendChild(g);
    });
  }

  function getPrefecturesInRect(selectionRect, mapRect, prefectureList) {
    return Array.from(prefectureList).filter((prefecture) => {
      const rect = prefecture.getBoundingClientRect();

      const relativeRect = {
        left: rect.left - mapRect.left,
        top: rect.top - mapRect.top,
        right: rect.right - mapRect.left,
        bottom: rect.bottom - mapRect.top
      };

      return !(
        relativeRect.right < selectionRect.left ||
        relativeRect.left > selectionRect.right ||
        relativeRect.bottom < selectionRect.top ||
        relativeRect.top > selectionRect.bottom
      );
    });
  }

  function resetSelectionState() {
    closeRadialMenu();
    clearSelectionHighlight();
    selectedPrefectures = [];
    activePrefecture = null;
  }

  function openRadialMenu(clientX, clientY, selectedColor, currentStatus) {
    if (!radialMenu) return;

    highlightCurrentRadialColor(selectedColor);
    if (shieldPill) shieldPill.classList.toggle("is-on", currentStatus === "shield");
    if (lockedPill) lockedPill.classList.toggle("is-on", currentStatus === "locked");
    if (trucePill) trucePill.classList.toggle("is-on", currentStatus === "truce");

    const menuSize = 224;
    const padding = 16;
    const topExtra = 56;

    let x = clientX;
    let y = clientY;

    if (x < menuSize / 2 + padding) x = menuSize / 2 + padding;
    if (y < menuSize / 2 + topExtra) y = menuSize / 2 + topExtra;
    if (x > window.innerWidth - menuSize / 2 - padding) {
      x = window.innerWidth - menuSize / 2 - padding;
    }
    if (y > window.innerHeight - menuSize / 2 - padding) {
      y = window.innerHeight - menuSize / 2 - padding;
    }

    radialMenu.style.left = `${x}px`;
    radialMenu.style.top = `${y}px`;
    radialMenu.classList.add("open");
    radialMenu.setAttribute("aria-hidden", "false");
  }

  function closeRadialMenu() {
    if (!radialMenu) return;
    radialMenu.classList.remove("open");
    radialMenu.setAttribute("aria-hidden", "true");
    highlightCurrentRadialColor("");
    if (shieldPill) shieldPill.classList.remove("is-on");
    if (lockedPill) lockedPill.classList.remove("is-on");
    if (trucePill) trucePill.classList.remove("is-on");
  }

  function highlightCurrentRadialColor(selectedColor) {
    radialOptions.forEach((button) => {
      const isActive = selectedColor && button.dataset.color === selectedColor;
      button.classList.toggle("active-color", isActive);
    });
  }

  function applyColorToPrefecture(prefecture, color) {
    prefecture.style.fill = color;
    prefecture.style.fillOpacity = "0.55";
    prefecture.dataset.selectedColor = color;
  }

  function clearPrefecture(prefecture) {
    prefecture.style.fill = "transparent";
    prefecture.style.fillOpacity = "1";
    prefecture.dataset.selectedColor = "";
    prefecture.dataset.status = "";
    prefecture.classList.remove("drag-selected", "shielded-tile", "locked-tile", "truce-tile");
    if (prefecture.id !== KYOTO_ID) {
      prefecture.style.stroke = "transparent";
      prefecture.style.strokeWidth = "0";
    }
  }

  function formatPrefectureName(id) {
    if (sengokuNames[id]) return sengokuNames[id];
    return id.replace(/^\d+-/, "");
  }

  function clearSelectionHighlight() {
    prefectures.forEach((prefecture) => {
      prefecture.classList.remove("prefecture-selected");
    });
  }

  function clearDragSelectionHighlight() {
    selectedPrefectures.forEach((prefecture) => {
      prefecture.classList.remove("drag-selected");
    });
  }

  function applySelectionHighlight(prefectureList) {
    clearSelectionHighlight();
    prefectureList.forEach((prefecture) => {
      prefecture.classList.add("prefecture-selected");
    });
  }

  function updateScores(prefectureList) {
    const counts = {
      red: 0,
      orange: 0,
      yellow: 0,
      green: 0,
      blue: 0,
      purple: 0,
      black: 0,
      white: 0
    };

    let kyotoOwner = null;

    prefectureList.forEach((prefecture) => {
      const selectedColor = prefecture.dataset.selectedColor;
      const teamName = Object.keys(teamColors).find(
        (key) => teamColors[key] === selectedColor
      );

      if (teamName) {
        counts[teamName]++;
        if (prefecture.id === KYOTO_ID) {
          kyotoOwner = teamName;
        }
      }
    });

    Object.keys(counts).forEach((clan) => {
      const scoreEl = document.getElementById(`${clan}-score`);
      if (scoreEl) scoreEl.textContent = counts[clan];
      const tagEl = document.getElementById(`tag-${clan}`);
      if (tagEl) tagEl.textContent = "";
    });

    const empBadge = document.getElementById("auth-emperor");
    const empHolder = document.getElementById("emperor-holder");
    if (kyotoOwner) {
      empBadge.classList.add("active-emperor");
      empHolder.textContent = clanLabels[kyotoOwner];
      document.getElementById(`tag-${kyotoOwner}`).textContent += "👑";
    } else {
      empBadge.classList.remove("active-emperor");
      empHolder.textContent = "Unclaimed (Capture #29 Kyoto)";
    }

    const tenkaBadge = document.getElementById("auth-tenkabito");
    const tenkaHolder = document.getElementById("tenkabito-holder");
    let topClan = null;
    let topCount = 11;
    let isTied = false;

    Object.entries(counts).forEach(([clan, count]) => {
      if (count > topCount) {
        topCount = count;
        topClan = clan;
        isTied = false;
      } else if (count === topCount && topClan !== null) {
        isTied = true;
      }
    });

    if (topClan && !isTied) {
      tenkaBadge.classList.add("active-tenkabito");
      tenkaHolder.textContent = `${clanLabels[topClan]} (${topCount})`;
      document.getElementById(`tag-${topClan}`).textContent += "☀️";
    } else if (topClan && isTied) {
      tenkaBadge.classList.add("active-tenkabito");
      tenkaHolder.textContent = `Contested Tie at ${topCount}!`;
    } else {
      tenkaBadge.classList.remove("active-tenkabito");
      tenkaHolder.textContent = "None (Need 12 Provinces)";
    }

    const shogunBadge = document.getElementById("auth-shogun");
    const shogunHolder = document.getElementById("shogun-holder");
    if (kyotoOwner && counts[kyotoOwner] >= 25) {
      shogunBadge.classList.add("active-shogun");
      shogunHolder.textContent = `${clanLabels[kyotoOwner]} (${counts[kyotoOwner]} + Kyoto!)`;
      document.getElementById(`tag-${kyotoOwner}`).textContent += "⚔️";
    } else {
      shogunBadge.classList.remove("active-shogun");
      shogunHolder.textContent = "None (Need 25+ & Kyoto)";
    }
  }
});
