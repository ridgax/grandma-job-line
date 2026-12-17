// Explain Your Job to Grandma in One Line
// One line, written to entry.txt in the output dir.
// Revised: invisible warehouse + leaking roof keeps the grandma analogy concrete.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm a cloud engineer: I rent invisible warehouses for companies' photos, and get paged when the invisible roof leaks.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("the text must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
