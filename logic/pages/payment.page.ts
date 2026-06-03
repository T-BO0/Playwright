import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class PaymentPage extends BasePage {

    //#region Locators
    readonly nameOnCardInputLocator: Locator;
    readonly cardNumberInputLocator: Locator;
    readonly cvcInputLocator: Locator;
    readonly expirationMonthInputLocator: Locator;
    readonly expirationYearInputLocator: Locator;
    readonly payNConfirmButtonLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);
        
        this.nameOnCardInputLocator = this._page.getByTestId("name-on-card");
        this.cardNumberInputLocator = this._page.getByTestId("card-number");
        this.cvcInputLocator = this._page.getByTestId("cvc");
        this.expirationMonthInputLocator = this._page.getByTestId("expiry-month");
        this.expirationYearInputLocator = this._page.getByTestId("expiry-year");
        this.payNConfirmButtonLocator = this._page.getByTestId("pay-button");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.nameOnCardInputLocator.waitFor({ state: "visible" });
            await this.cardNumberInputLocator.waitFor({ state: "visible" });
            await this.cvcInputLocator.waitFor({ state: "visible" });
            await this.expirationMonthInputLocator.waitFor({ state: "visible" });
            await this.expirationYearInputLocator.waitFor({ state: "visible" });
            await this.payNConfirmButtonLocator.waitFor({ state: "visible" });

            return true;
        } catch {
            return false;
        }
    }
}