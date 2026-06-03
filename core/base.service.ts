import { APIRequestContext, APIResponse } from "@playwright/test";

export interface NormalizedResponse<T> {
    status: number,
    success: boolean
    data: T
}

export default class BaseService {

    protected readonly _client: APIRequestContext;
    
    constructor(client:APIRequestContext) {
        this._client = client;
    }

    public async getAsync<T>(url:string): Promise<NormalizedResponse<T>>{
        const response = await this._client.get(url);
        return await this._structureResponseAsync<T>(response);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public async deleteAsync<T>(url: string, data:any): Promise<NormalizedResponse<T>> {
        const response = await this._client.delete(url, data);
        return await this._structureResponseAsync(response);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public async postAsync<T>(url: string, data: any): Promise<NormalizedResponse<T>> {
        const response = await this._client.post(url, data);
        return await this._structureResponseAsync(response);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public async putAsync<T>(url: string, data: any): Promise<NormalizedResponse<T>> {
        const response = await this._client.put(url, data);
        return await this._structureResponseAsync(response);
    }


    //#region Helper function
    protected async _structureResponseAsync<T>(response: APIResponse) {
        const responseData = await response.json();

        const normalizedResponse: NormalizedResponse<T> = {
            status: response.status(),
            success: response.ok(),
            data: responseData as T
        };

        return normalizedResponse;
    }
    //#endregion
}