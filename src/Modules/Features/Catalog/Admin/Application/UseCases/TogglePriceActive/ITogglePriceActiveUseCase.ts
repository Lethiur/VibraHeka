import { Result } from "neverthrow";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface ITogglePriceActiveUseCase {
  Execute(priceId: string, productId: string): Promise<Result<void, CatalogErrors>>;
}
