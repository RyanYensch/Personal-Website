import assert from "node:assert/strict";
import { test } from "node:test";
import { hasProjectTag, searchProjects } from "../src/types/projects.ts";

const project = (slug, title, tags, summary = "") => ({ slug, title, tags, summary, coverImage: "/test.png" });
const data = [
    project("web", "React website", ["TypeScript", "React"], "Responsive design"),
    project("cpp", "Physics engine", ["C++", "OpenGL"]),
    project("c", "Embedded firmware", ["C", "ESP32"], "Device control"),
    project("other", "Calculator", ["Python"], "React react react react"),
];

test("blank search preserves project order", () => assert.deepEqual(searchProjects(data, "  "), data));
test("search is case-insensitive and prioritises titles over repeated summary terms", () => assert.equal(searchProjects(data, "REACT")[0].slug, "web"));
test("all query terms must match", () => assert.deepEqual(searchProjects(data, "react typescript").map((item) => item.slug), ["web"]));
test("C and C++ are distinct language queries", () => {
    assert.deepEqual(searchProjects(data, "C").map((item) => item.slug), ["c"]);
    assert.deepEqual(searchProjects(data, "C++").map((item) => item.slug), ["cpp"]);
});
test("unknown search returns no results", () => assert.deepEqual(searchProjects(data, "does-not-exist"), []));
test("duplicated query terms do not change ranking", () => assert.deepEqual(searchProjects(data, "react react"), searchProjects(data, "react")));


test("skill links require an exact, case-insensitive project tag", () => {
    assert.ok(hasProjectTag(data[0], " react "));
    assert.ok(!hasProjectTag(data[3], "React"));
    assert.ok(!hasProjectTag(data[1], "C"));
    assert.ok(!hasProjectTag(data[0], "Type"));
    assert.ok(!hasProjectTag(data[0], ""));
});
