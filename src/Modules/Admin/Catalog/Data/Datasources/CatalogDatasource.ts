import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
  ActivatePriceRequest,
  Configuration,
  CreatePriceRequest,
  CreatePriceResponse,
  GetPriceDetailsResponse,
  PricingApi,
} from "@/Generated/api/prices";
import { BASE_PATH } from "@/Generated/api/prices/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class CatalogDatasource extends BackendDatasource {
  private readonly Api: PricingApi;

  constructor() {
    super();
    const config = new Configuration({
      accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
    });
    this.Api = new PricingApi(config, BASE_PATH, this.AxiosInstance);
  }

  public async GetSellableItem(refId: string): Promise<Result<GetPriceDetailsResponse, string>> {
    return this.PerformAndUnwrap(() => this.Api.getPriceById(refId));
  }

  public async CreatePrice(data: CreatePriceRequest): Promise<Result<CreatePriceResponse, string>> {
    return this.PerformAndUnwrap(() => this.Api.createPriceForProduct(data));
  }

  public async TogglePriceActive(data: ActivatePriceRequest): Promise<Result<void, string>> {
    return this.PerformAndUnwrap(() => this.Api.activatePrice(data));
  }
}
