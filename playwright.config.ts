import { defineConfig, devices } from "@playwright/test";

const port = 3123;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [320, 390, 1280].map((width) => ({
    name: `${width}px`,
    use: { ...devices["Desktop Chrome"], viewport: { width, height: width < 1000 ? 740 : 800 } },
  })),
  webServer: {
    command: `npm run build && npm run start -- -p ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
