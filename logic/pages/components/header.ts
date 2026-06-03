import { Locator, Page } from "@playwright/test";
import BasePage from "../../../core/base.page";

export default class Header extends BasePage{
    
    //#region Locators
    readonly logoutLinkLocator: Locator;
    readonly deleteAccountLinkLocator: Locator;
    readonly signinSignupLinkLocator: Locator;
    readonly cartLinkLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);
        
        this.logoutLinkLocator = this._page.getByRole("link", { name: " Logout" });
        this.deleteAccountLinkLocator = this._page.getByRole("link", { name: " Delete Account" });
        this.signinSignupLinkLocator = this._page.getByRole("link", { name: " Signup / Login" });
        this.cartLinkLocator = this._page.getByRole("link", { name: " Cart" });
    }

    public async isLogedInAsync(): Promise<boolean> {
        const isLogedIn = await this.logoutLinkLocator.isVisible();
        return isLogedIn;
    }
}