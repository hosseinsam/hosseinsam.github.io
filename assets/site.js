const ROUTES = ["/", "/skills", "/portfolio", "/offers", "/reviews", "/contact"];
const EMAIL = {
  url: "https://api.emailjs.com/api/v1.0/email/send-form",
  service: "service_jkl49mm",
  template: "template_b5uksfn",
  key: "xDRyD9_qiAddGW5YM"
};
const NAME_RE = /^[\p{L}\s.'-]+$/u;
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const PHONE_RE = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/;
const SUBJECT_RE = /^[\p{L}\p{N}\s.'!?,:-]+$/u;
const MESSAGE_RE = /^[\p{L}\p{N}\s.,!?#،؛؟:'"()\/\-–—:&+]+$/u;

const freelance = [
  ["online diet website", "/assets/dr-937a478e.png", "https://drmostafavidiet.ir/"],
  ["Titime Attendance system", "/assets/titime-4b78d651.png", "https://titime.ir/"],
  ["Auto parts store", "/assets/auto-ca490d1a.png", "https://autozafar.ir/"],
  ["Car audio system store", "/assets/k1-f0aee7dd.png", "https://k1system.ir/"],
  ["Sallivan Store", "/assets/sali-8b198acb.png", "https://sallivanstore.ir/"],
  ["ShineMakeup Store", "/assets/shine-74e4265e.png", "https://shinemakeup.ir/"],
  ["smart home Store", "/assets/smart-e1dbe507.png", "https://smart.nobka.ir/"]
];
const independent = [
  ["GreenProof", "/assets/greenproof.png", "https://aseknown.github.io/#greenproof"],
  ["UnknownShop", "/assets/telegram-marketplace.png", "https://telegram-order-shop.pages.dev/"],
  ["PQC JWT Starter", "/assets/pqc.svg", "https://github.com/hosseinsam/pqc-jwt-starter"],
  ["Successo", "/assets/successo.png", "https://successomag.ir/"]
];
const recentSkills = [
  ["Python", "/assets/python-2884a1f6.png"],
  ["Django", "/assets/Django-7872ce75.png"],
  ["React", "/assets/react-28328a56.png"],
  ["TypeScript", "/assets/typeScript-56770875.png"],
  ["C#", "/assets/csharp-d79dde50.png"]
];
const earlierSkills = [
  ["MySQL", "/assets/mysql-bdfaa728.png"],
  ["MongoDB", "/assets/mongo-10e6be41.png"],
  ["Node", "/assets/node-39d160f0.png"],
  ["Flutter", "/assets/flutter-60338f03.png"],
  ["Java", "/assets/java-e83ba1fa.png"],
  ["WordPress", "/assets/WP-df21e712.png"],
  ["SEO", "/assets/seo-d606c523.png"],
  ["CSS", "/assets/css-3e5d773a.png"],
  ["JavaScript", "/assets/js-dc49526f.png"]
];
const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/hosseinesamadi/"],
  ["GitHub", "https://github.com/hosseinsam"],
  ["Instagram", "https://www.instagram.com/aseknown"],
  ["WhatsApp", "https://wa.me/989120721127"],
  ["Email", "mailto:hosseinsamadi22@gmail.com"]
];

const state = { lang: "en", dict: null, route: "/" };
const resumeCache = {};
let renderToken = 0;
let stopScene = () => {};
let uiAbort = new AbortController();

export function validateContact(fields) {
  const errors = {};
  if (!fields.name || !NAME_RE.test(fields.name.trim())) errors.name = "general";
  if (!fields.email || !EMAIL_RE.test(fields.email.trim())) errors.email = "email";
  if (fields.phone && fields.phone.trim() && !PHONE_RE.test(fields.phone.trim())) errors.phone = "phone";
  if (!fields.subject || !SUBJECT_RE.test(fields.subject.trim())) errors.subject = "general";
  const message = fields.message || "";
  if (!message.trim()) errors.message = "emptyMsg";
  else if (message.trim().length < 30) errors.message = "shortMsg";
  else if (!MESSAGE_RE.test(message.trim())) errors.message = "specialChars";
  return errors;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function t(path) {
  return path.split(".").reduce((node, key) => node?.[key], state.dict) ?? path;
}

function heading(path) {
  return String(t(path)).replace(/^\d+\.\s*/, "");
}

function normalize(pathname) {
  let path = pathname.split("?")[0].split("#")[0];
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

function workCard(item) {
  const [title, image, href] = item;
  return `<a class="work" href="${esc(href)}" target="_blank" rel="noopener noreferrer">
    <img src="${esc(image)}" alt="" width="960" height="600" loading="lazy" decoding="async">
    <span>${esc(title)} <em>${esc(t("ui.visit"))}</em></span>
  </a>`;
}

function skillTile(item) {
  const [title, image] = item;
  return `<article class="skill"><img src="${esc(image)}" alt="" width="64" height="64" loading="lazy"><strong>${esc(title)}</strong></article>`;
}

function shell(main) {
  const links = [
    ["/", t("navbar.home")],
    ["/skills", t("navbar.skills")],
    ["/portfolio", t("navbar.portfolio")],
    ["/contact", t("navbar.contact")]
  ].map(([href, label]) => `<a href="${href}" ${state.route === href ? 'aria-current="page"' : ""}>${esc(label)}</a>`).join("");
  return `<a class="skip" href="#main">${esc(t("ui.skip"))}</a>
    <div class="shell">
      <header class="site-header">
        <div class="header-row">
          <a class="brand" href="/" aria-label="${esc(t("sidebar.name"))}"><img src="/assets/hslogo-71edb159.png" alt="" width="143" height="40"></a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">${esc(t("ui.menu"))}</button>
          <nav class="nav-links" id="nav" aria-label="Primary">${links}
            <button class="lang-btn" type="button" data-lang>${state.lang === "en" ? "فا" : "EN"}</button>
          </nav>
        </div>
      </header>
      <div class="progress" hidden></div>
      <main id="main">${main}</main>
      <footer class="site-footer"><div class="wrap footer-row">
        <span>© ${new Date().getFullYear()} ${esc(t("sidebar.name"))}</span>
        <nav aria-label="More">
          <a href="/offers">${esc(t("navbar.offers"))}</a>
          <a href="/reviews">${esc(t("navbar.reviews"))}</a>
          <a href="mailto:hosseinsamadi22@gmail.com">Email</a>
        </nav>
      </div></footer>
    </div>`;
}

function homePage() {
  const facts = [
    [t("ui.focusTitle"), t("ui.focusBody")],
    [t("ui.rangeTitle"), t("ui.rangeBody")],
    [t("ui.eduTitle"), t("ui.eduBody")]
  ].map(([title, body], index) => `<article class="fact reveal"><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join("");
  const social = socials.map(([label, href]) => `<a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(label)}</a>`).join("");
  return `<section class="wrap hero">
      <div>
        <p class="kicker">${esc(t("sidebar.position"))} · Django · PostgreSQL</p>
        <h1>${esc(t("home.heading"))}</h1>
        <p class="lede">${esc(t("home.short-descrip"))}</p>
        <div class="actions">
          <a class="btn" href="mailto:hosseinsamadi22@gmail.com">${esc(t("home.hire-btn"))}</a>
          <a class="btn ghost" href="/contact">${esc(t("home.contact-btn"))}</a>
        </div>
      </div>
      <div class="stage">
        <canvas id="hero3d" aria-hidden="true"></canvas>
        <div class="css-stack" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      </div>
    </section>
    <section class="wrap profile reveal">
      <img class="avatar" src="/assets/HSV-865bacb6.jpg" alt="${esc(t("sidebar.name"))}" width="360" height="440">
      <div>
        <h2>${esc(t("sidebar.name"))}</h2>
        <p class="role">${esc(t("home.subtitle"))}</p>
        <p class="bio">${esc(t("sidebar.bio"))}</p>
        <img class="signature" src="/assets/signitureImg-711a4922.png" alt="" width="180" height="70">
        <div class="socials">${social}</div>
      </div>
      <a class="btn" href="${state.lang === "fa" ? "/assets/FaResume-32c12a1f.txt" : "/assets/EnResume-aae3cd4a.txt"}">${esc(t("sidebar.download-resume-btn"))}</a>
    </section>
    <section class="wrap facts">${facts}</section>
    <section class="wrap story">
      <p class="kicker">${esc(t("ui.storyLabel"))}</p>
      <div class="story-grid">
        <div class="story-visual" data-active="1" aria-hidden="true">
          <div class="diagram d1"><div class="split"></div></div>
          <div class="diagram d2"><div class="bars"><i></i><i></i><i></i></div></div>
          <div class="diagram d3"><div class="checks"><span>permission</span><span>tenant</span><span>failure path</span></div></div>
        </div>
        <div class="story-steps">
          <article class="step" data-step="1"><h3>${esc(t("ui.story1Title"))}</h3><p>${esc(t("ui.story1Body"))}</p></article>
          <article class="step" data-step="2"><h3>${esc(t("ui.story2Title"))}</h3><p>${esc(t("ui.story2Body"))}</p></article>
          <article class="step" data-step="3"><h3>${esc(t("ui.story3Title"))}</h3><p>${esc(t("ui.story3Body"))}</p></article>
        </div>
      </div>
    </section>
    <section class="wrap">
      <div class="section-head"><h2>${esc(t("ui.selected"))}</h2><a href="/portfolio">${esc(t("ui.allWork"))}</a></div>
      <div class="work-list home-work">
        ${workCard(independent[0])}
        ${workCard(freelance[1])}
        ${workCard(freelance[6])}
      </div>
    </section>`;
}

function skillsPage() {
  return `<section class="wrap page">
    <h1 class="page-title">${esc(heading("skills.heading"))}</h1>
    <p class="lede">${esc(t("skills.section-descrip"))}</p>
    <div class="skill-block"><h2>${esc(t("skills.sub-section-title1"))}</h2><div class="skill-grid">${recentSkills.map(skillTile).join("")}</div></div>
    <div class="skill-block"><h2>${esc(t("skills.sub-section-title2"))}</h2><div class="skill-grid compact">${earlierSkills.map(skillTile).join("")}<article class="skill"><span class="mark" aria-hidden="true">&lt;/&gt;</span><strong>HTML</strong></article></div></div>
    <div class="skill-block"><h2>${esc(t("skills.sub-section-title"))}</h2><img class="cert" src="/assets/img-a4a2d7de.png" alt="Udacity 1 Million MAC front end developer" width="960" height="540" loading="lazy"></div>
  </section>`;
}

function portfolioPage() {
  return `<section class="wrap page">
    <h1 class="page-title">${esc(heading("portfolio.heading"))}</h1>
    <pre class="resume-doc" id="resumeText">${esc(t("ui.loading"))}</pre>
    <h2 class="group-title">${esc(t("portfolio.freelance-heading"))}</h2>
    <div class="projects">${freelance.map(workCard).join("")}</div>
    <h2 class="group-title">${esc(t("portfolio.independent-heading"))}</h2>
    <div class="projects rows">${independent.map(workCard).join("")}</div>
  </section>`;
}

function quietPage(title, body, href, label) {
  return `<section class="wrap page">
    <h1 class="page-title">${esc(title)}</h1>
    <div class="quiet"><p>${esc(body)}</p><a class="btn" href="${esc(href)}">${esc(label)}</a></div>
  </section>`;
}

function contactPage() {
  const field = (name, label, type, required, autocomplete, errorKey) => `<label>${esc(label)}
      <input name="${name}" type="${type}" ${required ? "required" : ""} autocomplete="${autocomplete}" data-error="${errorKey}">
      <small class="field-error" data-for="${name}"></small>
    </label>`;
  return `<section class="wrap page contact-layout">
    <div>
      <h1 class="page-title">${esc(heading("contact.heading"))}</h1>
      <p class="lede">${esc(t("contact.section-descrip"))}</p>
      <img src="/assets/contact-draw-5a6c107b.png" alt="" width="420" height="280" loading="lazy">
    </div>
    <form class="contact-form" novalidate>
      <input type="hidden" name="lang" value="${state.lang}">
      <label class="hp" aria-hidden="true">${esc(t("ui.company"))}<input name="empty" tabindex="-1" autocomplete="off"></label>
      <div class="form-row">
        ${field("name", t("contact.form.name"), "text", true, "name", "general")}
        ${field("email", t("contact.form.email"), "email", true, "email", "email")}
      </div>
      <div class="form-row">
        ${field("phone", `${t("contact.form.phone")} (${t("contact.optional")})`, "tel", false, "tel", "phone")}
        ${field("subject", t("contact.form.subject"), "text", true, "off", "general")}
      </div>
      <label>${esc(t("contact.form.message"))}
        <textarea name="message" required minlength="30"></textarea>
        <small class="field-error" data-for="message"></small>
      </label>
      <p class="form-status" id="formStatus" role="status"></p>
      <button class="btn" type="submit">${esc(t("contact.send-btn"))}</button>
    </form>
  </section>`;
}

function notFound() {
  return `<section class="wrap page quiet">
    <h1 class="page-title">${esc(t("error.heading"))}</h1>
    <p>${esc(t("error.section-title"))}</p>
    <p><a class="btn" href="/">${esc(t("error.home-btn"))}</a></p>
    <img src="/assets/404-d51e1360.svg" alt="" width="280" height="180">
  </section>`;
}

function pageFor(route) {
  if (route === "/") return homePage();
  if (route === "/skills") return skillsPage();
  if (route === "/portfolio") return portfolioPage();
  if (route === "/offers") return quietPage(heading("offers.heading"), t("ui.offersBody"), "/contact", t("home.contact-btn"));
  if (route === "/reviews") return quietPage(heading("reviews.heading"), t("ui.reviewsBody"), "https://www.linkedin.com/in/hosseinesamadi/", t("ui.linkedin"));
  if (route === "/contact") return contactPage();
  return notFound();
}

function bindChrome() {
  uiAbort.abort();
  uiAbort = new AbortController();
  const signal = uiAbort.signal;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }, { signal });
  document.querySelector("[data-lang]")?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "fa" : "en";
    localStorage.setItem("portfolio-lang", state.lang);
    loadDict().then(() => render(state.route, false));
  });
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true, signal });
  watchReveals();
  watchStory();
  const canvas = document.querySelector("#hero3d");
  if (canvas) stopScene = mountScene(canvas);
  const form = document.querySelector(".contact-form");
  if (form) bindForm(form);
  if (state.route === "/portfolio") loadResume();
}

function watchReveals() {
  const nodes = [...document.querySelectorAll(".reveal")];
  if (!nodes.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  nodes.forEach((node, index) => {
    node.style.transitionDelay = `${index * 60}ms`;
    io.observe(node);
  });
}

function watchStory() {
  const visual = document.querySelector(".story-visual");
  const steps = [...document.querySelectorAll("[data-step]")];
  if (!visual || !steps.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visual.dataset.active = entry.target.dataset.step;
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((step) => io.observe(step));
}

function showFieldErrors(form, errors) {
  form.querySelectorAll(".field-error").forEach((node) => { node.textContent = ""; });
  form.querySelectorAll("[aria-invalid]").forEach((node) => node.removeAttribute("aria-invalid"));
  Object.entries(errors).forEach(([name, key]) => {
    const slot = form.querySelector(`[data-for="${name}"]`);
    const input = form.elements[name];
    const message = name === "message" ? t(`contact.errors.${key}`) : t(`contact.errors.${key}`);
    if (slot) slot.textContent = message;
    if (input) input.setAttribute("aria-invalid", "true");
  });
}

function bindForm(form) {
  const status = form.querySelector("#formStatus");
  const button = form.querySelector("button");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.empty) {
      status.className = "form-status ok";
      status.textContent = t("contact.successMsg");
      form.reset();
      return;
    }
    const errors = validateContact(data);
    showFieldErrors(form, errors);
    if (Object.keys(errors).length) {
      status.className = "form-status error";
      status.textContent = "";
      return;
    }
    const body = new FormData(form);
    body.set("lang", state.lang);
    body.append("lib_version", "3.12.1");
    body.append("service_id", EMAIL.service);
    body.append("template_id", EMAIL.template);
    body.append("user_id", EMAIL.key);
    button.disabled = true;
    button.textContent = t("ui.sending");
    try {
      const response = await fetch(EMAIL.url, { method: "POST", body });
      if (!response.ok) throw new Error(String(response.status));
      status.className = "form-status ok";
      status.textContent = t("contact.successMsg");
      form.reset();
    } catch {
      status.className = "form-status error";
      status.textContent = t("contact.errors.submitError");
    } finally {
      button.disabled = false;
      button.textContent = t("contact.send-btn");
    }
  });
}

async function loadResume() {
  const token = renderToken;
  const url = state.lang === "fa" ? "/assets/FaResume-32c12a1f.txt" : "/assets/EnResume-aae3cd4a.txt";
  const node = document.querySelector("#resumeText");
  const bar = document.querySelector(".progress");
  if (!node) return;
  try {
    if (!resumeCache[url]) {
      const response = await fetch(url);
      if (!response.ok) throw new Error(String(response.status));
      resumeCache[url] = await response.text();
    }
    if (token !== renderToken) return;
    node.textContent = resumeCache[url];
  } catch {
    if (token === renderToken) node.textContent = t("ui.resumeMissing");
  }
  if (!bar) return;
  bar.hidden = false;
  const onScroll = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? root.scrollTop / max : 0})`;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true, signal: uiAbort.signal });
}

function mountScene(canvas) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = matchMedia("(max-width: 900px)").matches;
  if (reduce || narrow) return () => {};
  let stopped = false;
  let cleanup = () => { stopped = true; };
  import("https://unpkg.com/three@0.170.0/build/three.module.js").then((THREE) => {
    if (stopped) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
    camera.position.set(0, 0.8, 6.2);
    const group = new THREE.Group();
    scene.add(group);
    const colors = [0x143d34, 0x1f6b4a, 0x245c4a, 0x1a1c16];
    colors.forEach((color, index) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.28, 1.5),
        new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 })
      );
      mesh.position.y = 0.85 - index * 0.55;
      group.add(mesh);
    });
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xfff4e4, 1.6);
    key.position.set(3, 4, 2);
    scene.add(key);
    const resize = () => {
      const width = canvas.clientWidth || 640;
      const height = canvas.clientHeight || 420;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    let frame = 0;
    let visible = true;
    let pointer = false;
    const target = { x: -0.35, y: 0.4 };
    const draw = () => {
      if (stopped || !visible) return;
      group.rotation.x += (target.x - group.rotation.x) * 0.08;
      group.rotation.y += (target.y - group.rotation.y) * 0.08;
      renderer.render(scene, camera);
      const settled = Math.abs(target.x - group.rotation.x) < 0.002 && Math.abs(target.y - group.rotation.y) < 0.002;
      if (!settled || pointer) frame = requestAnimationFrame(draw);
      else frame = 0;
    };
    const wake = () => { if (!frame && visible) frame = requestAnimationFrame(draw); };
    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      target.y = x * 0.8;
      target.x = -0.25 + y * 0.35;
      pointer = true;
      wake();
    };
    const onLeave = () => { pointer = false; target.x = -0.35; target.y = 0.4; wake(); };
    const onScroll = () => {
      const rect = canvas.getBoundingClientRect();
      target.x = -0.35 + (1 - rect.top / window.innerHeight) * 0.25;
      wake();
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(canvas);
    wake();
    cleanup = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      group.traverse((node) => {
        node.geometry?.dispose();
        node.material?.dispose();
      });
      renderer.dispose();
    };
  }).catch(() => canvas.closest(".stage")?.classList.add("fallback"));
  return () => cleanup();
}

