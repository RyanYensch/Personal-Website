import type { Project } from "../../types/projects";

export const TerminalVideo: Project = {
    slug: "terminalvideo",
    title: "Terminal Video Player",
    summary:
        "A C++ terminal video player that downloads a YouTube video, renders the frames directly inside the terminal using ANSI colour blocks, and plays the audio alongside it.",
    tags: [
        "C++",
        "OpenCV",
        "miniaudio",
        "yt-dlp",
        "Makefile",
        "ANSI Escape Codes",
        "Terminal",
        "Linux",
        "macOS",
        "Audio",
        "Video"
    ],
    coverImage: "/branding/konsole-logo.svg",
    featured: true,
    links: {
        github: "https://github.com/RyanYensch/Terminal-Video"
    },
    media: [
        {
            type: "image",
            src: "/projects/terminal-video/dvd-video.png",
            alt: "A red DVD logo rendered as coloured blocks inside a terminal",
            caption: "A YouTube video rendered directly inside the terminal with playback progress shown below."
        }
    ],
    sections: [
        {
            heading: "Overview",
            body:
                "This project is a command-line YouTube video player that lets a user watch videos directly inside their terminal. It downloads the video and audio tracks, converts each video frame into coloured terminal output, and plays the audio while the frames are rendered."
        },
        {
            heading: "Tech Stack",
            body:
                "The player is written in C++ and uses OpenCV for video loading, resizing, colour conversion, and frame access. Audio playback is handled with miniaudio, while yt-dlp is used to retrieve the YouTube video and audio files before playback begins. The project is built with a Makefile and includes an install script for setting up dependencies on supported systems."
        },
        {
            heading: "Terminal Rendering",
            body:
                "Each video frame is resized to fit the current terminal dimensions, converted into RGB values, and rendered using ANSI escape codes with coloured background blocks. The program also uses an alternate terminal screen and hides the cursor during playback so the experience feels closer to a dedicated terminal media player."
        },
        {
            heading: "Playback Behaviour",
            body:
                "The program downloads separate video and audio files, starts audio playback, then renders frames based on the video FPS while comparing video timing against the audio playback time. If the video falls behind the audio, frames can be skipped to help keep the two streams aligned. It also displays a simple progress bar and timestamp UI during playback."
        },
        {
            heading: "Why I Built It",
            body:
                "I built this as a systems-style project to experiment with media processing, terminal graphics, ANSI escape sequences, external command execution, timing, cleanup handling, and integrating C++ libraries. It was also a fun way to push the terminal beyond normal text output and turn it into a simple video display."
        }
    ]
};
