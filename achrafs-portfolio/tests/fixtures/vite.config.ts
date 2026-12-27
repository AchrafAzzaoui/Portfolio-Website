import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import { portfolioSite } from "../../scripts/site-plugin.ts";

export default defineConfig({
  plugins: [react(), portfolioSite(["tests/fixtures/content"])],
});
