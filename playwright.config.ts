// Runs browser checks against the built GitHub Pages subpath.
import { defineConfig } from '@playwright/test';

const port = Number(process.env.UINYA_TEST_PORT ?? 4187);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error('UINYA_TEST_PORT must be an integer between 1024 and 65535');
}
const baseURL = `http://127.0.0.1:${port}/UInya/`;

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    browserName: 'chromium',
    locale: 'ja-JP',
    viewport: { width: 1440, height: 1000 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  webServer: {
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    env: { BASE_PATH: '/UInya' },
    reuseExistingServer: false,
    timeout: 120_000
  }
});
