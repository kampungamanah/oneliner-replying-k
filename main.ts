import { mkdirSync, writeFileSync } from "node:fs";

// Worst excuse for replying "k" to a three-paragraph message.
// Writes the one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 280).
const line =
  "I read all three paragraphs twice, held a small funeral for my attention span, and 'k' was the eulogy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of submitting an invalid entry: the gate only
// accepts 1 to 280 characters, so refuse to write anything outside it.
if (line.length < 1 || line.length > 280) {
  throw new Error(`Entry is ${line.length} characters; the gate allows 1 to 280.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outDir}/entry.txt`);
