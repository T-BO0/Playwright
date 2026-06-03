import { Locator, Page } from "@playwright/test";
import BasePage from "../../../core/base.page";

export default class Footer extends BasePage {
    
    //#region Locators
    subscribeInputLocator: Locator;
    subscribeButtonLocator: Locator;
    subscribtionSuccessDivLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.subscribeInputLocator = this._page.getByRole("textbox", { name: "Your email address" });
        this.subscribeButtonLocator = this._page.locator("#subscribe");
        this.subscribtionSuccessDivLocator = this._page.locator("#success-subscribe");
    }
}