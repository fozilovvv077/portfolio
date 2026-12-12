// Kirish animatsiyasini 2.5 soniyadan so'ng yopish
setTimeout(() => {
  const overlay = document.getElementById("welcomeOverlay");
  if (overlay) overlay.classList.add("hide");
}, 2500);

const STORAGE_KEY = "fozilov_portfolio_data_v2";

const DEFAULT_DATA = {
  name: "Fozilov Muhammadiy",
  birthYear: "2010",
  experience: "1 yillik o'quv tajriba",
  projectsCount: "1000+",
  fontSize: 16,
  photo: "image_74b587.jpg",
  bio: "Men Frontend yo'nalishidagi 30 dan ortiq texnologiyalarni, shuningdek PHP, MySQL va phpMyAdmin bilan ishlashni o'rgangan dasturchiman. 1000 dan ortiq proyektlar yaratganman va har bir saytga jonli animatsiya hamda zamonaviy ko'rinish berishni yoqtiraman.",
  telegram: "https://t.me/fozilovvv077",
  instagram: "https://instagram.com/kudratbekovich_077",
  phone: "+998918767066",
  achievements: [
    "1000+ dan ortiq o'quv va amaliy loyihalar yaratdim.",
    "2010-yilda tug'ilgan bo'lsam-da, 1 yillik o'quv tajribasida mustahkam amaliy bazaga erishdim.",
    "14 dan ortiq jonli veb-saytlarni internetga muvaffaqiyatli joylashtirdim (Netlify va Vercel)."
  ],
  learned: [
    "Frontend 30+ texnologiyalar: HTML5, CSS3, JavaScript (ES6+), Flexbox, CSS Grid, Sass/SCSS, Tailwind CSS, Bootstrap, DOM API, Fetch/AJAX, JSON, TypeScript, React, Next.js, Vue.js, Vite, Webpack, Git & GitHub, REST API, WebSockets, Responsive Design, UI/UX asoslari, Canvas, SVG animatsiyalar, Keyframe animatsiyalar, 3D CSS transforms, LocalStorage/SessionStorage, NPM, ESLint, PWA asoslari va zamonaviy komponent arxitekturasi.",
    "Backend va ma'lumotlar bazasi: PHP, MySQL va phpMyAdmin (jadvallar yaratish, SQL so'rovlar, ma'lumotlarni saqlash va boshqarish)."
  ],
  sites: [
    { label: "fozilovvvv", url: "http://daraxtlidokon.netlify.app/" },
    { label: "fozilovvvv", url: "http://fozilovvlaruchun.netlify.app/" },
    { label: "fozilovvvv", url: "https://fozilovraqam.netlify.app" },
    { label: "fozilovvvv", url: "https://cursorf.netlify.app/" },
    { label: "fozilovvvv", url: "https://english-with-fozilov.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovcars.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovavia.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovwalpaper.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovsistem.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovrestorant.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovkraft.netlify.app" },
    { label: "fozilovvvv", url: "https://fozilovlabirint.vercel.app" },
    { label: "fozilovvvv", url: "https://fozilovbmw.vercel.app" },
    { label: "fozilovvvv", url: "https://fozilovshashka.vercel.app" }
  ],
  messages: []
};

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneObj(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...cloneObj(DEFAULT_DATA),
      ...parsed,
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : cloneObj(DEFAULT_DATA.achievements),
      learned: Array.isArray(parsed.learned) ? parsed.learned : cloneObj(DEFAULT_DATA.learned),
      sites: Array.isArray(parsed.sites) ? parsed.sites : cloneObj(DEFAULT_DATA.sites),
      messages: Array.isArray(parsed.messages) ? parsed.messages : []
    };
  } catch (e) {
    return cloneObj(DEFAULT_DATA);
  }
}

let state = loadData();

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

