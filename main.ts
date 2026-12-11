// The Alarm Clock Believed It — one-line excuse an alarm clock believed.
// Writes the entry line to entry.txt in OUTPUT_DIR (or /output), no trailing newline. (v1)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My alarm believed 'five more minutes' at 6:00, 6:05 and 6:10 — by 7:48 it was too embarrassed to ring again.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
