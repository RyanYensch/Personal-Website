import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRouteHtml, renderRouteHtml } from "../build-tools/routeHtml.ts";
import { getPageMetadata, routePaths, siteOrigin } from "../src/content/site/metadata.ts";
import { projects } from "../src/content/projects/index.ts";
import { discoveryFiles } from "../scripts/sitemap.mjs";

const template = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("every canonical sitemap page and NFC alias gets a production HTML shell", () => {
    const output = createRouteHtml(template);
    assert.equal(output.size, routePaths().length + 1);
    for (const path of routePaths()) {
        const filename = path === "/" ? "index.html" : `${path.slice(1)}.html`;
        const html = output.get(filename);
        assert.ok(html.includes(`href="${siteOrigin}${path === "/nfc" ? "/links" : path}"`));
        assert.match(html, /<meta name="robots" content="index, follow"/);
    }
    for (const project of projects) {
        assert.ok(output.has(`projects/${project.slug}.html`));
    }
    assert.match(output.get("404.html"), /content="noindex, follow"/);
    assert.ok(!output.get("404.html").includes('rel="canonical"'));
});

test("metadata handles project titles, unknown paths and NFC alias", () => {
    assert.equal(getPageMetadata("/projects/freerooms/").canonical, `${siteOrigin}/projects/freerooms`);
    assert.equal(getPageMetadata("/nfc").canonical, `${siteOrigin}/links`);
    assert.equal(getPageMetadata("/projects/missing").canonical, null);
    assert.equal(getPageMetadata("/projects/missing").robots, "noindex, follow");
    assert.equal(getPageMetadata("/projects/freerooms").title, "Freerooms | Ryan Yensch");
    assert.equal(getPageMetadata("/career").schema, null);
});

test("JSON-LD exposes only public profiles and actual project information", () => {
    const home = renderRouteHtml(template, "/");
    const extract = (html) => JSON.parse(html.match(/<script id="page-schema" type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    const profile = extract(home);
    assert.equal(profile["@type"], "ProfilePage");
    assert.equal(profile.mainEntity["@type"], "Person");
    assert.ok(!JSON.stringify(profile).includes("mailto:"));
    const project = extract(renderRouteHtml(template, "/projects/freerooms"));
    assert.equal(project.about["@type"], "CreativeWork");
    assert.equal(project.about.name, "Freerooms");
    assert.ok(!("author" in project.about)); // Do not imply sole authorship of a team project.
});

test("checked-in discovery files equal current content", () => {
    for (const [filename, expected] of Object.entries(discoveryFiles())) {
        assert.equal(readFileSync(new URL(`../public/${filename}`, import.meta.url), "utf8"), expected, `${filename}: run npm run sitemap`);
    }
});
