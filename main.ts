import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One text from the plant itself: dry, dignified, and quietly threatening to leave.
const entry =
  "day 7 without water. i'm not dead yet, i'm just practicing being a tumbleweed — water me before i roll out of this relationship.";

const here = dirname(fileURLToPath(import.meta.url));
const candidates: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
candidates.push(join(here, "entry.txt"));

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next fallback location.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any output location");
}

console.log(entry);
