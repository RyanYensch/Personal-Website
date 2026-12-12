import assert from "node:assert/strict";
import { test } from "node:test";
import { courseYears, coursesForYear } from "../src/pages/CoursesPage/courseData.ts";

const items = [
    { year: 2028, term: 1, code: "COMP4000" },
    { year: 2024, term: 2, code: "MATH1231" },
    { year: 2027, term: 3, code: "COMP3000" },
    { year: 2027, term: 1, code: "MTRN4000" },
    { year: 2024, term: 2, code: "COMP1531" },
];

test("year options come from the records, including future years", () => {
    assert.deepEqual(courseYears(items), [2028, 2027, 2024]);
    assert.deepEqual(courseYears([]), []);
});

test("all years returns every course in chronological order without mutating source data", () => {
    const original = [...items];
    assert.deepEqual(coursesForYear(items, null), [items[1], items[4], items[3], items[2], items[0]]);
    assert.deepEqual(items, original);
});

test("year filters work for future and missing years", () => {
    assert.deepEqual(coursesForYear(items, 2027), [items[3], items[2]]);
    assert.deepEqual(coursesForYear(items, 2028), [items[0]]);
    assert.deepEqual(coursesForYear(items, 2029), []);
    assert.deepEqual(coursesForYear([], null), []);
});
