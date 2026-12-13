import { test, expect } from "@playwright/test";

const active = (page) => page.locator('.course-slide[data-active="true"]');
const code = (page) => active(page).locator(".course-code");

async function noOverflow(page) {
    await expect.poll(() => page.evaluate(() => Math.max(
        document.documentElement.scrollWidth - document.documentElement.clientWidth,
        document.documentElement.clientWidth - (window.visualViewport?.width ?? window.innerWidth),
    ))).toBeLessThanOrEqual(1);
}

async function activeCardFits(page) {
    await expect.poll(() => active(page).evaluate((slide) => {
        const card = slide.querySelector(".course-card");
        const rect = card.getBoundingClientRect();
        const children = [...card.children].map((child) => child.getBoundingClientRect());
        return rect.left >= -1 && rect.right <= document.documentElement.clientWidth + 1 &&
            card.scrollWidth <= card.clientWidth + 1 && card.scrollHeight <= card.clientHeight + 1 &&
            children.every((child) => child.left >= rect.left - 1 && child.right <= rect.right + 1 && child.bottom <= rect.bottom + 1);
    })).toBe(true);
}

const viewports = [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 667, height: 375 },
    { width: 844, height: 390 },
    { width: 768, height: 1024 },
];

for (const viewport of viewports) {
    test(`all public pages fit ${viewport.width}x${viewport.height}`, async ({ browser, baseURL, request }) => {
        test.setTimeout(120_000);
        const context = await browser.newContext({ baseURL, viewport, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: "reduce" });
        try {
            const sitemap = await (await request.get("/sitemap.xml")).text();
            const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
            expect(paths.length).toBeGreaterThan(6);
            const page = await context.newPage();
            for (const path of [...paths, "/nfc", "/not-a-real-page"]) {
                await page.goto(path);
                await expect(page.locator("main h1"), path).toBeVisible();
                await noOverflow(page);
                if (path === "/courses") await activeCardFits(page);
                for (const media of await page.locator("main .media-figure img, main .media-figure video").all()) {
                    const bounds = await media.boundingBox();
                    expect(bounds, path).not.toBeNull();
                    expect(bounds.x, path).toBeGreaterThanOrEqual(-1);
                    expect(bounds.x + bounds.width, path).toBeLessThanOrEqual(viewport.width + 1);
                }
            }
        } finally {
            await context.close();
        }
    });
}

test("mobile taps and every course card remain usable", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        await page.goto("/");
        await page.getByRole("button", { name: "Open navigation" }).tap();
        await page.getByRole("navigation").getByRole("link", { name: "Courses" }).tap();
        await expect(page.getByRole("button", { name: "All years" })).toHaveAttribute("aria-pressed", "true");
        const first = await code(page).textContent();
        const count = await page.locator(".course-slide").count();
        for (let i = 0; i < count; i++) {
            await activeCardFits(page);
            await expect(active(page).getByRole("link", { name: "UNSW course page" })).toBeVisible();
            await page.getByRole("button", { name: "Next course" }).tap();
        }
        await expect(code(page)).toHaveText(first);
        await page.getByRole("button", { name: "Previous course" }).tap();
        await expect(code(page)).not.toHaveText(first);
        await page.getByRole("button", { name: "2026", exact: true }).tap();
        await expect(active(page).locator(".course-meta")).toContainText("2026");
        await activeCardFits(page);
        await noOverflow(page);
    } finally {
        await context.close();
    }
});

// CDP sends real browser touch input (not synthetic DOM pointer events).
// Playwright currently exposes CDP only on Chromium.
test("finger swipes work in both directions and do not activate links", async ({ browser, browserName, baseURL }) => {
    test.skip(browserName !== "chromium", "Chromium CDP touch input");
    const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 640 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
    try {
        const page = await context.newPage();
        await page.goto("/courses");
        const cdp = await context.newCDPSession(page);
        async function swipe(x, y, dx, dy) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            for (let i = 1; i <= 12; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx * i / 12, y: y + dy * i / 12 }] });
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        }
        const first = await code(page).textContent();
        await active(page).scrollIntoViewIfNeeded();
        let box = await active(page).boundingBox();
        await swipe(box.x + box.width * 0.75, box.y + 95, -box.width * 0.5, 4);
        await expect(code(page)).not.toHaveText(first);
        await activeCardFits(page);
        // Let the incoming 3D slide settle before starting a new gesture.
        await expect.poll(() => active(page).evaluate((slide) => slide.getAnimations().every((animation) => animation.playState !== "running"))).toBe(true);
        box = await active(page).boundingBox();
        await swipe(box.x + box.width * 0.25, box.y + 95, box.width * 0.5, 4);
        await expect(code(page)).toHaveText(first);
        await expect.poll(() => active(page).evaluate((slide) => slide.getAnimations().every((animation) => animation.playState !== "running"))).toBe(true);
        box = await active(page).boundingBox();
        await swipe(box.x + box.width * 0.5, box.y + 95, 25, 0);
        await expect(code(page)).toHaveText(first);

        // A swipe that begins on the handbook link must not open a new tab.
        const link = active(page).getByRole("link", { name: "UNSW course page" });
        await link.scrollIntoViewIfNeeded();
        const linkBox = await link.boundingBox();
        await swipe(linkBox.x + linkBox.width / 2, linkBox.y + linkBox.height / 2, 100, 0);
        await expect(code(page)).not.toHaveText(first);
        expect(context.pages()).toHaveLength(1);
        await noOverflow(page);
    } finally {
        await context.close();
    }
});
