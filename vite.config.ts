import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset paths relative, so the same build works on
// GitHub Pages (username.github.io/repo-name/) and on any static host.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
