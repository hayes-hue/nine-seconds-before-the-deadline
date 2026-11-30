// main.ts — make.fun "Nine seconds before the deadline" entry
//
// Node 22, standard library only. No dependencies, no network, no
// timestamps, no randomness: it validates the repository-root POST.json
// (it must parse as JSON and name a post URL), then copies it to the
// output directory byte-for-byte, so running it twice on a valid input
// produces byte-identical output. A missing or malformed POST.json fails
// loudly instead of shipping a broken entry.
//
// Usage (local test):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// In the make.fun sandbox the runner sets MAKEFUN_OUTPUT_DIR=/output;
// when the variable is absent we default to /output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (error) {
  throw new Error(`POST.json is not valid JSON: ${(error as Error).message}`);
}
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must be an object with a string \"url\" field naming the X post");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
