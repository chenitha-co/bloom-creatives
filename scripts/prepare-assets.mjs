import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve(process.cwd(), "assets");
const destination = resolve(process.cwd(), "public", "assets");

await mkdir(resolve(process.cwd(), "public"), { recursive: true });
await cp(source, destination, { recursive: true, force: true });
console.log("BLOOM assets copied into public/assets.");
