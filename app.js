/* CoachUp — simple marketplace UI (filters + sorting + saved) */

const data = [
  {
    id: "c1",
    name: "Maya R.",
    tier: "Professional",
    pro: true,
    price: 35,
    duration: 50,
    rating: 4.9,
    students: 21,
    sessions: 860,
    distance: 6,
    mode: "inperson",
    specialties: ["Strength", "Mobility", "Weight Loss"],
    languages: ["English", "Spanish"],
    availability: "Today • Evening slots",
    bio: "Strength & mobility coach — pain‑free lifting, posture fixes, and sustainable fat loss."
  },
  {
    id: "c2",
    name: "Diego A.",
    tier: "Super Coach",
    pro: true,
    price: 25,
    duration: 45,
    rating: 4.8,
    students: 48,
    sessions: 1420,
    distance: 12,
    mode: "both",
    specialties: ["Boxing", "HIIT", "Conditioning"],
    languages: ["Spanish", "English"],
    availability: "Tomorrow • Morning",
    bio: "Boxing + HIIT conditioning. Train like an athlete — fast footwork, power, and endurance."
  },
  {
    id: "c3",
    name: "Hana K.",
    tier: "Professional",
    pro: true,
    price: 50,
    duration: 60,
    rating: 5.0,
    students: 16,
    sessions: 520,
    distance: 18,
    mode: "online",
    specialties: ["Yoga", "Mobility", "Stress Relief"],
    languages: ["English", "Arabic"],
    availability: "This week • Flexible",
    bio: "Yoga + breathwork to reduce stress and unlock tight hips/shoulders. Beginner friendly."
  },
  {
    id: "c4",
    name: "Omar S.",
    tier: "Professional",
    pro: false,
    price: 20,
    duration: 45,
    rating: 4.7,
    students: 31,
    sessions: 980,
    distance: 28,
    mode: "both",
    specialties: ["Weight Loss", "Strength", "Nutrition Basics"],
    languages: ["English", "Arabic", "French"],
    availability: "Today • Late night",
    bio: "Simple systems for weight loss and strength. No crash diets — just consistency."
  },
  {
    id: "c5",
    name: "Sofia M.",
    tier: "Professional",
    pro: true,
    price: 65,
    duration: 60,
    rating: 4.9,
    students: 12,
    sessions: 300,
    distance: 40,
    mode: "inperson",
    specialties: ["Pilates", "Mobility", "Core"],
    languages: ["English", "Russian"],
    availability: "Weekend • Afternoon",
    bio: "Pilates + core stability — build control, balance, and a strong foundation."
  },
  {
    id: "c6",
    name: "James L.",
    tier: "Coach",
    pro: false,
    price: 15,
    duration: 40,
    rating: 4.6,
    students: 77,
    sessions: 2210,
    distance: 9,
    mode: "online",
    specialties: ["HIIT", "Strength", "Home Workouts"],
    languages: ["English"],
    availability: "Today • 30‑min sessions",
    bio: "Quick, effective home workouts. Perfect if you want results with a busy schedule."
  },
  {
    id: "c7",
    name: "Aylin T.",
    tier: "Professional",
    pro: true,
    price: 45,
    duration: 50,
    rating: 4.9,
    students: 24,
    sessions: 910,
    distance: 72,
    mode: "online",
    specialties: ["Mobility", "Rehab", "Posture"],
    languages: ["Turkish", "English"],
    availability: "This week • Midday",
    bio: "Fix tight hips/back/shoulders. Mobility plans that actually stick."
  },
  {
    id: "c8",
    name: "Camila P.",
    tier: "Super Coach",
    pro: true,
    price: 30,
    duration: 50,
    rating: 4.8,
    students: 52,
    sessions: 1760,
    distance: 14,
    mode: "inperson",
    specialties: ["Dance Fitness", "Weight Loss", "Cardio"],
    languages: ["Spanish", "English", "Portuguese"],
    availability: "Tomorrow • Evening",
    bio: "Dance‑fitness energy, real calorie burn, and confidence. Fun + effective."
  },
  {
    id: "c9",
    name: "Nikolai V.",
    tier: "Coach",
    pro: false,
    price: 18,
    duration: 45,
    rating: 4.5,
    students: 90,
    sessions: 2550,
    distance: 103,
    mode: "both",
    specialties: ["Strength", "Powerlifting", "Form Coaching"],
    languages: ["Russian", "English"],
    availability: "This week • Limited",
    bio: "Technique nerd. If your squat/deadlift needs cleanup — you’ll love this."
  },
  {
    id: "c10",
    name: "Lina G.",
    tier: "Professional",
    pro: true,
    price: 55,
    duration: 55,
    rating: 4.9,
    students: 10,
    sessions: 410,
    distance: 22,
    mode: "both",
    specialties: ["Running", "Conditioning", "Mobility"],
    languages: ["English", "French", "Spanish"],
    availability: "Next 3 days • AM",
    bio: "Run faster, stay injury‑free. Great for 5K/10K training & conditioning."
  },
  {
    id: "c11",
    name: "Hiro N.",
    tier: "Coach",
    pro: false,
    price: 28,
    duration: 50,
    rating: 4.7,
    students: 33,
    sessions: 650,
    distance: 56,
    mode: "online",
    specialties: ["Calisthenics", "Strength", "Mobility"],
    languages: ["English", "Japanese"],
    availability: "This week • Nights",
    bio: "Calisthenics + strength progression — clean pullups, dips, and body control."
  },
  {
    id: "c12",
    name: "Fatima Z.",
    tier: "Professional",
    pro: true,
    price: 40,
    duration: 50,
    rating: 5.0,
    students: 14,
    sessions: 480,
    distance: 16,
    mode: "inperson",
    specialties: ["Women’s Fitness", "Strength", "Weight Loss"],
    languages: ["English", "Arabic", "Urdu"],
    availability: "Today • After 6pm",
    bio: "Strength & confidence coaching. Safe, supportive, and serious results."
  }
];

