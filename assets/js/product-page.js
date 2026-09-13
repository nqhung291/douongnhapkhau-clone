/* Product detail page: renders the product identified by ?p=<slug>.
   Requires data.js + shared.js. */

/* ---------- Spec extraction ----------
   Catalog entries carry the supplier spec table in `specs`. Entries added by
   hand without one fall back to parsing the structured name
   ("Bia X 8% Bỉ – thùng 24 lon 500ml"). */
function productSpecs(p) {
  if (p.specs && p.specs.length) return [...p.specs, ["Danh mục", p.cat]];

  const specs = [];

  let country = null;
  if (p.cat === "Bia Bỉ" || /\bBỉ\b/.test(p.name)) country = "Bỉ";
  else if (p.cat === "Bia Đức" || /\bĐức\b/.test(p.name)) country = "Đức";
  else {
    const m = p.name.match(/[–-]\s*([^–-]+?)\s*$/);
    if (m && !/\d/.test(m[1])) country = m[1].trim();
  }
  if (country) specs.push(["Xuất xứ", country]);

  const abv = p.name.match(/(\d+(?:[.,]\d+)?)\s*%/);
  if (abv) specs.push(["Nồng độ cồn", abv[1].replace(".", ",") + "%"]);

  const pack = p.name.match(/thùng\s+(\d+)\s+(lon|chai)/i);
  const unit = p.name.match(/\b(chai|lon)\b/i);
  if (pack) specs.push(["Quy cách", `Thùng ${pack[1]} ${pack[2].toLowerCase()}`]);
  else if (unit) specs.push(["Quy cách", unit[1][0].toUpperCase() + unit[1].slice(1).toLowerCase()]);
  else if (/^hộp quà/i.test(p.name)) specs.push(["Quy cách", "Hộp quà"]);

  const vol = p.name.match(/(\d+)\s*ml/i);
  if (vol) specs.push(["Dung tích", vol[1] + " ml"]);

  specs.push(["Danh mục", p.cat]);
  return specs;
}

/* Short, spec-driven description (no marketing copy to maintain). */
function productDescription(p, specs) {
  const base = p.name.split(/[–-]\s*(?:chai|lon|thùng|hộp)/i)[0].trim();
  const get = (k) => (specs.find((s) => s[0] === k) || [])[1];
  const parts = [];
  if (p.desc) parts.push(/[.!?]$/.test(p.desc) ? p.desc : p.desc + ".");
  parts.push(`${base} là sản phẩm thuộc danh mục ${p.cat.toLowerCase()} do GIÓNG Food & Beverage phân phối.`);
  if (get("Xuất xứ")) parts.push(`Sản phẩm được nhập khẩu chính hãng từ ${get("Xuất xứ")}.`);
  if (get("Nồng độ cồn") && get("Dung tích")) {
    parts.push(`Nồng độ cồn ${get("Nồng độ cồn")}, quy cách ${(get("Quy cách") || "").toLowerCase()} ${get("Dung tích")}.`);
  }
  parts.push("Vui lòng liên hệ hotline để được tư vấn, báo giá và kiểm tra tình trạng hàng.");
  return parts.join(" ");
}

/* ---------- Render ---------- */
(function renderProductPage() {
  const box = document.getElementById("product-detail");
  const relatedSection = document.getElementById("related-section");

  const slug = new URLSearchParams(location.search).get("p");
  const hit = slug ? findProductBySlug(slug) : null;

  if (!hit) {
    box.append(
      el(`<div class="detail-empty">
        <h1>Không tìm thấy sản phẩm</h1>
        <p>Sản phẩm bạn tìm không tồn tại hoặc đã ngừng kinh doanh.</p>
        <a class="btn btn--red" href="index.html">‹ Về trang chủ</a>
      </div>`)
    );
    relatedSection.hidden = true;
    return;
  }

  const { product: p, group } = hit;
  document.title = `${p.name} – GIÓNG Food & Beverage`;

  const specs = productSpecs(p);
  const priceCls = p.price == null ? "detail__price detail__price--contact" : "detail__price";

  box.append(
    el(`<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Trang chủ</a> ›
      <a href="index.html#danh-muc">${p.cat}</a> ›
      <span>${p.name}</span>
    </nav>`),
    el(`<div class="detail">
      <div class="detail__img">${productImage(p)}</div>
      <div class="detail__info">
        <h1>${p.name}</h1>
        <p class="${priceCls}">${fmtPrice(p.price)}</p>
        <table class="detail__specs">
          ${specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}
        </table>
        <div class="detail__notice">
          Website chỉ có chức năng giới thiệu sản phẩm, không bán hàng online.
          Quý khách vui lòng gọi hotline hoặc đến trực tiếp cửa hàng.
        </div>
        <div class="detail__actions">
          <a class="btn btn--red" href="tel:0937094333">☎ 0937.094.333</a>
          <a class="btn btn--outline" href="tel:0966462110">☎ 0966.462.110</a>
        </div>
        <p class="detail__desc">${productDescription(p, specs)}</p>
      </div>
    </div>`)
  );

  /* Related: same category first, topped up from the rest of the catalog. */
  const pool = PRODUCTS[group].filter((x) => x !== p);
  const related = [
    ...pool.filter((x) => x.cat === p.cat),
    ...pool.filter((x) => x.cat !== p.cat),
  ].slice(0, 10);
  if (related.length) {
    buildCarousel(document.getElementById("related-carousel"), related);
  } else {
    relatedSection.hidden = true;
  }
})();
