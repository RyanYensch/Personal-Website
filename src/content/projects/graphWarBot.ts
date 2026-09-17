import type { Project } from "../../types/projects";

export const GraphWarBot: Project = {
    slug: "graph-war-bot",
    title: "Graph War Bot",
    summary:
        "An OpenCV bot that reads a Graphwar match, detects players and obstacles, then generates an equation for an attack path that can hit as many enemies as possible.",
    tags: [
        "Python",
        "OpenCV",
        "Computer Vision",
        "Pathfinding",
        "Algorithms",
        "Automation"
    ],
    coverImage: "/branding/graphwar-logo.png",
    coverImageVariant: "wide",
    featured: true,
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
            heading: "Overview",
            body:
                "Graph War Bot captures the Graphwar game window and uses OpenCV to interpret the current match. It identifies the active player, separates teammates from enemies, detects obstacles, and searches for a valid attack path."
        },
        {
            heading: "Computer Vision",
            body:
                "The image-processing pipeline converts the captured window to HSV, crops the game grid, and uses colour masks plus connected-component analysis to locate players, the current turn indicator, and solid obstacles. Pixel locations are converted back into Graphwar coordinates."
        },
        {
            heading: "Path and Equation Generation",
            body:
                "The bot evaluates forward-moving paths around inflated obstacle boundaries, scores them by the enemies they intersect, and converts the chosen waypoints into an absolute-value equation that can be entered into the game."
        },
        {
            heading: "Visual Output",
            body:
                "For debugging and demonstration, the result is drawn over the captured game grid so the selected route and detected hits can be checked visually before using the generated equation."
        }
    ]
};
