import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const sentence =
  "Let users mint a free streak badge after three consecutive daily check-ins, then give it a personal invite link that unlocks a matching duo badge when a friend checks in for the first time.";

mkdirSync("/output", { recursive: true });
const artifact = "/output/entry.txt";
writeFileSync(artifact, `${sentence}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(artifact, 0o644);
