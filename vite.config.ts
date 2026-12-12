import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    pages: [
      { path: "/" },
      { path: "/work" },
      { path: "/about" },
      { path: "/photography" },
      { path: "/services" },
      { path: "/services/brand-identity" },
      { path: "/services/logo-design" },
      { path: "/services/packaging-design" },
      { path: "/services/poster-design" },
      { path: "/contact" },
    ],
    prerender: {
      enabled: process.platform !== "win32",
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
        config: {
          preset: "vercel",
        },
      }),
    ],
    build: {
      target: "es2022",
      sourcemap: false,
    },
  },
});
