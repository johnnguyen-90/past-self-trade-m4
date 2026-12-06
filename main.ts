// One Line to Your Past Self Before That Trade
// make.fun mini — program/v1: writes exactly one line to /output/entry.txt.
//
// The line: a warning sent back to the moment just before the trade that
// still hurts — the 3 a.m. revenge long after the first liquidation.
// It names the hour, the leverage, the exact amount about to vanish, and
// the bill that money was supposed to pay, because "be careful" never
// stopped anyone, but a specific number with a deadline might.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate, restated from the kit's RULES.txt: /output/entry.txt must be
// UTF-8 text of 1 to 280 characters, not only white space. The brief also
// demands exactly ONE line — no paragraphs, no threads.
const MAX_CHARS = 280;

function verifyPastSelf(filePath: string): void {
  const raw = readFileSync(filePath);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== ENTRY) {
    throw new Error("entry on disk does not match the intended line");
  }
}

const ENTRY =
  "Hey, 3 a.m. you: that revenge long at 50x leverage isn't recovery, it's the sequel — the $4,200 you're about to lose is December's rent, and the landlord does not accept liquidation screenshots.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const filePath = join(dir, "entry.txt");
  writeFileSync(filePath, ENTRY, "utf8");
  // Re-read what actually landed on disk and hold it against the gate
  // before exiting: a bad write must fail loudly here, not at grading.
  verifyPastSelf(filePath);
}

main();
