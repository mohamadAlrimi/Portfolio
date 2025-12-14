const app = document.getElementById("app");
const nav = document.getElementById("main-nav");
const hamburger = document.getElementById("hamburger");
const yearSpan = document.getElementById("year");

const routes = {
  "#home": renderHome,
  "#about": renderAbout,
  "#projects": renderProjects,
  "#contact": renderContact
};

document.addEventListener("DOMContentLoaded", () => {
  initHeaderNav();
  initYear();
  restoreRouteOrDefault();
});

window.addEventListener("hashchange", () => {
  navigate();
});

/* ---------------- Header / Nav ---------------- */

function initHeaderNav() {
  // Close mobile menu on navigation click
  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if (!link) return;

    closeMobileMenu();
  });

  // Toggle hamburger menu
  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    hamburger.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Also close menu when user clicks outside (mobile)
  document.addEventListener("click", (e) => {
    const clickedInsideNav = nav.contains(e.target);
    const clickedHamburger = hamburger.contains(e.target);
    if (!clickedInsideNav && !clickedHamburger) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  nav.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
}

function initYear() {
  yearSpan.textContent = String(new Date().getFullYear());
}

/* ---------------- Router ---------------- */

function restoreRouteOrDefault() {
  const currentHash = window.location.hash;
  const savedHash = localStorage.getItem("lastRoute");

  if (!currentHash && savedHash && routes[savedHash]) {
    window.location.hash = savedHash; // triggers hashchange
    return;
  }

  navigate();
}

function navigate() {
  const hash = window.location.hash || "#home";
  const view = routes[hash] || routes["#home"];

  view();
  setActiveLink(hash);

  localStorage.setItem("lastRoute", hash);
}

function setActiveLink(activeHash) {
  nav.querySelectorAll("a[data-link]").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === activeHash);
  });
}

/* ---------------- Views ---------------- */

function renderHome() {
  app.innerHTML = `
    <section class="section hero">
      <div>
        <h1>Hi, I am a Web Developer.</h1>
        <p>
          This portfolio is a Single Page Application built using only HTML, CSS and modern JavaScript.
          It demonstrates hash routing, dynamic rendering, async data loading from JSON, and client-side validation.
        </p>

        <div class="hero-actions">
          <a class="button" href="#projects" data-link>View Projects</a>
          <a class="button secondary" href="#contact" data-link>Contact Me</a>
        </div>

        <div class="tags">
          <span class="tag">SPA</span>
          <span class="tag">Vanilla JS</span>
          <span class="tag">fetch + async/await</span>
          <span class="tag">Responsive UI</span>
          <span class="tag">GitHub Pages</span>
        </div>

        <div class="kpi">
          <div class="card">
            <strong>1 HTML</strong>
            <span>Single-page architecture</span>
          </div>
          <div class="card">
            <strong>Async</strong>
            <span>Projects loaded from JSON</span>
          </div>
          <div class="card">
            <strong>Valid</strong>
            <span>Contact form validation</span>
          </div>
        </div>
      </div>

      <div class="hero-side">
        <div class="card">
          <h3>Quick Info</h3>
          <ul class="list" style="margin-top:.6rem;">
            <li><strong>Name:</strong> Your Name</li>
            <li><strong>Role:</strong> Front-End Developer</li>
            <li><strong>Location:</strong> Your City</li>
          </ul>
        </div>

        <div class="card">
          <h3>Highlights</h3>
          <ul class="list" style="margin-top:.6rem;">
            <li>Semantic HTML5 structure</li>
            <li>CSS3 (Grid, Flexbox, media queries)</li>
            <li>ES6+ JavaScript and DOM manipulation</li>
            <li>Asynchronous data loading from JSON</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <section class="section">
      <header class="section-header">
        <h2 class="section-title">About</h2>
        <p class="section-subtitle">
          A short introduction and a clear mapping to the assignment requirements.
        </p>
      </header>

      <div class="grid-2">
        <div class="card">
          <h3>Who am I?</h3>
          <p style="margin-top:.6rem;">
            I enjoy building clean, responsive, and accessible user interfaces.
            This SPA portfolio is created for a Web Technologies assignment.
          </p>

          <h3 style="margin-top:1.25rem;">What this project demonstrates</h3>
          <ul class="list" style="margin-top:.6rem;">
            <li>Single Page Application (SPA) using URL hash routing.</li>
            <li>Dynamic content rendering in the DOM without page reload.</li>
            <li>Asynchronous data loading from a local JSON file using fetch + async/await.</li>
            <li>Responsive design and hamburger menu for mobile screens.</li>
            <li>HTML5 + JavaScript form validation (contact section).</li>
          </ul>
        </div>

        <div class="card">
          <h3>Technologies</h3>
          <ul class="list" style="margin-top:.6rem;">
            <li><strong>HTML5:</strong> semantic structure (header/nav/main/footer)</li>
            <li><strong>CSS3:</strong> Grid/Flexbox, media queries, responsive layout</li>
            <li><strong>JavaScript ES6+:</strong> routing, DOM manipulation, events</li>
            <li><strong>Async:</strong> fetch + async/await with local JSON</li>
            <li><strong>Storage:</strong> localStorage for the last visited section</li>
          </ul>

          <h3 style="margin-top:1.25rem;">Optional ideas</h3>
          <ul class="list" style="margin-top:.6rem;">
            <li>Add a theme switch (dark/light) with localStorage.</li>
            <li>Add more projects and tags in projects.json.</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderProjects() {
  app.innerHTML = `
    <section class="section">
      <header class="section-header">
        <h2 class="section-title">Projects</h2>
        <p class="section-subtitle">
          Projects are loaded asynchronously from a local JSON file (projects.json).
        </p>
      </header>

      <div id="projects-container" class="card">Loading projects...</div>
    </section>
  `;

  loadProjects();
}

function renderContact() {
  app.innerHTML = `
    <section class="section">
      <header class="section-header">
        <h2 class="section-title">Contact</h2>
        <p class="section-subtitle">
          This form uses HTML5 validation and additional JavaScript checks. No backend is used.
        </p>
      </header>

      <div class="contact-layout">
        <form id="contact-form" class="card" novalidate>
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input id="name" name="name" type="text" required minlength="3" placeholder="Enter your full name" />
            <p class="helper">At least 3 characters.</p>
            <p class="error" data-error-for="name"></p>
          </div>

          <div class="form-group">
            <label for="email">Email Address *</label>
            <input id="email" name="email" type="email" required placeholder="you@example.com" />
            <p class="helper">A valid email address is required.</p>
            <p class="error" data-error-for="email"></p>
          </div>

          <div class="form-group">
            <label for="message">Message *</label>
            <textarea id="message" name="message" rows="6" required minlength="10" maxlength="500"
              placeholder="Write your message here..."></textarea>
            <p class="helper">Between 10 and 500 characters.</p>
            <p class="error" data-error-for="message"></p>
          </div>

          <button type="submit" class="button">Send Message</button>
          <div id="form-status"></div>
        </form>

        <div>
          <div class="card" style="margin-bottom:1rem;">
            <h3>Contact Info</h3>
            <ul class="list" style="margin-top:.6rem;">
              <li><strong>Email:</strong> your.email@example.com</li>
              <li><strong>GitHub:</strong> github.com/yourusername</li>
              <li><strong>Location:</strong> Your City</li>
            </ul>
          </div>

          <div class="card">
            <h3>Note</h3>
            <p style="margin-top:.6rem;">
              Backend technologies are not allowed for this assignment, so this form shows a simulated success message
              after validation.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;

  setupContactValidation();
}

