// Six Words to a Payday — make.fun program/v1 entry.
// Deterministic, offline: writes one fixed line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Rent due. Wallet empty. Boss: Monday.";

function resolveOutputDir(env: NodeJS.ProcessEnv): string {
  const fromEnv = env.OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = resolveOutputDir(process.env);
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file is exactly the line itself.
  writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
