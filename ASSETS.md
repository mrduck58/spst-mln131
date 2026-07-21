# Danh sách ảnh — Hồ Sơ Mật (Tập I)

Đặt tất cả ảnh vào `assets/img/` với **đúng tên file** bên dưới, đuôi `.jpg`.
Thiếu ảnh nào thì game tự hiện khung giữ chỗ, không lỗi — cứ bổ sung dần.

**Đuôi phong cách — dán Y HỆT vào cuối MỌI prompt (chỉ đổi phần chủ thể ở đầu):**
> `sepia-toned archival photograph, 1920s French Indochina, socialist realism aesthetic, shot on aged 35mm film with heavy grain, soft diffused lighting, muted desaturated warm tones (brown, ochre, faded red), subtle vignette, dust and scratches, documentary photojournalism style`

**Dòng "tránh" (dán thêm cuối, hoặc bỏ vào ô negative nếu có):**
> `avoid: modern objects, bright saturated colors, cartoon, anime, 3D render, text, watermark, logo`

> **Ba mẹo quan trọng nhất:** (1) giữ đuôi phong cách giống nhau từng chữ ở mọi ảnh — đó là thứ làm chúng thành một bộ; (2) viết chủ thể TRƯỚC, phong cách SAU; (3) nhân vật lặp lại thì tạo một lần rồi đưa lại ảnh gốc cho Gemini + "cùng người này, cảnh khác" để giữ khuôn mặt.

---

## 1. Ảnh tư liệu

### CẦN CHO TẬP I — `cn-xuong-det` (Hồ sơ #001)
Công nhân/nhà máy dệt thế kỷ XIX. **Khuyên dùng Gemini** (cảnh chung, đồng tông với bộ ảnh AI):
```
Black-and-white documentary photograph of exhausted 19th-century textile mill workers gathered outside a factory gate, men and women in worn work clothes, brick factory building with smokestacks behind them, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```
> Hoặc dùng ảnh thật: Wikimedia Commons, tìm "19th century textile mill workers" / "cotton mill workers" (phạm vi công cộng).

### ĐỂ DÀNH — chưa dùng trong Tập I (bỏ qua lúc này)
| Tên file | Nội dung | Gợi ý (Wikimedia, ảnh thật) |
|---|---|---|
| `marx` | Chân dung C. Mác | "Karl Marx" |
| `engels` | Chân dung Ph. Ăng-ghen | "Friedrich Engels" |
| `lenin` | Chân dung V.I. Lênin | "Vladimir Lenin" |

> Ba nhân vật kinh điển dùng ảnh thật cho chính xác lịch sử; sẽ cần khi làm các tập sau. Đuôi file nào cũng được (game tự thử .jpg/.png/.jpeg/.webp).

---

## 2. Nhân vật của game — DÙNG GEMINI (ảnh dọc, chân dung ~600×740px)

**Quan trọng:** tạo nhân vật xong, lưu lại ảnh gốc. Khi cần cảnh khác của cùng nhân vật, đưa lại ảnh đó cho Gemini kèm câu "cùng người này, nhưng..." để giữ khuôn mặt nhất quán.

### `npc-chunhiem.jpg` — Đồng chí Chủ nhiệm
```
Portrait of a stern, experienced Vietnamese revolutionary cadre in his 50s, wearing a simple buttoned tunic, wise weathered face, greying hair, dignified and calm expression, [đuôi phong cách]
```

### `npc-covan.jpg` — Ông Cố Vấn (phản diện)
```
Portrait of a cunning opportunist bureaucrat, Vietnamese man in his 40s wearing a Western-style suit and round glasses, sly insincere smile, slightly sinister, shadowy lighting, [đuôi phong cách]
```

### `npc-lan.jpg` — Giao liên Lan
```
Portrait of a determined young Vietnamese woman in her 20s, revolutionary courier, wearing a simple ao ba ba shirt and a satchel, bright earnest eyes, hopeful expression, [đuôi phong cách]
```

---

## 3. Bối cảnh / vật chứng — DÙNG GEMINI (ảnh ngang ~1000×560px)

### `tu-san-bachthai.jpg` — Nhà tư sản Bạch Thái
```
Portrait of a wealthy early-20th-century Indochinese textile magnate, plump smug man in an expensive silk mandarin robe with gold rings, sitting in a lavish office, condescending smile, [đuôi phong cách]
```

### `khu-cauden.jpg` — Khu lao động Cầu Đen
```
A crowded poor working-class neighborhood in early 20th century Indochina, narrow muddy street, wooden shophouses, workers and street vendors, factory smokestacks in the background, [đuôi phong cách]
```

---

## Mẹo dùng Gemini
- Tạo trên **Google AI Studio** (aistudio.google.com) — miễn phí, chọn model có tạo ảnh (Gemini 2.5 Flash Image / "Nano Banana").
- Ảnh chân dung: thêm `vertical portrait orientation`. Ảnh cảnh: thêm `wide landscape orientation`.
- Lưu **JPG**, nén nhẹ (~200–400KB/ảnh) để web tải nhanh.
- Muốn nhân vật xuất hiện lại ở tập sau: giữ ảnh gốc, đưa lại cho Gemini + mô tả cảnh mới.
