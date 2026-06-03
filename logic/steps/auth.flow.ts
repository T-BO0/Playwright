import { expect, Page } from "@playwright/test";
import LoginSignupPage from "../pages/login.signup.page";
import SignupPage from "../pages/signup.page";
import SignupSuccessPage from "../pages/signup.success.page";
import AccountDeletedConfirmationPage from "../pages/account.deleted.confirmation.page";
import Header from "../pages/components/header";
import { Step } from "../../core/anotations";

export interface SignupData extends AccountInformation, AddressInformation {  }

export interface AccountInformation {
    title: "Mr" | "Mrs",
    email: string;
    userName: string,
    password: string,
    dayOfBirth: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10"
    | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "20"
    | "21" | "22" | "23" | "24" | "25" | "26" | "27" | "28" | "29" | "30" | "31",
    
    monthOfBirth: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12",
    yearOfBirth: string,
    signupForNewsletter: boolean,
    receiveOffers: boolean
}

export interface AddressInformation {
    firstName:  string,
    lastName: string,
    company?: string,
    address: string,
    secondAddress?: string,
    counrty: "India" | "United States" | "United States" | "United States" | "United States" | "New Zealand" | "Singapore",
    state: string,
    city: string,
    zipcode: string,
    mobileNumber: string
}

export default class AuthFlow {
    private readonly _accountCreatedText = "Account Created!";
    private readonly _accountDeleteddText = "Account Deleted!";

    private readonly _loginSignupPage: LoginSignupPage;
    private readonly _signupPage: SignupPage;
    private readonly _signupSuccessPage: SignupSuccessPage;
    private readonly _accountDeletedConfirmationPage: AccountDeletedConfirmationPage;
    private readonly _headerComponent: Header;

    constructor(page: Page) {
        this._loginSignupPage = new LoginSignupPage(page);
        this._signupPage = new SignupPage(page);
        this._signupSuccessPage = new SignupSuccessPage(page);
        this._headerComponent = new Header(page);
        this._accountDeletedConfirmationPage = new AccountDeletedConfirmationPage(page);
    }

    @Step()
    public async signUpNewUserAsync(data: SignupData): Promise<void>{
        await this.fillInNewUserDataOnLoginPageAsync(data.userName, data.email);
        
        await this.fillInAccountInformationAsync(data);
    }

    @Step()
    public async fillInNewUserDataOnLoginPageAsync(userName:string, email:string): Promise<void>{
        const isLoginPageLoaded = await this._loginSignupPage.isLoadedAsync();
        expect(isLoginPageLoaded).toBeTruthy();

        await this._loginSignupPage
            .insertTextAsync(this._loginSignupPage.signupUserameInputLocator, userName);
        
        await this._loginSignupPage
            .insertTextAsync(this._loginSignupPage.signupEmailInputLocator, email);
        
        await this._loginSignupPage.clickAsync(this._loginSignupPage.signupButtonLocator);
    }

    @Step()
    public async fillInAccountInformationAsync(data: AccountInformation): Promise<void>{
        const isSignupPageLoaded = await this._signupPage.isLoadedAsync();
        expect(isSignupPageLoaded).toBeTruthy();

        await this._signupPage.clickAsync(this._signupPage.titleRadioLocator(data.title));

        const name = await this._signupPage.getInputTextvalue(this._signupPage.nameInputLocator);
        expect(name).toBe(data.userName);

        const email = await this._signupPage.getInputTextvalue(this._signupPage.emailInputLocator);
        expect(email).toBe(data.email);

        await this._signupPage.insertTextAsync(this._signupPage.passwordInputLocator, data.password);

        await this._signupPage.selectOptionAsync(this._signupPage.dayOfBirthSeLectLocator, data.dayOfBirth);

        await this._signupPage.selectOptionAsync(this._signupPage.monthOfBirthSelectLocator, data.monthOfBirth);

        await this._signupPage.selectOptionAsync(this._signupPage.yearOfBirthSelectLocator, data.yearOfBirth);

        if (data.signupForNewsletter) await this._signupPage.clickAsync(this._signupPage.signupForNewsLetterCheckBoxLocator);
        if (data.receiveOffers) await this._signupPage.clickAsync(this._signupPage.receiveOffersCheckBoxLocator);
    }

