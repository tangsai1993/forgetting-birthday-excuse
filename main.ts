// One-line excuse for forgetting a birthday.
// Pure Node entrypoint: writes the line to entry.txt in the
// output directory the grader provides, and prints it too.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I didn't forget your birthday — I remembered it so hard last year",
  "that my brain filed this year's under 'already handled.'",
];
const line = parts.join(" ");

// Fall back to the current directory for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
