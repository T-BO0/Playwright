import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class LoginSignupPage extends BasePage{

    //#region Locators
    readonly signupUserameInputLocator: Locator;
    readonly signupEmailInputLocator: Locator;
    readonly signupButtonLocator: Locator;
    readonly emailAlreadyExistsErrorLocator: Locator;

    readonly signinEmailInputLocator: Locator;
    readonly signinPasswordInputLocator: Locator;
    readonly signinButtonLocator: Locator;
    emailOrPasswordInvalidErrorLcoator: Locator;
    //#endregion 
    
    constructor(page: Page) {
        super(page);

        this.signupUserameInputLocator = this._page.getByRole("textbox", { name: "Name" });
        this.signupEmailInputLocator = this._page.getByTestId("signup-email");
        this.signupButtonLocator = this._page.getByRole("button", { name: "Signup" });
        this.emailAlreadyExistsErrorLocator = this._page.getByText("Email Address already exist!");

        this.signinEmailInputLocator = this._page.getByTestId("login-email");
        this.signinPasswordInputLocator = this._page.getByTestId("login-password");
        this.signinButtonLocator = this._page.getByTestId("login-button");
        this.emailOrPasswordInvalidErrorLcoator = this._page.getByText("Your email or password is");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.signupUserameInputLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
    
}