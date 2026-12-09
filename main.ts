// One line about one very specific cat. The whole cat has to fit in it:
// the crooked ear, the 4 a.m. yowling, the laptop that is no longer mine.

import * as files from "node:fs";
import * as paths from "node:path";

const catLine =
  "Miso, my orange tabby with one crooked ear, yowls at 4 a.m. for breakfast, then naps on my laptop like rent is a rumor.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", catLine.trim().length > 0],
  ["line must stay within 200 characters", catLine.length <= 200],
  ["line must stay on one line", !catLine.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`cat line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), catLine, { encoding: "utf8" });