const el = (id) => document.getElementById(id);

const state = {
  mode: "any",
  sort: "top",
  keyword: "",
  priceMin: 15,
  priceMax: 90,
  distMin: 10,
  distMax: 100,
  ratingMin: 0,
  langs: new Set(),
  specs: new Set(),
  saved: new Set(loadSaved())
};

function loadSaved(){
  try{
    const raw = localStorage.getItem("coachup_saved") || "[]";
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  }catch{
    return [];
  }
}
function persistSaved(){
  localStorage.setItem("coachup_saved", JSON.stringify([...state.saved]));
}

function uniq(arr){ return [...new Set(arr)].sort((a,b)=>a.localeCompare(b)); }

const allLangs = uniq(data.flatMap(d => d.languages));
const allSpecs = uniq(data.flatMap(d => d.specialties));

function fmtMiles(x){
  if (x >= 100) return "100+ mi";
  return `${x} mi`;
}
function fmtMoney(x){ return `$${Math.round(x)}`; }

function scoreTopPick(c){
  // simple scoring: rating, distance, price
  const r = c.rating * 20;                 // 0..100
  const d = Math.max(0, 40 - c.distance);  // 0..40
  const p = Math.max(0, 35 - (c.price/3)); // ~0..35
  const pro = c.pro ? 8 : 0;
  return r + d + p + pro;
}

function clampRanges(){
  // Ensure min <= max for both sliders
  if (state.priceMin > state.priceMax) [state.priceMin, state.priceMax] = [state.priceMax, state.priceMin];
  if (state.distMin > state.distMax) [state.distMin, state.distMax] = [state.distMax, state.distMin];
}

function updateDoubleRangeTrack(minEl, maxEl, trackEl, min, max){
  const a = Number(minEl.value);
  const b = Number(maxEl.value);
  const leftPct = ((Math.min(a,b) - min) / (max - min)) * 100;
  const rightPct = ((Math.max(a,b) - min) / (max - min)) * 100;
  trackEl.style.setProperty("--l", `${leftPct}%`);
  trackEl.style.setProperty("--r", `${rightPct}%`);
}

