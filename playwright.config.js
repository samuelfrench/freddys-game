import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4737';

export default defineConfig({
    testDir: './e2e',
    timeout: 60000,
    expect: {
        timeout: 10000
    },
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    reporter: 'list',
    use: {
        baseURL,
        trace: 'on-first-retry',
        video: 'on-first-retry',
        headless: true,
    },
    webServer: {
        command: 'BROWSER=none npm run dev -- --host 127.0.0.1 --port 4737 --strictPort',
        url: baseURL,
        reuseExistingServer: false,
        timeout: 30000,
    },
    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
                channel: 'chrome',
                launchOptions: {
                    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
                }
            },
        },
    ],
});
