import { defineConfig } from "@playwright/test";
import baseConfig from "./playwright.config";

/**
 * Captures screenshots against the same production server and seeded test
 * database as the end-to-end suite. These projects write files instead of
 * asserting, so they are not part of `pnpm verify` or CI.
 */
export default defineConfig(baseConfig, {
  testDir: "./tests/screenshots",
  retries: 0,
  reporter: "list",
  timeout: 600_000,
  // Fail fast when a control is missing instead of waiting for the test timeout.
  use: { actionTimeout: 15_000 },
  projects: [
    { name: "readme", testMatch: "readme.spec.ts" },
    { name: "review", testMatch: "review.spec.ts" },
  ],
});
