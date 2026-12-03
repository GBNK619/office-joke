// PhD in Drama: a one-line office joke for make.fun.
// Competition: u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
// Writes exactly one line to entry.txt inside MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const punchline =
  "Our office printer has a PhD in drama: it jams only when the deadline is five minutes away, then prints the test page as a farewell note.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(here, process.env.MAKEFUN_OUTPUT_DIR)
  : resolve(here, "out");

const size = [...punchline].length;
if (size < 1 || size > 200) {
  throw new Error(`joke must be 1 to 200 characters, got ${size}`);
}
if (punchline.trim().length === 0) {
  throw new Error("joke must not be blank");
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(resolve(targetDir, "entry.txt"), punchline, "utf8");
console.log(`wrote entry.txt (${size} chars): ${punchline}`);
