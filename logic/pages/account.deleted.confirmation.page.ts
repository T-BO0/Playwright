import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class AccountDeletedConfirmationPage extends BasePage{

    //#region 
    readonly accountDeletedHeaderLocator: Locator;
    readonly continueButtonLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.accountDeletedHeaderLocator = this._page.getByText("Account Deleted!");
        this.continueButtonLocator = this._page.getByTestId("continue-button");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.accountDeletedHeaderLocator.waitFor({ state: "visible" });
            await this.continueButtonLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}