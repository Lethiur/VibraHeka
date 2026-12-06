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
import {
  BundleApi,
  BundleCreateRequest,
  BundleGet200ResponseInner,
  Configuration as BundlesConfiguration,
} from "@/Generated/api/bundles";
import { BASE_PATH as BUNDLES_BASE_PATH } from "@/Generated/api/bundles/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class CatalogDatasource extends BackendDatasource {
  private readonly Api: PricingApi;
  private readonly BundleApiClient: BundleApi;

  constructor() {
    super();
    const getToken = () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "";
    const config = new Configuration({
      accessToken: getToken,
    });
    const bundlesConfig = new BundlesConfiguration({
      accessToken: getToken,
    });
    this.Api = new PricingApi(config, BASE_PATH, this.AxiosInstance);
    this.BundleApiClient = new BundleApi(bundlesConfig, BUNDLES_BASE_PATH, this.AxiosInstance);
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

  public async GetBundles(): Promise<Result<BundleGet200ResponseInner[], string>> {
    return this.PerformAndUnwrap(() => this.BundleApiClient.bundleGet());
  }

  public async CreateBundle(data: BundleCreateRequest): Promise<Result<void, string>> {
    const result = await this.PerformAndUnwrap(() => this.BundleApiClient.bundleCreate(data));
    return result.map(() => undefined);
  }
}
