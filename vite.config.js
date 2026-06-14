import { defineConfig } from "vite";

export default defineConfig({
  build: {
    sourcemap: false,
    lib: {
      entry: "src/tv-calendar-switcher.ts",
      formats: ["es"],
      fileName: () => "tv-calendar-switcher.js",
    },
    outDir: "dist",
    emptyOutDir: true,
  },
});
