// One Line to Your Past Self Before That Trade
// Writes exactly one line to /output/entry.txt: the warning that would
// have stopped the trade — the trade's own costs kill it before the
// market does. Node 22, stdlib only, no network, no extra files.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You are about to pay $180 in gas to buy $50 of a coin that goes to zero by Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`line must be 1-280 non-blank chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
