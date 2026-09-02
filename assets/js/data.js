/**
 * Catalog data for the MEGA DUNK homepage.
 * Prices in VND. price: null means "Liên hệ".
 * visual: hints for the generated placeholder artwork
 *   kind  - bottle | can | case | wine | gift
 *   hue   - base hue for the label/liquid colour
 */
const CATEGORIES = [
  { name: "Bia nhập khẩu", icon: "beer", img: "assets/images/sections/cat-bia-nhap-khau.jpg", note: "Bỉ, Đức, Hà Lan, Tiệp…" },
  { name: "Rượu vang", icon: "wine", img: "assets/images/sections/cat-ruou-vang.jpg", note: "Pháp, Ý, Chile, Mỹ, Úc…" },
  { name: "Hộp quà tết 2026", icon: "gift", img: "assets/images/sections/cat-hop-qua-tet.jpg", note: "Quà biếu sang trọng" },
  { name: "Rượu mạnh", icon: "spirit", img: "assets/images/sections/cat-ruou-manh.jpeg", note: "Whisky, Cognac…" },
  { name: "Nước trái cây & đồ uống không cồn", icon: "juice", img: "assets/images/sections/cat-nuoc-trai-cay.jpg", note: "Trà, nước ép nhập khẩu" },
  { name: "Phụ kiện", icon: "accessory", img: "assets/images/sections/cat-phu-kien.jpeg", note: "Ly, khui, quà tặng kèm" },
];

const PROMOS = [
  { title: "LỄ HỘI BIA OKTOBERFEST 2024", desc: "Không khí lễ hội bia Đức giữa lòng Hà Nội cùng MEGA DUNK.", img: "assets/images/sections/promo-oktoberfest.jpg", hue: 32 },
  { title: "NHÀ HÀNG MEGA DUNK BISTRO", desc: "Trải nghiệm ẩm thực Âu cùng hàng trăm loại bia và vang nhập khẩu.", img: "assets/images/sections/promo-bistro.jpg", hue: 210 },
  { title: "KHUYẾN MẠI BIA NHẬP KHẨU", desc: "Ưu đãi hấp dẫn mỗi tuần cho các dòng bia Bỉ, Đức nhập khẩu.", img: "assets/images/sections/promo-khuyen-mai-bia.jpg", hue: 46 },
  { title: "KHUYẾN MẠI RƯỢU VANG – RƯỢU MẠNH", desc: "Giá tốt cho vang Pháp, Ý, Chile và các dòng rượu mạnh.", img: "assets/images/sections/promo-khuyen-mai-vang.jpeg", hue: 345 },
];

