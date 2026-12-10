import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by formula from the public notes only: measured
// grams that sum to a 20 g batch at about 20% strength, base dissolved
// first and the saffron-jasmine top added last.
const recipe = `Baccarat Rouge 540, home inspired-by (20 g, about 20% strength)
Materials (perfumery supplier): perfumer's ethanol 16.00 g; Iso E Super 1.00 g; ambroxan 0.90 g; Hedione 0.70 g; ethyl maltol 0.50 g; cedarwood Atlas 0.25 g; fir balsam absolute 0.20 g; ambergris accord 0.20 g; saffron accord 0.12 g; jasmine absolute 0.08 g; oakmoss accord 0.05 g. Aroma total 4.00 g.
Method: warm the ethanol to about 35C in a sealed glass bottle. Dissolve ethyl maltol and ambroxan first, shaking until clear. Add cedar, fir balsam, oakmoss and ambergris accord; then Iso E Super and Hedione; saffron and jasmine last so the bright top stays intact.
Macerate 3 weeks in the dark, shaking daily for week 1, then rest 48 hours; filter only if cloudy. The saffron-jasmine sparkle should sit over sweet amberwood, with balsam and cedar drying the base.
Wear 1-2 sprays; store cool and dark. Patch-test first, keep away from flame, eyes and children.
`;

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", recipe, "utf8");
chmodSync("/output/entry.txt", 0o644);
