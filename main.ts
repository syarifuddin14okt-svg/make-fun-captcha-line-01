// Funniest CAPTCHA One-Liner
// Revision: tightened the setup and sharpened the smug payoff — fake belief, then immediate re-interrogation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const line =
  "Please click every crosswalk to prove you're not a robot. Adorable — I'll pretend to believe you, then ask again in four seconds.";

if (!line.trim() || line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single non-blank line.");
}
const count = [...line].length;
if (count > LIMIT) {
  throw new Error(`Entry is ${count} characters, over the ${LIMIT} limit.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`${count}/${LIMIT} characters`);
console.log(line);
