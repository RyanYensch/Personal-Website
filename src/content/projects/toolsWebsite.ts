import type { Project } from "../../types/projects";

export const ToolsWebsite: Project = {
    slug: "toolswebsite",
    title: "Tools Website",
    summary:
        "A collection of browser-based developer tools hosted at tools.yensch.com, built to make common formatting, encoding, security, text, time, and design tasks quick to use in one place.",
    tags: [
        "React",
        "TypeScript",
        "Vite",
        "React Router",
        "Lucide",
        "Cloudflare",
        "Wrangler",
        "CSS",
        "Frontend",
        "Web Tools"
    ],
    coverImage: "/React-icon.png",
    featured: true,
    links: {
        github: "https://github.com/RyanYensch/Tools-Website",
        deployment: "https://tools.yensch.com"
    },
    sections: [
        {
            heading: "Overview",
            body:
                "This project is a dedicated tools website for quick developer utilities that run in the browser. I built it as a practical companion site where common tasks like formatting JSON, testing regex, encoding URLs, previewing Markdown, converting colours, and comparing text can be done without needing to search for separate tools each time."
        },
        {
            heading: "Tech Stack",
            body:
                "The site is built with React and TypeScript using Vite, with routing handled through React Router. It also uses Lucide icons, custom CSS, and Cloudflare Wrangler scripts for previewing and deploying the production build."
        },
        {
            heading: "Included Tools",
            body:
                "The website currently includes tools for text comparison, regex testing, Base64 encoding and decoding, JWT encoding and decoding, SQL injection query visualisation, JSON formatting and validation, Unix timestamp conversion, URL encoding and decoding, Markdown previewing, and colour conversion between formats such as HEX, RGB, and HSL."
        },
        {
            heading: "Design & User Experience",
            body:
                "The interface is designed around reusable tool pages, a consistent navigation layout, glass-style cards, a dark visual theme, and a shared background system. The goal was to make each tool feel part of the same website while still giving each page enough space for its own controls and output."
        },
        {
            heading: "Why I Built It",
            body:
                "I wanted a project that was useful beyond just demonstrating frontend skills. Building this gave me practice with React component structure, TypeScript utility logic, routing, form-heavy interfaces, validation, responsive layouts, and deployment workflows while also producing a site I can keep expanding with new tools over time."
        }
    ]
};