import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// while developing, everything that is not React comes from the Express server on port 3000
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: Object.fromEntries(
      ["/api", "/css", "/images", "/uploads"].map((p) => [p, "http://localhost:3000"])
    ),
  },
});
