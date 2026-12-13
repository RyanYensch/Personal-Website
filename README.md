# Personal Website

Ryan Yensch's portfolio website, built with React, TypeScript, Vite and Cloudflare Workers.

## Development

Use Node.js 24 LTS (the content tests use native TypeScript type stripping).

```bash
npm ci
npm run dev
```

Other useful commands:

```bash
npm test
npm run lint
npm run build
npm run preview
npm run deploy
```

`npm test` checks project search, content URL syntax, local assets and sitemap coverage. It does not check the availability of external URLs or render the app in a browser.

The dev server should remain on localhost unless you specifically need LAN access. Do not deploy the Vite development server publicly.

## Dependency security

The September 2026 snapshot contains Vite 7.3.6, React Router 7.18.4 and Undici 7.29.0. The November/December advisories require newer compatible versions. Run the following on a machine with npm registry access to regenerate the lockfile:

```bash
npm install --save-dev 'vite@^7.3.8'
npm install 'react-router-dom@^7.18.5'
npm update @cloudflare/vite-plugin wrangler
npm audit fix
npm ls vite react-router-dom react-router miniflare undici --all
npm audit
npm audit --omit=dev
npm test
npm run lint
npm run build
```

Check that Vite is at least 7.3.8 within major 7, React Router is at least 7.18.5 within major 7, and the transitive Undici 7.x version is at least 7.30.4. Miniflare may pin Undici; update its Cloudflare parent packages rather than adding an unused direct dependency. Investigate remaining audit findings before deploying. Do not use `npm audit fix --force` without reviewing the major-version changes it proposes. Commit both `package.json` and `package-lock.json` after the update and successful checks.

Advisories:

- https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7
- https://github.com/advisories/GHSA-qhgm-jj2j-75wj
- https://github.com/nodejs/undici/security/advisories/GHSA-3wwx-pv8p-q78v
- https://github.com/nodejs/undici/security/advisories/GHSA-pj2v-wx4q-45vc

## Browser smoke test

After installing dependencies and building, run the dev server or the Cloudflare preview and check:

- At desktop and mobile widths (320, 390, 768 and 1440px), every page scrolls vertically without horizontal overflow.
- Scroll deep into Projects, open a project, confirm the detail page starts at the top, then use browser Back and the page's Back to projects link. The list should retain its query and scroll position.
- Type and clear a project search; check that the browser Back button does not step through each character. Try `C`, `C++`, `React` and an unmatched query.
- Open the mobile navigation, use Escape, tap outside it and navigate using a link. Verify the menu closes and keyboard focus remains visible.
- Confirm all years are selected initially, filter courses by year, read the longest course description, and open a handbook link. Test horizontal swipes and mouse drags, vertical scrolling starting on the card, pinch zoom, Previous/Next buttons and keyboard arrows. Only the active card should be keyboard-focusable.
- Check the star background on mobile and desktop: pointer orbit and glow, natural scrolling, resize, switching tabs and reduced-motion settings. With reduced motion enabled the stars remain still and carousel transitions are disabled.
- Check the career section links, contact links, project links and embedded media. Test `/nfc`, `/projects/graph-war-bot`, an unknown project and an unknown page by directly loading each URL.
- Use Tab to reach the skip link, navigation and search fields. Verify text selection and browser zoom work normally.
- Check the production preview response headers, for example `curl -I http://localhost:8787/` (use the port printed by Wrangler).

## Project Content

Project entries are stored in `src/content/projects/` and exported from `src/content/projects/index.ts`. When adding or removing an entry, update the project registry in `src/content/projects/index.ts`. The build regenerates the site discovery files automatically from the content registry; run `npm run sitemap` to update them separately. Mark a project with `featured: true` to show it on the homepage. Keep public descriptions factual, focus on the implementation and individual contribution, and avoid repeating the project summary in every section.

Each project supports a cover image and an optional media gallery. Gallery entries can contain images or videos, captions and optional video posters. Give images their actual dimensions so the browser can reserve space before they load:

```ts
media: [
    {
        type: "image",
        src: "/projects/example/screenshot.png",
        alt: "Description of the screenshot",
        width: 1280,
        height: 720,
        caption: "Optional caption"
    },
    {
        type: "video",
        src: "/projects/example/demo.mp4",
        poster: "/projects/example/poster.jpg",
        alt: "Description of the demonstration video",
        caption: "Optional caption"
    }
]
```

Static project media belongs under `public/projects/` so it is copied into the production build without changing its URL.

