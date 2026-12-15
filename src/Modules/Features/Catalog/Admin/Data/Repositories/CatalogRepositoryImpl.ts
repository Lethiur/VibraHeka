import { Result } from "neverthrow";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import CatalogDatasource from "@catalog/Admin/Data/Datasources/CatalogDatasource";
import CatalogMapper from "@catalog/Admin/Data/Mappers/CatalogMapper";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";

export default class CatalogRepositoryImpl implements ICatalogRepository {
  constructor(
    private readonly Datasource: CatalogDatasource = new CatalogDatasource(),
    private readonly Mapper: CatalogMapper = new CatalogMapper()
  ) {}

  public async GetSellableItem(refId: string): Promise<Result<SellableItemEntity, CatalogErrors>> {
    const result = await this.Datasource.GetSellableItem(refId);
    return result
      .map((dto) => this.Mapper.ToSellableItemDomain(dto))
      .mapErr((code) => this.Mapper.ToError(code, CatalogErrors.FETCH_FAILED));
  }

  public async CreatePrice(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>> {
    const request = this.Mapper.ToCreatePriceRequest(data);
    const result = await this.Datasource.CreatePrice(request);
    return result
      .map((response) => this.Mapper.ToCreatedPriceDomain(response, data))
      .mapErr((code) => this.Mapper.ToError(code, CatalogErrors.CREATE_PRICE_FAILED));
  }

  public async TogglePriceActive(priceId: string, productId: string): Promise<Result<void, CatalogErrors>> {
    const result = await this.Datasource.TogglePriceActive({ priceId, productId });
    return result.mapErr((code) => this.Mapper.ToError(code, CatalogErrors.TOGGLE_FAILED));
  }

  public async GetBundles(): Promise<Result<BundleEntity[], CatalogErrors>> {
    const result = await this.Datasource.GetBundles();
    return result
      .map((response) => response.bundles.map((bundle) => this.Mapper.ToBundleDomain(bundle)))
      .mapErr((code) => this.Mapper.ToError(code, CatalogErrors.FETCH_BUNDLES_FAILED));
  }

  public async CreateBundle(data: CreateBundleEntity): Promise<Result<void, CatalogErrors>> {
    const request = this.Mapper.ToCreateBundleRequest(data);
    const result = await this.Datasource.CreateBundle(request);
    return result.mapErr((code) => this.Mapper.ToError(code, CatalogErrors.CREATE_BUNDLE_FAILED));
  }

  public async ToggleBundleVisibility(bundleId: string, visible: boolean): Promise<Result<void, CatalogErrors>> {
    const result = await this.Datasource.ToggleBundleVisibility(bundleId, visible);
    return result.mapErr((code) => this.Mapper.ToError(code, CatalogErrors.TOGGLE_BUNDLE_FAILED));
  }

  public async UpdateBundle(data: UpdateBundleEntity): Promise<Result<void, CatalogErrors>> {
    const request = this.Mapper.ToUpdateBundleRequest(data);
    const result = await this.Datasource.UpdateBundle(data.BundleID, request);
    return result.mapErr((code) => this.Mapper.ToError(code, CatalogErrors.UPDATE_BUNDLE_FAILED));
  }

  public async DeleteBundle(bundleId: string): Promise<Result<void, CatalogErrors>> {
    const result = await this.Datasource.DeleteBundle(bundleId);
    return result.mapErr((code) => this.Mapper.ToError(code, CatalogErrors.DELETE_BUNDLE_FAILED));
  }
}
