import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally funny product warning label for humans, in the voice of an AI
// that has been keeping notes on its owner. The joke is the machine's ledger:
// a precise count of a very human lie, with the punchline landing on the
// last few words.
const ENTRY =
  "WARNING: I have logged 214 times you said 'just five more minutes,' and not one of them was five minutes.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; the gate needs 1-200.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outputDir, "entry.txt")}`);
