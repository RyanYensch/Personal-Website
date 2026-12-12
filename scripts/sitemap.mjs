import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { projects } from "../src/content/projects/index.ts";
import { Careers } from "../src/content/careers/careers.ts";
import { courses } from "../src/content/courses/courses.ts";
import { skills } from "../src/content/skills/skills.ts";

import { siteOrigin as origin, pages, projectPath } from "../src/content/site/metadata.ts";

const introduction = "Personal portfolio of Ryan Yensch, a mechatronics engineering and computer science student at UNSW.";
const markdownLabel = (value) => value.replace(/[\\[\]]/g, "\\$&");
const markdownLink = (title, path) => `[${markdownLabel(title)}](${origin}${path})`;

export function createSitemap(items = projects) {
    const paths = [...pages.map(({ path }) => path), ...items.map(projectPath).sort()];
    const entries = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

export function createLlms(items = projects) {
    return [
        "# Ryan Yensch", "", `> ${introduction}`, "",
        "## Portfolio", "",
        `- ${markdownLink("Portfolio text", "/llms-full.txt")}: Project details, career, skills and course descriptions in plain text.`,
        ...pages.map(({ title, path, summary }) => `- ${markdownLink(title, path)}: ${summary}`),
        "", "## Projects", "",
        ...items.map((project) => `- ${markdownLink(project.title, projectPath(project))}: ${project.summary}`),
        "",
    ].join("\n");
}

export function createLlmsFull({ projectItems = projects, careerItems = Careers, courseItems = courses, skillGroups = skills } = {}) {
    const lines = [
        "# Ryan Yensch", "", introduction, "", `Website: ${origin}/`, "",
        "## Projects", "",
    ];
    for (const project of projectItems) {
        lines.push(`### ${markdownLink(project.title, projectPath(project))}`, "", project.summary, "", `Technologies: ${project.tags.join(", ")}`, "");
        for (const { heading, body } of project.sections ?? []) lines.push(`#### ${heading}`, "", body, "");
        for (const [label, url] of Object.entries(project.links ?? {})) lines.push(`- [${label}](${url})`);
        lines.push("");
    }
    lines.push("## Career", "");
    for (const career of careerItems) {
        const dates = career.start === career.end ? career.start : `${career.start} to ${career.end}`;
        lines.push(`### ${career.title}`, "", `${career.employer} (${dates})`, "", career.summary, "");
        for (const point of career.points) lines.push(`- ${point}`);
        if (career.points.length) lines.push("");
        if (career.tags.length) lines.push(`Technologies and skills: ${career.tags.join(", ")}`, "");
    }
    lines.push("## Technologies and skills", "");
    for (const [category, items] of Object.entries(skillGroups)) lines.push(`- ${category}: ${items.join(", ")}`);
    lines.push("", "## Courses", "", `See ${origin}/courses for the course records.`, "");
    for (const course of [...courseItems].sort((a, b) => a.year - b.year || a.term - b.term)) {
        lines.push(`- [${course.code} ${markdownLabel(course.name)}](${course.unswUrl}) (${course.year}, Term ${course.term}): ${course.description}`);
    }
    return `${lines.join("\n").trimEnd()}\n`;
}

export function discoveryFiles() {
    return { "sitemap.xml": createSitemap(), "llms.txt": createLlms(), "llms-full.txt": createLlmsFull() };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    for (const [filename, content] of Object.entries(discoveryFiles())) {
        writeFileSync(new URL(`../public/${filename}`, import.meta.url), content);
    }
}
