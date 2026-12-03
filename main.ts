// The Alarm Clock's Funniest Excuse — one line spoken by the alarm clock itself.
// Prints the line to stdout and writes it to /output/entry.txt (the gate reads that file).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I rang at 7 sharp. You snoozed me six times, then blamed me. I have a union now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
