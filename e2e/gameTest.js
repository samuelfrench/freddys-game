import { test as base, expect } from '@playwright/test';

export const test = base.extend({
    page: async ({ page }, use) => {
        await page.route(/https:\/\/[^/]*(?:googletagmanager|google-analytics)\.com\//, (route) =>
            route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
        );
        await use(page);
    }
});

export { expect };
