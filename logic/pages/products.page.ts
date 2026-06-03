import { Locator, Page } from "@playwright/test";
import BasePage from "../../core/base.page";

export default class ProductsPage extends BasePage{
    
    private readonly _url = "/products";

    //#region 
    readonly searchInputLocator: Locator;
    readonly searchButtonLocator: Locator;
    readonly confirmProductAddedButton: Locator;
    
    // product card
    readonly addToCartButtonLocator: Locator;
    readonly productNameParagraphLocatpr: Locator;
    readonly productPriceHeaderLocator: Locator;
    readonly prodictImageLocator: Locator;
    readonly seeProductDetailsLinkLocator: Locator;

    //#endregion

    constructor(page:Page) {
        super(page);

        this.searchInputLocator = this._page.getByRole("textbox", { name: "Search Product" });
        this.searchButtonLocator = this._page.locator("#submit_search");
        this.confirmProductAddedButton = this._page.getByRole("button", { name: "Continue Shopping" });

        this.addToCartButtonLocator = this._page.getByText("Add to cart");
        this.productNameParagraphLocatpr = this._page.locator(".productinfo p");
        this.productPriceHeaderLocator = this._page.locator(".productinfo h2");
        this.prodictImageLocator = this._page.locator(".productinfo img");
        this.seeProductDetailsLinkLocator = this._page.getByRole("link", { name: " View Product" });
    }

    override async isLoadedAsync(): Promise<boolean> {
        try {   
            await this.searchInputLocator.waitFor({ state: "visible" });
            return true;
        } catch {
            return false;
        }
    }

    override async goToAsync(baseUrl: string): Promise<void> {
        await this._page.goto(`${baseUrl}/${this._url}`);
    }
}