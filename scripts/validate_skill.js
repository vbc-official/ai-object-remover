#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-object-remover",
  "title": "AI Object Remover - Plan clean inpainting masks and context-aware prompts to remove unwanted objects or text | Xóa vật thể thừa, chữ dính trên ảnh và tái tạo vùng nền tự nhiên bằng inpainting",
  "description": "Plan clean inpainting masks and context-aware prompts to remove unwanted objects or text. Xóa vật thể thừa, chữ dính trên ảnh và tái tạo vùng nền tự nhiên bằng inpainting. Target: Photographers, Sellers / Nhiếp ảnh, Người bán hàng.",
  "prompts": [
    "EN: Activate when a user wants to remove photobombers, power lines, price tags, watermarks, dust, or background clutter from photos",
    "EN: Activate when an AI inpainting tool leaves blurry patches, ghost outlines, or mismatched textures after object removal",
    "VI: Kích hoạt khi người dùng muốn xóa người lạ, dây điện, nhãn giá, chữ dính trên ảnh sản phẩm hoặc rác nền"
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

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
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
