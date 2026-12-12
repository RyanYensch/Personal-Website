import type { Project } from "../../types/projects";

export const Physics3D: Project = {
    slug: "3dphysics",
    title: "3D Physics",
    summary:
        "An experimental 3D physics simulator written in C++ and OpenGL.",
    tags: [
        "In Progress",
        "C++",
        "OpenGL",
        "GLFW",
        "GLM",
        "Dear ImGui",
        "Makefile",
        "Linux",
        "Physics Simulation"
    ],
    coverImage: "/opengl.webp",
    links: {
        github: "https://github.com/RyanYensch/3DPhysics"
    },
    sections: [
        {
            heading: "Simulation",
            body:
                "I am experimenting with object motion, forces and interactions between bodies. The simulator includes a free-fly camera, pause controls and a Dear ImGui panel for adding objects."
        }
    ]
};
