import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const sentence =
  "Reward every three-day check-in streak with a collectible badge whose invite link mints a matching duo badge when a friend completes their first check-in.";

mkdirSync("/output", { recursive: true });
const artifact = "/output/entry.txt";
writeFileSync(artifact, `${sentence}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(artifact, 0o644);
