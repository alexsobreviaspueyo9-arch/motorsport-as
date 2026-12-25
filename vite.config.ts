import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Puerto fijo: el simulador solo envía vueltas (postMessage) a http://localhost:5173
declare const process: { env: Record<string, string | undefined> };

// En GitHub Pages la web vive en /motorsport-as/ (el workflow pone PAGES_BASE)
export default defineConfig({
  base: process.env.PAGES_BASE || "/",
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
