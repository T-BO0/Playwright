import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class CheckoutPage extends BasePage {

    //#region Locators
    readonly totalPayAmountParagraphLocator: Locator;
    readonly placeOrderLinkLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.totalPayAmountParagraphLocator = this._page.getByRole("row", { name: "Total Amount Rs." }).getByRole("paragraph");
        this.placeOrderLinkLocator = this._page.getByRole("link", { name: "Place Order" });
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.placeOrderLinkLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}