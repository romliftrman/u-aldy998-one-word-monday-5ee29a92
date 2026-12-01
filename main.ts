// One Word Monday — the entry writes a single word to /output/entry.txt.
// The word is "Groundhog": Monday is the day that repeats itself — same
// alarm, same commute, same week on loop. It is the Groundhog Day of
// weekdays, a feeling every reader recognises at once.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Groundhog";

// The gate refuses anything that is not one word of 1 to 16 characters,
// so check the word here and fail loudly instead of writing a bad entry.
if (!WORD || WORD.length > 16 || /\s/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
