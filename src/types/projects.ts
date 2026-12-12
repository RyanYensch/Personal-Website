export type ProjectMedia = {
    type: "image" | "video";
    src: string;
    alt: string;
    caption?: string;
    poster?: string;
    width?: number;
    height?: number;
};

export type Project = {
    slug: string;
    title: string;
    summary: string;
    tags: string[];
    coverImage?: string;
    coverImageVariant?: "square" | "wide";
    featured?: boolean;
    links?: {
        github?: string;
        deployment?: string;
        doc?: string;
    };
    media?: ProjectMedia[];
    sections?: Array<{ heading: string, body: string }>;
};

export type Weights = {
    title: number;
    tags: number;
    summary: number;
    sectionHeading: number;
    sectionBody: number;
}

const DEFAULT_WEIGHTS: Weights = {
    title: 100,
    tags: 50,
    summary: 20,
    sectionHeading: 12,
    sectionBody: 5
}

function tokeniseQuery(query: string): string[] {
    return [...new Set(query.toLowerCase().trim().split(/\s+/).filter(Boolean))];
}

function matchesToken(text: string, token: string): boolean {
    // Avoid treating the language C as a match for every word containing c,
    // or as a match for C++ and C#.
    if (token === "c" || token === "c++" || token === "c#") {
        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(^|[^a-z0-9_+#])${escaped}($|[^a-z0-9_+#])`, "i").test(text);
    }
    return text.includes(token);
}

function scoreProject(project: Project, tokens: string[], weights: Weights): number {
    const fields: [string, number][] = [
        [project.title, weights.title],
        [project.tags.join(" "), weights.tags],
        [project.summary, weights.summary],
        [project.sections?.map((section) => section.heading).join(" ") ?? "", weights.sectionHeading],
        [project.sections?.map((section) => section.body).join(" ") ?? "", weights.sectionBody],
    ];
    const searchable = fields.map(([text, weight]) => ({ text: text.toLowerCase(), weight }));
    let total = 0;
    for (const token of tokens) {
        const matches = searchable.filter(({ text }) => matchesToken(text, token));
        if (!matches.length) return 0;
        // Count each field once so long descriptions do not dominate ranking.
        total += matches.reduce((sum, { weight }) => sum + weight, 0);
    }
    return total;
}

export function hasProjectTag(project: Project, tag: string): boolean {
    const normalised = tag.trim().toLowerCase();
    return normalised !== "" && project.tags.some((item) => item.trim().toLowerCase() === normalised);
}

export function searchProjects(projects: Project[], query: string, weights: Weights = DEFAULT_WEIGHTS): Project[] {
    const tokens = tokeniseQuery(query);
    if (!tokens.length) return projects;

    return projects.map((project, index) => ({ project, index, score: scoreProject(project, tokens, weights) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .map(({ project }) => project);
}
