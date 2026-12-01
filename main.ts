// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single funny line to /output/entry.txt for the house judge.
//
// The line: setup (ask the assistant to be more human) -> payoff (it does the
// most human thing there is: it starts ignoring my emails).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my AI assistant to be more human. It started ignoring my emails.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate self-check: the bounty gate requires /output/entry.txt to be UTF-8
// text of 1 to 200 characters, not only white space. Fail loudly here so a
// bad line can never be submitted silently.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Gate failed: line is ${line.length} characters (must be 1-200).`);
  }
  if (line.trim().length === 0) {
    throw new Error("Gate failed: line is only white space.");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const encoded = new TextEncoder().encode(line);
  if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== line) {
    throw new Error("Gate failed: line is not valid UTF-8.");
  }
}

checkGate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
