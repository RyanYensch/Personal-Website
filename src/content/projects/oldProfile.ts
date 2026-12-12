import type { Project } from "../../types/projects";

export const ProfileWebsite: Project = {
    slug: "profile-website",
    title: "Old Profile Website",
    summary:
        "An earlier portfolio website built around an “opposites attract” design theme.",
    tags: [
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub Pages",
        "UI Design"
    ],
    coverImage: "/magnet.png",
    links: {
        github: "https://github.com/RyanYensch/Profile",
        deployment: "https://ryanyensch.github.io/Profile/"
    },
    sections: [
        {
            heading: "Design",
            body:
                "I experimented with contrasting colours, dark and light layouts and structured versus free-form elements using HTML, CSS and JavaScript."
        }
    ]
};
