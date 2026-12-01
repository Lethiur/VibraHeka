import { Result } from "neverthrow";
import { SellableItemEntity } from "@admin/catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@admin/catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@admin/catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@admin/catalog/Domain/Errors/CatalogErrors";

export interface ICatalogRepository {
  GetSellableItem(refId: string): Promise<Result<SellableItemEntity, CatalogErrors>>;
  CreatePrice(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>>;
  TogglePriceActive(priceId: string, productId: string): Promise<Result<void, CatalogErrors>>;
}
