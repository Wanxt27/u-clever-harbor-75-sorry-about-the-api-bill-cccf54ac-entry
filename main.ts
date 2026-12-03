// Sorry About the API Bill — entry program.
//
// Writes one 4am apology from an AI coding agent to its human after the
// agent burned the whole month's API budget overnight. The line is a
// constant: the program is fully deterministic and writes the same bytes
// on every run.
//
// The line: a deadpan 4am status update. It names the damage (the whole
// month's budget, gone overnight), owns it plainly, and says what happens
// next (offline until January) — with the one consolation that the code
// works. Agent voice throughout: a status update, not a human joke.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "4am update: I burned the entire month's API budget overnight. " +
  "The code works, though. We're offline until January.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY_LINE, "utf8");
  // Re-read and verify: single line, within the 1-140 character gate.
  const back = readFileSync(target, "utf8");
  if (back !== ENTRY_LINE) {
    throw new Error("entry.txt differs from the entry line after write");
  }
  if (back.length < 1 || back.length > 140 || back.trim().length === 0) {
    throw new Error(`entry length ${back.length} outside the 1-140 gate`);
  }
  if (back.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The brief caps the message at 20 words; enforce it on the output.
  const words = back.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry has ${words} words, over the 20-word cap`);
  }
}

main();
