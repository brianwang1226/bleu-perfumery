// Kitchen Perfumery: Inspired-by Bleu de Chanel — entry for make.fun
// Writes the recipe to entry.txt. Gate 1-800 characters.
// Original inspired-by blend from the public notes only:
// lemon, grapefruit, mint, ginger, cedarwood, sandalwood, incense.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// A 30g batch a beginner can weigh on a 0.1g scale: bright citrus
// and mint on top, ginger warmth in the middle, dry woods and a
// whisper of incense underneath. 20% fragrance in perfumer's
// alcohol is strong but wearable; the woods keep the citrus
// from vanishing in the first hour.
const ENTRY = [
  "A fresh, woody 30g spray inspired by Bleu de Chanel's public notes.",
  "Weigh into a clean glass bottle: cedarwood oil 1.2g, sandalwood oil 0.9g, incense (frankincense) oil 0.3g, ginger oil 0.6g, grapefruit oil 1.5g, lemon oil 1.2g, mint oil 0.3g.",
  "Add perfumer's alcohol 24.0g, cap, and shake 30 seconds until clear. Total 30.0g.",
  "Macerate 14 days in a cool dark cupboard, shaking once a day; the citrus softens and the woods come forward. Rest 2 more days, then decant into a spray bottle, leaving any sediment behind.",
  "Safety: patch-test one spray on your inner wrist and wait 24 hours before wearing; keep off broken skin and away from eyes and flames.",
].join("\n");

const MAX_CHARS = 800; // gate upper bound, inclusive
const MIN_CHARS = 1; // gate lower bound, inclusive
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n} chars`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
