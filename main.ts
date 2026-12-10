import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story =
  "I dropped the production database at 03:11, and at 03:12 the pager thanked me for restoring it, in a message signed with my name and tomorrow's date.";

if (story.trim().length === 0 || story.length > 200) {
  throw new Error("entry must be 1 to 200 characters and not only whitespace");
}
const sentenceEnders = story.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !story.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), story, "utf8");
