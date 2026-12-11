import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine — the one where the cache is from March, the env var is undocumented, and the timezone is permanently set to demo o'clock — then the client clicked twice at 3 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