function renderFilters(){
  // Languages
  const langGrid = el("langGrid");
  langGrid.innerHTML = "";
  allLangs.forEach(lang => {
    const id = `lang_${lang.replace(/\W+/g,'_')}`;
    const wrapper = document.createElement("label");
    wrapper.className = "check";
    wrapper.innerHTML = `
      <input type="checkbox" id="${id}" ${state.langs.has(lang) ? "checked":""} />
      <span>${lang}</span>
    `;
    wrapper.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) state.langs.add(lang);
      else state.langs.delete(lang);
      render();
    });
    langGrid.appendChild(wrapper);
  });

  // Specialties
  const specGrid = el("specGrid");
  specGrid.innerHTML = "";
  allSpecs.forEach(spec => {
    const id = `spec_${spec.replace(/\W+/g,'_')}`;
    const wrapper = document.createElement("label");
    wrapper.className = "check";
    wrapper.innerHTML = `
      <input type="checkbox" id="${id}" ${state.specs.has(spec) ? "checked":""} />
      <span>${spec}</span>
    `;
    wrapper.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) state.specs.add(spec);
      else state.specs.delete(spec);
      render();
    });
    specGrid.appendChild(wrapper);
  });
}

function renderChips(){
  const wrap = el("langChips");
  wrap.innerHTML = "";
  [...state.langs].sort().forEach(lang => {
    const chip = document.createElement("span");
    chip.className = "chipPill";
    chip.innerHTML = `<span>${lang}</span><button type="button" aria-label="Remove ${lang}">✕</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      state.langs.delete(lang);
      render();
      // keep checkboxes in sync
      renderFilters();
    });
    wrap.appendChild(chip);
  });
}

function filtered(){
  clampRanges();

  const kw = state.keyword.trim().toLowerCase();
  const minR = Number(state.ratingMin);

  return data.filter(c => {
    // mode
    if (state.mode === "inperson" && c.mode === "online") return false;
    if (state.mode === "online" && c.mode === "inperson") return false;

    // price range
    if (c.price < state.priceMin || c.price > state.priceMax) return false;

    // distance range (online still shows distance in data, but allow filter)
    if (c.distance < state.distMin || c.distance > state.distMax) return false;

    // min rating
    if (c.rating < minR) return false;

    // languages
    if (state.langs.size){
      const ok = [...state.langs].every(l => c.languages.includes(l));
      if (!ok) return false;
    }

    // specialties
    if (state.specs.size){
      const ok = [...state.specs].every(s => c.specialties.includes(s));
      if (!ok) return false;
    }

    // keyword
    if (kw){
      const hay = [
        c.name,
        c.tier,
        c.bio,
        ...c.specialties,
        ...c.languages,
        c.mode
      ].join(" ").toLowerCase();
      if (!hay.includes(kw)) return false;
    }

    return true;
  });
}

function sorted(list){
  const arr = [...list];
  switch(state.sort){
    case "closest":
      arr.sort((a,b)=>a.distance-b.distance);
      break;
    case "priceLow":
      arr.sort((a,b)=>a.price-b.price);
      break;
    case "ratingHigh":
      arr.sort((a,b)=>b.rating-a.rating);
      break;
    case "top":
    default:
      arr.sort((a,b)=>scoreTopPick(b)-scoreTopPick(a));
      break;
  }
  return arr;
}

function star(r){
  const full = Math.floor(r);
  const half = (r - full) >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "☆" : "") + "✦".repeat(empty).replace(/✦/g,"·");
}

function avatarInitials(name){
  const parts = name.split(" ").filter(Boolean);
  const a = parts[0]?.[0] || "C";
  const b = parts[1]?.[0] || "";
  return (a + b).toUpperCase();
}

function pillForMode(mode){
  if (mode === "inperson") return "In‑person";
  if (mode === "online") return "Online";
  return "In‑person + Online";
}

function renderCards(list){
  const cards = el("cards");
  cards.innerHTML = "";

  list.forEach(c => {
    const loved = state.saved.has(c.id);
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="avatar" aria-hidden="true">${avatarInitials(c.name)}</div>

      <div class="card__mid">
        <div class="card__top">
          <div class="nameRow">
            <div class="name">${c.name}</div>
            <span class="pill ${c.pro ? "pill--pro" : ""}">${c.tier}</span>
          </div>
          <div class="small">${pillForMode(c.mode)} • ${fmtMiles(c.distance)}</div>
        </div>

        <div class="metaRow">
          <span title="Rating">⭐ ${c.rating.toFixed(1)}</span>
          <span title="Clients">${c.students} clients</span>
          <span title="Sessions">${c.sessions} sessions</span>
          <span title="Specialties">${c.specialties.slice(0,2).join(" •")}${c.specialties.length>2 ? " +" : ""}</span>
        </div>

        <div class="bio">${c.bio}</div>

        <div class="langs">
          ${c.languages.map(l => `<span class="langTag">${l}</span>`).join("")}
        </div>
      </div>

      <div class="card__right">
        <div>
          <div class="priceBox">
            <div class="price">${fmtMoney(c.price)}</div>
            <div class="small">${c.duration}-min session</div>
          </div>
          <div class="scheduleCard">Availability: <strong>${c.availability}</strong></div>
        </div>

        <div class="actions">
          <button class="primary" type="button" data-action="book" data-id="${c.id}">Book trial</button>
          <button class="secondary" type="button" data-action="msg" data-id="${c.id}">Message</button>
          <button class="iconBtn ${loved ? "is-loved" : ""}" type="button" data-action="save" data-id="${c.id}" aria-label="Save ${c.name}">${loved ? "♥" : "♡"}</button>
        </div>
      </div>
    `;

    card.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === "save"){
          toggleSaved(id);
        } else if (action === "book"){
          toast(`Booking flow (demo): ${c.name}`);
        } else if (action === "msg"){
          toast(`Message flow (demo): ${c.name}`);
        }
      });
    });

    cards.appendChild(card);
  });
}

