import type { Project } from "../../types/projects";

export const NfcBusinessCard: Project = {
    slug: "nfc-business-card",
    title: "NFC Business Card",
    summary:
        "A passive, wallet-sized PCB business card with a custom NFC antenna that opens my website and powers two red LEDs in the robot logo's eyes.",
    tags: [
        "PCB Design",
        "KiCad",
        "NFC",
        "Energy Harvesting",
        "Embedded Hardware",
        "Electronics"
    ],
    coverImage: "/branding/kicad-logo.svg",
    featured: true,
    links: {
        github: "https://github.com/RyanYensch/NFC_Business_Card",
        deployment: "https://ryan.yensch.com/nfc"
    },
    sections: [
        {
            heading: "Overview",
            body:
                "This project turns a standard wallet-sized PCB into an interactive business card. Tapping it with an NFC-capable phone opens a dedicated page on my website, while the card's robot artwork and illuminated eyes make the hardware itself part of the presentation."
        },
        {
            heading: "Passive NFC and Energy Harvesting",
            body:
                "The design uses an ST25DV04KC dynamic NFC tag and a custom PCB antenna. Energy harvested from the reader's NFC field powers two red 0603 LEDs, allowing the robot's eyes to light without a battery or external power source."
        },
        {
            heading: "Custom PCB Design",
            body:
                "I designed the schematic and board in KiCad, including the five-turn antenna footprint, NFC circuitry, LED current-limiting components, card outline, and custom robot-logo footprint. The NFC record points to ryan.yensch.com/nfc."
        },
        {
            heading: "Manufacturing Output",
            body:
                "The repository includes the complete KiCad project together with Gerber, drill, bill-of-materials, and component-placement files prepared for PCB assembly."
        }
    ]
};
