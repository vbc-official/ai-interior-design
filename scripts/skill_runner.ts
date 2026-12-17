import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
