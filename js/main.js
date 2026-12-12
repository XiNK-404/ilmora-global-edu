/* Shared page scripts: header/footer injection, nav, FAQ, reveal, form helpers */
(function () {
  const ROOT = ""; // site root — pages live in /pages, assets referenced relative to root
  const ASSET = (p) => (location.pathname.includes("/pages/") ? "../" : "") + p;
  const NAV = [
    { href: "index.html", label: "Home" },
    { href: "pages/about.html", label: "About Us" },
    { href: "pages/destinations.html", label: "Study Destinations" },
    { href: "pages/universities.html", label: "Universities" },
    { href: "pages/services.html", label: "Our Services" },
    { href: "pages/admission.html", label: "Admission Process" },
    { href: "pages/faq.html", label: "FAQs" },
    { href: "pages/contact.html", label: "Contact Us" },
  ];

  function currentPath() {
    return location.pathname.split("/").pop() || "index.html";
  }

  function headerHTML() {
    const cur = currentPath();
    const links = NAV.map((n) => {
      const active = n.href === "index.html" ? cur === "index.html" : cur === n.href.split("/").pop();
      return `<li><a href="${ASSET(n.href)}" class="${active ? "active" : ""}">${n.label}</a></li>`;
    }).join("");
    return `
    <div class="container header-inner">
      <a class="logo" href="${ASSET("index.html")}">
        <!-- LOGO PLACEHOLDER: replace .logo-mark text / add <img> here with the official logo -->
        <span class="logo-mark">IG</span>
        <span class="logo-text">
          <span class="logo-name">ILMORA</span><br>
          <span class="logo-sub">Global Education</span>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="main-nav" aria-label="Main navigation">
        <ul>${links}</ul>
        <a href="${ASSET("pages/contact.html")}" class="btn btn-gold btn-sm nav-cta">Contact Us</a>
      </nav>
    </div>`;
  }

  function footerHTML() {
    const c = window.SITE_CONTACT || {};
    const A = (p) => ASSET(p);
    return `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="logo-mark">IG</span>
          <h4 style="margin-bottom:6px">ILMORA GLOBAL EDUCATION</h4>
          <p class="slogan">Study Abroad... Build a Better Future</p>
          <p>A study abroad consultancy based in Chattagram, Bangladesh, guiding students toward international higher education opportunities.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="${A("index.html")}">Home</a></li>
            <li><a href="${A("pages/about.html")}">About Us</a></li>
            <li><a href="${A("pages/admission.html")}">Admission Process</a></li>
            <li><a href="${A("pages/faq.html")}">FAQs</a></li>
            <li><a href="${A("pages/contact.html")}">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4>Study Destinations</h4>
          <ul>
            <li><a href="${A("pages/destinations.html")}">Malaysia (Main)</a></li>
            <li><a href="${A("pages/destinations.html#europe")}">Europe</a></li>
            <li><a href="${A("pages/destinations.html#asia-oceania")}">Asia &amp; Oceania</a></li>
            <li><a href="${A("pages/universities.html")}">Universities</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>📍 ${c.address || "Chattagram, Bangladesh"}</li>
            <li>📞 ${c.phone || "Phone (to be added)"}</li>
            <li>✉️ ${c.email || "Email (to be added)"}</li>
          </ul>
          <div class="social-row" style="margin-top:16px">
            <a href="${c.facebook || "#"}" aria-label="Facebook" title="Facebook">f</a>
            <a href="${c.instagram || "#"}" aria-label="Instagram" title="Instagram">in</a>
            <a href="${c.linkedin || "#"}" aria-label="LinkedIn" title="LinkedIn">LI</a>
            <a href="${c.youtube || "#"}" aria-label="YouTube" title="YouTube">▶</a>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      © ${new Date().getFullYear()} ILMORA GLOBAL EDUCATION. All rights reserved.
    </div>`;
  }

  function whatsAppFloat() {
    const c = window.SITE_CONTACT || {};
    const PAGES = location.pathname.includes("/pages/") ? "" : "pages/";
    // Placeholder link — activates automatically once a real WhatsApp number is set in data.js
    const href = c.whatsapp && /\d{8,}/.test(c.whatsapp.replace(/\D/g, "")) && c.whatsapp.includes("X") === false
      ? `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`
      : `${PAGES}pages/contact.html`.replace("pages/pages/", "pages/");
    document.body.insertAdjacentHTML("beforeend", `
      <a class="wa-float" href="${href}" ${href === "pages/contact.html" ? 'title="WhatsApp number coming soon — use the contact page"' : 'target="_blank" rel="noopener" title="Chat on WhatsApp"'} aria-label="WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.9L4 29l8.4-1.6c1.7.9 3.6 1.4 5.6 1.4 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.5c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.3.8.8-4.1-.3-.4c-1.1-1.7-1.8-3.6-1.8-5.6 0-5.5 4.9-10 10.9-10s10.9 4.5 10.9 10-4.9 10.9-10.8 10.9zm6-7.8c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 4.9 3.4 1.3 3.4.9 4 .8.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/></svg>
      </a>`);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    if (header) header.innerHTML = headerHTML();
    if (footer) footer.innerHTML = footerHTML();
    whatsAppFloat();

    // Mobile nav toggle
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", open);
      });
    }

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // FAQ accordions
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const wasOpen = item.classList.contains("open");
        item.parentElement.querySelectorAll(".faq-item.open").forEach((i) => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      });
    });
  });
})();