    @Step()
    public async fillInAddressInformationAsync(data: AddressInformation): Promise<void>{
        await this._loginSignupPage.insertTextAsync(this._signupPage.firstnameInputLocator, data.firstName);

        await this._loginSignupPage.insertTextAsync(this._signupPage.lastNameInputLocator, data.lastName);

        if (data.company) await this._signupPage.insertTextAsync(this._signupPage.companyinputLocator, data.company);

        await this._signupPage.insertTextAsync(this._signupPage.addressInputLocator, data.address);

        if (data.secondAddress) await this._signupPage.insertTextAsync(this._signupPage.secondAddressInputLocator, data.secondAddress);

        await this._signupPage.selectOptionAsync(this._signupPage.countrySelectLocator, data.counrty);

        await this._signupPage.insertTextAsync(this._signupPage.stateInputLocator, data.state);

        await this._signupPage.insertTextAsync(this._signupPage.cityInputLocator, data.city);

        await this._signupPage.insertTextAsync(this._signupPage.zipcodeInputLocator, data.zipcode);

        await this._signupPage.insertTextAsync(this._signupPage.mobileNumberLocator, data.mobileNumber);
    }

    @Step()
    public async submitSignupFormAsync(): Promise<void>{
        await this._signupPage.clickAsync(this._signupPage.createAccountButton);
    }

    @Step()
    public async confirmSuccessfulSignupAsync(): Promise<void> {
        const isSuccessPageLoaded = await this._signupSuccessPage.isLoadedAsync();
        const successText = await this._signupSuccessPage.getTextAsync(this._signupSuccessPage.successHeader);

        expect(isSuccessPageLoaded).toBeTruthy();
        expect(successText).toContain(this._accountCreatedText);

        await this._signupSuccessPage.clickAsync(this._signupSuccessPage.continueButton);

        await this._headerComponent.logoutLinkLocator.waitFor({ state: "visible" });
        const logoutButtonIsDisplayed = await this._headerComponent.isElementVisible(this._headerComponent.logoutLinkLocator);
        expect(logoutButtonIsDisplayed).toBeTruthy();
    }

    @Step()
    public async signinAsync(email: string, password: string): Promise<void> {
        
        const isLoginPageLoaded = await this._loginSignupPage.isLoadedAsync();
        expect(isLoginPageLoaded).toBeTruthy();

        await this.fillInSignInDetailsAsync(email, password);
    }

    @Step()
    public async fillInSignInDetailsAsync(email: string, password: string): Promise<void> {
        await this._loginSignupPage.insertTextAsync(this._loginSignupPage.signinEmailInputLocator, email);
        await this._loginSignupPage.insertTextAsync(this._loginSignupPage.signinPasswordInputLocator, password);
        await this._loginSignupPage.clickAsync(this._loginSignupPage.signinButtonLocator);
    }

    @Step()
    public async verifySingInWasSuccessfulAsync(): Promise<boolean>{
        await this._loginSignupPage.emailOrPasswordInvalidErrorLcoator
            .or(this._headerComponent.logoutLinkLocator)
            .waitFor({ state: "visible" });
        
        const credentialsWereInvalid = await this._loginSignupPage.isElementVisible(this._loginSignupPage.emailOrPasswordInvalidErrorLcoator);
        const logoutButtonIsVisible = await this._headerComponent.isElementVisible(this._headerComponent.logoutLinkLocator);

        return !credentialsWereInvalid && logoutButtonIsVisible;
    }

    @Step()
    public async signoutAsync(): Promise<void> {
        await this._headerComponent.logoutLinkLocator.waitFor({state:"visible"});
        
        await this._headerComponent.clickAsync(this._headerComponent.logoutLinkLocator);

        expect(await this._loginSignupPage.isLoadedAsync()).toBeTruthy();
    }

    @Step()
    public async deleteAccountAsync() {
        await this._headerComponent.deleteAccountLinkLocator.waitFor({ state: "visible" });

        await this._headerComponent.clickAsync(this._headerComponent.deleteAccountLinkLocator);
        await this._accountDeletedConfirmationPage.isLoadedAsync();
        await this._accountDeletedConfirmationPage.clickAsync(this._accountDeletedConfirmationPage.continueButtonLocator);
    }

    @Step()
    public async validateEmailTakenAsync(): Promise<void>{
        await this._loginSignupPage.emailAlreadyExistsErrorLocator.waitFor({ state: "visible" });
        expect(await this._loginSignupPage.isElementVisible(this._loginSignupPage.emailAlreadyExistsErrorLocator))
            .toBeTruthy();
    }
}