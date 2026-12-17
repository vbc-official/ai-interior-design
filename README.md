# AI Interior Design

> **EN:** Suggest interior layouts from room photos | **VI:** Gợi ý bố trí nội thất từ ảnh chụp căn phòng
> **Target Users / Đối tượng:** Homeowners / Chủ nhà | **Group:** Dễ lan truyền | **Categories:** `Design, Lifestyle`

Suggest interior layouts from room photos. Gợi ý bố trí nội thất từ ảnh chụp căn phòng.

---

## When to Use / Khi nào sử dụng

- Chủ nhà gửi ảnh phòng trống, phòng thô hoặc phòng cũ muốn xem phương án "lột xác" theo phong cách mới.
- Người dùng cần tư vấn phối màu tường-sàn-nội thất, sắp xếp lại đồ đạc cho thoáng hơn hoặc tối ưu căn hộ nhỏ (studio, 1-2PN).
- Người dùng cần ý tưởng render nội thất AI (ControlNet/Image-to-Image/Midjourney) mà vẫn giữ nguyên kết cấu cửa sổ, dầm trần, cột nhà hiện có.
- **Không dùng khi:** Người dùng cần bản vẽ kết cấu chịu lực, điện nước MEP thi công chi tiết (cần kiến trúc sư/kỹ sư chuyên môn ký duyệt).

## Workflow / Quy trình thực hiện

1. Đọc hiện trạng & Luồng giao thông (Room Dimension & Traffic Flow)
2. Định vị phong cách phù hợp khí hậu & nhà ở Việt Nam
3. Lập Moodboard Màu sắc & Vật liệu
4. Bố trí nội thất & Phân tầng ngân sách
5. Xử lý lỗi thường gặp (Troubleshooting)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-interior-design/SKILL.md](./skills/ai-interior-design/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-interior-design/references/templates.md](./skills/ai-interior-design/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-interior-design.git
```

### Antigravity (Plugin)
Copy `ai-interior-design/` into your plugins directory / Chép thư mục `ai-interior-design/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-interior-design\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-interior-design/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-interior-design/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-interior-design/SKILL.md` and bilingual templates in `skills/ai-interior-design/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Chủ nhà gửi ảnh phòng trống, phòng thô hoặc phòng cũ muốn xem phương án "lột xác" theo phong cách mới"*
- *"Người dùng cần tư vấn phối màu tường-sàn-nội thất, sắp xếp lại đồ đạc cho thoáng hơn hoặc tối ưu căn hộ nhỏ (studio, 1-2PN)"*
- *"Người dùng cần ý tưởng render nội thất AI (ControlNet/Image-to-Image/Midjourney) mà vẫn giữ nguyên kết cấu cửa sổ, dầm trần, cột nhà hiện có"*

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
