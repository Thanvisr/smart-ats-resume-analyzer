import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://Smart ATS Resume Analyzer-a7p1.onrender.com",
        changeOrigin: true,
      },
    },
  },
});