/* ---------------- Projects: async fetch ---------------- */

async function loadProjects() {
  const container = document.getElementById("projects-container");

  try {
    const res = await fetch("./data/projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch projects.json");

    const projects = await res.json();

    if (!Array.isArray(projects) || projects.length === 0) {
      container.textContent = "No projects found.";
      return;
    }

    container.classList.remove("card");
    container.innerHTML = `
      <div class="projects-grid">
        ${projects.map(p => projectCardHtml(p)).join("")}
      </div>
    `;
  } catch (err) {
    console.error(err);
    container.textContent = "Error loading projects. Please try again later.";
  }
}

function projectCardHtml(p) {
  const title = escapeHtml(p?.title);
  const year = escapeHtml(p?.year);
  const desc = escapeHtml(p?.description);
  const techs = Array.isArray(p?.technologies) ? p.technologies : [];

  return `
    <article class="card">
      <h3 class="project-title">${title}</h3>
      <p class="project-meta">${year}</p>
      <p style="margin-top:.5rem;">${desc}</p>
      <div class="tags" style="margin-top:.85rem;">
        ${techs.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ---------------- Contact: validation ---------------- */

function setupContactValidation() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.innerHTML = "";

    const ok = validateForm(form);
    if (!ok) return;

    form.reset();
    status.innerHTML = `
      <div class="alert">
        Your message has been sent successfully (simulated). Thank you!
      </div>
    `;
  });
}

function validateForm(form) {
  let valid = true;

  const show = (name, msg) => {
    const el = form.querySelector(`.error[data-error-for="${name}"]`);
    if (el) el.textContent = msg;
  };

  ["name", "email", "message"].forEach((f) => show(f, ""));

  const name = form.elements["name"];
  const email = form.elements["email"];
  const message = form.elements["message"];

  if (!name.checkValidity()) {
    valid = false;
    if (name.validity.valueMissing) show("name", "Name is required.");
    else if (name.validity.tooShort) show("name", "Name must be at least 3 characters.");
  }

  if (!email.checkValidity()) {
    valid = false;
    if (email.validity.valueMissing) show("email", "Email is required.");
    else if (email.validity.typeMismatch) show("email", "Please enter a valid email address.");
  }

  if (!message.checkValidity()) {
    valid = false;
    if (message.validity.valueMissing) show("message", "Message is required.");
    else if (message.validity.tooShort) show("message", "Message must be at least 10 characters.");
    else if (message.validity.tooLong) show("message", "Message must be less than 500 characters.");
  }

  // Extra custom validation example
  const text = message.value.trim().toLowerCase();
  if (text.includes("http")) {
    valid = false;
    show("message", "Please do not include links in the message for this demo form.");
  }

  return valid;
}

