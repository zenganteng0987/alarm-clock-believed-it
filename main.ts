// Alarm Clock Believed It — v2, 95 karakter.
// One-line excuse: alarm yang terlalu sopan menunggu sehari penuh demi tepat waktu.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "I told my alarm that 6:00 was yesterday's 6:00, so it politely waited 24 hours to ring on time.";

const outputDir = process.env.OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
