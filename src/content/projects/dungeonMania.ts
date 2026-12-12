import type { Project } from "../../types/projects";

export const DungeonMania: Project = {
    slug: "dungeonmania",
    title: "Dungeon Mania",
    summary:
        "A Java dungeon game engine developed for UNSW COMP2511.",

    tags: [
        "Java",
        "OOP",
        "Design Patterns",
        "Dijkstra",
        "Prim’s Algorithm",
        "Game Engine",
        "Testing",
        "Git",
        "Algorithms"
    ],

    coverImage: "/player-right.png",

    sections: [
        {
            heading: "Game engine",
            body:
                "The engine handles movement, combat, crafting, potions, portals, switches and bombs through discrete game ticks. Strategy, Factory, Composite and State patterns organise the entity and goal logic."
        },
        {
            heading: "Algorithms and extensions",
            body:
                "Dijkstra’s algorithm handles enemy pathfinding, including variable terrain costs. Other extensions include saving game state, time travel, procedural dungeon generation using randomised Prim’s algorithm and logic circuits."
        },
        {
            heading: "Testing",
            body:
                "The team used unit, integration and system tests alongside Git, merge requests and code reviews."
        }
    ]
};
