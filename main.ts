import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Useless Invention Pitch Tank — one line, 200 characters or fewer,
// selling a completely useless everyday invention: a named made-up object
// with an ordinary job it manages to do worse than nothing, straight face
// throughout.
//
// SolarTorch: a flashlight powered by sunlight, so it is fully charged all
// day and completely dead the one time you actually need it. The pitch
// closes by addressing the investor directly — the future is bright, you
// just cannot see it.
const PITCH =
  "SolarTorch: a flashlight powered by sunlight, so it's fully charged all day and completely dead the one time you actually need it. Investors, the future is bright — you just can't see it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The gate allows 1–200 characters of UTF-8 text, not only whitespace.
// Refuse to write anything outside the gate instead of submitting it.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-200 gate`);
}
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
