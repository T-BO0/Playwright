import AuthFlow from "../logic/steps/auth.flow";
import ProductFlow from "../logic/steps/product.flow";
import CheckoutFlow from "../logic/steps/checkout.flow";
import SubscriptionFlow from "../logic/steps/subscribtion.flow";
import AccountFlow from "../logic/steps/account.flow";
import ProductService from "../logic/services/product.service";
import BrandService from "../logic/services/brand.service";
import AccountService from "../logic/services/account.service";
import ApiClient from "../core/api.client";
import { test as base } from "@playwright/test";

type UiFixture = {
    authFlow: AuthFlow,
    productFlow: ProductFlow,
    checkoutFlow: CheckoutFlow,
    subscriptionFlow: SubscriptionFlow,
    accountFlow: AccountFlow,
    accountService: AccountService
}

type ApiFixture = {
    productService: ProductService,
    brandService: BrandService,
    accountService: AccountService
} 

export const uiTest = base.extend<UiFixture>({
    context: async ({ context }, use) => {
        // close popup
        context.on("page", async page => {
            if (await page.opener())
                await page.close();
        });

        // Block ad/tracker requests
        await context.route("**/*", async route => {
        const url = route.request().url();

        const blockedDomains = [
            "doubleclick.net",
            "googlesyndication.com",
            "googleadservices.com",
            "adservice.google.com",
            "facebook.net",
            "analytics",
        ];

        if (blockedDomains.some(domain => url.includes(domain))) {
            return route.abort();
        }

        await route.continue();
        });
        
        await use(context);
    },

    authFlow: async ({ page }, use) => {
        const authFlow = new AuthFlow(page);
        await use(authFlow);
    },

    productFlow: async ({ page }, use) => {
        const productFlow = new ProductFlow(page);
        await use(productFlow);
    },

    checkoutFlow: async ({ page }, use) => {
        const checkoutFlow = new CheckoutFlow(page);
        await use(checkoutFlow);
    },

    subscriptionFlow: async ({ page }, use) => {
        const subscriptionFlow = new SubscriptionFlow(page);
        await use(subscriptionFlow);
    },

    accountFlow: async ({ page }, use) => {
        const accountFlow = new AccountFlow(page);
        await use(accountFlow);
    },
    
    accountService: async ({ baseURL }, use) => {
        const client = new ApiClient();
        await client.initAsync(`${baseURL}/api/`);
        const accountService = new AccountService(client.getClient);
        await use(accountService);
    }
});

export const apiTest = base.extend<ApiFixture>({
    productService: async ({ baseURL }, use) => {
        const client = new ApiClient();
        await client.initAsync(`${baseURL}/api/`);
        const productService = new ProductService(client.getClient);
        await use(productService);
    },

    brandService: async ({ baseURL }, use) => {
        const client = new ApiClient();
        await client.initAsync(`${baseURL}/api/`);
        const brandService = new BrandService(client.getClient);
        await use(brandService);
    },

    accountService: async ({ baseURL }, use) => {
        const client = new ApiClient();
        await client.initAsync(`${baseURL}/api/`);
        const accountService = new AccountService(client.getClient);
        await use(accountService);
    }
});

export { expect } from "@playwright/test";