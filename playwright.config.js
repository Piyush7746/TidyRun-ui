import { defineConfig, devices } from '@playwright/test';

// Local by default (starts `npm run dev`). To test a deployment instead:
//   E2E_BASE_URL=https://tidyrun-ui.vercel.app npm run test:e2e
const remote = process.env.E2E_BASE_URL;

export default defineConfig({
    testDir: './tests-e2e',
    use: { baseURL: remote || 'http://localhost:3000' },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: remote ? undefined : {
        command: 'npm run dev',
        url: 'http://localhost:3000',
        reuseExistingServer: true,
    },
});