function updateStats(list){
  el("resultsCount").textContent = list.length.toString();

  if (!list.length){
    el("avgPrice").textContent = "$—";
    el("avgDistance").textContent = "— mi";
    return;
  }

  const avgP = list.reduce((s,c)=>s+c.price,0)/list.length;
  const avgD = list.reduce((s,c)=>s+c.distance,0)/list.length;
  el("avgPrice").textContent = fmtMoney(avgP);
  el("avgDistance").textContent = `${Math.round(avgD)} mi`;
}

function toggleSaved(id){
  if (state.saved.has(id)) state.saved.delete(id);
  else state.saved.add(id);
  persistSaved();
  render(); // refresh hearts
  updateSavedBadge();
}

function updateSavedBadge(){
  el("savedCount").textContent = state.saved.size.toString();
}

function showSavedModal(){
  const modal = el("savedModal");
  const list = el("savedList");
  list.innerHTML = "";

  const saved = data.filter(d => state.saved.has(d.id));
  if (!saved.length){
    list.innerHTML = `<div class="muted">No saved coaches yet. Tap ♡ on any coach card.</div>`;
  } else {
    saved.forEach(c => {
      const item = document.createElement("div");
      item.className = "savedItem";
      item.innerHTML = `
        <div class="avatar" aria-hidden="true">${avatarInitials(c.name)}</div>
        <div class="savedItem__mid">
          <div class="name">${c.name}</div>
          <div class="metaRow">
            <span>${pillForMode(c.mode)}</span>
            <span>${fmtMiles(c.distance)}</span>
            <span>${fmtMoney(c.price)}</span>
            <span>⭐ ${c.rating.toFixed(1)}</span>
          </div>
        </div>
        <button class="secondary" type="button" data-id="${c.id}">Remove</button>
      `;
      item.querySelector("button").addEventListener("click", () => toggleSaved(c.id));
      list.appendChild(item);
    });
  }

  modal.showModal();
}

function hideSavedModal(){
  const modal = el("savedModal");
  modal.close();
}

