import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: './' makes the built site work on Netlify, Cloudflare Pages, or any folder.
export default defineConfig({
  plugins: [react()],
  base: "/zenxtest2/",
});
