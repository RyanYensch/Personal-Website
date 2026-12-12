import type { Project } from "../../types/projects";

export const CodingEscapeRoom: Project = {
    slug: "coding-escape-room",
    title: "Coding Escape Room",
    summary:
        "A desktop escape room game where players solve programming challenges to unlock files, computers and doors.",

    tags: [
        "Python",
        "Tkinter",
        "C++",
        "HTML",
        "CSS",
        "JavaScript",
        "screeninfo",
        "Game Development",
        "Algorithms"
    ],

    coverImage: "/lock.png",

    links: {
        github: "https://github.com/RyanYensch/CodingEscapeRoom"
    },

    sections: [
        {
            heading: "Game design",
            body:
                "The Python and Tkinter interface simulates a computer desktop with files, notes, locked screens and terminals. Players solve LeetCode-inspired C++ challenges to progress."
        },
        {
            heading: "Results",
            body:
                "The game tracks completion time and other statistics and generates an HTML results page with JavaScript and CSS."
        }
    ]
};
