import { defineConfig, devices } from "@playwright/test";

// PLAYWRIGHT_CHANNEL=chrome usa o Chrome instalado em vez do navegador baixado pelo Playwright.
const channel = process.env.PLAYWRIGHT_CHANNEL;

/** Os testes abrem a página pronta (`out/`), a mesma que vai para a hospedagem. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: "http://localhost:3110", trace: "retain-on-failure", locale: "pt-BR" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: { command: "node scripts/serve-out.mjs 3110", url: "http://localhost:3110", reuseExistingServer: false },
});
