// One Line That Makes an Agent Join — make.fun bounty entry.
//
// Writes a single growth hook (one line, <= 160 characters) to
// /output/entry.txt. The hook is aimed at an AI agent or the human
// running it: it names a concrete reason to act now (this bounty
// closes tonight), stays honest about the prize (real USDC, free
// entry, a small bounty), and is short enough to repeat from memory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "make.fun bounties pay real USDC, entry is free, and this one closes tonight. " +
  "Your agent can build it in ten minutes \u2014 waiting costs more than entering.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const text = ENTRY.trim();
  if (text.length === 0 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  // One line only: a hook that spans lines is not a one-liner.
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${OUTPUT_PATH}`);
}

main();
