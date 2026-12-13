import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8787";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: false,
    workers: 1,
    forbidOnly: Boolean(process.env.CI),
    reporter: "list",
    timeout: 30000,
    use: {
        baseURL,
        browserName: "chromium",
        viewport: { width: 1280, height: 800 },
        reducedMotion: "reduce",
        trace: "retain-on-failure",
        launchOptions: executablePath ? { executablePath } : {},
    },
    projects: [
        { name: "chromium" },
        { name: "webkit-mobile", testMatch: "**/mobile.spec.mjs", use: { browserName: "webkit", launchOptions: {} } },
    ],
    webServer: {
        command: "npm run preview -- --ip 127.0.0.1 --port 8787",
        url: baseURL,
        reuseExistingServer: false,
        timeout: 120000,
        env: { WRANGLER_SEND_METRICS: "false" },
    },
});