async function loadDict() {
  const response = await fetch(`/i18n/lang-${state.lang}.json`);
  state.dict = await response.json();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
}

function render(pathname, push) {
  stopScene();
  stopScene = () => {};
  const route = normalize(pathname);
  state.route = ROUTES.includes(route) ? route : route;
  const known = ROUTES.includes(route);
  renderToken += 1;
  document.body.dataset.route = known ? route.slice(1) || "home" : "missing";
  const titles = {
    "/": t("home.heading"),
    "/skills": heading("skills.heading"),
    "/portfolio": heading("portfolio.heading"),
    "/offers": heading("offers.heading"),
    "/reviews": heading("reviews.heading"),
    "/contact": heading("contact.heading")
  };
  document.title = `${titles[route] || t("error.heading")} — ${t("sidebar.name")}`;
  document.querySelector("#app").innerHTML = shell(pageFor(known ? route : "/missing"));
  if (push) history.pushState({}, "", route);
  window.scrollTo(0, 0);
  bindChrome();
}

function onClick(event) {
  const link = event.target.closest("a");
  if (!link || link.target === "_blank" || link.origin !== location.origin) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const path = normalize(link.pathname);
  if (!ROUTES.includes(path) && path !== "/") return;
  event.preventDefault();
  if (path === state.route) {
    document.querySelector("#nav")?.classList.remove("open");
    return;
  }
  render(path, true);
}

async function boot() {
  const stored = localStorage.getItem("portfolio-lang") || localStorage.getItem("i18nextLng") || "en";
  state.lang = stored.startsWith("fa") ? "fa" : "en";
  await loadDict();
  document.addEventListener("click", onClick);
  window.addEventListener("popstate", () => render(location.pathname, false));
  render(location.pathname, false);
}

if (typeof document !== "undefined") boot();
