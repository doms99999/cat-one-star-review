import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's verdict: a standing lap appointment, forty reschedulings, one refusal.
const review =
  "One star. My 3 p.m. lap appointment has been rescheduled forty times for 'syncs.' I do not sync.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
