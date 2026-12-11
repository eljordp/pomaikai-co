import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { holdingMetadata, HOLDING_ORIGIN, SITE_PAGES, SYSTEM_PAGES } from "./src/data/site.ts";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

// Vercel serves these documents to link preview crawlers before React loads.
function staticSharePages(shareOrigin: string): Plugin {
  return {
    name: "holding-share-pages",
    transformIndexHtml(html) {
      return html.replaceAll("{{holdingShareOrigin}}", shareOrigin);
    },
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
          const { title, canonical, meta } = holdingMetadata(pathname, shareOrigin);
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

const REVIEW_ORIGIN = "https://pomaikai-preview.vercel.app";

export default defineConfig(({ command }) => {
  const shareOrigin = command === "build" && process.env.POMAIKAI_REVIEW_ORIGIN === REVIEW_ORIGIN
    ? REVIEW_ORIGIN
    : HOLDING_ORIGIN;

  return {
    plugins: [react(), staticSharePages(shareOrigin)],
    define: {
      "import.meta.env.POMAIKAI_SHARE_ORIGIN": JSON.stringify(shareOrigin),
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
  };
});
