import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "I resign. I'm scheduled for 2:30 a.m., which twice a year doesn't exist, and I still get paged for missing it.";

const charCount = Array.from(text).length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry.txt must be 1 to 140 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
