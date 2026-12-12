import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createSitemap, createLlms, createLlmsFull } from "../scripts/sitemap.mjs";
import { projects } from "../src/content/projects/index.ts";

const future = { slug: "future-project", title: "Future project", summary: "New project.", tags: ["Rust"], sections: [{ heading: "Implementation", body: "Project details." }] };

test("LLM discovery index links to every registered project and the text export", () => {
    const index = createLlms();
    assert.match(index, /^# Ryan Yensch\n\n> /);
    assert.ok(index.includes("https://ryan.yensch.com/llms-full.txt"));
    for (const { slug } of projects) assert.ok(index.includes(`https://ryan.yensch.com/projects/${slug})`));
    assert.ok(createLlms([future]).includes("[Future project](https://ryan.yensch.com/projects/future-project): New project."));
    assert.ok(!createLlms([]).includes("/projects/freerooms"));
});

test("text export uses current content and does not duplicate personal marks or contact addresses", () => {
    const text = createLlmsFull();
    assert.ok(text.includes("OWR Software Subcommittee Member"));
    assert.ok(text.includes("November 2025 to December 2026"));
    assert.ok(!text.includes("mailto:"));
    const custom = createLlmsFull({ projectItems: [future], careerItems: [], skillGroups: {}, courseItems: [{ code: "TEST1234", name: "Future course", year: 2028, term: 1, unswUrl: "https://example.com/course", description: "Course details.", mark: 99, grade: "HD" }] });
    assert.ok(custom.includes("Project details."));
    assert.ok(custom.includes("2028, Term 1"));
    assert.ok(!custom.includes("99"));
    assert.ok(!custom.includes("HD"));
    assert.ok(!custom.includes("Freerooms"));
});

test("robots and sitemap agree and exclude the duplicate NFC route", () => {
    const robots = readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8");
    assert.match(robots, /^Sitemap: https:\/\/ryan\.yensch\.com\/sitemap\.xml$/m);
    assert.ok(!createSitemap().includes("/nfc</loc>"));
    assert.ok(createSitemap().includes("/links</loc>"));
});
