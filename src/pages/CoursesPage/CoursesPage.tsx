import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { courses } from "../../content/courses/courses";
import type { Course } from "../../types/courses";
import { circularOffset, gestureAxis, swipeStep, wrapIndex } from "./carousel";
import { courseKey, courseYears, coursesForYear } from "./courseData";
import "./CoursesPage.css";

// Original 3D design credit: https://codesandbox.io/p/sandbox/react-carousel-3d-9x3wt
const years = courseYears(courses);

type Gesture = { id: number; x: number; y: number; axis: ReturnType<typeof gestureAxis> };

export default function CoursesPage() {
    const [year, setYear] = useState<number | null>(null);
    const matching = coursesForYear(courses, year);

    return (
        <div className="coursepage">
            <header className="page-heading"><h1>Courses</h1></header>
            <div className="course-filters" role="group" aria-label="Filter by year">
                <button type="button" aria-pressed={year === null} onClick={() => setYear(null)}>All years</button>
                {years.map((value) => (
                    <button key={value} type="button" aria-pressed={year === value} onClick={() => setYear(value)}>{value}</button>
                ))}
            </div>
            {matching.length > 0 ? <CourseCarousel key={year ?? "all"} items={matching} /> : <p className="empty-state">No courses available.</p>}
        </div>
    );
}

function CourseCarousel({ items }: { items: Course[] }) {
    const [active, setActive] = useState(0);
    const [dragging, setDragging] = useState(false);
    const gesture = useRef<Gesture | null>(null);
    const suppressClick = useRef(false);
    const count = items.length;
    const move = (step: number) => setActive((index) => wrapIndex(index + step, count));

    const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick.current = false;
        if (count < 2 || (event.target as HTMLElement).closest("a, button")) return;
        gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null };
    };

    const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const start = gesture.current;
        if (!start || start.id !== event.pointerId || start.axis) return;
        start.axis = gestureAxis(event.clientX - start.x, event.clientY - start.y);
        if (start.axis === "horizontal") {
            event.currentTarget.setPointerCapture(event.pointerId);
            suppressClick.current = true;
            setDragging(true);
            if (event.pointerType === "mouse") window.getSelection()?.removeAllRanges();
        }
    };

    const clearGesture = (event: PointerEvent<HTMLDivElement>) => {
        if (gesture.current?.id !== event.pointerId) return;
        gesture.current = null;
        setDragging(false);
    };

    const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
        const start = gesture.current;
        if (!start || start.id !== event.pointerId) return;
        clearGesture(event);
        if (start.axis === "horizontal") move(swipeStep(event.clientX - start.x, event.clientY - start.y));
    };

    const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
        if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
        }
        suppressClick.current = false;
    };

    const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
            (event.target as HTMLElement).closest("select, input, textarea")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
        }
    };

    return (
        <section className="course-carousel" aria-label="Course carousel" aria-roledescription="carousel">
            <span className="visually-hidden" role="status" aria-atomic="true">
                {items[active].code}: {items[active].name}
            </span>
            <div className="course-stage-clip">
                <div className={`course-stage${dragging ? " is-dragging" : ""}`}
                    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
                    onPointerCancel={clearGesture} onLostPointerCapture={clearGesture}
                    onPointerLeave={(event) => { if (!event.currentTarget.hasPointerCapture(event.pointerId)) clearGesture(event); }}
                    onClickCapture={onClickCapture}>
                    {items.map((course, index) => {
                        const offset = circularOffset(index, active, count);
                        const position = Math.max(-2, Math.min(2, offset));
                        const current = offset === 0;
                        const style = { "--position": position, "--depth": Math.abs(position),
                            "--rotation": `${-Math.sign(position) * 35}deg` } as CSSProperties;
                        return (
                            <div key={courseKey(course)} className="course-slide" style={style}
                                data-active={current} data-visible={Math.abs(offset) <= 2}
                                inert={!current} aria-hidden={!current}>
                                <CourseCard course={course} />
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className="course-controls" onKeyDown={onKeyDown}>
                <button type="button" className="course-nav" aria-label="Previous course" disabled={count < 2} onClick={() => move(-1)}>
                    Previous
                </button>
                <button type="button" className="course-nav" aria-label="Next course" disabled={count < 2} onClick={() => move(1)}>
                    Next
                </button>
            </div>
        </section>
    );
}

function CourseCard({ course }: { course: Course }) {
    const result = course.currentlyTaking ? "Current" : course.mark != null
        ? `${course.mark}${course.grade ? ` (${course.grade})` : ""}`
        : course.grade;
    return (
        <article className="card course-card">
            <div className="course-meta">
                <span className="course-code">{course.code}</span>
                <span className="tag">Term {course.term} {course.year}</span>
                {result && <span className="tag">{result}</span>}
            </div>
            <h2>{course.name}</h2>
            <p>{course.description}</p>
            <a href={course.unswUrl} target="_blank" rel="noreferrer">UNSW course page</a>
        </article>
    );
}
