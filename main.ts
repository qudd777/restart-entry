import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required: this update waited all week, then chose the exact second you opened 40 unsaved tabs and started screen-sharing with your boss.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
