import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The keys speak for themselves, in exactly one sentence.
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inDir).find((entry) => entry.endsWith(".in")) || "entry.in";
const excuse =
  "We only locked the door because your spare key under the mat looked lonely, and honestly, the hallway carpet needed someone to finally notice its new haircut.";
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outDir, outputName), excuse + "\n");
// One sentence only, as the brief requires.
