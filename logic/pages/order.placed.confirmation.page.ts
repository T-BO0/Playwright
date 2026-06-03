import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class OrderPlacedConfirmationPage extends BasePage {

    //#region 
    readonly orderPlacedHeaderLocator: Locator;
    readonly continueButtonLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.orderPlacedHeaderLocator = this._page.getByText("Order Placed!");
        this.continueButtonLocator = this._page.getByTestId("continue-button");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.orderPlacedHeaderLocator.waitFor({ state: "visible" });
            await this.continueButtonLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}