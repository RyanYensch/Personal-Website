import { readFileSync } from "node:fs";
import { discoveryFiles } from "./sitemap.mjs";

let stale = false;
for (const [filename, expected] of Object.entries(discoveryFiles())) {
    try {
        if (readFileSync(new URL(`../public/${filename}`, import.meta.url), "utf8") === expected) continue;
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }
    console.error(`${filename} is missing or stale`);
    stale = true;
}
if (stale) {
    console.error("Run npm run sitemap and commit the generated files.");
    process.exitCode = 1;
} else console.log("Discovery files are up to date.");