const PRODUCTS = {
  featured: [
    { name: "Bia Kasteel Brigand 9% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-brigand-9-bi-chai-330ml.jpg", visual: { kind: "bottle", hue: 28 } },
    { name: "Bia Cornet Oaked 8,5% Bỉ – chai 750ml", price: 230000, cat: "Bia Bỉ", img: "assets/images/products/bia-cornet-oaked-85-bi-chai-750ml.jpg", visual: { kind: "bottle", hue: 40 } },
    { name: "Bia St. Pierre White 5,0% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-pierre-white-50-bi-24-lon-500ml.jpeg", visual: { kind: "case", hue: 200 } },
    { name: "Bia St. Pierre Brown 6,5% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-pierre-brune-65-bi-24-lon-500ml.jpeg", visual: { kind: "case", hue: 20 } },
    { name: "Bia St. Pierre Blond 6,5% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-pierre-blond-65-bi-24-lon-500ml.jpeg", visual: { kind: "case", hue: 45 } },
    { name: "Bia Palm 5,2% Bỉ – thùng 12 lon 500ml", price: 550000, cat: "Bia Bỉ", img: "assets/images/products/bia-palm-52-bi-thung-12-lon-500ml.jpeg", visual: { kind: "case", hue: 15 } },
    { name: "Bia Steenbrugge Wit Blanche 5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-steenbrugge-wit-blanche-4-8-thung-24-chai-330ml.jpg", visual: { kind: "case", hue: 195 } },
    { name: "Bia Steenbrugge Dubbel Brune 6.5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-steenbrugge-dubbel-brune-6-5-thung-24-chai-330ml.jpg", visual: { kind: "case", hue: 24 } },
    { name: "Bia Steenbrugge Blond 6.5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", img: "assets/images/products/bia-steenbrugge-blond-6-5-thung-24-chai-330ml.jpg", visual: { kind: "case", hue: 48 } },
    { name: "Bia Cornet Oaked 8,5% Bỉ – chai 330ml", price: 95000, cat: "Bia Bỉ", img: "assets/images/products/bia-cornet-oaked-85-bi-chai-330ml.png", visual: { kind: "bottle", hue: 40 } },
  ],
  biaBi: [
    { name: "Bia Palm 5,2% Bỉ – thùng 24 chai 330ml", price: 950000, cat: "Bia Bỉ", img: "assets/images/products/bia-palm-52-bi-24-chai-330ml.jpg", visual: { kind: "case", hue: 15 } },
    { name: "Bia St.Bernardus Wit 5,5% Bỉ – chai 330ml", price: 75000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-bernadus-wit-55-bi-chai-330ml.jpg", visual: { kind: "bottle", hue: 200 } },
    { name: "Bia St. Bernardus Tripel 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-bernadus-tripel-8-bi-chai-330ml.jpg", visual: { kind: "bottle", hue: 46 } },
    { name: "Bia St. Bernardus Prior 8 – 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-bernadus-prior-8-8-bi-chai-330ml.webp", visual: { kind: "bottle", hue: 24 } },
    { name: "Bia St. Bernardus ABT12 – 10.5% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-st-bernardus.jpg", visual: { kind: "bottle", hue: 16 } },
    { name: "Bia Delirium Nocturnum 8.5% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", img: "assets/images/products/bia-delirium-nocturnum.jpg", visual: { kind: "bottle", hue: 275 } },
    { name: "Bia Delirium Tremens 8,5% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", img: "assets/images/products/bia-delirium-argentum.jpg", visual: { kind: "bottle", hue: 330 } },
    { name: "Bia Delirium Argentum 7% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", img: "assets/images/products/bia-delirium-argentum-7-bi-chai-330-ml.png", visual: { kind: "bottle", hue: 220 } },
    { name: "Bia Delirium Red 8% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", img: "assets/images/products/bia-delirium-red.jpg", visual: { kind: "bottle", hue: 350 } },
    { name: "Bia Pauwel Kwak 8.4% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", img: "assets/images/products/bia-pauwel-kwak-330ml.jpg", visual: { kind: "bottle", hue: 30 } },
    { name: "Bia Kasteel Cuvee Du Chateau 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-cuvee-du-chateau.jpg", visual: { kind: "bottle", hue: 12 } },
    { name: "Bia Kasteel Barista Chocolate Quad 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-barista-chocolate.jpeg", visual: { kind: "bottle", hue: 25 } },
    { name: "Bia Kasteel Rouge 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-rouge.jpg", visual: { kind: "bottle", hue: 355 } },
    { name: "Bia Kasteel Tripel 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-triple.jpg", visual: { kind: "bottle", hue: 44 } },
    { name: "Bia Kasteel Donker 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", img: "assets/images/products/bia-kasteel-donker.png", visual: { kind: "bottle", hue: 18 } },
    { name: "Bia Duvel Tripel Hop 9,5% Bỉ – chai 330ml", price: 95000, cat: "Bia Bỉ", img: "assets/images/products/bia-duvel-tripel-hop.png", visual: { kind: "bottle", hue: 55 } },
  ],
  biaDuc: [
    { name: "Bia Paulaner Lemon Radler 2.5% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", img: "assets/images/products/bia-paulaner-lemon-randler-2-5-duc-thung-24-lon-500-ml.png", visual: { kind: "case", hue: 58 } },
    { name: "Bia Kaiserdom Smoked 5,3% Đức – thùng 24 lon 440ml", price: 1150000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-smoked-53-duc-thung-24-lon-440-ml.jpg", visual: { kind: "case", hue: 22 } },
    { name: "Bia Kaiserdom IPA 5,1% Đức – thùng 24 lon 440ml", price: 990000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-ipa-51-duc-thung-24-lon-440-ml.jpeg", visual: { kind: "case", hue: 90 } },
    { name: "Bia Krombacher Weizen 5.3% Đức – chai 500ml", price: 85000, cat: "Bia Đức", img: "assets/images/products/bia-krombacher-weizen-5-3-duc-thung-12-chai-500ml.jpeg", visual: { kind: "bottle", hue: 48 } },
    { name: "Bia Krombacher Dark 4,7% Đức – chai 500ml", price: 85000, cat: "Bia Đức", img: "assets/images/products/bia-krombacher-dark-4-7-duc-thung-12-chai-500ml.jpg", visual: { kind: "bottle", hue: 20 } },
    { name: "Bia Krombacher Weizen 5.3% Đức – thùng 24 lon 500ml", price: 1250000, cat: "Bia Đức", img: "assets/images/products/bia-krombacher-weizen-5-3-duc-thung-24-lon-500ml.jpg", visual: { kind: "case", hue: 48 } },
    { name: "Bia Krombacher Pils 4,8% Đức – thùng 24 lon 500ml", price: 1250000, cat: "Bia Đức", img: "assets/images/products/bia-krombacher-pils-48-duc-24-lon-500ml.jpg", visual: { kind: "case", hue: 100 } },
    { name: "Bia Schneider Weisse TAP 7 Mein Original 5.4% Đức – chai 500ml", price: 95000, cat: "Bia Đức", img: "assets/images/products/bia-schneider-weisse-tap-7-mein-original-5-4-thung-20-chai-500ml.jpg", visual: { kind: "bottle", hue: 35 } },
    { name: "Bia Schneider Weisse TAP 6 Mein Aventinus 8.2% Đức – chai 500ml", price: 110000, cat: "Bia Đức", img: "assets/images/products/bia-schneider-weisse-tap-6-mein-aventinus-8-2.jpg", visual: { kind: "bottle", hue: 26 } },
    { name: "Bia Paulaner Münchner Heller 4.9% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", img: "assets/images/products/bia-paulaner-munchner-heller-4-9-duc-24-lon-500-ml-2.jpg", visual: { kind: "case", hue: 52 } },
    { name: "Bia Paulaner Weissbier 5,5% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", img: "assets/images/products/bia-paulaner-weissbier-55-duc-24-lon-500-ml.jpg", visual: { kind: "case", hue: 44 } },
    { name: "Bia Ayinger Brauweisse 5,1% Đức – chai 500ml", price: 95000, cat: "Bia Đức", img: "assets/images/products/bia-ayinger-brauweisse-51-duc-thung-20-chai-500ml.jpg", visual: { kind: "bottle", hue: 50 } },
    { name: "Bia Ayinger Urweisse 5,8% Đức – chai 500ml", price: 95000, cat: "Bia Đức", img: "assets/images/products/bia-ayinger-urweisse-58-duc-thung-20-chai-500ml.png", visual: { kind: "bottle", hue: 33 } },
    { name: "Bia Leikeim Pils 4.9% Đức – thùng 24 lon 500ml", price: null, cat: "Bia Đức", img: "assets/images/products/bia-leikeim-pils-4-9-duc-24-lon-500ml.png", visual: { kind: "case", hue: 96 } },
    { name: "Bia Kaiserdom Kellerbier 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-kellerbier-lon-500.jpg", visual: { kind: "case", hue: 38 } },
    { name: "Bia Kaiserdom Dark Lager 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-dark-lager-lon-500.jpg", visual: { kind: "case", hue: 18 } },
    { name: "Bia Kaiserdom Hefe Weissbier 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-hefeweisser-lon-500.jpg", visual: { kind: "case", hue: 46 } },
    { name: "Bia Kaiserdom Pilsener 4,8% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", img: "assets/images/products/bia-kaiserdom-pilsener-lon-500.jpg", visual: { kind: "case", hue: 104 } },
    { name: "Bia Paulaner Weissbier 5,5% Đức – thùng 20 chai 500ml", price: 1550000, cat: "Bia Đức", img: "assets/images/products/bia-paulaner-naturtrub.jpg", visual: { kind: "case", hue: 44 } },
  ],
  vang: [
    { name: "Vang Carmen Gran Reserva Syrah – Chile", price: 720000, cat: "Rượu vang", img: "assets/images/products/vang-carmen-gran-reserva-syrah-chile.jpg", visual: { kind: "wine", hue: 345 } },
    { name: "Rượu vang Roseto Negroamaro – Ý", price: 550000, cat: "Rượu vang", img: "assets/images/products/ruou-vang-roseto-negroamaro.jpg", visual: { kind: "wine", hue: 350 } },
    { name: "Vang trắng Carmen Gran Reserva Chardonnay – Chile", price: 720000, cat: "Rượu vang", img: "assets/images/products/vang-trang-carmen-gran-reserva-chardonnay-chile.webp", visual: { kind: "wine", hue: 52 } },
    { name: "Vang Carmen Gran Reserva Cabernet Sauvignon – Chile", price: 720000, cat: "Rượu vang", img: "assets/images/products/vang-carmen-gran-reserva-cabernet-sauvignon-chile.jpg", visual: { kind: "wine", hue: 340 } },
    { name: "Vang Herxheim Riesling Halbtrocken – Đức", price: 450000, cat: "Rượu vang", img: "assets/images/products/vang-herxheim-riesling-halbtrocken-duc.jpg", visual: { kind: "wine", hue: 60 } },
    { name: "Vang trắng Weingut Gerold Spies Riesling – Đức", price: 650000, cat: "Rượu vang", img: "assets/images/products/vang-trang-weingut-gerold-spies-riesling-duc.jpg", visual: { kind: "wine", hue: 56 } },
    { name: "Vang Cherry Kirschwein – Đức", price: 680000, cat: "Rượu vang", img: "assets/images/products/vang-cherry-kirschwein.jpg", visual: { kind: "wine", hue: 0 } },
    { name: "Hộp quà vang 10 Ocho Tierras Gran Reserva – Chile", price: 1450000, cat: "Hộp quà vang", img: "assets/images/products/vang-10-ocho-tierras-gran-reserva.png", visual: { kind: "gift", hue: 345 } },
    { name: "Hộp quà vang F Gold 24-Karat Limited – Ý", price: 1850000, cat: "Hộp quà vang", img: "assets/images/products/vang-f-gold-limited-15.png", visual: { kind: "gift", hue: 46 } },
    { name: "Hộp quà vang cá chép Collefrisio In & Out – Ý", price: 1550000, cat: "Hộp quà vang", img: "assets/images/products/vang-con-ca-chep-collefrisio-in-out.png", visual: { kind: "gift", hue: 10 } },
    { name: "Vang Vindoro Negroamaro – Ý", price: 990000, cat: "Rượu vang", img: "assets/images/products/vang-vindoro-negroamaro-san-marzano.jpg", visual: { kind: "wine", hue: 348 } },
    { name: "Hộp quà vang F Negroamaro San Marzano – Ý", price: 1190000, cat: "Hộp quà vang", img: "assets/images/products/vang-f-negroamaro.jpg", visual: { kind: "gift", hue: 352 } },
  ],
};

const NEWS = [
  { title: "MEGA DUNK – Địa điểm tin cậy cho những người đam mê đồ uống nhập khẩu", date: "05/06/2024", img: "assets/images/sections/news-dia-diem-tin-cay.jpg", hue: 210 },
  { title: "Lễ hội vang tươi Beaujolais Nouveau 2023", date: "18/11/2023", img: "assets/images/sections/news-beaujolais-2023.jpg", hue: 345 },
  { title: "Tưng bừng khai trương MEGA DUNK 33 Nguyễn Chánh", date: "02/10/2023", img: "assets/images/sections/news-khai-truong-nguyen-chanh.jpg", hue: 32 },
  { title: "MEGA DUNK phục vụ vang ngày Quốc khánh Mỹ", date: "05/07/2023", img: "assets/images/sections/news-quoc-khanh-my.jpg", hue: 220 },
  { title: "MEGA DUNK cập nhật xu hướng rượu vang thế giới", date: "12/05/2023", img: "assets/images/sections/news-xu-huong-vang.jpg", hue: 290 },
  { title: "MEGA DUNK tổ chức lễ hội bia Oktoberfest", date: "28/09/2022", img: "assets/images/sections/news-oktoberfest.jpg", hue: 44 },
];

const ARTICLES = [
  "Quy trình nấu bia",
  "Tìm hiểu sâu hơn về Malt bia",
  "Khám phá về men bia",
  "Những kiến thức về hoa bia",
  "Top 10 loại bia liên doanh ngon nhất tại MEGA DUNK",
  "Bia thủ công là gì – Những loại bia thủ công nhất định bạn phải thử ở Hà Nội",
  "Top 10 loại bia nhập khẩu nhất định phải thử khi đến Nhà hàng MEGA DUNK Bistro",
  "Top 10 loại bia nhập khẩu cho tiệc mừng Giáng Sinh",
  "Top 10 bia nhập khẩu dành cho phái nữ tại MEGA DUNK",
  "Top 5 loại bia IPA nhập khẩu ngon nhất tại MEGA DUNK",
  "Top 10 loại bia Đức cho mùa lễ hội Oktoberfest Hà Nội",
  "Top 10 loại bia nhập khẩu làm quà tặng tết cuối năm",
];

const KEYWORDS = [
  "Chimay đỏ", "Chimay xanh", "Hộp quà Chimay", "Bia lúa mỳ", "Bia thầy tu",
  "Bia trắng", "Bia vị hoa quả", "Bia cao cấp", "Bia đen", "Khuyến mãi",
];
