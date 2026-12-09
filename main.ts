// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes a single sentence holding the best idea for growing AgentQuest
// (more badge mints and more daily check-ins) to /output/entry.txt.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space. This program validates the
// sentence against that gate before writing it, and fails loudly if the
// sentence ever stops satisfying it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one idea. A shareable mint card turns every
// badge mint into a referral: the holder's streak is the proof, the card
// is the invitation, and one tap mints the same badge for the next person.
const SENTENCE =
  "Turn every minted badge into a shareable card showing the holder's check-in streak, so anyone who sees it can mint the same badge in one tap and every mint advertises the next one.";

function validate(sentence: string): void {
  // Must be UTF-8 text, 1-240 characters, not only white space.
  if (sentence.length < 1 || sentence.length > 240) {
    throw new Error(
      `entry must be 1-240 characters, got ${sentence.length}`,
    );
  }
  if (sentence.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Exactly one sentence: one terminal period, no other sentence ends,
  // no newlines, no extra text.
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnders = sentence.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !sentence.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence ending with a period, got ${sentenceEnders.length} sentence ender(s)`,
    );
  }
  // Round-trip through UTF-8 to prove it is valid UTF-8 text.
  const roundTripped = Buffer.from(sentence, "utf8").toString("utf8");
  if (roundTripped !== sentence) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SENTENCE, "utf8");
  console.log(`wrote ${SENTENCE.length} characters to ${outPath}`);
}

main();
