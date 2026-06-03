import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class CartPage extends BasePage {
    private readonly _url = "view_cart";

    //#region Locators
    readonly cartNavigationBreadCrumbLocator: Locator;
    readonly proceedToCheckoutButtonLocator: Locator;
    readonly productNameLinkLocator: (nth: number) => Locator;
    readonly priceParagraphLocator: (nth: number) => Locator;
    readonly quantityButtonLocator: (nth: number) => Locator;
    readonly totalPriceParagraphLocator: (nth: number) => Locator;
    readonly removeProductButtonLocator: (nth: number) => Locator;
    //#endregion

    constructor(page: Page) {
        super(page);

        this.cartNavigationBreadCrumbLocator = this._page.getByText("Shopping Cart");
        this.proceedToCheckoutButtonLocator = this._page.getByText("Proceed To Checkout");
        this.productNameLinkLocator = (nth: number) => this._page.locator(".cart_description a").nth(nth);
        this.priceParagraphLocator = (nth: number) => this._page.locator(".cart_price p").nth(nth);
        this.quantityButtonLocator = (nth: number) => this._page.locator(".cart_quantity button").nth(nth);
        this.totalPriceParagraphLocator = (nth: number) => this._page.locator(".cart_total p").nth(nth);
        this.removeProductButtonLocator = (nth: number) => this._page.locator(".cart_quantity_delete").nth(nth);
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {
            await this.cartNavigationBreadCrumbLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }

    override async goToAsync(baseURL: string): Promise<void> {
        await this._page.goto(`${baseURL}/${this._url}`);
    }
}