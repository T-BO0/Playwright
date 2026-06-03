import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class SignupPage extends BasePage {

    //#region Locators
    public readonly createAccountButton: Locator;

    // account Infor
    public readonly titleRadioLocator: (mrOrMrs: string) => Locator;
    public readonly nameInputLocator: Locator;
    public readonly emailInputLocator: Locator;
    public readonly passwordInputLocator: Locator;
    public readonly dayOfBirthSeLectLocator: Locator;
    public readonly monthOfBirthSelectLocator: Locator;
    public readonly yearOfBirthSelectLocator: Locator;
    public readonly signupForNewsLetterCheckBoxLocator: Locator;
    public readonly receiveOffersCheckBoxLocator: Locator;

    // address info
    public readonly firstnameInputLocator: Locator;
    public readonly lastNameInputLocator: Locator;
    public readonly companyinputLocator: Locator;
    public readonly addressInputLocator: Locator;
    public readonly secondAddressInputLocator: Locator;
    public readonly countrySelectLocator: Locator;
    public readonly stateInputLocator: Locator;
    public readonly cityInputLocator: Locator;
    public readonly zipcodeInputLocator: Locator;
    public readonly mobileNumberLocator: Locator;

    //#endregion

    constructor(page: Page) {
        super(page);

        this.titleRadioLocator = (mrOrMrs: string) => this._page.getByRole("radio", { name: `${mrOrMrs}.` });
        this.nameInputLocator = this._page.getByTestId("name");
        this.emailInputLocator = this._page.getByTestId("email");
        this.passwordInputLocator = this._page.getByTestId("password");
        this.dayOfBirthSeLectLocator = this._page.getByTestId("days");
        this.monthOfBirthSelectLocator = this._page.getByTestId("months");
        this.yearOfBirthSelectLocator = this._page.getByTestId("years");
        this.signupForNewsLetterCheckBoxLocator = this._page.getByRole("checkbox", { name: "Sign up for our newsletter!" });
        this.receiveOffersCheckBoxLocator = this._page.getByRole("checkbox", { name: "Receive special offers from" });

        this.firstnameInputLocator = this._page.getByTestId("first_name");
        this.lastNameInputLocator = this._page.getByTestId("last_name");
        this.companyinputLocator = this._page.getByTestId("company");
        this.addressInputLocator = this._page.getByTestId("address");
        this.secondAddressInputLocator = this._page.getByTestId("address2");
        this.countrySelectLocator = this._page.getByTestId("country");
        this.stateInputLocator = this._page.getByTestId("state");
        this.cityInputLocator = this._page.getByTestId("city");
        this.zipcodeInputLocator = this._page.getByTestId("zipcode");
        this.mobileNumberLocator = this._page.getByTestId("mobile_number");

        this.createAccountButton = this._page.getByTestId("create-account");
    }

    public override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.titleRadioLocator("Mr").waitFor({ state: "visible" });
            await this.titleRadioLocator("Mrs").waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }
}