function renderAll() {
  document.documentElement.style.setProperty("--font-base", `${state.fontSize || 16}px`);
  document.title = `${state.name} — Portfolio`;

  document.getElementById("navBrand").textContent = state.name;
  document.getElementById("heroName").textContent = state.name;
  document.getElementById("heroYearBadge").textContent = `${state.birthYear}-yil`;
  document.getElementById("heroExpBadge").textContent = state.experience;
  document.getElementById("heroProjBadge").textContent = `${state.projectsCount} loyiha`;
  document.getElementById("heroBio").textContent = state.bio;
  document.getElementById("aboutText").textContent =
    `Ismim ${state.name}, ${state.birthYear}-yilda tug'ilganman. ${state.experience} davomida ${state.projectsCount} dan ortiq loyihalar yaratdim. Frontend yo'nalishidagi 30 dan ortiq texnologiyalarni, shuningdek PHP, MySQL va phpMyAdmin bilan ishlashni o'rganganman.`;

  document.getElementById("statProjects").textContent = state.projectsCount;
  document.getElementById("statTech").textContent = "30+";
  document.getElementById("statExp").textContent = state.experience;

  const imgEl = document.getElementById("profileImg");
  imgEl.src = state.photo || "image_74b587.jpg";
  imgEl.alt = state.name;

  const achList = document.getElementById("achievementsList");
  achList.innerHTML = state.achievements.map(item => `<li>${escapeHtml(item)}</li>`).join("");

  const learnedList = document.getElementById("learnedList");
  learnedList.innerHTML = state.learned.map(item => `<li>${escapeHtml(item)}</li>`).join("");

  const sitesGrid = document.getElementById("sitesGrid");
  sitesGrid.innerHTML = state.sites.map(site => `
    <div class="site-card">
      <div class="site-name">${escapeHtml(site.label || "fozilovvvv")}</div>
      <a class="site-url" href="${escapeAttr(site.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(site.url)}</a>
      <a class="btn btn-outline btn-sm" href="${escapeAttr(site.url)}" target="_blank" rel="noopener noreferrer">Saytni ochish →</a>
    </div>
  `).join("");

  const tgEl = document.getElementById("contactTelegram");
  tgEl.href = state.telegram;
  tgEl.textContent = `${state.telegram} (@fozilovvv077)`;

  const igEl = document.getElementById("contactInstagram");
  igEl.href = state.instagram;
  igEl.textContent = `${state.instagram} (@kudratbekovich_077)`;

  const phoneEl = document.getElementById("contactPhone");
  phoneEl.href = `tel:${state.phone.replace(/\s+/g, "")}`;
  phoneEl.textContent = state.phone;

  renderAdminLists();
}

// 3D rasm harakati
const avatarCard = document.getElementById("avatar3dCard");
avatarCard.addEventListener("mousemove", (e) => {
  const rect = avatarCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  const rotateY = x * 28;
  const rotateX = -y * 28;
  avatarCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.04)`;
});

avatarCard.addEventListener("mouseleave", () => {
  avatarCard.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
});

// Rasmga 2 marta bosganda Admin Login oynasini ochish
avatarCard.addEventListener("dblclick", openLoginModal);

let lastTap = 0;
avatarCard.addEventListener("touchend", () => {
  const now = Date.now();
  if (now - lastTap < 350) {
    openLoginModal();
  }
  lastTap = now;
});

function openLoginModal() {
  document.getElementById("loginError").textContent = "";
  document.getElementById("adminLoginInput").value = "";
  document.getElementById("adminPassInput").value = "";
  document.getElementById("loginModal").classList.add("open");
}

document.getElementById("closeLoginBtn").addEventListener("click", () => {
  document.getElementById("loginModal").classList.remove("open");
});

document.getElementById("closeAdminBtn").addEventListener("click", () => {
  document.getElementById("adminModal").classList.remove("open");
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const loginVal = document.getElementById("adminLoginInput").value.trim();
  const passVal = document.getElementById("adminPassInput").value.trim();
  if (loginVal === "fozilov" && passVal === "123") {
    document.getElementById("loginModal").classList.remove("open");
    fillAdminProfileForm();
    renderAdminLists();
    document.getElementById("adminModal").classList.add("open");
  } else {
    document.getElementById("loginError").textContent = "Login yoki parol noto'g'ri!";
  }
});

// Admin tablar
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".admin-panel-section").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

function fillAdminProfileForm() {
  document.getElementById("editName").value = state.name;
  document.getElementById("editBirthYear").value = state.birthYear;
  document.getElementById("editExp").value = state.experience;
  document.getElementById("editProjectsCount").value = state.projectsCount;
  document.getElementById("editFontSize").value = state.fontSize || 16;
  document.getElementById("editBio").value = state.bio;
  document.getElementById("editTelegram").value = state.telegram;
  document.getElementById("editInstagram").value = state.instagram;
  document.getElementById("editPhone").value = state.phone;
  document.getElementById("profileSavedMsg").textContent = "";
}

document.getElementById("editPhotoFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    state.photo = ev.target.result;
    saveData();
    renderAll();
    document.getElementById("profileSavedMsg").textContent = "Rasm yangilandi!";
  };
  reader.readAsDataURL(file);
});

document.getElementById("saveProfileBtn").addEventListener("click", () => {
  state.name = document.getElementById("editName").value.trim() || state.name;
  state.birthYear = document.getElementById("editBirthYear").value.trim() || state.birthYear;
  state.experience = document.getElementById("editExp").value.trim() || state.experience;
  state.projectsCount = document.getElementById("editProjectsCount").value.trim() || state.projectsCount;
  const fs = Number(document.getElementById("editFontSize").value);
  state.fontSize = fs >= 13 && fs <= 22 ? fs : 16;
  state.bio = document.getElementById("editBio").value.trim() || state.bio;
  state.telegram = document.getElementById("editTelegram").value.trim() || state.telegram;
  state.instagram = document.getElementById("editInstagram").value.trim() || state.instagram;
  state.phone = document.getElementById("editPhone").value.trim() || state.phone;
  saveData();
  renderAll();
  document.getElementById("profileSavedMsg").textContent = "Saqlandi!";
});

function renderAdminLists() {
  document.getElementById("msgCountBadge").textContent = state.messages.length;

  const sitesContainer = document.getElementById("adminSitesList");
  sitesContainer.innerHTML = state.sites.map((s, idx) => `
    <div class="admin-item-row">
      <div>
        <strong>${escapeHtml(s.label || "fozilovvvv")}</strong> — <span style="color: var(--accent-3);">${escapeHtml(s.url)}</span>
      </div>
      <button type="button" class="btn btn-sm btn-danger" onclick="deleteSite(${idx})">O'chirish</button>
    </div>
  `).join("");

  const achContainer = document.getElementById("adminAchList");
  achContainer.innerHTML = state.achievements.map((a, idx) => `
    <div class="admin-item-row">
      <span>${escapeHtml(a)}</span>
      <button type="button" class="btn btn-sm btn-danger" onclick="deleteAch(${idx})">O'chirish</button>
    </div>
  `).join("");

  const learnedContainer = document.getElementById("adminLearnedList");
  learnedContainer.innerHTML = state.learned.map((l, idx) => `
    <div class="admin-item-row">
      <span>${escapeHtml(l)}</span>
      <button type="button" class="btn btn-sm btn-danger" onclick="deleteLearned(${idx})">O'chirish</button>
    </div>
  `).join("");

  const msgContainer = document.getElementById("adminMessagesList");
  if (!state.messages.length) {
    msgContainer.innerHTML = `<p style="color: var(--text-muted);">Hozircha kelgan xabarlar yo'q.</p>`;
  } else {
    msgContainer.innerHTML = state.messages.map((m, idx) => `
      <div class="admin-item-row" style="align-items: flex-start;">
        <div>
          <div><strong>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</strong> • <span style="color: var(--accent);">${escapeHtml(m.phone)}</span></div>
          <p style="margin-top: 6px; color: var(--text-muted);">${escapeHtml(m.message)}</p>
          <small style="opacity: 0.65;">${escapeHtml(m.date)}</small>
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="deleteMessage(${idx})">O'chirish</button>
      </div>
    `).join("");
  }
}

