import { projects } from "../src/content/projects/index.ts";
import { Careers } from "../src/content/careers/careers.ts";
import { courses } from "../src/content/courses/courses.ts";
import { logoLinks } from "../src/content/links/logoLink.ts";

const urls = [...new Set([
    ...projects.flatMap((project) => Object.values(project.links ?? {})),
    ...Careers.flatMap((career) => Object.values(career.links ?? {})),
    ...courses.map((course) => course.unswUrl),
    ...logoLinks.map(({ ref }) => ref),
].filter((url) => /^https?:\/\//.test(url)))].sort();

// Report failures rather than assuming a bot-blocking HTTP response is a broken link.
async function check(url) {
    try {
        let response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(12000) });
        if (response.status === 405 || response.status === 403 || response.status === 501) {
            response = await fetch(url, { signal: AbortSignal.timeout(12000) });
            await response.body?.cancel();
        }
        return { url, status: response.status, ok: response.ok };
    } catch (error) {
        return { url, status: error.message, ok: false };
    }
}
let review = 0;
for (let i = 0; i < urls.length; i += 5) {
    for (const result of await Promise.all(urls.slice(i, i + 5).map(check))) {
        console.log(`${result.ok ? "OK" : "REVIEW"} ${result.status} ${result.url}`);
        if (!result.ok) review++;
    }
}
console.log(`${review} of ${urls.length} links need manual review.`);
if (review) process.exitCode = 1;
