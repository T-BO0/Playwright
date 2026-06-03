import { expect, Page } from "@playwright/test";
import { Step } from "../../core/anotations";
import HomePage from "../pages/home.page";
import Footer from "../pages/components/footer";
import CartPage from "../pages/cart.page";

export default class SubscribtionPage {
    private readonly _subscriptionSuccessMessage = "You have been successfully subscribed!";

    private readonly _homePage: HomePage;
    private readonly _footerComponent: Footer;
    private readonly _cartPage: CartPage;

    constructor(page: Page) {
        this._homePage = new HomePage(page);
        this._footerComponent = new Footer(page);
        this._cartPage = new CartPage(page);
    }

    @Step()
    public async navigateToHomePageAsync(baseUrl: string): Promise<void>{
        await this._homePage.goToAsync(baseUrl);
        expect(await this._homePage.isLoadedAsync()).toBeTruthy();
    }

    @Step()
    public async navigateToCartPageAsync(baseUrl: string): Promise<void>{
        await this._cartPage.goToAsync(baseUrl);
        expect(await this._cartPage.isLoadedAsync()).toBeTruthy();
    }

    @Step()
    public async verifySubscriptionSuccessfulAsync() {
        await this._footerComponent.subscribtionSuccessDivLocator.waitFor({ state: "visible" });
        const successText = await this._footerComponent.getTextAsync(this._footerComponent.subscribtionSuccessDivLocator);

        expect(successText.trim()).toBe(this._subscriptionSuccessMessage);
    }

    @Step()
    public async subscirbeAsync(email: string) {
        await this._footerComponent.insertTextAsync(this._footerComponent.subscribeInputLocator, email);
        await this._footerComponent.clickAsync(this._footerComponent.subscribeButtonLocator);
    }
}