The MotionDance and Homelab cover images illustrate technologies used, not project-owned branding: [OpenCV](https://opencv.org/) ([Devicon asset](https://github.com/devicons/devicon/blob/master/icons/opencv/opencv-original.svg)) and [Proxmox](https://www.proxmox.com/) ([Dashboard Icons asset](https://github.com/homarr-labs/dashboard-icons/blob/main/svg/proxmox-light.svg)). Their trademarks belong to their respective owners.

## Site discovery files

`npm run sitemap` regenerates `public/sitemap.xml`, `public/llms.txt` and `public/llms-full.txt` before each production build. The sitemap lists canonical pages and all registered projects; `/nfc` is an alias of `/links` and is not listed separately. `public/robots.txt` already points to the sitemap. The LLM files are optional public Markdown text: the index links to projects and the longer export contains project descriptions, career entries, skills and course descriptions without duplicating marks, grades or contact addresses. They do not grant crawler permissions or guarantee search visibility. Review the generated files when changing public content.

## Courses and career

Add course records to `src/content/courses/courses.ts`. Year buttons are derived from the records, with the newest year first and All years selected initially. Courses retain chronological order by year and term. Update marks, grades and `currentlyTaking` when official results become available.

Career entries are in `src/content/careers/careers.ts`. An entry may omit its logo if no suitable local asset is available. Homepage skills are listed in `src/content/skills/skills.ts`; only skills that match an actual project tag link to the project catalogue.

## Styling

Shared colours, typography, spacing, radii and layout widths live in `src/styles/tokens.css`. `src/styles/base.css` defines the common page, card, tag, input and focus styles. Page-specific CSS controls the layout rather than redefining shared visual treatments.

The production Vite build emits a metadata-specific HTML shell for each registered page and project, plus `404.html`. The shells share the same React bundle; this is not full content prerendering. Cloudflare serves extensionless URLs with trailing slashes removed and returns HTTP 404 for unknown assets/routes. Canonical URLs, titles, Open Graph descriptions and JSON-LD are present in the initial HTML and updated by React during navigation. The NFC alias points canonically to `/links`. Project JSON-LD describes the project without claiming sole authorship. One shared social image is used until individual project images are available.

## Production checks and CI

Install the browser test dependency once and commit the resulting package manifest and lockfile. The deployment-readiness patch does not include a generated npm lockfile because the registry was inaccessible during review.

```bash
npm install --save-dev @playwright/test@latest
npx playwright install chromium
npm run check:discovery
npm test
npm run lint
npm run build
npm run test:e2e
```

On Fedora, if the Playwright-managed browser cannot run because of distribution-specific system dependencies, install Fedora's Chromium package and try `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e`. Using a system browser is a fallback; CI uses the Playwright-managed browser. Stop any existing preview on port 8787 before running the tests. The test suite starts its own production Cloudflare preview and checks real HTTP responses, metadata, router history, scroll restoration, swipes, mobile overflow and CSP violations. Browser tests are a release gate; a passing unit test suite alone does not validate the production routing or CSP.

GitHub Actions runs reproducible installation, dependency audits (high severity across all dependencies, moderate severity for production dependencies), lint, discovery validation, unit tests and browser tests. It does not deploy or require Cloudflare credentials. Configure branch protection separately if desired. When updating content, run `npm run sitemap` and commit the three updated discovery files.

Run `npm run check:links` manually to probe public external links. A non-2xx response or network error requires review rather than proving a broken link; some sites block automated requests. Do not make these third-party network checks a mandatory CI gate.

The production Content Security Policy permits same-origin scripts, styles, images, media and network requests, with inline styles permitted for the carousel. It does not permit inline executable scripts or third-party analytics. If Cloudflare Web Analytics is enabled later, verify the exact required script and beacon origins against its documentation, update the policy narrowly and rerun browser tests. HTTPS and any analytics/account settings must be checked in the Cloudflare dashboard.

## Release checklist

- Run `npm ci`, `npm audit`, `npm audit --omit=dev`, `npm run check:discovery`, `npm test`, `npm run lint`, `npm run build` and `npm run test:e2e` before deploying.
- Run `npm run check:links` and manually review failures. Run Lighthouse on the production preview in desktop and mobile mode; check actual star animation performance with reduced motion disabled. Test the original gestures on a real touch device, including pinch zoom.
- Review career and project descriptions for public suitability. The text export does not duplicate course marks, grades or the contact email, but these are still public in the website and its assets. Do not publish private infrastructure details or puzzle solutions.
- Check `npx wrangler whoami` and `npx wrangler deployments list` before `npm run deploy`. Check deployed canonical HTML, headers, sitemap, text exports, NFC alias and HTTP 404 responses after deployment. Roll back if the release fails.
- Submit the sitemap in Google Search Console and validate the homepage with Google's Rich Results Test. These require the deployed website or access to the site's verified Search Console property. Add project screenshots and per-project preview images when ready.

### Mobile regression checks

The browser suite checks Chromium plus WebKit (the browser engine used by Safari).
Install both Playwright browsers before running the full suite:

```sh
npx playwright install chromium webkit
npm run test:e2e
```

If WebKit cannot run on your Linux distribution, run Chromium locally with
`npm run test:e2e -- --project=chromium`. CI installs both browser engines.
The Chromium touch-input regression uses CDP to send horizontal finger swipes;
WebKit checks responsive layouts, taps, year filters and course card navigation.
Test real finger swipes and pinch zoom on an iPhone as well, since desktop WebKit
emulation does not replace a physical iOS device.
