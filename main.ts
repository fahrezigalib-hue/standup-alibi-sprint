// Standup Alibi Sprint — one line excusing a camera that stays off at the
// daily standup. Assembled from two halves and written to the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "My camera is off because my face is still in yesterday's sprint — ";
const LINE_B = "it refused to deploy to today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
