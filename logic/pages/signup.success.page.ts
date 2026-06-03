import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class SignupSuccesspage extends BasePage {
    
    readonly successHeader: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);

        this.successHeader = this._page.getByTestId("account-created");
        this.continueButton = this._page.getByTestId("continue-button");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.successHeader.waitFor({ state: "visible" });
            await this.continueButton.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}