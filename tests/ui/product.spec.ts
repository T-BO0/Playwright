import { CardDetails } from "../../logic/steps/checkout.flow";
import { uiTest, expect } from "../fixtures";


uiTest.describe("product test", () => {
    const cardDetails: CardDetails = {
        nameOnCard: "tony",
        cardNumber: "10928773",
        cvc: "123",
        expirationMonth: "12",
        expirationYear: "2033"
    };

    uiTest.beforeEach("setup product page", async ({ page, baseURL }) => {
       await page.goto(`${baseURL}/products`);
    });

    uiTest("@T11 Checkout", {tag: ["@T11", "@ui", "@product"] }, async ({productFlow, checkoutFlow }) => {
        await productFlow.searchProductAsync("Top");

        await productFlow.addProductAsync(1);

        await productFlow.productsPageProceedToCartAsync();

        await checkoutFlow.cartPageProceedTocheckoutAsync();

        await checkoutFlow.checkoutPageProceedToPaymentAsync();

        await checkoutFlow.fillCardDetailsAsync(cardDetails);

        await checkoutFlow.paymentPageProceedPaymentConfirmationAsync();
    });

    uiTest("@T9 Search Product", {tag: ["@T9", "@ui", "@product"] }, async ({ productFlow }) => {
        await productFlow.searchProductAsync("Top");

        await productFlow.verifyProductSearchedAsync("Top");
    });

    uiTest("@T8 Verify all Product and product details page", {tag: ["@T8", "@ui", "@product"] }, async ({ productFlow }) => {
        const productNumber = 1;
        
        const productInfo = await productFlow.getProductInfoOnProductsCatalogAsync(productNumber);

        await productFlow.openProductDetailsAsync(productNumber);

        const productDetails = await productFlow.getProductInfoOnProductDetailsPageAsync();

        expect.soft(productInfo.src).toBe(productDetails.src);
        expect.soft(productInfo.name).toBe(productDetails.name);
        expect.soft(productInfo.price).toBe(productDetails.price);
    });
});