import { test as base, APIRequestContext } from '@playwright/test';

type ApiFixtures = {
    apiRequest: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
    apiRequest: async ({ playwright }, use) => {

        const apiRequest = await playwright.request.newContext({
            baseURL: process.env.API_BASE_URL,
            extraHTTPHeaders: {
                Authorization: `Bearer ${process.env.GOREST_TOKEN}`
            }
        });

        await use(apiRequest);

        await apiRequest.dispose();
    },
});

export { expect } from '@playwright/test';