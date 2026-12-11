import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { holdingMetadata, SITE_PAGES, SYSTEM_PAGES } from "./src/data/site.ts";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

// Vercel serves these documents to link preview crawlers before React loads.
function staticSharePages(): Plugin {
  return {
    name: "holding-share-pages",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset" || typeof entry.source !== "string") {
          throw new Error("Expected Vite's generated index.html");
        }
        const template = entry.source;
        if (!template.includes("<!-- holding-share-tags -->")) {
          throw new Error("index.html is missing the holding share tag marker");
        }

        function render(pathname: string) {
          const { title, canonical, meta } = holdingMetadata(pathname);
          const tags = [
            `<title>${escapeHtml(title)}</title>`,
            `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
            ...Object.entries(meta).map(([key, value]) => {
              const attribute = key.startsWith("og:") ? "property" : "name";
              return `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
            }),
          ];
          return template.replace("<!-- holding-share-tags -->", tags.join("\n    "));
        }

        entry.source = render("/");
        for (const page of [...SITE_PAGES, ...SYSTEM_PAGES]) {
          this.emitFile({
            type: "asset",
            fileName: `${page.to.slice(1)}.html`,
            source: render(page.to),
          });
        }
      },
    },
  };
}

export default defineConfig(({ command }) => ({
  plugins: [react(), staticSharePages()],
  define: {
    "import.meta.env.COURSE_TRACKING_ENABLED": JSON.stringify(
      command === "build"
      && process.env.VERCEL_ENV === "production"
      && process.env.VITE_LIVE_CALLS === "true",
    ),
  },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        crashCourse: resolve(import.meta.dirname, "crash-course.html"),
      },
    },
  },
}));
