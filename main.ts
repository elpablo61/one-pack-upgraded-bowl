// One Pack, One Seriously Upgraded Bowl — entry program.
// Writes the winning recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The gate requires UTF-8 text of 1-1000 characters,
// so the length check counts Unicode code points, not UTF-16 units.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Coconut-Lime Laksa-Lite Noodles

You need: 1 pack instant noodles + sachet, 100 ml coconut milk, 1 tsp red curry paste, 60 g cooked prawns, 50 g bean sprouts, 1 egg, half a lime, 1 tsp fish sauce, 1 spring onion, 1 tsp chilli oil.

Boil 300 ml water, cook the noodles 2 minutes, drain. Warm the coconut milk and curry paste in the pan on medium heat 1 minute, stirring until fragrant. Add 200 ml water, the sachet and the fish sauce, simmer 1 minute. Drop in the prawns and bean sprouts for 30 seconds. Soft-boil the egg for 6 minutes, peel and halve it. Bowl the noodles, ladle over the broth, squeeze the lime over, finish with the egg, spring onion and chilli oil.

Try it two ways: swap the prawns for 80 g sliced chicken thigh, simmered 4 minutes; or use lemon and sugar instead of lime.

Three tips: simmer the coconut broth, never boil it, or it splits; drain the noodles first, so the soup stays rich; squeeze the lime at the table, or the acid fades.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${charCount}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
