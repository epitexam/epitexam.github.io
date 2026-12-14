import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  globalTimeout: 60 * 60 * 1000,
  use: {
    baseURL: "http://localhost:4321",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    // WebKit est activé en CI (dépendances système installées) ou via
    // PLAYWRIGHT_WEBKIT=1 après `npx playwright install --with-deps webkit`.
    ...(process.env.CI || process.env.PLAYWRIGHT_WEBKIT
      ? [{ name: "webkit", use: { ...devices["Desktop Safari"] } }]
      : []),
  ],
  webServer: {
    // --ignore-lock force le premier plan : dans un contexte d'agent,
    // Astro 7 passe sinon le serveur en arrière-plan et le process rendu
    // à Playwright se termine immédiatement.
    command: "npm run preview -- --ignore-lock",
    url: "http://localhost:4321",
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
});