document.getElementById("addSiteBtn").addEventListener("click", () => {
  const label = document.getElementById("newSiteTitle").value.trim() || "fozilovvvv";
  const url = document.getElementById("newSiteUrl").value.trim();
  if (!url) return;
  state.sites.push({ label, url });
  document.getElementById("newSiteTitle").value = "";
  document.getElementById("newSiteUrl").value = "";
  saveData();
  renderAll();
});

window.deleteSite = function (idx) {
  state.sites.splice(idx, 1);
  saveData();
  renderAll();
};

document.getElementById("addAchBtn").addEventListener("click", () => {
  const val = document.getElementById("newAchInput").value.trim();
  if (!val) return;
  state.achievements.push(val);
  document.getElementById("newAchInput").value = "";
  saveData();
  renderAll();
});

window.deleteAch = function (idx) {
  state.achievements.splice(idx, 1);
  saveData();
  renderAll();
};

document.getElementById("addLearnedBtn").addEventListener("click", () => {
  const val = document.getElementById("newLearnedInput").value.trim();
  if (!val) return;
  state.learned.push(val);
  document.getElementById("newLearnedInput").value = "";
  saveData();
  renderAll();
});

window.deleteLearned = function (idx) {
  state.learned.splice(idx, 1);
  saveData();
  renderAll();
};

window.deleteMessage = function (idx) {
  state.messages.splice(idx, 1);
  saveData();
  renderAll();
};

// Aloqa formasi
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const firstName = document.getElementById("senderFirstName").value.trim();
  const lastName = document.getElementById("senderLastName").value.trim();
  const phone = document.getElementById("senderPhone").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  if (!firstName || !lastName || !phone || !message) return;

  state.messages.unshift({
    firstName,
    lastName,
    phone,
    message,
    date: new Date().toLocaleString("uz-UZ")
  });
  saveData();
  renderAdminLists();

  e.target.reset();
  const statusEl = document.getElementById("contactStatus");
  statusEl.style.color = "var(--success)";
  statusEl.textContent = "Xabaringiz muvaffaqiyatli yuborildi!";
});

renderAll();