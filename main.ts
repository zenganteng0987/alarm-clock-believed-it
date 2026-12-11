// The Alarm Clock Believed It — one-line excuse an alarm clock believed.
// Writes the entry line to entry.txt in OUTPUT_DIR (or /output), no trailing newline. (v2, 95 chars)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my alarm that 6:00 was yesterday's 6:00, so it politely waited 24 hours to ring on time.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
