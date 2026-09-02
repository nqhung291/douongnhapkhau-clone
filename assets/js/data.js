/**
 * Catalog data for the MEGA DUNK homepage.
 * Prices in VND. price: null means "Liên hệ".
 * visual: hints for the generated placeholder artwork
 *   kind  - bottle | can | case | wine | gift
 *   hue   - base hue for the label/liquid colour
 */
const CATEGORIES = [
  { name: "Bia nhập khẩu", icon: "beer", note: "Bỉ, Đức, Hà Lan, Tiệp…" },
  { name: "Rượu vang", icon: "wine", note: "Pháp, Ý, Chile, Mỹ, Úc…" },
  { name: "Hộp quà tết 2026", icon: "gift", note: "Quà biếu sang trọng" },
  { name: "Rượu mạnh", icon: "spirit", note: "Whisky, Cognac…" },
  { name: "Nước trái cây & đồ uống không cồn", icon: "juice", note: "Trà, nước ép nhập khẩu" },
  { name: "Phụ kiện", icon: "accessory", note: "Ly, khui, quà tặng kèm" },
];

const PROMOS = [
  { title: "LỄ HỘI BIA OKTOBERFEST 2024", desc: "Không khí lễ hội bia Đức giữa lòng Hà Nội cùng MEGA DUNK.", hue: 32 },
  { title: "NHÀ HÀNG MEGA DUNK BISTRO", desc: "Trải nghiệm ẩm thực Âu cùng hàng trăm loại bia và vang nhập khẩu.", hue: 210 },
  { title: "KHUYẾN MẠI BIA NHẬP KHẨU", desc: "Ưu đãi hấp dẫn mỗi tuần cho các dòng bia Bỉ, Đức nhập khẩu.", hue: 46 },
  { title: "KHUYẾN MẠI RƯỢU VANG – RƯỢU MẠNH", desc: "Giá tốt cho vang Pháp, Ý, Chile và các dòng rượu mạnh.", hue: 345 },
];

