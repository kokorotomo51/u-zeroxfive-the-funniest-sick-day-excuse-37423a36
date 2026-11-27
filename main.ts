// One line: a sick-day excuse built from three parts — the evidence, the
// trigger, and the treatment — joined in order and written verbatim to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The evidence: a number from the watch, specific enough to sound true.
const EVIDENCE = "My smartwatch logged my heart rate at 190";
// The trigger: the moment it happened, naming the cause.
const TRIGGER = "the second I opened an email from my boss";
// The treatment: the day off, framed as a medical plan.
const TREATMENT = "I'm spending today bringing it back down";

// The glue between the parts: a space, then ", so ", then a full stop.
const SPACE = " ";
const SO_JOIN = ", so ";
const FULL_STOP = ".";

function assemble(evidence: string, trigger: string, treatment: string): string {
  const head = [evidence, trigger].join(SPACE);
  return `${head}${SO_JOIN}${treatment}${FULL_STOP}`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, assemble(EVIDENCE, TRIGGER, TREATMENT), "utf8");
