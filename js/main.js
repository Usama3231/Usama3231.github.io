/* MU portfolio - minimal interactions */
(function () {
  "use strict";

  // Loader
  const loader = document.getElementById("site-loader");
  function hideLoader() {
    if (!loader || loader.classList.contains("is-hidden")) return;
    loader.classList.add("is-hidden");
    setTimeout(() => { loader.style.display = "none"; }, 500);
  }
  window.addEventListener("load", () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 2500);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || !loader) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || a.target === "_blank") return;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      e.preventDefault();
      loader.style.display = "flex";
      loader.classList.remove("is-hidden");
      setTimeout(() => { window.location.href = url.href; }, 200);
    } catch (_) { /* ignore */ }
  });

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    const close = () => { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  // Active nav (handles nested pages like projects/* and playground/*)
  const path = window.location.pathname.replace(/\\/g, "/");
  const current = path.split("/").pop() || "index.html";
  const inProjects = path.includes("/projects/");
  const inPlayground = path.includes("/playground/");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const href = a.getAttribute("href") || "";
    const name = href.split("/").pop();
    const active =
      (inProjects && href.endsWith("projects.html")) ||
      (inPlayground && href.includes("playground/index.html")) ||
      (!inProjects && !inPlayground && (name === current || (current === "" && name === "index.html")));
    if (active) a.classList.add("active");
  });

  // Reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Footer year
  document.querySelectorAll("#year").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Contact form -> mailto (static, GitHub Pages friendly)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const message = (document.getElementById("message")?.value || "").trim();
      const errName = document.getElementById("err-name");
      const errEmail = document.getElementById("err-email");
      const errMsg = document.getElementById("err-message");
      let ok = true;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (errName) errName.textContent = name ? "" : "Please enter your name.";
      if (errEmail) errEmail.textContent = email ? (emailOk ? "" : "Please enter a valid email.") : "Please enter your email.";
      if (errMsg) errMsg.textContent = message ? "" : "Please write a short message.";
      if (!name || !email || !emailOk || !message) ok = false;
      if (!ok) {
        if (status) { status.className = "form-status error"; status.textContent = "Please fix the highlighted fields."; }
        return;
      }
      const subject = encodeURIComponent("Portfolio contact from " + name);
      const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
      if (status) { status.className = "form-status success"; status.textContent = "Opening your email app..."; }
      window.location.href = "mailto:usakhan3231@gmail.com?subject=" + subject + "&body=" + body;
      form.reset();
    });
  }
})();
