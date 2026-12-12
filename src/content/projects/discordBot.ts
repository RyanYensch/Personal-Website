import type { Project } from "../../types/projects";

export const DiscordBot: Project = {
    slug: "ereuse-discord-bot",
    title: "eReuse Discord Bot",
    summary:
        "A Discord bot for the eReuse volunteer community.",
    tags: [
        "Python",
        "discord.py",
        "Pillow",
        "aiohttp",
        "Requests",
        "Beautiful Soup",
        "mcstatus",
        "mcrcon",
        "Discord Bot",
        "Automation"
    ],
    coverImage: "/ereuse-logo.png",
    links: {
        github: "https://github.com/eReuse-Arc/discord-bot"
    },
    sections: [
        {
            heading: "Implementation",
            body:
                "The Python bot uses separate cogs, helper modules and data files to organise server management and automation features."
        }
    ]
};
