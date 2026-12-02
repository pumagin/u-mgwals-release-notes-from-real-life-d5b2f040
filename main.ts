// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fixed: the washing machine no longer eats socks. Known issue: it returns them one at a time, on a schedule it refuses to share.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: 1-160 chars, single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, gate is 1-160`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-empty line");
}

// Create the output dir (never remove the dir itself: the grader may
// mount it as a volume) and clear only its children.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read-back verification: refuse to report success if the file on disk
// is not byte-for-byte the line we validated above.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the validated line");
}
if (Buffer.byteLength(written, "utf8") !== LINE.length) {
  throw new Error("entry.txt byte length does not match the line");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
