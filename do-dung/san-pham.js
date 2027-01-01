// Danh sách đồ dùng học tập. Mỗi sản phẩm một dòng, sản phẩm đầu tiên hiện đầu tiên.
// ten: tên sản phẩm | loai: nhóm (bút, sổ, đèn...) | anh: tên file ảnh trong do-dung/img/ (nên là ảnh vuông)
// moTa: một câu nó giúp gì khi học | link: link TikTok Shop
// Thiếu ten, anh hoặc link thì sản phẩm không hiện.
// Mẫu: {ten:"", loai:"", anh:"ten-anh.webp", moTa:"", link:"https://..."},
window.SAN_PHAM=[
  {ten:"Bút gel bấm Deli EG08S, ngòi ST 0.5mm", loai:"Bút", anh:"but-gel-deli-eg08s.webp", moTa:"Ngòi nhỏ 0.5mm, mực khô nhanh, hợp để ghi chép từ vựng. Có combo 5, 10 và 20 cây.", link:"https://vt.tiktok.com/ZS9mHgBnCtRee-vaw7B/"},
].filter(p=>p.ten&&p.anh&&/^https:\/\//.test(p.link||''));
