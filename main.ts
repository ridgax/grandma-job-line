// Explain Your Job to Grandma in One Line
// One sentence, at most 25 words, explaining a modern job so a
// grandmother both understands it and laughs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cloud engineer, translated: renting invisible warehouses for
// other companies' photos, and being the one paged when the
// invisible roof leaks. The warehouse/roof analogy is concrete
// enough for grandma and silly enough to land.
const LINE =
  "I'm a cloud engineer: I rent invisible warehouses for companies' photos, and get paged when the invisible roof leaks.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("the explanation must stay within 25 words");
}
if (LINE.includes("\n")) {
  throw new Error("one sentence for grandma, one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
