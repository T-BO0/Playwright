import { APIRequestContext, expect } from "@playwright/test";
import BaseService, { NormalizedResponse } from "../../core/base.service";
import { Step } from "../../core/anotations";

export interface VerifyUserResponse {
    responseCode: number,
    message: string
}

export interface DeleteAccountResponse {
    responseCode: number,
    message: string
}

export default class AccountService extends BaseService {
    readonly _verifyLoginUrl = "verifyLogin";
    readonly _deleteAccount = "deleteAccount";

    constructor(client: APIRequestContext) {
        super(client);    
    }

    @Step()
    public async checkAccountExistsAsync(email: string, password: string): Promise<NormalizedResponse<VerifyUserResponse>> {
        const data = {
            form: {
                email: email,
                password: password
            }
        };

        const response = await this.postAsync<VerifyUserResponse>(this._verifyLoginUrl, data);

        return response;
    }

    @Step()
    public async deleteAccountAsync(email: string, password: string): Promise<NormalizedResponse<DeleteAccountResponse>> {
        const data = {
            form: {
                email: email,
                password: password
            }
        };

        const response = await this.deleteAsync<DeleteAccountResponse>(this._deleteAccount, data);
        return response;
    }

    @Step()
    public verifyAccountExists(response: NormalizedResponse<VerifyUserResponse>):void {
        const expectedMessage = "User exists!";
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);

        expect.soft(response.data.responseCode).toBe(200);
        expect.soft(response.data.message).toBe(expectedMessage);
    }

    @Step()
    public verifyAccountExistsFail(response: NormalizedResponse<VerifyUserResponse>): void {
        const expectedMessage = "User not found!";
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);

        expect.soft(response.data.responseCode).toBe(404);
        expect.soft(response.data.message).toBe(expectedMessage);
    }

    public isAccountExists(accExistsResponse: NormalizedResponse<VerifyUserResponse>): boolean {
        if (!accExistsResponse.success) {
            throw Error("isAccountExists request could not be processed");
        }

        const accountExists = accExistsResponse.data.responseCode == 200;
        return accountExists;
    }
}