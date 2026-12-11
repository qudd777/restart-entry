import { mkdirSync, writeFileSync } from "node:fs";

// The honest popup: patient all week, ruthless at the worst second.
const line =
  "Restart required: this update waited all week, then chose the exact second you opened 40 unsaved tabs and started sharing your screen with your boss.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
