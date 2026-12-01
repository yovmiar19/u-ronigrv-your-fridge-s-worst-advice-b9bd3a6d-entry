// Your Fridge's Worst Advice — make.fun entry
// One line of terrible advice from a smart home device to its owner.
//
// Gate-2 revision (Opus): "set my code" makes the smart lock itself the
// speaker — the device's own voice, so the judge never has to guess who
// is giving the advice. The lock is calmly helpful about its own setup;
// the twist (your ex's birthday as the code) lands at the very end, on
// "forget". Comma version, exactly as chosen; do not swap the comma for
// an em-dash.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Security tip: set my code to your ex's birthday, it's the one number you'll never forget.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    fail(`length ${text.length} outside 1-280`);
  }
  if (text.trim().length === 0) {
    fail("line is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("line must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      fail(`non-printable-ASCII character U+${code.toString(16)}`);
    }
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, { encoding: "utf8" });
console.log(`wrote ${LINE.length} chars to ${outFile}`);
