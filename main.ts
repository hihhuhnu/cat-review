// Your Cat's One-Line Review of Your Life Choices — entry program.
//
// Writes one line, the review a cat would write about its human's life
// choices, to /output/entry.txt. The gate: the file must be UTF-8 text
// of 1 to 199 characters, not only white space. The judge pairs entries
// head to head and weighs, in order: the cat's own voice reviewing its
// human's life choices, sounding like a cat wrote it, comic timing,
// originality, economy of words.
//
// Run: node main.ts
// Requires Node.js 22.18 or later, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One sentence, one period, no leading or trailing
// whitespace, no trailing newline. The cat narrates: its human works
// fourteen hours a day to buy salmon the cat won't eat, then eats
// noodles over the sink. The sentence stops on the punch image —
// a raccoon with a mortgage — which is where the laugh lands, and the
// human eating alone over the sink is the part a cat owner quietly
// worries about. "Won't eat" is blunter and more cat-like than
// "refuse to eat", and the shorter line lands the same joke.
const LINE =
  "My human works fourteen hours a day to buy salmon I won't eat, then eats noodles over the sink like a raccoon with a mortgage.";

const MAX_CHARS = 199;

function gate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error(
      "entry must be exactly one sentence ending with a single period",
    );
  }
  if (/[?!]/.test(text)) {
    throw new Error("entry must not contain other sentence-ending punctuation");
  }
  if (text.split(/\s+/).length < 5) {
    throw new Error("entry must be a real sentence, not a fragment");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain double spaces");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(LINE);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
