import { uiTest } from "../fixtures";

uiTest.describe("subscription tests", () => {

    uiTest("@T10 Verify Subscription in Home page", {tag: ["@T10", "@ui", "@subscription"] }, async ({ subscriptionFlow, baseURL }) => {
        await subscriptionFlow.navigateToHomePageAsync(baseURL!);

        await subscriptionFlow.subscirbeAsync("email@gmail.com");

        await subscriptionFlow.verifySubscriptionSuccessfulAsync();
    });

    uiTest("@T12 Subscribe from cart page", {tag: ["@T12", "@ui", "@subscription"] }, async ({ subscriptionFlow, baseURL }) => {
        await subscriptionFlow.navigateToCartPageAsync(baseURL!);

        await subscriptionFlow.subscirbeAsync("email@gmail.com");

        await subscriptionFlow.verifySubscriptionSuccessfulAsync();
    });
});