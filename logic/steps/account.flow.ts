import { expect, Page } from "@playwright/test";
import ContactUsPage from "../pages/contactus.page";
import { Step } from "../../core/anotations";


export interface ContactUsData {
    name: string,
    email: string,
    subject: string,
    message: string,
    filePath?: string
}

export default class AccountFlow {
    private readonly _successfulContactUsSubmitionText = "Success! Your details have been submitted successfully.";

    private readonly _contactuspage: ContactUsPage;

    constructor(page: Page) {
        this._contactuspage = new ContactUsPage(page);
    }

    @Step()
    public async goToContactusPageAsync(baseUrl: string): Promise<void> {
        await this._contactuspage.goToAsync(baseUrl);
        expect(await this._contactuspage.isLoadedAsync()).toBeTruthy();
    }

    @Step()
    public async fillInContactUsFormAsync(data: ContactUsData): Promise<void> {
        await this._contactuspage.insertTextAsync(this._contactuspage.nameInputLocator, data.name);
        await this._contactuspage.insertTextAsync(this._contactuspage.emailInputLocator, data.email);
        await this._contactuspage.insertTextAsync(this._contactuspage.subjectLocator, data.subject);
        await this._contactuspage.insertTextAsync(this._contactuspage.messageLcoator, data.message);

        if (data.filePath) {
            await this._contactuspage.uploadFilesAsync(this._contactuspage.uploadFileInputLocator, data.filePath);
        }

        await this._contactuspage.clickAsync(this._contactuspage.submitFormButtonLocator);
    }

    @Step()
    public async confirmContactUsFormSubmitedAsync(): Promise<void>{
        await this._contactuspage.submitFormConfirmationDivLOcator.waitFor({ state: "visible" });

        const successText = await this._contactuspage.getTextAsync(this._contactuspage.submitFormConfirmationDivLOcator);

        expect(successText.trim()).toBe(this._successfulContactUsSubmitionText);
    }
}   