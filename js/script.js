const projectsData = [
  {
    id: 1,
    title: "Booksy (Team Project)",
    type: "team",
    description:
      "Веб-каталог книг з інтеграцією зовнішнього API та категоріями.",
    fullDescription:
      "Цей проєкт реалізований на чистому JS. Він взаємодіє з API для завантаження списку бестселерів, має систему фільтрації за жанрами та модальні вікна для перегляду деталей кожної книги.",
    github: "https://github.com/FestBC/project-first-teamwork",
    live: "https://festbc.github.io/project-first-teamwork/",
  },
  {
    id: 2,
    title: "GreatLoom",
    type: "team",
    description: "Командний проєкт для створення стильних інтер'єрів.",
    fullDescription:
      "Проєкт-візитка для дизайн-студії. Ми реалізували плавні анімації появи елементів, адаптивну галерею робіт та форму зворотного зв'язку.",
    github: "https://github.com/Dimalux/GreatLoom",
    live: "https://dimalux.github.io/GreatLoom/",
  },
  {
    id: 3,
    title: "Personal Dashboard",
    type: "personal",
    description: "Менеджер завдань з використанням LocalStorage.",
    fullDescription:
      "Особистий проєкт для планування дня. Реалізовано додавання, видалення та збереження списку справ у пам'яті браузера користувача.",
    github: "https://github.com/VladuslavFil/portfolio",
    live: "https://vladuslavfil.github.io/portfolio/",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Бургер меню ---
  const burger = document.getElementById("burger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      burger.classList.toggle("toggle"); // Для анімації іконки
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      burger.classList.remove("toggle");
    });
  });

  // --- 2. Theme Toggle ---
  const themeBtn = document.getElementById("theme-toggle");
  const body = document.body;
  const currentTheme = localStorage.getItem("theme") || "dark-theme";
  body.className = currentTheme;

  themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    body.classList.toggle("light-theme");
    localStorage.setItem("theme", body.className);
    themeBtn.querySelector(".icon").textContent = body.classList.contains(
      "dark-theme",
    )
      ? "🌙"
      : "☀️";
  });

  // --- 3. Load Projects & Modal ---
  const projectsGrid = document.getElementById("projects-grid");
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.querySelector(".close-modal");

  function loadProjects(filter = "all") {
    projectsGrid.innerHTML = "";
    const filtered =
      filter === "all"
        ? projectsData
        : projectsData.filter((p) => p.type === filter);

    filtered.forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p><small>Клікніть, щоб дізнатись більше</small>`;
      card.addEventListener("click", () => openModal(project));
      projectsGrid.appendChild(card);
    });
  }

  function openModal(project) {
    modalBody.innerHTML = `
      <h2 style="color:var(--accent-color)">${project.title}</h2>
      <p style="margin: 20px 0">${project.fullDescription}</p>
      <div style="display:flex; gap:10px">
        <a href="${project.github}" target="_blank" class="btn primary-btn">GitHub</a>
        <a href="${project.live}" target="_blank" class="btn" style="border:1px solid var(--accent-color)">Live Demo</a>
      </div>`;
    modal.style.display = "flex";
  }

  closeBtn.onclick = () => (modal.style.display = "none");
  window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
  };

  // --- 4. Filter Projects ---
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const activeBtn = document.querySelector(".filter-btn.active");
      if (activeBtn) activeBtn.classList.remove("active");
      e.target.classList.add("active");
      loadProjects(e.target.dataset.filter);
    });
  });

  loadProjects();

  // --- 5. Skill Bars Animation ---
  setTimeout(() => {
    document
      .querySelectorAll(".progress")
      .forEach((p) => (p.style.width = p.dataset.skill));
  }, 500);

  // --- 6. Formspree Handling ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      try {
        const response = await fetch("https://formspree.io/f/mlgaaaor", {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        if (response.ok) {
          alert("Дякую! Повідомлення надіслано.");
          contactForm.reset();
        }
      } catch (error) {
        alert("Помилка відправки.");
      }
    });
  }
});
