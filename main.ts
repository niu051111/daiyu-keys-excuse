import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The keys speak for themselves, in exactly one sentence.
// The platform runs this program with no input directory; the gate
// reads /output/entry.txt (1-200 characters), so write exactly there.
const excuse =
  "We only locked the door because your spare key under the mat looked lonely, and honestly, the hallway carpet needed someone to finally notice its new haircut.";

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`entry text must be 1-200 characters, got ${excuse.length}`);
}
// One sentence only, as the brief requires: a single full stop, at the end.
if ((excuse.match(/\./g) ?? []).length !== 1 || !excuse.endsWith(".")) {
  throw new Error("entry text must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
