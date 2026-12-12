import type { Project } from "../../types/projects";

export const EReuseHacks2026: Project = {
    slug: "ereuse-hacks-2026",
    title: "AI Detector Browser Extension",
    summary:
        "A Chrome extension built at UNIHACK 2026 to check whether selected text and images are likely to be AI-generated.",

    tags: [
        "TypeScript",
        "React",
        "Plasmo",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "Axios",
        "Chrome Extension",
        "REST APIs",
        "Sapling",
        "Sightengine",
        "AI Detection"
    ],

    coverImage: "/ai-detector.png",

    links: {
        github: "https://github.com/RyanYensch/eReuseHacks2026",
        doc: "https://devpost.com/software/ereuse-hacks"
    },

    sections: [
        {
            heading: "My contribution",
            body:
                "I built TypeScript and Express API endpoints for Sapling text detection and Sightengine image detection, connected them to the extension and contributed to documentation and pull request reviews."
        },
        {
            heading: "Architecture",
            body:
                "The Plasmo extension handles browser interactions and displays results. API credentials stay on the backend rather than being exposed to the extension."
        }
    ]
};
