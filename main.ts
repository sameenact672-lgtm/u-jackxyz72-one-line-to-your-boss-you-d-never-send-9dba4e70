import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thanks for the 'quick tweak' at 5:47pm on Friday — I've been mentally resigning since you called it tiny in Tuesday's meeting.";

const endings = line.match(/[.!?](?:\s|$)/g) ?? [];
if (line.length > 140 || endings.length !== 1) {
  throw new Error(`Entry must be one sentence of at most 140 characters; got ${line.length} chars, ${endings.length} endings.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
