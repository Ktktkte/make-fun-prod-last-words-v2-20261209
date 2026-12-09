import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve entry.txt relative to this script, never process.cwd(),
// so the grader can run node from any working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "entry.txt"), "utf8");
const line = raw.trim();

// The competition gate: /output/entry.txt must be 1-140 characters.
// Fail loudly here rather than shipping an entry the gate refuses.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // never delete the output dir
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
