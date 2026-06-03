import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class HomePage extends BasePage {
    private readonly _ur = "";

    //#region Locators
    readonly mainHeadingLocator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.mainHeadingLocator = this._page.getByRole("heading", { name: "AutomationExercise" });
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.mainHeadingLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}