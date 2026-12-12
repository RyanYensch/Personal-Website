import type { Project } from "../../types/projects";

export const ToolsWebsite: Project = {
    slug: "toolswebsite",
    title: "Tools Website",
    summary:
        "A collection of browser-based developer utilities at tools.yensch.com.",
    tags: [
        "React",
        "TypeScript",
        "Vite",
        "React Router",
        "Lucide",
        "Cloudflare",
        "Wrangler",
        "CSS"
    ],
    coverImage: "/React-icon.png",
    links: {
        github: "https://github.com/RyanYensch/Tools-Website",
        deployment: "https://tools.yensch.com"
    },
    sections: [
        {
            heading: "Tools",
            body:
                "Includes text comparison, regex testing, Base64 and JWT tools, SQL injection query visualisation, JSON formatting, timestamp and URL conversion, Markdown previews and colour conversion."
        }
    ]
};
