import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const BASE_URL = process.env.BASE_URL ?? process.env.LOCAL_URL!;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' },
  },
  snapshotPathTemplate:
    '{testDir}/../__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
  reporter: [['html']],
  projects: [
    {
      name: 'desktop',
      use: { baseURL: BASE_URL, ...devices['Desktop Chrome'] },
    },
  ],
});
