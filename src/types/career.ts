export type CareerCategory =
    | "work"
    | "education"
    | "leadership"
    | "professional";

export type Career = {
    title: string;
    employer: string;
    start: string;
    end: string;
    summary: string;
    coverImage: string;
    tags: string[];
    points: string[];
    category: CareerCategory;
};