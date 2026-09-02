/* Homepage rendering & interactions. Requires data.js + shared.js. */

/* ---------- Section icons ---------- */
const CAT_ICONS = {
  beer: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M5 4h11v3h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2v3H5V4zm11 5v7h2a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-2zM8 8h2v9H8zm4 0h2v9h-2z"/></svg>',
  wine: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M8 2h8l-1 8a4 4 0 0 1-3 3.87V19h3v2H9v-2h3v-5.13A4 4 0 0 1 9 10L8 2zm2.2 4h3.6l.25-2h-4.1l.25 2z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M20 7h-2.2A3 3 0 0 0 13 3.2 3.1 3.1 0 0 0 12 4a3.1 3.1 0 0 0-1-.8A3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3h8V7h2v4h8V8a1 1 0 0 0-1-1zM3 13v7a1 1 0 0 0 1 1h7v-8H3zm10 8h7a1 1 0 0 0 1-1v-7h-8v8z"/></svg>',
  spirit: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M10 2h4v5.35A5 5 0 0 1 17 12v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a5 5 0 0 1 3-4.65V2zm-1 12v4h6v-4H9z"/></svg>',
  juice: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M6 4h12l-1.5 16.5a2 2 0 0 1-2 1.5h-5a2 2 0 0 1-2-1.5L6 4zm2.2 4 .9 10h5.8l.9-10H8.2zM14 2l4-1v2l-4 1V2z"/></svg>',
  accessory: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M7 2h10v2l-3 4v12a2 2 0 0 1-2 2 2 2 0 0 1-2-2V8L7 4V2zm5 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
};

const PROMO_ICON =
  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z"/></svg>';

const NEWS_ICON =
  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM7 7h6v4H7V7zm10 10H7v-2h10v2zm0-4h-2V7h2v6z"/></svg>';

/* ---------- Categories ---------- */
document.getElementById("cat-grid").append(
  ...CATEGORIES.map((c) =>
    el(`<a class="cat-card" href="#danh-muc">
      ${c.img
        ? `<img class="cat-card__img" src="${c.img}" alt="${c.name}" loading="lazy" />`
        : `<span class="cat-card__icon">${CAT_ICONS[c.icon]}</span>`}
      <h4>${c.name}</h4>
      <p>${c.note}</p>
    </a>`)
  )
);

/* ---------- Promos ---------- */
document.getElementById("promo-grid").append(
  ...PROMOS.map((p) =>
    el(`<a class="promo-card" href="#khuyen-mai">
      ${p.img
        ? `<img class="promo-card__img" src="${p.img}" alt="${p.title}" loading="lazy" />`
        : `<div class="promo-card__banner"
             style="background:linear-gradient(120deg,hsl(${p.hue} 70% 34%),hsl(${p.hue} 80% 52%))">
             ${PROMO_ICON}
           </div>`}
      <div class="promo-card__body"><h4>${p.title}</h4><p>${p.desc}</p></div>
    </a>`)
  )
);

/* ---------- Product carousels ---------- */
document.querySelectorAll(".carousel[data-products]").forEach((box) => {
  buildCarousel(box, PRODUCTS[box.dataset.products] || []);
});

/* ---------- News ---------- */
document.getElementById("news-grid").append(
  ...NEWS.map((n) =>
    el(`<a class="news-card" href="#tin-tuc">
      ${n.img
        ? `<img class="news-card__img" src="${n.img}" alt="${n.title}" loading="lazy" />`
        : `<div class="news-card__banner"
             style="background:linear-gradient(120deg,hsl(${n.hue} 60% 30%),hsl(${n.hue} 70% 48%))">
             ${NEWS_ICON}
           </div>`}
      <div class="news-card__body">
        <time>${n.date}</time>
        <h3>${n.title}</h3>
      </div>
    </a>`)
  )
);

/* ---------- Knowledge articles ---------- */
document.getElementById("articles").append(
  ...ARTICLES.map((t) =>
    el(`<a class="article" href="#kien-thuc">
      <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>
      <span>${t}</span>
    </a>`)
  )
);

/* ---------- Hero slider ---------- */
(function initHero() {
  const slides = [...document.querySelectorAll(".hero__slide")];
  const dotsBox = document.querySelector(".hero__dots");
  let current = 0;
  let timer;

  const dots = slides.map((_, i) => {
    const d = el(`<button role="tab" aria-label="Slide ${i + 1}"></button>`);
    d.addEventListener("click", () => go(i, true));
    dotsBox.append(d);
    return d;
  });

  function go(i, manual) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === current));
    dots.forEach((d, k) => d.classList.toggle("is-active", k === current));
    if (manual) restart();
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), 5000);
  }

  document.querySelector(".hero__arrow--prev").addEventListener("click", () => go(current - 1, true));
  document.querySelector(".hero__arrow--next").addEventListener("click", () => go(current + 1, true));

  go(0);
  restart();
})();
