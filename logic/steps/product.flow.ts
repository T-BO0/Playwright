import { expect, Page } from "@playwright/test";
import { Step } from "../../core/anotations";
import ProductsPage from "../pages/products.page";
import ProductDetailsPage from "../pages/product.details.page";
import Header from "../pages/components/header";

export interface ProductDetails {
    src: string,
    price: string,
    name: string
}

export default class ProductFlow{
    private readonly _productsPage: ProductsPage;
    private readonly _headerComponent: Header;
    private readonly _productDetailsPage: ProductDetailsPage;

    
    constructor(page: Page) {
        this._productsPage = new ProductsPage(page);
        this._headerComponent = new Header(page);
        this._productDetailsPage = new ProductDetailsPage(page);
    }

    @Step()
    public async searchProductAsync(productName: string): Promise<void> {
        const isProductPageLoaded = await this._productsPage.isLoadedAsync();
        expect(isProductPageLoaded).toBeTruthy();

        await this._productsPage.insertTextAsync(this._productsPage.searchInputLocator, productName);
        await this._productsPage.clickAsync(this._productsPage.searchButtonLocator);
    }

    @Step()
    public async addProductAsync(nth: number): Promise<void>{
        const isProductPageLoaded = await this._productsPage.isLoadedAsync();
        expect(isProductPageLoaded).toBeTruthy();
        await this._productsPage.clickAsync(this._productsPage.addToCartButtonLocator.nth(nth));

        await this._productsPage.clickAsync(this._productsPage.confirmProductAddedButton);
    }

    @Step()
    public async productsPageProceedToCartAsync(): Promise<void>{
        await this._headerComponent.clickAsync(this._headerComponent.cartLinkLocator);
    } 

    @Step()
    public async addProductToCartAsync(productName: string, nth: number): Promise<void>{
        await this.searchProductAsync(productName);
        await this.addProductAsync(nth);
    }

    @Step()
    public async verifyProductSearchedAsync(produuctSeachKey: string): Promise<void> {
        const productName = await this._productsPage.getTextAsync(this._productsPage.productNameParagraphLocatpr.nth(1));
        expect(productName).toContain(produuctSeachKey);
    }

    @Step()
    public async getProductInfoOnProductsCatalogAsync(nth: number): Promise<ProductDetails> {
        const imgSrc = await this._productsPage.getImageSrcAsync(this._productsPage.prodictImageLocator.nth(nth));
        const productName = await this._productsPage.getTextAsync(this._productsPage.productNameParagraphLocatpr.nth(nth));
        const productPrice = await this._productsPage.getTextAsync(this._productsPage.productPriceHeaderLocator.nth(nth));

        const productDetails: ProductDetails = {
            src: imgSrc,
            name: productName,
            price: productPrice
        };

        return productDetails;
    }

    @Step()
    public async openProductDetailsAsync(nth: number): Promise<void> {
        await this._productsPage.clickAsync(this._productsPage.seeProductDetailsLinkLocator.nth(nth));
        expect(await this._productDetailsPage.isLoadedAsync()).toBeTruthy(); 
    } 

    @Step()
    public async getProductInfoOnProductDetailsPageAsync(): Promise<ProductDetails>{
        const imgSrc = await this._productDetailsPage.getImageSrcAsync(this._productDetailsPage.prodictImageLocator);
        const productName = await this._productDetailsPage.getTextAsync(this._productDetailsPage.productNameHeaderLocatpr);
        const productPrice = await this._productDetailsPage.getTextAsync(this._productDetailsPage.productPriceSpanLocator);

        const productDetails: ProductDetails = {
            src: imgSrc,
            name: productName,
            price: productPrice
        };

        return productDetails;
    }
}