import { defineConfig } from "vite-plus";

export default defineConfig({
  // Static landing page; index.html at project root is the entry.
  root: ".",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
});
