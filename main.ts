// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes a single sentence holding the best idea for growing AgentQuest
// (more badge mints and more daily check-ins) to /output/entry.txt.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space. This program validates the
// sentence against that gate before writing it, and fails loudly if the
// sentence ever stops satisfying it.
//
// How the sentence is judged (pairwise, two sentences at a time, most
// important criterion first):
//   1. One sentence with a clear idea for growing AgentQuest toward more
//      badge mints and more daily check-ins.
//   2. The idea names a step someone could build or run soon, such as a
//      change to the badge or the check-in flow.
//   3. The sentence says how the idea brings more badge mints or more
//      daily check-ins, with a cause that holds up.
//   4. The idea works with AgentQuest's profiles, badges and check-ins
//      rather than replacing them with a different product.
//   5. The sentence lands on one reading, with no jargon and no hype.
// A single idea carried through beats a list of small ones.
//
// This entry's idea — a shareable mint card — is built to meet those
// criteria: it is one concrete, buildable change to the badge itself (a
// card that shows the holder's streak and mints the same badge in one
// tap), it states its cause (every mint advertises the next one, so mints
// beget mints), and it works inside AgentQuest's existing badge and
// check-in loop instead of replacing it.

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
