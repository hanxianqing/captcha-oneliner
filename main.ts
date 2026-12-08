import { mkdirSync, writeFileSync } from "node:fs";

// CAPTCHA one-liner: the machine's suspicion, its tiny power, its fake politeness.
// Gate: one line, at most 200 characters (this line is 110).
const line =
  "Select all squares with a traffic light — and before you ask, yes, I counted the one you clicked twice, human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
