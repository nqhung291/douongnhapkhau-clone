/* Homepage rendering & interactions. Requires data.js + shared.js. */

/* ---------- Section icons ---------- */
const CAT_ICONS = {
  beer: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M5 4h11v3h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2v3H5V4zm11 5v7h2a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-2zM8 8h2v9H8zm4 0h2v9h-2z"/></svg>',
  wine: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M8 2h8l-1 8a4 4 0 0 1-3 3.87V19h3v2H9v-2h3v-5.13A4 4 0 0 1 9 10L8 2zm2.2 4h3.6l.25-2h-4.1l.25 2z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M20 7h-2.2A3 3 0 0 0 13 3.2 3.1 3.1 0 0 0 12 4a3.1 3.1 0 0 0-1-.8A3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3h8V7h2v4h8V8a1 1 0 0 0-1-1zM3 13v7a1 1 0 0 0 1 1h7v-8H3zm10 8h7a1 1 0 0 0 1-1v-7h-8v8z"/></svg>',
  spirit: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M10 2h4v5.35A5 5 0 0 1 17 12v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a5 5 0 0 1 3-4.65V2zm-1 12v4h6v-4H9z"/></svg>',
  juice: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M6 4h12l-1.5 16.5a2 2 0 0 1-2 1.5h-5a2 2 0 0 1-2-1.5L6 4zm2.2 4 .9 10h5.8l.9-10H8.2zM14 2l4-1v2l-4 1V2z"/></svg>',
};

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

/* ---------- Product grid, revealed a page at a time ---------- */
const PAGE_SIZE = 20;
const catalog = PRODUCTS.featured;
const grid = document.getElementById("product-grid");
const moreBtn = document.getElementById("load-more");
const counter = document.getElementById("product-count");
let shown = 0;

function showMore() {
  const next = catalog.slice(shown, shown + PAGE_SIZE);
  grid.append(...next.map(productCard));
  shown += next.length;
  counter.textContent = `${shown}/${catalog.length} sản phẩm`;
  if (shown >= catalog.length) moreBtn.hidden = true;
}

moreBtn.addEventListener("click", showMore);
showMore();

/* ---------- Knowledge articles ---------- */
document.getElementById("articles").append(
  ...ARTICLES.map((t) =>
    el(`<a class="article" href="#kien-thuc">
      <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>
      <span>${t}</span>
    </a>`)
  )
);
