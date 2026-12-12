import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates — yes, now, mid-sentence: 40 tabs unsaved, deadline in 9 minutes. I could've done this at 3 a.m., but I prefer an audience. [Restart now] [Later, allegedly]";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`Entry must be 1-199 non-blank characters; got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${line.length} characters: ${line}`);
