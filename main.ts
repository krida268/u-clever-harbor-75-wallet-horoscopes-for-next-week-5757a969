// Wallet Horoscopes for Next Week — make.fun entry.
// Writes one horoscope line (max 20 words, 1-140 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Saturn audits your wallet this week: dust, dead tokens, and one brave $3 position carrying your entire personality.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140 || words > 20) {
  throw new Error(`entry outside gate: ${ENTRY.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
