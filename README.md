# AI Interior Design

> **Gợi ý bố trí nội thất từ ảnh chụp căn phòng.** - Dành cho **Chủ nhà** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Design, Lifestyle`

Gợi ý bố trí nội thất từ ảnh chụp căn phòng.

---

## Khi nào sử dụng (When to Use)

- Chủ nhà gửi ảnh phòng trống, phòng thô hoặc phòng cũ muốn xem phương án "lột xác" theo phong cách mới.
- Người dùng cần tư vấn phối màu tường-sàn-nội thất, sắp xếp lại đồ đạc cho thoáng hơn hoặc tối ưu căn hộ nhỏ (studio, 1-2PN).
- Người dùng cần ý tưởng render nội thất AI (ControlNet/Image-to-Image/Midjourney) mà vẫn giữ nguyên kết cấu cửa sổ, dầm trần, cột nhà hiện có.
- **Không dùng khi:** Người dùng cần bản vẽ kết cấu chịu lực, điện nước MEP thi công chi tiết (cần kiến trúc sư/kỹ sư chuyên môn ký duyệt).

## Quy trình thực hiện (Workflow)

1. Đọc hiện trạng & Luồng giao thông (Room Dimension & Traffic Flow)
2. Định vị phong cách phù hợp khí hậu & nhà ở Việt Nam
3. Lập Moodboard Màu sắc & Vật liệu
4. Bố trí nội thất & Phân tầng ngân sách
5. Xử lý lỗi thường gặp (Troubleshooting)

## Tài liệu bên trong

- [skills/ai-interior-design/SKILL.md](./skills/ai-interior-design/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-interior-design/references/templates.md](./skills/ai-interior-design/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-interior-design.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-interior-design/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-interior-design\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-interior-design/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-interior-design/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
