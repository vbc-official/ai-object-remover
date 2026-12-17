---
name: ai-object-remover
description: "Plan clean inpainting masks and context-aware prompts to remove unwanted objects or text. / Xóa vật thể thừa, chữ dính trên ảnh và tái tạo vùng nền tự nhiên bằng inpainting."
metadata:
  title: "AI Object Remover"
  group: "Global Bilingual"
  target_users: "Photographers, Sellers / Nhiếp ảnh, Người bán hàng"
  menu_categories:
    - "Design"
    - "E-commerce"
  version: "1.0.0"
---

# AI Object Remover

**EN:** This skill guides precise mask planning, shadow and reflection cleanup, and context-aware inpainting prompts to remove unwanted objects, people, cables, or text overlays seamlessly.
**VI:** Kỹ năng này hướng dẫn vẽ vùng chọn (mask) chuẩn xác, xử lý bóng đổ và phản chiếu, đồng thời viết prompt tái tạo nền tự nhiên khi xóa vật thể thừa hoặc chữ trên ảnh.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **EN:** Activate when a user wants to remove photobombers, power lines, price tags, watermarks, dust, or background clutter from photos.
- **EN:** Activate when an AI inpainting tool leaves blurry patches, ghost outlines, or mismatched textures after object removal.
- **VI:** Kích hoạt khi người dùng muốn xóa người lạ, dây điện, nhãn giá, chữ dính trên ảnh sản phẩm hoặc rác nền.
- **VI:** Kích hoạt khi kết quả xóa vật thể bằng AI bị lem viền, còn bóng ma hoặc bề mặt nền bị lặp, không tự nhiên.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these details before writing the removal plan:

1. **Target to Remove (Đối tượng cần xóa):**
   - Object type (person, cable, sticker, text, blemish, reflection) and whether it overlaps the main subject.
   - *Smart Default:* Non-overlapping background clutter or surface text.
2. **Background Complexity (Độ phức tạp của nền):**
   - Solid/gradient studio backdrop, repeating pattern (tile, brick, fabric), or complex organic scene (foliage, water, street).
   - *Smart Default:* Mixed studio or indoor surface with directional lighting.
3. **Lighting, Shadows & Reflections (Ánh sáng, bóng đổ & phản chiếu):**
   - Cast shadows on floors/walls, specular reflections on glass/water/tabletops.
   - *Smart Default:* Include a soft cast shadow beneath or beside the object.
4. **Inpainting Tool (Công cụ inpainting):**
   - Photoshop Generative Fill, Flux Fill / ControlNet Inpaint, Lama Cleaner / IOPaint, or Canva/Snapseed Magic Eraser.
   - *Smart Default:* Provide universal mask rules plus prompt/parameter guidance for Generative Fill and Flux/SD Inpaint.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Step 1: Mask Geometry & Feathering (Thiết kế vùng chọn & làm mềm biên)
- Expand the mask **10-20% beyond the object's silhouette** (dilation) so edge anti-aliasing and color fringing are fully covered.
- Apply **feathering (4-12 px depending on resolution)** on smooth gradients (sky, studio backdrop) and tighter feathering (1-3 px) near sharp subject edges to avoid haloing.
- **Critical Rule:** Always include the object's **cast shadow and surface reflection** inside the same mask; otherwise, the AI will regenerate a replacement object to "explain" the remaining shadow.

### Step 2: Background Texture Continuity Prompting (Viết prompt tái tạo nền)
- Never describe what you want *removed* (e.g., avoid "no person", "remove wire") because diffusion models often attend to the forbidden noun.
- Describe **only what should exist behind the object** using matching material, perspective, and lighting cues.
- Example: Instead of `"remove water bottle"`, prompt `"clean matte oak tabletop with subtle wood grain, soft warm window light from left, shallow depth of field"`.

### Step 3: Multi-Pass Strategy for Complex Removals (Chiến lược xóa nhiều lớp)
- **Large or Overlapping Objects:** Split removal into 2-3 smaller passes rather than one giant mask. Clear background regions first, then reconstruct occluded edges of the main subject.
- **Text & Stickers on Surfaces:** Keep the mask tight to the lettering + 3 px padding; specify the exact underlying material (e.g., `"smooth brushed aluminum"`, `"white cotton fabric weave"`).
- **Lama / Non-Prompt Cleaners:** Use for pure texture/clutter removal on repetitive backgrounds (brick, grass, skin); switch to Generative Fill or Flux Fill when structural reconstruction (furniture legs, clothing folds) is required.

