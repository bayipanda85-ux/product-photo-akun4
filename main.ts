// The Product Photo Prompt Formula entry.
// One reusable fill-in template plus one filled example, written to
// /output/entry.txt. Gate: UTF-8, 1-780 characters; brief: under 120 words.
// Every photographic decision is a labelled slot so a seller only swaps
// the product and the background colour.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEMPLATE =
  "TEMPLATE (swap only PRODUCT + background): Photorealistic studio e-commerce photo of " +
  "[PRODUCT: material, color, size], [ANGLE: centered three-quarter hero, eye-level], " +
  "[LENS: 85mm, f/8, sharp front-to-back, no distortion], [BACKGROUND: seamless matte ____, soft contact shadow], " +
  "[LIGHTING: large softbox 45° left, white bounce right, rim light behind], " +
  "[STYLE: clean premium, true color, crisp texture, no props/text/hands], square crop, product fills 80%.";

const EXAMPLE =
  "EXAMPLE: Studio photo of matte sage ceramic mug, 350ml, centered three-quarter hero, eye-level, " +
  "85mm f/8, seamless warm-white background, soft contact shadow, large softbox 45° left, " +
  "white bounce right, rim light behind, clean premium, true color, crisp glaze, " +
  "no props/text/hands, square crop, mug fills 80%.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const MAX_CHARS = 780;
const MAX_WORDS = 119;

function buildEntry(): string {
  return `${TEMPLATE}\n${EXAMPLE}`;
}

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    problems.push(`entry is ${entry.length} chars, outside 1-${MAX_CHARS}`);
  }
  const words = entry.trim().split(/\s+/).length;
  if (words > MAX_WORDS) problems.push(`entry is ${words} words, over ${MAX_WORDS}`);
  for (const slot of ["PRODUCT", "ANGLE", "LENS", "BACKGROUND", "LIGHTING", "STYLE", "EXAMPLE"]) {
    if (!entry.includes(slot)) problems.push(`missing slot ${slot}`);
  }
  return problems;
}

const entry = buildEntry();
const problems = validate(entry);
if (problems.length > 0) {
  console.error(`invalid entry: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf-8");
console.log(`wrote ${entry.length} chars, ${entry.trim().split(/\s+/).length} words to ${OUTPUT_PATH}`);
