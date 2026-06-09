// FitFlow — weekly workout planner. State persists in localStorage.
(function () {
  "use strict";

  const STORAGE_KEY = "fitflow.plan.v1";

  // plan: { [day]: [{ uid, exerciseId, sets, reps, done }] }
  let plan = loadPlan();

  // ---- persistence ---------------------------------------------------------
  function loadPlan() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Could not read saved plan:", e);
    }
    const empty = {};
    DAYS.forEach((d) => (empty[d] = []));
    return empty;
  }

  function savePlan() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch (e) {
      console.warn("Could not save plan:", e);
    }
  }

  function exerciseById(id) {
    return EXERCISES.find((e) => e.id === id);
  }

  // small unique id without external deps
  let uidCounter = Date.now();
  function nextUid() {
    uidCounter += 1;
    return "u" + uidCounter.toString(36);
  }

  // ---- tab navigation ------------------------------------------------------
  const tabs = document.querySelectorAll(".tab");
  const views = document.querySelectorAll(".view");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.view;
      tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      views.forEach((v) => v.classList.toggle("is-active", v.id === target));
      if (target === "stats") renderStats();
    });
  });

  // ---- library -------------------------------------------------------------
  const libraryGrid = document.getElementById("libraryGrid");
  const searchInput = document.getElementById("searchInput");
  const muscleFilter = document.getElementById("muscleFilter");
  const equipFilter = document.getElementById("equipFilter");

  function populateFilters() {
    const muscles = [...new Set(EXERCISES.map((e) => e.muscle))].sort();
    const equip = [...new Set(EXERCISES.map((e) => e.equipment))].sort();
    muscles.forEach((m) => muscleFilter.add(new Option(m, m)));
    equip.forEach((q) => equipFilter.add(new Option(q, q)));
  }

  function renderLibrary() {
    const q = searchInput.value.trim().toLowerCase();
    const m = muscleFilter.value;
    const eq = equipFilter.value;

    const matches = EXERCISES.filter((ex) => {
      if (m && ex.muscle !== m) return false;
      if (eq && ex.equipment !== eq) return false;
      if (q && !ex.name.toLowerCase().includes(q)) return false;
      return true;
    });

    libraryGrid.innerHTML = "";
    if (matches.length === 0) {
      libraryGrid.innerHTML = '<p class="empty">No exercises match your filters.</p>';
      return;
    }

    matches.forEach((ex) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-top">
          <h3>${ex.name}</h3>
          <span class="badge badge-${ex.difficulty.toLowerCase()}">${ex.difficulty}</span>
        </div>
        <ul class="card-meta">
          <li>🎯 ${ex.muscle}</li>
          <li>🏋️ ${ex.equipment}</li>
          <li>🔁 ${ex.sets}×${ex.reps} default</li>
        </ul>
        <button class="btn btn-primary btn-block" data-add="${ex.id}">Add to plan</button>
      `;
      libraryGrid.appendChild(card);
    });
  }

  libraryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) openModal(btn.dataset.add);
  });
  searchInput.addEventListener("input", renderLibrary);
  muscleFilter.addEventListener("change", renderLibrary);
  equipFilter.addEventListener("change", renderLibrary);

  // ---- modal ---------------------------------------------------------------
  const overlay = document.getElementById("modalOverlay");
  const modalExercise = document.getElementById("modalExercise");
  const modalDay = document.getElementById("modalDay");
  const modalSets = document.getElementById("modalSets");
  const modalReps = document.getElementById("modalReps");
  let pendingExerciseId = null;

  function openModal(exerciseId) {
    const ex = exerciseById(exerciseId);
    if (!ex) return;
    pendingExerciseId = exerciseId;
    modalExercise.textContent = `${ex.name} — ${ex.muscle}`;
    modalSets.value = ex.sets;
    modalReps.value = ex.reps;
    modalDay.innerHTML = "";
    DAYS.forEach((d) => modalDay.add(new Option(d, d)));
    overlay.hidden = false;
  }

  function closeModal() {
    overlay.hidden = true;
    pendingExerciseId = null;
  }

  document.getElementById("modalCancel").addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.getElementById("modalConfirm").addEventListener("click", () => {
    if (!pendingExerciseId) return;
    const day = modalDay.value;
    const sets = clampInt(modalSets.value, 1, 20, 3);
    const reps = clampInt(modalReps.value, 1, 1000, 10);
    plan[day].push({ uid: nextUid(), exerciseId: pendingExerciseId, sets, reps, done: false });
    savePlan();
    renderWeek();
    const ex = exerciseById(pendingExerciseId);
    showToast(`Added ${ex.name} to ${day}`);
    closeModal();
  });

  function clampInt(value, min, max, fallback) {
    const n = parseInt(value, 10);
    if (Number.isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  // ---- planner -------------------------------------------------------------
  const weekGrid = document.getElementById("weekGrid");
  const weekProgress = document.getElementById("weekProgress");

  function renderWeek() {
    weekGrid.innerHTML = "";
    DAYS.forEach((day) => {
      const items = plan[day] || [];
      const col = document.createElement("div");
      col.className = "day-col";

      const list = items
        .map((item) => {
          const ex = exerciseById(item.exerciseId);
          if (!ex) return "";
          return `
            <li class="plan-item ${item.done ? "is-done" : ""}">
              <label class="plan-check">
                <input type="checkbox" data-toggle="${item.uid}" data-day="${day}" ${item.done ? "checked" : ""} />
                <span>
                  <strong>${ex.name}</strong>
                  <small>${item.sets}×${item.reps} · ${ex.muscle}</small>
                </span>
              </label>
              <button class="icon-btn" title="Remove" data-remove="${item.uid}" data-day="${day}">✕</button>
            </li>`;
        })
        .join("");

      col.innerHTML = `
        <div class="day-head">
          <h3>${day}</h3>
          <span class="day-count">${items.length}</span>
        </div>
        <ul class="plan-list">${list || '<li class="empty-day">Rest day — add exercises from the library</li>'}</ul>
      `;
      weekGrid.appendChild(col);
    });
    updateProgress();
  }

  weekGrid.addEventListener("change", (e) => {
    const toggle = e.target.closest("[data-toggle]");
    if (!toggle) return;
    const day = toggle.dataset.day;
    const item = (plan[day] || []).find((i) => i.uid === toggle.dataset.toggle);
    if (item) {
      item.done = toggle.checked;
      savePlan();
      renderWeek();
    }
  });

  weekGrid.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove]");
    if (!rm) return;
    const day = rm.dataset.day;
    plan[day] = (plan[day] || []).filter((i) => i.uid !== rm.dataset.remove);
    savePlan();
    renderWeek();
  });

  function updateProgress() {
    let total = 0;
    let done = 0;
    DAYS.forEach((d) => {
      (plan[d] || []).forEach((i) => {
        total += 1;
        if (i.done) done += 1;
      });
    });
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    weekProgress.textContent = `${pct}% complete`;
  }

  document.getElementById("clearWeek").addEventListener("click", () => {
    const hasItems = DAYS.some((d) => (plan[d] || []).length > 0);
    if (!hasItems) {
      showToast("Your week is already empty");
      return;
    }
    if (confirm("Clear all exercises from this week?")) {
      DAYS.forEach((d) => (plan[d] = []));
      savePlan();
      renderWeek();
      showToast("Week cleared");
    }
  });

  // ---- stats ---------------------------------------------------------------
  function renderStats() {
    let exercises = 0;
    let sets = 0;
    let done = 0;
    let volume = 0;
    const byMuscle = {};

    DAYS.forEach((d) => {
      (plan[d] || []).forEach((item) => {
        const ex = exerciseById(item.exerciseId);
        if (!ex) return;
        exercises += 1;
        sets += item.sets;
        if (item.done) done += 1;
        volume += item.sets * item.reps;
        byMuscle[ex.muscle] = (byMuscle[ex.muscle] || 0) + item.sets;
      });
    });

    document.getElementById("statExercises").textContent = exercises;
    document.getElementById("statSets").textContent = sets;
    document.getElementById("statDone").textContent = done;
    document.getElementById("statVolume").textContent = volume.toLocaleString();

    const bars = document.getElementById("muscleBars");
    const entries = Object.entries(byMuscle).sort((a, b) => b[1] - a[1]);
    const max = entries.length ? entries[0][1] : 0;

    if (entries.length === 0) {
      bars.innerHTML = '<p class="empty">No exercises planned yet.</p>';
      return;
    }

    bars.innerHTML = entries
      .map(([muscle, count]) => {
        const width = max ? Math.round((count / max) * 100) : 0;
        return `
          <div class="bar-row">
            <span class="bar-label">${muscle}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
            <span class="bar-value">${count} sets</span>
          </div>`;
      })
      .join("");
  }

  // ---- toast ---------------------------------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => (toast.hidden = true), 250);
    }, 2200);
  }

  // ---- init ----------------------------------------------------------------
  populateFilters();
  renderLibrary();
  renderWeek();
})();
