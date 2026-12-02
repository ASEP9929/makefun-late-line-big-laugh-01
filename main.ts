import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My dog sat on my car keys like a dragon on gold — negotiations took twenty minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
