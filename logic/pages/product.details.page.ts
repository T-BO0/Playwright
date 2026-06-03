import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class ProductDetailsPage extends BasePage {

    //#region Locators
    readonly writteYourReviewLinkLocator: Locator;
    readonly prodictImageLocator: Locator;
    readonly productNameHeaderLocatpr: Locator;
    readonly productPriceSpanLocator: Locator;
    //#endregion

    constructor(page:Page) {
        super(page);

        this.writteYourReviewLinkLocator = this._page.getByRole("link", { name: "Write Your Review" });
        this.prodictImageLocator = this._page.locator(".view-product img");
        this.productNameHeaderLocatpr = this._page.locator(".product-information h2");
        this.productPriceSpanLocator = this._page.getByText("Rs.");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.writteYourReviewLinkLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}