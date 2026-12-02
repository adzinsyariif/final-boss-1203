import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry: writes exactly the boss name, no trailing newline,
// so every run produces byte-identical output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), "Vexhalion", "utf8");
