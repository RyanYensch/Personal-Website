import { projects } from "../projects/index.ts";
import { logoLinks } from "../links/logoLink.ts";

export const siteOrigin = "https://ryan.yensch.com";
export const siteName = "Ryan Yensch";
export const introduction = "Mechatronics engineering and computer science student at UNSW. Explore my software, electronics and embedded systems projects.";
export const socialImage = `${siteOrigin}/social-preview.png`;

export const pages = [
    { path: "/", title: "Home", summary: introduction },
    { path: "/projects", title: "Projects", summary: "Software, electronics and embedded systems projects by Ryan Yensch." },
    { path: "/courses", title: "Courses", summary: "My engineering and computer science coursework at UNSW." },
    { path: "/career", title: "Career", summary: "My work experience, education, leadership and achievements." },
    { path: "/links", title: "Contact", summary: "Find my GitHub, LinkedIn and contact details." },
];

export function projectPath({ slug }: { slug: string }): string {
    return `/projects/${encodeURIComponent(slug)}`;
}

export function routePaths(): string[] {
    return [...pages.map(({ path }) => path), ...projects.map(projectPath), "/nfc"];
}

export function getPageMetadata(pathname: string) {
    const path = pathname.replace(/\/+$/, "") || "/";
    const canonicalPath = path === "/nfc" ? "/links" : path;
    const project = projects.find((item) => projectPath(item) === canonicalPath);
    const page = pages.find((item) => item.path === canonicalPath);
    const found = Boolean(project || page);
    const canonical = found ? `${siteOrigin}${canonicalPath}` : null;
    const title = path === "/" ? siteName : `${project?.title ?? page?.title ?? "Page not found"} | ${siteName}`;
    const description = project?.summary ?? page?.summary ?? "The requested page could not be found.";
    const person = {
        "@type": "Person",
        "@id": `${siteOrigin}/#person`,
        name: siteName,
        url: `${siteOrigin}/`,
        sameAs: logoLinks.map(({ ref }) => ref).filter((ref) => ref.startsWith("https://")),
    };
    const schema = path === "/" ? {
        "@context": "https://schema.org", "@type": "ProfilePage", url: canonical,
        name: siteName, description, mainEntity: { ...person, description },
    } : project ? {
        "@context": "https://schema.org", "@type": "WebPage", url: canonical,
        name: project.title, description,
        about: { "@type": "CreativeWork", name: project.title, description, keywords: project.tags.join(", "), url: canonical },
    } : null;
    return { title, description, canonical, robots: found ? "index, follow" : "noindex, follow", schema };
}
