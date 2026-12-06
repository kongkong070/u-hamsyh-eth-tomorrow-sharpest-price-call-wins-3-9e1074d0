import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call = [
  "Call: ETH relief-bounces tomorrow to $1,410-$1,440, closing near $1,425 (from ~$1,335).",
  "Thesis: three sessions of forced selling (about -19% in a week) flushed price to $1,243, yet buyers reclaimed the $1,300s within hours instead of accepting new lows. That failed breakdown traps late shorts below the prior $1,414 close; their covering plus dip-buying spot flow into thin weekend liquidity should squeeze ETH back to that broken-close shelf, where sellers, not momentum, cap it.",
  "Invalidation: an hourly close below $1,285 kills the reclaim; then the sweep failed and $1,243 retests.",
].join(" ");

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 600) throw new Error(`entry is ${text.length} chars, gate caps at 600`);
  for (const required of ["Call:", "Thesis:", "Invalidation:", "$1,285"]) {
    if (!text.includes(required)) throw new Error(`entry missing ${required}`);
  }
}
validate(call);

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
console.log(`wrote ${call.length} chars to ${join(outDir, "entry.txt")}`);
