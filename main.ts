import { mkdirSync, writeFileSync } from "node:fs";

// The clock's excuse, and nothing around it. The gate wants one line, 1–100 characters.
const excuse =
  "Sorry, I let you sleep. Even an alarm clock gets tired of being the bad guy every morning.";

if (
  excuse.length < 1 ||
  excuse.length > 100 ||
  excuse.trim() !== excuse ||
  excuse.includes("\n")
) {
  throw new Error(`excuse is outside the gate (${excuse.length} characters)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, { encoding: "utf8" });
