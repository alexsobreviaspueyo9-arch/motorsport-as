import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Puerto fijo: el simulador solo envía vueltas (postMessage) a http://localhost:5173
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
