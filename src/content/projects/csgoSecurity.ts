import type { Project } from "../../types/projects";

export const CSGOSecurityProject: Project = {
    slug: "csgo-security-project",
    title: "CS:GO Security Research Project",
    summary:
        "A COMP6841 security research project investigating game modifications, process memory and rendering overlays.",
    tags: [
        "C++",
        "MinHook",
        "Dear ImGui",
        "Security",
        "Reverse Engineering",
        "Memory Hooking",
        "Windows"
    ],
    coverImage: "/csgo.png",
    sections: [
        {
            heading: "Research",
            body:
                "I explored game internals using C++, MinHook and ImGui as part of my security coursework. This project was for academic research, not for use in online matches."
        }
    ]
};
