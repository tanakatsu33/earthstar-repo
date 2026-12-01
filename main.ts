import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec (program/v1, one-line review): a single line, strictly under 160 characters.
const MAX_CHARS = 160;

// The verdict up front, like a real review site.
const RATING = "1 star.";
// The tenant's grievances against the landlord.
const COMPLAINTS =
  "Great views, zero repairs by management in 4.5 billion years, heating bills rising yearly, neighbors drill at 3 a.m.,";
// The punchline: you can't just move out.
const KICKER = "and the only exit needs a rocket.";

const ENTRY: string = [RATING, COMPLAINTS, KICKER].join(" ");

// Guards: fail loudly rather than emit an entry that breaks the spec.
const charCount = [...ENTRY].length; // count code points, not UTF-16 units
if (charCount === 0 || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (/[\r\n\v\f\u0085\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no line terminators)");
}
if (charCount >= MAX_CHARS) {
  throw new Error(`entry must be under ${MAX_CHARS} characters (got ${charCount})`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
