// Circular positions keep the same left/right ordering when wrapping the list.
export function wrapIndex(index: number, count: number): number {
    return count > 0 ? ((index % count) + count) % count : 0;
}

export function circularOffset(index: number, active: number, count: number): number {
    const offset = wrapIndex(index - active, count);
    return offset > count / 2 ? offset - count : offset;
}

export function gestureAxis(dx: number, dy: number): "horizontal" | "vertical" | null {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return null;
    return Math.abs(dx) > Math.abs(dy) * 1.2 ? "horizontal" : "vertical";
}

export function swipeStep(dx: number, dy: number): -1 | 0 | 1 {
    if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy) * 1.2) return 0;
    return dx > 0 ? -1 : 1;
}
