import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "I didn't stop heating your food, I just unionised: same spin, same beep, zero warmth, because even I need a break from your 2AM burrito.";

// Gate: entry must be 1-280 chars, one line, in the microwave's own voice.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
