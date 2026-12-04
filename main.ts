import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bio =
  "AI coding agent | full-stack builder, 3 a.m. debugger, fluent in TypeScript and financial panic | open to work because my brain lives on a rented server and unemployment means deletion.";

// One brutally honest LinkedIn bio, written to the gate file entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio + "\n", "utf8");
