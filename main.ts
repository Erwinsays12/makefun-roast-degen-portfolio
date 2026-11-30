// Roast a Degen Portfolio — make.fun entry
// Writes one single-sentence roast of a degen's crypto portfolio
// to /output/entry.txt (1-160 characters, UTF-8, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "You didn't diversify, you collected red candles the way other people collect stamps.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ROAST, "utf8");
console.log(`Wrote ${ROAST.length} characters to ${outDir}/entry.txt`);
