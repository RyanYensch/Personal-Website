import type { Project } from "../../types/projects";

export const GameSwipe: Project = {
    slug: "gameswipe",
    title: "GameSwipe",
    summary:
        "A swipe-based web app for deciding which Steam game to play with friends.",
    tags: [
        "In Progress",
        "TypeScript",
        "React",
        "Vite",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Zod",
        "Vitest",
        "Steam API"
    ],
    coverImage: "/game.png",
    links: {
        github: "https://github.com/Coding-Kitties-Club/GameSwipe"
    },
    sections: [
        {
            heading: "How it works",
            body:
                "Players connect their Steam libraries and swipe through a shared pool of games. The app finds matches when everyone agrees on a game. This is a collaborative work in progress."
        }
    ]
};
