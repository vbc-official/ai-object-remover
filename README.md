# AI Object Remover

> **EN:** Plan clean inpainting masks and context-aware prompts to remove unwanted objects or text | **VI:** Xóa vật thể thừa, chữ dính trên ảnh và tái tạo vùng nền tự nhiên bằng inpainting
> **Target Users / Đối tượng:** Photographers, Sellers / Nhiếp ảnh, Người bán hàng | **Group:** Global Bilingual | **Categories:** `Design, E-commerce`

Plan clean inpainting masks and context-aware prompts to remove unwanted objects or text. Xóa vật thể thừa, chữ dính trên ảnh và tái tạo vùng nền tự nhiên bằng inpainting.

---

## When to Use / Khi nào sử dụng

- **EN:** Activate when a user wants to remove photobombers, power lines, price tags, watermarks, dust, or background clutter from photos.
- **EN:** Activate when an AI inpainting tool leaves blurry patches, ghost outlines, or mismatched textures after object removal.
- **VI:** Kích hoạt khi người dùng muốn xóa người lạ, dây điện, nhãn giá, chữ dính trên ảnh sản phẩm hoặc rác nền.
- **VI:** Kích hoạt khi kết quả xóa vật thể bằng AI bị lem viền, còn bóng ma hoặc bề mặt nền bị lặp, không tự nhiên.

## Workflow / Quy trình thực hiện

1. Mask Geometry & Feathering (Thiết kế vùng chọn & làm mềm biên)
2. Background Texture Continuity Prompting (Viết prompt tái tạo nền)
3. Multi-Pass Strategy for Complex Removals (Chiến lược xóa nhiều lớp)
4. Edge-Artifact & Lighting Inspection (Kiểm tra viền & độ chân thực)
5. Special Cases: Watermarks, Glass & Complex Occlusions (Trường hợp đặc biệt)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-object-remover/SKILL.md](./skills/ai-object-remover/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-object-remover/references/templates.md](./skills/ai-object-remover/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-object-remover.git
```

### Antigravity (Plugin)
Copy `ai-object-remover/` into your plugins directory / Chép thư mục `ai-object-remover/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-object-remover\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-object-remover/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-object-remover/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-object-remover/SKILL.md` and bilingual templates in `skills/ai-object-remover/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"EN: Activate when a user wants to remove photobombers, power lines, price tags, watermarks, dust, or background clutter from photos"*
- *"EN: Activate when an AI inpainting tool leaves blurry patches, ghost outlines, or mismatched textures after object removal"*
- *"VI: Kích hoạt khi người dùng muốn xóa người lạ, dây điện, nhãn giá, chữ dính trên ảnh sản phẩm hoặc rác nền"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
