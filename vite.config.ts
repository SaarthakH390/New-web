import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    pages: [{ path: "/" }, { path: "/archive" }],
    prerender: {
      enabled: true,
      crawlLinks: false,
      concurrency: 2,
    },
    spa: {
      enabled: false,
    },
    sitemap: {
      enabled: false,
    },
  },
  vite: {
    plugins: [
      nitro({
        preset: "vercel",
        vercel: {
          entryFormat: "node",
        },
      }),
    ],
    build: {
      target: "es2022",
      sourcemap: false,
    },
  },
});
