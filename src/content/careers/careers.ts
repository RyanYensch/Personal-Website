import type { Career } from "../../types/career";

export const Careers: Career[] = [
    {
        title: "Junior Programmer / Technical Build Technician",
        employer: "Labyrinth Escape Rooms",
        start: "April 2026",
        end: "Present",
        summary:
            "Technical creative role building and maintaining escape room systems, combining embedded hardware, IoT infrastructure, electronics, networking, theatre control software, and frontend tools for gamemaster operation.",
        coverImage: "/labyrinth-logo.png",
        tags: ["Embedded Systems", "Arduino", "Raspberry Pi", "MQTT", "Node-RED", "Frontend Development"],
        points: [
            "Designed electrical components and control systems for interactive escape room puzzles.",
            "Developed system architectures for new escape room infrastructure using Raspberry Pi, Arduino, and ESP-based devices.",
            "Integrated IoT communication systems using Mosquitto MQTT brokers for real-time puzzle and device coordination.",
            "Built and maintained Node-RED flows to manage puzzle logic, event automation, and gamemaster interactions.",
            "Integrated room systems with QLab theatre software for synchronised lighting, sound, and show-control effects.",
            "Developed frontend tools and dashboards for gamemaster monitoring and live control of room systems.",
            "Diagnosed and repaired existing puzzles, embedded devices, wiring, and interactive control systems.",
            "Performed soldering, hardware assembly, and prototyping for custom electronic puzzle components.",
            "Worked across networking, C/C++, microcontrollers, and live-system reliability constraints to deliver robust player experiences.",
        ],
        category: "work",
    },
    {
        title: "eReuse Officer",
        employer: "Arc - UNSW Student Life",
        start: "December 2024",
        end: "August 2026",
        summary:
            "Coordinated and managed the eReuse volunteer group, focusing on refurbishing donated technology for individuals and institutions in need.",
        coverImage: "/ereuse-logo.png",
        tags: ["Leadership", "Project Coordination", "Technical Troubleshooting", "Communication"],
        points: [
            "Led planning and execution of complex refurbishment workflows for donated hardware.",
            "Coordinated volunteer teams using effective communication and task delegation.",
            "Streamlined intake/testing procedures to improve refurbishment throughput.",
            "Documented standard procedures improving onboarding for new volunteers.",
        ],
        category: "work",
    },

    {
        title: "Lead Coding Instructor",
        employer: "CODE4FUN",
        start: "October 2024",
        end: "Present",
        summary:
            "Tutored fundamental programming skills using Scratch and Python to primary and secondary students, while providing personalised technical support.",
        coverImage: "/code4fun.png",
        tags: ["Teaching", "Problem Solving", "Python", "Communication"],
        points: [
            "Designed interactive coding lessons tailored to student skill levels.",
            "Explained complex programming constructs in accessible terms.",
            "Supported debugging and problem solving during class exercises.",
            "Assessed student progress and provided guidance to improve project outcomes.",
        ],
        category: "work",
    },

    {
        title: "Mathematics Tutor",
        employer: "Self Employed",
        start: "February 2023",
        end: "December 2023",
        summary:
            "Privately tutored mathematics students, creating tailored lesson plans to boost academic performance and confidence.",
        coverImage: "/math-logo.png",
        tags: ["Tutoring", "Analytical Thinking", "Communication", "Problem Solving"],
        points: [
            "Developed personalised lesson plans for high school advanced mathematics.",
            "Explained complex topics such as algebra and calculus in simple terms.",
            "Improved student outcomes through targeted practice and feedback.",
            "Adapted teaching style to each student's learning pace and goals.",
        ],
        category: "work",
    },

    {
        title: "Receptionist, Swim Instructor, Lifeguard",
        employer: "SwimTech Albury",
        start: "March 2021",
        end: "December 2023",
        summary:
            "Performed multiple roles involving customer interaction, safety oversight, and swim instructing.",
        coverImage: "/swimtech.png",
        tags: ["Customer Service", "Safety", "Instruction", "Responsibility"],
        points: [
            "Delivered swim instruction to diverse age groups.",
            "Maintained pool safety as a certified lifeguard.",
            "Handled front-desk operations and customer enquiries.",
            "Collaborated with team members to maintain quality service.",
        ],
        category: "work",
    },


    {
        title: "Bachelor of Engineering (Robotics and Mechatronics) (Honours)",
        employer: "UNSW Sydney",
        start: "February 2024",
        end: "Present",
        summary:
            "Undergraduate engineering degree at UNSW, developing core technical, analytical and system design skills in mathematics, physics, and engineering fundamentals.",

        coverImage: "/unswengineering-logo.jpg",
        tags: ["Double Degree", "Engineering Principles", "Mathematics", "Systems Design", "Technical Analysis", "Deans List"],
        points: [
            "Studying engineering fundamentals including mechanics, systems and design thinking.",
            "Applied creative problem solving to complex technical challenges.",
            "Collaborating on multidisciplinary engineering team projects.",
            "Building strong foundations in quantitative modelling and analysis.",
            "Practicing structured approaches to designing and testing engineered systems.",
        ],
        category: "education",
    },

    {
        title: "Bachelor of Computer Science (Security)",
        employer: "UNSW Sydney",
        start: "February 2024",
        end: "Present",
        summary:
            "Undergraduate computer science degree with a focus on security engineering, software development and computing systems. Core subjects include algorithms, programming and secure system design.",
        coverImage: "/unswengineering-logo.jpg",
        tags: ["Double Degree", "Software Development", "Data Structures", "Algorithms", "Security", "Computer Systems", "Deans List"],
        points: [
            "Completed coursework in programming languages, data structures and algorithms.",
            "Explored computing systems from hardware abstraction to application layers.",
            "Studied secure system design and defensive coding practices.",
            "Participated in practical coding assignments and team development projects.",
            "Applied analytical thinking to real software engineering challenges.",
        ],
        category: "education",
    },

    {
        title: "Higher School Certificate (NSW)",
        employer: "Albury High School",
        start: "January 2018",
        end: "December 2023",
        summary:
            "Completed the New South Wales Higher School Certificate with a strong focus on mathematics and STEM subjects.",
        coverImage: "/alburyhighschool.png",
        tags: ["Mathematics", "Software Design", "Physics", "Chemistry", "Engineering", "Software", "English"],
        points: [
            "Graduated on the HSC Distinguished Achievers List",
            "Completed the courses: Mathematics Advanced, Mathematics Extension, Engineering Studies, Software Design & Development, Physics, Chemistry, English Advanced.",
            "Built core analytical, computation, and problem-solving abilities across STEM disciplines.",
            "Developed foundational software logic and design skills through Software Design & Development coursework.",
            "Applied mathematical reasoning to advanced calculus and abstract problem sets.",
            "Strengthened scientific analysis in Physics and Chemistry subjects.",
        ],
        category: "education",
    },

    {
        title: "Freerooms Web Director",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "November 2025",
        end: "Present",
        summary:
            "Led development for FreeRooms, a React/TypeScript web app helping UNSW students find vacant campus rooms - contributing to a real-world open-source project.",
        coverImage: "/freerooms.webp",
        tags: ["React", "TypeScript", "Node.js", "Leadership", "Team Collaboration"],
        points: [
            "Directed full-stack design and architecture for FreeRooms app.",
            "Built and Integrated backend APIs for real-time room availability data.",
            "Collaborated across teams to shape product roadmap.",
            "Reviewed code contributions.",
        ],
        category: "leadership",
    },

    {
        title: "Clash Royale Events Subcommittee Member",
        employer: "UNSW Clash Royale Society",
        start: "January 2026",
        end: "May 2026",
        summary:
            "Organised and executed Clash Royale gaming events for the UNSW student community, fostering engagement, competition and collaborative play.",
        coverImage: "/clash-royale-society.png",
        tags: ["Events Management", "Community Engagement", "Teamwork"],
        points: [
            "Co-organised monthly Clash Royale tournaments with structured brackets and scoring.",
            "Collaborated with other student groups to increase cross-community involvement.",
        ],
        category: "leadership",
    },

    {
        title: "Freerooms Subcommittee Member",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "September 2025",
        end: "December 2025",
        summary:
            "Contributed to the development and maintenance of the open-source Freerooms application, enhancing university usability and campus experience.",
        coverImage: "/freerooms.webp",
        tags: ["React", "Next.js", "TypeScript", "Open Source", "Team Collaboration"],
        points: [
            "Collaborated with team members using Git, pull requests and issue workflows.",
            "Participated in planning and design discussions to drive feature prioritisation.",
            "Engaged in cross-team communication to integrate backend API changes.",
            "Built a website scraper to discover new study spaces across the UNSW campus."
        ],
        category: "leadership",
    },

    {
        title: "DevSoc Software Development Training Program Trainee",
        employer: "UNSW Software Development Society (DevSoc)",
        start: "May 2025",
        end: "August 2025",
        summary:
            "Selected for and completed DevSoc's immersive software engineering training program, gaining practical experience with modern web technologies and team workflows.",
        coverImage: "/devsoc-logo.png",
        tags: ["React", "TypeScript", "Git", "Teamwork", "Agile"],
        points: [
            "Completed term-long training covering version control, frontend and backend fundamentals.",
            "Delivered small team software projects using industry-standard tools and workflows.",
            "Practiced code reviews, iterative development and collaborative debugging.",
            "Gained proficiency in TypeScript, React and Express",
            "Built a web app for a group to decide where and when to eat (When2Eat).",
        ],
        category: "leadership",
    },

    {
        title: "eReuse Volunteer",
        employer: "Arc - UNSW Student Life",
        start: "August 2024",
        end: "December 2024",
        summary:
            "Volunteered with eReuse team to refurbish old hardware for donation.",
        coverImage: "/ereuse-logo.png",
        tags: ["Technology", "leadership", "Hardware", "Teamwork"],
        points: [
            "Assisted in testing and refurbishing donated technology.",
            "Worked within a volunteer team to perform technical tasks.",
            "Helped promote eReuse initiative within student community.",
        ],
        category: "leadership",
    },
    {
        title: "Optiver FutureFocus Program",
        employer: "Optiver",
        start: "May 2026",
        end: "May 2026",
        summary:
            "Selected to participate in Optiver FutureFocus, a technical program exploring options trading, market making, low-latency systems, and the role of technology in modern trading.",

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
            "Learned about options trading, market making, and how technology is used in modern trading environments.",
            "Explored trading infrastructure concepts including FPGAs, automated traders, exchange systems, and optimisation under latency constraints.",
            "Built burst control for a simulated trading system to prevent excessive requests being sent across multiple automated traders.",
            "Worked in a pair to design and implement an end-to-end exchange system in Python over two days.",
            "Designed core exchange components including TCP communication, user authentication, an order book, an info book, a risk system, and exchange logic.",
            "Considered race conditions and reliability issues when designing interactions between traders, the exchange, and shared system state.",
            "Focused on efficient data structures, ensuring exchange actions were worst-case O(log n), with most operations designed to run in O(1).",
            "Solved mathematical and strategic problem-solving games related to trading, probability, and decision-making.",
        ],

        category: "professional",
    },
    {
        title: "Faculty of Engineering Dean's Honours List",
        employer: "UNSW Sydney",
        start: "2024",
        end: "2025",
        summary:
            "Recognised on the UNSW Faculty of Engineering Dean's Honours List across multiple years for strong academic performance.",
        coverImage: "/unswengineering-logo.jpg",
        tags: ["Academic Achievement", "Engineering", "Dean's Honours List", "UNSW"],
        points: [
            "Recognised in 2024 and 2025 for high academic performance.",
            "Balanced strong academic results with technical projects, leadership roles, and community involvement.",
        ],
        links: {
            official: "https://www.unsw.edu.au/engineering/student-life/prizes-awards/deans-honours-list-deans-award-recipients-archive",
        },
        category: "awards",
    },
];
