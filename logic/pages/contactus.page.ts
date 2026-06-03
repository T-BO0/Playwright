import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";


export default class ContactUsPage extends BasePage {
    private readonly _url = "contact_us";
    //#region Locators
    readonly headingLocator: Locator;

    readonly nameInputLocator: Locator;
    readonly emailInputLocator: Locator;
    readonly subjectLocator: Locator;
    readonly messageLcoator: Locator;
    readonly uploadFileInputLocator: Locator;
    readonly submitFormButtonLocator: Locator;
    readonly submitFormConfirmationDivLOcator: Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.headingLocator = this._page.getByRole("heading", { name: "Contact Us" });

        this.nameInputLocator = this._page.getByTestId("name");
        this.emailInputLocator = this._page.getByTestId("email");
        this.subjectLocator = this._page.getByTestId("subject");
        this.messageLcoator = this._page.getByTestId("message");
        this.uploadFileInputLocator = this._page.locator("[type='file']");
        this.submitFormButtonLocator = this._page.getByTestId("submit-button");
        this.submitFormConfirmationDivLOcator = this._page.locator("#contact-page").getByText("Success! Your details have");
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {   
            await this.headingLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }

    override async goToAsync(baseUrl: string): Promise<void> {
        await this._page.goto(`${baseUrl}/${this._url}`);
    }
}