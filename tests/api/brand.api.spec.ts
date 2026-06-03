import { apiTest } from "../fixtures";

apiTest.describe("brand api test", () => {

    apiTest("@T18 Get brands list", {tag: ["@T18", "@api", "@brand"] }, async ({ brandService }) => {

        const response = await brandService.getBrandsAsync();

        brandService.verifyBrandsResponseSuccessful(response);
    });

    apiTest("@T19 Update brands", {tag: ["@T19", "@api", "@brand"] }, async ( {brandService} ) => {
        const response = await brandService.putBrandAsync();

        brandService.validatePutMethodNotAllowed(response);
    });
});