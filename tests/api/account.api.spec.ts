import { apiTest } from "../fixtures";

apiTest.describe("account tetss", () => {
    apiTest("@T20 Check account exist", {tag: ["@T20", "@api", "@account"] }, async ({ accountService }) => {
        const email = "cap.america@avg.com";
        const password = "Pa$$w0rd";

        const response = await accountService.checkAccountExistsAsync(email, password);

        accountService.verifyAccountExists(response);
    });

    apiTest("@T21 Check account exists with non-existing email", {tag: ["@T21", "@api", "@account"] }, async ({ accountService }) => {
        const email = "cap.marvel@avg.com";
        const password = "Pa$$w0rd";

        const response = await accountService.checkAccountExistsAsync(email, password);

        accountService.verifyAccountExistsFail(response);
    });

    apiTest("@T22 Check account exists with incorrect password", {tag: ["@T21", "@api", "@account"] }, async ({ accountService }) => {
        const email = "cap.america@avg.com";
        const password = "invalidPa$$w0rd";

        const response = await accountService.checkAccountExistsAsync(email, password);

        accountService.verifyAccountExistsFail(response);
    });
});