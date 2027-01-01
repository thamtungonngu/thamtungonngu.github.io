// Danh sách đồ dùng học tập. Mỗi sản phẩm một dòng, sản phẩm đầu tiên hiện đầu tiên.
// ten: tên sản phẩm | loai: nhóm (bút, sổ, đèn...) | anh: tên file ảnh trong do-dung/img/ (nên là ảnh vuông)
// moTa: một câu nó giúp gì khi học | link: link TikTok Shop
// Thiếu ten, anh hoặc link thì sản phẩm không hiện.
// Mẫu: {ten:"", loai:"", anh:"ten-anh.webp", moTa:"", link:"https://..."},
window.SAN_PHAM=[
  // TẠM: chờ tên và ảnh thật của sản phẩm (đang dùng logo kênh)
  {ten:"Món đồ học tập số 1", loai:"", anh:"../../logo.svg", moTa:"Bấm “Mua hàng” để xem chi tiết trên TikTok Shop.", link:"https://vt.tiktok.com/ZS9mHgBnCtRee-vaw7B/"},
].filter(p=>p.ten&&p.anh&&/^https:\/\//.test(p.link||''));
