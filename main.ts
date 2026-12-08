import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Ditch the broth: drain the noodles and toss them glossy in chili crisp, black vinegar and sesame oil, then crown with a jammy six-minute egg and scallions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`);
// One upgrade, dry-style: the chili-crisp toss turns the packet into mazemen.
