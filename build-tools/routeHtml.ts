import { getPageMetadata, routePaths } from "../src/content/site/metadata.ts";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);

// Generate metadata-specific HTML shells from the final Vite HTML, keeping its hashed asset URLs.
export function renderRouteHtml(template: string, path: string): string {
    const metadata = getPageMetadata(path);
    const replaceMeta = (html: string, attribute: "name" | "property", key: string, content: string) => {
        const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, "i");
        if (!pattern.test(html)) throw new Error(`Missing ${key} meta tag in HTML template`);
        return html.replace(pattern, () => `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`);
    };
    let html = template.replace(/<title>[^<]*<\/title>/i, () => `<title>${escapeHtml(metadata.title)}</title>`);
    html = replaceMeta(html, "name", "description", metadata.description);
    html = replaceMeta(html, "name", "robots", metadata.robots);
    html = replaceMeta(html, "property", "og:title", metadata.title);
    html = replaceMeta(html, "property", "og:description", metadata.description);
    const extra: string[] = [];
    if (metadata.canonical) {
        extra.push(`<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`);
        extra.push(`<meta property="og:url" content="${escapeHtml(metadata.canonical)}" />`);
    }
    if (metadata.schema) {
        // Escape '<' to prevent closing the script element in JSON data.
        extra.push(`<script id="page-schema" type="application/ld+json">${JSON.stringify(metadata.schema).replace(/</g, "\\u003c")}</script>`);
    }
    if (!/<\/head>/i.test(html)) throw new Error("Missing HTML head");
    return html.replace(/<\/head>/i, () => `${extra.join("\n    ")}\n  </head>`);
}

export function createRouteHtml(template: string): Map<string, string> {
    const output = new Map<string, string>();
    for (const path of routePaths()) {
        const filename = path === "/" ? "index.html" : `${path.slice(1)}.html`;
        if (output.has(filename) || filename === "404.html") throw new Error(`Duplicate or reserved route: ${path}`);
        output.set(filename, renderRouteHtml(template, path));
    }
    output.set("404.html", renderRouteHtml(template, "/404"));
    return output;
}
