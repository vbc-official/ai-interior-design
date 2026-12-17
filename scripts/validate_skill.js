#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-interior-design",
  "title": "AI Interior Design - Suggest interior layouts from room photos | Gợi ý bố trí nội thất từ ảnh chụp căn phòng",
  "description": "Suggest interior layouts from room photos. Gợi ý bố trí nội thất từ ảnh chụp căn phòng. Target: Homeowners / Chủ nhà.",
  "prompts": [
    "Chủ nhà gửi ảnh phòng trống, phòng thô hoặc phòng cũ muốn xem phương án \"lột xác\" theo phong cách mới",
    "Người dùng cần tư vấn phối màu tường-sàn-nội thất, sắp xếp lại đồ đạc cho thoáng hơn hoặc tối ưu căn hộ nhỏ (studio, 1-2PN)",
    "Người dùng cần ý tưởng render nội thất AI (ControlNet/Image-to-Image/Midjourney) mà vẫn giữ nguyên kết cấu cửa sổ, dầm trần, cột nhà hiện có"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
