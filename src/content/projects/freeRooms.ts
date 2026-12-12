import type { Project } from "../../types/projects";

export const FreeRooms: Project = {
    slug: "freerooms",
    title: "Freerooms",
    summary:
        "A DevSoc web application for finding vacant rooms on the UNSW campus.",
    tags: [
        "TypeScript",
        "React",
        "Next.js",
        "Material UI",
        "Redux Toolkit",
        "React Native",
        "Node.js",
        "Express",
        "MongoDB",
        "GraphQL",
        "Zod",
        "Mapbox",
        "Docker",
        "Jest",
        "REST APIs",
        "CSS"
    ],
    coverImage: "/freerooms.webp",
    featured: true,
    links: {
        github: "https://github.com/devsoc-unsw/freerooms",
        deployment: "https://freerooms.devsoc.app"
    },
    sections: [
        {
            heading: "My contribution",
            body:
                "As Freerooms web director, I contributed to the frontend and backend, including the landing page redesign, multi-select booking filters and individual booking pages."
        },
        {
            heading: "Application",
            body:
                "Students can search rooms and buildings, view availability and room timetables, filter bookings and find available rooms on a campus map."
        }
    ]
};
