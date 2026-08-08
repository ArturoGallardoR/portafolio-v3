import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' keeps assets relative so the build works from any GitHub Pages subpath
export default defineConfig({
  plugins: [react()],
  base: "./",
});
