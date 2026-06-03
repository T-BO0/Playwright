import { Locator, Page } from "@playwright/test";

export default abstract class BasePage {
    protected readonly _page: Page;

    constructor(page: Page) {
        this._page = page;
    }

    public async goToAsync(url: string): Promise<void> {
        await this._page.goto(url);
    }

    public async uploadFilesAsync(element: Locator,  ...args: string[]): Promise<void>{
        await element.setInputFiles(args);
    }

    async clickAsync(element: Locator): Promise<void> {
        await element.waitFor({ state: "visible" });
        await element.click();
    }

    async hoverAsync(element: Locator): Promise<void> {
        await element.hover();
    }

    async insertTextAsync(element: Locator, text: string): Promise<void> {
        await element.clear();
        await element.fill(text);
    }

    async getTextAsync(element: Locator): Promise<string>{
        const text = await element.textContent();
        return text || "";
    }

    async getInputTextvalue(element: Locator): Promise<string>{
        const text = await element.inputValue();
        return text;
    }

    async selectOptionAsync(element: Locator, value: string): Promise<void> {
        await element.selectOption(value);
    }

    async isElementVisible(elemnet: Locator): Promise<boolean> {
        const isElementVisible = await elemnet.isVisible();
        return isElementVisible;
    }

    async getImageSrcAsync(imageElement: Locator): Promise<string> {
        const src = await imageElement.getAttribute("src");
        if (src)
            return src;
        else
            throw new Error(`${imageElement} does not have src, is blank or the element is not an image element`);
    }

    async isLoadedAsync(): Promise<boolean> {
        try {   
            await this._page.waitForLoadState("load");
            return true;
        } catch {
            return false;
        }
    }
}