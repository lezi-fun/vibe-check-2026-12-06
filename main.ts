import { chmod, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "A one-line joke in a tiny Node.js trench coat, insisting its punchline be reproducible byte-for-byte.";
const outputDir = process.env.OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
await writeFile(entryPath, `${entry}\n`, { encoding: "utf8", mode: 0o644 });
await chmod(entryPath, 0o644);
