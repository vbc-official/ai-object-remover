# AI Object Remover - Templates & Examples

## 1. English Template: Removing Clutter & Cast Shadows from Lifestyle Photo

### Scenario
- **Goal:** Remove a distracting plastic water bottle and its shadow sitting next to a skincare serum on a marble bathroom counter.
- **Tool:** Photoshop Generative Fill / Flux Fill Inpaint

### Masking & Pass Plan
1. **Mask Area:** Paint over the entire plastic bottle **plus 15% outward padding** around the cap and edges.
2. **Shadow Inclusion:** Extend the same mask across the dark cast shadow on the marble counter and the faint glossy reflection beneath the bottle base.
3. **Feathering:** `4 px` soft edge (for 2000 px wide photo).

### Context-Aware Prompt (Positive Only)
```text
Clean white Carrara marble countertop with subtle soft grey veining, smooth glossy surface, soft diffused morning window light from the left, shallow depth of field matching surrounding background, natural camera grain
```

### Negative Prompt (For Flux / Stable Diffusion Inpaint)
```text
bottle, plastic, cap, label, shadow of bottle, blurry smudge, repetitive clone stamp, harsh seam, text, watermark
```

### QC Inspection Points (100% Zoom)
- Verify marble veins flow naturally across the mask boundary without abrupt cutoffs.
- Confirm no dark "ghost" halo remains where the bottle's shadow used to be.

---

## 2. Mẫu Tiếng Việt: Xóa chữ dính, nhãn giá & dây điện trên ảnh sản phẩm

### Tình huống
- **Mục tiêu:** Xóa dòng chữ quảng cáo dính ở góc dưới ảnh áo thun và xóa sợi dây điện chạy ngang tường phía sau người mẫu.
- **Công cụ:** IOPaint (Lama) cho dây điện + Generative Fill / Flux Inpaint cho vùng chữ đè lên nền phức tạp.

### Kế hoạch vẽ Mask (Chia 2 lượt xử lý)
1. **Lượt 1 - Xóa dây điện trên tường:**
   - Dùng cọ rộng hơn sợi dây `4-6 px`, vẽ dọc theo toàn bộ dây điện và phần bóng mờ của dây hắt lên tường.
   - Chạy mô hình `LaMa` (không cần prompt) hoặc `Generative Fill` để giữ nguyên kết cấu sơn tường.
2. **Lượt 2 - Xóa chữ dính ở góc ảnh (có một phần đè lên nền sàn gỗ):**
   - Khoanh vùng sát từng ký tự + chừa viền đệm `5 px`. Làm mềm biên (`Feather`) `3 px`.
   - Không viết `"xóa chữ"` trong prompt; chỉ mô tả bề mặt sàn gỗ bên dưới.

### Prompt tái tạo nền (Tiếng Việt / English Prompt cho AI)
- **Prompt tiếng Anh (khuyên dùng cho hầu hết công cụ AI):**
```text
Warm natural oak wood flooring planks with fine wood grain, soft ambient indoor lighting, subtle floor reflection, consistent camera noise and sharpness
```
- **Mô tả tiếng Việt (cho công cụ hỗ trợ tiếng Việt):**
```text
Mặt sàn gỗ sồi tự nhiên vân mịn, ánh sáng trong nhà dịu nhẹ đồng nhất, giữ nguyên độ nét và hạt nhiễu tự nhiên của ảnh gốc
```

### Kiểm tra sau khi xóa
- Phóng to `150%` tại vị trí từng chữ cái cũ để đảm bảo không còn bóng mờ viền chữ.
- Kiểm tra đường ghép giữa các thanh gỗ sàn có bị lệch trục phối cảnh hay không.

---

## 3. Quick Mask & Tool Selection Matrix (Bảng chọn công cụ & biên độ Mask)

| Removal Type | Recommended Tool | Mask Padding | Feathering |
| :--- | :--- | :--- | :--- |
| Power lines / dust | `LaMa` / `IOPaint` | `4 - 6 px` | `2 - 3 px` |
| Watermark / text on texture | `Generative Fill` / `Flux Fill` | `3 - 5 px` | `2 - 4 px` |
| Person + cast shadow | `Generative Fill` / `Flux Fill` | `10 - 20%` + full shadow | `6 - 12 px` |
| Reflection on glass/water | Multi-pass `Flux Fill` | `15%` around reflection | `6 - 10 px` |
