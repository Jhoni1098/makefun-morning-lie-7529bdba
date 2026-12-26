import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the first draft was valid but generic. Now it opens on a real
// morning moment, one eye shut at the sink, and the lie carries a specific
// remembered detail, the charger cable tangled round my wrist at 1am, so a
// stranger recognizes their own morning in it. One sentence, under 240.
const line =
  "Brushing my teeth with one eye still shut, I tell myself tonight I will sleep before midnight, same lie as yesterday when my charger cable was tangled round my wrist at 1am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
