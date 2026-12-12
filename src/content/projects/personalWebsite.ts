import type { Project } from "../../types/projects";

export const PersonalWebsite: Project = {
    slug: "personalwebsite",
    title: "Personal Website",
    summary:
        "The portfolio you are viewing now, built with React and TypeScript.",
    tags: [
        "React",
        "TypeScript",
        "Vite",
        "React Router",
        "Lucide",
        "CSS",
        "Canvas API",
        "Cloudflare Workers",
        "Wrangler"
    ],
    coverImage: "/branding/ryan-logo.svg",
    featured: true,
    links: {
        github: "https://github.com/RyanYensch/Personal-Website",
        deployment: "https://ryan.yensch.com"
    },
    sections: [
        {
            heading: "Design",
            body:
                "I built the interactive canvas star background and the swipeable 3D course carousel. The site uses shared CSS variables and local TypeScript content files for projects, coursework and career information."
        }
    ]
};
