import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // "@/components/Button" -> "src/components/Button"
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // The backend only allows requests from port 3000 (BACKEND_CORS_ORIGINS).
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
});
