import type { Project } from "../../types/projects";

export const EReuseHacks2026: Project = {
    slug: "ereuse-hacks-2026",
    title: "AI Detector Browser Extension",
    summary:
        "A UNIHACK 2026 team project that detects whether selected text or images on a webpage are likely to be AI-generated, using a Chrome extension backed by a TypeScript API server.",

    tags: [
        "TypeScript",
        "React",
        "Chrome Extension",
        "Express",
        "API Integration",
        "AI Detection",
        "Hackathon"
    ],

    coverImage: "/ai-detector.png",

    links: {
        github: "https://github.com/RyanYensch/eReuseHacks2026",
        doc: "https://devpost.com/software/ereuse-hacks"
    },

    sections: [
        {
            heading: "Overview",
            body:
                "This project was built for UNIHACK 2026 as a browser extension that helps users check whether content on a webpage is likely to be AI-generated. The extension supports both text and image detection, giving users a way to inspect content directly from their browser."
        },
        {
            heading: "Extension and Backend",
            body:
                "The project is split into a Chrome extension and a backend service. The extension handles browser interaction and user-facing results, while the backend wraps external AI-detection services behind a central API so private API keys are not exposed to the browser."
        },
        {
            heading: "My Contribution",
            body:
                "I worked on the TypeScript backend using Express, creating API endpoints that connected the extension to external detection services. I helped combine the different detection APIs into a single backend interface and linked the frontend to the backend so the extension could return results for both text and image inputs."
        },
        {
            heading: "API Integrations",
            body:
                "The backend integrates with Sapling for text AI detection and Sightengine for image AI detection. Keeping these services behind the backend made the project cleaner and avoided exposing private API credentials in the Chrome extension."
        },
        {
            heading: "Hackathon Workflow",
            body:
                "Because this was built during a hackathon, the project required fast teamwork, quick technical decisions, and clear division of responsibilities. I also contributed to project documentation, GitHub issue tracking, and pull request review to keep the team moving."
        },
        {
            heading: "What I Learned",
            body:
                "This project gave me more experience building API-backed browser tools, handling third-party API integrations, and working in a fast-paced team environment. It also helped me think more carefully about where sensitive logic and credentials should live in a browser extension architecture."
        }
    ]
};