 import { defineConfig, devices } from "@playwright/test";

const sessionStorigFilePath = ".auth/login.json";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 2,
  workers: process.env.CI ? 1 : 4,
  reporter: [
    ["./tests/zephyr-reporter", {
      token: process.env.TOKEN,
      projectkey: process.env.PROJECT_KEY,
    }],
      ["html"]
  ],
  
  use: {
    navigationTimeout: 30_000,
    actionTimeout: 15_000,
    testIdAttribute: "data-qa",
    baseURL: process.env.BASE_URL,
    headless: false,

    trace: "on-first-retry",
  },

  projects: [
    {
      name: "authTests",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /.*auth\.spec\.ts/
    },
    {
      name: "subscriptionsTest",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /.*subscription\.spec\.ts/
    },
    {
      name: "accountTests",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /.*account\.spec\.ts/
    },
    {
      name: "authSetup",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /.*login\.setup\.ts/
    },
    {
      name: "productTests",
      use: { ...devices["Desktop Chrome"], storageState:sessionStorigFilePath},
      dependencies: ["authSetup"],
      testMatch: /.*product\.spec\.ts/,
    },
    {
      name: "apiTests",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /.*api\.spec\.ts/
    },
  ],
});
