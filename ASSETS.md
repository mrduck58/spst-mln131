# Danh sách ảnh — Hồ Sơ Mật (Tập I–VII)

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

## 4. Ảnh hồ sơ Tập II–VII — DÙNG GEMINI (ảnh ngang ~1000×560px)

Không có nhân vật mới ở các tập này — mọi hội thoại vẫn dùng 3 chân dung ở mục 2 (chunhiem/covan/lan). Đây chỉ là **1 ảnh minh họa mỗi hồ sơ**, cùng vai trò với `tu-san-bachthai`/`khu-cauden` ở Tập I — đặt trong `docs` dạng `photo`, thiếu thì tự hiện khung giữ chỗ như bình thường.

### TẬP II — CHÍNH QUYỀN (Chương 3–4)

**`cho-tieuthuong.jpg`** — Hồ sơ #004, chợ tiểu thương khu Cầu Đen
```
A crowded small-scale local market street in early 20th century Indochina, women selling cloth and vegetables from small stalls, wooden carts, muddy road, ordinary working-class atmosphere, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`bau-cu-caudean.jpg`** — Hồ sơ #005, ngày bầu cử đầu tiên
```
A crowd of common villagers and workers lining up to cast votes at a simple ballot table in early 20th century Indochina, wooden ballot box, modest polling station outdoors, hopeful expressions, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`uyban-lamthoi.jpg`** — Hồ sơ #006, phòng họp Ủy ban lâm thời
```
Interior of a modest provisional government office in early 20th century Indochina, a wooden desk covered with papers and documents, dim lamp light, an empty chair suggesting a hidden hand at work, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

### TẬP III — LIÊN MINH (Chương 5)

**`doanhnhan-lam.jpg`** — Hồ sơ #007, ông Lâm, doanh nhân mới
```
Portrait of a middle-aged Vietnamese businessman in a modest working shirt and rolled sleeves, standing proudly in front of his small mechanical workshop with gears and tools visible, confident but humble expression, [đuôi phong cách]
```

**`hoptacxa-nuilam.jpg`** — Hồ sơ #008, hợp tác xã chân núi Lam
```
A rural cooperative farming scene at the foot of a mountain in early 20th century Indochina, farmers and workers together in a rice field with simple tools, mountain range in the background, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`mittinh-lienminh.jpg`** — Hồ sơ #009, mít tinh khối liên minh
```
A public rally gathering of workers, farmers, and intellectuals together in early 20th century Indochina, banners with unity slogans, diverse crowd standing united, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

### TẬP IV — DÂN TỘC (Chương 6, phần Dân tộc)

**`cho-bienvien.jpg`** — Hồ sơ #010, phiên chợ miền biên viễn
```
A mountain border market scene in early 20th century Indochina, people of several different ethnic minority groups in distinct traditional clothing trading goods together, misty mountains in the background, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`thulinh-sontoc.jpg`** — Hồ sơ #011, thủ lĩnh Sơn tộc
```
Portrait of a dignified ethnic minority tribal leader from a mountainous region in early 20th century Indochina, wearing traditional woven garments and headwear, serious determined expression, [đuôi phong cách]
```

**`lophoc-songngu.jpg`** — Hồ sơ #012, lớp học song ngữ miền núi
```
A simple rural schoolroom in a mountain village in early 20th century Indochina, ethnic minority children learning together with a chalkboard showing two scripts, modest wooden classroom, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

### TẬP V — ĐỨC TIN (Chương 6, phần Tôn giáo)

**`chua-lang.jpg`** — Hồ sơ #013, ngôi chùa làng
```
An old modest village temple in early 20th century Indochina, worn wooden structure with incense smoke rising, a few villagers quietly praying, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`le-cungbai.jpg`** — Hồ sơ #014, lễ cúng bái tại nhà dân
```
A modest home ritual altar scene in early 20th century Indochina, incense and offerings on a small family altar, a villager kneeling in prayer, dim candlelight, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`mattrantongiao.jpg`** — Hồ sơ #015, họp Mặt trận đoàn kết tôn giáo
```
A community meeting hall scene in early 20th century Indochina, religious clergy members and ordinary citizens sitting together in discussion, unity banners on the wall, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

### TẬP VI — TỔ ẤM (Chương 7, phần Vị trí & Chức năng gia đình)

**`giadinh-caudean.jpg`** — Hồ sơ #016, gia đình nhỏ khu Cầu Đen
```
A modest working-class family of four standing in front of their simple wooden house in early 20th century Indochina, parents and two small children, warm but humble atmosphere, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`nhatre-tapthe.jpg`** — Hồ sơ #017, trại nuôi dạy trẻ tập thể
```
A stark institutional children's dormitory hall in early 20th century Indochina, rows of simple beds, children looking somber and distant, cold impersonal atmosphere, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`com-toi-giadinh.jpg`** — Hồ sơ #018, bữa cơm tối gia đình
```
A working-class family gathered around a simple dinner table in the evening in early 20th century Indochina, warm lamp light, parents and children eating together, intimate loving atmosphere, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

### TẬP VII — LỜI THỀ (Chương 7, phần Hôn nhân & Xây dựng gia đình VN)

**`co-gai-langdonghha.jpg`** — Hồ sơ #019, cô gái làng Đông Hạ
```
Portrait of a young Vietnamese village girl around sixteen years old in simple traditional clothing, worried and pensive expression, sitting near a window, [đuôi phong cách]
```

**`khutapthe-songdao.jpg`** — Hồ sơ #020, quy hoạch khu tập thể Sông Đào
```
An architectural blueprint scene of a modest worker housing block in early 20th century Indochina style, simple row houses along a river, drafting table with rolled blueprints, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

**`tuyentruyen-giadinh.jpg`** — Hồ sơ #021, tuyên truyền cộng đồng về gia đình
```
A community gathering scene in early 20th century Indochina, villagers listening to a public announcement about marriage and family law, informational posters on a wall, wide landscape orientation, [đuôi phong cách] [dòng tránh]
```

---

## Mẹo dùng Gemini
- Tạo trên **Google AI Studio** (aistudio.google.com) — miễn phí, chọn model có tạo ảnh (Gemini 2.5 Flash Image / "Nano Banana").
- Ảnh chân dung: thêm `vertical portrait orientation`. Ảnh cảnh: thêm `wide landscape orientation`.
- Lưu **JPG**, nén nhẹ (~200–400KB/ảnh) để web tải nhanh.
- Muốn nhân vật xuất hiện lại ở tập sau: giữ ảnh gốc, đưa lại cho Gemini + mô tả cảnh mới.
