// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Static site -> dist/ -> served by nginx (see deploy/Dockerfile)
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
