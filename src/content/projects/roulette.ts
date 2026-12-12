import type { Project } from "../../types/projects";

export const RouletteSimulator: Project = {
    slug: "roulette-simulator",
    title: "Roulette Simulator",
    summary:
        "A Python desktop roulette simulator.",

    tags: [
        "Python",
        "Tkinter",
        "GUI",
        "Simulation",
        "Game Development"
    ],

    coverImage: "/roulette.png",

    links: {
        github: "https://github.com/RyanYensch/Roulette"
    },

    sections: [
        {
            heading: "Implementation",
            body:
                "The application generates random spin outcomes, evaluates bets and updates the game state in a Tkinter interface."
        }
    ]
};
