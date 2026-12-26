import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final revision: swapped the plain "brushing my teeth" opening for
// toothpaste foam on my chin, a messier and more visual morning detail,
// and tightened "was tangled" to "tangled" so the ending lands faster.
// The phone on my chest stays as last night's proof. One sentence, 216.
// Why these details: foam on the chin puts us mid morning routine,
// one eye shut shows the night was too short, and the dead phone plus
// cable round the wrist prove the midnight promise already failed once.
// The lie is specific because yesterday supplies the evidence against it.
const line =
  "Toothpaste foam on my chin, one eye still shut, I swear tonight I will sleep before midnight, the same lie I told yesterday before my phone died on my chest and its charger cable tangled round my wrist at 1am.";

// Guard the brief at runtime: one sentence only, at most 240 chars.
// Final line is 209 chars with a single closing period.
if (line.length > 240) throw new Error(`entry too long: ${line.length}`);
if (!/^[^.!?]+[.]$/.test(line)) throw new Error("entry must be one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
