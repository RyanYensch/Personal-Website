import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readdirSync } from "node:fs";
import { Careers } from "../src/content/careers/careers.ts";
import { courses } from "../src/content/courses/courses.ts";
import { skills } from "../src/content/skills/skills.ts";
import { logoLinks } from "../src/content/links/logoLink.ts";
import { projects } from "../src/content/projects/index.ts";
import { createSitemap } from "../scripts/sitemap.mjs";
import { courseKey } from "../src/pages/CoursesPage/courseData.ts";

const projectFiles = await Promise.all(readdirSync(new URL("../src/content/projects/", import.meta.url))
    .filter((file) => file.endsWith(".ts") && file !== "index.ts")
    .map(async (file) => Object.values(await import(`../src/content/projects/${file}`))[0]));

function checkAsset(path) {
    assert.ok(path.startsWith("/"), `${path} is not an absolute asset path`);
    assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), `Missing asset: ${path}`);
}

function checkUrl(url) {
    const parsed = new URL(url);
    assert.ok(["https:", "mailto:"].includes(parsed.protocol), `Unexpected protocol: ${url}`);
}

test("project slugs are unique and all project assets exist", () => {
    assert.equal(new Set(projects.map(({ slug }) => slug)).size, projects.length);
    for (const project of projects) {
        assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        if (project.coverImage) checkAsset(project.coverImage);
        for (const media of project.media ?? []) {
            checkAsset(media.src);
            if (media.poster) checkAsset(media.poster);
            if (media.type === "image") assert.ok(media.width > 0 && media.height > 0, `${media.src} needs dimensions`);
        }
        for (const url of Object.values(project.links ?? {})) checkUrl(url);
    }
});

test("career, course and contact assets and URL syntax are valid", () => {
    for (const career of Careers) {
        if (career.coverImage) checkAsset(career.coverImage);
        for (const url of Object.values(career.links ?? {})) checkUrl(url);
    }
    for (const course of courses) checkUrl(course.unswUrl);
    for (const link of logoLinks) { checkAsset(link.img); checkUrl(link.ref); }
});

test("every project has a sitemap entry and the sharing image exists", () => {
    const sitemap = createSitemap();
    for (const { slug } of projects) assert.ok(sitemap.includes(`<loc>https://ryan.yensch.com/projects/${slug}</loc>`), `Missing sitemap entry: ${slug}`);
    checkAsset("/social-preview.png");
});

test("project tags are non-empty and unique", () => {
    for (const project of projects) {
        assert.ok(project.tags.length > 0, `${project.slug} has no tags`);
        const normalised = project.tags.map((tag) => tag.trim().toLowerCase());
        assert.ok(normalised.every(Boolean), `${project.slug} has an empty tag`);
        assert.equal(new Set(normalised).size, normalised.length, `${project.slug} has duplicate tags`);
    }
});

test("project entries include their key frameworks and libraries", () => {
    const expected = {
        "ereuse-hacks-2026": ["Plasmo", "Tailwind CSS", "Express"],
        "freerooms": ["Next.js", "Redux Toolkit", "MongoDB", "Material UI"],
        "freerooms-scrapers": ["Catch2", "nlohmann/json"],
        "3dphysics": ["GLFW", "GLM", "Dear ImGui"],
        "gameswipe": ["Express", "PostgreSQL", "Vitest"],
        "spellcastsolver": ["Tkinter"],
        "motiondance": ["YOLO", "MediaPipe", "FastAPI", "Next.js", "Locust"],
        "homelab": ["Proxmox VE", "TrueNAS", "GitLab Runner", "Docker Compose", "Tailscale"],
    };
    for (const [slug, tags] of Object.entries(expected)) {
        const project = projects.find((item) => item.slug === slug);
        assert.ok(project, `Missing project: ${slug}`);
        for (const tag of tags) assert.ok(project.tags.includes(tag), `${slug} missing ${tag}`);
    }
});


test("all project files are registered exactly once", () => {
    assert.deepEqual(projects.map(({ slug }) => slug).sort(), projectFiles.map(({ slug }) => slug).sort());
});

test("sitemap generation includes new projects automatically", () => {
    assert.match(createSitemap([{ slug: "future-project" }]), /<loc>https:\/\/ryan\.yensch\.com\/projects\/future-project<\/loc>/);
    assert.ok(!createSitemap([]).includes("/projects/freerooms"));
});

test("course keys are unique and dates and marks are valid", () => {
    assert.equal(new Set(courses.map(courseKey)).size, courses.length);
    for (const course of courses) {
        assert.ok(Number.isInteger(course.year) && course.year >= 2000);
        assert.ok(Number.isInteger(course.term) && course.term >= 0);
        if (course.mark !== undefined) assert.ok(Number.isFinite(course.mark) && course.mark >= 0 && course.mark <= 100);
    }
});


test("career identities and homepage skills are unique", () => {
    const keys = Careers.map(({ title, employer, start }) => `${title}-${employer}-${start}`);
    assert.equal(new Set(keys).size, keys.length);
    const allSkills = Object.values(skills).flat().map((skill) => skill.trim().toLowerCase());
    assert.ok(allSkills.every(Boolean));
    assert.equal(new Set(allSkills).size, allSkills.length);
});


test("MotionDance has no deployment link and both infrastructure entries include Tailscale", () => {
    const motionDance = projects.find(({ slug }) => slug === "motiondance");
    const homelab = projects.find(({ slug }) => slug === "homelab");
    const labyrinth = Careers.find(({ employer }) => employer === "Labyrinth Escape Rooms");
    assert.ok(motionDance && homelab && labyrinth);
    assert.equal(motionDance.links?.deployment, undefined);
    assert.equal(motionDance.coverImage, "/branding/opencv-logo.svg");
    assert.equal(homelab.coverImage, "/branding/proxmox-logo.svg");
    assert.ok(homelab.tags.includes("Tailscale"));
    assert.ok(labyrinth.tags.includes("Tailscale"));
});
