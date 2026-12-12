import type { Project } from "../../types/projects";

export const FreeRoomsScrapers: Project = {
    slug: "freerooms-scrapers",
    title: "Freerooms Scrapers",
    summary:
        "A C++20 pipeline that collects UNSW room, facility, image and booking data for Freerooms.",
    tags: [
        "C++",
        "C++20",
        "CMake",
        "libcurl",
        "nlohmann/json",
        "Catch2",
        "GraphQL",
        "REST APIs",
        "Docker",
        "clang-tidy",
        "CI/CD",
        "Web Scraping"
    ],
    coverImage: "/freerooms.webp",
    links: {
        github: "https://github.com/devsoc-unsw/freerooms-scrapers"
    },
    sections: [
        {
            heading: "My contribution",
            body:
                "I rewrote the active scraper in C++ after UNSW changed its data source. The rewrite includes typed data models, HTTP and database clients, Publish API parsing, booking transformation and room reconciliation."
        },
        {
            heading: "Data collection",
            body:
                "The scraper combines UNSW Publish API data with committed room metadata and sends it to the Freerooms data service. It supports request concurrency, retries, exclusion rules and deterministic sorting."
        },
        {
            heading: "Testing",
            body:
                "Catch2 unit and integration tests cover parsing, GraphQL relationships, room metadata and bookings."
        }
    ]
};