const PRODUCTS = {
  featured: [
    { name: "Bia Kasteel Brigand 9% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 28 } },
    { name: "Bia Cornet Oaked 8,5% Bỉ – chai 750ml", price: 230000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 40 } },
    { name: "Bia St. Pierre White 5,0% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 200 } },
    { name: "Bia St. Pierre Brown 6,5% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 20 } },
    { name: "Bia St. Pierre Blond 6,5% Bỉ – thùng 24 lon 500ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 45 } },
    { name: "Bia Palm 5,2% Bỉ – thùng 12 lon 500ml", price: 550000, cat: "Bia Bỉ", visual: { kind: "case", hue: 15 } },
    { name: "Bia Steenbrugge Wit Blanche 5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 195 } },
    { name: "Bia Steenbrugge Dubbel Brune 6.5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 24 } },
    { name: "Bia Steenbrugge Blond 6.5% – thùng 24 chai 330ml", price: 1350000, cat: "Bia Bỉ", visual: { kind: "case", hue: 48 } },
    { name: "Bia Cornet Oaked 8,5% Bỉ – chai 330ml", price: 95000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 40 } },
  ],
  biaBi: [
    { name: "Bia Palm 5,2% Bỉ – thùng 24 chai 330ml", price: 950000, cat: "Bia Bỉ", visual: { kind: "case", hue: 15 } },
    { name: "Bia St.Bernardus Wit 5,5% Bỉ – chai 330ml", price: 75000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 200 } },
    { name: "Bia St. Bernardus Tripel 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 46 } },
    { name: "Bia St. Bernardus Prior 8 – 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 24 } },
    { name: "Bia St. Bernardus ABT12 – 10.5% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 16 } },
    { name: "Bia Delirium Nocturnum 8.5% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 275 } },
    { name: "Bia Delirium Tremens 8,5% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 330 } },
    { name: "Bia Delirium Argentum 7% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 220 } },
    { name: "Bia Delirium Red 8% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 350 } },
    { name: "Bia Pauwel Kwak 8.4% Bỉ – chai 330ml", price: 130000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 30 } },
    { name: "Bia Kasteel Cuvee Du Chateau 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 12 } },
    { name: "Bia Kasteel Barista Chocolate Quad 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 25 } },
    { name: "Bia Kasteel Rouge 8% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 355 } },
    { name: "Bia Kasteel Tripel 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 44 } },
    { name: "Bia Kasteel Donker 11% Bỉ – chai 330ml", price: 125000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 18 } },
    { name: "Bia Duvel Tripel Hop 9,5% Bỉ – chai 330ml", price: 95000, cat: "Bia Bỉ", visual: { kind: "bottle", hue: 55 } },
  ],
  biaDuc: [
    { name: "Bia Paulaner Lemon Radler 2.5% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", visual: { kind: "case", hue: 58 } },
    { name: "Bia Kaiserdom Smoked 5,3% Đức – thùng 24 lon 440ml", price: 1150000, cat: "Bia Đức", visual: { kind: "case", hue: 22 } },
    { name: "Bia Kaiserdom IPA 5,1% Đức – thùng 24 lon 440ml", price: 990000, cat: "Bia Đức", visual: { kind: "case", hue: 90 } },
    { name: "Bia Krombacher Weizen 5.3% Đức – chai 500ml", price: 85000, cat: "Bia Đức", visual: { kind: "bottle", hue: 48 } },
    { name: "Bia Krombacher Dark 4,7% Đức – chai 500ml", price: 85000, cat: "Bia Đức", visual: { kind: "bottle", hue: 20 } },
    { name: "Bia Krombacher Weizen 5.3% Đức – thùng 24 lon 500ml", price: 1250000, cat: "Bia Đức", visual: { kind: "case", hue: 48 } },
    { name: "Bia Krombacher Pils 4,8% Đức – thùng 24 lon 500ml", price: 1250000, cat: "Bia Đức", visual: { kind: "case", hue: 100 } },
    { name: "Bia Schneider Weisse TAP 7 Mein Original 5.4% Đức – chai 500ml", price: 95000, cat: "Bia Đức", visual: { kind: "bottle", hue: 35 } },
    { name: "Bia Schneider Weisse TAP 6 Mein Aventinus 8.2% Đức – chai 500ml", price: 110000, cat: "Bia Đức", visual: { kind: "bottle", hue: 26 } },
    { name: "Bia Paulaner Münchner Heller 4.9% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", visual: { kind: "case", hue: 52 } },
    { name: "Bia Paulaner Weissbier 5,5% Đức – thùng 24 lon 500ml", price: 1450000, cat: "Bia Đức", visual: { kind: "case", hue: 44 } },
    { name: "Bia Ayinger Brauweisse 5,1% Đức – chai 500ml", price: 95000, cat: "Bia Đức", visual: { kind: "bottle", hue: 50 } },
    { name: "Bia Ayinger Urweisse 5,8% Đức – chai 500ml", price: 95000, cat: "Bia Đức", visual: { kind: "bottle", hue: 33 } },
    { name: "Bia Leikeim Pils 4.9% Đức – thùng 24 lon 500ml", price: null, cat: "Bia Đức", visual: { kind: "case", hue: 96 } },
    { name: "Bia Kaiserdom Kellerbier 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", visual: { kind: "case", hue: 38 } },
    { name: "Bia Kaiserdom Dark Lager 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", visual: { kind: "case", hue: 18 } },
    { name: "Bia Kaiserdom Hefe Weissbier 4,7% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", visual: { kind: "case", hue: 46 } },
    { name: "Bia Kaiserdom Pilsener 4,8% Đức – thùng 24 lon 500ml", price: 1050000, cat: "Bia Đức", visual: { kind: "case", hue: 104 } },
    { name: "Bia Paulaner Weissbier 5,5% Đức – thùng 20 chai 500ml", price: 1550000, cat: "Bia Đức", visual: { kind: "case", hue: 44 } },
  ],
  vang: [
    { name: "Vang Carmen Gran Reserva Syrah – Chile", price: 720000, cat: "Rượu vang", visual: { kind: "wine", hue: 345 } },
    { name: "Rượu vang Roseto Negroamaro – Ý", price: 550000, cat: "Rượu vang", visual: { kind: "wine", hue: 350 } },
    { name: "Vang trắng Carmen Gran Reserva Chardonnay – Chile", price: 720000, cat: "Rượu vang", visual: { kind: "wine", hue: 52 } },
    { name: "Vang Carmen Gran Reserva Cabernet Sauvignon – Chile", price: 720000, cat: "Rượu vang", visual: { kind: "wine", hue: 340 } },
    { name: "Vang Herxheim Riesling Halbtrocken – Đức", price: 450000, cat: "Rượu vang", visual: { kind: "wine", hue: 60 } },
    { name: "Vang trắng Weingut Gerold Spies Riesling – Đức", price: 650000, cat: "Rượu vang", visual: { kind: "wine", hue: 56 } },
    { name: "Vang Cherry Kirschwein – Đức", price: 680000, cat: "Rượu vang", visual: { kind: "wine", hue: 0 } },
    { name: "Hộp quà vang 10 Ocho Tierras Gran Reserva – Chile", price: 1450000, cat: "Hộp quà vang", visual: { kind: "gift", hue: 345 } },
    { name: "Hộp quà vang F Gold 24-Karat Limited – Ý", price: 1850000, cat: "Hộp quà vang", visual: { kind: "gift", hue: 46 } },
    { name: "Hộp quà vang cá chép Collefrisio In & Out – Ý", price: 1550000, cat: "Hộp quà vang", visual: { kind: "gift", hue: 10 } },
    { name: "Vang Vindoro Negroamaro – Ý", price: 990000, cat: "Rượu vang", visual: { kind: "wine", hue: 348 } },
    { name: "Hộp quà vang F Negroamaro San Marzano – Ý", price: 1190000, cat: "Hộp quà vang", visual: { kind: "gift", hue: 352 } },
  ],
};

const NEWS = [
  { title: "MEGA DUNK – Địa điểm tin cậy cho những người đam mê đồ uống nhập khẩu", date: "05/06/2024", hue: 210 },
  { title: "Lễ hội vang tươi Beaujolais Nouveau 2023", date: "18/11/2023", hue: 345 },
  { title: "Tưng bừng khai trương MEGA DUNK 33 Nguyễn Chánh", date: "02/10/2023", hue: 32 },
  { title: "MEGA DUNK phục vụ vang ngày Quốc khánh Mỹ", date: "05/07/2023", hue: 220 },
  { title: "MEGA DUNK cập nhật xu hướng rượu vang thế giới", date: "12/05/2023", hue: 290 },
  { title: "MEGA DUNK tổ chức lễ hội bia Oktoberfest", date: "28/09/2022", hue: 44 },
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
