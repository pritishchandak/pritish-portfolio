import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Local-only owner tools (job-description tailoring). Run with `npm run owner`.
 * This config is never used by `npm run build`, so nothing here is published.
 */
process.env.OWNER_TOOL = "1";

export default defineConfig({
  root: resolve(__dirname, "tools/owner"),
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5174, strictPort: true, fs: { allow: [resolve(__dirname)] } },
  build: { outDir: resolve(__dirname, "node_modules/.owner-tool-dist"), emptyOutDir: true },
  css: { postcss: resolve(__dirname) },
});
