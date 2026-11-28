import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  base: "/memoir-paragraph-unpacked/",
  tanstackStart: {
    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index.html",
      },
    },
    server: { entry: "server" },
  },
});
