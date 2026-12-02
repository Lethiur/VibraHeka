import { Result } from "neverthrow";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface ICreatePriceUseCase {
  Execute(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>>;
}
