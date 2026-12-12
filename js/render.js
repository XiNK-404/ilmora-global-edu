/* Renderers that build cards/sections from js/data.js */
(function () {
  const PALETTE = ["#1d3a6b", "#2b4a7d", "#3a5a8f", "#16305c", "#24507e"];
  const initials = (name) =>
    name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "UNI";
  const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
  const PAGES = location.pathname.includes("/pages/") ? "" : "pages/"; // prefix for page links

  function photoBlock(name, photo, cls, heightClass) {
    if (photo) {
      return `<img class="${cls || ""}" src="${photo}" alt="${name}" loading="lazy"
                onerror="this.outerHTML='<div class=&quot;dest-photo ${heightClass || ""}&quot; style=&quot;background:${PALETTE[hash(name) % PALETTE.length]}&quot;>${name}</div>'">`;
    }
    const i = initials(name);
    return `<div class="dest-photo ${heightClass || ""}" style="background:linear-gradient(135deg,${PALETTE[hash(name) % PALETTE.length]},#10264A)"><span>${name}</span></div>`;
  }

  window.Render = {
    destinationCard: (d, { malaysianStyle } = {}) => `
      <article class="dest-card reveal">
        ${photoBlock(d.name, d.photo, "", "")}
        <div class="dest-body">
          <h3 style="margin-bottom:8px">${d.name}${d.isMain ? ' <span style="color:var(--gold-dark);font-size:0.78rem;font-weight:700">★ MAIN</span>' : ""}</h3>
          <p>${d.intro}</p>
          ${d.why ? `<p style="margin-top:8px"><strong style="color:var(--navy)">Why consider it?</strong> ${d.why}</p>` : ""}
          <a href="${PAGES}contact.html?destination=${encodeURIComponent(d.name)}" class="btn btn-outline btn-sm">Enquire Now</a>
        </div>
      </article>`,

    serviceCard: (s) => `
      <article class="card reveal">
        <div class="card-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        ${s.items ? `<ul class="check-list" style="margin-top:16px">${s.items.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
      </article>`,

    whyCard: (w) => `
      <article class="card reveal">
        <div class="card-icon">${w.icon}</div>
        <h3>${w.title}</h3>
        <p>${w.text}</p>
      </article>`,

    stepCard: (s) => `
      <article class="step-card reveal">
        <div class="step-num">${s.n}</div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </article>`,

    uniCard: (u, catLabel) => `
      <article class="uni-card reveal" data-cat="${u.category}">
        <div class="uni-logo">${initials(u.name)}</div>
        <span class="uni-cat">${catLabel}</span>
        <h3 style="font-size:1.05rem;margin-bottom:8px">${u.name}</h3>
        <p>${u.category === "public" ? "A government-supported Malaysian public university." : u.category === "islamic" ? "A Malaysian university with an Islamic academic environment." : "A Malaysian private higher education institution."} Contact us for current programs and admission details.</p>
        ${u.flag ? `<div class="uni-flag">⚠ ${u.flag}</div>` : ""}
        <div class="uni-actions">
          <a href="${PAGES}contact.html?subject=${encodeURIComponent("Enquiry: " + u.name)}" class="btn btn-gold btn-sm">Enquire Now</a>
        </div>
      </article>`,

    faqItem: (f, i) => `
      <div class="faq-item reveal">
        <button class="faq-q" aria-expanded="false">
          <span>${f.q}</span><span class="chev">▼</span>
        </button>
        <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
      </div>`,
  };
})();
