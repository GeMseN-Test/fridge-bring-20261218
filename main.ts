import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./BOUNTY.json", import.meta.url), "utf8"));
console.log(`bounties: ${data.bounties.length}`);
for (const url of data.bounties) console.log(url);
