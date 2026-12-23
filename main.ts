import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Santal-33-inspired EDP, 20.00g batch (not the original). Weigh as listed; 10% pre-dilutions count at listed weight.
Top 0.38g: cardamom EO 0.18; violet leaf absolute 10% 0.20.
Heart 0.62g: alpha-isomethyl ionone 0.28; orris butter 10% 0.20; cypriol (papyrus facet) 0.14.
Base 2.00g: sandalwood EO 1.05; Virginia cedarwood 0.35; Iso E Super 0.30; ambroxan 10% 0.20; ethylene brassylate (musk) 0.07; rectified birch tar 10% 0.03.
Concentrate 3.00g + perfumer's alcohol 17.00g = 20.00g, 15% EDP.
Method: in glass add base, then heart, then top; swirl till clear (warm musk gently if needed). Add alcohol, cap, shake. Macerate cool/dark 3-4 weeks, shaking daily week 1, then weekly. Chill 24h, coffee-filter if hazy, rest 48h, bottle, label/date.
Safety: check supplier SDS/IFRA limits first; never apply concentrate neat. Patch-test finished spray inside elbow 24h; stop if red/itchy. Keep from eyes, flame, children; avoid broken skin and pregnancy unless cleared.
`;

try {
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
}
