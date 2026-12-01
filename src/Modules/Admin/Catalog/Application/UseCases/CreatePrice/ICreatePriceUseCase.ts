import { Result } from "neverthrow";
import { SellableItemPriceEntity } from "@admin/catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@admin/catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@admin/catalog/Domain/Errors/CatalogErrors";

export interface ICreatePriceUseCase {
  Execute(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>>;
}
