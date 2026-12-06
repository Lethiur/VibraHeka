import { Result } from "neverthrow";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";

export interface ICatalogRepository {
  GetSellableItem(refId: string): Promise<Result<SellableItemEntity, CatalogErrors>>;
  CreatePrice(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>>;
  TogglePriceActive(priceId: string, productId: string): Promise<Result<void, CatalogErrors>>;
  GetBundles(): Promise<Result<BundleEntity[], CatalogErrors>>;
  CreateBundle(data: CreateBundleEntity): Promise<Result<void, CatalogErrors>>;
}
