import type { Project } from "../../types/projects";

export const NfcBusinessCard: Project = {
    slug: "nfc-business-card",
    title: "NFC Business Card",
    summary:
        "A passive PCB business card that opens my website and lights the robot logo’s eyes when tapped with a phone.",
    tags: [
        "KiCad",
        "PCB Design",
        "NFC",
        "ST25DV04KC",
        "Energy Harvesting",
        "Electronics",
        "Embedded Hardware"
    ],
    coverImage: "/branding/kicad-logo.svg",
    featured: true,
    links: {
        github: "https://github.com/RyanYensch/NFC_Business_Card",
        deployment: "https://ryan.yensch.com/nfc"
    },
    sections: [
        {
            heading: "Hardware",
            body:
                "I designed the schematic and wallet-sized board in KiCad, including the five-turn PCB antenna, ST25DV04KC NFC tag and two red 0603 LEDs. The LEDs use energy harvested from the reader, so the card needs no battery."
        },
        {
            heading: "Manufacturing",
            body:
                "The repository contains the KiCad project, Gerbers, drill files, bill of materials and component placement files."
        }
    ]
};
