import { request, APIRequestContext } from "@playwright/test";

export default class ApiClient {
    private _context!: APIRequestContext;
    
    async initAsync(baseURL: string, token?: string) {
    this._context = await request.newContext({
      baseURL,
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  get getClient() {
    return this._context;
  }
}