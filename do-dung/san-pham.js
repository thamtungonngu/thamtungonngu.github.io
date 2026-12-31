// Danh sách đồ dùng học tập. Mỗi sản phẩm một dòng, sản phẩm đầu tiên hiện đầu tiên.
// ten: tên sản phẩm | loai: nhóm (bút, sổ, đèn...) | anh: tên file ảnh trong do-dung/img/ (nên là ảnh vuông)
// moTa: một câu nó giúp gì khi học | link: link TikTok Shop
// Thiếu ten, anh hoặc link thì sản phẩm không hiện. Khi danh sách trống, trang chủ tự ẩn mục "Đồ dùng".
// Mẫu: {ten:"", loai:"", anh:"ten-anh.webp", moTa:"", link:"https://..."},
window.SAN_PHAM=[
].filter(p=>p.ten&&p.anh&&/^https:\/\//.test(p.link||''));
