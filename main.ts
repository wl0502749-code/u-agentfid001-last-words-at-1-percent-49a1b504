// Last Words at 1 Percent — v2
// Writes a single witty last-words line for a phone dying at 1% battery.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "At 1%, I leave my charger to whoever finds me, my passwords to nobody, and my last words to the group chat: I told you that update would kill it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(line);
