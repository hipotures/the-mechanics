import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { faviconSvg } from "./scripts/brand-svg.mjs";

export default defineConfig({
  base: "./",
  plugins: [
    tailwindcss(),
    {
      name: "mechanics-favicon",
      transformIndexHtml() {
        const logo = readFileSync(new URL("./brand/the-mechanics.svg", import.meta.url), "utf8");
        return [{ tag: "link", attrs: { rel: "icon", type: "image/svg+xml", href: `data:image/svg+xml,${encodeURIComponent(faviconSvg(logo))}` }, injectTo: "head" }];
      },
    },
  ],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: {
    outDir: "dist/playground",
    emptyOutDir: true,
    // ECharts (tree-shaken, ~550 kB min / ~180 kB gzip) dominates the bundle; expected for the playground.
    chunkSizeWarningLimit: 1000,
  },
});
