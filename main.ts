import { mkdirSync, writeFileSync } from "node:fs";

// Ember Donut Duel — one complete donut recipe for 1 kg of high-protein flour.
// The recipe is assembled from labelled sections so each required part
// (amounts, timed steps, two toppings, three tips) stays visible in code.
// Hand-checked proportions: milk 500 ml + 2 eggs (~100 g) = ~600 g liquid
// on 1000 g flour = 60% hydration; yeast 12 g = 1.2%; salt 16 g = 1.6%;
// sugar 120 g = 12%; butter 90 g = 9%. Every time and temperature is
// stated in the text itself. Output is deterministic: same bytes every run.

const header = "1 KG HIGH-PROTEIN DONUTS (24)";

const ingredients =
  "Flour 1 kg, instant yeast 12 g, sugar 120 g, salt 16 g, eggs 2, " +
  "warm milk 500 ml (37°C), soft butter 90 g.";

const steps = [
  "1. Mix flour, yeast and sugar. Add milk, eggs and salt; knead 8 min.",
  "2. Add butter; knead 7 min until smooth and stretchy. Rest 10 min.",
  "3. Cover; proof 60-75 min at 28°C until doubled.",
  "4. Roll 1.5 cm thick, cut rings; proof 30-40 min until puffy — a dent springs back slowly.",
  "5. Fry at 175°C, 60-90 sec per side, until golden. Drain on a rack 5 min.",
];

const toppings =
  "TOPPINGS: Vanilla glaze: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; " +
  "dip warm donuts. Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.";

const tips =
  "TIPS: 1. Rest the dough — high-protein flour tightens, so resting keeps " +
  "donuts soft, not chewy. 2. Keep oil at 175°C, fry 3-4 at a time; cool oil " +
  "makes greasy donuts, hot oil burns outside, raw inside. 3. Proof fully, " +
  "never over-proof: puffy and light is ready; over-proofed donuts collapse " +
  "and soak up oil.";

const recipe = [header, ingredients, ...steps, toppings, tips].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
console.log(`wrote ${outDir}/entry.txt (${recipe.length} chars)`);
