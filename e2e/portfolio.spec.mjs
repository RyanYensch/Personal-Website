import { test, expect } from "@playwright/test";

const activeCourse = (page) => page.locator('.course-slide[data-active="true"]');
const canonical = (page) => page.locator('link[rel="canonical"]');

async function noHorizontalOverflow(page) {
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
}

// Check the actual production response, not the development server or JS-only metadata.
test("direct routes, discovery files, canonical metadata and HTTP 404", async ({ request }) => {
    const home = await request.get("/");
    expect(home.status()).toBe(200);
    const policy = home.headers()["content-security-policy"];
    expect(policy).toContain("script-src 'self';");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(home.headers()["x-content-type-options"]).toBe("nosniff");
    expect(await home.text()).toContain('"@type":"ProfilePage"');
    const project = await request.get("/projects/freerooms");
    expect(project.status()).toBe(200);
    const html = await project.text();
    expect(html).toContain('<title>Freerooms | Ryan Yensch</title>');
    expect(html).toContain('href="https://ryan.yensch.com/projects/freerooms"');
    expect(html).toContain('"@type":"CreativeWork"');
    for (const path of ["/courses", "/career", "/projects", "/links", "/nfc"]) {
        expect((await request.get(path)).status()).toBe(200);
    }
    expect(await (await request.get("/nfc")).text()).toContain('href="https://ryan.yensch.com/links"');
    for (const [path, marker] of [["/sitemap.xml", "<urlset"], ["/robots.txt", "Sitemap:"], ["/llms.txt", "# Ryan Yensch"], ["/llms-full.txt", "Labyrinth Escape Rooms"]]) {
        const response = await request.get(path);
        expect(response.status()).toBe(200);
        expect(await response.text()).toContain(marker);
    }
    for (const path of ["/not-a-real-page", "/projects/not-a-real-project"]) {
        const missing = await request.get(path);
        expect(missing.status()).toBe(404);
        expect(await missing.text()).toContain('content="noindex, follow"');
    }
});

test("navigation, metadata and search history", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Ryan Yensch", exact: true })).toBeVisible();
    await page.getByRole("link", { name: "View projects" }).click();
    await expect(canonical(page)).toHaveAttribute("href", "https://ryan.yensch.com/projects");
    await page.getByRole("searchbox", { name: "Search projects" }).fill("freerooms");
    await expect(page).toHaveURL(/\?q=freerooms$/);
    await page.getByRole("link", { name: "Freerooms", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Freerooms", exact: true })).toBeVisible();
    await expect(canonical(page)).toHaveAttribute("href", "https://ryan.yensch.com/projects/freerooms");
    const schema = page.locator('script#page-schema[type="application/ld+json"]');
    await expect(schema).toHaveCount(1);
    // Script content is not rendered text. Read and parse the JSON-LD directly.
    await expect.poll(async () => JSON.parse(await schema.textContent())).toMatchObject({
        "@type": "WebPage",
        url: "https://ryan.yensch.com/projects/freerooms",
        about: { "@type": "CreativeWork", name: "Freerooms" },
    });
    await page.getByRole("link", { name: "Back to projects" }).click();
    await expect(page.getByRole("searchbox")).toHaveValue("freerooms");
    await expect(page.locator("#page-schema")).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
});

test("project list scroll position survives back navigation", async ({ page }) => {
    await page.goto("/projects");
    const last = page.locator(".project-grid .project-link").last();
    await last.scrollIntoViewIfNeeded();
    const previousY = await page.evaluate(() => scrollY);
    expect(previousY).toBeGreaterThan(0);
    await last.click();
    await expect(page).toHaveURL(/\/projects\/[^/]+$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await page.goBack();
    await expect(page.locator(".project-grid")).toBeVisible();
    await expect.poll(async () => Math.abs(await page.evaluate(() => scrollY) - previousY)).toBeLessThanOrEqual(5);
});

test("course navigation, year filtering and mouse swipe", async ({ page }) => {
    await page.goto("/courses");
    await expect(page.getByRole("button", { name: "All years" })).toHaveAttribute("aria-pressed", "true");
    const initial = await activeCourse(page).locator(".course-code").textContent();
    await page.getByRole("button", { name: "Next course" }).click();
    await expect(activeCourse(page).locator(".course-code")).not.toHaveText(initial);
    await page.getByRole("button", { name: "Previous course" }).click();
    await expect(activeCourse(page).locator(".course-code")).toHaveText(initial);
    const card = activeCourse(page).locator(".course-card");
    await card.scrollIntoViewIfNeeded();
    const box = await card.boundingBox();
    await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.45);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.45, { steps: 10 });
    await page.mouse.up();
    await expect(activeCourse(page).locator(".course-code")).not.toHaveText(initial);
    await page.getByRole("button", { name: "2026", exact: true }).click();
    await expect(activeCourse(page).locator(".course-meta")).toContainText("2026");
    await expect(page.getByRole("button", { name: "2026", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('.course-slide:not([data-active="true"]):not([inert])')).toHaveCount(0);
    await noHorizontalOverflow(page);
});

test("mobile layout and vertical touch scrolling over the carousel", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 400 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        await page.goto("/");
        await noHorizontalOverflow(page);
        await page.getByRole("button", { name: "Open navigation" }).click();
        await page.getByRole("navigation").getByRole("link", { name: "Courses" }).click();
        await expect(page.getByRole("button", { name: "Open navigation" })).toBeVisible();
        await noHorizontalOverflow(page);
        const code = await activeCourse(page).locator(".course-code").textContent();
        // Start at the top rather than scrolling the card to the bottom of the page.
        await page.evaluate(() => window.scrollTo(0, 0));
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
        const box = await activeCourse(page).boundingBox();
        const y = Math.min(box.y + 150, 375);
        expect(y).toBeGreaterThan(box.y);
        expect(y).toBeLessThan(box.y + box.height);
        const x = box.x + box.width / 2;
        const before = await page.evaluate(() => scrollY);
        const cdp = await context.newCDPSession(page);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
        for (let i = 1; i <= 10; i++) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - i * 12 }] });
        }
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
        await expect(activeCourse(page).locator(".course-code")).toHaveText(code);
        await noHorizontalOverflow(page);
    } finally {
        await context.close();
    }
});

test("production CSP does not block the app, styles or route changes", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript(() => {
        window.policyViolations = [];
        document.addEventListener("securitypolicyviolation", (event) => window.policyViolations.push(`${event.violatedDirective}: ${event.blockedURI}`));
    });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Ryan Yensch", exact: true })).toBeVisible();
    await page.getByRole("navigation").getByRole("link", { name: "Courses" }).click();
    await page.getByRole("button", { name: "Next course" }).click();
    await expect(activeCourse(page)).toBeVisible();
    await page.getByRole("navigation").getByRole("link", { name: "Career" }).click();
    await expect(page.getByText("Labyrinth Escape Rooms", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => window.policyViolations)).toEqual([]);
    expect(errors).toEqual([]);
});
