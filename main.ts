import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that carries the whole cat: the 4 a.m. ritual, the stolen chair,
// and the houseplant crime, all in a single breath.
function catLine(): string {
  return "My orange tabby Miso wakes me at 4 a.m. by sitting on my face, steals my chair the second I stand, and knocked my fern off the shelf just to watch it fall — he pays no rent.";
}

const line = catLine();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