### Step 4: Edge-Artifact & Lighting Inspection (Kiểm tra viền & độ chân thực)
- Zoom to 100-200% along the mask boundary to check for:
  - **Ghost outlines** (mask was too tight),
  - **Texture smearing** (feather was too wide or denoise too low),
  - **Noise/grain mismatch** (inpainted patch looks too smooth compared to surrounding sensor grain),
  - **Perspective breaks** (warped floor tiles, crooked horizon lines).
- If noise mismatches, add subtle matching grain over the patched area or run a 0.15-denoise blend pass.

### Special Cases: Watermarks, Glass & Complex Occlusions (Trường hợp đặc biệt)
- **Semi-Transparent Watermarks:** Never mask the entire image at once; paint tightly over watermark strokes (`2-3 px` padding) and process in small regional chunks to preserve underlying product detail.
- **Objects Behind Glass or Reflections:** Separate the foreground reflection pass from the background object pass; match specular highlight angles across the pane.
- **Subject Reconstruction (e.g., removing a bag strap over a shirt):** State the exact garment material, color, and seam continuity (`"smooth cream ribbed cotton fabric with natural vertical knit lines"`).
- **Large Crowd Removal:** Remove background people in 2-3 clustered zones from back to front so the model anchors perspective from distant architecture before reconstructing foreground ground planes.
- **Non-Destructive Layering:** Keep the original photo on a locked base layer and output the inpainted patch on a separate layer so edges can be refined with a soft `10%` flow eraser.
- **Color & Exposure Drift:** On large sky or wall removals, check that the patched area does not shift warmer or brighter than adjacent pixels; balance with a subtle `Curves` clipped to the patch layer.
- **Batch E-Commerce Cleanup:** When removing dust, stands, or strings across 10+ SKU shots, document the exact brush padding and feathering px for repeatable results.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present a clear, actionable removal blueprint:
1. **Masking Plan (Kế hoạch vẽ Mask):** Exact boundaries, dilation/feathering px, and shadow/reflection inclusion notes.
2. **Context-Aware Prompt (Prompt tái tạo nền):** Positive-only background description + negative prompt (if using SD/Flux).
3. **Pass Sequence & Settings (Thứ tự xử lý & thông số):** Single-pass vs multi-pass order, recommended tool, and denoise/guidance values.
4. **QC Inspection Points (Điểm kiểm tra lỗi):** Specific seam, grain, and perspective checks at 100% zoom.

### Troubleshooting Common Inpaint Artifacts (Khắc phục lỗi thường gặp)
- **Replacement Object Appears (AI tự vẽ vật thể mới vào chỗ vừa xóa):** The cast shadow was left outside the mask, or the prompt accidentally mentioned the removed object's name. Expand the mask over the shadow and use purely background-descriptive text.
- **Smooth/Blurry Patch (Vùng vá bị mờ bệt hơn xung quanh):** Feathering was too wide or `denoise` was too low (`<0.65`). Use `4-6 px` feathering, set `denoise: 0.85-1.0` for full removal, and add matching camera grain afterward.
- **Repeated Pattern Cloning (Lặp vân gạch/cỏ giả tạo):** Switch from simple LaMa fill to Flux Fill / Generative Fill with explicit lighting and perspective cues.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Confirm all items before delivering the final output:
- [ ] Mask explicitly includes the object's cast shadow and any surface reflection.
- [ ] Prompt describes only the desired background/surface (zero negative-noun phrasing like "remove X" in positive prompt).
- [ ] Feathering and mask expansion match the image resolution and edge sharpness.
- [ ] Complex or overlapping removals are broken into logical sequential passes.
- [ ] Ready-to-use EN and VI prompt/mask templates are aligned with [references/templates.md](./references/templates.md).
- [ ] 100% zoom inspection criteria (seam blending, grain match, perspective lines) are included.
