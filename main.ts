// main.ts — make.fun "Nine seconds before the deadline" entry
//
// Node 22, standard library only. No dependencies, no network, no
// timestamps, no randomness: it copies the repository-root POST.json
// to the output directory byte-for-byte, so running it twice produces
// byte-identical output.
//
// Usage (local test):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// In the make.fun sandbox the runner sets MAKEFUN_OUTPUT_DIR=/output;
// when the variable is absent we default to /output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
