import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";
import { createRouteHtml } from "./build-tools/routeHtml";

function routeHtml(): Plugin {
    return {
        name: "portfolio-route-html",
        apply: "build",
        generateBundle: {
            order: "post",
            handler(_options, bundle) {
                const index = bundle["index.html"];
                if (!index || index.type !== "asset") return;
                const template = typeof index.source === "string" ? index.source : new TextDecoder().decode(index.source);
                for (const [fileName, source] of createRouteHtml(template)) {
                    if (fileName === "index.html") index.source = source;
                    else this.emitFile({ type: "asset", fileName, source });
                }
            },
        },
    };
}

export default defineConfig({
    plugins: [react(), cloudflare(), routeHtml()],
});
