import { Product } from "../../logic/services/product.service";
import { apiTest, expect } from "../fixtures";

apiTest.describe("product api test",  () => {
    apiTest("@T14 Get products list", {tag: ["@T14", "@api", "@product"] }, async ({ productService }) => {
        const response = await productService.getProductsAsync();

        productService.validateGetProductsResponseSuccessful(response);
    });

    apiTest("@T15 Add to products list", {tag: ["@T15", "@api", "@product"] }, async ({ productService }) => {
        const data: Product = {
            id: 999,
            name: "name",
            price: "gela 20",
            brand: "shotiko",
            category: {
                usertype: {
                    usertype: "dude"
                },
                category: "top"
            }
        };

        const response = await productService.postProductsAsync(data);

        productService.validatePostProductsResponseNotAllowed(response);
    });

    apiTest("@T16 Search product", {tag: ["@T16", "@api", "@product"] }, async ({ productService }) => {
        const searchKeyWord = "top";

        const response = await productService.searchProductAsync(searchKeyWord);

        productService.validateSearchProductSuccessful(response, searchKeyWord);
    });

    apiTest("@T17 Search product with no search param", {tag: ["@T17", "@api", "@product"] }, async ({ productService }) => {
        const noSearchKeyword = "";
        const response = await productService.searchProductAsync(noSearchKeyword);

        expect(response.data.responseCode).toBe(400);
    });
});