let toastTimer = null;
function toast(msg){
  clearTimeout(toastTimer);

  let t = document.getElementById("toast");
  if (!t){
    t = document.createElement("div");
    t.id = "toast";
    t.style.position = "fixed";
    t.style.left = "50%";
    t.style.bottom = "18px";
    t.style.transform = "translateX(-50%)";
    t.style.padding = "10px 14px";
    t.style.borderRadius = "999px";
    t.style.border = "1px solid rgba(255,255,255,.14)";
    t.style.background = "rgba(0,0,0,.55)";
    t.style.backdropFilter = "blur(12px)";
    t.style.color = "rgba(255,255,255,.92)";
    t.style.zIndex = "999";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  toastTimer = setTimeout(() => {
    t.style.opacity = "0";
  }, 1600);
}

function render(){
  // update slider labels
  clampRanges();
  el("priceLabel").textContent = `${fmtMoney(state.priceMin)} — ${fmtMoney(state.priceMax)}`;
  const maxLabel = state.distMax >= 100 ? "100+ miles" : `${state.distMax} miles`;
  el("distanceLabel").textContent = `${state.distMin} — ${maxLabel}`;

  // track UI
  updateDoubleRangeTrack(el("priceMin"), el("priceMax"), document.querySelector("#priceMin").parentElement.querySelector(".rangeTrack"), 5, 200);
  updateDoubleRangeTrack(el("distMin"), el("distMax"), document.querySelector("#distMin").parentElement.querySelector(".rangeTrack"), 1, 120);

  renderChips();

  const list = sorted(filtered());
  updateStats(list);

  const empty = el("emptyState");
  if (!list.length){
    empty.hidden = false;
    el("cards").innerHTML = "";
  } else {
    empty.hidden = true;
    renderCards(list);
  }

  updateSavedBadge();
}

function resetFilters(){
  state.mode = "any";
  state.sort = "top";
  state.keyword = "";
  state.priceMin = 15;
  state.priceMax = 90;
  state.distMin = 10;
  state.distMax = 100;
  state.ratingMin = 0;
  state.langs = new Set();
  state.specs = new Set();

  // UI reset
  document.querySelectorAll(".segmented__btn").forEach(b => b.classList.remove("is-active"));
  document.querySelector(`.segmented__btn[data-mode="any"]`).classList.add("is-active");
  el("sortSelect").value = "top";
  el("keywordInput").value = "";
  el("priceMin").value = 15;
  el("priceMax").value = 90;
  el("distMin").value = 10;
  el("distMax").value = 100;
  el("ratingSelect").value = "0";

  renderFilters();
  render();
}

function attachEvents(){
  // mode buttons
  document.querySelectorAll(".segmented__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".segmented__btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.mode = btn.dataset.mode;
      render();
    });
  });

  // sort
  el("sortSelect").addEventListener("change", () => {
    state.sort = el("sortSelect").value;
    render();
  });

  // keyword
  el("keywordInput").addEventListener("input", () => {
    state.keyword = el("keywordInput").value;
    render();
  });

  // sliders
  const priceMin = el("priceMin");
  const priceMax = el("priceMax");
  priceMin.addEventListener("input", () => { state.priceMin = Number(priceMin.value); render(); });
  priceMax.addEventListener("input", () => { state.priceMax = Number(priceMax.value); render(); });

  const distMin = el("distMin");
  const distMax = el("distMax");
  distMin.addEventListener("input", () => { state.distMin = Number(distMin.value); render(); });
  distMax.addEventListener("input", () => { state.distMax = Number(distMax.value); render(); });

  // rating
  el("ratingSelect").addEventListener("change", () => {
    state.ratingMin = Number(el("ratingSelect").value);
    render();
  });

  // reset
  el("btnReset").addEventListener("click", resetFilters);
  el("btnEmptyReset").addEventListener("click", resetFilters);

  // saved modal
  el("btnSaved").addEventListener("click", showSavedModal);
  el("btnCloseSaved").addEventListener("click", hideSavedModal);
  el("btnCloseSaved2").addEventListener("click", hideSavedModal);
  el("savedModal").addEventListener("click", (e) => {
    const rect = el("savedModal").getBoundingClientRect();
    const inDialog = (
      rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX && e.clientX <= rect.left + rect.width
    );
    if (!inDialog) hideSavedModal();
  });

  // buttons (demo)
  el("btnUseGPS").addEventListener("click", () => toast("GPS (demo): using current area"));
  el("btnPost").addEventListener("click", () => toast("Coach signup (demo): coming soon"));

  // year
  el("year").textContent = String(new Date().getFullYear());
}

function init(){
  renderFilters();
  attachEvents();
  render();
}

init();
