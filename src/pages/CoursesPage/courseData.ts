import type { Course } from "../../types/courses";

export function courseYears(items: readonly Course[]): number[] {
    return [...new Set(items.map(({ year }) => year))].sort((a, b) => b - a);
}

export function coursesForYear(items: readonly Course[], year: number | null): Course[] {
    // Preserve the order within each term, regardless of where new entries are added.
    return items.filter((course) => year === null || course.year === year)
        .sort((a, b) => a.year - b.year || a.term - b.term);
}

export function courseKey(course: Course): string {
    return `${course.year}-${course.term}-${course.code}`;
}
