import { Result } from "neverthrow";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface IGetSellableItemUseCase {
  Execute(refId: string): Promise<Result<SellableItemEntity, CatalogErrors>>;
}
