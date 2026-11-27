// main.ts — entry program for the news-image-20261127 bounty.
// It copies the bundled newspaper image to the output directory
// the grader reads. No network, no randomness: the same bytes
// go out on every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The output directory comes from the grader through
// MAKEFUN_OUTPUT_DIR; locally it defaults to "out" so the
// program can be tried with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
// A plain file copy: the bytes written are exactly the bytes
// of the bundled image, so both grader runs agree.
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
