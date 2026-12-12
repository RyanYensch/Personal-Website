import assert from "node:assert/strict";
import { test } from "node:test";
import { circularOffset, gestureAxis, swipeStep, wrapIndex } from "../src/pages/CoursesPage/carousel.ts";

test("carousel wraps around in either direction, including single and empty lists", () => {
    assert.equal(wrapIndex(-1, 27), 26);
    assert.equal(wrapIndex(27, 27), 0);
    assert.equal(wrapIndex(1, 1), 0);
    assert.equal(wrapIndex(1, 0), 0);
    assert.equal(circularOffset(26, 0, 27), -1);
    assert.equal(circularOffset(0, 26, 27), 1);
    assert.equal(circularOffset(0, 0, 1), 0);
});

test("gesture recognition leaves vertical and ambiguous gestures to scrolling", () => {
    assert.equal(gestureAxis(4, 5), null);
    assert.equal(gestureAxis(12, 16), "vertical");
    assert.equal(gestureAxis(12, 12), "vertical");
    assert.equal(gestureAxis(-15, 3), "horizontal");
});

test("only deliberate sideways swipes navigate the carousel", () => {
    assert.equal(swipeStep(70, 12), -1);
    assert.equal(swipeStep(-70, 12), 1);
    assert.equal(swipeStep(49, 0), 0);
    assert.equal(swipeStep(80, 90), 0);
    assert.equal(swipeStep(80, 75), 0);
});
