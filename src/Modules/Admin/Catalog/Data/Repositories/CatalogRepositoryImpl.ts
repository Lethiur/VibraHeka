import { Result } from "neverthrow";
import { ICatalogRepository } from "@admin/catalog/Domain/Repositories/ICatalogRepository";
import { SellableItemEntity } from "@admin/catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@admin/catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@admin/catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@admin/catalog/Domain/Errors/CatalogErrors";
import CatalogDatasource from "@admin/catalog/Data/Datasources/CatalogDatasource";
import CatalogMapper from "@admin/catalog/Data/Mappers/CatalogMapper";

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
}
