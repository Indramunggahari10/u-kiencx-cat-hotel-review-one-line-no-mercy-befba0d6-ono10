// Cat Hotel Review: One Line, No Mercy
// Writes the funniest one-line hotel review a cat would leave for its human
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Housekeeping moved my favourite sunbeam. I have filed a complaint with the sun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Self-check: read it back and verify the gate — 1-159 chars, exactly one line.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry.txt is ${chars} chars, outside the 1-159 gate`);
}
if (back.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
if (back.split("\n").length !== 1) {
  throw new Error("entry.txt must be exactly one line");
}
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the written line");
}

// Extended self-check: no banned clichés, ends with a full stop, and
// contains at least one hotel word (this is a hotel review, after all).
const BANNED_CLICHES = ["knocked-over glass", "3am", "cardboard box"];
const lower = back.toLowerCase();
for (const cliche of BANNED_CLICHES) {
  if (lower.includes(cliche)) {
    throw new Error(`entry.txt contains banned cliché: "${cliche}"`);
  }
}
if (!back.endsWith(".")) {
  throw new Error("entry.txt must end with a full stop");
}
const HOTEL_WORDS = ["housekeeping", "hotel", "room", "reception", "concierge", "checkout"];
if (!HOTEL_WORDS.some((word) => lower.includes(word))) {
  throw new Error("entry.txt must contain at least one hotel word");
}
console.log(`OK: entry.txt ${chars} chars, one line`);
