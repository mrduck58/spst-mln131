# 🗂️ Hồ Sơ Mật

> Sản phẩm học tập môn **Chủ nghĩa xã hội khoa học (MLN131)**
> _Đông Dương Quốc · Ban Phân Tích_

Game **điều tra & phân tích** theo phong cách *Papers, Please*: bạn vào vai một cán bộ phân tích trẻ giữa thời kỳ quá độ. Mỗi hồ sơ vụ việc đến bàn, bạn phải **đọc tài liệu, điều tra, và chẩn đoán bằng lý luận** — rồi gánh lấy hậu quả từ mỗi con dấu đóng xuống.

Khác với game trắc nghiệm: ở đây **lý luận là công cụ để suy luận**, không phải câu hỏi để học thuộc. Bạn không được hỏi "sứ mệnh giai cấp công nhân là gì" — bạn được đưa một tình huống rối ren và phải tự nhận diện giai cấp, xác định mâu thuẫn, chọn đường lối. Sai thì đất nước lãnh hậu quả (hiện qua tít báo, diễn biến).

## 🎮 Cách chơi

Mỗi hồ sơ là chuỗi **nhiều bước điều tra** — mỗi hồ sơ dùng cơ chế khác nhau để không màn nào giống màn nào:

- **Gạch chân bằng chứng** — bấm chọn đúng câu trong tài liệu làm căn cứ cho kết luận (Hồ sơ #001).
- **Truy tìm điểm ngụy tạo** — khoanh điều khoản cài bẫy / số liệu bịa đặt (Hồ sơ #002 & trùm).
- **Kéo-thả phân loại** — chạm thẻ nhân dân vào đúng ô giai cấp (Hồ sơ #003).
- **Phiếu phân tích** — chọn kết luận lý luận cho từng mục.
- **Đối chất trùm** — phản bác ≥ 2/3 luận điệu xuyên tạc của Ông Cố Vấn.

Sai không "trừ điểm khô khan" mà **hậu quả hiện ra qua tít báo và diễn biến**; có thể điều tra lại. Mỗi hồ sơ ghi một trang vào **Sổ tay lý luận**.

Mỗi hồ sơ hoàn thành ghi một trang vào **Sổ tay lý luận** để ôn tập.

## 📁 Nội dung Tập I — "Thức Tỉnh" (Chương 1–2)

| Hồ sơ | Chủ đề lý luận |
|---|---|
| #001 Náo động Xưởng dệt Rạng Đông | Giai cấp công nhân, mâu thuẫn cơ bản của CNTB, tự phát/tự giác |
| #002 Món quà của nhà tư sản Bạch Thái | Tính độc lập của phong trào công nhân |
| #003 Bản kê khai khu Cầu Đen | Cơ cấu xã hội - giai cấp, lực lượng nòng cốt |
| Trùm: Bản phúc trình của Ông Cố Vấn | Bác bỏ luận điệu xuyên tạc |

Nhân vật: **Đồng chí Chủ nhiệm** (dẫn dắt), **Ông Cố Vấn** (phản diện cài bẫy), **giao liên Lan** (đồng đội). Các tập II–VII (chính quyền, dân chủ, dân tộc, tôn giáo, gia đình) sẽ mở rộng dần.

## 🖼️ Ảnh — thực tế, kết hợp ảnh thật + ảnh AI

Đồ họa dùng thẩm mỹ **hồ sơ lưu trữ** (giấy cũ, con dấu, máy đánh chữ) dựng bằng CSS. Phần hình ảnh:
- **Ảnh lịch sử thật** (Mác, Ăng-ghen, Lênin, nhà máy TK XIX) — phạm vi công cộng.
- **Ảnh AI** (nhân vật & bối cảnh hư cấu của Đông Dương Quốc) — tạo bằng Gemini.

👉 Xem **[ASSETS.md](ASSETS.md)** để biết danh sách ảnh cần + prompt Gemini cụ thể cho từng ảnh.
**Thiếu ảnh nào game vẫn chạy** (hiện khung giữ chỗ có nhãn) — bổ sung dần vào `assets/img/`.

## 🚀 Chạy local

```bash
python serve.py 8322
# mở http://localhost:8322
```

## 🌐 Deploy GitHub Pages

Push lên GitHub → Settings → Pages → Source: `main`, thư mục `/ (root)`. Trang tĩnh, không cần build.

## 🛠️ Cấu trúc

```
├── index.html, css/style.css, serve.py, ASSETS.md
├── assets/img/            # ảnh thật + ảnh AI (theo tên trong ASSETS.md)
└── js/
    ├── main.js            # engine: điều hướng, dossier, phiếu phân tích, hậu quả, sổ tay
    ├── audio.js           # SFX + nhạc nền 8-bit (Web Audio API)
    ├── effects.js         # confetti, toast
    └── data/
        ├── cases.js       # nội dung Tập I: hồ sơ, phiếu, hậu quả, ghi chú lý luận
        ├── people.js      # nhân vật + slot ảnh
        └── questions.js   # ngân hàng 70 câu (dùng cho các tập sau)
```
