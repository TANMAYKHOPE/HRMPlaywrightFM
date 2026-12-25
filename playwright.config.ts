
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
//import reportingLabs from './reporting-labs.config';

const ENV = process.env.ENV || 'qa';
dotenv.config({ path: `config/.env.${ENV}` });

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? '50%' : undefined,

  reporter: [
    ['list'],

    ['html', {
      outputFolder: 'reports/html-report',
      open: 'never',
    }],

    ['allure-playwright', {
      outputFolder: 'allure-results',
      suiteTitle: true,
    }],

    //['reporting-labs', reportingLabs],
  ],

  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    headless: !!process.env.CI,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
