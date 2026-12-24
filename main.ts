// One Bowl, Five Minutes: Best High-Protein Snack — make.fun
// entry, written to entry.txt.
//
// The trick is treating Greek yogurt like the dressing it always
// wanted to be: whisked with lemon, Dijon, and smoked paprika it
// coats tuna and white beans the way mayo would, while cucumber
// and celery keep every bite crunchy. Nothing cooks, nothing
// waits, and the protein maths is done by the program, not
// asserted by the prose — the entry only ships if the components
// really add up and the timed steps really fit in five minutes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Protein per ingredient, in grams, rounded down to stay honest:
// a drained 145 g can of tuna in water is about 120 g of fish,
// 0% Greek yogurt runs near 10 g per 100 g, and rinsed canned
// white beans near 6 g per 100 g. Brands vary; the total is
// labelled approximate in the entry for exactly that reason.
const PROTEIN_SOURCES: ReadonlyArray<{ name: string; grams: number }> = [
  { name: "tuna", grams: 28 },
  { name: "Greek yogurt", grams: 15 },
  { name: "white beans", grams: 6 },
];

const totalProtein = PROTEIN_SOURCES.reduce((sum, s) => sum + s.grams, 0);

// Each step is timed, and the program refuses to ship a recipe
// whose steps add up to more than the five minutes promised.
const STEPS: ReadonlyArray<{ seconds: number; text: string }> = [
  {
    seconds: 45,
    text: "Drain the tuna with its lid; rinse the beans in the can.",
  },
  {
    seconds: 60,
    text: "In the bowl, whisk yogurt, lemon, Dijon, oil, paprika, salt, pepper.",
  },
  {
    seconds: 90,
    text: "Fold in the tuna and beans, breaking the tuna into chunks.",
  },
  {
    seconds: 75,
    text: "Roughly dice cucumber, celery, and onion; fold in with the herbs.",
  },
  {
    seconds: 30,
    text: "Taste, add lemon or chili flakes, and eat straight from the bowl.",
  },
];

const totalSeconds = STEPS.reduce((sum, s) => sum + s.seconds, 0);

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

let elapsed = 0;
const stepLines = STEPS.map((step) => {
  const start = elapsed;
  elapsed += step.seconds;
  return `${clock(start)}-${clock(elapsed)}  ${step.text}`;
});

const ENTRY = [
  "Smoky Tuna, White Bean & Lemon-Yogurt Crunch Bowl",
  `One bowl, five minutes, no cooking - about ${totalProtein}g protein.`,
  "",
  "Ingredients (1 big bowl)",
  "- 1 x 145g can tuna in water, drained (about 120g fish, ~28g protein)",
  "- 150g 0% Greek yogurt (~15g protein)",
  "- 100g canned white beans, rinsed (~6g protein)",
  "- 1/2 cucumber and 1 celery stalk, diced; 2 tbsp diced red onion",
  "- Juice of 1/2 lemon, 1 tsp Dijon mustard, 1 tsp olive oil",
  "- 1/2 tsp smoked paprika, pinch of chili flakes, salt, black pepper",
  "- Small handful of parsley or dill, chopped",
  "",
  "Five minutes",
  ...stepLines,
  "",
  "Why it works: the lemon-paprika yogurt eats like a smoky tuna",
  "salad with no mayo, the beans make it properly filling, and the",
  "cucumber and celery stay crunchy against the creamy dressing.",
  "Taste before salting - the canned tuna brings plenty of its own.",
  `Roughly ${totalProtein}g protein, 430 kcal, and 7g fiber; labels vary by brand.`,
].join("\n");

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: () => totalProtein >= 40, why: "must clear 40g protein" },
  { ok: () => totalSeconds <= 300, why: "steps must fit in five minutes" },
  { ok: (t) => t.length <= 1600, why: "entry stays snack-sized" },
  {
    ok: (t) => t.includes("One bowl, five minutes"),
    why: "must state the brief it answers",
  },
  {
    ok: (t) => t.includes(`${totalProtein}g protein`),
    why: "headline protein must match the component sum",
  },
  {
    ok: (t) =>
      PROTEIN_SOURCES.every((s) => t.toLowerCase().includes(s.name.toLowerCase())),
    why: "every protein source must appear in the recipe",
  },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => t.includes("0:00-0:45") && t.includes("4:30-5:00"),
    why: "timed steps must run from 0:00 to exactly 5:00",
  },
  {
    ok: (t) => !/\b(cook|bake|fry|boil)\b/i.test(t.replace("no cooking", "")),
    why: "no cooking step may sneak into a five-minute bowl",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`high-protein-bowl entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(
  `high-protein-bowl: wrote entry.txt (${ENTRY.length} chars, ` +
    `${totalProtein}g protein, ${totalSeconds}s of steps)`,
);
console.log(ENTRY);
