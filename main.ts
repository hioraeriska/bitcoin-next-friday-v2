// Round schedule: R1 2026-12-14T00:01Z, R2 2026-12-15T00:01Z, final 2026-12-16T00:01Z.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Bitcoin Dec. 18: $45,180, as $78M of long liquidations after the $48,702 rejection drag price toward the crowded $45,000 put strike.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
void here;
