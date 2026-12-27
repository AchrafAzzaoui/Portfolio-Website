import { defineConfig } from "@playwright/test";

const port = 48172;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL,
    reducedMotion: "reduce",
  },
  webServer: [
    {
      command: `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
      url: baseURL,
    },
    {
      command: "npm run dev -- --host 127.0.0.1 --port 48173 --strictPort --config tests/fixtures/vite.config.ts",
      url: "http://127.0.0.1:48173",
    },
  ],
});
