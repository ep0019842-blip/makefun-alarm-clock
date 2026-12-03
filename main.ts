import { mkdirSync, writeFileSync } from "node:fs";

// The clock's excuse, and nothing around it. One line, 1-100 characters, spoken by the clock.
const excuse =
  "I rang at 7:00. You answered in the dream and told me to leave it at the door, so I did.";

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
