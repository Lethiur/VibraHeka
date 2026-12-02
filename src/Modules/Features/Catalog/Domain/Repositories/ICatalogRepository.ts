import { Result } from "neverthrow";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface ICatalogRepository {
  GetSellableItem(refId: string): Promise<Result<SellableItemEntity, CatalogErrors>>;
  CreatePrice(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>>;
  TogglePriceActive(priceId: string, productId: string): Promise<Result<void, CatalogErrors>>;
}
