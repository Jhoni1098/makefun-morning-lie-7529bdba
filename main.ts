import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final revision: swapped the plain "brushing my teeth" opening for
// toothpaste foam on my chin, a messier and more visual morning detail,
// and tightened "was tangled" to "tangled" so the ending lands faster.
// The phone on my chest stays as last night's proof. One sentence, 216.
const line =
  "With toothpaste foam on my chin and one eye still shut, I promise myself tonight I will sleep before midnight, same lie as yesterday when my phone died on my chest and its charger cable tangled round my wrist at 1am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
