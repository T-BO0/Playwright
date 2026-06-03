import { APIRequestContext, expect } from "@playwright/test";
import BaseService, { NormalizedResponse } from "../../core/base.service";
import { Step } from "../../core/anotations";

export interface Product {
    id: number,
    name: string,
    price: string,
    brand: string,
    category: Category
}

export interface Category {
    usertype: UserType,
    category: string
}

export interface UserType{
    usertype: string
}

interface ProductsResponse{
    products: Product[]
    responseCode: number
}

interface PostProductsResponse{
    message:string
    responseCode: number
}

export default class ProductService extends BaseService {
    private readonly _productsListUrl = "productsList";
    private readonly _searchProductsUrl = "searchProduct";

    constructor(client: APIRequestContext) {
        super(client);
    }
    
    @Step()
    public async getProductsAsync(): Promise<NormalizedResponse<ProductsResponse>>{
        const response = await this.getAsync<ProductsResponse>(this._productsListUrl);
        return response;
    }

    @Step()
    public async postProductsAsync(data: Product): Promise<NormalizedResponse<PostProductsResponse>> {
        const response = await this.postAsync<PostProductsResponse>(this._productsListUrl, data);
        return response;
    }

    @Step()
    public async searchProductAsync(searchKey?: string): Promise<NormalizedResponse<ProductsResponse>> {
        const data = searchKey ? {
            form: {
                search_product: searchKey
            }
        } : null;
        const response = await this.postAsync<ProductsResponse>(this._searchProductsUrl, data);

        return response;
    }

    @Step()
    public validateGetProductsResponseSuccessful(response: NormalizedResponse<ProductsResponse>): void {
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);
        expect.soft(response.data).toBeTruthy();

        response.data.products.forEach(product => {
            expect.soft(product.id).toBeDefined();
        });
    }

    @Step()
    public validatePostProductsResponseNotAllowed(response: NormalizedResponse<PostProductsResponse>): void {
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);

        expect.soft(response.data.message).toBe("This request method is not supported.");
        expect.soft(response.data.responseCode).toBe(405);
    }

    @Step()
    public validateSearchProductSuccessful(response: NormalizedResponse<ProductsResponse>, searchKeyWord: string): void {
        expect.soft(response.success).toBeTruthy();
        expect.soft(response.status).toBe(200);
        expect.soft(response.data.responseCode).toBe(200);

        response.data.products.forEach(product => {
            const containsKey = product.name.toLowerCase().includes(searchKeyWord)
                || product.category.category.toLowerCase().includes(searchKeyWord);

            expect(containsKey).toBeTruthy();
        });
    }
}