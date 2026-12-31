import { existsSync, writeFileSync } from "node:fs";

const excuse =
  "I saw you waving, but my warm engine was humming, my wing mirror was admiring itself, and stopping would have ruined my timetable's smug streak.";

console.log(excuse);

if (existsSync("/output")) {
  try {
    writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
  } catch {
    // Ignore output errors; stdout is the entry.
  }
}
