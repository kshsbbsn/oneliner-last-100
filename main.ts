// oneliner-last-100 — make.fun bounty: "What You'd Do With Your Last $100"
// One line, at most 280 characters: exactly what I'd spend my last $100 on, and why.
// The program builds the line from named parts, validates it against the
// bounty gate (UTF-8 text, 1-280 chars, not only whitespace, single line),
// and writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- The line, assembled by a builder from named parts so every word earns its place. ---
const SPEND =
  "Spend it all on groceries and cook my mum's rendang one last time";
const MOMENT = "at the kitchen table, with everyone I love squeezed in";
const WHY =
  "because if it's my last hundred, I'd rather taste home than save it for a tomorrow I can't promise.";

function buildLine(spend: string, moment: string, why: string): string {
  // One sentence: what the money buys, the moment it buys, and why it matters.
  return `${spend}, ${moment} — ${why}`;
}

const ENTRY_LINE = buildLine(SPEND, MOMENT, WHY);

// --- Gate validation (mirrors RULES.txt: 1-280 chars, not only whitespace). ---
const MAX_CHARS = 280;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim() || /  /.test(line)) {
    throw new Error("entry has leading/trailing whitespace or double spaces");
  }
  // The brief demands a concrete spend and a reason: the line must name the
  // last $100 (or hundred) and carry a "because" reason clause.
  if (!/(\$100|hundred)/i.test(line)) {
    throw new Error("entry must name the last $100");
  }
  if (!/\bbecause\b/i.test(line)) {
    throw new Error("entry must say why");
  }
}

// --- Write the entry. ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY_LINE);
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to ${join(outDir, "entry.txt")}`);
console.log(ENTRY_LINE);
