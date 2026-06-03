import { expect, Page } from "@playwright/test";
import { Step } from "../../core/anotations";
import CartPage from "../pages/cart.page";
import CheckoutPage from "../pages/checkout.page";
import PaymentPage from "../pages/payment.page";
import OrderPlacedConfirmationPage from "../pages/order.placed.confirmation.page";

export interface CardDetails {
    nameOnCard: string,
    cardNumber: string,
    cvc: string,
    expirationMonth: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12"
    expirationYear: string
}

export default class CheckoutFlow {
    private readonly _orderPlacedSuccessMessage = "Order Placed!";

    private readonly _cartPage: CartPage;
    private readonly _checkoutPage: CheckoutPage;
    private readonly _paymentPage: PaymentPage;
    private readonly _orderPlacedConfirmationPage: OrderPlacedConfirmationPage;
    
    constructor(page: Page) {
        this._cartPage = new CartPage(page);
        this._checkoutPage = new CheckoutPage(page);
        this._paymentPage = new PaymentPage(page);
        this._orderPlacedConfirmationPage = new OrderPlacedConfirmationPage(page);
    }

    @Step()
    public async checkoutAsync(data: CardDetails): Promise<void>{
        await this.cartPageProceedTocheckoutAsync();

        await this.checkoutPageProceedToPaymentAsync();

        await this.fillCardDetailsAsync(data);

        await this.paymentPageProceedPaymentConfirmationAsync();
    }

    @Step()
    public async checkoutPageProceedToPaymentAsync(): Promise<void> {
        expect(await this._checkoutPage.isLoadedAsync()).toBeTruthy();

        await this._checkoutPage.clickAsync(this._checkoutPage.placeOrderLinkLocator);
    }

    @Step()
    public async cartPageProceedTocheckoutAsync(): Promise<void> {
        expect(await this._cartPage.isLoadedAsync()).toBeTruthy();

        await this._cartPage.clickAsync(this._cartPage.proceedToCheckoutButtonLocator);
    }

    @Step()
    public async fillCardDetailsAsync(data: CardDetails): Promise<void>{
        expect(await this._paymentPage.isLoadedAsync()).toBeTruthy();

        await this._paymentPage.insertTextAsync(this._paymentPage.nameOnCardInputLocator, data.nameOnCard);

        await this._paymentPage.insertTextAsync(this._paymentPage.cardNumberInputLocator, data.cardNumber);

        await this._paymentPage.insertTextAsync(this._paymentPage.cvcInputLocator, data.cvc);

        await this._paymentPage.insertTextAsync(this._paymentPage.expirationMonthInputLocator, data.expirationMonth);

        await this._paymentPage.insertTextAsync(this._paymentPage.expirationYearInputLocator, data.expirationYear);
    }

    @Step()
    public async paymentPageProceedPaymentConfirmationAsync(): Promise<void>{
        expect(await this._paymentPage.isLoadedAsync()).toBeTruthy();

        await this._paymentPage.clickAsync(this._paymentPage.payNConfirmButtonLocator);

        expect(await this._orderPlacedConfirmationPage.isLoadedAsync()).toBeTruthy();

        const confirmationText = await this._orderPlacedConfirmationPage
            .getTextAsync(this._orderPlacedConfirmationPage.orderPlacedHeaderLocator);
        expect(confirmationText).toBe(this._orderPlacedSuccessMessage);    

        await this._orderPlacedConfirmationPage.clickAsync(this._orderPlacedConfirmationPage.continueButtonLocator);
    }

}