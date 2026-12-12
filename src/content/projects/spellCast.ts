import type { Project } from "../../types/projects";

export const SpellCastSolver: Project = {
    slug: "spellcastsolver",
    title: "SpellCast Solver",
    summary:
        "A Python desktop tool that finds high-scoring moves on a SpellCast board.",
    tags: [
        "Python",
        "Tkinter",
        "Algorithms",
        "Search",
        "Game Solver"
    ],
    coverImage: "/spellcast.png",
    links: {
        github: "https://github.com/RyanYensch/SpellCastSolver"
    },
    sections: [
        {
            heading: "How it works",
            body:
                "The solver searches valid word paths and scores them using tile modifiers. The Tkinter interface lets users enter the board, assign bonus tiles and calculate moves with or without letter swaps."
        }
    ]
};
