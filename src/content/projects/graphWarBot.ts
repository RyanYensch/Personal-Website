import type { Project } from "../../types/projects";

export const GraphWarBot: Project = {
    slug: "graph-war-bot",
    title: "Graph War Bot",
    summary:
        "A bot that reads a Graphwar match and generates an equation for an attack path around obstacles.",
    tags: [
        "Python",
        "OpenCV",
        "Computer Vision",
        "Pathfinding",
        "Algorithms"
    ],
    coverImage: "/branding/graphwar-logo.png",
    coverImageVariant: "wide",
    links: {
        github: "https://github.com/RyanYensch/Graph-War-Bot"
    },
    media: [
        {
            type: "video",
            src: "/projects/graph-war/many-player-test.mp4",
            poster: "/projects/graph-war/cover.jpg",
            alt: "Graph War Bot analysing a match with many players",
            caption: "Many-player test showing the generated attack path and equation."
        },
        {
            type: "video",
            src: "/projects/graph-war/two-enemy-test.mp4",
            poster: "/projects/graph-war/cover.jpg",
            alt: "Graph War Bot analysing a match with two enemies",
            caption: "Two-enemy test demonstrating player, obstacle, and path detection."
        }
    ],
    sections: [
        {
            heading: "Computer vision",
            body:
                "The bot converts the captured game window to HSV, uses colour masks and connected-component analysis to locate players and obstacles, then maps pixel locations to game coordinates."
        },
        {
            heading: "Path generation",
            body:
                "It evaluates forward-moving paths around obstacles, scores them by enemy intersections and converts the selected waypoints into an absolute-value equation."
        }
    ]
};
