// One Instant Noodle Pack, One Genius Upgrade: commit to one upgrade.
// Toasted sesame paste loosened with hot noodle water is practical,
// turns thin broth nutty and glossy, clinging to every single strand.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Whisk toasted sesame paste with hot noodle water and stir it " +
  "through: the broth turns nutty, glossy, and clinging, like a " +
  "ramen-shop tantanmen in every single strand.";

const length = [...sentence].length;
if (length < 1 || length > 180) {
  throw new Error(`gate: entry.txt must be 1-180 characters, got ${length}`);
}
if (sentence.split(". ").length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be one sentence");
}
for (const required of ["sesame paste", "nutty", "glossy", "tantanmen", "single strand"]) {
  if (!sentence.includes(required)) {
    throw new Error(`sentence must keep its upgrade detail: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one sentence`);
