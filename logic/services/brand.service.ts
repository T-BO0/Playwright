import { APIRequestContext, expect } from "@playwright/test";
import BaseService, { NormalizedResponse } from "../../core/base.service";
import { Step } from "../../core/anotations";

export interface BrandsResponse  {
    brands: Brand[]
    responseCode: number
}

interface Brand {
    id: number,
    brand: string
}

export interface PutBrandRespons{
    responseCode: number,
    message: string
}

export default class BrandService extends BaseService {
    readonly _brandsListUrl = "brandsList";

    constructor(client: APIRequestContext) {
        super(client);
        
    }

    @Step()
    public async getBrandsAsync(): Promise<NormalizedResponse<BrandsResponse>> {
        const response = await this.getAsync<BrandsResponse>(this._brandsListUrl);
        return response;
    }
    @Step()
    public async putBrandAsync(): Promise<NormalizedResponse<PutBrandRespons>> {
        const response = await this.putAsync<PutBrandRespons>(this._brandsListUrl, null);
        return response;
    }

    @Step()
    public verifyBrandsResponseSuccessful(response: NormalizedResponse<BrandsResponse>) {
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);

        expect.soft(response.data.responseCode).toBe(200);
        response.data.brands.forEach(brand => {
            expect.soft(brand.id).toBeDefined();
            expect.soft(brand.brand).toBeTruthy();
        });
    }

    @Step()
    public validatePutMethodNotAllowed(response: NormalizedResponse<PutBrandRespons>) {
        const expectedResponseMessage = "This request method is not supported.";
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);

        expect.soft(response.data.responseCode).toBe(405);
        expect.soft(response.data.message).toBe(expectedResponseMessage);
    }
    
}