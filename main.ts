// Six Words to a Payday — make.fun program/v1 entry.
// Deterministic, offline: writes one fixed line to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, LINE, { encoding: "utf8" });
  // Verify after write: read the file back and assert it matches exactly.
  const written = readFileSync(outPath, { encoding: "utf8" });
  if (written !== LINE) {
    console.error(
      `Verification failed: entry.txt content does not match the expected line. Got: ${JSON.stringify(written)}`,
    );
    process.exit(1);
  }
}

main();
