/** @type {import('@playwright/test').PlaywrightTestConfig} */
export default {
  testDir: './specs',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev:web',
    port: 5173,
    reuseExistingServer: true,
  },
};
