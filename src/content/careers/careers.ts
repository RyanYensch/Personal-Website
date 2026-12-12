import type { Career } from "../../types/career";

export const Careers: Career[] = [
    {
        title: "Junior Programmer / Technical Build Technician",
        employer: "Labyrinth Escape Rooms",
        start: "April 2026",
        end: "Present",
        summary:
            "I design PCBs, write embedded firmware and develop the software and infrastructure that run escape rooms.",
        coverImage: "/labyrinth-logo.png",
        tags: ["C", "C++", "Python", "TypeScript", "JavaScript", "KiCad", "PCB Design", "ESP32", "Arduino", "PlatformIO", "Raspberry Pi", "MQTT", "Mosquitto", "Node-RED", "QLab", "OSC", "Preact", "Vite", "Bun", "GStreamer", "Linux", "systemd", "Docker", "Nginx", "Tailscale", "Ethernet", "TCP/IP", "USB Serial", "GitHub Actions"],
        points: [
            "Design custom PCBs and embedded electronics in KiCad, including ESP32-based controllers, physical control interfaces and breakout boards; prototype, solder and debug hardware.",
            "Develop reusable C/C++ firmware for ESP32 and Arduino devices, including hardware abstraction, GPIO, peripheral drivers, MQTT messaging and recovery from network interruptions.",
            "Build MQTT-based room control systems with Mosquitto and Node-RED, integrating QLab show control over OSC for coordinated audio, video and interactive effects.",
            "Develop TypeScript and Preact interfaces for game masters, including room control, live camera monitoring and integration with USB-connected physical controls.",
            "Build Python services for Raspberry Pi media playback and Linux-based workstations, using GStreamer, Chromium, systemd and serial communication.",
            "Configure and maintain Linux servers, Docker deployments, networking, reverse proxies, Tailscale remote access and automated builds; troubleshoot connectivity, device failures and service reliability.",
            "Maintain existing puzzle electronics, wiring and control software, and test new hardware and software before introducing them to live systems.",
        ],
        category: "work",
    },
    {
        title: "eReuse Officer",
        employer: "Arc - UNSW Student Life",
        start: "December 2024",
        end: "August 2026",
        summary:
            "Managed volunteers refurbishing donated technology for people and institutions in need.",
        coverImage: "/ereuse-logo.png",
        tags: ["Leadership", "Project Coordination", "Technical Troubleshooting", "Communication"],
        points: [
            "Coordinated hardware refurbishment and volunteer teams.",
            "Improved intake and testing procedures.",
            "Documented processes for new volunteers.",
        ],
        category: "work",
    },

    {
        title: "Lead Coding Instructor",
        employer: "CODE4FUN",
        start: "October 2024",
        end: "Present",
        summary:
            "Taught Scratch and Python to primary and secondary students.",
        coverImage: "/code4fun.png",
        tags: ["Teaching", "Problem Solving", "Python", "Communication"],
        points: [
            "Designed lessons for different skill levels.",
            "Helped students debug their programs and assessed their progress.",
        ],
        category: "work",
    },

    {
        title: "Mathematics Tutor",
        employer: "Self Employed",
        start: "February 2023",
        end: "December 2023",
        summary:
            "Tutored high school advanced mathematics, including algebra and calculus.",
        coverImage: "/math-logo.png",
        tags: ["Tutoring", "Analytical Thinking", "Communication", "Problem Solving"],
        points: [
            "Prepared individual lesson plans and provided targeted practice and feedback.",
        ],
        category: "work",
    },

    {
        title: "Receptionist, Swim Instructor, Lifeguard",
        employer: "SwimTech Albury",
        start: "March 2021",
        end: "December 2023",
        summary:
            "Worked across swim instruction, pool safety and reception.",
        coverImage: "/swimtech.png",
        tags: ["Customer Service", "Safety", "Instruction", "Responsibility"],
        points: [
            "Taught swimming to different age groups.",
            "Maintained pool safety as a certified lifeguard.",
            "Handled front-desk operations and customer enquiries.",
        ],
        category: "work",
    },


    {
        title: "Bachelor of Engineering (Robotics and Mechatronics) (Honours)",
        employer: "UNSW Sydney",
        start: "February 2024",
        end: "Present",
        summary:
            "Mechanics, mathematical modelling, engineering systems and design.",

        coverImage: "/unswengineering-logo.jpg",
        tags: ["Double Degree", "Engineering Principles", "Mathematics", "Systems Design", "Technical Analysis", "Dean's Honours List"],
        points: [
            "Multidisciplinary engineering design and testing projects.",
        ],
        category: "education",
    },

    {
        title: "Bachelor of Computer Science (Security)",
        employer: "UNSW Sydney",
        start: "February 2024",
        end: "Present",
        summary:
            "Software development, computing systems and security engineering.",
        coverImage: "/unswengineering-logo.jpg",
        tags: ["Double Degree", "Software Development", "Data Structures", "Algorithms", "Security", "Computer Systems", "Dean's Honours List"],
        points: [
            "Coursework in data structures, algorithms, hardware abstraction and secure system design.",
            "Practical programming assignments and team projects.",
        ],
        category: "education",
    },

    {
        title: "Higher School Certificate (NSW)",
        employer: "Albury High School",
        start: "January 2018",
        end: "December 2023",
        summary:
            "Graduated on the HSC Distinguished Achievers List.",
        coverImage: "/alburyhighschool.png",
        tags: ["Mathematics", "Software Design", "Physics", "Chemistry", "Engineering", "Software", "English"],
        points: [
            "Mathematics Advanced, Mathematics Extension, Engineering Studies, Software Design & Development, Physics, Chemistry and English Advanced.",
        ],
        category: "education",
    },

    {
        title: "OWR Software Subcommittee Member",
        employer: "UNSW BLUEsat",
        start: "November 2026",
        end: "Present",
        summary: "Software development for the OWR rover.",
        coverImage: "/bluesat.webp",
        tags: ["Rust", "ROS", "STM32"],
        points: [],
        category: "leadership",
    },

    {
        title: "Freerooms Web Director",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "November 2025",
        end: "December 2026",
        summary:
            "Led development of the Freerooms web application for UNSW students.",
        coverImage: "/freerooms.webp",
        tags: ["React", "Next.js", "TypeScript", "Node.js", "Express", "Leadership"],
        points: [
            "Directed full-stack design and architecture.",
            "Built and integrated room availability APIs.",
            "Worked with other teams on the roadmap and reviewed code contributions.",
        ],
        category: "leadership",
    },

    {
        title: "Clash Royale Events Subcommittee Member",
        employer: "UNSW Clash Royale Society",
        start: "January 2026",
        end: "May 2026",
        summary:
            "Co-organised monthly Clash Royale tournaments for UNSW students.",
        coverImage: "/clash-royale-society.png",
        tags: ["Events Management", "Community Engagement", "Teamwork"],
        points: [
            "Managed tournament brackets and scoring and collaborated with other student groups.",
        ],
        category: "leadership",
    },

    {
        title: "Freerooms Subcommittee Member",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "September 2025",
        end: "December 2025",
        summary:
            "Contributed to development and maintenance of Freerooms.",
        coverImage: "/freerooms.webp",
        tags: ["React", "Next.js", "TypeScript", "Open Source", "Team Collaboration"],
        points: [
            "Built a website scraper to discover new study spaces on campus.",
            "Worked with the team on feature planning, code reviews and backend API integration.",
        ],
        category: "leadership",
    },

    {
        title: "DevSoc Software Development Training Program Trainee",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "May 2025",
        end: "August 2025",
        summary:
            "Completed DevSoc’s software development training program.",
        coverImage: "/devsoc-logo.png",
        tags: ["React", "TypeScript", "Git", "Teamwork", "Agile"],
        points: [
            "Practised Git, code review, TypeScript, React and Express.",
            "Built When2Eat, a group decision-making web app for where and when to eat.",
        ],
        category: "leadership",
    },

    {
        title: "eReuse Volunteer",
        employer: "Arc - UNSW Student Life",
        start: "August 2024",
        end: "December 2024",
        summary:
            "Tested and refurbished donated hardware with eReuse.",
        coverImage: "/ereuse-logo.png",
        tags: ["Technology", "leadership", "Hardware", "Teamwork"],
        points: [
            "Helped promote the initiative within the student community.",
        ],
        category: "leadership",
    },
    {
        title: "Optiver FutureFocus Program",
        employer: "Optiver",
        start: "May 2026",
        end: "May 2026",
        summary:
            "A technical program covering options trading, market making and low-latency systems.",

        coverImage: "/optiver-logo.svg",

        tags: [
            "Trading",
            "Systems Design",
            "Python",
            "Data Structures",
            "Low Latency",
            "Quantitative Finance"
        ],

        points: [
            "Explored FPGAs, automated traders and exchange infrastructure.",
            "Built burst control for a simulated trading system.",
            "Implemented an end-to-end exchange system in Python with a partner over two days, including TCP communication, authentication, order and information books, risk and exchange logic.",
            "Considered race conditions and designed exchange actions for worst-case O(log n), with most operations O(1).",
            "Solved trading, probability and decision-making problems.",
        ],

        category: "professional",
    },
    {
        title: "Faculty of Engineering Dean's Honours List",
        employer: "UNSW Sydney",
        start: "2024",
        end: "2025",
        summary:
            "Recognised in 2024 and 2025.",
        coverImage: "/unswengineering-logo.jpg",
        tags: ["Academic Achievement", "Engineering", "Dean's Honours List", "UNSW"],
        points: [],
        links: {
            official: "https://www.unsw.edu.au/engineering/student-life/prizes-awards/deans-honours-list-deans-award-recipients-archive",
        },
        category: "awards",
    },
];
