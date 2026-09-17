import type { Project } from "../../types/projects";

export const FreeRoomsScrapers: Project = {
    slug: "freerooms-scrapers",
    title: "FreeRooms Scrapers",
    summary:
        "A C++20 scraping and data-processing pipeline that collects UNSW room, facility, image, and booking data for FreeRooms.",
    tags: [
        "C++",
        "C++20",
        "CMake",
        "libcurl",
        "Web Scraping",
        "REST APIs",
        "GraphQL",
        "Docker",
        "Backend",
        "Team Project"
    ],
    coverImage: "/freerooms.webp",
    links: {
        github: "https://github.com/devsoc-unsw/freerooms-scrapers"
    },
    sections: [
        {
            heading: "Overview",
            body:
                "This repository contains the data collection infrastructure used by FreeRooms. The current publish-scraper is a C++20 application that replaces the legacy NSS implementation and supplies the buildings, rooms, facilities, images, bookings, and course modules used by the student-facing application."
        },
        {
            heading: "My Contributions",
            body:
                "I rewrote the active scraper in C++ after UNSW's underlying data source changed. The rewrite introduced a structured CMake project, typed data models, HTTP and database clients, Publish API parsing, room reconciliation, booking transformation, exclusion rules, and automated tests."
        },
        {
            heading: "UNSW Publish Integration",
            body:
                "The scraper reads booking and location data from the UNSW Publish public API, combines it with committed room metadata, normalises the result, and sends it to the FreeRooms data service. A separate rooms command reconciles Publish location identifiers without deleting or inventing the richer static room data."
        },
        {
            heading: "Reliability and Data Quality",
            body:
                "The C++ rewrite includes configurable request concurrency and pacing, retry handling, deterministic sorting, booking classification and module parsing, room and building exclusions, image URL extraction, and validation around static data and Publish mappings."
        },
        {
            heading: "Testing and Tooling",
            body:
                "The project uses Catch2 unit and integration tests, clang-format, clang-tidy, Docker, and CI. The integration suite exercises the local GraphQL API and checks relationships, ordering, ranges, facility fields, room images, and detailed Publish booking data."
        }
    ]
};
