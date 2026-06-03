import test from "@playwright/test";
import { SignupData } from "../../logic/steps/auth.flow";
import { expect, uiTest } from "../fixtures";


test.describe.serial("auth tests", () => {
    const signUpData: SignupData = {
        title: "Mr",
        userName: "tony",
        password: "Pa$$w0rd",
        email: "tony.stark@avg.com",
        dayOfBirth: "28",
        monthOfBirth: "10",
        yearOfBirth: "1995",
        signupForNewsletter: true,
        receiveOffers: true,
        firstName: "torny",
        lastName: "stark",
        company: "avangers",
        address: "malibut clif",
        secondAddress: "anywhere",
        counrty: "United States",
        state: "LA",
        city: "California",
        zipcode: "1209",
        mobileNumber: "19308829933"
    };
    
    uiTest.beforeEach("setup Login Page", async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/login`);
    });

    uiTest.beforeAll("remove newlly registered user", async ({ accountService }) => {
        const accExistsResponse = await accountService.checkAccountExistsAsync(signUpData.email, signUpData.password);
        const accExists = accountService.isAccountExists(accExistsResponse);

        if (accExists)
            await accountService.deleteAccountAsync(signUpData.email, signUpData.password);
    });

    uiTest("@T1 Register User", {tag: ["@T1", "@ui", "@auth"] }, async ({ authFlow }) => {
        await authFlow.fillInNewUserDataOnLoginPageAsync(signUpData.userName, signUpData.email);

        await authFlow.fillInAccountInformationAsync(signUpData);

        await authFlow.fillInAddressInformationAsync(signUpData);

        await authFlow.submitSignupFormAsync();

        await authFlow.confirmSuccessfulSignupAsync();
    });

    uiTest("@T5 Register User with existing Email", {tag: ["@T5", "@ui", "@auth"] }, async ({ authFlow }) => {
        const email = "cap.america@avg.com";
        const username = "cap";

        await authFlow.fillInNewUserDataOnLoginPageAsync(username, email);

        await authFlow.validateEmailTakenAsync();
    });

    uiTest("@T4 Log out user", {tag: ["@T4", "@ui", "@auth"] }, async ({ authFlow }) => {
        const email = "cap.america@avg.com";
        const password = "Pa$$w0rd";

        await authFlow.signinAsync(email, password);

        await authFlow.signoutAsync();
    });

    uiTest("@T3 Login user with correct email and password", {tag: ["@T3", "@ui", "@auth"] }, async ({ authFlow }) => {
        const email = "cap.america@avg.com";
        const password = "Pa$$w0rd";

        await authFlow.fillInSignInDetailsAsync(email, password);

        const signinWasSuccessful = await authFlow.verifySingInWasSuccessfulAsync();
        expect(signinWasSuccessful).toBeTruthy();
    });

    uiTest("@T13 Login with incorrect email", {tag: ["@T13", "@ui", "@auth"] }, async ({ authFlow }) => {
        const email = "cap.marvel@avg.com";
        const password = "Pa$$w0rd";

        await authFlow.fillInSignInDetailsAsync(email, password);

        const signinWasSuccessful = await authFlow.verifySingInWasSuccessfulAsync();
        expect(signinWasSuccessful).toBeFalsy();
    });

    uiTest("@T2 Login with incorrect password", {tag: ["@T2", "@ui", "@auth"] }, async ({ authFlow }) => {
        const email = "cap.marvel@avg.com";
        const password = "Pa$$ward";

        await authFlow.fillInSignInDetailsAsync(email, password);

        const signinWasSuccessful = await authFlow.verifySingInWasSuccessfulAsync();
        expect(signinWasSuccessful).toBeFalsy();
    });
});
