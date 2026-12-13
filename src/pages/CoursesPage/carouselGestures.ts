import { gestureAxis, swipeStep } from "./carousel";

type Gesture = { id: number; x: number; y: number; axis: ReturnType<typeof gestureAxis> };

// Keep touch capture on the element that received pointerdown. Transferring it
// to the stage emits lostpointercapture on that child, cancelling the swipe.
export function bindCarouselGestures(stage: HTMLElement, onSwipe: (step: number) => void) {
    let gesture: Gesture | null = null;
    let suppressClick = false;

    const clear = () => {
        gesture = null;
        stage.classList.remove("is-dragging");
    };
    const down = (event: PointerEvent) => {
        if (!event.isPrimary) {
            if (event.pointerType === "touch") clear(); // A second finger is not a swipe.
            return;
        }
        if (event.button !== 0) return;
        clear();
        suppressClick = false;
        // A finger can start a swipe over a link; a tap still activates it.
        if (event.pointerType !== "touch" && event.target instanceof Element && event.target.closest("a, button")) return;
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null };
    };
    const move = (event: PointerEvent) => {
        if (!gesture || gesture.id !== event.pointerId) return;
        if (gesture.axis === null) {
            gesture.axis = gestureAxis(event.clientX - gesture.x, event.clientY - gesture.y);
            if (gesture.axis === "horizontal") {
                suppressClick = true;
                stage.classList.add("is-dragging");
                if (event.pointerType === "mouse") {
                    stage.setPointerCapture(event.pointerId);
                    window.getSelection()?.removeAllRanges();
                }
            }
        }
        if (gesture.axis === "horizontal" && event.pointerType === "mouse" && event.cancelable) event.preventDefault();
    };
    const up = (event: PointerEvent) => {
        if (!gesture || gesture.id !== event.pointerId) return;
        const { x, y, axis } = gesture;
        clear();
        if (axis === "horizontal") {
            const step = swipeStep(event.clientX - x, event.clientY - y);
            if (step) onSwipe(step);
        }
    };
    const cancel = (event: PointerEvent) => {
        if (gesture?.id === event.pointerId) clear();
    };
    const leave = (event: PointerEvent) => {
        if (event.pointerType === "mouse" && !stage.hasPointerCapture(event.pointerId)) cancel(event);
    };
    const click = (event: MouseEvent) => {
        if (suppressClick && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
        }
        suppressClick = false;
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", cancel);
    stage.addEventListener("lostpointercapture", cancel);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("click", click, true);
    return () => {
        clear();
        stage.removeEventListener("pointerdown", down);
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerup", up);
        stage.removeEventListener("pointercancel", cancel);
        stage.removeEventListener("lostpointercapture", cancel);
        stage.removeEventListener("pointerleave", leave);
        stage.removeEventListener("click", click, true);
    };
}
