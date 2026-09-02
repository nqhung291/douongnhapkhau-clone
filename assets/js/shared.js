/* Shared helpers used by index.html and product.html.
   Load order: data.js -> shared.js -> page script. */

/* ---------- Formatting / DOM ---------- */
const fmtPrice = (v) =>
  v == null ? "Liên hệ" : v.toLocaleString("vi-VN") + " ₫";

const el = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

/* ---------- Slugs & lookup ---------- */
/* Product slugs mirror the original site's URLs: image files are named
   after them, so derive the slug from the image path when available. */
function productSlug(p) {
  if (p.img) return p.img.split("/").pop().replace(/\.[^.]+$/, "");
  return p.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* Returns { product, group } so callers can build "same group" lists. */
function findProductBySlug(slug) {
  for (const [group, list] of Object.entries(PRODUCTS)) {
    const product = list.find((p) => productSlug(p) === slug);
    if (product) return { product, group };
  }
  return null;
}

/* ---------- Placeholder artwork (SVG) ----------
   Fallback for catalog entries without a real photo. */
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

function productImage(p) {
  return p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy" />`
    : productArt(p.visual);
}

/* ---------- Product card & carousel ---------- */
function productCard(p) {
  const url = `product.html?p=${encodeURIComponent(productSlug(p))}`;
  const priceCls = p.price == null ? "product__price product__price--contact" : "product__price";
  return el(`<article class="product">
    <a class="product__img" href="${url}">${productImage(p)}</a>
    <span class="product__cat">${p.cat}</span>
    <h3 class="product__name"><a href="${url}">${p.name}</a></h3>
    <span class="${priceCls}">${fmtPrice(p.price)}</span>
    <a class="product__btn" href="${url}">Chi tiết</a>
  </article>`);
}

function buildCarousel(box, items) {
  const track = el('<div class="carousel__track"></div>');
  track.append(...items.map(productCard));

  const prev = el('<button class="carousel__btn carousel__btn--prev" aria-label="Trước">‹</button>');
  const next = el('<button class="carousel__btn carousel__btn--next" aria-label="Sau">›</button>');
  const page = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  prev.addEventListener("click", () => page(-1));
  next.addEventListener("click", () => page(1));

  box.append(prev, track, next);
}

/* ---------- Footer tags & year (present on every page) ---------- */
(function initFooter() {
  const tags = document.getElementById("footer-tags");
  if (tags) tags.append(...KEYWORDS.map((k) => el(`<a href="index.html#danh-muc">${k}</a>`)));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---------- Mobile nav ---------- */
(function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;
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
