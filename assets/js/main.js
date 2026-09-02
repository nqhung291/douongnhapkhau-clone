/* MEGA DUNK homepage – rendering & interactions (no dependencies). */

/* ---------- Helpers ---------- */
const fmtPrice = (v) =>
  v == null ? "Liên hệ" : v.toLocaleString("vi-VN") + " ₫";

const el = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

/* ---------- Placeholder artwork (SVG) ----------
   Draws a stylised bottle / can / case / wine / gift box so the
   catalog works without any binary image assets. Swap these for
   real product photos by replacing .product__img contents. */
function productArt({ kind, hue }) {
  const c1 = `hsl(${hue} 70% 42%)`;
  const c2 = `hsl(${hue} 75% 28%)`;
  const bg = `hsl(${hue} 45% 94%)`;
  const shapes = {
    bottle: `
      <rect x="44" y="8" width="12" height="16" rx="3" fill="${c2}"/>
      <path d="M42 24 h16 l6 18 v50 a6 6 0 0 1 -6 6 H42 a6 6 0 0 1 -6-6 V42 z" fill="${c1}"/>
      <rect x="38" y="52" width="24" height="22" rx="2" fill="#fff" opacity=".85"/>
      <rect x="41" y="56" width="18" height="3" rx="1.5" fill="${c2}"/>
      <rect x="41" y="62" width="18" height="3" rx="1.5" fill="${c2}" opacity=".6"/>`,
    can: `
      <rect x="34" y="20" width="32" height="60" rx="6" fill="${c1}"/>
      <ellipse cx="50" cy="20" rx="16" ry="4" fill="${c2}"/>
      <rect x="38" y="40" width="24" height="18" rx="2" fill="#fff" opacity=".85"/>`,
    case: `
      <rect x="20" y="34" width="60" height="44" rx="4" fill="${c1}"/>
      <rect x="20" y="34" width="60" height="12" fill="${c2}"/>
      <rect x="30" y="52" width="40" height="16" rx="2" fill="#fff" opacity=".85"/>
      <g fill="${c2}">
        <rect x="28" y="16" width="9" height="18" rx="2"/>
        <rect x="41" y="12" width="9" height="22" rx="2"/>
        <rect x="54" y="16" width="9" height="18" rx="2"/>
      </g>`,
    wine: `
      <rect x="46" y="6" width="8" height="14" rx="2" fill="${c2}"/>
      <path d="M45 20 h10 l4 16 v52 a5 5 0 0 1 -5 5 h-8 a5 5 0 0 1 -5-5 V36 z" fill="${c2}"/>
      <rect x="40" y="48" width="20" height="26" rx="2" fill="#fff" opacity=".9"/>
      <circle cx="50" cy="57" r="5" fill="${c1}"/>
      <rect x="43" y="66" width="14" height="3" rx="1.5" fill="${c1}"/>`,
    gift: `
      <rect x="24" y="38" width="52" height="40" rx="4" fill="${c1}"/>
      <rect x="24" y="30" width="52" height="12" rx="3" fill="${c2}"/>
      <rect x="46" y="30" width="8" height="48" fill="#ffd76a"/>
      <path d="M50 30 c-4 -10 -18 -10 -16 -2 s12 4 16 2 c4 -10 18 -10 16 -2 s-12 4 -16 2z" fill="#ffd76a"/>`,
  };
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect width="100" height="100" fill="${bg}"/>
    ${shapes[kind] || shapes.bottle}
  </svg>`;
}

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
function productCard(p) {
  const priceCls = p.price == null ? "product__price product__price--contact" : "product__price";
  return el(`<article class="product">
    <div class="product__img">${
      p.img
        ? `<img src="${p.img}" alt="${p.name}" loading="lazy" />`
        : productArt(p.visual)
    }</div>
    <span class="product__cat">${p.cat}</span>
    <h3 class="product__name">${p.name}</h3>
    <span class="${priceCls}">${fmtPrice(p.price)}</span>
    <a class="product__btn" href="#danh-muc">Chi tiết</a>
  </article>`);
}

document.querySelectorAll(".carousel").forEach((box) => {
  const items = PRODUCTS[box.dataset.products] || [];
  const track = el('<div class="carousel__track"></div>');
  track.append(...items.map(productCard));

  const prev = el('<button class="carousel__btn carousel__btn--prev" aria-label="Trước">‹</button>');
  const next = el('<button class="carousel__btn carousel__btn--next" aria-label="Sau">›</button>');
  const page = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  prev.addEventListener("click", () => page(-1));
  next.addEventListener("click", () => page(1));

  box.append(prev, track, next);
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

/* ---------- Footer tags & year ---------- */
document.getElementById("footer-tags").append(
  ...KEYWORDS.map((k) => el(`<a href="#danh-muc">${k}</a>`))
);
document.getElementById("year").textContent = new Date().getFullYear();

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

/* ---------- Mobile nav ---------- */
(function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();
