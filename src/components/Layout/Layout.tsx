import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import StarsBackground from "../StarsBackground/StarsBackground";
import { getPageMetadata } from "../../content/site/metadata";

export default function Layout() {
    const { pathname } = useLocation();
    const mainRef = useRef<HTMLElement>(null);
    const previousPath = useRef(pathname);

    useEffect(() => {
        const metadata = getPageMetadata(pathname);
        document.title = metadata.title;
        const setMeta = (selector: string, content: string) => document.querySelector(selector)?.setAttribute("content", content);
        setMeta('meta[name="description"]', metadata.description);
        setMeta('meta[name="robots"]', metadata.robots);
        setMeta('meta[property="og:title"]', metadata.title);
        setMeta('meta[property="og:description"]', metadata.description);
        const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (metadata.canonical) {
            const link = canonical ?? document.createElement("link");
            link.rel = "canonical";
            link.href = metadata.canonical;
            if (!canonical) document.head.append(link);
            let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
            if (!ogUrl) {
                ogUrl = document.createElement("meta");
                ogUrl.setAttribute("property", "og:url");
                document.head.append(ogUrl);
            }
            ogUrl.content = metadata.canonical;
        } else {
            canonical?.remove();
            document.querySelector('meta[property="og:url"]')?.remove();
        }
        const existingSchema = document.getElementById("page-schema");
        if (metadata.schema) {
            const script = existingSchema ?? document.createElement("script");
            script.id = "page-schema";
            script.setAttribute("type", "application/ld+json");
            script.textContent = JSON.stringify(metadata.schema);
            if (!existingSchema) document.head.append(script);
        } else existingSchema?.remove();

        if (previousPath.current !== pathname) {
            mainRef.current?.focus({ preventScroll: true });
            previousPath.current = pathname;
        }
    }, [pathname]);

    return (
        <div className="app">
            <StarsBackground />
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Navbar />
            <main id="main-content" className="page" ref={mainRef} tabIndex={-1}>
                <Outlet />
            </main>
            <ScrollRestoration />
        </div>
    );
}
