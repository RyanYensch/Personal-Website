import type { Project } from "../../types/projects";

export const TerminalVideo: Project = {
    slug: "terminalvideo",
    title: "Terminal Video Player",
    summary:
        "A C++ YouTube video player that renders frames as coloured blocks in the terminal while playing audio.",
    tags: [
        "C++",
        "OpenCV",
        "miniaudio",
        "yt-dlp",
        "Node.js",
        "Makefile",
        "ANSI Escape Codes",
        "Linux",
        "macOS",
        "Audio",
        "Video"
    ],
    coverImage: "/branding/konsole-logo.svg",
    links: {
        github: "https://github.com/RyanYensch/Terminal-Video"
    },
    media: [
        {
            type: "image",
            src: "/projects/terminal-video/dvd-video.png",
            width: 1908,
            height: 1023,
            alt: "A red DVD logo rendered as coloured blocks inside a terminal",
            caption: "A YouTube video rendered directly inside the terminal with playback progress shown below."
        }
    ],
    sections: [
        {
            heading: "Rendering",
            body:
                "OpenCV resizes frames to the terminal dimensions and converts them to RGB for rendering with ANSI background colours. The player uses the alternate terminal screen and hides the cursor during playback."
        },
        {
            heading: "Playback",
            body:
                "yt-dlp retrieves the audio and video files, and miniaudio plays the audio. The renderer compares frame timing with audio playback and skips frames when needed to stay in sync."
        }
    ]
};
