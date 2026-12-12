import type { Project } from "../../types/projects";

export const Toohak: Project = {
    slug: "toohak",
    title: "Toohak",
    summary:
        "A multiplayer quiz platform backend developed for UNSW COMP1531.",

    tags: [
        "TypeScript",
        "Node.js",
        "Express",
        "REST APIs",
        "Jest",
        "Git",
        "CI/CD",
        "Authentication"
    ],

    coverImage: "/kahoot.png",

    sections: [
        {
            heading: "Backend",
            body:
                "The Express API handles authentication, quiz management, player sessions and gameplay. The project also uses persistent storage, hashed passwords and session identifiers."
        },
        {
            heading: "Testing",
            body:
                "The team used test-first development, black-box tests, CI, linting and merge requests. I received a final course mark of 100."
        }
    ]
};
